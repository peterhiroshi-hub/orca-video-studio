/* Bundled offline from IcestoneTech/video-studio-core@fb99b9a00a6e83dbb24e5db20e444f89ce8a8d22 (@ovs/workbench-ui) */
import { r as c, j as t } from "./react-vendor.js";
import { Y as ua, B as de, y as Oa, Z as Ea, o as Zi, u as Ui, createRationalTime as Xt, D as li, w as Na, _ as Rn, getProjectTimelines as Vi, getActiveTimelineId as qi, $ as Ki, a0 as Xi, createTimeRange as fs, a1 as Ca, a2 as bs, a3 as gs, a4 as Gi, a5 as Yi, a6 as Ji, a7 as Qi, a8 as vs, a9 as er, BROADCAST_MENTION_ALIASES as tr, aa as nr, ab as ar, ac as sr, isBuiltinDirectorSkillId as xs, ad as ir, z as Ht, ae as rr, af as or, ag as cr, E as ys, getMathExplainerTemplate as Ns, e as lr, d as dr, ah as ur, ai as mr, H as Cs, i as ks } from "./core-schema.js";
import { A as hr, s as pr, C as fr, a as br, b as gr, c as vr, M as xr } from "./workbench-modals.js";
import { c as yr, a as Nr, e as di, N as Cr, r as Ra, C as kr, b as $a, W as wr, p as Sr, d as Mr, f as ya, g as Ir, h as jr, i as Tr, j as ws, k as Er, l as Rr, m as $r, n as _r } from "./ovs-engines.js";
const Dr = yr();
function ka(e) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...Dr])
    n.has(a.id) || (n.add(a.id), s.push(a));
  return s;
}
function Ss(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: di(e) };
  } catch (n) {
    return n instanceof Cr ? {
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
  return new wr();
}
function kc(e) {
  return Sr(e);
}
function ui(e, n, s) {
  const a = e ? n?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? n?.[s.fromSeed] : a, r = s?.toSeed ? n?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function za(e, n, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = Nr(n, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = n, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const l = r.createImageData(n, s);
  l.data.set(a.data), r.putImageData(l, 0, 0);
  const d = n * 0.075, g = n - 2 * d, p = Math.min(n, s);
  r.save(), r.beginPath(), r.rect(d, 0, g, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${p * 0.036}px monospace`, r.fillText(`STORYBOARD · ${ua(e.timelineStart)} · ${de(e.sourceRange.duration).toFixed(2)}s`, d, s * 0.14, g), r.fillStyle = "#f1ede7", r.font = `600 ${p * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: h } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const f = m.length - 1, v = m[f] + h;
    if (r.measureText(v).width <= g) m[f] = v;
    else if (f === 0 && m[f] && r.measureText(h).width <= g) m.push(h.trimStart());
    else {
      let y = m[f].trimEnd();
      for (; y.includes(" ") && r.measureText(y + "…").width > g; )
        y = y.slice(0, y.lastIndexOf(" ")).trimEnd();
      const I = Array.from(new Intl.Segmenter().segment(y || v.trimEnd()), (_) => _.segment);
      for (; I.length && r.measureText(I.join("") + "…").width > g; ) I.pop();
      m[f] = I.join("") + "…";
      break;
    }
  }
  return m.forEach((h, f) => r.fillText(h, d, s * (0.25 + f * 0.092), g)), r.fillStyle = "#c3bbb1", r.font = `${p * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", d, s * (0.26 + m.length * 0.092), g), r.restore(), { width: n, height: s, data: r.getImageData(0, 0, n, s).data };
}
function Is(e) {
  const n = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = ui(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : za(e.activeClip, n, s);
  if (r) {
    const g = { graph: e.graph, sourceFrame: r, luts: ka(e.luts) };
    return e.renderer?.renderFrame(g) ?? Ra(g, e.capability);
  }
  if (!i)
    return {
      frame: $a(n, s, [10, 14, 24, 255]),
      plan: di(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? kr,
      renderTimeMs: 0
    };
  const { source: l } = i, d = ka(e.luts);
  if (a) {
    const g = i.from && !a.fadeFromBlack ? i.from : $a(n, s, [10, 14, 24, 255]), p = i.to && !a.fadeToBlack ? i.to : $a(n, s, [10, 14, 24, 255]), m = e.graph.nodes.find((f) => f.kind === "output"), h = m ? e.graph.edges.find((f) => f.toNodeId === m.id) : void 0;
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
function mi(e) {
  return Oa(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function wc(e, n) {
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
  const { video: i, all: r } = Oa(e.tracks), l = n && s?.project === e ? r.filter((d) => s.ids.has(d.id)) : mi(e);
  return {
    pending: !!n && s?.project !== e,
    empty: !i.length,
    missing: l,
    draftLabel: l.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Sc = [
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
function Fr(e, n, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (h) => h.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, l = i.reduce(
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
    return Fr(e, n, s);
  const i = `${e.id}-rev${e.revision}`;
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
  const r = a.createDefaultLocalRenderSpec(
    e,
    s.localRender
  ), l = s.outputDir ?? ".work/renders";
  let d = s.overlayAssets;
  if (!d && s.captureOverlayAssets) {
    const h = s.captureOverlayAssets(e, r, { outputDir: l });
    h && typeof h == "object" && !("then" in h && typeof h.then == "function") && (d = h);
  }
  const g = d !== void 0 && Object.keys(d).length > 0, p = a.planFfmpegRender(e, r, {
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
    fileName: r.outputFileName,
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
async function Mc(e, n, s = {}) {
  if (n === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return _a(e, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Ka, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Xa(e, s.localRender), r = s.outputDir ?? ".work/renders", d = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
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
  const a = s.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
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
      createdAt: i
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
      createdAt: i
    });
  const r = s.provider !== void 0 ? s.provider : Ka, l = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : Xa(e, s.localRender);
  return Ea.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: l,
    createdAt: i
  });
}
const Un = 0.25, Vn = 8, Da = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ar(e, n) {
  const s = Na(e), a = Na(n);
  return s.num === a.num && s.den === a.den;
}
function Ha(e, n) {
  return Ar(e.rate, n) ? { value: e.value, rate: n } : li(e, n, "nearest");
}
function Ic(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const s = n.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Cn(e, n) {
  return Ha(e.sourceRange.duration, n).value;
}
function Pr(e, n = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * n;
  for (const r of e.tracks)
    for (const l of r.clips) {
      const d = l.timelineStart.value + Cn(l, s);
      d > i && (i = d);
    }
  return Math.max(a, i);
}
function Ts(e, n) {
  if (n === "in")
    return Da.find((a) => a > e + 1e-6) ?? Vn;
  for (let s = Da.length - 1; s >= 0; s--) {
    const a = Da[s];
    if (a < e - 1e-6)
      return a;
  }
  return Un;
}
function Lr(e) {
  const n = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = Ha(i.time, n);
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
        const r = Ha(i.sourceRange.duration, n);
        for (const l of i.beatMarkers) {
          if (l.time.value < 0 || Zi(l.time, r) > 0) continue;
          const d = Ui(i.timelineStart, l.time, n);
          d.value >= 0 && s.push({
            id: l.id,
            frame: d.value,
            time: d,
            isDownbeat: l.isDownbeat,
            strength: l.strength,
            barIndex: l.barIndex,
            beatIndex: l.beatIndex,
            trackId: a.id,
            clipId: i.id
          });
        }
      }
    }
  return s.sort((a, i) => a.frame !== i.frame ? a.frame - i.frame : a.isDownbeat !== i.isDownbeat ? a.isDownbeat ? -1 : 1 : a.strength !== i.strength ? i.strength - a.strength : a.id.localeCompare(i.id)), s;
}
function Br(e, n, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(n)), l = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, d = Math.max(1, Math.round(r * l)), g = [4, 5, 3, 2].find(
    (f) => d >= f && d % f === 0
  ), p = g ?? (d >= 4 ? 4 : Math.max(1, d)), m = [];
  let h = -1;
  for (let f = 0; f <= a; f += d) {
    f !== h && (m.push({
      frame: f,
      pct: Math.min(100, f / i * 100),
      label: ua(Xt(f, n)),
      isMajor: !0
    }), h = f);
    for (let v = 1; v < p; v += 1) {
      const y = g ? f + d / g * v : f + Math.round(d * v / p);
      y <= h || y >= f + d || y > a || (m.push({
        frame: y,
        pct: Math.min(100, y / i * 100),
        label: "",
        isMajor: !1
      }), h = y);
    }
  }
  return m;
}
function Or(e, n = 48) {
  let s = 2166136261;
  for (let r = 0; r < e.length; r++)
    s ^= e.charCodeAt(r), s = Math.imul(s, 16777619);
  const a = [], i = Math.max(8, n);
  for (let r = 0; r < i; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const l = (s >>> 0) % 1e3 / 1e3, d = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), g = 0.2 + (0.45 * l + 0.3 * d);
    a.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return a;
}
const zr = 220, Es = 750, Rs = 864e5, $s = 9e4, _s = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], qn = [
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
function Hr(e) {
  const n = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(n), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(n, s);
  if (a) return n;
  if (i) return s;
}
function hi(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function pi(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function Wr(e, n) {
  if (pi(e)) return e;
  const s = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : _s[Ga(e) % _s.length];
}
function Ds(e) {
  return pi(e) ? Rn[e].colorHex : qn[Ga(e) % qn.length];
}
const Zr = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Ur = {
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
}, Vr = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), qr = /* @__PURE__ */ new Set([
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
function Kr(e, n) {
  const s = e?.trim().toLowerCase();
  if (!s || qr.has(s))
    return null;
  const a = n ? Zr.exec(n) : null, i = a ? a[1] : null, r = Ur[s];
  if (r)
    return i ?? r;
  if (!Vr.has(s))
    return null;
  if (i) return i;
  const l = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(l) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(l) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(l) ? "zone:pro_inspector" : /split|对比/.test(l) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(l) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(l) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(l) ? "track:V1" : null;
}
function Wa(e, n = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
function Xr(e, n, s) {
  const a = {
    ovs_apply_bot_patch: "提交调整提案",
    ovs_timeline_inspect: "检查时间轴",
    ovs_propose_timeline_edit: "提交时间轴提案",
    upsert_subtitle: "写入字幕",
    update_color_grade: "调色审片",
    add_shot_clip: "落轨片段",
    snap_to_beats: "对齐音频节拍"
  }, i = (e ?? "").replace(/\s+/g, " ").trim();
  if (i && /[\u4e00-\u9fff]/.test(i)) {
    const r = i.split(/[。；;\n]/)[0]?.trim() || i;
    return Wa(r, 16);
  }
  if (s && a[s]) return a[s];
  if (i && a[i]) return a[i];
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
function Gr(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((r, l) => hi(r.botId, l.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of n)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const l = Ga(r.botId) % qn.length;
    let d = r.colorHex;
    for (let g = 0; g < qn.length; g++) {
      const p = qn[(l + g) % qn.length];
      if (!s.has(p)) {
        d = p;
        break;
      }
    }
    s.add(d), a.set(r.botId, d);
  }
  return e.map((r) => {
    const l = a.get(r.botId) ?? r.colorHex;
    return l === r.colorHex ? r : { ...r, colorHex: l };
  });
}
function Yr(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Jr(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.displayNameZh, (n.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (n.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Yr(s.botId)}`
  });
}
function ca(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  e.forEach((a, i) => {
    const r = n.get(a.targetAnchor) ?? [];
    r.push(i), n.set(a.targetAnchor, r);
  });
  const s = e.map((a) => a);
  for (const a of n.values()) {
    if (a.length < 2) continue;
    a.sort(
      (r, l) => hi(e[r].botId, e[l].botId)
    );
    let i = !1;
    for (let r = 0; r < a.length; r++) {
      const l = e[a[r]].relativeOffset;
      if (!l) {
        i = !0;
        break;
      }
      for (let d = r + 1; d < a.length; d++) {
        const g = e[a[d]].relativeOffset;
        if (!g || Math.abs(l.x - g.x) < 0.16 && Math.abs(l.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && a.forEach((r, l) => {
      const d = Fa[l % Fa.length], g = Math.floor(l / Fa.length), p = Math.min(0.92, Math.max(0.08, d.x + g * 0.04)), m = Math.min(0.88, Math.max(0.12, d.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(p.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return Jr(Gr(s));
}
const Qr = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Za(e, n, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, n)))
  };
}
function eo(e, n, s, a, i) {
  const r = i?.x ?? 0.5, l = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Za(360 + n * 110 + r * 80, 555 + l * 24, s, a);
  const d = Qr[e] ?? { x: 480 + n * 90, y: 260 };
  return Za(d.x + (r - 0.5) * 90, d.y + (l - 0.5) * 40, s, a);
}
function to(e, n, s, a, i) {
  if (e && typeof e.querySelector == "function") {
    const r = n.targetAnchor.replace(/"/g, '\\"'), l = e.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (l) {
      const d = e.getBoundingClientRect(), g = l.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const p = n.relativeOffset?.x ?? 0.5, m = n.relativeOffset?.y ?? 0.5, h = g.left - d.left + g.width * p, f = g.top - d.top + g.height * m;
        return Za(h, f, a, i);
      }
    }
  }
  return eo(
    n.targetAnchor,
    s,
    a,
    i,
    n.relativeOffset
  );
}
function fi(e, n) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - s <= a;
}
function no(e, n, s) {
  const a = ca(
    e.filter((p) => fi(p, s))
  );
  if (a.length === 0) return [];
  const i = n?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, l = i && i.height > 0 ? i.height : 800, d = Math.max(24, l - 88), g = [];
  for (let p = 0; p < a.length; p++) {
    const m = a[p];
    let { x: h, y: f } = to(n, m, p, r, l);
    for (let v = 0; v < 6 && g.some(
      (_) => Math.abs(_.point.x - h) < 156 && Math.abs(_.point.y - f) < 42
    ); v++) {
      const I = h + 164;
      I <= Math.max(40, r - 200) ? h = I : (h = Math.max(12, h - 164), f = Math.min(d, Math.max(12, f + (v % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: m, point: { x: h, y: f } });
  }
  return g;
}
function jc(e, n) {
  const s = e ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return ca(s);
  if (s.length === 0) return ca(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return ca(Array.from(i.values()));
}
function ao(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    n[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${n[a.kind]}`);
  }
  return s;
}
function Tc(e, n) {
  const s = [], a = {};
  let i = 0;
  const r = new Map(e.tracks.map((h) => [h.id, h])), l = /* @__PURE__ */ new Map();
  for (const h of e.tracks)
    for (const f of h.clips)
      l.set(f.id, f);
  const d = ao(n.tracks);
  for (const h of n.tracks) {
    const f = r.get(h.id), v = d.get(h.id) ?? "V1", y = `track:${v}`;
    f || (a[h.id] = i++, h.clips.length === 0 && s.push({
      targetId: h.id,
      targetAnchor: y,
      role: h.kind === "audio" ? "audio-beat-bot" : h.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${v}`
    }));
    for (const I of h.clips) {
      const _ = l.get(I.id);
      if (h.kind === "subtitle") {
        const $ = new Map(
          (_?.subtitleCues ?? []).map((N) => [N.id, N])
        );
        for (const N of I.subtitleCues) {
          const C = $.get(N.id);
          (!_ || !C || N.text !== C.text || JSON.stringify(N.range) !== JSON.stringify(C.range)) && (a[N.id] = i++, s.push({
            targetId: N.id,
            targetAnchor: `clip:${N.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!_) {
        a[I.id] = i++;
        const $ = Wa(I.name, 10);
        h.kind === "audio" ? s.push({
          targetId: I.id,
          targetAnchor: `clip:${I.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${$}`
        }) : h.kind === "take-candidates" ? s.push({
          targetId: I.id,
          targetAnchor: `clip:${I.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${$}`
        }) : s.push({
          targetId: I.id,
          targetAnchor: `clip:${I.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${$}`
        });
        continue;
      }
      const P = JSON.stringify(I.transitionIn) !== JSON.stringify(_.transitionIn) || JSON.stringify(I.transitionOut) !== JSON.stringify(_.transitionOut), M = JSON.stringify(I.motion3D) !== JSON.stringify(_.motion3D) || JSON.stringify(I.metadata?.commercialMotion) !== JSON.stringify(_.metadata?.commercialMotion), W = JSON.stringify(I.timelineStart) !== JSON.stringify(_.timelineStart) || JSON.stringify(I.sourceRange) !== JSON.stringify(_.sourceRange);
      (P || M || W) && (a[I.id] = i++, s.push({
        targetId: I.id,
        targetAnchor: `clip:${I.id}`,
        role: P || M ? "edit-export-bot" : "director-bot",
        actionBubbleZh: P ? "添加转场动效" : M ? "应用动效参数" : `调整 ${Wa(I.name, 10)}`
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
        const y = Number(f.params.temperature ?? 0), I = Number(v?.temperature ?? 0);
        y > I ? m = "应用暖色调" : y < I ? m = "应用冷色调" : m = "调整调色参数";
      }
    }
  return p && (a["zone:pro_inspector"] = i++, s.push({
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
  const i = a?.find((l) => l.botId === e)?.displayName, r = (s || i || "").trim();
  return r && r !== e ? r : Rn[n].displayNameZh;
}
class Ec {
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
    const i = Date.now();
    this.activeChoreo = {
      steps: n.steps,
      enteringTargets: n.enteringTargets,
      actor: s,
      stepIndex: 0,
      phase: n.steps.length === 1 ? "dwelling" : "stepping",
      startedAtMs: i
    }, this.scheduleNextChoreoTick(), this.recompute(i, a);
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
    const s = n.phase === "stepping" ? zr : Es;
    this.choreoTimer = setTimeout(() => {
      if (this.choreoTimer = null, this.disposed || this.paused || !this.activeChoreo) return;
      const a = this.activeChoreo, i = Date.now();
      if (a.phase === "stepping") {
        if (a.stepIndex + 1 < a.steps.length) {
          a.stepIndex += 1, this.scheduleNextChoreoTick(), this.recompute(i, !0);
          return;
        }
        a.phase = "dwelling", this.scheduleNextChoreoTick(), this.recompute(i, !0);
        return;
      }
      this.activeChoreo = null, this.recompute(i, !0);
    }, s);
  }
  buildWorkingCursors(n) {
    const s = /* @__PURE__ */ new Map();
    for (const l of this.roomMessages)
      l.senderType === "bot" && s.set(l.senderId, l);
    const a = /* @__PURE__ */ new Map();
    for (const l of this.teamLiveStatus)
      a.set(l.botId, l);
    const i = new Map(
      this.discoveredBots.map((l) => [l.botId, l])
    ), r = [];
    for (const [l, d] of s.entries()) {
      const g = a.get(l);
      if (g && g.state !== "working") continue;
      const p = d.turnTrace?.state;
      if (p !== "working" && p !== "thinking") continue;
      const m = d.turnTrace?.activitySteps ?? [], h = d.turnTrace?.toolCalls ?? [], f = [...m].reverse().find((j) => j.kind === "tool" && j.state === "running"), v = [...h].reverse().find((j) => j.status === "running");
      if (!f && !v) continue;
      const y = f?.toolName ?? v?.toolName, I = f?.label ?? f?.detail ?? v?.outputSummary ?? v?.argsPreview, _ = Kr(y, I);
      if (!_) continue;
      const P = Hr(d);
      if (P === void 0) continue;
      const M = Math.min(P, n);
      if (!g && n - M > $s) continue;
      const W = i.get(l), $ = W ? `${W.role ?? ""} ${W.displayName}` : void 0, N = Wr(l, $), C = g?.state === "working";
      r.push({
        botId: l,
        role: N,
        displayNameZh: Fs(
          l,
          N,
          d.senderName,
          this.discoveredBots
        ),
        colorHex: Ds(l),
        status: "working",
        targetAnchor: _,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Xr(I, N, y),
        updatedAtIso: C ? new Date(n).toISOString() : new Date(M).toISOString(),
        ttlMs: C ? Rs : $s
      });
    }
    return r;
  }
  buildChoreographyCursors(n) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], i = new Date(n).toISOString(), r = s.phase === "dwelling", l = s.actor?.botId, d = s.actor?.bots ?? this.discoveredBots, g = s.steps[0].role, p = /* @__PURE__ */ new Map();
    for (let h = 0; h <= s.stepIndex; h++) {
      const f = s.steps[h];
      p.set(f.role, f);
    }
    const m = [];
    for (const [h, f] of p.entries()) {
      const v = !!l && l !== "bot" && (h === g || p.size === 1), y = v ? l : h, I = Fs(
        y,
        h,
        v ? s.actor?.displayName : void 0,
        d
      );
      m.push({
        botId: y,
        role: h,
        displayNameZh: I,
        colorHex: Ds(y),
        status: "working",
        targetAnchor: f.targetAnchor,
        relativeOffset: f.role === a.role && f.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: f.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: r ? Es : Rs
      });
    }
    return m;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), r = /* @__PURE__ */ new Map();
    for (const p of a) r.set(p.botId, p);
    for (const p of i) r.set(p.botId, p);
    const l = ca(Array.from(r.values())), d = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(l) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(d);
    this.cachedPresence = l, this.cachedEnteringTargets = d, s && g && this.onChange();
  }
}
const bi = "ovs.workbench.layout.v1", gi = 356, jn = 304, so = 580, vi = 312, Tn = 240, io = 540, xi = 260, Aa = 168, ro = 52, la = 8, yi = 42, oo = 360, co = 260, lo = 300, Ni = {
  compact: 38,
  standard: 52,
  wide: 74
};
function $t(e, n, s) {
  const a = Math.max(n, s), i = Math.round(e);
  return Math.max(n, Math.min(a, i));
}
function Ci(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function uo(e, n, s) {
  const a = (n ? la : 0) + (s ? la : 0), l = (n ? jn : 0) + (s ? Tn : yi) + a, d = Math.min(
    oo,
    Math.max(co, e - l)
  );
  return e < 480 ? Math.min(d, Math.max(180, Math.floor(e * 0.45))) : d;
}
function Pa(e, n, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(n) && n > 0 ? n : 900, l = a?.leftHubActive ?? !0, d = a?.rightDrawerOpen ?? !0, g = (l ? la : 0) + (d ? la : 0), p = uo(
    i,
    l,
    d
  ), m = Math.max(
    180,
    Math.min(so, Math.floor(i * 0.45))
  ), h = Math.max(
    180,
    Math.min(io, Math.floor(i * 0.4))
  );
  let f, v, y, I, _, P;
  if (l && d) {
    const H = Math.max(
      0,
      Math.floor(i - g - p)
    ), U = Math.min(jn, m), k = Math.min(Tn, h);
    f = $t(s.leftHubWidth, U, m), v = $t(
      s.rightDrawerWidth,
      k,
      h
    );
    let B = f + v - H;
    if (B > 0) {
      const F = Math.max(0, v - k), V = Math.min(B, F);
      v -= V, B -= V;
    }
    if (B > 0) {
      const F = Math.max(0, f - U), V = Math.min(B, F);
      f -= V, B -= V;
    }
    if (B > 0) {
      const F = Math.min(B, Math.max(0, v - 160));
      v -= F, B -= F;
    }
    if (B > 0) {
      const F = Math.min(B, Math.max(0, f - 180));
      f -= F, B -= F;
    }
    if (B > 0) {
      const F = Math.min(B, v);
      v -= F, B -= F, f = Math.max(0, f - B);
    }
    const R = Math.max(
      0,
      Math.floor(i - v - g - p)
    ), re = Math.max(
      0,
      Math.floor(i - f - g - p)
    );
    I = Math.max(f, Math.min(m, R)), y = Math.min(jn, I), P = Math.max(v, Math.min(h, re)), _ = Math.min(Tn, P);
  } else if (l) {
    const H = Math.max(
      0,
      Math.floor(
        i - yi - g - p
      )
    );
    I = Math.max(
      Math.min(jn, H),
      Math.min(m, H)
    ), y = Math.min(jn, I), f = $t(s.leftHubWidth, y, I), P = h, _ = Math.min(Tn, P), v = $t(s.rightDrawerWidth, _, P);
  } else if (d) {
    const H = Math.max(
      0,
      Math.floor(i - g - p)
    );
    P = Math.max(
      Math.min(Tn, H),
      Math.min(h, H)
    ), _ = Math.min(Tn, P), v = $t(s.rightDrawerWidth, _, P), I = m, y = Math.min(jn, I), f = $t(s.leftHubWidth, y, I);
  } else
    I = m, y = Math.min(jn, I), f = $t(s.leftHubWidth, y, I), P = h, _ = Math.min(Tn, P), v = $t(s.rightDrawerWidth, _, P);
  const M = ro + la, W = Math.max(
    0,
    Math.floor(r - M - Aa)
  ), $ = Math.min(
    lo,
    W
  ), N = Math.max(
    Aa,
    Math.floor(r - M - $)
  ), C = Math.min(Aa, N), j = $t(
    s.timelineHeight,
    C,
    N
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: v,
    timelineHeight: j,
    bounds: {
      leftMin: y,
      leftMax: I,
      rightMin: _,
      rightMax: P,
      timelineMin: C,
      timelineMax: N
    }
  };
}
function mo() {
  const e = {
    leftHubWidth: gi,
    rightDrawerWidth: vi,
    timelineHeight: xi,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(bi);
    if (!n) return e;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, l = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, d = Ci(a.trackDensity) ? a.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: r,
      timelineHeight: l,
      trackDensity: d
    };
  } catch {
    return e;
  }
}
function ho(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        bi,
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
function Rc(e, n) {
  const s = n?.leftHubActive ?? !0, a = n?.rightDrawerOpen ?? !0, [i, r] = c.useState(
    () => mo()
  ), [l, d] = c.useState(() => As()), [g, p] = c.useState("none"), [m, h] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const V = () => {
      const T = e.current?.getBoundingClientRect(), Q = As(), Z = T && Number.isFinite(T.width) && T.width > 0 ? Math.round(T.width) : Q.width, te = T && Number.isFinite(T.height) && T.height > 0 ? Math.round(T.height) : Q.height;
      d(
        (le) => le.width === Z && le.height === te ? le : { width: Z, height: te }
      );
    };
    V(), window.addEventListener("resize", V);
    let E = null;
    return typeof ResizeObserver < "u" && e.current && (E = new ResizeObserver((K) => {
      const T = K[0];
      if (!T) return;
      const { width: Q, height: Z } = T.contentRect;
      if (Q > 0 && Z > 0) {
        const te = Math.round(Q), le = Math.round(Z);
        d(
          (se) => se.width === te && se.height === le ? se : { width: te, height: le }
        );
      }
    }), E.observe(e.current)), () => {
      window.removeEventListener("resize", V), E?.disconnect();
    };
  }, [e]);
  const f = c.useMemo(
    () => Pa(
      l.width,
      l.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: a }
    ),
    [
      l.width,
      l.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      s,
      a
    ]
  ), { bounds: v, leftHubWidth: y, rightDrawerWidth: I, timelineHeight: _ } = f, P = i.trackDensity, M = Ni[P], W = c.useCallback(
    (V) => {
      r((E) => {
        const K = V(E);
        return ho(K), K;
      });
    },
    []
  ), $ = c.useCallback(
    (V) => {
      Number.isFinite(V) && W((E) => {
        const K = Pa(
          l.width,
          l.height,
          {
            leftHubWidth: E.leftHubWidth,
            rightDrawerWidth: E.rightDrawerWidth,
            timelineHeight: E.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), T = $t(
          V,
          K.bounds.leftMin,
          K.bounds.leftMax
        ), Q = s && a && E.rightDrawerWidth > K.rightDrawerWidth ? K.rightDrawerWidth : E.rightDrawerWidth;
        return E.leftHubWidth === T && E.rightDrawerWidth === Q ? E : { ...E, leftHubWidth: T, rightDrawerWidth: Q };
      });
    },
    [l.width, l.height, s, a, W]
  ), N = c.useCallback(() => {
    $(gi);
  }, [$]), C = c.useCallback(
    (V) => {
      Number.isFinite(V) && W((E) => {
        const K = Pa(
          l.width,
          l.height,
          {
            leftHubWidth: E.leftHubWidth,
            rightDrawerWidth: E.rightDrawerWidth,
            timelineHeight: E.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), T = $t(
          V,
          K.bounds.rightMin,
          K.bounds.rightMax
        ), Q = s && a && E.leftHubWidth > K.leftHubWidth ? K.leftHubWidth : E.leftHubWidth;
        return E.rightDrawerWidth === T && E.leftHubWidth === Q ? E : { ...E, leftHubWidth: Q, rightDrawerWidth: T };
      });
    },
    [l.width, l.height, s, a, W]
  ), j = c.useCallback(() => {
    C(vi);
  }, [C]), H = c.useCallback(
    (V) => {
      if (!Number.isFinite(V)) return;
      const E = $t(
        V,
        v.timelineMin,
        v.timelineMax
      );
      W(
        (K) => K.timelineHeight === E ? K : { ...K, timelineHeight: E }
      );
    },
    [v.timelineMin, v.timelineMax, W]
  ), U = c.useCallback(() => {
    const V = $t(
      xi,
      v.timelineMin,
      v.timelineMax
    );
    W((E) => ({ ...E, timelineHeight: V }));
  }, [v.timelineMin, v.timelineMax, W]), k = c.useCallback(
    (V) => {
      Ci(V) && W(
        (E) => E.trackDensity === V ? E : { ...E, trackDensity: V }
      );
    },
    [W]
  ), B = c.useCallback(() => {
    p((V) => V === "preview" ? "none" : "preview");
  }, []), R = c.useCallback(() => {
    p((V) => V === "timeline" ? "none" : "timeline");
  }, []), re = c.useCallback(() => {
    p("none");
  }, []), F = c.useMemo(
    () => ({
      "--aio-left-hub-width": `${y}px`,
      "--aio-right-drawer-width": `${I}px`,
      "--aio-timeline-height": `${_}px`,
      "--aio-track-row-height": `${M}px`
    }),
    [y, I, _, M]
  );
  return {
    leftHubWidth: y,
    rightDrawerWidth: I,
    timelineHeight: _,
    trackDensity: P,
    trackRowHeight: M,
    bounds: v,
    expandedZone: g,
    isResizing: m,
    layoutStyle: F,
    setLeftHubWidth: $,
    resetLeftHubWidth: N,
    setRightDrawerWidth: C,
    resetRightDrawerWidth: j,
    setTimelineHeight: H,
    resetTimelineHeight: U,
    setTrackDensity: k,
    toggleExpandPreview: B,
    toggleExpandTimeline: R,
    restoreExpandedZone: re,
    setIsResizing: h
  };
}
const Ps = 8, Ls = 10, wa = "data-ovs-preview-media-host";
function po() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${wa}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(wa, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function En(e, n, s, a) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = po();
  i && e.parentElement !== i && i.appendChild(e);
}
function fo(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(wa) === "true" && n.childElementCount === 0 && n.remove());
}
function Ua(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function Zn(e) {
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
  fo(e);
}
function Bs(e, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class bo {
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
    const i = this.entries.filter((r) => r.kind === n && r.ownerId === null && r.pinnedBy.size === 0).sort((r, l) => r.lastUsedSeq - l.lastUsedSeq)[0] ?? (s ? this.entries.filter((r) => r.kind === n && r.ownerId === null).sort((r, l) => r.lastUsedSeq - l.lastUsedSeq)[0] : void 0);
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), Zn(i.element), !0) : !1;
  }
  acquire(n, s, a, i) {
    const r = this.entries.find((h) => h.ownerId === n);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((h) => h.id !== r.id), Zn(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, En(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(n);
    const l = this.entries.filter((h) => h.ownerId === null && h.kind === a && h.url === s).sort((h, f) => f.lastUsedSeq - h.lastUsedSeq);
    for (const h of l)
      h.element.error !== null && (this.entries = this.entries.filter((f) => f.id !== h.id), Zn(h.element));
    const d = this.entries.filter((h) => h.ownerId === null && h.kind === a && h.url === s).sort((h, f) => f.lastUsedSeq - h.lastUsedSeq)[0];
    if (d)
      return this.poolHits += 1, d.ownerId = n, d.lastUsedSeq = ++this.seqCounter, Ua(d.element), d.element.playbackRate = 1, En(d.element, a, i?.clipId, i?.role), { entry: d, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const g = a === "video" ? Ps : Ls;
    for (; this.countKind(a) >= g && this.evictOne(a, !0); )
      ;
    const p = document.createElement(a);
    p.crossOrigin = "anonymous", p.preload = "auto", p.playbackRate = 1, a === "video" && (p.playsInline = !0), En(p, a, i?.clipId, i?.role);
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
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, En(
        s.element,
        s.kind,
        void 0,
        s.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
  }
  prewarmLookahead(n, s, a, i) {
    const r = this.entries.find((m) => m.kind === a && m.url === s);
    if (r)
      if (r.ownerId === null && r.element.error !== null)
        this.entries = this.entries.filter((m) => m.id !== r.id), Zn(r.element);
      else {
        if (r.pinnedBy.add(n), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const m = Bs(r.element, i);
          Math.abs(r.element.currentTime - m) > 0.05 && (r.element.currentTime = m);
        }
        return;
      }
    const l = a === "video" ? Ps : Ls;
    if (this.countKind(a) >= l && !this.evictOne(a, !1))
      return;
    const d = document.createElement(a);
    d.crossOrigin = "anonymous", d.preload = "auto", d.muted = !0, d.playbackRate = 1, a === "video" && (d.playsInline = !0), En(d, a, void 0, "lookahead");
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
        const m = Bs(d, i);
        Math.abs(d.currentTime - m) > 2e-3 && (d.currentTime = m);
      }
    };
    d.onloadedmetadata = p, d.src = s, d.readyState >= 1 && p();
  }
  syncLookaheadPins(n) {
    const s = new Set(n.map((a) => a.pinId));
    for (const a of this.entries) {
      for (const i of a.pinnedBy)
        s.has(i) || a.pinnedBy.delete(i);
      a.ownerId === null && En(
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
      a.ownerId === null && !n.has(a.url) ? Zn(a.element) : s.push(a);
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
      Zn(n.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${wa}="true"]`).forEach((n) => n.remove());
  }
}
const Me = new bo();
function Ya(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const da = /^ovs-media:\/\/local\/[a-f0-9]+$/;
function Ja(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return n?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function Os(e) {
  const n = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function ki(e, n, s = !0) {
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
  return e ? de(e.sourceRange.startTime) + Math.min(Math.max(0, de(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function zs(e, n, s, a, i, r, l, d, g, p = !1, m) {
  const h = `decoded_${c.useId()}`, f = Ya(e) ? e.mediaRef.uri : void 0, v = e?.mediaRef.kind === "image", y = f ? l?.[f] : void 0, [I, _] = c.useState(), P = y ?? (I?.uri === f && I?.projectFilePath === g ? I?.url : void 0), [M, W] = c.useState(), $ = c.useRef(null), N = Qa(e, n), C = m?.volume ?? 1, j = m?.onAudioStatus, H = m?.retrySignal ?? 0, U = m?.zeroCopy === !0, k = c.useRef({
    sourceTime: N,
    playing: s,
    muted: a,
    volume: C,
    onAudioStatus: j,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  });
  return k.current = {
    sourceTime: N,
    playing: s,
    muted: a,
    volume: C,
    onAudioStatus: j,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  }, c.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []), c.useEffect(() => {
    if (!f || y || !d) return;
    let B = !0;
    return d(f).then((R) => {
      if (B) {
        if (!R || !da.test(R)) {
          _(void 0), k.current.onReadyChange?.(!1), k.current.onError?.();
          return;
        }
        _({ uri: f, url: R, projectFilePath: g });
      }
    }).catch(() => {
      B && (_(void 0), k.current.onReadyChange?.(!1), k.current.onError?.());
    }), () => {
      B = !1;
    };
  }, [f, y, d, g]), c.useEffect(() => {
    if (!P || !da.test(P)) {
      k.current.liveHandleRef && (k.current.liveHandleRef.current = null), k.current.onReadyChange?.(!1), k.current.onAudioStatus?.({ status: "idle" }), y !== void 0 && k.current.onError?.();
      return;
    }
    if (v) {
      k.current.onAudioStatus?.({ status: "idle" });
      const Z = new Image();
      if (Z.crossOrigin = "anonymous", U) {
        let se = !1;
        const Se = () => {
          se || Z.naturalWidth > 0 && Z.naturalHeight > 0 && (se = !0, k.current.liveHandleRef && (k.current.liveHandleRef.current = {
            clipId: k.current.clipId,
            url: P,
            kind: "image",
            element: Z,
            ready: !0
          }), k.current.onReadyChange?.(!0), k.current.onFrameAvailable?.());
        };
        return k.current.liveHandleRef && (k.current.liveHandleRef.current = {
          clipId: k.current.clipId,
          url: P,
          kind: "image",
          element: Z,
          ready: !1
        }), Z.onload = Se, Z.onerror = () => {
          k.current.onReadyChange?.(!1), k.current.onError?.();
        }, k.current.onReadyChange?.(!1), Z.src = P, Z.complete && Z.naturalWidth > 0 && Se(), () => {
          Z.onload = null, Z.onerror = null, Z.removeAttribute("src"), k.current.liveHandleRef?.current?.element === Z && (k.current.liveHandleRef.current = null);
        };
      }
      const te = document.createElement("canvas");
      te.width = i, te.height = r;
      const le = te.getContext("2d", { willReadFrequently: !0 });
      return le ? (Z.onload = () => {
        const se = Z.naturalWidth, Se = Z.naturalHeight;
        if (!se || !Se) return;
        const X = Math.min(i / se, r / Se);
        p ? le.clearRect(0, 0, i, r) : (le.fillStyle = "#000", le.fillRect(0, 0, i, r)), le.drawImage(Z, (i - se * X) / 2, (r - Se * X) / 2, se * X, Se * X), k.current.onGetImageDataCall?.(), W({ url: P, frame: le.getImageData(0, 0, i, r) });
      }, Z.onerror = () => k.current.onError?.(), Z.src = P, () => {
        Z.onload = null, Z.onerror = null, Z.removeAttribute("src");
      }) : void 0;
    }
    const { entry: B } = Me.acquire(h, P, "video", {
      clipId: k.current.clipId,
      role: p ? "overlay" : "primary"
    }), R = B.element;
    if ($.current = R, U) {
      let Z = !1;
      const te = (se = !1) => {
        const Se = R.readyState >= 2 && !R.seeking;
        k.current.liveHandleRef && (k.current.liveHandleRef.current = {
          clipId: k.current.clipId,
          url: P,
          kind: "video",
          element: R,
          ready: Se
        }), Se && !Z && (Z = !0, k.current.onReadyChange?.(!0)), se && Se && k.current.onFrameAvailable?.();
      }, le = () => {
        te(!0), k.current.playing && R.paused && yt(R, k.current);
      };
      return R.onloadedmetadata = () => {
        yt(R, k.current, !0), te(!1);
      }, R.onloadeddata = le, R.oncanplay = le, R.onseeked = () => te(!0), R.onerror = () => {
        Z = !1, k.current.onReadyChange?.(!1), k.current.onError?.(), k.current.muted || k.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
      }, yt(R, k.current, !0), te(!1), Z || k.current.onReadyChange?.(!1), () => {
        $.current = null, k.current.liveHandleRef?.current?.element === R && (k.current.liveHandleRef.current = null), Me.release(h), k.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const re = document.createElement("canvas");
    re.width = i, re.height = r;
    const F = re.getContext("2d", { willReadFrequently: !0 });
    if (!F) {
      Me.release(h);
      return;
    }
    const V = (Z, te, le) => {
      if (!te || !le) return;
      const se = Math.min(i / te, r / le);
      p ? F.clearRect(0, 0, i, r) : (F.fillStyle = "#000", F.fillRect(0, 0, i, r)), F.drawImage(Z, (i - te * se) / 2, (r - le * se) / 2, te * se, le * se), k.current.onGetImageDataCall?.(), W({ url: P, frame: F.getImageData(0, 0, i, r) });
    };
    let E;
    const K = () => {
      !R.seeking && R.readyState >= 2 && (V(R, R.videoWidth, R.videoHeight), k.current.onFrameAvailable?.());
    }, T = () => {
      $.current === R && (K(), E = R.requestVideoFrameCallback(T));
    }, Q = () => {
      k.current.playing && R.paused && yt(R, k.current);
    };
    return R.onloadedmetadata = () => yt(R, k.current, !0), R.onloadeddata = () => {
      K(), Q();
    }, R.oncanplay = () => {
      K(), Q();
    }, R.onseeked = K, R.onerror = () => {
      k.current.onError?.(), k.current.muted || k.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
    }, R.requestVideoFrameCallback ? E = R.requestVideoFrameCallback(T) : R.ontimeupdate = K, yt(R, k.current, !0), R.readyState >= 2 && K(), () => {
      $.current = null, E !== void 0 && R.cancelVideoFrameCallback(E), Me.release(h), k.current.onAudioStatus?.({ status: "idle" });
    };
  }, [h, P, v, i, r, p, U]), c.useEffect(() => {
    $.current && (e?.id && En($.current, "video", e.id, p ? "overlay" : "primary"), U && k.current.liveHandleRef?.current?.element === $.current && (k.current.liveHandleRef.current = {
      ...k.current.liveHandleRef.current,
      clipId: e?.id,
      ready: $.current.readyState >= 2
    }), yt($.current, k.current));
  }, [P, e?.id, N, s, a, C, H, p, U]), U ? void 0 : M?.url === P ? M?.frame : void 0;
}
function go(e, n, s, a, i, r = !0, l, d) {
  const g = c.useId(), [p, m] = c.useState({}), h = c.useRef([]), f = c.useRef(/* @__PURE__ */ new Map()), v = c.useRef({ playing: n, onAnyReady: l, onFrameAvailable: d });
  v.current = { playing: n, onAnyReady: l, onFrameAvailable: d }, c.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const y = r ? e.map((M) => {
    const W = Ya(M.clip) ? M.clip.mediaRef.uri : Ja(M.clip, s), $ = `${i ?? ""}::${W ?? ""}`, N = W ? s?.[W] ?? p[$] : void 0, C = Qa(M.clip, M.sourceOffset);
    return { clip: M.clip, uri: W, cacheKey: $, url: N, sourceTime: C };
  }) : [], I = y.filter((M) => M.uri && !M.url).map((M) => M.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !I) return;
    let M = !0;
    for (const W of y) {
      if (!W.uri || W.url) continue;
      const { uri: $, cacheKey: N } = W;
      a($).then((C) => {
        !M || !C || m((j) => j[N] === C ? j : { ...j, [N]: C });
      }).catch(() => {
      });
    }
    return () => {
      M = !1;
    };
  }, [a, I]);
  const _ = y.map((M) => `${M.clip.id}:${M.url ?? ""}:${M.clip.mediaRef.kind}`).join("|"), P = () => {
    const M = [];
    for (const W of y) {
      const $ = f.current.get(W.clip.id);
      $ && M.push({
        clipId: W.clip.id,
        url: $.url,
        kind: $.kind,
        element: $.element,
        ready: $.ready
      });
    }
    h.current = M;
  };
  return c.useEffect(() => {
    const M = f.current, W = /* @__PURE__ */ new Set();
    for (const $ of y) {
      if (!$.url || !da.test($.url)) continue;
      W.add($.clip.id);
      const N = M.get($.clip.id);
      if (N && N.url === $.url) {
        N.sync($.sourceTime, v.current.playing);
        continue;
      }
      N && (N.cleanup(), M.delete($.clip.id));
      const { url: C, clip: j } = $, H = j.mediaRef.kind === "image", U = `overlay_zc_${g}_${j.id}`;
      if (H) {
        const k = new Image();
        k.crossOrigin = "anonymous";
        const B = {
          ownerId: U,
          url: C,
          kind: "image",
          element: k,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            k.onload = null, k.onerror = null, k.removeAttribute("src");
          }
        };
        k.onload = () => {
          k.naturalWidth > 0 && k.naturalHeight > 0 && (B.ready = !0, P(), v.current.onAnyReady?.());
        }, M.set(j.id, B), k.src = C, k.complete && k.naturalWidth > 0 && (B.ready = !0, v.current.onAnyReady?.());
      } else {
        const { entry: k } = Me.acquire(U, C, "video", {
          clipId: j.id,
          role: "overlay"
        }), B = k.element;
        let R = { sourceTime: $.sourceTime, playing: v.current.playing, muted: !0 };
        const re = {
          ownerId: U,
          url: C,
          kind: "video",
          element: B,
          ready: B.readyState >= 2,
          sync: (E, K) => {
            R = { sourceTime: E, playing: K, muted: !0 }, yt(B, R);
          },
          cleanup: () => {
            Me.release(U);
          }
        }, F = (E = !1) => {
          const K = B.readyState >= 2 && !B.seeking, T = re.ready;
          re.ready = K, K && (P(), T || v.current.onAnyReady?.(), E && v.current.onFrameAvailable?.()), R.playing && B.paused && yt(B, R);
        }, V = () => F(!0);
        B.onloadedmetadata = () => {
          yt(B, R, !0), F(!1);
        }, B.onloadeddata = V, B.oncanplay = V, B.onseeked = V, M.set(j.id, re), yt(B, R, !0);
      }
    }
    for (const [$, N] of M.entries())
      W.has($) || (N.cleanup(), M.delete($));
    P();
  }, [_, r]), c.useEffect(() => {
    for (const M of y)
      f.current.get(M.clip.id)?.sync(M.sourceTime, n);
    P();
  }, [n, e, _]), c.useEffect(() => () => {
    for (const M of f.current.values())
      M.cleanup();
    f.current.clear(), h.current = [];
  }, []), h;
}
function vo(e, n, s, a, i, r, l, d) {
  const g = c.useId(), [p, m] = c.useState({}), [h, f] = c.useState({}), v = c.useRef(/* @__PURE__ */ new Map()), y = c.useRef({ playing: n, width: s, height: a, onGetImageDataCall: d });
  y.current = { playing: n, width: s, height: a, onGetImageDataCall: d }, c.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const I = e.map((M) => {
    const W = Ya(M.clip) ? M.clip.mediaRef.uri : Ja(M.clip, i), $ = `${l ?? ""}::${W ?? ""}`, N = W ? i?.[W] ?? p[$] : void 0, C = Qa(M.clip, M.sourceOffset);
    return { clip: M.clip, uri: W, cacheKey: $, url: N, sourceTime: C };
  }), _ = I.filter((M) => M.uri && !M.url).map((M) => M.cacheKey).join("|");
  c.useEffect(() => {
    if (!r || !_) return;
    let M = !0;
    for (const W of I) {
      if (!W.uri || W.url) continue;
      const { uri: $, cacheKey: N } = W;
      r($).then((C) => {
        !M || !C || m((j) => j[N] === C ? j : { ...j, [N]: C });
      }).catch(() => {
      });
    }
    return () => {
      M = !1;
    };
  }, [r, _]);
  const P = I.map((M) => `${M.clip.id}:${M.url ?? ""}:${M.clip.mediaRef.kind}`).join("|");
  return c.useEffect(() => {
    const M = v.current, W = /* @__PURE__ */ new Set();
    for (const $ of I) {
      if (!$.url || !da.test($.url)) continue;
      W.add($.clip.id);
      const N = M.get($.clip.id);
      if (N && N.url === $.url) {
        N.sync($.sourceTime, y.current.playing);
        continue;
      }
      N && (N.cleanup(), M.delete($.clip.id));
      const { url: C, clip: j } = $, H = j.mediaRef.kind === "image", U = document.createElement("canvas");
      U.width = s, U.height = a;
      const k = U.getContext("2d", { willReadFrequently: !0 });
      if (!k) continue;
      const B = (R, re, F) => {
        if (!re || !F) return;
        const V = Math.min(s / re, a / F);
        k.clearRect(0, 0, s, a), k.drawImage(R, (s - re * V) / 2, (a - F * V) / 2, re * V, F * V), y.current.onGetImageDataCall?.();
        const E = k.getImageData(0, 0, s, a);
        f((K) => ({ ...K, [j.id]: E }));
      };
      if (H) {
        const R = new Image();
        R.crossOrigin = "anonymous", R.onload = () => B(R, R.naturalWidth, R.naturalHeight), R.src = C, M.set(j.id, {
          url: C,
          sync: () => {
          },
          cleanup: () => {
            R.onload = null, R.removeAttribute("src");
          }
        });
      } else {
        const R = `overlay_rgba_${g}_${j.id}`, { entry: re } = Me.acquire(R, C, "video", {
          clipId: j.id,
          role: "overlay"
        }), F = re.element;
        let V = { sourceTime: $.sourceTime, playing: y.current.playing, muted: !0 }, E;
        const K = () => {
          !F.seeking && F.readyState >= 2 && B(F, F.videoWidth, F.videoHeight);
        }, T = () => {
          M.has(j.id) && (K(), E = F.requestVideoFrameCallback(T));
        };
        F.onloadedmetadata = () => yt(F, V, !0), F.onloadeddata = K, F.oncanplay = K, F.onseeked = K, F.requestVideoFrameCallback ? E = F.requestVideoFrameCallback(T) : F.ontimeupdate = K, yt(F, V, !0), F.readyState >= 2 && K(), M.set(j.id, {
          url: C,
          sync: (Q, Z) => {
            V = { sourceTime: Q, playing: Z, muted: !0 }, yt(F, V);
          },
          cleanup: () => {
            E !== void 0 && F.cancelVideoFrameCallback(E), Me.release(R);
          }
        });
      }
    }
    for (const [$, N] of M.entries())
      W.has($) || (N.cleanup(), M.delete($), f((C) => {
        if (!($ in C)) return C;
        const j = { ...C };
        return delete j[$], j;
      }));
  }, [P, s, a]), c.useEffect(() => {
    for (const M of I)
      v.current.get(M.clip.id)?.sync(M.sourceTime, n);
  }, [n, e, P]), c.useEffect(() => () => {
    for (const M of v.current.values())
      M.cleanup();
    v.current.clear();
  }, []), h;
}
function xo(e, n, s, a, i) {
  const r = c.useId(), [l, d] = c.useState({}), [g, p] = c.useState({}), m = c.useRef(/* @__PURE__ */ new Map()), h = c.useRef({ clips: [], playing: n });
  c.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const f = e.map((C) => {
    const j = Ja(C.clip, s), H = `${i ?? ""}::${j ?? ""}`, U = j ? s?.[j] ?? l[H] : void 0;
    return {
      clipId: C.clip.id,
      uri: j,
      cacheKey: H,
      url: U,
      sourceTimeSec: C.sourceTimeSec,
      elementVolume: C.elementVolume
    };
  });
  h.current = { clips: f, playing: n };
  const v = c.useCallback((C, j) => {
    p((H) => {
      const U = H[C];
      return U?.status === j.status && U?.message === j.message ? H : { ...H, [C]: j };
    });
  }, []), y = f.filter((C) => C.uri && !C.url).map((C) => C.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !y) return;
    let C = !0;
    for (const j of f) {
      if (!j.uri || j.url) continue;
      const { uri: H, cacheKey: U } = j;
      a(H).then((k) => {
        !C || !k || d((B) => B[U] === k ? B : { ...B, [U]: k });
      }).catch(() => {
      });
    }
    return () => {
      C = !1;
    };
  }, [a, y]);
  const I = f.map((C) => `${C.clipId}:${C.url ?? ""}`).join("|"), _ = f.map((C) => `${C.clipId}:${C.sourceTimeSec.toFixed(3)}:${C.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const C = m.current, j = /* @__PURE__ */ new Set();
    for (const H of h.current.clips) {
      if (!H.url || !da.test(H.url)) continue;
      j.add(H.clipId);
      let U = C.get(H.clipId);
      if (U && U.url !== H.url && (Me.release(U.ownerId), C.delete(H.clipId), U = void 0), !U) {
        const k = `audio_${r}_${H.clipId}`, { entry: B } = Me.acquire(k, H.url, "audio", {
          clipId: H.clipId
        }), R = B.element, re = H.clipId, F = (E) => {
          const K = h.current.clips.find((T) => T.clipId === re);
          K && La(
            R,
            K.sourceTimeSec,
            K.elementVolume,
            h.current.playing,
            E,
            (T) => v(re, T)
          );
        }, V = () => {
          h.current.playing && R.paused && F(!1);
        };
        R.onloadedmetadata = () => F(!0), R.onloadeddata = V, R.oncanplay = V, R.onerror = () => v(re, { status: "error", message: "音频加载失败，请检查素材文件" }), F(!0), U = { url: H.url, ownerId: k, element: R }, C.set(H.clipId, U);
      }
    }
    for (const [H, U] of C.entries())
      j.has(H) || (Me.release(U.ownerId), C.delete(H));
    p((H) => {
      let U = !1;
      const k = {};
      for (const B of j)
        H[B] && (k[B] = H[B]);
      for (const B of Object.keys(H))
        j.has(B) || (U = !0);
      return U ? k : H;
    });
  }, [I, r, v]), c.useEffect(() => {
    for (const C of h.current.clips) {
      const j = m.current.get(C.clipId);
      j && La(
        j.element,
        C.sourceTimeSec,
        C.elementVolume,
        n,
        !1,
        (H) => v(C.clipId, H)
      );
    }
  }, [I, n, _, v]), c.useEffect(() => () => {
    for (const C of m.current.values())
      Me.release(C.ownerId);
    m.current.clear();
  }, []);
  const P = c.useCallback(() => {
    for (const [C, j] of m.current.entries()) {
      const H = h.current.clips.find((U) => U.clipId === C);
      H && La(
        j.element,
        H.sourceTimeSec,
        H.elementVolume,
        h.current.playing,
        !1,
        (U) => v(C, U)
      );
    }
  }, [v]), M = Object.values(g), W = M.find((C) => C.status === "error");
  if (W) return { ...W, retryAudioPlayback: P };
  const $ = M.find((C) => C.status === "blocked");
  return $ ? { ...$, retryAudioPlayback: P } : {
    status: n && M.some((C) => C.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: P
  };
}
function La(e, n, s, a, i = !1, r) {
  const l = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = l <= 0, e.volume = l, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, g = Math.min(Math.max(0, n), d);
    Number.isFinite(g) && (!a || i || !e.seeking) && Math.abs(e.currentTime - g) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = g);
  }
  a && e.paused ? ki(e, r, l > 0) : a && !e.paused && r?.({ status: "playing" });
}
function yt(e, { sourceTime: n, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, l = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, g = Math.min(Math.max(0, n), d);
  Number.isFinite(g) && (!s || l || !e.seeking) && Math.abs(e.currentTime - g) > (s && !l ? 0.35 : 2e-3) && (e.currentTime = g), s && e.paused ? ki(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const yo = 16;
function $c({
  testId: e,
  orientation: n,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: l = !1,
  stepPx: d = yo,
  title: g,
  onResizeStart: p,
  onResize: m,
  onResizeEnd: h,
  onReset: f
}) {
  const [v, y] = c.useState(!1), I = c.useRef(null), _ = c.useRef(null), P = c.useRef({
    min: i,
    max: r,
    reverseDelta: l,
    orientation: n,
    onResize: m,
    onResizeEnd: h
  });
  P.current = {
    min: i,
    max: r,
    reverseDelta: l,
    orientation: n,
    onResize: m,
    onResizeEnd: h
  };
  const M = c.useCallback(() => {
    const N = I.current;
    if (N) {
      if (I.current = null, _.current = null, N.cleanup(), N.captureElement && typeof N.captureElement.releasePointerCapture == "function")
        try {
          N.captureElement.releasePointerCapture(N.pointerId);
        } catch {
        }
      y(!1), P.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    M();
  }, [M]);
  const W = (N) => {
    if (typeof N.button == "number" && N.button !== 0) return;
    N.preventDefault(), N.stopPropagation(), M();
    const C = N.currentTarget, j = N.pointerId;
    if (_.current = j, typeof C.setPointerCapture == "function")
      try {
        C.setPointerCapture(j);
      } catch {
      }
    const H = n === "vertical" ? N.clientX : N.clientY, U = a, k = (R) => {
      const re = R;
      if (_.current !== null && typeof re.pointerId == "number" && re.pointerId !== _.current)
        return;
      const F = P.current, V = F.orientation === "vertical" ? re.clientX : re.clientY;
      if (!Number.isFinite(V)) return;
      const E = V - H, K = F.reverseDelta ? -E : E, T = Math.max(
        F.min,
        Math.min(Math.max(F.min, F.max), Math.round(U + K))
      );
      F.onResize(T);
    }, B = (R) => {
      R.type !== "blur" && _.current !== null && typeof R.pointerId == "number" && R.pointerId !== _.current || M();
    };
    typeof window < "u" && (window.addEventListener("pointermove", k), window.addEventListener("pointerup", B), window.addEventListener("pointercancel", B), window.addEventListener("blur", B)), I.current = {
      startPos: H,
      startValue: U,
      pointerId: N.pointerId,
      captureElement: C,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", B), window.removeEventListener("pointercancel", B), window.removeEventListener("blur", B));
      }
    }, y(!0), p?.();
  }, $ = (N) => {
    let C = 0;
    if (n === "vertical" ? N.key === "ArrowRight" ? C = 1 : N.key === "ArrowLeft" && (C = -1) : N.key === "ArrowDown" ? C = 1 : N.key === "ArrowUp" && (C = -1), C === 0) return;
    N.preventDefault();
    const j = (l ? -C : C) * d, H = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + j))
    );
    m(H);
  };
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": n,
      "aria-label": s,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, r),
      "aria-valuenow": Math.round(a),
      tabIndex: 0,
      title: g ?? s,
      "data-testid": e,
      "data-dragging": v ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${v ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: W,
      onKeyDown: $,
      onDoubleClick: (N) => {
        N.preventDefault(), N.stopPropagation(), f();
      }
    }
  );
}
function No(e, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Co(e, n, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const l = s?.liveSyncPhase;
  return l === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : l === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : l === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function ko(e, n) {
  const s = n?.status ?? "not_connected", a = n?.repoFullName, i = a ? a.split("/")[1] || a : void 0, r = n?.branch || "main", l = n?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return i ? {
        label: `${i} · ${r}`,
        dotClass: "dot-ok",
        title: a
      } : {
        label: e === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
    case "dirty_changes":
      return i ? {
        label: l > 0 ? `${i} · ${l} 待同步` : `${i} · 待同步`,
        dotClass: "dot-warn",
        title: a
      } : {
        label: e === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
    case "auth_required":
      return {
        label: e === "zh-CN" ? "GitHub · 未登录" : "GitHub · Sign In",
        dotClass: "dot-warn"
      };
    case "syncing":
      return {
        label: e === "zh-CN" ? "同步中…" : "Syncing…",
        dotClass: "dot-active",
        title: a
      };
    case "error":
      return {
        label: e === "zh-CN" ? "GitHub · 同步异常" : "GitHub · Error",
        dotClass: "dot-error",
        title: a
      };
    case "not_connected":
    default:
      return {
        label: e === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
  }
}
function wo() {
  return /* @__PURE__ */ t.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx(
    "path",
    {
      d: "M2 4.25C2 3.56 2.56 3 3.25 3h3.1l1.2 1.5h5.2c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H3.25C2.56 13 2 12.44 2 11.75v-7.5z",
      stroke: "currentColor",
      strokeWidth: "1.35",
      strokeLinejoin: "round"
    }
  ) });
}
function So() {
  return /* @__PURE__ */ t.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const _c = c.memo(function({
  projectName: n,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: r = null,
  splitCompareOpen: l = !1,
  pluginProposalsOpen: d = !1,
  orcaConnection: g,
  orcaHostProbe: p,
  activeBotCount: m,
  pendingProposalCount: h,
  pendingNeedsMeCount: f = 0,
  githubBinding: v,
  orcaPopoverOpen: y,
  githubPopoverOpen: I,
  systemPopoverOpen: _,
  projectMenuOpen: P = !1,
  onRenameProject: M,
  onToggleProjectMenu: W,
  onToggleOrcaPopover: $,
  onToggleGitHubPopover: N,
  onToggleSplitCompare: C,
  onTogglePluginProposals: j,
  onOpenExportModal: H,
  onToggleLocale: U,
  onToggleSystemPopover: k
}) {
  const [B, R] = c.useState(!1), [re, F] = c.useState(n), V = () => {
    R(!1);
    const Z = re.trim();
    Z && Z !== n ? M(Z) : F(n);
  }, E = No(p, g), K = Co(
    s,
    p,
    g,
    m,
    h,
    f
  ), T = ko(s, v), Q = h + f;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          B ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: re,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (Z) => F(Z.target.value),
              onBlur: V,
              onKeyDown: (Z) => {
                Z.key === "Enter" && V(), Z.key === "Escape" && (F(n), R(!1));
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
                F(n), R(!0);
              },
              children: /* @__PURE__ */ t.jsx("span", { className: "aio-title-text", children: n })
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn aio-open-project-btn ${P ? "aio-pill-btn-open" : ""}`,
              "data-testid": "topbar-open-project-menu-btn",
              "aria-expanded": P,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开已有项目或新建工程 (Cmd+O)" : "Open or switch project (Cmd+O)",
              onClick: W,
              children: [
                /* @__PURE__ */ t.jsx(wo, {}),
                /* @__PURE__ */ t.jsx("span", { children: s === "zh-CN" ? "打开项目 ▾" : "Open ▾" })
              ]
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${E}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsxs("span", { children: [
                  i ?? "Orca 原生协作群",
                  r ? ` · ★ ${r}` : ""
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
              onClick: j,
              children: /* @__PURE__ */ t.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${Q})` : `Proposals / Needs Me (${Q})` })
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
              onClick: C,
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
              onClick: H,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${_ ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": _,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: k,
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
              onClick: $,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${E}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: K })
              ]
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              title: T.title,
              onClick: N,
              children: [
                /* @__PURE__ */ t.jsx(So, {}),
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${T.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: T.label })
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
              onClick: H,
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
              onClick: U,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${_ ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": _,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: k,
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
function Mo(e, n) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(n));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function Io(e, n) {
  const s = Mo(e, n);
  return `${Math.round(e / s)}:${Math.round(n / s)}`;
}
function jo(e) {
  let n = 0;
  for (const s of e.tracks)
    for (const a of s.clips) {
      const i = de(a.timelineStart) + de(a.sourceRange.duration);
      i > n && (n = i);
    }
  return n;
}
const To = c.memo(function({
  locale: n,
  project: s,
  importingProject: a = !1,
  onSwitchTimeline: i,
  onCreateTimeline: r,
  onDuplicateTimeline: l,
  onRenameTimeline: d,
  onDeleteTimeline: g,
  onImportProjectAsTimeline: p
}) {
  const m = Vi(s), h = qi(s), [f, v] = c.useState(null), [y, I] = c.useState(""), _ = c.useRef(!1), P = (N) => {
    d && (_.current = !1, v(N.id), I(N.name));
  }, M = (N) => {
    if (_.current) return;
    _.current = !0;
    const C = y.trim();
    v(null), C && C !== N.name && d && d(N.id, C);
  }, W = () => {
    _.current || (_.current = !0, v(null));
  }, $ = m.length > 1 && !!g;
  return /* @__PURE__ */ t.jsxs(
    "div",
    {
      className: "aio-timeline-tabbar",
      "data-testid": "timeline-tab-bar",
      role: "tablist",
      "aria-label": n === "zh-CN" ? "多时间轴列表" : "Timelines",
      children: [
        /* @__PURE__ */ t.jsx("div", { className: "aio-timeline-tabs-scroll", children: m.map((N) => {
          const C = N.id === h, j = f === N.id, H = jo(N), U = Io(N.settings.width, N.settings.height);
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": C,
              tabIndex: 0,
              className: `aio-tl-tab ${C ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${N.id}`,
              onClick: () => {
                j || i?.(N.id);
              },
              onKeyDown: (k) => {
                !j && (k.key === "Enter" || k.key === " ") && (k.preventDefault(), i?.(N.id));
              },
              onDoubleClick: (k) => {
                k.stopPropagation(), P(N);
              },
              children: [
                j ? /* @__PURE__ */ t.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${N.id}`,
                    value: y,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (k) => k.stopPropagation(),
                    onChange: (k) => I(k.target.value),
                    onBlur: () => M(N),
                    onKeyDown: (k) => {
                      k.key === "Enter" ? (k.preventDefault(), M(N)) : k.key === "Escape" && (k.preventDefault(), k.stopPropagation(), W());
                    }
                  }
                ) : /* @__PURE__ */ t.jsx("span", { className: "aio-tl-tab-name", title: `${N.name} (${U}, ${N.settings.fps}fps)`, children: N.name }),
                /* @__PURE__ */ t.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  U,
                  " · ",
                  H.toFixed(1),
                  "s"
                ] }),
                d && !j && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${N.id}`,
                    title: n === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": n === "zh-CN" ? `重命名 ${N.name}` : `Rename ${N.name}`,
                    onClick: (k) => {
                      k.stopPropagation(), P(N);
                    },
                    children: "✎"
                  }
                ),
                l && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${N.id}`,
                    title: n === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": n === "zh-CN" ? `复制 ${N.name}` : `Duplicate ${N.name}`,
                    onClick: (k) => {
                      k.stopPropagation(), l(N.id);
                    },
                    children: "⧉"
                  }
                ),
                $ && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${N.id}`,
                    title: n === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": n === "zh-CN" ? `删除 ${N.name}` : `Delete ${N.name}`,
                    onClick: (k) => {
                      k.stopPropagation(), g?.(N.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            N.id
          );
        }) }),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-tabbar-actions", children: [
          r && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-add-btn",
              onClick: r,
              children: n === "zh-CN" ? "+ 新建时间轴" : "+ New Timeline"
            }
          ),
          l && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-duplicate-btn",
              onClick: () => l(h),
              children: n === "zh-CN" ? "复制当前" : "Duplicate"
            }
          ),
          p && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-import-btn",
              disabled: a,
              onClick: p,
              children: a ? n === "zh-CN" ? "导入中…" : "Importing…" : n === "zh-CN" ? "导入工程为时间轴" : "Import Project"
            }
          )
        ] })
      ]
    }
  );
});
function Dc({
  presence: e,
  containerRef: n,
  hidden: s = !1,
  nowMs: a,
  reducedMotion: i
}) {
  const [r, l] = c.useState(
    () => a ?? Date.now()
  ), [d, g] = c.useState(0), p = a ?? r, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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
    () => s ? [] : no(e, n?.current, p),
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
const Eo = 8, ra = 0.05, Ro = 184;
function Hs(e) {
  let n = !0, s = !1;
  const a = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, i = (g) => {
    n && e.onMove(g);
  }, r = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", d), e.windowTarget.removeEventListener("pointercancel", l), e.windowTarget.removeEventListener("blur", l), e.windowTarget.removeEventListener("lostpointercapture", l), e.captureTarget?.removeEventListener("lostpointercapture", l);
  }, l = () => {
    if (n) {
      n = !1, r();
      try {
        e.onAbort();
      } finally {
        a();
      }
    }
  }, d = () => {
    if (n) {
      n = !1, r();
      try {
        e.onCommit();
      } catch (g) {
        e.onCommitError?.(g);
      } finally {
        a();
      }
    }
  };
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", d), e.windowTarget.addEventListener("pointercancel", l), e.windowTarget.addEventListener("blur", l), e.windowTarget.addEventListener("lostpointercapture", l), e.captureTarget?.addEventListener("lostpointercapture", l), {
    isActive: () => n,
    dispose: () => {
      l();
    }
  };
}
function $o() {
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
function _o(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Do(e, n) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, a = /* @__PURE__ */ new Map();
  for (const i of e) {
    s[i.kind] += 1;
    const r = s[i.kind];
    if (i.kind === "video") {
      const l = `V${r}`;
      a.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? r === 1 ? "V1 主画面" : `${l} 叠加画面` : `${l} Video`
      });
    } else if (i.kind === "take-candidates") {
      const l = `T${r}`;
      a.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? `${l} 候选镜头` : `${l} Takes`
      });
    } else if (i.kind === "audio") {
      const l = `A${r}`;
      a.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? r === 1 ? i.markers.some((d) => d.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${l} 辅助音频` : `${l} Audio`
      });
    } else {
      const l = `S${r}`;
      a.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? `${l} 字幕` : `${l} Captions`
      });
    }
  }
  return a;
}
function Fo(e) {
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
function Ao(e, n) {
  const s = Math.max(1, Cn(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const l = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, l);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function Po(e, n) {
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
const Lo = (e) => () => {
};
function es(e, n, s) {
  const a = c.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return c.useSyncExternalStore(
    n ?? Lo,
    a,
    () => e
  );
}
const Bo = c.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: l
}) {
  const d = es(n, s, a);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: ua(d)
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
        max: i,
        step: 1,
        value: d.value,
        onChange: (g) => l(Xt(Number(g.target.value), r))
      }
    )
  ] });
}), Oo = c.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const l = es(n, s, a), d = Math.min(100, Math.max(0, l.value / Math.max(1, i) * 100));
  return c.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(l.value));
  }, [l.value, r]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${d}%` },
      title: ua(l)
    }
  );
}), zo = c.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = es(n, s, a), l = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${l}%` },
      "aria-hidden": "true"
    }
  );
}), Fc = c.memo(function({
  onImportMedia: n,
  importingMedia: s,
  locale: a,
  project: i,
  tracks: r,
  playhead: l,
  subscribePlayhead: d,
  getPlayhead: g,
  selectedClipId: p,
  botPresence: m,
  botActions: h,
  choreoEnteringTargets: f,
  canUndo: v = !1,
  canRedo: y = !1,
  lastTimelineError: I = null,
  nowMs: _,
  onSelectClip: P,
  onScrubPlayhead: M,
  onSplitAtPlayhead: W,
  onSplitClipAtFrame: $,
  onMoveClip: N,
  onTrimClip: C,
  onRippleDeleteClip: j,
  onCloseTrackGaps: H,
  onSnapCutsToBeats: U,
  onToggleTrackSolo: k,
  onToggleTrackMute: B,
  onToggleTrackLock: R,
  onAddVideoTrack: re,
  onAddAudioTrack: F,
  onInsertMediaClip: V,
  onUpsertSubtitleCue: E,
  onUndo: K,
  onRedo: T,
  onBeginTimelineTransaction: Q,
  onEndTimelineTransaction: Z,
  trackDensity: te,
  onChangeTrackDensity: le,
  isExpanded: se = !1,
  onToggleExpand: Se,
  onSwitchTimeline: X,
  onCreateTimeline: Ce,
  onDuplicateTimeline: Be,
  onRenameTimeline: ln,
  onDeleteTimeline: Ze,
  onImportProjectAsTimeline: dn,
  importingTimelineProject: kn = !1
}) {
  const [at, Wt] = c.useState("select"), [_t, un] = c.useState(!0), [Ie, Dt] = c.useState(1), [Zt, Ut] = c.useState("standard"), ze = te ?? Zt, Vt = c.useCallback(
    (u) => {
      le ? le(u) : Ut(u);
    },
    [le]
  ), Nt = c.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const S = Math.max(Un, Math.min(Vn, u)), w = Math.round(S / ra) * ra, z = Math.max(Un, Math.min(Vn, w));
    return Number(z.toFixed(2));
  }, []), [en, ht] = c.useState(!1), [qt, Ct] = c.useState(null), [mn, Ft] = c.useState(
    null
  ), [pt, Ue] = c.useState(null), [At, kt] = c.useState(null), [ke, wn] = c.useState(null), [Gt, Sn] = c.useState(
    () => _ ?? Date.now()
  ), Je = c.useRef(null), tn = c.useRef(null), Pt = c.useRef(null), Qe = c.useCallback(
    () => g ? g() : l,
    [g, l]
  ), wt = c.useRef({ zoom: 1, displayTotalFrames: 1 }), Ae = c.useRef(null), He = c.useRef(null), st = c.useRef(null);
  st.current = pt;
  const Ve = c.useRef(null);
  Ve.current = At;
  const St = c.useRef(
    $o()
  ), it = c.useRef(null), hn = c.useRef(null), $n = _ ?? Gt;
  c.useEffect(() => {
    if (_ !== void 0 || m.length === 0) return;
    Sn(Date.now());
    const u = setInterval(() => {
      Sn(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [_, m]), c.useEffect(() => () => {
    it.current?.dispose(), it.current = null, Ae.current && clearTimeout(Ae.current), He.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(He.current);
  }, []);
  const qe = c.useCallback((u) => {
    wn(u), Ae.current && clearTimeout(Ae.current), Ae.current = setTimeout(() => {
      wn(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!I) {
      hn.current = null;
      return;
    }
    I !== hn.current && (hn.current = I, qe(I));
  }, [I, qe]);
  const ue = i.settings.fps, Te = Pr(i, 15), be = Ie < 1 ? Math.max(Te, Math.round(Te / Ie)) : Te, ft = c.useMemo(
    () => r.reduce((u, S) => u + S.clips.length, 0),
    [r]
  ) === 0, Mt = c.useMemo(
    () => Do(r, a),
    [r, a]
  ), nn = c.useMemo(() => Lr(i), [i]), bt = c.useMemo(
    () => nn.filter((u) => u.isDownbeat).map((u) => u.frame),
    [nn]
  ), It = c.useMemo(
    () => Ki(i),
    [i]
  ), an = c.useMemo(
    () => Br(be, ue, Ie),
    [be, ue, Ie]
  );
  wt.current = { zoom: Ie, displayTotalFrames: be };
  const Ee = c.useCallback(
    (u, S) => {
      const w = u.getBoundingClientRect(), z = Je.current?.getBoundingClientRect() ?? null, Y = u.scrollLeft, J = u.clientWidth > 0 ? u.clientWidth : w.width, G = z && z.width > 0 ? Math.max(0, z.left - w.left + Y) : Ro, O = z && z.width > 0 ? z.width : u.scrollWidth > G ? u.scrollWidth - G : J > G ? Math.max(
        1,
        (S > 1 ? J * S : J) - G
      ) : 0, me = u.scrollWidth > J ? u.scrollWidth - J : S > 1 && J > 0 ? Math.max(0, Math.round(J * S) - J) : 0;
      return {
        scrollRect: w,
        rulerRect: z,
        oldScrollLeft: Y,
        viewportWidth: J,
        gutterWidth: G,
        trackWidth: O,
        maxScrollLeft: me
      };
    },
    []
  ), sn = c.useCallback(
    (u) => {
      const S = tn.current;
      if (!S) return;
      const w = wt.current, z = Ee(S, w.zoom);
      if (z.trackWidth <= 0) return;
      let Y;
      if (typeof u == "number" && Number.isFinite(u))
        Y = u;
      else {
        const me = Math.min(
          100,
          Math.max(0, Qe().value / Math.max(1, w.displayTotalFrames) * 100)
        ), Ne = z.scrollRect.left + z.gutterWidth - z.oldScrollLeft + me / 100 * z.trackWidth, je = z.scrollRect.left + z.gutterWidth, ot = z.scrollRect.left + z.viewportWidth;
        Ne >= je && Ne <= ot ? Y = Ne : Y = je + Math.max(0, ot - je) / 2;
      }
      const J = Y - z.scrollRect.left - z.gutterWidth, O = (z.oldScrollLeft + J) / z.trackWidth * Math.max(1, w.displayTotalFrames);
      Pt.current = {
        anchorFrame: O,
        anchorViewportOffset: J,
        gutterWidth: z.gutterWidth
      };
    },
    [Ee, Qe]
  ), Pe = c.useCallback(
    (u, S) => {
      Pt.current || sn(S), Dt((w) => {
        const z = typeof u == "function" ? u(w) : u;
        return Nt(z);
      });
    },
    [sn, Nt]
  );
  c.useLayoutEffect(() => {
    const u = Pt.current;
    if (!u) return;
    Pt.current = null;
    const S = tn.current;
    if (!S) return;
    const w = Ee(S, Ie);
    if (w.trackWidth <= 0) return;
    const Y = u.anchorFrame / Math.max(1, be) * w.trackWidth - u.anchorViewportOffset, J = Math.max(
      0,
      Math.min(w.maxScrollLeft, Math.round(Y))
    );
    S.scrollLeft = J;
  }, [Ie, be, Ee]), c.useEffect(() => {
    const u = tn.current;
    if (!u) return;
    const S = (w) => {
      if (!(w.ctrlKey || w.metaKey)) return;
      w.preventDefault();
      const z = w.deltaY < 0, Y = z ? 1.2 : 1 / 1.2;
      Pe((J) => {
        let G = Nt(J * Y);
        return z && G <= J && J < Vn ? G = Nt(J + ra) : !z && G >= J && J > Un && (G = Nt(J - ra)), G;
      }, w.clientX);
    };
    return u.addEventListener("wheel", S, { passive: !1 }), () => {
      u.removeEventListener("wheel", S);
    };
  }, [Nt, Pe]);
  const fn = c.useCallback(
    (u) => {
      const S = u && u > 0 ? u : Je.current?.getBoundingClientRect().width || 960, w = Math.max(1, be / Math.max(1, ue));
      return Math.max(10, S / w);
    },
    [be, ue]
  ), bn = c.useCallback(
    (u) => {
      const S = [];
      for (const w of r)
        for (const z of w.clips) {
          if (u && z.id === u) continue;
          const Y = z.timelineStart.value, J = Y + Cn(z, ue);
          S.push(Y, J);
        }
      return S;
    },
    [r, ue]
  ), Yt = c.useCallback(
    (u, S) => Xi({
      rawFrame: u,
      snappingEnabled: _t,
      snapTolerancePx: Eo,
      zoomPxPerSec: fn(S?.laneWidthPx),
      fps: ue,
      playheadFrame: S?.excludePlayhead ? -1 : Qe().value,
      clipEdgeFrames: bn(S?.excludeClipId),
      downbeatFrames: bt
    }),
    [
      _t,
      fn,
      ue,
      Qe,
      bn,
      bt
    ]
  ), gt = c.useCallback(
    (u) => u ? r.find((S) => S.clips.some((w) => w.id === u)) ?? null : null,
    [r]
  ), et = c.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const w = Mt.get(u.id)?.shortLabel ?? u.name;
      return qe(
        a === "zh-CN" ? `「${w}」轨道已锁定，请先解锁后再编辑` : `Track "${w}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Mt, qe, a]
  ), tt = c.useCallback(() => {
    if (!p) return;
    const u = gt(p);
    et(u) || W(p);
  }, [p, gt, et, W]), rn = c.useCallback(() => {
    if (!p || !j) return;
    const u = gt(p);
    et(u) || (j(p), qe(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    p,
    j,
    gt,
    et,
    qe,
    a
  ]), _n = c.useCallback(() => {
    const u = gt(p), S = u && u.kind === "video" ? u : r.find((w) => w.kind === "video") ?? r[0];
    S && (et(S) || H(S.id));
  }, [p, gt, r, et, H]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const u = (S) => {
      if (_o(S.target)) return;
      const w = S.key.toLowerCase();
      if ((S.metaKey || S.ctrlKey) && w === "b") {
        S.preventDefault(), tt();
        return;
      }
      if (!(S.metaKey || S.ctrlKey || S.altKey)) {
        if (S.shiftKey && w === "z") {
          S.preventDefault(), Dt(1);
          return;
        }
        if (w === "a" || w === "v") {
          S.preventDefault(), Wt("select"), Ct(null);
          return;
        }
        if (w === "b") {
          S.preventDefault(), Wt("blade");
          return;
        }
        if (w === "n") {
          S.preventDefault(), un((z) => !z);
          return;
        }
        (S.key === "Delete" || S.key === "Backspace") && p && j && (S.preventDefault(), rn());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    tt,
    rn,
    p,
    j
  ]);
  const jt = c.useCallback(
    (u, S) => {
      const w = Math.max(1, S.width), z = Math.min(1, Math.max(0, (u - S.left) / w)), Y = Math.min(Te, Math.round(z * be)), J = Yt(Y, {
        excludePlayhead: !0,
        laneWidthPx: w
      });
      Ft(J.guideFrame), M(Xt(J.frame, ue));
    },
    [Te, be, Yt, M, ue]
  ), ee = (u) => {
    if (u.button !== 0) return;
    const S = Je.current;
    if (!S) return;
    u.preventDefault(), it.current?.dispose(), it.current = null;
    let w = null;
    const z = () => {
      He.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(He.current), He.current = null), w = null;
    }, Y = () => {
      He.current = null, !(w === null || !Je.current) && (jt(w, Je.current.getBoundingClientRect()), w = null);
    }, J = Hs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: Q,
      onEndTransaction: () => {
        it.current = null, Z?.();
      },
      onMove: (G) => {
        w = G.clientX, typeof requestAnimationFrame == "function" ? He.current === null && (He.current = requestAnimationFrame(Y)) : Y();
      },
      onCommit: () => {
        const G = w;
        z(), G !== null && Je.current && jt(G, Je.current.getBoundingClientRect()), Ft(null);
      },
      onAbort: () => {
        z(), Ft(null);
      },
      onCommitError: (G) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", G);
      }
    });
    it.current = J;
    try {
      const G = S.getBoundingClientRect();
      jt(u.clientX, G);
    } catch (G) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", G), J.dispose();
    }
  }, rt = (u, S, w, z) => {
    if (u.button !== 0 || at === "blade" && S === "move" || (u.stopPropagation(), et(w))) return;
    it.current?.dispose(), it.current = null;
    const J = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), G = Math.max(1, J?.width ?? 960), O = z.timelineStart.value, me = Math.max(1, Cn(z, ue)), Ne = O + me, je = Math.max(0, z.sourceRange.startTime.value), ot = Ao(z, ue);
    let Bt = 0, nt;
    if (w.kind === "video" || w.kind === "subtitle")
      for (const L of w.clips) {
        if (L.id === z.id) continue;
        const q = L.timelineStart.value, he = q + Cn(L, ue);
        he <= O && he > Bt && (Bt = he), q >= Ne && (nt === void 0 || q < nt) && (nt = q);
      }
    P(z.id);
    const ct = {
      kind: S,
      clipId: z.id,
      sourceTrackId: w.id,
      sourceTrackKind: w.kind,
      startClientX: u.clientX,
      origStartFrame: O,
      origDurationFrames: me,
      origSourceInFrame: je,
      mediaDurationFrames: ot,
      minNeighborStartFrame: Bt,
      maxNeighborEndFrame: nt,
      laneWidthPx: G,
      currentStartFrame: O,
      currentDurationFrames: me,
      targetTrackId: w.id,
      targetTrackKind: w.kind,
      deltaFrames: 0
    };
    Ue(ct), st.current = ct;
    const Xe = (L) => {
      const q = st.current;
      if (!q) return;
      const he = L.clientX - q.startClientX, $e = Math.round(he / q.laneWidthPx * be);
      if (q.kind === "move") {
        const Oe = Math.max(0, q.origStartFrame + $e), ve = Yt(Oe, {
          excludeClipId: q.clipId,
          laneWidthPx: q.laneWidthPx
        });
        Ft(ve.guideFrame);
        let ge = q.targetTrackId, ye = q.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const on = document.elementsFromPoint(
            L.clientX,
            L.clientY
          );
          for (const Jt of on) {
            const gn = Jt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (gn) {
              const vn = r.find((An) => An.id === gn);
              vn && (ge = vn.id, ye = vn.kind);
              break;
            }
          }
        }
        const We = {
          ...q,
          currentStartFrame: ve.frame,
          targetTrackId: ge,
          targetTrackKind: ye,
          deltaFrames: ve.frame - q.origStartFrame
        };
        st.current = We, Ue(We);
      } else if (q.kind === "trim-in") {
        const Oe = q.origStartFrame + $e, ve = Yt(Oe, {
          excludeClipId: q.clipId,
          laneWidthPx: q.laneWidthPx
        }), ge = gs({
          edge: "in",
          currentStartFrame: q.origStartFrame,
          currentEndFrame: q.origStartFrame + q.origDurationFrames,
          currentSourceInFrame: q.origSourceInFrame,
          currentSourceOutFrame: q.origSourceInFrame + q.origDurationFrames,
          mediaDurationFrames: q.mediaDurationFrames,
          requestedFrame: ve.frame,
          fps: ue,
          minStartFrame: q.minNeighborStartFrame
        });
        Ft(ve.snapped ? ge.clampedFrame : null);
        const ye = {
          ...q,
          currentStartFrame: ge.nextStartFrame,
          currentDurationFrames: ge.nextEndFrame - ge.nextStartFrame,
          deltaFrames: ge.nextStartFrame - q.origStartFrame
        };
        st.current = ye, Ue(ye);
      } else {
        const Oe = q.origStartFrame + q.origDurationFrames, ve = Oe + $e, ge = Yt(ve, {
          excludeClipId: q.clipId,
          laneWidthPx: q.laneWidthPx
        }), ye = gs({
          edge: "out",
          currentStartFrame: q.origStartFrame,
          currentEndFrame: Oe,
          currentSourceInFrame: q.origSourceInFrame,
          currentSourceOutFrame: q.origSourceInFrame + q.origDurationFrames,
          mediaDurationFrames: q.mediaDurationFrames,
          requestedFrame: ge.frame,
          fps: ue,
          maxEndFrame: q.maxNeighborEndFrame
        });
        Ft(ge.snapped ? ye.clampedFrame : null);
        const We = {
          ...q,
          currentDurationFrames: ye.nextEndFrame - ye.nextStartFrame,
          deltaFrames: ye.nextEndFrame - Oe
        };
        st.current = We, Ue(We);
      }
    }, lt = Hs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: Q,
      onEndTransaction: () => {
        it.current = null, Z?.();
      },
      onMove: Xe,
      onAbort: () => {
        st.current = null, Ue(null), Ft(null);
      },
      onCommit: () => {
        const L = st.current;
        if (st.current = null, Ue(null), Ft(null), !!L)
          if (L.kind === "move") {
            const q = r.find(
              (he) => he.id === L.targetTrackId
            );
            q && q.kind !== L.sourceTrackKind ? qe(
              a === "zh-CN" ? `「${Ws(L.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${L.sourceTrackKind} clip onto ${q.kind} track`
            ) : q && q.locked ? et(q) : N && (L.currentStartFrame !== L.origStartFrame || L.targetTrackId !== L.sourceTrackId) && N(
              L.clipId,
              L.targetTrackId,
              Xt(L.currentStartFrame, ue)
            );
          } else L.kind === "trim-in" && C ? L.deltaFrames !== 0 && C(
            L.clipId,
            "in",
            Xt(L.deltaFrames, ue)
          ) : L.kind === "trim-out" && C && L.deltaFrames !== 0 && C(
            L.clipId,
            "out",
            Xt(L.deltaFrames, ue)
          );
      },
      onCommitError: (L) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", L), qe(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    it.current = lt;
  }, Dn = (u, S) => {
    const w = S.timelineStart.value, z = Math.max(1, Cn(S, ue)), Y = w + z, G = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let O;
    if (G && G.width > 0) {
      const je = Math.min(
        1,
        Math.max(0, (u.clientX - G.left) / G.width)
      );
      O = Math.round(je * be);
    } else
      O = Math.round(w + z / 2);
    const me = Yt(O, {
      excludeClipId: S.id,
      laneWidthPx: G?.width
    }), Ne = bs(ue);
    return z >= Ne * 2 ? Math.min(Y - Ne, Math.max(w + Ne, me.frame)) : Math.min(Y - 1, Math.max(w + 1, me.frame));
  }, Fn = (u, S, w) => {
    if (at === "blade") {
      if (u.stopPropagation(), et(S)) return;
      const z = w.timelineStart.value, Y = Math.max(1, Cn(w, ue)), J = z + Y, G = bs(ue), O = qt && qt.clipId === w.id ? qt.frame : Dn(u, w);
      if (Y < G * 2 || O - z < G || J - O < G) {
        qe(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${G} 帧` : `Cannot split: both resulting segments must be at least ${G} frames`
        ), Ct(null);
        return;
      }
      $ ? $(w.id, O) : (M(Xt(O, ue)), W(w.id)), Ct(null);
      return;
    }
    P(w.id);
  }, Tt = (u, S, w) => {
    if (!V) return;
    const z = u.kind === "audio" ? "audio" : "video", Y = S ? r.find((G) => G.id === S) : (() => {
      const G = r.filter((me) => me.kind === z);
      return G.find((me) => !me.locked) ?? G[0];
    })();
    if (!Y) return;
    if (Y.kind !== z) {
      qe(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Ws(Y.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (et(Y)) return;
    V(Y.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: w ?? Qe().value,
      durationFrames: Math.min(u.durationFrames, Math.round(ue * 4)),
      mode: "insert"
    });
    const J = Mt.get(Y.id);
    qe(
      a === "zh-CN" ? `已将素材插入到 ${J?.shortLabel ?? Y.name}` : `Inserted media onto ${J?.shortLabel ?? Y.name}`
    );
  }, Et = (u, S) => {
    u.preventDefault();
    const w = u.dataTransfer?.getData("application/x-ovs-media");
    if (w)
      try {
        const z = JSON.parse(w), Y = u.currentTarget.getBoundingClientRect(), J = Y.width > 0 ? Math.min(1, Math.max(0, (u.clientX - Y.left) / Y.width)) : 0, G = Math.round(J * be);
        Tt(z, S.id, G);
      } catch {
      }
  }, xe = c.useCallback(() => {
    const u = Ve.current;
    if (!u || !E) {
      Ve.current = null, kt(null);
      return;
    }
    const S = u.text.trim();
    if (!S) {
      Ve.current = null, kt(null);
      return;
    }
    const w = Math.max(0, Math.round(u.startFrame)), z = Math.max(w + 1, Math.round(u.endFrame));
    Ve.current = null, kt(null), E(u.trackId, u.clipId, {
      id: u.cueId,
      range: fs(
        Xt(w, ue),
        Xt(z - w, ue)
      ),
      text: S
    });
  }, [E, ue]), vt = c.useCallback(() => {
    Ve.current = null, kt(null);
  }, []), Kt = (u) => {
    if (et(u) || !E) return;
    const S = u.clips[0];
    if (!S) return;
    const w = Math.max(0, Qe().value), z = Math.max(12, Math.round(ue * 2)), Y = `cue_custom_${Date.now().toString(36).slice(-5)}`, J = {
      id: Y,
      range: fs(
        Xt(w, ue),
        Xt(z, ue)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    E(u.id, S.id, J), St.current.open();
    const G = {
      trackId: u.id,
      clipId: S.id,
      cueId: Y,
      text: J.text,
      startFrame: w,
      endFrame: w + z
    };
    Ve.current = G, kt(G);
  }, Re = m.filter(
    (u) => fi(u, $n)
  ), Ke = h.slice(-3).reverse(), Lt = Ke.length > 0 ? Ke.map((u) => ({
    id: u.id,
    name: Rn[u.role].displayNameZh,
    color: Rn[u.role].colorHex,
    text: u.summaryZh
  })) : Re.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), Rt = (u) => Re.find((S) => S.targetAnchor === u) ?? null, fe = (u) => {
    const S = Or(u.id, 36), w = S.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${w} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: S.map((z, Y) => {
          const J = Math.max(2, z * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: Y * 4 + 0.5,
              y: (14 - J) / 2,
              width: 2.5,
              height: J,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Y
          );
        })
      }
    );
  };
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${at === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": at,
      "data-snapping-enabled": _t ? "true" : "false",
      "data-track-density": ze,
      style: {
        "--aio-track-row-height": `${Ni[ze]}px`
      },
      children: [
        /* @__PURE__ */ t.jsx(
          To,
          {
            locale: a,
            project: i,
            importingProject: kn,
            onSwitchTimeline: X,
            onCreateTimeline: Ce,
            onDuplicateTimeline: Be,
            onRenameTimeline: ln,
            onDeleteTimeline: Ze,
            onImportProjectAsTimeline: dn
          }
        ),
        /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ t.jsx("span", { className: "aio-ticker-label", children: a === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Lt.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Lt.map((u) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              ke && /* @__PURE__ */ t.jsx(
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
                  className: `aio-tool-btn ${at === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": at === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    Wt("select"), Ct(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${at === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": at === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => Wt("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${_t ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": _t,
                title: "磁吸对齐开关 (N)",
                onClick: () => un((u) => !u),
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
                disabled: ft || !p,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: tt,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: ft || !p || !j,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: rn,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: ft,
                onClick: _n,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: ft,
                onClick: U,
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
                disabled: !v || !K,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => K?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !y || !T,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => T?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${en ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": en,
                onClick: () => ht((u) => !u),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ t.jsx(
              Bo,
              {
                fallbackPlayhead: l,
                subscribePlayhead: d,
                getPlayhead: g,
                totalFrames: Te,
                fps: ue,
                onScrubPlayhead: M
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
                    className: `aio-density-btn ${ze === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": ze === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => Vt(u.id),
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
                  disabled: Ie <= Un,
                  onClick: () => Pe((u) => Ts(u, "out")),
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
                  min: Un,
                  max: Vn,
                  step: ra,
                  value: Ie,
                  onChange: (u) => Pe(Number(u.target.value))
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
                  disabled: Ie >= Vn,
                  onClick: () => Pe((u) => Ts(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(Ie * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Dt(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${se ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": se,
                title: se ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Se?.(),
                children: se ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        en && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: It.map((u) => {
            const S = Ca(u.label), w = (u.durationFrames / Math.max(1, ue)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (z) => {
                  z.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(u)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: S }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    w,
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
        ft && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: tn, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: Ie > 1 ? `${Math.round(Ie * 100)}%` : "100%" },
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
                      disabled: !re,
                      onClick: () => re?.(),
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
                      disabled: !F,
                      onClick: () => F?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Je,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Te,
                    "aria-valuenow": l.value,
                    tabIndex: 0,
                    onPointerDown: ee,
                    children: [
                      an.map((u) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      mn !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, mn / Math.max(1, be) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        Oo,
                        {
                          fallbackPlayhead: l,
                          subscribePlayhead: d,
                          getPlayhead: g,
                          displayTotalFrames: be,
                          rulerRef: Je
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((u) => {
                const S = Mt.get(u.id), w = S?.anchor ?? `track:${u.id}`, z = S?.shortLabel ?? u.name, Y = Rt(w), J = pt !== null && pt.kind === "move" && pt.targetTrackId === u.id && pt.sourceTrackId !== u.id, G = f?.[u.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${J ? "aio-track-drop-target" : ""} ${G !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": w,
                    "data-ovs-choreo-entering": G !== void 0 ? "true" : void 0,
                    style: Y || G !== void 0 ? {
                      ...Y ? {
                        boxShadow: `inset 0 0 0 1.5px ${Y.colorHex}`,
                        background: `${Y.colorHex}12`
                      } : {},
                      ...G !== void 0 ? { "--stagger-index": G } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: z }),
                          Y && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${w}`,
                              style: { background: Y.colorHex },
                              children: Y.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && E && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Kt(u),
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
                              onClick: () => k?.(u.id),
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
                              onClick: () => B(u.id),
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
                              onClick: () => R(u.id),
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
                          onDragOver: (O) => O.preventDefault(),
                          onDrop: (O) => Et(O, u),
                          onMouseLeave: () => {
                            qt?.trackId === u.id && Ct(null);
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
                            nn.filter((O) => O.isDownbeat).map((O) => {
                              const me = Math.min(
                                100,
                                O.frame / Math.max(1, be) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${me}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${O.id}`
                              );
                            }),
                            mn !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, mn / Math.max(1, be) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            qt && qt.trackId === u.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, qt.frame / Math.max(1, be) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              zo,
                              {
                                fallbackPlayhead: l,
                                subscribePlayhead: d,
                                getPlayhead: g,
                                displayTotalFrames: be
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (O) => O.subtitleCues.map((me) => {
                                const Ne = me.range.startTime.value, je = Math.max(1, me.range.duration.value), ot = Ne / Math.max(1, be) * 100, Bt = Math.max(
                                  8,
                                  je / Math.max(1, be) * 100
                                ), nt = At !== null && At.cueId === me.id, ct = f?.[me.id], Xe = `clip:${me.id}`, lt = Rt(Xe);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${nt ? "aio-subtitle-editing" : ""} ${ct !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${me.id}`,
                                    "data-ovs-target": Xe,
                                    "data-ovs-choreo-entering": ct !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${ot}%`,
                                      width: `${Bt}%`,
                                      opacity: u.muted ? 0.45 : 1,
                                      ...lt ? {
                                        borderColor: lt.colorHex,
                                        boxShadow: `0 0 0 1.5px ${lt.colorHex}`
                                      } : {},
                                      ...ct !== void 0 ? { "--stagger-index": ct } : {}
                                    },
                                    onClick: () => P(O.id),
                                    onDoubleClick: (L) => {
                                      if (L.stopPropagation(), et(u)) return;
                                      St.current.open();
                                      const q = {
                                        trackId: u.id,
                                        clipId: O.id,
                                        cueId: me.id,
                                        text: me.text,
                                        startFrame: Ne,
                                        endFrame: Ne + je
                                      };
                                      Ve.current = q, kt(q);
                                    },
                                    children: nt ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (L) => L.stopPropagation(),
                                        onPointerDown: (L) => L.stopPropagation(),
                                        onBlur: (L) => {
                                          const q = L.relatedTarget, he = !!(q && L.currentTarget.contains(q));
                                          St.current.handleBlur(
                                            he,
                                            xe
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
                                              value: At.text,
                                              onChange: (L) => {
                                                const q = L.target.value;
                                                kt((he) => {
                                                  const $e = he ? { ...he, text: q } : null;
                                                  return Ve.current = $e, $e;
                                                });
                                              },
                                              onKeyDown: (L) => {
                                                (L.key === "Enter" || L.key === "Escape") && (L.preventDefault(), St.current.handleKeyDown(
                                                  L.key,
                                                  xe,
                                                  vt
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
                                              value: At.startFrame,
                                              onChange: (L) => {
                                                const q = Number(L.target.value);
                                                kt((he) => {
                                                  const $e = he ? { ...he, startFrame: q } : null;
                                                  return Ve.current = $e, $e;
                                                });
                                              },
                                              onKeyDown: (L) => {
                                                (L.key === "Enter" || L.key === "Escape") && (L.preventDefault(), St.current.handleKeyDown(
                                                  L.key,
                                                  xe,
                                                  vt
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
                                              value: At.endFrame,
                                              onChange: (L) => {
                                                const q = Number(L.target.value);
                                                kt((he) => {
                                                  const $e = he ? { ...he, endFrame: q } : null;
                                                  return Ve.current = $e, $e;
                                                });
                                              },
                                              onKeyDown: (L) => {
                                                (L.key === "Enter" || L.key === "Escape") && (L.preventDefault(), St.current.handleKeyDown(
                                                  L.key,
                                                  xe,
                                                  vt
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
                                                St.current.handleExplicitSave(
                                                  xe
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
                                        children: me.text
                                      }
                                    )
                                  },
                                  me.id
                                );
                              })
                            ) : u.clips.map((O) => {
                              const me = pt?.clipId === O.id, Ne = me ? pt.currentStartFrame : O.timelineStart.value, je = me ? pt.currentDurationFrames : Math.max(1, Cn(O, ue)), ot = Ne / Math.max(1, be) * 100, Bt = Math.max(
                                4,
                                je / Math.max(1, be) * 100
                              ), nt = O.id === p, ct = `clip:${O.id}`, Xe = Rt(ct), lt = f?.[O.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": nt,
                                  "data-testid": `timeline-clip-${O.id}`,
                                  "data-clip-start-frame": Ne,
                                  "data-clip-duration-frames": je,
                                  "data-ovs-target": ct,
                                  "data-ovs-choreo-entering": lt !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Fo(u.kind)} ${nt ? "clip-selected" : ""} ${me ? "clip-dragging" : ""} ${lt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${ot}%`,
                                    width: `${Bt}%`,
                                    opacity: u.muted ? 0.45 : 1,
                                    ...Xe ? {
                                      borderColor: Xe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Xe.colorHex}`
                                    } : {},
                                    ...lt !== void 0 ? { "--stagger-index": lt } : {}
                                  },
                                  onPointerDown: (L) => rt(L, "move", u, O),
                                  onMouseMove: (L) => {
                                    if (at !== "blade" || u.locked) return;
                                    const q = Dn(L, O);
                                    Ct({
                                      trackId: u.id,
                                      clipId: O.id,
                                      frame: q
                                    });
                                  },
                                  onClick: (L) => Fn(L, u, O),
                                  onKeyDown: (L) => {
                                    (L.key === "Enter" || L.key === " ") && (L.preventDefault(), P(O.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${O.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (L) => rt(L, "trim-in", u, O)
                                      }
                                    ),
                                    O.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${O.id}`,
                                        title: `入场转场 · ${O.transitionIn.presetId} (${O.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          O.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: O.name }),
                                      O.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${O.id}`,
                                          title: `公式与架构动效 · ${O.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      O.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${O.id}`,
                                          title: `3D 动效 · ${O.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!O.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${O.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Xe && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${O.id}`,
                                          style: { background: Xe.colorHex },
                                          children: Xe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && fe(O),
                                    O.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${O.id}`,
                                        title: `出场转场 · ${O.transitionOut.presetId} (${O.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          O.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    me && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Po(pt.deltaFrames, ue)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${O.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (L) => rt(L, "trim-out", u, O)
                                      }
                                    )
                                  ]
                                },
                                O.id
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
}), Ho = [0.5, 1, 1.5];
function Wo({
  locale: e,
  request: n,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const i = e === "zh-CN", r = n.recommendedCeilingUsd || 0.5, l = Number.isFinite(s) && s > 0 ? s : r, [d, g] = c.useState(() => l.toFixed(2)), [p, m] = c.useState(!1);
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
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Ho.map((h) => {
            const f = Math.abs(l - h) < 1e-3, v = Math.abs(h - r) < 1e-3;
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
const Zo = {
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
function Uo(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Vo({
  locale: e,
  card: n,
  activePlan: s,
  conflictSession: a,
  autoApprovePolicy: i,
  conflictAuditLog: r,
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
  const [I, _] = c.useState(""), [P, M] = c.useState({}), [W, $] = c.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), N = c.useRef(!0), C = c.useRef(!1), [j, H] = c.useState(!1);
  c.useEffect(() => (N.current = !0, () => {
    N.current = !1;
  }), []);
  const U = Zo[n.triggerKind], k = i ?? Gi, B = [...n.options].sort((T, Q) => T.recommended && !Q.recommended ? -1 : !T.recommended && Q.recommended ? 1 : 0), R = s ? Math.round(
    s.steps.reduce((T, Q) => {
      const Z = P[Q.stepId], te = Z?.enabledByUser ?? Q.enabledByUser, le = !!Z?.downgradeToLocal;
      return !te || le || Q.routeTier !== "external_paid_hero" ? T : T + Q.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, re = (T) => {
    T.preventDefault();
    const Q = I.trim();
    Q && (h(n, Q), _(""));
  }, F = a?.candidates[0] ?? null, V = Ca(n.pausedNodeId), E = new Set(l), K = (r ?? []).filter(
    (T) => !E.has(T.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${U.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": U.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? U.badgeZh : U.badgeEn }),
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
                    (R ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((T) => {
                const Q = P[T.stepId], Z = Q?.enabledByUser ?? T.enabledByUser, te = !!Q?.downgradeToLocal, le = Uo(T, te);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Z ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${T.stepId}`,
                    "data-route-tier": te ? "local_zero_cost" : T.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Z,
                            onChange: (se) => M((Se) => ({
                              ...Se,
                              [T.stepId]: {
                                ...Se[T.stepId],
                                enabledByUser: se.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: T.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${le.cls}`, children: le.label }),
                        T.routeTier === "external_paid_hero" && !te && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${T.stepId}`,
                            onClick: () => M((se) => ({
                              ...se,
                              [T.stepId]: {
                                ...se[T.stepId],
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
        n.providerBudgetRequest && /* @__PURE__ */ t.jsx(
          Wo,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: W,
            onChangeCeilingUsd: $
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
                /* @__PURE__ */ t.jsx("ul", { children: a.failingQcItemsZh.map((T) => /* @__PURE__ */ t.jsx("li", { children: T }, T)) })
              ] }),
              F && a.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    F.score.weightedTotal,
                    " 分"
                  ] }),
                  f && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${d === F.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => f(
                        F.candidateId,
                        F.patchPayload
                      ),
                      children: d === F.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: F.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: F.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: F.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: F.score.narrativeIntegrityScore
                  }
                ].map((T) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: T.label }),
                    /* @__PURE__ */ t.jsx("span", { children: T.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${T.val}%` }
                    }
                  ) })
                ] }, T.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((T, Q) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${T.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      Q + 1,
                      " ",
                      T.origin === "hybrid_merged" ? "融合最优" : T.authorBotIds.map((Z) => Ca(Z)).join(" + "),
                      " · ",
                      T.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      T.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                T.candidateId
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
                        checked: k.mode === "authorized_bot_auto",
                        onChange: (T) => v(T.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      k.mode === "authorized_bot_auto" ? `开启 · >=${k.minOutcomeScore}分且领先+${k.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              K.length > 0 && y && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: K.slice(-2).map((T, Q) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  Q + 1,
                  " · ",
                  T.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${T.auditId}`,
                    onClick: () => y(T.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, T.auditId)) })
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
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: B.map((T) => {
          const Q = n.providerBudgetRequest, te = !!Q && T.actionType === "approve_plan" ? Q?.pricingUnknown ? `允许并预留 $${W.toFixed(2)} 上限${T.recommended ? "（推荐）" : ""}` : Math.abs(W - (Q?.recommendedCeilingUsd ?? 0)) < 1e-3 ? T.labelZh : `确认生成（上限 $${W.toFixed(2)}）${T.recommended ? "（推荐）" : ""}` : T.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${T.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${T.optionId}`,
              "data-action-type": T.actionType,
              disabled: !!(p || j),
              "aria-busy": !!(p || j),
              onClick: () => {
                if (p || C.current) return;
                const le = n.providerBudgetRequest && T.actionType === "approve_plan" ? {
                  ...T,
                  payload: {
                    ...T.payload,
                    maxBudgetCeilingUsd: W
                  }
                } : T;
                C.current = !0;
                const se = m(
                  n,
                  le,
                  P
                );
                se && typeof se.then == "function" ? (H(!0), se.finally(() => {
                  C.current = !1, N.current && H(!1);
                }).catch(() => {
                })) : C.current = !1;
              },
              children: te
            },
            T.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: re, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: I,
              onChange: (T) => _(T.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function qo(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function Kn(e, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const s = new Uint8Array(e.length), a = new Int32Array(e.length), i = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? s[++m] = 1 : e[m] === "(" ? i.push(m) : e[m] === ")" && i.length && (a[i.pop()] = m);
  const r = new Int32Array(e.length + 1), l = new Int32Array(e.length + 1), d = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    r[m] = e[m] === "`" ? m : r[m + 1], l[m] = !s[m] && e[m] === "*" ? m : l[m + 1], d[m] = !s[m] && e[m] === "]" ? m : d[m + 1];
  const g = [];
  let p = 0;
  for (let m = 0; m < e.length; m++) {
    let h, f;
    if (s[m + 1])
      f = m + 1, h = e[f];
    else if (e[m] === "`" && r[m + 1] > m + 1)
      f = r[m + 1], h = /* @__PURE__ */ t.jsx("code", { children: e.slice(m + 1, f) }, m);
    else if (e[m] === "[") {
      const v = d[m + 1];
      if (v <= m + 1 || e[v + 1] !== "(" || (f = a[v + 1], f <= v + 2)) continue;
      const y = qo(e.slice(v + 2, f)), I = Kn(e.slice(m + 1, v), n + 1);
      h = y ? /* @__PURE__ */ t.jsx("a", { href: y, target: "_blank", rel: "noopener noreferrer", children: I }, m) : /* @__PURE__ */ t.jsx(c.Fragment, { children: I }, m);
    } else if (e[m] === "*") {
      const v = e[m + 1] === "*", y = m + (v ? 2 : 1), I = l[y] ?? 0;
      if (I <= y || v && e[I + 1] !== "*") continue;
      const _ = Kn(e.slice(y, I), n + 1);
      f = I + (v ? 1 : 0), h = v ? /* @__PURE__ */ t.jsx("strong", { children: _ }, m) : /* @__PURE__ */ t.jsx("em", { children: _ }, m);
    } else continue;
    g.push(e.slice(p, m), h), p = f + 1, m = f;
  }
  return g.push(e.slice(p)), g;
}
const wi = /^\s*```/, Si = /^\s*(#{1,6})\s+(.+)$/, Va = /^\s*([-*]|(\d+)\.)\s+(.+)$/, oa = /^\s*>\s?/, Zs = (e) => wi.test(e) || Si.test(e) || Va.test(e) || oa.test(e);
function qa(e) {
  const n = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && s.push(n.slice(a, i).trim()), a = i + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function Ko(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const s = qa(e), a = qa(n);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Us = (e) => Kn(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function Vs(e) {
  return e.map((n, s) => /* @__PURE__ */ t.jsxs(c.Fragment, { children: [
    s > 0 && /* @__PURE__ */ t.jsx("br", {}),
    Kn(n)
  ] }, s));
}
function Xo({ text: e }) {
  const n = e.split(/\r\n?|\n/), s = [];
  let a = 0;
  for (; a < n.length; ) {
    const i = a, r = n[a++];
    if (!r.trim()) continue;
    const l = r.match(Si), d = r.match(Va), g = Ko(r, n[a]);
    if (wi.test(r)) {
      const p = [];
      for (; a < n.length && !/^\s*```\s*$/.test(n[a]); ) p.push(n[a++]);
      a < n.length && a++, s.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: p.join(`
`) }) }, i));
    } else if (l) {
      const p = l[1].length === 1 ? "h1" : l[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ t.jsx(p, { children: Kn(l[2]) }, i));
    } else if (d) {
      const p = d[2] !== void 0, m = [d[3]];
      for (; ; ) {
        const f = n[a]?.match(Va);
        if (!f || p !== (f[2] !== void 0)) break;
        m.push(f[3]), a++;
      }
      const h = p ? "ol" : "ul";
      s.push(/* @__PURE__ */ t.jsx(h, { start: p ? Number(d[2]) : void 0, children: m.map((f, v) => /* @__PURE__ */ t.jsx("li", { children: Kn(f) }, v)) }, i));
    } else if (oa.test(r)) {
      const p = [r.replace(oa, "")];
      for (; a < n.length && oa.test(n[a]); ) p.push(n[a++].replace(oa, ""));
      s.push(/* @__PURE__ */ t.jsx("blockquote", { children: Vs(p) }, i));
    } else if (g) {
      a++;
      const p = [];
      for (; a < n.length && n[a].trim() && !Zs(n[a]); )
        p.push(qa(n[a++]));
      s.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((m, h) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: g.align[h] }, children: Us(m) }, h)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: p.map((m, h) => /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((f, v) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: g.align[v] }, children: Us(m[v] ?? "") }, v)) }, h)) })
      ] }) }, i));
    } else {
      const p = [r];
      for (; a < n.length && n[a].trim() && !Zs(n[a]); ) p.push(n[a++]);
      s.push(/* @__PURE__ */ t.jsx("p", { children: Vs(p) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function Go({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: i
}) {
  const { report: r } = e, [l, d] = c.useState(!1), [g, p] = c.useState(!1), [m, h] = c.useState(
    e.contactSheetPreviewDataUrl
  ), [f, v] = c.useState(!1), [y, I] = c.useState(null), _ = m ?? e.contactSheetPreviewDataUrl, P = async () => {
    const N = !l;
    if (d(N), I(null), N && !_ && s && (e.videoPath || e.contactSheetPngPath)) {
      v(!0);
      try {
        const C = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        C && C.startsWith("data:image/png;base64,") && h(C);
      } catch (C) {
        I(
          C instanceof Error ? C.message : "接触表预览加载失败。"
        );
      } finally {
        v(!1);
      }
    }
  }, M = r.gradeTier === "S" ? "ovs-tier-s" : r.gradeTier === "A" ? "ovs-tier-a" : r.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", W = r.purityHardGatePassed ? r.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${r.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", $ = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "ovs-aesthetic-badge-card",
      "data-testid": "aesthetic-score-badge",
      "aria-label": `成片审美评分 ${r.totalScore} 分 ${r.gradeTier} 级`,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "ovs-aesthetic-badge-head", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-score-cluster", children: [
            /* @__PURE__ */ t.jsx(
              "span",
              {
                className: `ovs-aesthetic-tier-pill ${M}`,
                "data-testid": "aesthetic-grade-tier",
                children: r.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              r.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: W })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            r.round
          ] })
        ] }),
        r.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: r.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Yi.map((N) => {
          const C = Ji[N], j = r.dimensions[N];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${j.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: C.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  j.earnedPoints,
                  "/",
                  j.maxPoints
                ] })
              ]
            },
            N
          );
        }) }),
        r.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: r.purityViolationReasonsZh.map((N, C) => /* @__PURE__ */ t.jsx("li", { children: N }, C)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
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
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": g,
              onClick: () => p((N) => !N),
              children: "✨ 品味纠偏并沉淀到团队经验"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "aesthetic-direct-export-btn",
              onClick: () => i?.(r),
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
              _ ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: _,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !f && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: $ ? `已生成本地 1920x1080 接触表（${$}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ t.jsx(
          hr,
          {
            open: g,
            report: r,
            defaultScopeTag: e.scopeTag ?? n,
            onClose: () => p(!1),
            onSubmitTasteCorrection: a
          }
        )
      ]
    }
  );
}
function Yo({
  data: e,
  onStartShoot: n,
  onSwitchLook: s
}) {
  const a = e.lutLabel ?? e.lutId, i = [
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
        (a || i || e.budgetLabel) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-treatment-meta", children: [
          a && /* @__PURE__ */ t.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-lut", children: [
            "影调：",
            a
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
          /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-beat-list", children: e.midBeats.map((r, l) => {
            const d = typeof r == "string" ? r : r.timecode ? `${r.timecode} · ${r.label}` : r.label;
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
              /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-pref-list", children: e.activeSimPreferences.map((r, l) => /* @__PURE__ */ t.jsx("li", { children: r }, l)) })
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
function Jo(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function Mi(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
const Qo = c.memo(function({
  startedAtMs: n
}) {
  const [s, a] = c.useState(Date.now);
  c.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [n]);
  const i = Mi(n, Math.max(s, n));
  return i !== void 0 ? /* @__PURE__ */ t.jsx(t.Fragment, { children: ` · ${i}s` }) : null;
});
function ec({ messageId: e, steps: n, live: s }) {
  const a = c.useRef(null);
  return c.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, n]), /* @__PURE__ */ t.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: n.map((i) => /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
    /* @__PURE__ */ t.jsxs("div", { children: [
      i.label,
      " ",
      i.toolName && i.toolName !== i.label && /* @__PURE__ */ t.jsx("code", { children: i.toolName }),
      i.detail && i.detail !== i.label && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail", children: i.detail })
    ] })
  ] }, i.stepId)) });
}
function tc(e, n) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, l]) => l > 1 ? `${r} ×${l}` : r).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const nc = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], qs = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, ac = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function sc(e) {
  return Rn[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function ic(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const Ac = c.memo(function({
  locale: n,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: l,
  activeCompareCandidateId: d = null,
  guardrailMessage: g,
  permissionMode: p = "ask_before_generating",
  budgetGuard: m = ar,
  costLedger: h = [],
  vaultRecords: f = [],
  onRefreshProviderBalance: v,
  activeExecutionPlan: y = null,
  pendingNeedsMeCards: I = [],
  conflictSessions: _ = [],
  autoApprovePolicy: P,
  conflictAuditLog: M = [],
  rolledBackAuditIds: W = [],
  initialCostLedgerOpen: $ = !1,
  roomTitle: N = null,
  roomMode: C = "local_builtin_studio",
  orcaGroupTitle: j,
  orcaConnected: H = !1,
  discoveredBots: U,
  defaultResponderBotId: k = "director-bot",
  roomMessages: B = [],
  harnessManifest: R,
  continueInOrcaNote: re = null,
  orcaDispatchFeedback: F,
  projectName: V = "未命名工程",
  environments: E = [],
  activeEnvironmentId: K = "local",
  onSelectEnvironment: T,
  installedEngines: Q = [],
  loadingEngines: Z = !1,
  engineModels: te = [],
  loadingModels: le = !1,
  selectedAgentId: se = null,
  selectedModelId: Se = null,
  selectedEffort: X = null,
  onSelectEngine: Ce,
  onSelectModel: Be,
  onSelectEffort: ln,
  memberSessions: Ze = [],
  activeSessionId: dn = null,
  loadingSessions: kn = !1,
  onOpenSessionsPopover: at,
  onSelectSession: Wt,
  onCreateNewSession: _t,
  onRenameSession: un,
  mentionOnlyMode: Ie = !1,
  onToggleMentionOnlyMode: Dt,
  onSteerNowMessage: Zt,
  onResolveRuntimeApproval: Ut,
  onRecoverFailedMessage: ze,
  onOpenRoleSoulEditor: Vt,
  queuedFollowUps: Nt = [],
  nativeFollowUp: en = !1,
  canRetryOrcaReply: ht,
  onRetryOrcaReply: qt,
  canUndoChatActions: Ct,
  onUndoChatActions: mn,
  onAdoptChatActions: Ft,
  onConfirmChatMedia: pt,
  onConfirmAllChatMedia: Ue,
  teamLiveStatus: At = [],
  initialTeamMenuOpen: kt = !1,
  initialMoreMenuOpen: ke = !1,
  initialMembersPopoverOpen: wn = !1,
  onSetDefaultResponderBotId: Gt,
  onOpenManageBotsDrawer: Sn,
  onOpenImportOrcaGroupWizard: Je,
  onOpenCreateTeamTemplateWizard: tn,
  onRetryOrcaDispatch: Pt,
  onPickAttachments: Qe,
  onDropAttachments: wt,
  onSendRoomMessage: Ae,
  onInterruptTurn: He,
  onQueueFollowUp: st,
  onRunFourBotDemo: Ve,
  onSendInstruction: St,
  onAcceptPatch: it,
  onRetryPatch: hn,
  onRejectPatch: $n,
  onToggleComparePatch: qe,
  onPromoteTakeProposal: ue,
  onChangePermissionMode: Te,
  onUpdateBudgetCap: be,
  onSelectNeedsMeOption: pn,
  onFreeformNeedsMeReply: ft,
  onToggleSplitCompareCandidate: Mt,
  onToggleAutoApprovePolicy: nn,
  onRollbackConflictAudit: bt,
  shotRoutingPreview: It = null,
  onOpenModelSettings: an,
  virtualGroupRelayStatus: Ee = null,
  onStopTeamCollaboration: sn,
  defaultAestheticScopeTag: Pe,
  onLoadContactSheetPreview: fn,
  onSubmitTasteCorrection: bn,
  onDirectExportFromAesthetic: Yt,
  hostAdapter: gt,
  onProviderNeedsMeCard: et,
  onApproveUniversalProviderBudget: tt,
  onRejectUniversalProviderBudget: rn,
  onUpsertNeedsMeCard: _n,
  onDismissNeedsMeCard: jt,
  disableProviderNeedsMeSubscription: ee = !1,
  pendingNeedsMeDecisionIds: rt,
  onResumeApprovedProviderTurn: Dn
}) {
  const Fn = c.useRef(0);
  c.useEffect(() => {
    Fn.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = Fn.current);
  });
  const [Tt, Et] = c.useState(""), [xe, vt] = c.useState(kt), [Kt, Re] = c.useState(ke), [Ke, Lt] = c.useState(
    wn
  ), [Rt, fe] = c.useState($), [u, S] = c.useState(!1), [w, z] = c.useState(!1), [Y, J] = c.useState(!1), [G, O] = c.useState(!1), [me, Ne] = c.useState({}), [je, ot] = c.useState([]), [Bt, nt] = c.useState(null), [ct, Xe] = c.useState(!1), [lt, L] = c.useState(!1), [q, he] = c.useState(!1), [$e, Oe] = c.useState(null), [ve, ge] = c.useState(), [ye, We] = c.useState(-1), [on, Jt] = c.useState([]), Ot = c.useRef(), [gn, vn] = c.useState({}), [An, Xn] = c.useState([]), [ma, Pn] = c.useState(null), [Qt, ha] = c.useState({}), dt = c.useRef(/* @__PURE__ */ new Set()), [Sa, xn] = c.useState(() => /* @__PURE__ */ new Set()), b = c.useRef(_n);
  b.current = _n;
  const D = ee ? void 0 : gt?.onProviderNeedsMeCard ?? et;
  c.useEffect(() => {
    if (!D) return;
    const o = D((x) => {
      if (b.current) {
        b.current(x);
        return;
      }
      Xn((A) => {
        const ie = A.findIndex((pe) => pe.decisionId === x.decisionId);
        return ie >= 0 ? A.map((pe, we) => we === ie ? x : pe) : [...A, x];
      });
    });
    return () => {
      o?.();
    };
  }, [D]);
  const ne = c.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const x of I)
      o.set(x.decisionId, x);
    for (const x of An)
      o.has(x.decisionId) || o.set(x.decisionId, x);
    return Array.from(o.values());
  }, [I, An]), ae = async (o, x, A) => {
    if (dt.current.has(o.decisionId))
      return;
    if (Pn(null), pn) {
      dt.current.add(o.decisionId), xn(new Set(dt.current));
      try {
        await pn(o, x, A);
      } finally {
        dt.current.delete(o.decisionId), xn(new Set(dt.current));
      }
      return;
    }
    if (!o.providerBudgetRequest) return;
    const ie = o.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const pe = gt?.rejectUniversalProviderBudget ?? rn;
      dt.current.add(o.decisionId), xn(new Set(dt.current));
      try {
        pe && await Promise.resolve(pe({ decisionId: o.decisionId })).catch(
          () => {
          }
        );
      } finally {
        dt.current.delete(o.decisionId), xn(new Set(dt.current)), Xn(
          (we) => we.filter((ut) => ut.decisionId !== o.decisionId)
        ), jt?.(o.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const pe = gt?.approveUniversalProviderBudget ?? tt;
      if (!pe) {
        Pn(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const we = x.payload?.maxBudgetCeilingUsd, ut = typeof we == "number" && Number.isFinite(we) && we > 0 ? we : ie.recommendedCeilingUsd;
      dt.current.add(o.decisionId), xn(new Set(dt.current));
      try {
        const xt = await pe({
          projectId: ie.projectId,
          providerId: ie.providerId,
          modelId: ie.modelId,
          inputSha256: ie.inputSha256,
          maxBudgetCeilingUsd: ut,
          decisionId: o.decisionId
        });
        if (!xt.ok) {
          Pn(xt.messageZh);
          return;
        }
        Xn((xa) => xa.filter((ia) => ia.decisionId !== o.decisionId)), jt?.(o.decisionId), Dn?.({
          card: o,
          approvalToken: xt.approvalToken,
          maxBudgetCeilingUsd: xt.maxBudgetCeilingUsd
        }), Ae?.({
          content: `已批准 ${ie.modelId} 单次预算上限 $${xt.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${xt.approvalToken} 继续执行。`
        });
      } catch (xt) {
        Pn(
          xt instanceof Error ? xt.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        dt.current.delete(o.decisionId), xn(new Set(dt.current));
      }
    }
  }, oe = c.useRef(null), _e = c.useRef(null), De = c.useRef(null), Ge = c.useRef(null), Fe = c.useRef(!0), zt = c.useRef(0), Le = c.useRef(null), cn = c.useRef(null), pa = Qi(h);
  c.useEffect(() => {
    const o = Ge.current;
    o && Fe.current && o.scrollTo({ top: o.scrollHeight, behavior: "smooth" });
  }, [B]), c.useEffect(() => {
    const o = Ge.current;
    if (!o || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      Fe.current && (o.scrollTop = o.scrollHeight);
    });
    return x.observe(o), () => x.disconnect();
  }, []);
  const Gn = U?.filter((o) => o.origin === "orca_real_bot") ?? [], Ln = C === "orca_linked_group" ? Gn.filter(vs) : [], Bn = Ln.length > 0 ? Ln : er(k), as = ve?.query ?? "", ss = Ln.filter(({ displayName: o }) => o.toLowerCase().includes(as)), is = /* @__PURE__ */ new Set([...on, ...[...B].reverse().flatMap((o) => o.senderType === "bot" ? [o.senderId] : o.mentions)]), rs = [
    ...tr.some((o) => o.includes(as)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(is).flatMap((o) => ss.filter(({ botId: x }) => x === o))
  ], os = ss.filter(({ botId: o }) => !is.has(o)), On = [...rs, ...os], Yn = !!(ve && On.length);
  c.useEffect(() => {
    if (Ot.current === void 0 || !Le.current) return;
    const o = Ot.current;
    Ot.current = void 0, Le.current.focus(), Le.current.setSelectionRange(o, o);
  }, [Tt]);
  const Jn = Ln.filter((o) => !o.paused).length, zn = Ln.length > 0 ? "orca_linked_group" : "local_builtin_studio", cs = zn === "local_builtin_studio" && Gn.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Gn.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Je, children: "导入已有团队" })
  ] }), Qn = Bn.find((o) => o.botId === k) ?? Bn[0] ?? null, ea = R ?? nr({
    roomMode: zn,
    orcaConnected: H,
    linkedBotCount: Jn
  }), Hn = [...B].reverse().find(
    (o) => o.turnTrace && (o.turnTrace.state === "working" || o.turnTrace.state === "thinking" || o.turnTrace.state === "queued")
  ), Mn = () => {
    vt(!1), Re(!1), Lt(!1);
  }, Ye = () => {
    ge(void 0), L(!1), he(!1), fe(!1), S(!1), z(!1), J(!1), O(!1);
  }, ls = xe || Kt || Ke || Yn || lt || q || Rt || u || w || Y || G;
  c.useEffect(() => {
    if (!ls) return;
    const o = (A) => {
      A.key === "Escape" && (Mn(), Ye());
    }, x = (A) => {
      const ie = A.target;
      if (ie instanceof Node) {
        if (!oe.current?.contains(ie)) {
          Mn(), Ye();
          return;
        }
        _e.current?.contains(ie) || Mn(), De.current?.contains(ie) || Ye();
      }
    };
    return document.addEventListener("keydown", o), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", o), document.removeEventListener("mousedown", x);
    };
  }, [ls]);
  const Ri = (o) => {
    o && (o.style.height = "auto", o.style.height = `${Math.min(120, Math.max(40, o.scrollHeight))}px`);
  }, Ma = (o, x) => {
    const A = o.slice(0, x), ie = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(A), pe = ie?.[1]?.toLowerCase();
    if (pe === void 0 || pe.includes(" ") && !Ln.some(({ displayName: xt }) => xt.toLowerCase().startsWith(pe))) {
      ge(void 0);
      return;
    }
    const we = x - (ie?.[1]?.length ?? 0) - 1, ut = o[we - 1];
    if (ut && /[._%+@-]/.test(ut)) {
      ge(void 0);
      return;
    }
    ve?.start === we && ve.end === x && ve.query === pe || (ge({ start: we, end: x, query: pe }), We(-1), he(!1), fe(!1));
  }, $i = (o, x) => {
    Et(o), o.startsWith("/") ? (L(!0), ge(void 0), he(!1), fe(!1)) : (L(!1), Ma(o, x));
  }, Ia = async (o) => {
    nt(null);
    try {
      const x = await o();
      ot((A) => [...new Map(
        [...A, ...x].map((ie) => [ie.filePath, ie])
      ).values()].slice(0, 16));
    } catch (x) {
      nt(x instanceof Error ? x.message : String(x));
    }
  }, ds = (o) => Ia(
    async () => o.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: ir(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), _i = (o) => {
    o.preventDefault(), Xe(!1);
    const x = Array.from(o.dataTransfer.files);
    x.length && (wt ? Ia(() => wt(x)) : ds(x));
  }, fa = (o = "idle") => {
    const x = Tt.trim();
    if (!(!x && je.length === 0)) {
      if (o === "steer_now" && Zt) {
        Zt({
          content: x,
          ...je.length > 0 ? { attachments: je } : {},
          ...$e ? { selectedSkillId: $e } : {}
        }), Et(""), ot([]), Oe(null), Ye(), Le.current && (Le.current.style.height = "auto");
        return;
      }
      if (o === "queue" && !en && st) {
        st(x), Et(""), Oe(null), Le.current && (Le.current.style.height = "auto");
        return;
      }
      Ae ? Ae({
        content: x,
        ...je.length > 0 ? { attachments: je } : {},
        ...$e ? { selectedSkillId: $e } : {}
      }) : St(x), Et(""), ot([]), Oe(null), Ye(), Le.current && (Le.current.style.height = "auto");
    }
  }, Di = (o) => {
    o.preventDefault(), fa(Hn ? "queue" : "idle");
  }, Fi = (o) => {
    if (!o.nativeEvent.isComposing) {
      if (Yn) {
        if (o.key === "Escape") {
          o.preventDefault(), ge(void 0);
          return;
        }
        if (o.key === "ArrowDown" || o.key === "ArrowUp") {
          o.preventDefault();
          const x = On.length, A = ye < 0 ? o.key === "ArrowDown" ? 0 : x - 1 : (ye + (o.key === "ArrowDown" ? 1 : -1) + x) % x;
          We(A), document.getElementById(`mention-option-${On[A]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (o.key === "Enter" && !o.shiftKey || o.key === "Tab") {
          o.preventDefault();
          const x = On[Math.max(ye, 0)];
          x && us(x);
          return;
        }
      }
      o.key === "Enter" && !o.shiftKey && !o.nativeEvent.isComposing && (o.preventDefault(), fa(Hn ? "queue" : "idle"));
    }
  }, us = (o) => {
    if (!ve) return;
    const x = `@${o.displayName} `, A = Tt.slice(ve.end).replace(/^ +/, "");
    Ot.current = ve.start + x.length, Et(Tt.slice(0, ve.start) + x + A), o.botId !== "everyone" && Jt((ie) => [o.botId, ...ie.filter((pe) => pe !== o.botId)]), ge(void 0);
  }, Ai = (o) => {
    vn((x) => ({
      ...x,
      [o]: !x[o]
    }));
  }, yn = Qn ? Qn.displayName : "分镜导演", ja = Q.find((o) => o.agentId === se) ?? Q.find((o) => o.isDefault) ?? Q[0] ?? null, In = te.find((o) => o.modelId === Se) ?? te.find((o) => o.isDefault) ?? te[0] ?? null, Pi = E.find((o) => o.id === K) ?? E[0] ?? { label: "本机" }, ba = Ze.find((o) => o.sessionId === dn) ?? null, ga = H && Q.length > 0, ms = ga ? [
    ja?.displayName ?? ja?.agentId,
    In?.label ?? In?.modelId,
    In && In.effortsKnown !== !1 && In.efforts.length > 0 ? X ?? In.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", hs = new Map(At.map((o) => [o.botId, o])), Li = At.filter(({ state: o }) => o === "working").length, ta = ea.mcpServers[0], Ta = N?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), na = zn === "orca_linked_group" ? `${Jn} 位真实 Bot 已连接 · ${Li} 位工作中 · 默认负责人：${yn}` : `本地协作模式 · 默认负责人：${yn}（连接 Orca 后可切换真实团队）`, Bi = new Set(W), aa = [...M].reverse().find((o) => !Bi.has(o.auditId)), Oi = i.length > 0 || r.length > 0, ps = B.length > 0 || ne.length > 0 || !!(It && It.length > 0) || !!(aa && bt), va = m.projectCostCapUsd <= 0 || m.runCostCapUsd <= 0, sa = va ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${pa.toFixed(2)}/$${ic(
    m.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: oe,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": zn,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: _e,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Jn > 0 && H ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Jn > 0 && H ? "green" : "muted",
                    title: j ? `${j} · ${na}` : na,
                    "aria-label": j ? `${j} · ${na}` : na
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": j ? !0 : void 0, title: j ?? Ta, children: j ? `Orca Group · ${j}` : Ta }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Ke,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${yn}）`,
                    onClick: () => {
                      const o = !Ke;
                      Mn(), Lt(o);
                    },
                    children: [
                      zn === "local_builtin_studio" ? "内置预览 · " : "",
                      Bn.length,
                      " 人"
                    ]
                  }
                ),
                ne.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      ne.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${xe ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": xe,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !xe;
                      Mn(), vt(o);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Kt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Kt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !Kt;
                      Mn(), Re(o);
                    },
                    children: "···"
                  }
                )
              ] }),
              Ke && /* @__PURE__ */ t.jsxs(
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
                        yn,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: zn === "orca_linked_group" ? `${Jn} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Bn.map((o) => {
                      const x = o.botId === Qn?.botId, A = H && o.origin === "orca_real_bot" && vs(o) && !o.paused, ie = hs.get(o.botId), pe = ie?.state === "waiting" ? "dot-warn" : ie?.state === "offline" ? "dot-muted" : A ? "dot-ok" : o.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${o.botId}`,
                          "data-origin": o.origin,
                          "data-link-state": o.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": A ? "green" : "muted",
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
                                o.paused ? "暂停" : ie ? qs[ie.state] : A ? "在线" : "待命"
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
                                  Gt?.(o.botId), Lt(!1);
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
              xe && /* @__PURE__ */ t.jsxs(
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
                          vt(!1), Je?.();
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
                          vt(!1), tn?.();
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
                          vt(!1), Sn?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Vt && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          vt(!1), Vt(Qn?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    ta && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ta.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: ta.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Kt && /* @__PURE__ */ t.jsxs(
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
                          Re(!1), Ve("brand-15s-flagship");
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
                          Re(!1), Ve("tech-unboxing-15s");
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
                          Re(!1), Ve("mood-color-demo");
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
                          Re(!1), Ye(), fe((o) => !o);
                        },
                        children: [
                          "费用账本（",
                          sa,
                          "）"
                        ]
                      }
                    ),
                    an && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Re(!1), an();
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
        At.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Bn.map(({ botId: o, displayName: x }) => {
          const A = hs.get(o);
          return A && /* @__PURE__ */ t.jsxs("div", { "data-state": A.state, "data-active-chat-id": A.activeChatId, title: A.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              qs[A.state]
            ] }),
            A.activeSummary && /* @__PURE__ */ t.jsx("small", { children: A.activeSummary })
          ] }, o);
        }) }),
        cs,
        Ee && !Ee.cancelled && (Ee.activeRelays.length > 0 || Ee.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                n === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, Ee.hopCount)}/${Ee.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, Ee.hopCount)}/${Ee.maxHops})`,
                Ee.queuedTargets.length > 0 && (n === "zh-CN" ? ` · 排队 ${Ee.queuedTargets.length} 项` : ` · ${Ee.queuedTargets.length} queued`)
              ] }),
              sn && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: sn,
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
              o.scrollHeight - o.scrollTop - o.clientHeight <= 64 ? Fe.current = !0 : o.scrollTop < zt.current && (Fe.current = !1), zt.current = o.scrollTop;
            },
            onClick: Mn,
            children: [
              j && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: n === "zh-CN" ? `已接入 Orca 协作群「${j}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${j}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              re && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: re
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
              g && !ne.some(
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
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: nc.map((o) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ae ? Ae({ content: o }) : St(o);
                    },
                    children: o
                  },
                  o
                )) })
              ] }),
              B.map((o) => {
                const x = o.turnTrace, A = x?.actionExecution, ie = F?.[o.messageId], pe = !!gn[o.messageId], we = x?.state === "working", ut = x?.activitySteps?.length ? x.activitySteps : x ? Jo(x) : [], xt = [...ut].reverse().find((ce) => ce.kind === "tool" && ce.state === "running"), xa = [...ut].reverse().find((ce) => ce.kind === "assistant_note"), ia = we && x.agentStatusDetail === "waiting_approval", zi = we ? void 0 : Mi(x?.startedAtMs, x?.completedAtMs), Hi = ia ? "等待确认中" : xt ? `正在执行：${xt.label}` : "思考中", Wi = !we || o.content !== xa?.label && o.content !== xa?.detail && !(x.orcaChatId && ut.length && o.content.startsWith("已发送给「"));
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
                            children: ac[x.state]
                          }
                        )
                      ] }),
                      we && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live-row", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${o.messageId}`, title: x.thinkingSummary, children: [
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                          Hi,
                          ut.length > 0 && ` · ${ut.length} 步`,
                          x?.startedAtMs !== void 0 && /* @__PURE__ */ t.jsx(Qo, { startedAtMs: x.startedAtMs })
                        ] }),
                        He && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                            "data-testid": `turn-cancel-working-${o.messageId}`,
                            onClick: () => He(o.messageId),
                            children: "中止"
                          }
                        )
                      ] }),
                      ut.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !we && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${o.messageId}`,
                            "aria-expanded": pe,
                            onClick: () => Ai(o.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: pe ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: tc(ut, zi) })
                            ]
                          }
                        ),
                        (we || pe) && /* @__PURE__ */ t.jsx(ec, { messageId: o.messageId, steps: ut, live: we })
                      ] }),
                      Wi && (o.senderType === "bot" && (x?.state === "done" || !x) ? pr(o.content).map((ce, mt) => {
                        if (ce.kind === "treatment") {
                          const Nn = (Wn) => {
                            Ae ? Ae({ content: Wn }) : St(Wn);
                          };
                          return /* @__PURE__ */ t.jsx(
                            Yo,
                            {
                              data: ce.data,
                              onStartShoot: (Wn) => Nn(`按视觉方案「${Wn.title}」立即按此开拍执行`),
                              onSwitchLook: (Wn) => Nn(`保留「${Wn.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${o.messageId}_t_${mt}`
                          );
                        }
                        return ce.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          Go,
                          {
                            data: ce.data,
                            defaultScopeTag: Pe,
                            onLoadContactSheetPreview: fn,
                            onSubmitTasteCorrection: bn,
                            onDirectExport: Yt
                          },
                          `${o.messageId}_r_${mt}`
                        ) : /* @__PURE__ */ t.jsx(Xo, { text: ce.text }, `${o.messageId}_m_${mt}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: o.content })),
                      A && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: A.summaryZh }),
                        A.status === "applied" && Ct?.(A.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => mn?.(o.messageId), children: "撤销" }),
                        A.pendingActions?.some((ce) => ce.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Ft?.(o.messageId), children: "采纳到时间轴" }),
                        A.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          A.skippedCount,
                          " 项：",
                          A.warnings?.at(-1)
                        ] }),
                        A.pendingMediaAuthorizations && A.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                          /* @__PURE__ */ t.jsxs("label", { children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: !!Qt[o.messageId],
                                onChange: (ce) => {
                                  const mt = ce.currentTarget.checked;
                                  ha((Nn) => ({ ...Nn, [o.messageId]: mt }));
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
                              disabled: !Ue,
                              onClick: () => Ue?.(o.messageId, !!Qt[o.messageId]),
                              children: `全部上轨（共 ${A.pendingMediaAuthorizations.length} 项）`
                            }
                          )
                        ] }),
                        A.pendingMediaAuthorizations?.map((ce) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (mt) => {
                              mt.preventDefault(), pt?.(o.messageId, ce.requestId, new FormData(mt.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ t.jsx("strong", { children: ce.title ?? ce.fileName }),
                              /* @__PURE__ */ t.jsx("small", { title: ce.filePath, children: ce.filePath }),
                              /* @__PURE__ */ t.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[ce.mediaKind],
                                " · ",
                                ce.sizeBytes.toLocaleString(),
                                " B · ",
                                ce.targetTrack ?? (ce.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                ce.startFrame !== void 0 ? `${ce.startFrame} 帧` : ce.startSec !== void 0 ? `${ce.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !pt, children: "确认授权并导入时间轴" })
                            ]
                          },
                          ce.requestId
                        )),
                        A.pendingActions?.map((ce, mt) => ce.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          ce.prompt
                        ] }, mt))
                      ] }),
                      o.senderType === "system" && o.content === sr && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: Je,
                          children: "导入已有团队"
                        }
                      ),
                      (o.orcaChatId ?? x?.orcaChatId) && (ia || x?.state === "blocked" && ht?.(o.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        ia && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${o.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: me[o.messageId] ?? "",
                                onChange: (ce) => {
                                  const mt = ce.target.value;
                                  Ne((Nn) => ({ ...Nn, [o.messageId]: mt }));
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
                                  const ce = o.orcaChatId ?? x?.orcaChatId ?? "", mt = (me[o.messageId] ?? "").trim() || "同意继续";
                                  Ut && ce ? Ut({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? K,
                                    sessionId: ce,
                                    replyText: mt
                                  }) : Ae && Ae({ content: mt }), Ne((Nn) => ({ ...Nn, [o.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && ht?.(o.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => qt?.(o.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      ie && /* @__PURE__ */ t.jsxs("div", { role: "error" in ie ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in ie ? `未能投递至执行引擎：${ie.error}` : `已投递 · 回执：${ie.messageId}`,
                        "error" in ie && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                ze ? ze(o, { kind: "retry", labelZh: "一键重试投递" }) : Pt?.(o);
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
                                ze ? ze(o, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Pt?.(o);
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
                                ze ? ze(o, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Ye(), J(!0));
                              },
                              children: "切换同级备用模型重跑"
                            }
                          )
                        ] })
                      ] }),
                      o.attachments && o.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: o.attachments.map((ce) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        ce.displayName
                      ] }, ce.attachmentId)) }),
                      x?.thinkingSummary && !we && /* @__PURE__ */ t.jsxs(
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
                          children: x.artifactLinks.map((ce) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                            ce.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            ce.labelZh
                          ] }, ce.artifactId))
                        }
                      ),
                      x && !x.orcaChatId && (x.state === "working" || x.state === "thinking" || x.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${o.messageId}`,
                          onClick: () => He?.(o.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  o.messageId
                );
              }),
              It && It.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        It.reduce((o, x) => o + x.estimatedCostUsd, 0).toFixed(2),
                        It.some((o) => o.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: It.map((o, x) => {
                      const A = o.chosenChannel === "local_motion_graphic_ae";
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
                                className: A ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: A ? "本地动效 / AE · $0.00" : `${o.selectedModelIds.map((ie) => Ca(ie)).join(" + ")} · $${o.estimatedCostUsd.toFixed(2)}`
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
              ne.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: ne.map((o) => {
                const x = o.conflictId ? _.find(
                  (ie) => ie.conflictId === o.conflictId
                ) ?? null : null, A = (o.planId && y?.planId === o.planId, y);
                return /* @__PURE__ */ t.jsx(
                  Vo,
                  {
                    locale: n,
                    card: o,
                    activePlan: A,
                    conflictSession: x,
                    autoApprovePolicy: P,
                    conflictAuditLog: M,
                    rolledBackAuditIds: W,
                    activeCompareCandidateId: d,
                    errorMessage: o.providerBudgetRequest ? ma ?? g : null,
                    actionPending: !!(rt?.has(o.decisionId) || Sa.has(o.decisionId)),
                    onSelectOption: (ie, pe, we) => ae(ie, pe, we),
                    onFreeformReply: (ie, pe) => ft?.(ie, pe),
                    onToggleSplitComparePatch: Mt,
                    onToggleAutoApprovePolicy: nn,
                    onRollbackConflictAudit: bt
                  },
                  o.decisionId
                );
              }) }),
              aa && bt && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      aa.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      aa.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => bt(aa.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              ps && Oi && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: n === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((o) => {
                    const x = sc(o.authorBotId), A = l === o.patchId;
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
                                onClick: () => it(o.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${A ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${o.patchId}`,
                                onClick: () => qe(o.patchId),
                                children: A ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${o.patchId}`,
                                onClick: () => hn(o.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${o.patchId}`,
                                onClick: () => $n(o.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      o.patchId
                    );
                  }),
                  r.slice(0, 3).map((o) => /* @__PURE__ */ t.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${o.takeId}`,
                      style: {
                        borderLeftColor: Rn["director-bot"].colorHex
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
                              children: Rn["director-bot"].displayNameZh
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
                            onClick: () => ue(o.clipId, o.takeId),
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
            ref: De,
            className: `ovs-composer-dock${ct ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Di,
            onDragOver: (o) => {
              o.dataTransfer.types.includes("Files") && (o.preventDefault(), Xe(!0));
            },
            onDragLeave: (o) => {
              (!(o.relatedTarget instanceof Node) || !o.currentTarget.contains(o.relatedTarget)) && Xe(!1);
            },
            onDrop: _i,
            children: [
              /* @__PURE__ */ t.jsx(
                fr,
                {
                  open: Rt,
                  locale: n,
                  permissionMode: p,
                  budgetGuard: m,
                  projectSpentUsd: pa,
                  costLedger: h,
                  vaultRecords: f,
                  onRefreshProviderBalance: v,
                  onChangePermissionMode: Te,
                  onUpdateBudgetCap: be,
                  onOpenModelSettings: an
                }
              ),
              /* @__PURE__ */ t.jsx(
                br,
                {
                  open: u,
                  locale: n,
                  onPickAttachment: () => {
                    Ye(), Qe ? Ia(Qe) : cn.current?.click();
                  },
                  onTriggerMention: () => {
                    const o = Le.current;
                    if (Ye(), !o) return;
                    o.focus();
                    const { selectionStart: x, selectionEnd: A } = o, ie = Tt.slice(0, x), pe = ie + (ie && !/[\s\p{P}]$/u.test(ie) ? " @" : "@"), we = pe + Tt.slice(A);
                    Ot.current = pe.length, Et(we), Ma(we, pe.length);
                  },
                  onTriggerSlash: () => {
                    Ye(), L(!0);
                  },
                  onTriggerSkills: () => {
                    Ye(), he(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                gr,
                {
                  open: w,
                  locale: n,
                  members: Bn,
                  defaultResponderBotId: Qn?.botId ?? null,
                  mentionOnly: Ie,
                  onSelectResponder: (o) => {
                    Dt?.(!1), Gt?.(o), z(!1);
                  },
                  onSelectMentionOnly: () => {
                    Dt?.(!0), z(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                vr,
                {
                  open: Y,
                  locale: n,
                  orcaConnected: H,
                  loadingEngines: Z,
                  loadingModels: le,
                  engines: Q,
                  models: te,
                  selectedAgentId: ja?.agentId ?? null,
                  selectedModelId: In?.modelId ?? null,
                  selectedEffort: X,
                  hasActiveSession: !!(dn || B.some((o) => o.orcaChatId || o.turnTrace?.orcaChatId)),
                  onSelectEngine: (o) => Ce?.(o),
                  onSelectModel: (o, x) => {
                    Be?.(o, x), J(!1);
                  },
                  onSelectEffort: (o) => {
                    ln?.(o), J(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                xr,
                {
                  open: G,
                  locale: n,
                  memberName: yn,
                  environments: E,
                  activeEnvironmentId: K,
                  sessions: Ze,
                  activeSessionId: dn,
                  loading: kn,
                  onClose: () => O(!1),
                  onSelectEnvironment: T,
                  onSelectSession: (o) => {
                    Wt?.(o), O(!1);
                  },
                  onCreateNewSession: () => {
                    _t?.(), O(!1);
                  },
                  onRenameSession: (o, x) => un?.(o, x)
                }
              ),
              !Qe && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: cn,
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
              Bt && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                Bt
              ] }),
              Yn && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", rs], ["BOTS", os]].map(([o, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": o, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: o }),
                    x.map((A, ie) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${A.botId}`,
                        "data-testid": `mention-option-${A.botId}`,
                        "aria-selected": On[Math.max(ye, 0)]?.botId === A.botId,
                        onMouseDown: (pe) => pe.preventDefault(),
                        onClick: () => us(A),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ie % 3}`, children: A.botId === "everyone" ? "👥" : A.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: A.displayName }),
                          A.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      A.botId
                    ))
                  ] }, o))
                }
              ),
              lt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: ea.slashCommands.map((o) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${o.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${o.command.slice(1)}`,
                      disabled: !o.available,
                      onClick: () => {
                        Et(`${o.command} `), L(!1);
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
              q && (() => {
                const o = ea.installedSkills.filter(
                  (A) => A.category !== "director" && !xs(A.skillId)
                ), x = ea.installedSkills.filter(
                  (A) => A.category === "director" || xs(A.skillId)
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
                            o.map((A) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${A.skillId}`,
                                onClick: () => {
                                  Et(A.triggerPromptZh), Oe(null), he(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: A.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: A.descriptionZh })
                                ]
                              },
                              A.skillId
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
                            x.map((A) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${A.skillId}`,
                                onClick: () => {
                                  Et(A.triggerPromptZh), Oe(A.skillId), he(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: A.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: A.descriptionZh })
                                ]
                              },
                              A.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                $e && (() => {
                  const o = ea.installedSkills.find(
                    (x) => x.skillId === $e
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
                              o?.labelZh ?? $e
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Oe(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                je.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: je.map((o) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => ot(
                                (x) => x.filter(
                                  (A) => A.attachmentId !== o.attachmentId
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
                Nt.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Nt.length,
                      "）：",
                      Nt[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: Le,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${yn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Tt,
                    "aria-autocomplete": "list",
                    "aria-controls": Yn ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Yn && ye >= 0 ? `mention-option-${On[ye]?.botId}` : void 0,
                    onChange: (o) => {
                      $i(o.target.value, o.target.selectionStart), Ri(o.target);
                    },
                    onSelect: (o) => {
                      const x = o.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Ma(x.value, x.selectionStart) : ge(void 0);
                    },
                    onKeyDown: Fi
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
                            className: `ovs-composer-icon-btn ${u ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": u,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const o = !u;
                              Ye(), S(o);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${w ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": w,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const o = !w;
                              Ye(), z(o);
                            },
                            children: n === "zh-CN" ? `回复：${Ie ? "仅 @" : yn} ▾` : `Replies: ${Ie ? "Mentions" : yn} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${va ? "ovs-composer-budget-local" : ""} ${Rt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": p,
                            "data-local-only": va ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${sa}` : `Guardrail & budget: ${sa}`,
                            "aria-expanded": Rt,
                            title: va ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${m.runCostCapUsd.toFixed(2)} · 工程 ${sa}）`,
                            onClick: () => {
                              const o = !Rt;
                              Ye(), fe(o);
                            },
                            children: [
                              "🛡 ",
                              sa
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Y ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !ga,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Y,
                            title: ms,
                            onClick: () => {
                              if (!ga) return;
                              const o = !Y;
                              Ye(), J(o);
                            },
                            children: [
                              ms,
                              ga ? " ▾" : ""
                            ]
                          }
                        ),
                        Hn ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Hn.turnTrace?.workerLinks?.length || !Hn.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => He?.(Hn.messageId),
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
                        "aria-expanded": G,
                        onClick: () => {
                          const o = !G;
                          Ye(), o && at?.(), O(o);
                        },
                        children: [
                          "🖥 ",
                          Pi.label,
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
                        "aria-expanded": G,
                        onClick: () => {
                          const o = !G;
                          Ye(), o && at?.(), O(o);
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
                        title: ba ? ba.title : na,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ta?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: ba ? ba.title : ta?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
}), ts = 0.25, ns = 4, Ba = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Ks = [0.5, 1, 1.5, 2, 3], rc = 960, oc = 540, Ii = 480, ji = 270, Xs = Ii, Gs = ji, Ti = 4;
function cc(e) {
  if (!e) return !0;
  if (e.domainMin[0] !== 0 || e.domainMin[1] !== 0 || e.domainMin[2] !== 0 || e.domainMax[0] !== 1 || e.domainMax[1] !== 1 || e.domainMax[2] !== 1)
    return !1;
  const n = e.size, s = Math.max(1, n - 1);
  let a = 0;
  for (let i = 0; i < n; i++)
    for (let r = 0; r < n; r++)
      for (let l = 0; l < n; l++)
        if (Math.abs((e.data[a++] ?? 0) - l / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - r / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - i / s) > 1e-4)
          return !1;
  return !0;
}
function lc(e, n) {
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
            const a = n.find((i) => i.id === s.params.lutId);
            if (!cc(a)) return !1;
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
function dc(e, n, s = Ti) {
  const a = [], i = n + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !Ht(r)))
      for (const l of r.clips) {
        if (!l.enabled || l.mediaRef.kind === "missing" || l.mediaRef.kind === "image" || l.metadata?.storyboard === !0)
          continue;
        const d = de(l.timelineStart);
        d > n && d <= i && a.push({
          pinId: `${r.id}:${l.id}`,
          uri: l.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, de(l.sourceRange.startTime)),
          timelineStartSec: d
        });
      }
  return a.sort((r, l) => r.timelineStartSec - l.timelineStartSec), a;
}
function uc(e, n, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoWidth : n.naturalWidth, l = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoHeight : n.naturalHeight;
  if (!r || !l) return !1;
  const d = Math.min(s / r, a / l), g = r * d, p = l * d, m = (s - g) / 2, h = (a - p) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(n, m, h, g, p), !0;
}
function mc({
  subscribePlayhead: e,
  getPlayhead: n,
  fallbackPlayhead: s
}) {
  const a = c.useCallback((r) => () => {
  }, []), i = c.useSyncExternalStore(
    e ?? a,
    n ?? (() => s),
    () => s
  );
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ua(e && n ? i : s) });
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
function hc(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function pc(e, n) {
  const s = Na(e.rate), a = Na(n);
  return s.num === a.num && s.den === a.den ? e.value : li(e, n, "nearest").value;
}
function Qs(e, n, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, pc(n, a));
  return cr(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function fc(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function ei(e, n) {
  const s = Math.max(0, de(n)), a = e.tracks.filter(
    (d) => d.kind === "video" && Ht(d)
  ), i = a.some((d) => d.solo), r = a.filter((d) => !i || d.solo), l = [];
  for (const d of r) {
    const g = d.clips.find((p) => {
      if (!p.enabled || fc(p)) return !1;
      const m = s - de(p.timelineStart);
      return m >= 0 && m < de(p.sourceRange.duration);
    });
    g && l.push({
      track: d,
      clip: g,
      sourceOffset: s - de(g.timelineStart)
    });
  }
  return l;
}
function bc(e, n, s) {
  const a = s.filter((r) => !!(r && r.width === e && r.height === n));
  if (a.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const r of a) {
    const l = r.data;
    for (let d = 0; d < i.length; d += 4) {
      const g = l[d + 3] ?? 0;
      if (g === 0) continue;
      if (g === 255) {
        i[d] = l[d], i[d + 1] = l[d + 1], i[d + 2] = l[d + 2], i[d + 3] = 255;
        continue;
      }
      const p = g / 255, m = (i[d + 3] ?? 0) / 255, h = p + m * (1 - p);
      h <= 0 || (i[d] = Math.round((l[d] * p + i[d] * m * (1 - p)) / h), i[d + 1] = Math.round((l[d + 1] * p + i[d + 1] * m * (1 - p)) / h), i[d + 2] = Math.round((l[d + 2] * p + i[d + 2] * m * (1 - p)) / h), i[d + 3] = Math.round(h * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function Ei(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function ti(e, n) {
  const s = Math.max(0, de(n)), a = e.filter(
    (d) => d.kind === "audio" && Ht(d)
  ), i = a.some((d) => d.solo), r = a.filter((d) => !d.muted && (!i || d.solo)), l = [];
  for (const d of r) {
    const g = typeof d.volumeDb == "number" ? d.volumeDb : typeof d.metadata?.volumeDb == "number" ? d.metadata.volumeDb : void 0, p = Ei(g), m = Math.max(0, Math.min(1, p));
    for (const h of d.clips) {
      if (!h.enabled || h.mediaRef.kind === "missing") continue;
      const f = de(h.timelineStart), v = de(h.sourceRange.duration), y = s - f;
      if (y < 0 || y >= v) continue;
      const I = de(h.sourceRange.startTime) + Math.min(Math.max(0, v - 1e-3), Math.max(0, y));
      l.push({
        track: d,
        clip: h,
        sourceTimeSec: I,
        gain: p,
        elementVolume: m
      });
    }
  }
  return l;
}
function ni(e, n, s) {
  const a = Math.max(0, de(s));
  let i = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !Ht(v))) {
      for (const y of v.clips) {
        if (!y.enabled) continue;
        const I = de(y.timelineStart), _ = I + Math.max(0.04, de(y.sourceRange.duration));
        if (a >= I - 1e-4 && a <= _ + 1e-4) {
          if (y.transitionIn || y.transitionOut) {
            i = y;
            break;
          }
          i || (i = y);
        }
      }
      if (i && (i.transitionIn || i.transitionOut))
        break;
    }
  if (i || (i = n), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const r = de(i.timelineStart), l = Math.max(0.04, de(i.sourceRange.duration)), d = r + l;
  if (a < r - 1e-4 || a > d + 1e-4)
    return null;
  const g = e.tracks.find(
    (v) => v.clips.some((y) => y.id === i.id)
  ), p = g ? [...g.clips].sort(
    (v, y) => de(v.timelineStart) - de(y.timelineStart)
  ) : [], m = p.findIndex((v) => v.id === i.id), h = m > 0 ? p[m - 1] ?? null : null, f = m >= 0 && m < p.length - 1 ? p[m + 1] ?? null : null;
  if (i.transitionIn) {
    const v = i.transitionIn, y = Math.max(0.04, Math.min(v.durationSec, l * 0.5)), I = a - r;
    if (I >= -1e-4 && I <= y + 1e-4) {
      const _ = Math.max(0.02, Math.min(0.98, I / y)), P = ys(v.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: v,
        progress: _,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: _,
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
    const v = i.transitionOut, y = Math.max(0.04, Math.min(v.durationSec, l * 0.5)), I = d - y;
    if (a >= I - 1e-4 && a <= d + 1e-4) {
      const _ = Math.max(0.02, Math.min(0.98, (a - I) / y)), P = ys(v.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: v,
        progress: _,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: _,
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
function ai(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = Er.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Rr(a.data), r = $r.safeParse({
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
function si(e, n, s, a) {
  const i = Math.max(0, de(s));
  let r = null, l = null;
  for (const p of e.tracks)
    if (!(p.kind !== "video" || !Ht(p))) {
      for (const m of p.clips) {
        if (!m.enabled) continue;
        const h = de(m.timelineStart), f = Math.max(0.04, de(m.sourceRange.duration)), v = h + f;
        if (i >= h - 1e-4 && i <= v + 1e-4) {
          const y = ai(m);
          if (y) {
            r = m, l = y;
            break;
          }
        }
      }
      if (r && l)
        break;
    }
  if (r && l) {
    const p = de(r.timelineStart), m = Math.max(0, i - p), h = Math.min(l.params.durationSec, m);
    return {
      ...l,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: h
    };
  }
  if (a)
    return null;
  const d = ai(n);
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
function ii(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = lr.safeParse(s.templateId);
  if (!a.success) return null;
  const i = _r(a.data), r = dr.safeParse({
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
function ri(e, n, s, a) {
  const i = Math.max(0, de(s));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Ht(l)))
      for (const d of l.clips) {
        if (!d.enabled || !d.mathExplainer) continue;
        const g = de(d.timelineStart), p = Math.max(0.04, de(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + p + 1e-4) {
          const m = Ns(d.mathExplainer.templateId);
          return {
            clipId: d.id,
            scene: d.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              d.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (a || !n?.mathExplainer) return null;
  const r = Ns(n.mathExplainer.templateId);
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
function oi(e, n, s, a) {
  const i = Math.max(0, de(s));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Ht(l)))
      for (const d of l.clips) {
        if (!d.enabled || !d.motion3D) continue;
        const g = de(d.timelineStart), p = Math.max(0.04, de(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + p + 1e-4) {
          const m = ws(d.motion3D.presetId);
          return {
            clipId: d.id,
            scene: d.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(d.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (a || !n?.motion3D) return null;
  const r = ws(n.motion3D.presetId);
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
function ci(e, n, s, a) {
  const i = Math.max(0, de(s));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Ht(l)))
      for (const d of l.clips) {
        if (!d.enabled) continue;
        const g = de(d.timelineStart), p = Math.max(0.04, de(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + p + 1e-4) {
          const m = ii(d);
          if (m)
            return {
              clipId: d.id,
              ...m,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (a) return null;
  const r = ii(n);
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
const Pc = c.memo(function({
  locale: n,
  embedBotChat: s = !0,
  project: a,
  activeClip: i,
  auditioning: r = !1,
  activeGraph: l,
  playbackUrls: d,
  resolveMediaPlaybackUrl: g,
  projectFilePath: p,
  luts: m,
  playhead: h,
  subscribePlayhead: f,
  getPlayhead: v,
  isPlaying: y,
  canUndo: I,
  canRedo: _,
  cursorsHidden: P,
  splitCompareOpen: M,
  splitPositionPct: W,
  comparePatch: $,
  isExpanded: N = !1,
  onToggleExpand: C,
  onImportMedia: j,
  onOpenProject: H,
  onGenerateFirstShot: U,
  onTogglePlay: k,
  onUndo: B,
  onRedo: R,
  onToggleCursorsHidden: re,
  onToggleSplitCompare: F,
  onChangeSplitPosition: V
}) {
  const E = i?.enabled && !a.tracks.some((b) => !Ht(b) && b.clips.some((D) => D.id === i.id)) ? i : null, [K, T] = c.useState("16:9"), [Q, Z] = c.useState(!1), [te, le] = c.useState("fit"), [se, Se] = c.useState(1), [X, Ce] = c.useState({
    x: 0,
    y: 0
  }), [Be, ln] = c.useState(!1), [Ze, dn] = c.useState({ width: 0, height: 0 }), kn = c.useRef(null), at = c.useRef(null), Wt = c.useRef(null), _t = c.useRef(null), un = c.useRef(null), Ie = c.useRef(null), Dt = c.useRef(null), Zt = c.useRef(null), Ut = c.useRef(null), ze = c.useRef(null), Vt = c.useRef(null), [Nt, en] = c.useState(!1), [ht, qt] = c.useState(!1), [Ct, mn] = c.useState({ status: "idle" }), [Ft, pt] = c.useState(0), Ue = c.useRef({
    key: "",
    time: h
  }), At = c.useCallback((b) => () => {
  }, []), kt = c.useCallback(() => {
    const b = v ? v() : h;
    if (!y) {
      const Fe = `paused:${b.value}:${b.rate}`;
      return Ue.current.key !== Fe && (Ue.current = { key: Fe, time: b }), Ue.current.time;
    }
    const D = Math.max(0, de(b)), ne = ei(a, b).map((Fe) => `${Fe.track.id}:${Fe.clip.id}`).join(","), ae = ti(a.tracks, b).map((Fe) => `${Fe.track.id}:${Fe.clip.id}`).join(","), oe = Qs(a.tracks, b, a.settings.fps).map((Fe) => Fe.id).join(","), _e = ni(a, E, b), De = !!(si(a, E, b, !0) || oi(a, E, b, !0) || ri(a, E, b, !0) || ci(a, E, b, !0)), Ge = _e || De ? `dyn:${b.value}:${b.rate}` : `play:${ne}|${ae}|${oe}|${Math.floor(D)}`;
    return Ue.current.key !== Ge && (Ue.current = { key: Ge, time: b }), Ue.current.time;
  }, [v, h, y, a, E]), ke = c.useSyncExternalStore(
    f ?? At,
    kt,
    () => h
  ), wn = c.useRef(ke);
  wn.current = v ? v() : h;
  const Gt = c.useRef(null), [Sn, Je] = c.useState(!1), [tn, Pt] = c.useState(null), Qe = c.useRef(!1), wt = c.useRef(null), Ae = c.useRef(void 0), He = `${a.id}\0${p ?? ""}\0${a.activeTimelineId ?? ""}`, st = c.useRef(He), [Ve, St] = c.useState(0), it = c.useRef(y);
  it.current = y;
  const hn = c.useRef(() => {
  }), $n = c.useRef(() => {
  }), qe = c.useRef(!0), ue = c.useRef(!0);
  st.current !== He && (st.current = He, Qe.current = !1, Gt.current = null, wt.current = null, Ae.current = void 0, Ue.current = { key: "", time: h });
  const Te = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const b = kn.current;
    if (!b) return;
    (() => {
      const ae = b.getBoundingClientRect();
      if (ae.width > 0 && ae.height > 0) {
        const oe = Math.floor(ae.width), _e = Math.floor(ae.height);
        dn(
          (De) => De.width === oe && De.height === _e ? De : { width: oe, height: _e }
        );
      }
    })();
    let ne = null;
    return typeof ResizeObserver < "u" && (ne = new ResizeObserver((ae) => {
      const oe = ae[0];
      if (!oe) return;
      const _e = Math.floor(oe.contentRect.width), De = Math.floor(oe.contentRect.height);
      _e > 0 && De > 0 && dn(
        (Ge) => Ge.width === _e && Ge.height === De ? Ge : { width: _e, height: De }
      );
    }), ne.observe(b)), () => {
      ne?.disconnect();
    };
  }, []);
  const be = c.useMemo(() => {
    if (Ze.width <= 0 || Ze.height <= 0) return null;
    const b = hc(K), D = Math.max(1, Ze.width - 4), ne = Math.max(1, Ze.height - 4), ae = Math.max(1, Math.floor(Math.min(D, ne * b))), oe = Math.max(1, Math.floor(ae / b));
    return { width: ae, height: oe };
  }, [Ze.width, Ze.height, K]), pn = te === "fit" ? 1 : se, ft = te === "custom" && se > 1, Mt = c.useMemo(() => {
    if (!ft) return { maxX: 0, maxY: 0 };
    const b = be?.width ?? Xs, D = be?.height ?? Gs, ne = Ze.width > 0 ? Ze.width : b, ae = Ze.height > 0 ? Ze.height : D;
    return {
      maxX: Math.max(0, Math.round((b * se - ne) / 2)),
      maxY: Math.max(0, Math.round((D * se - ae) / 2))
    };
  }, [ft, be, Ze.width, Ze.height, se]), nn = c.useCallback(
    (b, D) => ({
      x: Math.max(-Mt.maxX, Math.min(Mt.maxX, Math.round(b))),
      y: Math.max(-Mt.maxY, Math.min(Mt.maxY, Math.round(D)))
    }),
    [Mt.maxX, Mt.maxY]
  ), bt = c.useMemo(
    () => ft ? nn(X.x, X.y) : { x: 0, y: 0 },
    [ft, nn, X.x, X.y]
  ), It = c.useCallback(() => {
    le("fit"), Se(1), Ce({ x: 0, y: 0 });
  }, []), an = c.useCallback((b) => {
    const D = Ys(b);
    le("custom"), Se(D), D <= 1 && Ce({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const b = kn.current;
    if (!b) return;
    const D = (ne) => {
      if (!(ne.ctrlKey || ne.metaKey)) return;
      ne.preventDefault();
      const ae = ne.deltaY < 0 ? 1.2 : 1 / 1.2;
      le("custom"), Se((oe) => {
        const _e = Ys(oe * ae);
        return _e <= 1 && Ce({ x: 0, y: 0 }), _e;
      });
    };
    return b.addEventListener("wheel", D, { passive: !1 }), () => {
      b.removeEventListener("wheel", D);
    };
  }, []), c.useEffect(() => () => {
    Ut.current?.(), Ut.current = null;
  }, []);
  const Ee = c.useMemo(() => ka(m), [m]), sn = c.useMemo(
    () => Qs(
      a.tracks,
      ke,
      a.settings.fps
    ),
    [a.tracks, ke, a.settings.fps]
  ), Pe = c.useMemo(
    () => ni(a, E, ke),
    [a, E, ke]
  ), fn = Math.max(2, sn.reduce((b, D) => b + D.text.split(/\r?\n/).length, 0)), bn = de(ke), Yt = (b) => b ? a.tracks.filter(Ht).flatMap((D) => D.clips).find((D) => D.id === b && D.enabled) : void 0, gt = c.useMemo(
    () => ei(a, ke),
    [a, ke]
  ), et = gt[0]?.clip, tt = c.useMemo(
    () => r && !y ? [] : gt.slice(1),
    [r, y, gt]
  ), rn = c.useMemo(
    () => r && !y ? [] : ti(a.tracks, ke),
    [r, y, a.tracks, ke]
  ), _n = c.useMemo(
    () => ht ? rn.map((b) => ({ ...b, elementVolume: 0 })) : rn,
    [rn, ht]
  ), jt = xo(
    _n,
    y,
    d,
    g,
    p
  ), ee = r && !y ? E : et, rt = c.useMemo(
    () => ee ? a.tracks.find((b) => b.clips.some((D) => D.id === ee.id)) : void 0,
    [a.tracks, ee]
  ), Dn = c.useMemo(
    () => a.tracks.some((b) => b.kind === "audio" && Ht(b) && b.solo),
    [a.tracks]
  ), Fn = rt ? typeof rt.volumeDb == "number" ? rt.volumeDb : typeof rt.metadata?.volumeDb == "number" ? rt.metadata.volumeDb : void 0 : void 0, Tt = Math.max(0, Math.min(1, Ei(Fn))), Et = ht || !rt || rt.muted || !Ht(rt) || Dn && !rt.solo || Tt <= 0, xe = !!ee, vt = !!(ee && !rr(ee) && tt.length === 0), Kt = Pe?.blendOptions, Re = ee && (ee.id === Kt?.fromSeed || ee.id === Kt?.toSeed) ? Kt : void 0, Ke = Re ? Yt(ee?.id === Re.fromSeed ? Re.toSeed : Re.fromSeed) : void 0, Lt = c.useMemo(
    () => a.nodeGraphs.find((b) => b.id === ee?.nodeGraphId) ?? l,
    [a.nodeGraphs, ee?.nodeGraphId, l]
  ), Rt = ee?.metadata?.storyboard === !0, fe = !!(!M && !Re && lc(Lt, Ee) && (!ee || !Rt && ee.mediaRef.kind !== "missing")), u = !M;
  qe.current = fe, ue.current = u;
  const S = fe ? rc : Ii, w = fe ? oc : ji, z = ee?.mediaRef.uri ? d?.[ee.mediaRef.uri] : void 0;
  c.useEffect(() => {
    Qe.current = !1, Gt.current = null, Je(!1), Pt(null);
    for (const b of [
      Wt.current,
      _t.current,
      un.current,
      Ie.current
    ]) {
      const D = b?.getContext("2d");
      b && D && D.clearRect(0, 0, b.width, b.height);
    }
    Me.syncLookaheadPins([]);
  }, [He]), c.useEffect(() => {
    Pt(null);
  }, [ee?.id, z]), Ae.current !== ee?.id && (Ae.current && ee?.id && ee.mediaRef.kind !== "missing" && !Rt ? wt.current = {
    clipId: ee.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : wt.current = null, Ae.current = ee?.id), (!ee || ee.mediaRef.kind === "missing" || tn === ee.id) && (Qe.current = !1);
  const Y = c.useCallback((b) => {
    Je(b), b && Pt(null);
  }, []), J = c.useCallback(() => {
    it.current || ((qe.current || ue.current) && hn.current(), qe.current || $n.current());
  }, []), G = c.useCallback(() => {
    ee?.id && Pt(ee.id);
  }, [ee?.id]), O = c.useCallback(() => {
    Te.current.getImageDataCallCount += 1;
  }, []), me = zs(
    ee,
    ee ? bn - de(ee.timelineStart) : 0,
    y,
    Et,
    S,
    w,
    d,
    g,
    p,
    vt,
    {
      volume: Tt,
      onAudioStatus: mn,
      retrySignal: Ft,
      zeroCopy: fe,
      liveHandleRef: Gt,
      onReadyChange: Y,
      onFrameAvailable: J,
      onError: G,
      onGetImageDataCall: O
    }
  ), Ne = jt.status === "error" ? jt : Ct.status === "error" ? Ct : jt.status === "blocked" ? jt : Ct.status === "blocked" ? Ct : { status: "idle" }, je = c.useCallback(() => {
    jt.retryAudioPlayback(), pt((b) => b + 1);
  }, [jt.retryAudioPlayback]), ot = c.useCallback(() => {
    St((b) => b + 1);
  }, []), Bt = go(
    u ? tt : [],
    y,
    d,
    g,
    p,
    u,
    ot,
    J
  ), nt = vo(
    u ? [] : tt,
    y,
    S,
    w,
    d,
    g,
    p,
    O
  ), ct = Pe?.transition.durationSec ?? 0, Xe = Ke ? de(Ke.sourceRange.duration) : 0, lt = (Ke?.id === Re?.fromSeed ? Xe - ct : 0) + ct * (Re?.progress ?? 0), L = zs(
    Ke?.id !== ee?.id ? Ke : null,
    lt,
    !1,
    !0,
    S,
    w,
    d,
    g,
    p,
    !1,
    {
      onGetImageDataCall: O
    }
  ), q = c.useMemo(() => ({
    ...ee && !fe ? { [ee.id]: me ?? za(ee, S, w) } : {},
    ...Ke && !fe ? { [Ke.id]: L ?? za(Ke, S, w) } : {}
  }), [ee, me, Ke, L, fe, S, w]), he = fe ? !!(ee && tn !== ee.id && (Sn || Qe.current)) : !!(ui(ee?.id, q, Re) || Rt), $e = fe ? he ? "true" : void 0 : me ? "true" : void 0;
  c.useEffect(() => {
    const b = fe && !!Gt.current?.ready;
    y && xe && !he && !b && ee?.mediaRef.kind !== "missing" && (Te.current.notReadyFlashCount += 1);
  }, [y, xe, he, fe, ee?.mediaRef.kind]), c.useEffect(() => {
    const b = /* @__PURE__ */ new Set();
    if (d) {
      const D = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((ne) => ne.tracks)
      ];
      for (const ne of D)
        for (const ae of ne.clips) {
          const oe = d[ae.mediaRef.uri];
          oe && b.add(oe);
          for (const _e of ae.takes) {
            const De = d[_e.mediaRef.uri];
            De && b.add(De);
          }
        }
    }
    Me.pruneUnusedUrls(b);
  }, [a.tracks, a.timelines, d]);
  const Oe = c.useCallback(
    (b) => {
      if (!d) return;
      const D = dc(a.tracks, b, Ti), ne = [];
      for (const ae of D) {
        const oe = d[ae.uri];
        !oe || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(oe) || ne.push({
          pinId: ae.pinId,
          url: oe,
          kind: ae.kind,
          seekTimeSec: ae.sourceStartSec
        });
      }
      Me.syncLookaheadPins(ne);
    },
    [a.tracks, d]
  );
  c.useEffect(() => {
    Oe(bn);
  }, [Oe, bn]);
  const ve = c.useMemo(
    () => si(
      a,
      E,
      ke,
      y
    ),
    [a, E, ke, y]
  ), ge = c.useMemo(
    () => oi(a, E, ke, y),
    [a, E, ke, y]
  ), ye = c.useMemo(
    () => ri(
      a,
      E,
      ke,
      y
    ),
    [a, E, ke, y]
  ), We = c.useMemo(
    () => ci(
      a,
      E,
      ke,
      y
    ),
    [a, E, ke, y]
  ), on = c.useMemo(() => {
    if (!M || !l)
      return null;
    const b = $ ?? {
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
      const D = or(a, {
        ...b,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: D.nodeGraphs.find((ae) => ae.id === l.id) ?? D.nodeGraphs[0] ?? l,
        luts: ka(D.luts),
        label: b.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: l,
        luts: Ee,
        label: b.summaryZh ?? "Bot 新方案"
      };
    }
  }, [M, l, $, a, Ee]);
  c.useEffect(() => {
    if (fe) {
      en(!1), Dt.current?.dispose(), Zt.current?.dispose(), Dt.current = null, Zt.current = null;
      return;
    }
    let b = !1;
    en(!1);
    const D = Ms(), ne = Ms();
    return Dt.current = D, Zt.current = ne, Promise.all([
      D.initialize(Wt.current),
      ne.initialize(Ie.current)
    ]).then(() => {
      b || en(!0);
    }), () => {
      b = !0, D.dispose(), ne.dispose(), Dt.current = null, Zt.current = null;
    };
  }, [fe]);
  const Jt = c.useCallback(() => {
    if (typeof window > "u") return;
    const b = Me.getStats(), D = {
      zeroCopyDrawCount: Te.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: Te.current.rgbaFallbackDrawCount,
      getImageDataCallCount: Te.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: Te.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: Te.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...Te.current.cutTransitionLatenciesMs],
      poolHits: b.hits,
      poolMisses: b.misses,
      videoPoolSize: b.videoPoolSize,
      audioPoolSize: b.audioPoolSize,
      canvasWidth: S,
      canvasHeight: w,
      zeroCopyActive: fe
    };
    window.__OVS_PREVIEW_PERF__ = D;
  }, [S, w, fe]), Ot = c.useCallback(() => {
    if (fe && ee) {
      const b = Wt.current, D = Gt.current;
      if (b && D && D.ready && (D.kind === "image" || D.element.readyState >= 2 && !D.element.seeking)) {
        const ae = b.getContext("2d");
        if (ae && uc(ae, D.element, S, w, vt) && (Qe.current = !0, Te.current.zeroCopyDrawCount += 1, wt.current && wt.current.clipId === ee.id)) {
          const oe = typeof performance < "u" ? performance.now() : Date.now();
          Te.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, oe - wt.current.startMs).toFixed(2))
          ), wt.current = null;
        }
      }
    }
    if (u) {
      const b = _t.current;
      if (b) {
        const D = b.getContext("2d");
        if (D) {
          D.clearRect(0, 0, S, w);
          const ne = Bt.current;
          if (ne.length > 0) {
            let ae = !1;
            for (const oe of ne) {
              if (!(oe.ready && (oe.kind === "image" || oe.element.readyState >= 2 && !oe.element.seeking))) continue;
              const De = oe.kind === "video" ? oe.element.videoWidth : oe.element.naturalWidth, Ge = oe.kind === "video" ? oe.element.videoHeight : oe.element.naturalHeight;
              if (!De || !Ge) continue;
              const Fe = Math.min(S / De, w / Ge), zt = De * Fe, Le = Ge * Fe;
              D.drawImage(
                oe.element,
                (S - zt) / 2,
                (w - Le) / 2,
                zt,
                Le
              ), ae = !0;
            }
            ae && (Te.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    Jt();
  }, [
    fe,
    u,
    ee,
    S,
    w,
    vt,
    Jt
  ]);
  hn.current = Ot, c.useEffect(() => {
    if (!fe && !u) {
      Jt();
      return;
    }
    Ot();
  }, [
    fe,
    u,
    Sn,
    Ve,
    tt,
    ee?.id,
    ke,
    Ot,
    Jt
  ]), c.useEffect(() => {
    if (!y || !fe && !u) return;
    let b = !1, D = 0, ne = 0;
    const ae = (oe) => {
      b || (Ot(), oe - ne >= 250 && (ne = oe, Oe(de(wn.current))), D = requestAnimationFrame(ae));
    };
    return D = requestAnimationFrame(ae), () => {
      b = !0, cancelAnimationFrame(D);
    };
  }, [y, fe, u, Ot, Oe]);
  const gn = c.useCallback(() => {
    fe || !Nt || !Lt || !he || !Ss(Lt)?.ok || (Is({
      graph: Lt,
      luts: Ee,
      activeClip: ee ?? null,
      width: S,
      height: w,
      renderer: Dt.current ?? void 0,
      transitionBlend: Re,
      decodedFrames: q
    }), Te.current.rgbaFallbackDrawCount += 1, M && on && Ie.current && (Zt.current?.attachFallbackCanvas(Ie.current), Ss(on.graph)?.ok && Is({
      graph: on.graph,
      luts: on.luts,
      activeClip: ee ?? null,
      width: S,
      height: w,
      renderer: Zt.current ?? void 0,
      transitionBlend: Re,
      decodedFrames: q
    })), Jt());
  }, [
    fe,
    Nt,
    he,
    Lt,
    Ee,
    ee,
    q,
    ke,
    S,
    w,
    M,
    on,
    Re,
    Jt
  ]);
  $n.current = gn, c.useEffect(() => {
    gn();
  }, [gn]), c.useEffect(() => {
    if (u) return;
    const b = _t.current;
    if (!b) return;
    const D = b.getContext("2d");
    if (!D) return;
    if (tt.length === 0) {
      D.clearRect(0, 0, S, w);
      return;
    }
    const ne = tt.map((_e) => nt[_e.clip.id]), ae = bc(S, w, ne);
    if (D.clearRect(0, 0, S, w), !ae) return;
    const oe = typeof D.createImageData == "function" ? D.createImageData(S, w) : new ImageData(S, w);
    oe.data.set(ae.data), D.putImageData(oe, 0, 0);
  }, [u, tt, nt, S, w]), c.useEffect(() => {
    const b = un.current;
    if (!b) return;
    const D = b.getContext("2d");
    if (!D) return;
    if (ye) {
      const ae = Mr({
        scene: ye.scene,
        timeSec: ye.localTimeSec,
        width: S,
        height: w
      });
      ya(D, ae);
      return;
    }
    if (ge) {
      const ae = Ir({
        scene: ge.scene,
        timeSec: ge.localTimeSec,
        width: S,
        height: w
      });
      ya(D, ae);
      return;
    }
    if (We) {
      const ae = jr({
        templateId: We.templateId,
        timeSec: We.localTimeSec,
        params: We.params,
        width: S,
        height: w
      });
      ya(D, ae);
      return;
    }
    if (!ve) {
      D.clearRect(0, 0, S, w);
      return;
    }
    const ne = Tr({
      templateId: ve.templateId,
      timeSec: ve.localTimeSec,
      params: ve.params,
      width: S,
      height: w
    });
    ya(D, ne);
  }, [ye, ge, We, ve, S, w]);
  const vn = (b) => {
    const D = at.current;
    if (!D) return;
    const ne = D.getBoundingClientRect();
    if (ne.width <= 0) return;
    const ae = Math.round(
      Math.max(0, Math.min(100, (b - ne.left) / ne.width * 100))
    );
    V(ae);
  }, An = (b) => {
    if (b.stopPropagation(), b.preventDefault(), Vt.current = b.pointerId, Z(!0), typeof b.currentTarget.setPointerCapture == "function")
      try {
        b.currentTarget.setPointerCapture(b.pointerId);
      } catch {
      }
    vn(b.clientX);
  }, Xn = (b) => {
    Q && (Vt.current !== null && typeof b.pointerId == "number" && b.pointerId !== Vt.current || (b.stopPropagation(), vn(b.clientX)));
  }, ma = (b) => {
    if (Q && !(Vt.current !== null && typeof b.pointerId == "number" && b.pointerId !== Vt.current) && (b.stopPropagation(), Vt.current = null, Z(!1), typeof b.currentTarget.releasePointerCapture == "function"))
      try {
        b.currentTarget.releasePointerCapture(b.pointerId);
      } catch {
      }
  }, Pn = (b) => {
    if (!ft || typeof b.button == "number" && b.button !== 0 || b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]'))
      return;
    b.preventDefault(), Ut.current?.(), Ut.current = null;
    const D = b.currentTarget, ne = b.pointerId;
    if (ze.current = ne, typeof D.setPointerCapture == "function")
      try {
        D.setPointerCapture(ne);
      } catch {
      }
    const ae = b.clientX, oe = b.clientY, _e = bt.x, De = bt.y, Ge = (Le) => {
      const cn = Le;
      if (ze.current !== null && typeof cn.pointerId == "number" && cn.pointerId !== ze.current || !Number.isFinite(cn.clientX) || !Number.isFinite(cn.clientY))
        return;
      const pa = cn.clientX - ae, Gn = cn.clientY - oe;
      Ce(nn(_e + pa, De + Gn));
    }, Fe = () => {
      if (ze.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ge), window.removeEventListener("pointerup", zt), window.removeEventListener("pointercancel", zt), window.removeEventListener("blur", zt)), typeof D.releasePointerCapture == "function")
        try {
          D.releasePointerCapture(ne);
        } catch {
        }
    }, zt = (Le) => {
      Le.type !== "blur" && ze.current !== null && typeof Le.pointerId == "number" && Le.pointerId !== ze.current || (Ut.current = null, Fe(), ln(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ge), window.addEventListener("pointerup", zt), window.addEventListener("pointercancel", zt), window.addEventListener("blur", zt)), Ut.current = Fe, ln(!0);
  }, Qt = Math.max(0, Math.min(100, W)), ha = mi(a).length, dt = te === "custom" && Ks.some((b) => Math.abs(b - se) < 1e-4), Sa = te === "fit" ? "fit" : String(se), xn = {
    ...be ? {
      width: `${be.width}px`,
      height: `${be.height}px`
    } : {},
    ...te === "custom" ? {
      transform: `translate3d(${bt.x}px, ${bt.y}px, 0) scale(${pn})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: E?.name ?? (n === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: te === "custom" && se <= ts,
                  onClick: () => an(Js(pn, "out")),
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
                    const D = b.target.value;
                    D === "fit" ? It() : an(Number(D));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    te === "custom" && !dt && /* @__PURE__ */ t.jsxs("option", { value: String(se), children: [
                      Math.round(se * 100),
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
                  disabled: te === "custom" && se >= ns,
                  onClick: () => an(Js(pn, "in")),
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
                  onClick: It,
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${M ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": M,
                onClick: F,
                children: n === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !P,
                onClick: re,
                children: P ? n === "zh-CN" ? "显示指针" : "Show Cursors" : n === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${N ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": N,
                title: N ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => C?.(),
                children: N ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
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
              ref: kn,
              className: `aio-viewport-stage-box ${ft ? "aio-viewport-pannable" : ""} ${Be ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: at,
                  className: `aio-viewport-frame aio-aspect-${K.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": te,
                  "data-preview-zoom-scale": pn.toFixed(2),
                  "data-preview-pan-x": String(bt.x),
                  "data-preview-pan-y": String(bt.y),
                  style: xn,
                  onDragOver: (b) => {
                    !xe && j && b.dataTransfer.types.includes("Files") && b.preventDefault();
                  },
                  onDrop: (b) => {
                    !xe && j && b.dataTransfer.files.length && (b.preventDefault(), j(Array.from(b.dataTransfer.files)));
                  },
                  onPointerDown: Pn,
                  onDoubleClick: (b) => {
                    b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]') || It();
                  },
                  children: [
                    !xe && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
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
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: U, children: "AI 生成首镜" }),
                        H && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: H, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    xe && !he && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: ee?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Wt,
                        width: S,
                        height: w,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": ee?.metadata?.storyboard === !0 ? ee.name : void 0,
                        "data-decoded-media": $e,
                        "data-active-transition-preset": Pe?.transition.presetId ?? "",
                        hidden: !he,
                        "aria-label": n === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      },
                      fe ? "zero-copy-2d" : "rgba-compositor"
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: _t,
                        width: S,
                        height: w,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": tt.length,
                        "data-overlay-clip-ids": tt.map((b) => b.clip.id).join(","),
                        hidden: !xe || tt.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: un,
                        width: S,
                        height: w,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": ve?.templateId ?? "",
                        "data-motion-window-mode": ve?.mode ?? "",
                        hidden: !xe,
                        "aria-hidden": "true"
                      }
                    ),
                    xe && Pe && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: n === "zh-CN" ? `转场 · ${Pe.displayNameZh} ${Math.round(Pe.progress * 100)}%` : `Transition · ${Pe.displayNameEn} ${Math.round(Pe.progress * 100)}%`
                      }
                    ),
                    xe && !Pe && ye && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: n === "zh-CN" ? `公式动效 · ${ye.titleZh}` : `Math Motion · ${ye.titleEn}`
                      }
                    ),
                    xe && !Pe && !ye && ge && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: n === "zh-CN" ? `3D · ${ge.titleZh}` : `3D · ${ge.titleEn}`
                      }
                    ),
                    xe && !Pe && !ye && !ge && We && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: n === "zh-CN" ? `编程动效 · ${We.titleZh}` : `Motion Canvas · ${We.titleEn}`
                      }
                    ),
                    xe && !Pe && !ye && !ge && !We && ve && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: n === "zh-CN" ? `动效 · ${ve.nameZh}` : `Motion · ${ve.nameEn}`
                      }
                    ),
                    xe && sn.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: fn > 2 ? {
                          WebkitLineClamp: fn,
                          fontSize: `${10.5 / fn}cqh`
                        } : void 0, children: sn.map((b, D) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: b.style && /^#[0-9a-f]{6}$/i.test(b.style.color) ? b.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${b.id}`,
                            children: [
                              D > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              b.text
                            ]
                          },
                          b.id
                        )) })
                      }
                    ),
                    xe && M && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Qt}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: Ie,
                                  width: Xs,
                                  height: Gs,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !he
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
                              "aria-valuenow": Qt,
                              tabIndex: 0,
                              style: { left: `${Qt}%` },
                              onMouseDown: (b) => b.stopPropagation(),
                              onDoubleClick: (b) => b.stopPropagation(),
                              onPointerDown: An,
                              onPointerMove: Xn,
                              onPointerUp: ma,
                              onPointerCancel: ma,
                              onKeyDown: (b) => {
                                b.key === "ArrowLeft" ? (b.preventDefault(), V(Math.max(0, Qt - 5))) : b.key === "ArrowRight" && (b.preventDefault(), V(Math.min(100, Qt + 5)));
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
          xe && M && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Qt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (b) => V(Number(b.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Qt,
              "%）"
            ] })
          ] })
        ] }),
        !ht && (Ne.status === "blocked" || Ne.status === "error") && /* @__PURE__ */ t.jsxs(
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
              background: Ne.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: Ne.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ t.jsx("span", { children: Ne.message ?? (Ne.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: je,
                  children: Ne.status === "blocked" ? "启用音频" : "重试音频"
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
                disabled: !I,
                title: "撤销 (Cmd+Z)",
                onClick: B,
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !_,
                title: "重做 (Cmd+Shift+Z)",
                onClick: R,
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
                onClick: k,
                children: y ? n === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : n === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ht ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": ht,
                "aria-label": ht ? n === "zh-CN" ? "取消静音" : "Unmute" : n === "zh-CN" ? "静音预览" : "Mute",
                title: ht ? n === "zh-CN" ? "取消静音" : "Unmute preview" : n === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => qt((b) => !b),
                children: ht ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx(
              mc,
              {
                subscribePlayhead: f,
                getPlayhead: v,
                fallbackPlayhead: ke
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((b) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${K === b ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${b}`,
              onClick: () => T(b),
              children: b
            },
            b
          )) })
        ] })
      ]
    }
  );
}), gc = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Lc({ project: e, clip: n, queueAvailable: s, ready: a, quote: i, run: r, adopt: l, audition: d, openSettings: g, focusPrompt: p }) {
  const [m, h] = c.useState(!1), [f, v] = c.useState([]), [y, I] = c.useState(""), _ = c.useRef(null);
  c.useEffect(() => {
    p && _.current?.focus();
  }, [p]);
  const [P, M] = c.useState(5), [W, $] = c.useState("480p"), [N, C] = c.useState("16:9"), [j, H] = c.useState(!1), [U, k] = c.useState({}), [B, R] = c.useState(), [re, F] = c.useState(!1), [V, E] = c.useState(), K = e.modelPoolConfig ?? ur, T = c.useMemo(() => mr(K.customFalEndpoints).filter((X) => X.modality === "video" && K.enabledModelIds.includes(X.modelId)), [K]), Q = n?.id ?? "new-shot", Z = c.useMemo(() => {
    const X = f.filter((Be) => T.some((ln) => ln.modelId === Be)), Ce = (Be) => U[Be]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: Q,
      prompt: y.trim(),
      endpointIds: (X.length ? X : T.slice(0, 1).map((Be) => Be.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: P,
      resolution: W,
      aspectRatio: N,
      audio: j,
      startImageUrl: U.startImageUrl?.trim() || void 0,
      endImageUrl: U.endImageUrl?.trim() || void 0,
      videoUrl: U.videoUrl?.trim() || void 0,
      referenceImageUrls: Ce("referenceImageUrls"),
      referenceVideoUrls: Ce("referenceVideoUrls"),
      referenceAudioUrls: Ce("referenceAudioUrls")
    };
  }, [y, T, f, m, Q, e.id, P, W, N, j, U]);
  c.useEffect(() => {
    if (!s || !a || !i || !Z.prompt || !Z.endpointIds.length || !Z.durationSec || Z.durationSec < 2 || Z.durationSec > 45) return;
    let X = !0;
    const Ce = setTimeout(() => {
      i(Z).then((Be) => {
        X && R({ request: Z, quote: Be });
      }).catch(() => {
        X && R({ request: Z, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      X = !1, clearTimeout(Ce);
    };
  }, [s, a, i, Z, e.costLedger, e.budgetGuard]);
  const te = B?.request === Z ? B.quote : void 0, le = te?.ok ? te.reservedCostUsd : te?.estimatedCostUsd, se = e.tracks.filter((X) => X.kind === "take-candidates").flatMap((X) => X.clips.flatMap((Ce) => Ce.takes.filter((Be) => Be.mediaRef.metadata?.gatewayProviderId === "fal").map((Be) => ({ carrier: Ce, take: Be })))), Se = async () => {
    if (!(re || !te?.ok)) {
      F(!0), E(void 0);
      try {
        E(await r({ ...Z, confirmedMaxCostUsd: te.reservedCostUsd }));
      } catch {
        E({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        F(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: _, value: y, maxLength: 4e3, disabled: re, onChange: (X) => I(X.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: re, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: m, onChange: (X) => h(X.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: m,
            value: m ? [...Z.endpointIds] : Z.endpointIds[0] ?? "",
            onChange: (X) => v(Array.from(X.target.selectedOptions, (Ce) => Ce.value).slice(0, 3)),
            children: [
              !T.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              T.map((X) => /* @__PURE__ */ t.jsx("option", { value: X.modelId, children: X.displayName }, X.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: P, onChange: (X) => M(Number(X.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: W, onChange: (X) => $(Cs.parse(X.target.value)), children: Cs.options.map((X) => /* @__PURE__ */ t.jsx("option", { children: X }, X)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: N, onChange: (X) => C(ks.parse(X.target.value)), children: ks.options.map((X) => /* @__PURE__ */ t.jsx("option", { children: X }, X)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: j, onChange: (X) => H(X.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        gc.map(([X, Ce]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          Ce,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: U[X] ?? "",
              placeholder: X.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (Be) => k({ ...U, [X]: Be.target.value })
            }
          )
        ] }, X))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        le !== void 0 && `预占 $${le.toFixed(2)} · `,
        te?.ok ? "预算充足" : te?.messageZh ?? "填写生成参数后显示预算与费用。",
        te?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Se(), disabled: !te?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (re || V) && /* @__PURE__ */ t.jsx("p", { role: "status", children: re ? "正在生成并下载候选镜头…" : V?.messageZh }),
    V?.lanes?.filter((X) => !X.ok).map((X) => /* @__PURE__ */ t.jsxs("small", { children: [
      X.endpointId,
      "：",
      X.errorMessage ?? "生成失败"
    ] }, X.endpointId)),
    se.map(({ carrier: X, take: Ce }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: Ce.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => d(X.id, Ce.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => l(Ce.id), children: "采用到主轨 V1" })
    ] }, Ce.id))
  ] });
}
export {
  _c as A,
  Ec as B,
  Lc as F,
  So as G,
  Dc as M,
  Vo as N,
  Pc as P,
  Sc as S,
  Yo as V,
  Mc as a,
  _a as b,
  jo as c,
  Tc as d,
  Dr as e,
  Io as f,
  ka as g,
  Ic as h,
  js as i,
  Rc as j,
  fi as k,
  Ac as l,
  jc as m,
  $c as n,
  Fc as o,
  kc as p,
  Pr as q,
  Is as r,
  Go as s,
  ni as t,
  wc as u,
  ai as v
};
