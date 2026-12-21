/* Bundled offline from IcestoneTech/video-studio-core@3e120c8dec398520db87ce8de215179aaabf09cc (@ovs/workbench-ui) */
import { r as c, j as t } from "./react-vendor.js";
import { Y as ra, B as me, y as Oa, Z as Ea, o as Zi, u as Ui, createRationalTime as Ht, D as li, w as ga, _ as Mn, $ as Vi, a0 as qi, createTimeRange as fs, a1 as va, a2 as bs, a3 as gs, a4 as Ki, a5 as Xi, a6 as Gi, a7 as Yi, a8 as vs, a9 as Ji, BROADCAST_MENTION_ALIASES as Qi, aa as er, ab as tr, ac as nr, isBuiltinDirectorSkillId as xs, ad as ar, z as $t, ae as sr, af as ir, ag as rr, E as ys, getMathExplainerTemplate as Ns, e as or, d as cr, ah as lr, ai as dr, H as Cs, i as ks } from "./core-schema.js";
import { A as ur, s as mr, C as hr, a as pr, b as fr, c as br, M as gr } from "./workbench-modals.js";
import { c as vr, a as xr, e as di, N as yr, r as Ra, C as Nr, b as $a, W as Cr, p as kr, d as wr, f as ba, g as Sr, h as Mr, i as Ir, j as ws, k as jr, l as Tr, m as Er, n as Rr } from "./ovs-engines.js";
const $r = vr();
function xa(e) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...e, ...$r])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function Ss(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: di(e) };
  } catch (a) {
    return a instanceof yr ? {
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
function Ms() {
  return new Cr();
}
function fc(e) {
  return kr(e);
}
function ui(e, a, s) {
  const n = e ? a?.[e] : void 0;
  if (!n) return;
  const i = s?.fromSeed ? a?.[s.fromSeed] : n, r = s?.toSeed ? a?.[s.toSeed] : n;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: n, from: i, to: r };
}
function za(e, a, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const n = xr(a, s);
  if (typeof document > "u") return n;
  const i = document.createElement("canvas");
  i.width = a, i.height = s;
  const r = i.getContext("2d");
  if (!r) return n;
  const l = r.createImageData(a, s);
  l.data.set(n.data), r.putImageData(l, 0, 0);
  const d = a * 0.075, g = a - 2 * d, p = Math.min(a, s);
  r.save(), r.beginPath(), r.rect(d, 0, g, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${p * 0.036}px monospace`, r.fillText(`STORYBOARD · ${ra(e.timelineStart)} · ${me(e.sourceRange.duration).toFixed(2)}s`, d, s * 0.14, g), r.fillStyle = "#f1ede7", r.font = `600 ${p * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: h } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const f = m.length - 1, v = m[f] + h;
    if (r.measureText(v).width <= g) m[f] = v;
    else if (f === 0 && m[f] && r.measureText(h).width <= g) m.push(h.trimStart());
    else {
      let y = m[f].trimEnd();
      for (; y.includes(" ") && r.measureText(y + "…").width > g; )
        y = y.slice(0, y.lastIndexOf(" ")).trimEnd();
      const k = Array.from(new Intl.Segmenter().segment(y || v.trimEnd()), (P) => P.segment);
      for (; k.length && r.measureText(k.join("") + "…").width > g; ) k.pop();
      m[f] = k.join("") + "…";
      break;
    }
  }
  return m.forEach((h, f) => r.fillText(h, d, s * (0.25 + f * 0.092), g)), r.fillStyle = "#c3bbb1", r.font = `${p * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", d, s * (0.26 + m.length * 0.092), g), r.restore(), { width: a, height: s, data: r.getImageData(0, 0, a, s).data };
}
function Is(e) {
  const a = e.width ?? 320, s = e.height ?? 180, n = e.transitionBlend, i = ui(e.activeClip?.id, e.decodedFrames, n), r = i ? void 0 : za(e.activeClip, a, s);
  if (r) {
    const g = { graph: e.graph, sourceFrame: r, luts: xa(e.luts) };
    return e.renderer?.renderFrame(g) ?? Ra(g, e.capability);
  }
  if (!i)
    return {
      frame: $a(a, s, [10, 14, 24, 255]),
      plan: di(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? Nr,
      renderTimeMs: 0
    };
  const { source: l } = i, d = xa(e.luts);
  if (n) {
    const g = i.from && !n.fadeFromBlack ? i.from : $a(a, s, [10, 14, 24, 255]), p = i.to && !n.fadeToBlack ? i.to : $a(a, s, [10, 14, 24, 255]), m = e.graph.nodes.find((f) => f.kind === "output"), h = m ? e.graph.edges.find((f) => f.toNodeId === m.id) : void 0;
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
            label: `Transition (${n.presetId})`,
            position: { x: m.position.x - 120, y: m.position.y },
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
  return Oa(e.tracks).all.filter((a) => a.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(a.mediaRef.uri));
}
function bc(e, a) {
  const [s, n] = c.useState();
  c.useEffect(() => {
    if (!a) {
      n(void 0);
      return;
    }
    let d = !0;
    const g = Oa(e.tracks).all, p = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (m) => {
      if (m.mediaRef.kind === "missing") p.add(m.id);
      else try {
        await a(m.mediaRef.uri);
      } catch {
        p.add(m.id);
      }
    })).then(() => {
      d && n({ project: e, ids: p });
    }), () => {
      d = !1;
    };
  }, [e, a]);
  const { video: i, all: r } = Oa(e.tracks), l = a && s?.project === e ? r.filter((d) => s.ids.has(d.id)) : mi(e);
  return {
    pending: !!a && s?.project !== e,
    empty: !i.length,
    missing: l,
    draftLabel: l.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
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
function Xa(e, a = {}) {
  const s = a.videoCodec ?? "h264_videotoolbox", n = a.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: n,
    videoCodec: s,
    audioCodec: a.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: a.width ?? e.settings.width,
    height: a.height ?? e.settings.height,
    fps: a.fps ?? e.settings.fps,
    bitrateKbps: a.bitrateKbps ?? 18e3,
    pixelFormat: a.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: a.outputFileName ?? `${e.id}-rev${e.revision}.${n}`
  };
}
function _r(e, a, s) {
  const n = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (h) => h.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, l = i.reduce(
    (h, f) => h + f.clips.length,
    0
  ), d = e.tracks.reduce((h, f) => h + f.clips.length, 0);
  if (a === "otio") {
    const h = js(e, "otio", s);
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
  if (a === "fcpxml") {
    const h = js(e, "fcpxml", s);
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
    format: a,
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
function _a(e, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Ka;
  if (!n)
    return _r(e, a, s);
  const i = `${e.id}-rev${e.revision}`;
  if (a === "otio") {
    const h = n.serializeProjectToOtio(e, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), f = n.validateOtioDocument(h.json);
    return {
      format: a,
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
  if (a === "fcpxml") {
    const h = n.exportProjectToFcpxml(e, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), f = n.validateFcpxmlDocument(
      h.xml,
      e
    );
    return {
      format: a,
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
  const r = n.createDefaultLocalRenderSpec(
    e,
    s.localRender
  ), l = s.outputDir ?? ".work/renders";
  let d = s.overlayAssets;
  if (!d && s.captureOverlayAssets) {
    const h = s.captureOverlayAssets(e, r, { outputDir: l });
    h && typeof h == "object" && !("then" in h && typeof h.then == "function") && (d = h);
  }
  const g = d !== void 0 && Object.keys(d).length > 0, p = n.planFfmpegRender(e, r, {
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
    format: a,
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
async function vc(e, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return _a(e, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : Ka, i = n ? n.createDefaultLocalRenderSpec(e, s.localRender) : Xa(e, s.localRender), r = s.outputDir ?? ".work/renders", d = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return _a(e, a, {
      ...s,
      overlayAssets: d
    });
  }
  return _a(e, a, s);
}
function js(e, a, s = {}) {
  const n = s.id ?? `exp_${a}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return Ea.parse({
      id: n,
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
  if (a === "fcpxml")
    return Ea.parse({
      id: n,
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
    id: n,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: l,
    createdAt: i
  });
}
const Ln = 0.25, Bn = 8, Da = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Dr(e, a) {
  const s = ga(e), n = ga(a);
  return s.num === n.num && s.den === n.den;
}
function Ha(e, a) {
  return Dr(e.rate, a) ? { value: e.value, rate: a } : li(e, a, "nearest");
}
function xc(e) {
  if (!e.selectedClipId) return null;
  for (const a of e.tracks) {
    const s = a.clips.find((n) => n.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function un(e, a) {
  return Ha(e.sourceRange.duration, a).value;
}
function Fr(e, a = 15) {
  const s = e.settings.fps, n = Math.max(1, Math.round(s));
  let i = n * a;
  for (const r of e.tracks)
    for (const l of r.clips) {
      const d = l.timelineStart.value + un(l, s);
      d > i && (i = d);
    }
  return Math.max(n, i);
}
function Ts(e, a) {
  if (a === "in")
    return Da.find((n) => n > e + 1e-6) ?? Bn;
  for (let s = Da.length - 1; s >= 0; s--) {
    const n = Da[s];
    if (n < e - 1e-6)
      return n;
  }
  return Ln;
}
function Ar(e) {
  const a = e.settings.fps, s = [];
  for (const n of e.tracks)
    if (n.kind === "audio") {
      for (const i of n.markers)
        if (i.kind === "beat" && i.beat) {
          const r = Ha(i.time, a);
          r.value >= 0 && s.push({
            id: i.beat.id,
            frame: r.value,
            time: r,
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
        const r = Ha(i.sourceRange.duration, a);
        for (const l of i.beatMarkers) {
          if (l.time.value < 0 || Zi(l.time, r) > 0) continue;
          const d = Ui(i.timelineStart, l.time, a);
          d.value >= 0 && s.push({
            id: l.id,
            frame: d.value,
            time: d,
            isDownbeat: l.isDownbeat,
            strength: l.strength,
            barIndex: l.barIndex,
            beatIndex: l.beatIndex,
            trackId: n.id,
            clipId: i.id
          });
        }
      }
    }
  return s.sort((n, i) => n.frame !== i.frame ? n.frame - i.frame : n.isDownbeat !== i.isDownbeat ? n.isDownbeat ? -1 : 1 : n.strength !== i.strength ? i.strength - n.strength : n.id.localeCompare(i.id)), s;
}
function Pr(e, a, s) {
  const n = Math.max(0, Math.floor(e)), i = Math.max(1, n), r = Math.max(1, Math.round(a)), l = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, d = Math.max(1, Math.round(r * l)), g = [4, 5, 3, 2].find(
    (f) => d >= f && d % f === 0
  ), p = g ?? (d >= 4 ? 4 : Math.max(1, d)), m = [];
  let h = -1;
  for (let f = 0; f <= n; f += d) {
    f !== h && (m.push({
      frame: f,
      pct: Math.min(100, f / i * 100),
      label: ra(Ht(f, a)),
      isMajor: !0
    }), h = f);
    for (let v = 1; v < p; v += 1) {
      const y = g ? f + d / g * v : f + Math.round(d * v / p);
      y <= h || y >= f + d || y > n || (m.push({
        frame: y,
        pct: Math.min(100, y / i * 100),
        label: "",
        isMajor: !1
      }), h = y);
    }
  }
  return m;
}
function Lr(e, a = 48) {
  let s = 2166136261;
  for (let r = 0; r < e.length; r++)
    s ^= e.charCodeAt(r), s = Math.imul(s, 16777619);
  const n = [], i = Math.max(8, a);
  for (let r = 0; r < i; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const l = (s >>> 0) % 1e3 / 1e3, d = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), g = 0.2 + (0.45 * l + 0.3 * d);
    n.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return n;
}
const Br = 220, Es = 750, Rs = 864e5, $s = 9e4, _s = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], On = [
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
  let a = 2166136261;
  for (let s = 0; s < e.length; s++)
    a ^= e.charCodeAt(s), a = Math.imul(a, 16777619);
  return a >>> 0;
}
function Or(e) {
  const a = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, n = Number.isFinite(a), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (n && i)
    return Math.max(a, s);
  if (n) return a;
  if (i) return s;
}
function hi(e, a) {
  return e < a ? -1 : e > a ? 1 : 0;
}
function pi(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function zr(e, a) {
  if (pi(e)) return e;
  const s = `${e} ${a ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : _s[Ga(e) % _s.length];
}
function Ds(e) {
  return pi(e) ? Mn[e].colorHex : On[Ga(e) % On.length];
}
const Hr = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Wr = {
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
}, Zr = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Ur = /* @__PURE__ */ new Set([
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
function Vr(e, a) {
  const s = e?.trim().toLowerCase();
  if (!s || Ur.has(s))
    return null;
  const n = a ? Hr.exec(a) : null, i = n ? n[1] : null, r = Wr[s];
  if (r)
    return i ?? r;
  if (!Zr.has(s))
    return null;
  if (i) return i;
  const l = (a ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(l) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(l) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(l) ? "zone:pro_inspector" : /split|对比/.test(l) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(l) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(l) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(l) ? "track:V1" : null;
}
function Wa(e, a = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= a ? s : `${s.slice(0, a - 1)}…`;
}
function qr(e, a, s) {
  const n = {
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
  if (s && n[s]) return n[s];
  if (i && n[i]) return n[i];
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
function Kr(e) {
  if (e.length <= 1) return [...e];
  const a = [...e].sort((r, l) => hi(r.botId, l.botId)), s = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Map(), i = [];
  for (const r of a)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), n.set(r.botId, r.colorHex));
  for (const r of i) {
    const l = Ga(r.botId) % On.length;
    let d = r.colorHex;
    for (let g = 0; g < On.length; g++) {
      const p = On[(l + g) % On.length];
      if (!s.has(p)) {
        d = p;
        break;
      }
    }
    s.add(d), n.set(r.botId, d);
  }
  return e.map((r) => {
    const l = n.get(r.botId) ?? r.colorHex;
    return l === r.colorHex ? r : { ...r, colorHex: l };
  });
}
function Xr(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Gr(e) {
  if (e.length <= 1) return [...e];
  const a = /* @__PURE__ */ new Map();
  for (const s of e)
    a.set(s.displayNameZh, (a.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (a.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Xr(s.botId)}`
  });
}
function aa(e) {
  if (e.length <= 1) return [...e];
  const a = /* @__PURE__ */ new Map();
  e.forEach((n, i) => {
    const r = a.get(n.targetAnchor) ?? [];
    r.push(i), a.set(n.targetAnchor, r);
  });
  const s = e.map((n) => n);
  for (const n of a.values()) {
    if (n.length < 2) continue;
    n.sort(
      (r, l) => hi(e[r].botId, e[l].botId)
    );
    let i = !1;
    for (let r = 0; r < n.length; r++) {
      const l = e[n[r]].relativeOffset;
      if (!l) {
        i = !0;
        break;
      }
      for (let d = r + 1; d < n.length; d++) {
        const g = e[n[d]].relativeOffset;
        if (!g || Math.abs(l.x - g.x) < 0.16 && Math.abs(l.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && n.forEach((r, l) => {
      const d = Fa[l % Fa.length], g = Math.floor(l / Fa.length), p = Math.min(0.92, Math.max(0.08, d.x + g * 0.04)), m = Math.min(0.88, Math.max(0.12, d.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(p.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return Gr(Kr(s));
}
const Yr = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Za(e, a, s, n) {
  const i = Math.max(24, s - 320), r = Math.max(24, n - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, a)))
  };
}
function Jr(e, a, s, n, i) {
  const r = i?.x ?? 0.5, l = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Za(360 + a * 110 + r * 80, 555 + l * 24, s, n);
  const d = Yr[e] ?? { x: 480 + a * 90, y: 260 };
  return Za(d.x + (r - 0.5) * 90, d.y + (l - 0.5) * 40, s, n);
}
function Qr(e, a, s, n, i) {
  if (e && typeof e.querySelector == "function") {
    const r = a.targetAnchor.replace(/"/g, '\\"'), l = e.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (l) {
      const d = e.getBoundingClientRect(), g = l.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const p = a.relativeOffset?.x ?? 0.5, m = a.relativeOffset?.y ?? 0.5, h = g.left - d.left + g.width * p, f = g.top - d.top + g.height * m;
        return Za(h, f, n, i);
      }
    }
  }
  return Jr(
    a.targetAnchor,
    s,
    n,
    i,
    a.relativeOffset
  );
}
function fi(e, a) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return a - s <= n;
}
function eo(e, a, s) {
  const n = aa(
    e.filter((p) => fi(p, s))
  );
  if (n.length === 0) return [];
  const i = a?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, l = i && i.height > 0 ? i.height : 800, d = Math.max(24, l - 88), g = [];
  for (let p = 0; p < n.length; p++) {
    const m = n[p];
    let { x: h, y: f } = Qr(a, m, p, r, l);
    for (let v = 0; v < 6 && g.some(
      (P) => Math.abs(P.point.x - h) < 156 && Math.abs(P.point.y - f) < 42
    ); v++) {
      const k = h + 164;
      k <= Math.max(40, r - 200) ? h = k : (h = Math.max(12, h - 164), f = Math.min(d, Math.max(12, f + (v % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: m, point: { x: h, y: f } });
  }
  return g;
}
function yc(e, a) {
  const s = e ?? [], n = a ?? [];
  if (s.length === 0 && n.length === 0) return [];
  if (n.length === 0) return aa(s);
  if (s.length === 0) return aa(n);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of n) i.set(r.botId, r);
  return aa(Array.from(i.values()));
}
function to(e) {
  const a = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const n of e) {
    a[n.kind] += 1;
    const i = n.kind === "video" ? "V" : n.kind === "take-candidates" ? "T" : n.kind === "audio" ? "A" : "S";
    s.set(n.id, `${i}${a[n.kind]}`);
  }
  return s;
}
function Nc(e, a) {
  const s = [], n = {};
  let i = 0;
  const r = new Map(e.tracks.map((h) => [h.id, h])), l = /* @__PURE__ */ new Map();
  for (const h of e.tracks)
    for (const f of h.clips)
      l.set(f.id, f);
  const d = to(a.tracks);
  for (const h of a.tracks) {
    const f = r.get(h.id), v = d.get(h.id) ?? "V1", y = `track:${v}`;
    f || (n[h.id] = i++, h.clips.length === 0 && s.push({
      targetId: h.id,
      targetAnchor: y,
      role: h.kind === "audio" ? "audio-beat-bot" : h.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${v}`
    }));
    for (const k of h.clips) {
      const P = l.get(k.id);
      if (h.kind === "subtitle") {
        const D = new Map(
          (P?.subtitleCues ?? []).map((T) => [T.id, T])
        );
        for (const T of k.subtitleCues) {
          const N = D.get(T.id);
          (!P || !N || T.text !== N.text || JSON.stringify(T.range) !== JSON.stringify(N.range)) && (n[T.id] = i++, s.push({
            targetId: T.id,
            targetAnchor: `clip:${T.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!P) {
        n[k.id] = i++;
        const D = Wa(k.name, 10);
        h.kind === "audio" ? s.push({
          targetId: k.id,
          targetAnchor: `clip:${k.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${D}`
        }) : h.kind === "take-candidates" ? s.push({
          targetId: k.id,
          targetAnchor: `clip:${k.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${D}`
        }) : s.push({
          targetId: k.id,
          targetAnchor: `clip:${k.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${D}`
        });
        continue;
      }
      const z = JSON.stringify(k.transitionIn) !== JSON.stringify(P.transitionIn) || JSON.stringify(k.transitionOut) !== JSON.stringify(P.transitionOut), C = JSON.stringify(k.motion3D) !== JSON.stringify(P.motion3D) || JSON.stringify(k.metadata?.commercialMotion) !== JSON.stringify(P.metadata?.commercialMotion), Z = JSON.stringify(k.timelineStart) !== JSON.stringify(P.timelineStart) || JSON.stringify(k.sourceRange) !== JSON.stringify(P.sourceRange);
      (z || C || Z) && (n[k.id] = i++, s.push({
        targetId: k.id,
        targetAnchor: `clip:${k.id}`,
        role: z || C ? "edit-export-bot" : "director-bot",
        actionBubbleZh: z ? "添加转场动效" : C ? "应用动效参数" : `调整 ${Wa(k.name, 10)}`
      }));
    }
  }
  const g = /* @__PURE__ */ new Map();
  for (const h of e.nodeGraphs)
    for (const f of h.nodes)
      (f.kind === "color_grade" || f.kind === "lut_3d") && g.set(`${h.id}:${f.id}`, f.params);
  let p = !1, m = "更新调色";
  for (const h of a.nodeGraphs)
    for (const f of h.nodes) {
      if (f.kind !== "color_grade" && f.kind !== "lut_3d") continue;
      const v = g.get(`${h.id}:${f.id}`);
      if (JSON.stringify(v) !== JSON.stringify(f.params) && (p = !0, f.kind === "color_grade")) {
        const y = Number(f.params.temperature ?? 0), k = Number(v?.temperature ?? 0);
        y > k ? m = "应用暖色调" : y < k ? m = "应用冷色调" : m = "调整调色参数";
      }
    }
  return p && (n["zone:pro_inspector"] = i++, s.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    actionBubbleZh: m
  })), a.audioMixSpec && JSON.stringify(e.audioMixSpec) !== JSON.stringify(a.audioMixSpec) && s.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    actionBubbleZh: "优化音频混音"
  }), s.length === 0 ? null : { steps: s, enteringTargets: n };
}
function Fs(e, a, s, n) {
  const i = n?.find((l) => l.botId === e)?.displayName, r = (s || i || "").trim();
  return r && r !== e ? r : Mn[a].displayNameZh;
}
class Cc {
  constructor(a, s) {
    this.onChange = a, this.reducedMotionOverride = s;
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
  syncLiveState(a, s = !0) {
    this.disposed || (this.teamLiveStatus = a.teamLiveStatus, this.roomMessages = a.roomMessages, a.discoveredBots && (this.discoveredBots = a.discoveredBots), this.recompute(Date.now(), s));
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
      phase: a.steps.length === 1 ? "dwelling" : "stepping",
      startedAtMs: i
    }, this.scheduleNextChoreoTick(), this.recompute(i, n);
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
    const s = Date.now();
    this.activeChoreo && this.scheduleNextChoreoTick(), this.recompute(s, !0);
  }
  reset(a = !1) {
    if (this.disposed) return;
    this.clearChoreoTimer(), this.activeChoreo = null, this.teamLiveStatus = [], this.roomMessages = [];
    const s = this.cachedPresence.length > 0 || Object.keys(this.cachedEnteringTargets).length > 0;
    this.cachedPresence = [], this.cachedEnteringTargets = {}, a && s && this.onChange();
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
    const s = a.phase === "stepping" ? Br : Es;
    this.choreoTimer = setTimeout(() => {
      if (this.choreoTimer = null, this.disposed || this.paused || !this.activeChoreo) return;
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
  buildWorkingCursors(a) {
    const s = /* @__PURE__ */ new Map();
    for (const l of this.roomMessages)
      l.senderType === "bot" && s.set(l.senderId, l);
    const n = /* @__PURE__ */ new Map();
    for (const l of this.teamLiveStatus)
      n.set(l.botId, l);
    const i = new Map(
      this.discoveredBots.map((l) => [l.botId, l])
    ), r = [];
    for (const [l, d] of s.entries()) {
      const g = n.get(l);
      if (g && g.state !== "working") continue;
      const p = d.turnTrace?.state;
      if (p !== "working" && p !== "thinking") continue;
      const m = d.turnTrace?.activitySteps ?? [], h = d.turnTrace?.toolCalls ?? [], f = [...m].reverse().find((E) => E.kind === "tool" && E.state === "running"), v = [...h].reverse().find((E) => E.status === "running");
      if (!f && !v) continue;
      const y = f?.toolName ?? v?.toolName, k = f?.label ?? f?.detail ?? v?.outputSummary ?? v?.argsPreview, P = Vr(y, k);
      if (!P) continue;
      const z = Or(d);
      if (z === void 0) continue;
      const C = Math.min(z, a);
      if (!g && a - C > $s) continue;
      const Z = i.get(l), D = Z ? `${Z.role ?? ""} ${Z.displayName}` : void 0, T = zr(l, D), N = g?.state === "working";
      r.push({
        botId: l,
        role: T,
        displayNameZh: Fs(
          l,
          T,
          d.senderName,
          this.discoveredBots
        ),
        colorHex: Ds(l),
        status: "working",
        targetAnchor: P,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: qr(k, T, y),
        updatedAtIso: N ? new Date(a).toISOString() : new Date(C).toISOString(),
        ttlMs: N ? Rs : $s
      });
    }
    return r;
  }
  buildChoreographyCursors(a) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const n = s.steps[s.stepIndex], i = new Date(a).toISOString(), r = s.phase === "dwelling", l = s.actor?.botId, d = s.actor?.bots ?? this.discoveredBots, g = s.steps[0].role, p = /* @__PURE__ */ new Map();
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
        relativeOffset: f.role === n.role && f.targetAnchor === n.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: f.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: r ? Es : Rs
      });
    }
    return m;
  }
  recompute(a, s) {
    const n = this.buildWorkingCursors(a), i = this.buildChoreographyCursors(a), r = /* @__PURE__ */ new Map();
    for (const p of n) r.set(p.botId, p);
    for (const p of i) r.set(p.botId, p);
    const l = aa(Array.from(r.values())), d = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(l) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(d);
    this.cachedPresence = l, this.cachedEnteringTargets = d, s && g && this.onChange();
  }
}
const bi = "ovs.workbench.layout.v1", gi = 356, kn = 304, no = 580, vi = 312, wn = 240, ao = 540, xi = 260, Aa = 168, so = 52, sa = 8, yi = 42, io = 360, ro = 260, oo = 300, Ni = {
  compact: 38,
  standard: 52,
  wide: 74
};
function It(e, a, s) {
  const n = Math.max(a, s), i = Math.round(e);
  return Math.max(a, Math.min(n, i));
}
function Ci(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function co(e, a, s) {
  const n = (a ? sa : 0) + (s ? sa : 0), l = (a ? kn : 0) + (s ? wn : yi) + n, d = Math.min(
    io,
    Math.max(ro, e - l)
  );
  return e < 480 ? Math.min(d, Math.max(180, Math.floor(e * 0.45))) : d;
}
function Pa(e, a, s, n) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(a) && a > 0 ? a : 900, l = n?.leftHubActive ?? !0, d = n?.rightDrawerOpen ?? !0, g = (l ? sa : 0) + (d ? sa : 0), p = co(
    i,
    l,
    d
  ), m = Math.max(
    180,
    Math.min(no, Math.floor(i * 0.45))
  ), h = Math.max(
    180,
    Math.min(ao, Math.floor(i * 0.4))
  );
  let f, v, y, k, P, z;
  if (l && d) {
    const W = Math.max(
      0,
      Math.floor(i - g - p)
    ), K = Math.min(kn, m), S = Math.min(wn, h);
    f = It(s.leftHubWidth, K, m), v = It(
      s.rightDrawerWidth,
      S,
      h
    );
    let B = f + v - W;
    if (B > 0) {
      const O = Math.max(0, v - S), q = Math.min(B, O);
      v -= q, B -= q;
    }
    if (B > 0) {
      const O = Math.max(0, f - K), q = Math.min(B, O);
      f -= q, B -= q;
    }
    if (B > 0) {
      const O = Math.min(B, Math.max(0, v - 160));
      v -= O, B -= O;
    }
    if (B > 0) {
      const O = Math.min(B, Math.max(0, f - 180));
      f -= O, B -= O;
    }
    if (B > 0) {
      const O = Math.min(B, v);
      v -= O, B -= O, f = Math.max(0, f - B);
    }
    const R = Math.max(
      0,
      Math.floor(i - v - g - p)
    ), oe = Math.max(
      0,
      Math.floor(i - f - g - p)
    );
    k = Math.max(f, Math.min(m, R)), y = Math.min(kn, k), z = Math.max(v, Math.min(h, oe)), P = Math.min(wn, z);
  } else if (l) {
    const W = Math.max(
      0,
      Math.floor(
        i - yi - g - p
      )
    );
    k = Math.max(
      Math.min(kn, W),
      Math.min(m, W)
    ), y = Math.min(kn, k), f = It(s.leftHubWidth, y, k), z = h, P = Math.min(wn, z), v = It(s.rightDrawerWidth, P, z);
  } else if (d) {
    const W = Math.max(
      0,
      Math.floor(i - g - p)
    );
    z = Math.max(
      Math.min(wn, W),
      Math.min(h, W)
    ), P = Math.min(wn, z), v = It(s.rightDrawerWidth, P, z), k = m, y = Math.min(kn, k), f = It(s.leftHubWidth, y, k);
  } else
    k = m, y = Math.min(kn, k), f = It(s.leftHubWidth, y, k), z = h, P = Math.min(wn, z), v = It(s.rightDrawerWidth, P, z);
  const C = so + sa, Z = Math.max(
    0,
    Math.floor(r - C - Aa)
  ), D = Math.min(
    oo,
    Z
  ), T = Math.max(
    Aa,
    Math.floor(r - C - D)
  ), N = Math.min(Aa, T), E = It(
    s.timelineHeight,
    N,
    T
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: v,
    timelineHeight: E,
    bounds: {
      leftMin: y,
      leftMax: k,
      rightMin: P,
      rightMax: z,
      timelineMin: N,
      timelineMax: T
    }
  };
}
function lo() {
  const e = {
    leftHubWidth: gi,
    rightDrawerWidth: vi,
    timelineHeight: xi,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const a = window.localStorage.getItem(bi);
    if (!a) return e;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return e;
    const n = s, i = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : e.leftHubWidth, r = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : e.rightDrawerWidth, l = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : e.timelineHeight, d = Ci(n.trackDensity) ? n.trackDensity : e.trackDensity;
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
function uo(e) {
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
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: a };
}
function kc(e, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [i, r] = c.useState(
    () => lo()
  ), [l, d] = c.useState(() => As()), [g, p] = c.useState("none"), [m, h] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const q = () => {
      const w = e.current?.getBoundingClientRect(), ae = As(), X = w && Number.isFinite(w.width) && w.width > 0 ? Math.round(w.width) : ae.width, te = w && Number.isFinite(w.height) && w.height > 0 ? Math.round(w.height) : ae.height;
      d(
        (le) => le.width === X && le.height === te ? le : { width: X, height: te }
      );
    };
    q(), window.addEventListener("resize", q);
    let $ = null;
    return typeof ResizeObserver < "u" && e.current && ($ = new ResizeObserver((Y) => {
      const w = Y[0];
      if (!w) return;
      const { width: ae, height: X } = w.contentRect;
      if (ae > 0 && X > 0) {
        const te = Math.round(ae), le = Math.round(X);
        d(
          (se) => se.width === te && se.height === le ? se : { width: te, height: le }
        );
      }
    }), $.observe(e.current)), () => {
      window.removeEventListener("resize", q), $?.disconnect();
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
      { leftHubActive: s, rightDrawerOpen: n }
    ),
    [
      l.width,
      l.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      s,
      n
    ]
  ), { bounds: v, leftHubWidth: y, rightDrawerWidth: k, timelineHeight: P } = f, z = i.trackDensity, C = Ni[z], Z = c.useCallback(
    (q) => {
      r(($) => {
        const Y = q($);
        return uo(Y), Y;
      });
    },
    []
  ), D = c.useCallback(
    (q) => {
      Number.isFinite(q) && Z(($) => {
        const Y = Pa(
          l.width,
          l.height,
          {
            leftHubWidth: $.leftHubWidth,
            rightDrawerWidth: $.rightDrawerWidth,
            timelineHeight: $.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), w = It(
          q,
          Y.bounds.leftMin,
          Y.bounds.leftMax
        ), ae = s && n && $.rightDrawerWidth > Y.rightDrawerWidth ? Y.rightDrawerWidth : $.rightDrawerWidth;
        return $.leftHubWidth === w && $.rightDrawerWidth === ae ? $ : { ...$, leftHubWidth: w, rightDrawerWidth: ae };
      });
    },
    [l.width, l.height, s, n, Z]
  ), T = c.useCallback(() => {
    D(gi);
  }, [D]), N = c.useCallback(
    (q) => {
      Number.isFinite(q) && Z(($) => {
        const Y = Pa(
          l.width,
          l.height,
          {
            leftHubWidth: $.leftHubWidth,
            rightDrawerWidth: $.rightDrawerWidth,
            timelineHeight: $.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), w = It(
          q,
          Y.bounds.rightMin,
          Y.bounds.rightMax
        ), ae = s && n && $.leftHubWidth > Y.leftHubWidth ? Y.leftHubWidth : $.leftHubWidth;
        return $.rightDrawerWidth === w && $.leftHubWidth === ae ? $ : { ...$, leftHubWidth: ae, rightDrawerWidth: w };
      });
    },
    [l.width, l.height, s, n, Z]
  ), E = c.useCallback(() => {
    N(vi);
  }, [N]), W = c.useCallback(
    (q) => {
      if (!Number.isFinite(q)) return;
      const $ = It(
        q,
        v.timelineMin,
        v.timelineMax
      );
      Z(
        (Y) => Y.timelineHeight === $ ? Y : { ...Y, timelineHeight: $ }
      );
    },
    [v.timelineMin, v.timelineMax, Z]
  ), K = c.useCallback(() => {
    const q = It(
      xi,
      v.timelineMin,
      v.timelineMax
    );
    Z(($) => ({ ...$, timelineHeight: q }));
  }, [v.timelineMin, v.timelineMax, Z]), S = c.useCallback(
    (q) => {
      Ci(q) && Z(
        ($) => $.trackDensity === q ? $ : { ...$, trackDensity: q }
      );
    },
    [Z]
  ), B = c.useCallback(() => {
    p((q) => q === "preview" ? "none" : "preview");
  }, []), R = c.useCallback(() => {
    p((q) => q === "timeline" ? "none" : "timeline");
  }, []), oe = c.useCallback(() => {
    p("none");
  }, []), O = c.useMemo(
    () => ({
      "--aio-left-hub-width": `${y}px`,
      "--aio-right-drawer-width": `${k}px`,
      "--aio-timeline-height": `${P}px`,
      "--aio-track-row-height": `${C}px`
    }),
    [y, k, P, C]
  );
  return {
    leftHubWidth: y,
    rightDrawerWidth: k,
    timelineHeight: P,
    trackDensity: z,
    trackRowHeight: C,
    bounds: v,
    expandedZone: g,
    isResizing: m,
    layoutStyle: O,
    setLeftHubWidth: D,
    resetLeftHubWidth: T,
    setRightDrawerWidth: N,
    resetRightDrawerWidth: E,
    setTimelineHeight: W,
    resetTimelineHeight: K,
    setTrackDensity: S,
    toggleExpandPreview: B,
    toggleExpandTimeline: R,
    restoreExpandedZone: oe,
    setIsResizing: h
  };
}
const Ps = 8, Ls = 10, ya = "data-ovs-preview-media-host";
function mo() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${ya}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(ya, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function Sn(e, a, s, n) {
  e.setAttribute(a === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), n ? e.setAttribute("data-ovs-preview-role", n) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = mo();
  i && e.parentElement !== i && i.appendChild(e);
}
function ho(e) {
  const a = e.parentElement;
  a && (e.remove(), a.getAttribute(ya) === "true" && a.childElementCount === 0 && a.remove());
}
function Ua(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function Pn(e) {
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
function Bs(e, a) {
  const s = Number.isFinite(a) ? Math.max(0, a) : 0;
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
  countKind(a) {
    let s = 0;
    for (const n of this.entries)
      n.kind === a && (s += 1);
    return s;
  }
  evictOne(a, s) {
    const i = this.entries.filter((r) => r.kind === a && r.ownerId === null && r.pinnedBy.size === 0).sort((r, l) => r.lastUsedSeq - l.lastUsedSeq)[0] ?? (s ? this.entries.filter((r) => r.kind === a && r.ownerId === null).sort((r, l) => r.lastUsedSeq - l.lastUsedSeq)[0] : void 0);
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), Pn(i.element), !0) : !1;
  }
  acquire(a, s, n, i) {
    const r = this.entries.find((h) => h.ownerId === a);
    if (r && r.kind === n && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((h) => h.id !== r.id), Pn(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, Sn(r.element, n, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(a);
    const l = this.entries.filter((h) => h.ownerId === null && h.kind === n && h.url === s).sort((h, f) => f.lastUsedSeq - h.lastUsedSeq);
    for (const h of l)
      h.element.error !== null && (this.entries = this.entries.filter((f) => f.id !== h.id), Pn(h.element));
    const d = this.entries.filter((h) => h.ownerId === null && h.kind === n && h.url === s).sort((h, f) => f.lastUsedSeq - h.lastUsedSeq)[0];
    if (d)
      return this.poolHits += 1, d.ownerId = a, d.lastUsedSeq = ++this.seqCounter, Ua(d.element), d.element.playbackRate = 1, Sn(d.element, n, i?.clipId, i?.role), { entry: d, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const g = n === "video" ? Ps : Ls;
    for (; this.countKind(n) >= g && this.evictOne(n, !0); )
      ;
    const p = document.createElement(n);
    p.crossOrigin = "anonymous", p.preload = "auto", p.playbackRate = 1, n === "video" && (p.playsInline = !0), Sn(p, n, i?.clipId, i?.role);
    const m = {
      id: this.nextEntryId++,
      kind: n,
      url: s,
      element: p,
      ownerId: a,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(m), p.src = s, { entry: m, hit: !1, reusedSameOwner: !1 };
  }
  release(a) {
    const s = this.entries.find((n) => n.ownerId === a);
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
  prewarmLookahead(a, s, n, i) {
    const r = this.entries.find((m) => m.kind === n && m.url === s);
    if (r)
      if (r.ownerId === null && r.element.error !== null)
        this.entries = this.entries.filter((m) => m.id !== r.id), Pn(r.element);
      else {
        if (r.pinnedBy.add(a), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const m = Bs(r.element, i);
          Math.abs(r.element.currentTime - m) > 0.05 && (r.element.currentTime = m);
        }
        return;
      }
    const l = n === "video" ? Ps : Ls;
    if (this.countKind(n) >= l && !this.evictOne(n, !1))
      return;
    const d = document.createElement(n);
    d.crossOrigin = "anonymous", d.preload = "auto", d.muted = !0, d.playbackRate = 1, n === "video" && (d.playsInline = !0), Sn(d, n, void 0, "lookahead");
    const g = {
      id: this.nextEntryId++,
      kind: n,
      url: s,
      element: d,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([a]),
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
  syncLookaheadPins(a) {
    const s = new Set(a.map((n) => n.pinId));
    for (const n of this.entries) {
      for (const i of n.pinnedBy)
        s.has(i) || n.pinnedBy.delete(i);
      n.ownerId === null && Sn(
        n.element,
        n.kind,
        void 0,
        n.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
    for (const n of a)
      this.prewarmLookahead(n.pinId, n.url, n.kind, n.seekTimeSec);
  }
  pruneUnusedUrls(a) {
    const s = [];
    for (const n of this.entries)
      n.ownerId === null && !a.has(n.url) ? Pn(n.element) : s.push(n);
    this.entries = s;
  }
  getStats() {
    let a = 0, s = 0;
    for (const n of this.entries)
      n.kind === "video" ? a += 1 : s += 1;
    return {
      hits: this.poolHits,
      misses: this.poolMisses,
      videoPoolSize: a,
      audioPoolSize: s
    };
  }
  disposeAll() {
    for (const a of this.entries)
      Pn(a.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${ya}="true"]`).forEach((a) => a.remove());
  }
}
const ke = new po();
function Ya(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const ia = /^ovs-media:\/\/local\/[a-f0-9]+$/;
function Ja(e, a) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return a?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function Os(e) {
  const a = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return a === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function ki(e, a, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && a?.({ status: "playing" });
      },
      (n) => {
        s && a?.(Os(n));
      }
    );
  } catch (n) {
    s && a?.(Os(n));
  }
}
function Qa(e, a) {
  return e ? me(e.sourceRange.startTime) + Math.min(Math.max(0, me(e.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0;
}
function zs(e, a, s, n, i, r, l, d, g, p = !1, m) {
  const h = `decoded_${c.useId()}`, f = Ya(e) ? e.mediaRef.uri : void 0, v = e?.mediaRef.kind === "image", y = f ? l?.[f] : void 0, [k, P] = c.useState(), z = y ?? (k?.uri === f && k?.projectFilePath === g ? k?.url : void 0), [C, Z] = c.useState(), D = c.useRef(null), T = Qa(e, a), N = m?.volume ?? 1, E = m?.onAudioStatus, W = m?.retrySignal ?? 0, K = m?.zeroCopy === !0, S = c.useRef({
    sourceTime: T,
    playing: s,
    muted: n,
    volume: N,
    onAudioStatus: E,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  });
  return S.current = {
    sourceTime: T,
    playing: s,
    muted: n,
    volume: N,
    onAudioStatus: E,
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
    let B = !0;
    return d(f).then((R) => {
      if (B) {
        if (!R || !ia.test(R)) {
          P(void 0), S.current.onReadyChange?.(!1), S.current.onError?.();
          return;
        }
        P({ uri: f, url: R, projectFilePath: g });
      }
    }).catch(() => {
      B && (P(void 0), S.current.onReadyChange?.(!1), S.current.onError?.());
    }), () => {
      B = !1;
    };
  }, [f, y, d, g]), c.useEffect(() => {
    if (!z || !ia.test(z)) {
      S.current.liveHandleRef && (S.current.liveHandleRef.current = null), S.current.onReadyChange?.(!1), S.current.onAudioStatus?.({ status: "idle" }), y !== void 0 && S.current.onError?.();
      return;
    }
    if (v) {
      S.current.onAudioStatus?.({ status: "idle" });
      const X = new Image();
      if (X.crossOrigin = "anonymous", K) {
        const se = () => {
          X.naturalWidth > 0 && X.naturalHeight > 0 && (S.current.liveHandleRef && (S.current.liveHandleRef.current = {
            clipId: S.current.clipId,
            url: z,
            kind: "image",
            element: X,
            ready: !0
          }), S.current.onReadyChange?.(!0));
        };
        return S.current.liveHandleRef && (S.current.liveHandleRef.current = {
          clipId: S.current.clipId,
          url: z,
          kind: "image",
          element: X,
          ready: !1
        }), X.onload = se, X.onerror = () => {
          S.current.onReadyChange?.(!1), S.current.onError?.();
        }, X.src = z, X.complete && X.naturalWidth > 0 && se(), () => {
          X.onload = null, X.onerror = null, X.removeAttribute("src"), S.current.liveHandleRef?.current?.element === X && (S.current.liveHandleRef.current = null);
        };
      }
      const te = document.createElement("canvas");
      te.width = i, te.height = r;
      const le = te.getContext("2d", { willReadFrequently: !0 });
      return le ? (X.onload = () => {
        const se = X.naturalWidth, je = X.naturalHeight;
        if (!se || !je) return;
        const U = Math.min(i / se, r / je);
        p ? le.clearRect(0, 0, i, r) : (le.fillStyle = "#000", le.fillRect(0, 0, i, r)), le.drawImage(X, (i - se * U) / 2, (r - je * U) / 2, se * U, je * U), S.current.onGetImageDataCall?.(), Z({ url: z, frame: le.getImageData(0, 0, i, r) });
      }, X.onerror = () => S.current.onError?.(), X.src = z, () => {
        X.onload = null, X.onerror = null, X.removeAttribute("src");
      }) : void 0;
    }
    const { entry: B } = ke.acquire(h, z, "video", {
      clipId: S.current.clipId,
      role: p ? "overlay" : "primary"
    }), R = B.element;
    if (D.current = R, K) {
      let X = !1;
      const te = (se = !1) => {
        const je = R.readyState >= 2 && !R.seeking;
        S.current.liveHandleRef && (S.current.liveHandleRef.current = {
          clipId: S.current.clipId,
          url: z,
          kind: "video",
          element: R,
          ready: je
        }), je && !X && (X = !0, S.current.onReadyChange?.(!0)), se && je && S.current.onFrameAvailable?.();
      }, le = () => {
        te(!0), S.current.playing && R.paused && Ct(R, S.current);
      };
      return R.onloadedmetadata = () => {
        Ct(R, S.current, !0), te(!1);
      }, R.onloadeddata = le, R.oncanplay = le, R.onseeked = () => te(!0), R.onerror = () => {
        X = !1, S.current.onReadyChange?.(!1), S.current.onError?.(), S.current.muted || S.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
      }, Ct(R, S.current, !0), te(!1), X || S.current.onReadyChange?.(!1), () => {
        D.current = null, S.current.liveHandleRef?.current?.element === R && (S.current.liveHandleRef.current = null), ke.release(h), S.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const oe = document.createElement("canvas");
    oe.width = i, oe.height = r;
    const O = oe.getContext("2d", { willReadFrequently: !0 });
    if (!O) {
      ke.release(h);
      return;
    }
    const q = (X, te, le) => {
      if (!te || !le) return;
      const se = Math.min(i / te, r / le);
      p ? O.clearRect(0, 0, i, r) : (O.fillStyle = "#000", O.fillRect(0, 0, i, r)), O.drawImage(X, (i - te * se) / 2, (r - le * se) / 2, te * se, le * se), S.current.onGetImageDataCall?.(), Z({ url: z, frame: O.getImageData(0, 0, i, r) });
    };
    let $;
    const Y = () => {
      !R.seeking && R.readyState >= 2 && (q(R, R.videoWidth, R.videoHeight), S.current.onFrameAvailable?.());
    }, w = () => {
      D.current === R && (Y(), $ = R.requestVideoFrameCallback(w));
    }, ae = () => {
      S.current.playing && R.paused && Ct(R, S.current);
    };
    return R.onloadedmetadata = () => Ct(R, S.current, !0), R.onloadeddata = () => {
      Y(), ae();
    }, R.oncanplay = () => {
      Y(), ae();
    }, R.onseeked = Y, R.onerror = () => {
      S.current.onError?.(), S.current.muted || S.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
    }, R.requestVideoFrameCallback ? $ = R.requestVideoFrameCallback(w) : R.ontimeupdate = Y, Ct(R, S.current, !0), R.readyState >= 2 && Y(), () => {
      D.current = null, $ !== void 0 && R.cancelVideoFrameCallback($), ke.release(h), S.current.onAudioStatus?.({ status: "idle" });
    };
  }, [h, z, v, i, r, p, K]), c.useEffect(() => {
    D.current && (e?.id && Sn(D.current, "video", e.id, p ? "overlay" : "primary"), K && S.current.liveHandleRef?.current?.element === D.current && (S.current.liveHandleRef.current = {
      ...S.current.liveHandleRef.current,
      clipId: e?.id,
      ready: D.current.readyState >= 2
    }), Ct(D.current, S.current));
  }, [z, e?.id, T, s, n, N, W, p, K]), K ? void 0 : C?.url === z ? C?.frame : void 0;
}
function fo(e, a, s, n, i, r = !0, l, d) {
  const g = c.useId(), [p, m] = c.useState({}), h = c.useRef([]), f = c.useRef(/* @__PURE__ */ new Map()), v = c.useRef({ playing: a, onAnyReady: l, onFrameAvailable: d });
  v.current = { playing: a, onAnyReady: l, onFrameAvailable: d }, c.useEffect(() => (ke.retainConsumer(), () => {
    ke.releaseConsumer();
  }), []);
  const y = r ? e.map((C) => {
    const Z = Ya(C.clip) ? C.clip.mediaRef.uri : Ja(C.clip, s), D = `${i ?? ""}::${Z ?? ""}`, T = Z ? s?.[Z] ?? p[D] : void 0, N = Qa(C.clip, C.sourceOffset);
    return { clip: C.clip, uri: Z, cacheKey: D, url: T, sourceTime: N };
  }) : [], k = y.filter((C) => C.uri && !C.url).map((C) => C.cacheKey).join("|");
  c.useEffect(() => {
    if (!n || !k) return;
    let C = !0;
    for (const Z of y) {
      if (!Z.uri || Z.url) continue;
      const { uri: D, cacheKey: T } = Z;
      n(D).then((N) => {
        !C || !N || m((E) => E[T] === N ? E : { ...E, [T]: N });
      }).catch(() => {
      });
    }
    return () => {
      C = !1;
    };
  }, [n, k]);
  const P = y.map((C) => `${C.clip.id}:${C.url ?? ""}:${C.clip.mediaRef.kind}`).join("|"), z = () => {
    const C = [];
    for (const Z of y) {
      const D = f.current.get(Z.clip.id);
      D && C.push({
        clipId: Z.clip.id,
        url: D.url,
        kind: D.kind,
        element: D.element,
        ready: D.ready
      });
    }
    h.current = C;
  };
  return c.useEffect(() => {
    const C = f.current, Z = /* @__PURE__ */ new Set();
    for (const D of y) {
      if (!D.url || !ia.test(D.url)) continue;
      Z.add(D.clip.id);
      const T = C.get(D.clip.id);
      if (T && T.url === D.url) {
        T.sync(D.sourceTime, v.current.playing);
        continue;
      }
      T && (T.cleanup(), C.delete(D.clip.id));
      const { url: N, clip: E } = D, W = E.mediaRef.kind === "image", K = `overlay_zc_${g}_${E.id}`;
      if (W) {
        const S = new Image();
        S.crossOrigin = "anonymous";
        const B = {
          ownerId: K,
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
          S.naturalWidth > 0 && S.naturalHeight > 0 && (B.ready = !0, z(), v.current.onAnyReady?.());
        }, C.set(E.id, B), S.src = N, S.complete && S.naturalWidth > 0 && (B.ready = !0, v.current.onAnyReady?.());
      } else {
        const { entry: S } = ke.acquire(K, N, "video", {
          clipId: E.id,
          role: "overlay"
        }), B = S.element;
        let R = { sourceTime: D.sourceTime, playing: v.current.playing, muted: !0 };
        const oe = {
          ownerId: K,
          url: N,
          kind: "video",
          element: B,
          ready: B.readyState >= 2,
          sync: ($, Y) => {
            R = { sourceTime: $, playing: Y, muted: !0 }, Ct(B, R);
          },
          cleanup: () => {
            ke.release(K);
          }
        }, O = ($ = !1) => {
          const Y = B.readyState >= 2 && !B.seeking, w = oe.ready;
          oe.ready = Y, Y && (z(), w || v.current.onAnyReady?.(), $ && v.current.onFrameAvailable?.()), R.playing && B.paused && Ct(B, R);
        }, q = () => O(!0);
        B.onloadedmetadata = () => {
          Ct(B, R, !0), O(!1);
        }, B.onloadeddata = q, B.oncanplay = q, B.onseeked = q, C.set(E.id, oe), Ct(B, R, !0);
      }
    }
    for (const [D, T] of C.entries())
      Z.has(D) || (T.cleanup(), C.delete(D));
    z();
  }, [P, r]), c.useEffect(() => {
    for (const C of y)
      f.current.get(C.clip.id)?.sync(C.sourceTime, a);
    z();
  }, [a, e, P]), c.useEffect(() => () => {
    for (const C of f.current.values())
      C.cleanup();
    f.current.clear(), h.current = [];
  }, []), h;
}
function bo(e, a, s, n, i, r, l, d) {
  const g = c.useId(), [p, m] = c.useState({}), [h, f] = c.useState({}), v = c.useRef(/* @__PURE__ */ new Map()), y = c.useRef({ playing: a, width: s, height: n, onGetImageDataCall: d });
  y.current = { playing: a, width: s, height: n, onGetImageDataCall: d }, c.useEffect(() => (ke.retainConsumer(), () => {
    ke.releaseConsumer();
  }), []);
  const k = e.map((C) => {
    const Z = Ya(C.clip) ? C.clip.mediaRef.uri : Ja(C.clip, i), D = `${l ?? ""}::${Z ?? ""}`, T = Z ? i?.[Z] ?? p[D] : void 0, N = Qa(C.clip, C.sourceOffset);
    return { clip: C.clip, uri: Z, cacheKey: D, url: T, sourceTime: N };
  }), P = k.filter((C) => C.uri && !C.url).map((C) => C.cacheKey).join("|");
  c.useEffect(() => {
    if (!r || !P) return;
    let C = !0;
    for (const Z of k) {
      if (!Z.uri || Z.url) continue;
      const { uri: D, cacheKey: T } = Z;
      r(D).then((N) => {
        !C || !N || m((E) => E[T] === N ? E : { ...E, [T]: N });
      }).catch(() => {
      });
    }
    return () => {
      C = !1;
    };
  }, [r, P]);
  const z = k.map((C) => `${C.clip.id}:${C.url ?? ""}:${C.clip.mediaRef.kind}`).join("|");
  return c.useEffect(() => {
    const C = v.current, Z = /* @__PURE__ */ new Set();
    for (const D of k) {
      if (!D.url || !ia.test(D.url)) continue;
      Z.add(D.clip.id);
      const T = C.get(D.clip.id);
      if (T && T.url === D.url) {
        T.sync(D.sourceTime, y.current.playing);
        continue;
      }
      T && (T.cleanup(), C.delete(D.clip.id));
      const { url: N, clip: E } = D, W = E.mediaRef.kind === "image", K = document.createElement("canvas");
      K.width = s, K.height = n;
      const S = K.getContext("2d", { willReadFrequently: !0 });
      if (!S) continue;
      const B = (R, oe, O) => {
        if (!oe || !O) return;
        const q = Math.min(s / oe, n / O);
        S.clearRect(0, 0, s, n), S.drawImage(R, (s - oe * q) / 2, (n - O * q) / 2, oe * q, O * q), y.current.onGetImageDataCall?.();
        const $ = S.getImageData(0, 0, s, n);
        f((Y) => ({ ...Y, [E.id]: $ }));
      };
      if (W) {
        const R = new Image();
        R.crossOrigin = "anonymous", R.onload = () => B(R, R.naturalWidth, R.naturalHeight), R.src = N, C.set(E.id, {
          url: N,
          sync: () => {
          },
          cleanup: () => {
            R.onload = null, R.removeAttribute("src");
          }
        });
      } else {
        const R = `overlay_rgba_${g}_${E.id}`, { entry: oe } = ke.acquire(R, N, "video", {
          clipId: E.id,
          role: "overlay"
        }), O = oe.element;
        let q = { sourceTime: D.sourceTime, playing: y.current.playing, muted: !0 }, $;
        const Y = () => {
          !O.seeking && O.readyState >= 2 && B(O, O.videoWidth, O.videoHeight);
        }, w = () => {
          C.has(E.id) && (Y(), $ = O.requestVideoFrameCallback(w));
        };
        O.onloadedmetadata = () => Ct(O, q, !0), O.onloadeddata = Y, O.oncanplay = Y, O.onseeked = Y, O.requestVideoFrameCallback ? $ = O.requestVideoFrameCallback(w) : O.ontimeupdate = Y, Ct(O, q, !0), O.readyState >= 2 && Y(), C.set(E.id, {
          url: N,
          sync: (ae, X) => {
            q = { sourceTime: ae, playing: X, muted: !0 }, Ct(O, q);
          },
          cleanup: () => {
            $ !== void 0 && O.cancelVideoFrameCallback($), ke.release(R);
          }
        });
      }
    }
    for (const [D, T] of C.entries())
      Z.has(D) || (T.cleanup(), C.delete(D), f((N) => {
        if (!(D in N)) return N;
        const E = { ...N };
        return delete E[D], E;
      }));
  }, [z, s, n]), c.useEffect(() => {
    for (const C of k)
      v.current.get(C.clip.id)?.sync(C.sourceTime, a);
  }, [a, e, z]), c.useEffect(() => () => {
    for (const C of v.current.values())
      C.cleanup();
    v.current.clear();
  }, []), h;
}
function go(e, a, s, n, i) {
  const r = c.useId(), [l, d] = c.useState({}), [g, p] = c.useState({}), m = c.useRef(/* @__PURE__ */ new Map()), h = c.useRef({ clips: [], playing: a });
  c.useEffect(() => (ke.retainConsumer(), () => {
    ke.releaseConsumer();
  }), []);
  const f = e.map((N) => {
    const E = Ja(N.clip, s), W = `${i ?? ""}::${E ?? ""}`, K = E ? s?.[E] ?? l[W] : void 0;
    return {
      clipId: N.clip.id,
      uri: E,
      cacheKey: W,
      url: K,
      sourceTimeSec: N.sourceTimeSec,
      elementVolume: N.elementVolume
    };
  });
  h.current = { clips: f, playing: a };
  const v = c.useCallback((N, E) => {
    p((W) => {
      const K = W[N];
      return K?.status === E.status && K?.message === E.message ? W : { ...W, [N]: E };
    });
  }, []), y = f.filter((N) => N.uri && !N.url).map((N) => N.cacheKey).join("|");
  c.useEffect(() => {
    if (!n || !y) return;
    let N = !0;
    for (const E of f) {
      if (!E.uri || E.url) continue;
      const { uri: W, cacheKey: K } = E;
      n(W).then((S) => {
        !N || !S || d((B) => B[K] === S ? B : { ...B, [K]: S });
      }).catch(() => {
      });
    }
    return () => {
      N = !1;
    };
  }, [n, y]);
  const k = f.map((N) => `${N.clipId}:${N.url ?? ""}`).join("|"), P = f.map((N) => `${N.clipId}:${N.sourceTimeSec.toFixed(3)}:${N.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const N = m.current, E = /* @__PURE__ */ new Set();
    for (const W of h.current.clips) {
      if (!W.url || !ia.test(W.url)) continue;
      E.add(W.clipId);
      let K = N.get(W.clipId);
      if (K && K.url !== W.url && (ke.release(K.ownerId), N.delete(W.clipId), K = void 0), !K) {
        const S = `audio_${r}_${W.clipId}`, { entry: B } = ke.acquire(S, W.url, "audio", {
          clipId: W.clipId
        }), R = B.element, oe = W.clipId, O = ($) => {
          const Y = h.current.clips.find((w) => w.clipId === oe);
          Y && La(
            R,
            Y.sourceTimeSec,
            Y.elementVolume,
            h.current.playing,
            $,
            (w) => v(oe, w)
          );
        }, q = () => {
          h.current.playing && R.paused && O(!1);
        };
        R.onloadedmetadata = () => O(!0), R.onloadeddata = q, R.oncanplay = q, R.onerror = () => v(oe, { status: "error", message: "音频加载失败，请检查素材文件" }), O(!0), K = { url: W.url, ownerId: S, element: R }, N.set(W.clipId, K);
      }
    }
    for (const [W, K] of N.entries())
      E.has(W) || (ke.release(K.ownerId), N.delete(W));
    p((W) => {
      let K = !1;
      const S = {};
      for (const B of E)
        W[B] && (S[B] = W[B]);
      for (const B of Object.keys(W))
        E.has(B) || (K = !0);
      return K ? S : W;
    });
  }, [k, r, v]), c.useEffect(() => {
    for (const N of h.current.clips) {
      const E = m.current.get(N.clipId);
      E && La(
        E.element,
        N.sourceTimeSec,
        N.elementVolume,
        a,
        !1,
        (W) => v(N.clipId, W)
      );
    }
  }, [k, a, P, v]), c.useEffect(() => () => {
    for (const N of m.current.values())
      ke.release(N.ownerId);
    m.current.clear();
  }, []);
  const z = c.useCallback(() => {
    for (const [N, E] of m.current.entries()) {
      const W = h.current.clips.find((K) => K.clipId === N);
      W && La(
        E.element,
        W.sourceTimeSec,
        W.elementVolume,
        h.current.playing,
        !1,
        (K) => v(N, K)
      );
    }
  }, [v]), C = Object.values(g), Z = C.find((N) => N.status === "error");
  if (Z) return { ...Z, retryAudioPlayback: z };
  const D = C.find((N) => N.status === "blocked");
  return D ? { ...D, retryAudioPlayback: z } : {
    status: a && C.some((N) => N.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: z
  };
}
function La(e, a, s, n, i = !1, r) {
  const l = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = l <= 0, e.volume = l, n || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : a, g = Math.min(Math.max(0, a), d);
    Number.isFinite(g) && (!n || i || !e.seeking) && Math.abs(e.currentTime - g) > (n && !i ? 0.35 : 2e-3) && (e.currentTime = g);
  }
  n && e.paused ? ki(e, r, l > 0) : n && !e.paused && r?.({ status: "playing" });
}
function Ct(e, { sourceTime: a, playing: s, muted: n, volume: i = 1, onAudioStatus: r }, l = !1) {
  if (e.muted = n, e.volume = n ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), n || r?.({ status: "idle" })), !e.readyState) return;
  const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : a, g = Math.min(Math.max(0, a), d);
  Number.isFinite(g) && (!s || l || !e.seeking) && Math.abs(e.currentTime - g) > (s && !l ? 0.35 : 2e-3) && (e.currentTime = g), s && e.paused ? ki(e, r, !n) : s && !e.paused && !n && r?.({ status: "playing" });
}
const vo = 16;
function wc({
  testId: e,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: i,
  max: r,
  reverseDelta: l = !1,
  stepPx: d = vo,
  title: g,
  onResizeStart: p,
  onResize: m,
  onResizeEnd: h,
  onReset: f
}) {
  const [v, y] = c.useState(!1), k = c.useRef(null), P = c.useRef(null), z = c.useRef({
    min: i,
    max: r,
    reverseDelta: l,
    orientation: a,
    onResize: m,
    onResizeEnd: h
  });
  z.current = {
    min: i,
    max: r,
    reverseDelta: l,
    orientation: a,
    onResize: m,
    onResizeEnd: h
  };
  const C = c.useCallback(() => {
    const T = k.current;
    if (T) {
      if (k.current = null, P.current = null, T.cleanup(), T.captureElement && typeof T.captureElement.releasePointerCapture == "function")
        try {
          T.captureElement.releasePointerCapture(T.pointerId);
        } catch {
        }
      y(!1), z.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    C();
  }, [C]);
  const Z = (T) => {
    if (typeof T.button == "number" && T.button !== 0) return;
    T.preventDefault(), T.stopPropagation(), C();
    const N = T.currentTarget, E = T.pointerId;
    if (P.current = E, typeof N.setPointerCapture == "function")
      try {
        N.setPointerCapture(E);
      } catch {
      }
    const W = a === "vertical" ? T.clientX : T.clientY, K = n, S = (R) => {
      const oe = R;
      if (P.current !== null && typeof oe.pointerId == "number" && oe.pointerId !== P.current)
        return;
      const O = z.current, q = O.orientation === "vertical" ? oe.clientX : oe.clientY;
      if (!Number.isFinite(q)) return;
      const $ = q - W, Y = O.reverseDelta ? -$ : $, w = Math.max(
        O.min,
        Math.min(Math.max(O.min, O.max), Math.round(K + Y))
      );
      O.onResize(w);
    }, B = (R) => {
      R.type !== "blur" && P.current !== null && typeof R.pointerId == "number" && R.pointerId !== P.current || C();
    };
    typeof window < "u" && (window.addEventListener("pointermove", S), window.addEventListener("pointerup", B), window.addEventListener("pointercancel", B), window.addEventListener("blur", B)), k.current = {
      startPos: W,
      startValue: K,
      pointerId: T.pointerId,
      captureElement: N,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", B), window.removeEventListener("pointercancel", B), window.removeEventListener("blur", B));
      }
    }, y(!0), p?.();
  }, D = (T) => {
    let N = 0;
    if (a === "vertical" ? T.key === "ArrowRight" ? N = 1 : T.key === "ArrowLeft" && (N = -1) : T.key === "ArrowDown" ? N = 1 : T.key === "ArrowUp" && (N = -1), N === 0) return;
    T.preventDefault();
    const E = (l ? -N : N) * d, W = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(n + E))
    );
    m(W);
  };
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, r),
      "aria-valuenow": Math.round(n),
      tabIndex: 0,
      title: g ?? s,
      "data-testid": e,
      "data-dragging": v ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${v ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: Z,
      onKeyDown: D,
      onDoubleClick: (T) => {
        T.preventDefault(), T.stopPropagation(), f();
      }
    }
  );
}
function xo(e, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function yo(e, a, s, n, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const l = s?.liveSyncPhase;
  return l === "bots_active" || n > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : l === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : l === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function No(e, a) {
  const s = a?.status ?? "not_connected", n = a?.branch ? ` · ${a.branch}` : "", i = a?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${n || (e === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: i > 0 ? `GitHub${n} · ${i}` : `GitHub${n || (e === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
  projectName: a,
  locale: s,
  carrierMode: n = "desktop-standalone",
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
  githubPopoverOpen: k,
  systemPopoverOpen: P,
  onRenameProject: z,
  onToggleOrcaPopover: C,
  onToggleGitHubPopover: Z,
  onToggleSplitCompare: D,
  onTogglePluginProposals: T,
  onOpenExportModal: N,
  onToggleLocale: E,
  onToggleSystemPopover: W
}) {
  const [K, S] = c.useState(!1), [B, R] = c.useState(a), oe = () => {
    S(!1);
    const w = B.trim();
    w && w !== a ? z(w) : R(a);
  }, O = xo(p, g), q = yo(
    s,
    p,
    g,
    m,
    h,
    f
  ), $ = No(s, v), Y = h + f;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": n,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          K ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: B,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (w) => R(w.target.value),
              onBlur: oe,
              onKeyDown: (w) => {
                w.key === "Enter" && oe(), w.key === "Escape" && (R(a), S(!1));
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
                R(a), S(!0);
              },
              children: /* @__PURE__ */ t.jsx("span", { className: "aio-title-text", children: a })
            }
          )
        ] }),
        n === "orca-plugin" ? /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${O}`, "aria-hidden": "true" }),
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
              onClick: T,
              children: /* @__PURE__ */ t.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${Y})` : `Proposals / Needs Me (${Y})` })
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
              onClick: D,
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
              className: `aio-icon-btn ${P ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": P,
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${O}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: q })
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${$.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: $.label })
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
              onClick: E,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${P ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": P,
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
  containerRef: a,
  hidden: s = !1,
  nowMs: n,
  reducedMotion: i
}) {
  const [r, l] = c.useState(
    () => n ?? Date.now()
  ), [d, g] = c.useState(0), p = n ?? r, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  c.useEffect(() => {
    if (n !== void 0 || s || e.length === 0) return;
    l(Date.now());
    const f = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(f);
  }, [n, s, e]), c.useEffect(() => {
    if (typeof window > "u" || s) return;
    const f = () => g((y) => y + 1);
    window.addEventListener("resize", f);
    const v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(f) : null;
    return () => {
      window.removeEventListener("resize", f), v !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v);
    };
  }, [e, s]);
  const h = c.useMemo(
    () => s ? [] : eo(e, a?.current, p),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, p, a, d, s]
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
const Co = 8, ta = 0.05, ko = 184;
function Hs(e) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, i = (g) => {
    a && e.onMove(g);
  }, r = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", d), e.windowTarget.removeEventListener("pointercancel", l), e.windowTarget.removeEventListener("blur", l), e.windowTarget.removeEventListener("lostpointercapture", l), e.captureTarget?.removeEventListener("lostpointercapture", l);
  }, l = () => {
    if (a) {
      a = !1, r();
      try {
        e.onAbort();
      } finally {
        n();
      }
    }
  }, d = () => {
    if (a) {
      a = !1, r();
      try {
        e.onCommit();
      } catch (g) {
        e.onCommitError?.(g);
      } finally {
        n();
      }
    }
  };
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", d), e.windowTarget.addEventListener("pointercancel", l), e.windowTarget.addEventListener("blur", l), e.windowTarget.addEventListener("lostpointercapture", l), e.captureTarget?.addEventListener("lostpointercapture", l), {
    isActive: () => a,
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
    handleKeyDown: (a, s, n) => a === "Enter" ? e ? !1 : (e = !0, s(), !0) : a === "Escape" ? e ? !1 : (e = !0, n(), !0) : !1,
    handleExplicitSave: (a) => e ? !1 : (e = !0, a(), !0),
    handleBlur: (a, s) => e || a ? !1 : (e = !0, s(), !0)
  };
}
function So(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const a = e.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Mo(e, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, n = /* @__PURE__ */ new Map();
  for (const i of e) {
    s[i.kind] += 1;
    const r = s[i.kind];
    if (i.kind === "video") {
      const l = `V${r}`;
      n.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: a === "zh-CN" ? r === 1 ? "V1 主画面" : `${l} 叠加画面` : `${l} Video`
      });
    } else if (i.kind === "take-candidates") {
      const l = `T${r}`;
      n.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: a === "zh-CN" ? `${l} 候选镜头` : `${l} Takes`
      });
    } else if (i.kind === "audio") {
      const l = `A${r}`;
      n.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: a === "zh-CN" ? r === 1 ? i.markers.some((d) => d.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${l} 辅助音频` : `${l} Audio`
      });
    } else {
      const l = `S${r}`;
      n.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: a === "zh-CN" ? `${l} 字幕` : `${l} Captions`
      });
    }
  }
  return n;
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
function jo(e, a) {
  const s = Math.max(1, un(e, a)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const l = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, l);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function To(e, a) {
  const s = e >= 0 ? "+" : "", n = (e / Math.max(1, a)).toFixed(2);
  return `${s}${e}f / ${s}${n}s`;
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
function es(e, a, s) {
  const n = c.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return c.useSyncExternalStore(
    a ?? Eo,
    n,
    () => e
  );
}
const Ro = c.memo(function({
  fallbackPlayhead: a,
  subscribePlayhead: s,
  getPlayhead: n,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: l
}) {
  const d = es(a, s, n);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: ra(d)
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
        onChange: (g) => l(Ht(Number(g.target.value), r))
      }
    )
  ] });
}), $o = c.memo(function({
  fallbackPlayhead: a,
  subscribePlayhead: s,
  getPlayhead: n,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const l = es(a, s, n), d = Math.min(100, Math.max(0, l.value / Math.max(1, i) * 100));
  return c.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(l.value));
  }, [l.value, r]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${d}%` },
      title: ra(l)
    }
  );
}), _o = c.memo(function({
  fallbackPlayhead: a,
  subscribePlayhead: s,
  getPlayhead: n,
  displayTotalFrames: i
}) {
  const r = es(a, s, n), l = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${l}%` },
      "aria-hidden": "true"
    }
  );
}), Ic = c.memo(function({
  onImportMedia: a,
  importingMedia: s,
  locale: n,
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
  lastTimelineError: k = null,
  nowMs: P,
  onSelectClip: z,
  onScrubPlayhead: C,
  onSplitAtPlayhead: Z,
  onSplitClipAtFrame: D,
  onMoveClip: T,
  onTrimClip: N,
  onRippleDeleteClip: E,
  onCloseTrackGaps: W,
  onSnapCutsToBeats: K,
  onToggleTrackSolo: S,
  onToggleTrackMute: B,
  onToggleTrackLock: R,
  onAddVideoTrack: oe,
  onAddAudioTrack: O,
  onInsertMediaClip: q,
  onUpsertSubtitleCue: $,
  onUndo: Y,
  onRedo: w,
  onBeginTimelineTransaction: ae,
  onEndTimelineTransaction: X,
  trackDensity: te,
  onChangeTrackDensity: le,
  isExpanded: se = !1,
  onToggleExpand: je
}) {
  const [U, be] = c.useState("select"), [we, Gt] = c.useState(!0), [ge, Wt] = c.useState(1), [mn, hn] = c.useState("standard"), _t = te ?? mn, tn = c.useCallback(
    (u) => {
      le ? le(u) : hn(u);
    },
    [le]
  ), jt = c.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const I = Math.max(Ln, Math.min(Bn, u)), M = Math.round(I / ta) * ta, L = Math.max(Ln, Math.min(Bn, M));
    return Number(L.toFixed(2));
  }, []), [kt, Zt] = c.useState(!1), [qe, et] = c.useState(null), [Be, Oe] = c.useState(
    null
  ), [tt, Tt] = c.useState(null), [Ae, wt] = c.useState(null), [Yt, In] = c.useState(null), [Hn, pn] = c.useState(
    () => P ?? Date.now()
  ), $e = c.useRef(null), Ut = c.useRef(null), nn = c.useRef(null), pe = c.useCallback(
    () => g ? g() : l,
    [g, l]
  ), fn = c.useRef({ zoom: 1, displayTotalFrames: 1 }), ft = c.useRef(null), St = c.useRef(null), nt = c.useRef(null);
  nt.current = tt;
  const at = c.useRef(null);
  at.current = Ae;
  const ot = c.useRef(
    wo()
  ), _e = c.useRef(null), bt = c.useRef(null), st = P ?? Hn;
  c.useEffect(() => {
    if (P !== void 0 || m.length === 0) return;
    pn(Date.now());
    const u = setInterval(() => {
      pn(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [P, m]), c.useEffect(() => () => {
    _e.current?.dispose(), _e.current = null, ft.current && clearTimeout(ft.current), St.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(St.current);
  }, []);
  const Ke = c.useCallback((u) => {
    In(u), ft.current && clearTimeout(ft.current), ft.current = setTimeout(() => {
      In(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!k) {
      bt.current = null;
      return;
    }
    k !== bt.current && (bt.current = k, Ke(k));
  }, [k, Ke]);
  const ue = i.settings.fps, Mt = Fr(i, 15), ve = ge < 1 ? Math.max(Mt, Math.round(Mt / ge)) : Mt, Vt = c.useMemo(
    () => r.reduce((u, I) => u + I.clips.length, 0),
    [r]
  ) === 0, qt = c.useMemo(
    () => Mo(r, n),
    [r, n]
  ), an = c.useMemo(() => Ar(i), [i]), Xe = c.useMemo(
    () => an.filter((u) => u.isDownbeat).map((u) => u.frame),
    [an]
  ), Kt = c.useMemo(
    () => Vi(i),
    [i]
  ), sn = c.useMemo(
    () => Pr(ve, ue, ge),
    [ve, ue, ge]
  );
  fn.current = { zoom: ge, displayTotalFrames: ve };
  const gt = c.useCallback(
    (u, I) => {
      const M = u.getBoundingClientRect(), L = $e.current?.getBoundingClientRect() ?? null, ee = u.scrollLeft, H = u.clientWidth > 0 ? u.clientWidth : M.width, V = L && L.width > 0 ? Math.max(0, L.left - M.left + ee) : ko, j = L && L.width > 0 ? L.width : u.scrollWidth > V ? u.scrollWidth - V : H > V ? Math.max(
        1,
        (I > 1 ? H * I : H) - V
      ) : 0, J = u.scrollWidth > H ? u.scrollWidth - H : I > 1 && H > 0 ? Math.max(0, Math.round(H * I) - H) : 0;
      return {
        scrollRect: M,
        rulerRect: L,
        oldScrollLeft: ee,
        viewportWidth: H,
        gutterWidth: V,
        trackWidth: j,
        maxScrollLeft: J
      };
    },
    []
  ), Dt = c.useCallback(
    (u) => {
      const I = Ut.current;
      if (!I) return;
      const M = fn.current, L = gt(I, M.zoom);
      if (L.trackWidth <= 0) return;
      let ee;
      if (typeof u == "number" && Number.isFinite(u))
        ee = u;
      else {
        const J = Math.min(
          100,
          Math.max(0, pe().value / Math.max(1, M.displayTotalFrames) * 100)
        ), Ne = L.scrollRect.left + L.gutterWidth - L.oldScrollLeft + J / 100 * L.trackWidth, De = L.scrollRect.left + L.gutterWidth, Ge = L.scrollRect.left + L.viewportWidth;
        Ne >= De && Ne <= Ge ? ee = Ne : ee = De + Math.max(0, Ge - De) / 2;
      }
      const H = ee - L.scrollRect.left - L.gutterWidth, j = (L.oldScrollLeft + H) / L.trackWidth * Math.max(1, M.displayTotalFrames);
      nn.current = {
        anchorFrame: j,
        anchorViewportOffset: H,
        gutterWidth: L.gutterWidth
      };
    },
    [gt, pe]
  ), Ft = c.useCallback(
    (u, I) => {
      nn.current || Dt(I), Wt((M) => {
        const L = typeof u == "function" ? u(M) : u;
        return jt(L);
      });
    },
    [Dt, jt]
  );
  c.useLayoutEffect(() => {
    const u = nn.current;
    if (!u) return;
    nn.current = null;
    const I = Ut.current;
    if (!I) return;
    const M = gt(I, ge);
    if (M.trackWidth <= 0) return;
    const ee = u.anchorFrame / Math.max(1, ve) * M.trackWidth - u.anchorViewportOffset, H = Math.max(
      0,
      Math.min(M.maxScrollLeft, Math.round(ee))
    );
    I.scrollLeft = H;
  }, [ge, ve, gt]), c.useEffect(() => {
    const u = Ut.current;
    if (!u) return;
    const I = (M) => {
      if (!(M.ctrlKey || M.metaKey)) return;
      M.preventDefault();
      const L = M.deltaY < 0, ee = L ? 1.2 : 1 / 1.2;
      Ft((H) => {
        let V = jt(H * ee);
        return L && V <= H && H < Bn ? V = jt(H + ta) : !L && V >= H && H > Ln && (V = jt(H - ta)), V;
      }, M.clientX);
    };
    return u.addEventListener("wheel", I, { passive: !1 }), () => {
      u.removeEventListener("wheel", I);
    };
  }, [jt, Ft]);
  const At = c.useCallback(
    (u) => {
      const I = u && u > 0 ? u : $e.current?.getBoundingClientRect().width || 960, M = Math.max(1, ve / Math.max(1, ue));
      return Math.max(10, I / M);
    },
    [ve, ue]
  ), Pt = c.useCallback(
    (u) => {
      const I = [];
      for (const M of r)
        for (const L of M.clips) {
          if (u && L.id === u) continue;
          const ee = L.timelineStart.value, H = ee + un(L, ue);
          I.push(ee, H);
        }
      return I;
    },
    [r, ue]
  ), ze = c.useCallback(
    (u, I) => qi({
      rawFrame: u,
      snappingEnabled: we,
      snapTolerancePx: Co,
      zoomPxPerSec: At(I?.laneWidthPx),
      fps: ue,
      playheadFrame: I?.excludePlayhead ? -1 : pe().value,
      clipEdgeFrames: Pt(I?.excludeClipId),
      downbeatFrames: Xe
    }),
    [
      we,
      At,
      ue,
      pe,
      Pt,
      Xe
    ]
  ), it = c.useCallback(
    (u) => u ? r.find((I) => I.clips.some((M) => M.id === u)) ?? null : null,
    [r]
  ), xe = c.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const M = qt.get(u.id)?.shortLabel ?? u.name;
      return Ke(
        n === "zh-CN" ? `「${M}」轨道已锁定，请先解锁后再编辑` : `Track "${M}" is locked. Unlock it before editing.`
      ), !0;
    },
    [qt, Ke, n]
  ), Pe = c.useCallback(() => {
    if (!p) return;
    const u = it(p);
    xe(u) || Z(p);
  }, [p, it, xe, Z]), Jt = c.useCallback(() => {
    if (!p || !E) return;
    const u = it(p);
    xe(u) || (E(p), Ke(
      n === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    p,
    E,
    it,
    xe,
    Ke,
    n
  ]), bn = c.useCallback(() => {
    const u = it(p), I = u && u.kind === "video" ? u : r.find((M) => M.kind === "video") ?? r[0];
    I && (xe(I) || W(I.id));
  }, [p, it, r, xe, W]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const u = (I) => {
      if (So(I.target)) return;
      const M = I.key.toLowerCase();
      if ((I.metaKey || I.ctrlKey) && M === "b") {
        I.preventDefault(), Pe();
        return;
      }
      if (!(I.metaKey || I.ctrlKey || I.altKey)) {
        if (I.shiftKey && M === "z") {
          I.preventDefault(), Wt(1);
          return;
        }
        if (M === "a" || M === "v") {
          I.preventDefault(), be("select"), et(null);
          return;
        }
        if (M === "b") {
          I.preventDefault(), be("blade");
          return;
        }
        if (M === "n") {
          I.preventDefault(), Gt((L) => !L);
          return;
        }
        (I.key === "Delete" || I.key === "Backspace") && p && E && (I.preventDefault(), Jt());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    Pe,
    Jt,
    p,
    E
  ]);
  const gn = c.useCallback(
    (u, I) => {
      const M = Math.max(1, I.width), L = Math.min(1, Math.max(0, (u - I.left) / M)), ee = Math.min(Mt, Math.round(L * ve)), H = ze(ee, {
        excludePlayhead: !0,
        laneWidthPx: M
      });
      Oe(H.guideFrame), C(Ht(H.frame, ue));
    },
    [Mt, ve, ze, C, ue]
  ), vn = (u) => {
    if (u.button !== 0) return;
    const I = $e.current;
    if (!I) return;
    u.preventDefault(), _e.current?.dispose(), _e.current = null;
    let M = null;
    const L = () => {
      St.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(St.current), St.current = null), M = null;
    }, ee = () => {
      St.current = null, !(M === null || !$e.current) && (gn(M, $e.current.getBoundingClientRect()), M = null);
    }, H = Hs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: ae,
      onEndTransaction: () => {
        _e.current = null, X?.();
      },
      onMove: (V) => {
        M = V.clientX, typeof requestAnimationFrame == "function" ? St.current === null && (St.current = requestAnimationFrame(ee)) : ee();
      },
      onCommit: () => {
        const V = M;
        L(), V !== null && $e.current && gn(V, $e.current.getBoundingClientRect()), Oe(null);
      },
      onAbort: () => {
        L(), Oe(null);
      },
      onCommitError: (V) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", V);
      }
    });
    _e.current = H;
    try {
      const V = I.getBoundingClientRect();
      gn(u.clientX, V);
    } catch (V) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", V), H.dispose();
    }
  }, Qt = (u, I, M, L) => {
    if (u.button !== 0 || U === "blade" && I === "move" || (u.stopPropagation(), xe(M))) return;
    _e.current?.dispose(), _e.current = null;
    const H = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), V = Math.max(1, H?.width ?? 960), j = L.timelineStart.value, J = Math.max(1, un(L, ue)), Ne = j + J, De = Math.max(0, L.sourceRange.startTime.value), Ge = jo(L, ue);
    let dt = 0, Te;
    if (M.kind === "video" || M.kind === "subtitle")
      for (const F of M.clips) {
        if (F.id === L.id) continue;
        const G = F.timelineStart.value, Ce = G + un(F, ue);
        Ce <= j && Ce > dt && (dt = Ce), G >= Ne && (Te === void 0 || G < Te) && (Te = G);
      }
    z(L.id);
    const Ee = {
      kind: I,
      clipId: L.id,
      sourceTrackId: M.id,
      sourceTrackKind: M.kind,
      startClientX: u.clientX,
      origStartFrame: j,
      origDurationFrames: J,
      origSourceInFrame: De,
      mediaDurationFrames: Ge,
      minNeighborStartFrame: dt,
      maxNeighborEndFrame: Te,
      laneWidthPx: V,
      currentStartFrame: j,
      currentDurationFrames: J,
      targetTrackId: M.id,
      targetTrackKind: M.kind,
      deltaFrames: 0
    };
    Tt(Ee), nt.current = Ee;
    const Me = (F) => {
      const G = nt.current;
      if (!G) return;
      const Ce = F.clientX - G.startClientX, He = Math.round(Ce / G.laneWidthPx * ve);
      if (G.kind === "move") {
        const Ot = Math.max(0, G.origStartFrame + He), vt = ze(Ot, {
          excludeClipId: G.clipId,
          laneWidthPx: G.laneWidthPx
        });
        Oe(vt.guideFrame);
        let Ye = G.targetTrackId, Re = G.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Xt = document.elementsFromPoint(
            F.clientX,
            F.clientY
          );
          for (const xt of Xt) {
            const Ie = xt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Ie) {
              const Se = r.find((Ze) => Ze.id === Ie);
              Se && (Ye = Se.id, Re = Se.kind);
              break;
            }
          }
        }
        const Je = {
          ...G,
          currentStartFrame: vt.frame,
          targetTrackId: Ye,
          targetTrackKind: Re,
          deltaFrames: vt.frame - G.origStartFrame
        };
        nt.current = Je, Tt(Je);
      } else if (G.kind === "trim-in") {
        const Ot = G.origStartFrame + He, vt = ze(Ot, {
          excludeClipId: G.clipId,
          laneWidthPx: G.laneWidthPx
        }), Ye = gs({
          edge: "in",
          currentStartFrame: G.origStartFrame,
          currentEndFrame: G.origStartFrame + G.origDurationFrames,
          currentSourceInFrame: G.origSourceInFrame,
          currentSourceOutFrame: G.origSourceInFrame + G.origDurationFrames,
          mediaDurationFrames: G.mediaDurationFrames,
          requestedFrame: vt.frame,
          fps: ue,
          minStartFrame: G.minNeighborStartFrame
        });
        Oe(vt.snapped ? Ye.clampedFrame : null);
        const Re = {
          ...G,
          currentStartFrame: Ye.nextStartFrame,
          currentDurationFrames: Ye.nextEndFrame - Ye.nextStartFrame,
          deltaFrames: Ye.nextStartFrame - G.origStartFrame
        };
        nt.current = Re, Tt(Re);
      } else {
        const Ot = G.origStartFrame + G.origDurationFrames, vt = Ot + He, Ye = ze(vt, {
          excludeClipId: G.clipId,
          laneWidthPx: G.laneWidthPx
        }), Re = gs({
          edge: "out",
          currentStartFrame: G.origStartFrame,
          currentEndFrame: Ot,
          currentSourceInFrame: G.origSourceInFrame,
          currentSourceOutFrame: G.origSourceInFrame + G.origDurationFrames,
          mediaDurationFrames: G.mediaDurationFrames,
          requestedFrame: Ye.frame,
          fps: ue,
          maxEndFrame: G.maxNeighborEndFrame
        });
        Oe(Ye.snapped ? Re.clampedFrame : null);
        const Je = {
          ...G,
          currentDurationFrames: Re.nextEndFrame - Re.nextStartFrame,
          deltaFrames: Re.nextEndFrame - Ot
        };
        nt.current = Je, Tt(Je);
      }
    }, ut = Hs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: ae,
      onEndTransaction: () => {
        _e.current = null, X?.();
      },
      onMove: Me,
      onAbort: () => {
        nt.current = null, Tt(null), Oe(null);
      },
      onCommit: () => {
        const F = nt.current;
        if (nt.current = null, Tt(null), Oe(null), !!F)
          if (F.kind === "move") {
            const G = r.find(
              (Ce) => Ce.id === F.targetTrackId
            );
            G && G.kind !== F.sourceTrackKind ? Ke(
              n === "zh-CN" ? `「${Ws(F.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${F.sourceTrackKind} clip onto ${G.kind} track`
            ) : G && G.locked ? xe(G) : T && (F.currentStartFrame !== F.origStartFrame || F.targetTrackId !== F.sourceTrackId) && T(
              F.clipId,
              F.targetTrackId,
              Ht(F.currentStartFrame, ue)
            );
          } else F.kind === "trim-in" && N ? F.deltaFrames !== 0 && N(
            F.clipId,
            "in",
            Ht(F.deltaFrames, ue)
          ) : F.kind === "trim-out" && N && F.deltaFrames !== 0 && N(
            F.clipId,
            "out",
            Ht(F.deltaFrames, ue)
          );
      },
      onCommitError: (F) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", F), Ke(
          n === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    _e.current = ut;
  }, ct = (u, I) => {
    const M = I.timelineStart.value, L = Math.max(1, un(I, ue)), ee = M + L, V = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let j;
    if (V && V.width > 0) {
      const De = Math.min(
        1,
        Math.max(0, (u.clientX - V.left) / V.width)
      );
      j = Math.round(De * ve);
    } else
      j = Math.round(M + L / 2);
    const J = ze(j, {
      excludeClipId: I.id,
      laneWidthPx: V?.width
    }), Ne = bs(ue);
    return L >= Ne * 2 ? Math.min(ee - Ne, Math.max(M + Ne, J.frame)) : Math.min(ee - 1, Math.max(M + 1, J.frame));
  }, xn = (u, I, M) => {
    if (U === "blade") {
      if (u.stopPropagation(), xe(I)) return;
      const L = M.timelineStart.value, ee = Math.max(1, un(M, ue)), H = L + ee, V = bs(ue), j = qe && qe.clipId === M.id ? qe.frame : ct(u, M);
      if (ee < V * 2 || j - L < V || H - j < V) {
        Ke(
          n === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${V} 帧` : `Cannot split: both resulting segments must be at least ${V} frames`
        ), et(null);
        return;
      }
      D ? D(M.id, j) : (C(Ht(j, ue)), Z(M.id)), et(null);
      return;
    }
    z(M.id);
  }, jn = (u, I, M) => {
    if (!q) return;
    const L = u.kind === "audio" ? "audio" : "video", ee = I ? r.find((V) => V.id === I) : (() => {
      const V = r.filter((J) => J.kind === L);
      return V.find((J) => !J.locked) ?? V[0];
    })();
    if (!ee) return;
    if (ee.kind !== L) {
      Ke(
        n === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Ws(ee.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (xe(ee)) return;
    q(ee.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: M ?? pe().value,
      durationFrames: Math.min(u.durationFrames, Math.round(ue * 4)),
      mode: "insert"
    });
    const H = qt.get(ee.id);
    Ke(
      n === "zh-CN" ? `已将素材插入到 ${H?.shortLabel ?? ee.name}` : `Inserted media onto ${H?.shortLabel ?? ee.name}`
    );
  }, Lt = (u, I) => {
    u.preventDefault();
    const M = u.dataTransfer?.getData("application/x-ovs-media");
    if (M)
      try {
        const L = JSON.parse(M), ee = u.currentTarget.getBoundingClientRect(), H = ee.width > 0 ? Math.min(1, Math.max(0, (u.clientX - ee.left) / ee.width)) : 0, V = Math.round(H * ve);
        jn(L, I.id, V);
      } catch {
      }
  }, Q = c.useCallback(() => {
    const u = at.current;
    if (!u || !$) {
      at.current = null, wt(null);
      return;
    }
    const I = u.text.trim();
    if (!I) {
      at.current = null, wt(null);
      return;
    }
    const M = Math.max(0, Math.round(u.startFrame)), L = Math.max(M + 1, Math.round(u.endFrame));
    at.current = null, wt(null), $(u.trackId, u.clipId, {
      id: u.cueId,
      range: fs(
        Ht(M, ue),
        Ht(L - M, ue)
      ),
      text: I
    });
  }, [$, ue]), lt = c.useCallback(() => {
    at.current = null, wt(null);
  }, []), Zn = (u) => {
    if (xe(u) || !$) return;
    const I = u.clips[0];
    if (!I) return;
    const M = Math.max(0, pe().value), L = Math.max(12, Math.round(ue * 2)), ee = `cue_custom_${Date.now().toString(36).slice(-5)}`, H = {
      id: ee,
      range: fs(
        Ht(M, ue),
        Ht(L, ue)
      ),
      text: n === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    $(u.id, I.id, H), ot.current.open();
    const V = {
      trackId: u.id,
      clipId: I.id,
      cueId: ee,
      text: H.text,
      startFrame: M,
      endFrame: M + L
    };
    at.current = V, wt(V);
  }, Tn = m.filter(
    (u) => fi(u, st)
  ), rn = h.slice(-3).reverse(), Et = rn.length > 0 ? rn.map((u) => ({
    id: u.id,
    name: Mn[u.role].displayNameZh,
    color: Mn[u.role].colorHex,
    text: u.summaryZh
  })) : Tn.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), fe = (u) => Tn.find((I) => I.targetAnchor === u) ?? null, Bt = (u) => {
    const I = Lr(u.id, 36), M = I.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${M} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: I.map((L, ee) => {
          const H = Math.max(2, L * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: ee * 4 + 0.5,
              y: (14 - H) / 2,
              width: 2.5,
              height: H,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            ee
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
      "data-track-density": _t,
      style: {
        "--aio-track-row-height": `${Ni[_t]}px`
      },
      children: [
        /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ t.jsx("span", { className: "aio-ticker-label", children: n === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Et.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: n === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Et.map((u) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Yt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Yt
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar", "data-testid": "timeline-toolbar", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
            a && /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "aio-tool-btn",
                "data-testid": "timeline-import-media-btn",
                onClick: a,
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
                    be("select"), et(null);
                  },
                  children: n === "zh-CN" ? "A 选择" : "A Select"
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
                  onClick: () => be("blade"),
                  children: n === "zh-CN" ? "B 剃刀" : "B Blade"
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
                onClick: () => Gt((u) => !u),
                children: n === "zh-CN" ? "N 磁吸" : "N Snap"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-split-btn",
                disabled: Vt || !p,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Pe,
                children: n === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Vt || !p || !E,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Jt,
                children: n === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Vt,
                onClick: bn,
                children: n === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Vt,
                onClick: K,
                children: n === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !v || !Y,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => Y?.(),
                children: n === "zh-CN" ? "撤销" : "Undo"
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
                children: n === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${kt ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": kt,
                onClick: () => Zt((u) => !u),
                children: n === "zh-CN" ? "+ 素材库" : "+ Media"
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
                totalFrames: Mt,
                fps: ue,
                onScrubPlayhead: C
              }
            ),
            /* @__PURE__ */ t.jsx(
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
                ].map((u) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${_t === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": _t === u.id,
                    title: `${n === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => tn(u.id),
                    children: n === "zh-CN" ? u.zh : u.en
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
                  "aria-label": n === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: n === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: ge <= Ln,
                  onClick: () => Ft((u) => Ts(u, "out")),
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
                  min: Ln,
                  max: Bn,
                  step: ta,
                  value: ge,
                  onChange: (u) => Ft(Number(u.target.value))
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-in-btn",
                  "aria-label": n === "zh-CN" ? "放大时间轴" : "Zoom in timeline",
                  title: n === "zh-CN" ? "放大时间轴 (Ctrl/Cmd+滚轮)" : "Zoom in timeline (Ctrl/Cmd+Wheel)",
                  disabled: ge >= Bn,
                  onClick: () => Ft((u) => Ts(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(ge * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Wt(1),
                  children: n === "zh-CN" ? "适应" : "Fit"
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
                title: se ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => je?.(),
                children: se ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        kt && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: n === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: Kt.map((u) => {
            const I = va(u.label), M = (u.durationFrames / Math.max(1, ue)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (L) => {
                  L.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(u)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: I }),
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
                      onClick: () => jn(u),
                      children: n === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        Vt && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: n === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: Ut, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: ge > 1 ? `${Math.round(ge * 100)}%` : "100%" },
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
                      disabled: !oe,
                      onClick: () => oe?.(),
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
                      disabled: !O,
                      onClick: () => O?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: $e,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Mt,
                    "aria-valuenow": l.value,
                    tabIndex: 0,
                    onPointerDown: vn,
                    children: [
                      sn.map((u) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      Be !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Be / Math.max(1, ve) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        $o,
                        {
                          fallbackPlayhead: l,
                          subscribePlayhead: d,
                          getPlayhead: g,
                          displayTotalFrames: ve,
                          rulerRef: $e
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((u) => {
                const I = qt.get(u.id), M = I?.anchor ?? `track:${u.id}`, L = I?.shortLabel ?? u.name, ee = fe(M), H = tt !== null && tt.kind === "move" && tt.targetTrackId === u.id && tt.sourceTrackId !== u.id, V = f?.[u.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${H ? "aio-track-drop-target" : ""} ${V !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": M,
                    "data-ovs-choreo-entering": V !== void 0 ? "true" : void 0,
                    style: ee || V !== void 0 ? {
                      ...ee ? {
                        boxShadow: `inset 0 0 0 1.5px ${ee.colorHex}`,
                        background: `${ee.colorHex}12`
                      } : {},
                      ...V !== void 0 ? { "--stagger-index": V } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: L }),
                          ee && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${M}`,
                              style: { background: ee.colorHex },
                              children: ee.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && $ && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Zn(u),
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
                          onDragOver: (j) => j.preventDefault(),
                          onDrop: (j) => Lt(j, u),
                          onMouseLeave: () => {
                            qe?.trackId === u.id && et(null);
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
                            an.filter((j) => j.isDownbeat).map((j) => {
                              const J = Math.min(
                                100,
                                j.frame / Math.max(1, ve) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${J}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${j.id}`
                              );
                            }),
                            Be !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Be / Math.max(1, ve) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            qe && qe.trackId === u.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, qe.frame / Math.max(1, ve) * 100)}%`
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
                                displayTotalFrames: ve
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (j) => j.subtitleCues.map((J) => {
                                const Ne = J.range.startTime.value, De = Math.max(1, J.range.duration.value), Ge = Ne / Math.max(1, ve) * 100, dt = Math.max(
                                  8,
                                  De / Math.max(1, ve) * 100
                                ), Te = Ae !== null && Ae.cueId === J.id, Ee = f?.[J.id], Me = `clip:${J.id}`, ut = fe(Me);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Te ? "aio-subtitle-editing" : ""} ${Ee !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${J.id}`,
                                    "data-ovs-target": Me,
                                    "data-ovs-choreo-entering": Ee !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Ge}%`,
                                      width: `${dt}%`,
                                      opacity: u.muted ? 0.45 : 1,
                                      ...ut ? {
                                        borderColor: ut.colorHex,
                                        boxShadow: `0 0 0 1.5px ${ut.colorHex}`
                                      } : {},
                                      ...Ee !== void 0 ? { "--stagger-index": Ee } : {}
                                    },
                                    onClick: () => z(j.id),
                                    onDoubleClick: (F) => {
                                      if (F.stopPropagation(), xe(u)) return;
                                      ot.current.open();
                                      const G = {
                                        trackId: u.id,
                                        clipId: j.id,
                                        cueId: J.id,
                                        text: J.text,
                                        startFrame: Ne,
                                        endFrame: Ne + De
                                      };
                                      at.current = G, wt(G);
                                    },
                                    children: Te ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (F) => F.stopPropagation(),
                                        onPointerDown: (F) => F.stopPropagation(),
                                        onBlur: (F) => {
                                          const G = F.relatedTarget, Ce = !!(G && F.currentTarget.contains(G));
                                          ot.current.handleBlur(
                                            Ce,
                                            Q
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
                                              value: Ae.text,
                                              onChange: (F) => {
                                                const G = F.target.value;
                                                wt((Ce) => {
                                                  const He = Ce ? { ...Ce, text: G } : null;
                                                  return at.current = He, He;
                                                });
                                              },
                                              onKeyDown: (F) => {
                                                (F.key === "Enter" || F.key === "Escape") && (F.preventDefault(), ot.current.handleKeyDown(
                                                  F.key,
                                                  Q,
                                                  lt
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
                                              value: Ae.startFrame,
                                              onChange: (F) => {
                                                const G = Number(F.target.value);
                                                wt((Ce) => {
                                                  const He = Ce ? { ...Ce, startFrame: G } : null;
                                                  return at.current = He, He;
                                                });
                                              },
                                              onKeyDown: (F) => {
                                                (F.key === "Enter" || F.key === "Escape") && (F.preventDefault(), ot.current.handleKeyDown(
                                                  F.key,
                                                  Q,
                                                  lt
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
                                              value: Ae.endFrame,
                                              onChange: (F) => {
                                                const G = Number(F.target.value);
                                                wt((Ce) => {
                                                  const He = Ce ? { ...Ce, endFrame: G } : null;
                                                  return at.current = He, He;
                                                });
                                              },
                                              onKeyDown: (F) => {
                                                (F.key === "Enter" || F.key === "Escape") && (F.preventDefault(), ot.current.handleKeyDown(
                                                  F.key,
                                                  Q,
                                                  lt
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
                                                  Q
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
                                        children: J.text
                                      }
                                    )
                                  },
                                  J.id
                                );
                              })
                            ) : u.clips.map((j) => {
                              const J = tt?.clipId === j.id, Ne = J ? tt.currentStartFrame : j.timelineStart.value, De = J ? tt.currentDurationFrames : Math.max(1, un(j, ue)), Ge = Ne / Math.max(1, ve) * 100, dt = Math.max(
                                4,
                                De / Math.max(1, ve) * 100
                              ), Te = j.id === p, Ee = `clip:${j.id}`, Me = fe(Ee), ut = f?.[j.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Te,
                                  "data-testid": `timeline-clip-${j.id}`,
                                  "data-clip-start-frame": Ne,
                                  "data-clip-duration-frames": De,
                                  "data-ovs-target": Ee,
                                  "data-ovs-choreo-entering": ut !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Io(u.kind)} ${Te ? "clip-selected" : ""} ${J ? "clip-dragging" : ""} ${ut !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${Ge}%`,
                                    width: `${dt}%`,
                                    opacity: u.muted ? 0.45 : 1,
                                    ...Me ? {
                                      borderColor: Me.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Me.colorHex}`
                                    } : {},
                                    ...ut !== void 0 ? { "--stagger-index": ut } : {}
                                  },
                                  onPointerDown: (F) => Qt(F, "move", u, j),
                                  onMouseMove: (F) => {
                                    if (U !== "blade" || u.locked) return;
                                    const G = ct(F, j);
                                    et({
                                      trackId: u.id,
                                      clipId: j.id,
                                      frame: G
                                    });
                                  },
                                  onClick: (F) => xn(F, u, j),
                                  onKeyDown: (F) => {
                                    (F.key === "Enter" || F.key === " ") && (F.preventDefault(), z(j.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${j.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (F) => Qt(F, "trim-in", u, j)
                                      }
                                    ),
                                    j.transitionIn && /* @__PURE__ */ t.jsxs(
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
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: j.name }),
                                      j.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${j.id}`,
                                          title: `公式与架构动效 · ${j.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      j.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${j.id}`,
                                          title: `3D 动效 · ${j.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!j.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${j.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Me && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${j.id}`,
                                          style: { background: Me.colorHex },
                                          children: Me.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && Bt(j),
                                    j.transitionOut && /* @__PURE__ */ t.jsxs(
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
                                    J && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: To(tt.deltaFrames, ue)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${j.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (F) => Qt(F, "trim-out", u, j)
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
  request: a,
  ceilingUsd: s,
  onChangeCeilingUsd: n
}) {
  const i = e === "zh-CN", r = a.recommendedCeilingUsd || 0.5, l = Number.isFinite(s) && s > 0 ? s : r, [d, g] = c.useState(() => l.toFixed(2)), [p, m] = c.useState(!1);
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
            /* @__PURE__ */ t.jsx("strong", { children: a.modelId })
          ] }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-route-pill needs-route-paid", "data-testid": "provider-budget-modality", children: a.modality })
        ] }),
        /* @__PURE__ */ t.jsx("div", { className: "provider-budget-price-row", children: a.pricingUnknown ? /* @__PURE__ */ t.jsx(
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
            (a.estimatedCostUsd ?? 0).toFixed(2)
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
                  Number.isFinite(v) && v > 0 && n(v);
                },
                onBlur: () => {
                  m(!1);
                  const h = Number.parseFloat(d);
                  if (Number.isFinite(h) && h > 0) {
                    const f = Math.min(1e3, Math.max(0.01, h));
                    n(f), g(f.toFixed(2));
                  } else
                    g(l.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Do.map((h) => {
            const f = Math.abs(l - h) < 1e-3, v = Math.abs(h - r) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${f ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${h.toFixed(2)}`,
                onClick: () => {
                  m(!1), g(h.toFixed(2)), n(h);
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
function Po(e, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Lo({
  locale: e,
  card: a,
  activePlan: s,
  conflictSession: n,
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
  const [k, P] = c.useState(""), [z, C] = c.useState({}), [Z, D] = c.useState(
    a.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), T = c.useRef(!0), N = c.useRef(!1), [E, W] = c.useState(!1);
  c.useEffect(() => (T.current = !0, () => {
    T.current = !1;
  }), []);
  const K = Ao[a.triggerKind], S = i ?? Ki, B = [...a.options].sort((w, ae) => w.recommended && !ae.recommended ? -1 : !w.recommended && ae.recommended ? 1 : 0), R = s ? Math.round(
    s.steps.reduce((w, ae) => {
      const X = z[ae.stepId], te = X?.enabledByUser ?? ae.enabledByUser, le = !!X?.downgradeToLocal;
      return !te || le || ae.routeTier !== "external_paid_hero" ? w : w + ae.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, oe = (w) => {
    w.preventDefault();
    const ae = k.trim();
    ae && (h(a, ae), P(""));
  }, O = n?.candidates[0] ?? null, q = va(a.pausedNodeId), $ = new Set(l), Y = (r ?? []).filter(
    (w) => !$.has(w.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${K.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": K.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? K.badgeZh : K.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${q}` : `Paused: ${q}` })
        ] }),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: a.contextSummaryZh }),
        !a.providerBudgetRequest && a.triggerKind === "pre_generation_cost_approval" && s && /* @__PURE__ */ t.jsxs(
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
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((w) => {
                const ae = z[w.stepId], X = ae?.enabledByUser ?? w.enabledByUser, te = !!ae?.downgradeToLocal, le = Po(w, te);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${X ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": te ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: X,
                            onChange: (se) => C((je) => ({
                              ...je,
                              [w.stepId]: {
                                ...je[w.stepId],
                                enabledByUser: se.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${le.cls}`, children: le.label }),
                        w.routeTier === "external_paid_hero" && !te && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => C((se) => ({
                              ...se,
                              [w.stepId]: {
                                ...se[w.stepId],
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
        a.providerBudgetRequest && /* @__PURE__ */ t.jsx(
          Fo,
          {
            locale: e,
            request: a.providerBudgetRequest,
            ceilingUsd: Z,
            onChangeCeilingUsd: D
          }
        ),
        a.triggerKind === "budget_cap_exceeded" && /* @__PURE__ */ t.jsxs(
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
        a.triggerKind === "multi_bot_conflict_decision" && n && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              n.cascadingConflict && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                n.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              n.status === "all_fail_qc" && n.failingQcItemsZh && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ t.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ t.jsx("ul", { children: n.failingQcItemsZh.map((w) => /* @__PURE__ */ t.jsx("li", { children: w }, w)) })
              ] }),
              O && n.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    O.score.weightedTotal,
                    " 分"
                  ] }),
                  f && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${d === O.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => f(
                        O.candidateId,
                        O.patchPayload
                      ),
                      children: d === O.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: O.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: O.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: O.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: O.score.narrativeIntegrityScore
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
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((w, ae) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      ae + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((X) => va(X)).join(" + "),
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
              Y.length > 0 && y && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: Y.slice(-2).map((w, ae) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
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
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        g && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${a.decisionId}`,
            children: g
          }
        ),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: B.map((w) => {
          const ae = a.providerBudgetRequest, te = !!ae && w.actionType === "approve_plan" ? ae?.pricingUnknown ? `允许并预留 $${Z.toFixed(2)} 上限${w.recommended ? "（推荐）" : ""}` : Math.abs(Z - (ae?.recommendedCeilingUsd ?? 0)) < 1e-3 ? w.labelZh : `确认生成（上限 $${Z.toFixed(2)}）${w.recommended ? "（推荐）" : ""}` : w.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${w.optionId}`,
              "data-action-type": w.actionType,
              disabled: !!(p || E),
              "aria-busy": !!(p || E),
              onClick: () => {
                if (p || N.current) return;
                const le = a.providerBudgetRequest && w.actionType === "approve_plan" ? {
                  ...w,
                  payload: {
                    ...w.payload,
                    maxBudgetCeilingUsd: Z
                  }
                } : w;
                N.current = !0;
                const se = m(
                  a,
                  le,
                  z
                );
                se && typeof se.then == "function" ? (W(!0), se.finally(() => {
                  N.current = !1, T.current && W(!1);
                }).catch(() => {
                })) : N.current = !1;
              },
              children: te
            },
            w.optionId
          );
        }) }),
        a.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: oe, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: k,
              onChange: (w) => P(w.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Bo(e) {
  const a = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(a) || a !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function zn(e, a = 0) {
  if (a >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const s = new Uint8Array(e.length), n = new Int32Array(e.length), i = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? s[++m] = 1 : e[m] === "(" ? i.push(m) : e[m] === ")" && i.length && (n[i.pop()] = m);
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
      if (v <= m + 1 || e[v + 1] !== "(" || (f = n[v + 1], f <= v + 2)) continue;
      const y = Bo(e.slice(v + 2, f)), k = zn(e.slice(m + 1, v), a + 1);
      h = y ? /* @__PURE__ */ t.jsx("a", { href: y, target: "_blank", rel: "noopener noreferrer", children: k }, m) : /* @__PURE__ */ t.jsx(c.Fragment, { children: k }, m);
    } else if (e[m] === "*") {
      const v = e[m + 1] === "*", y = m + (v ? 2 : 1), k = l[y] ?? 0;
      if (k <= y || v && e[k + 1] !== "*") continue;
      const P = zn(e.slice(y, k), a + 1);
      f = k + (v ? 1 : 0), h = v ? /* @__PURE__ */ t.jsx("strong", { children: P }, m) : /* @__PURE__ */ t.jsx("em", { children: P }, m);
    } else continue;
    g.push(e.slice(p, m), h), p = f + 1, m = f;
  }
  return g.push(e.slice(p)), g;
}
const wi = /^\s*```/, Si = /^\s*(#{1,6})\s+(.+)$/, Va = /^\s*([-*]|(\d+)\.)\s+(.+)$/, na = /^\s*>\s?/, Zs = (e) => wi.test(e) || Si.test(e) || Va.test(e) || na.test(e);
function qa(e) {
  const a = e.trim(), s = [];
  let n = 0;
  for (let i = 0; i < a.length; i++)
    a[i] === "\\" ? i++ : a[i] === "|" && (i > 0 && s.push(a.slice(n, i).trim()), n = i + 1);
  return n < a.length && s.push(a.slice(n).trim()), s;
}
function Oo(e, a) {
  if (!e.includes("|") || !a?.includes("-")) return;
  const s = qa(e), n = qa(a);
  if (!s.length || s.length !== n.length || !n.every((r) => /^:?-+:?$/.test(r))) return;
  const i = n.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Us = (e) => zn(e.replace(/\\\\|\\\|/g, (a) => a === "\\|" ? "|" : a));
function Vs(e) {
  return e.map((a, s) => /* @__PURE__ */ t.jsxs(c.Fragment, { children: [
    s > 0 && /* @__PURE__ */ t.jsx("br", {}),
    zn(a)
  ] }, s));
}
function zo({ text: e }) {
  const a = e.split(/\r\n?|\n/), s = [];
  let n = 0;
  for (; n < a.length; ) {
    const i = n, r = a[n++];
    if (!r.trim()) continue;
    const l = r.match(Si), d = r.match(Va), g = Oo(r, a[n]);
    if (wi.test(r)) {
      const p = [];
      for (; n < a.length && !/^\s*```\s*$/.test(a[n]); ) p.push(a[n++]);
      n < a.length && n++, s.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: p.join(`
`) }) }, i));
    } else if (l) {
      const p = l[1].length === 1 ? "h1" : l[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ t.jsx(p, { children: zn(l[2]) }, i));
    } else if (d) {
      const p = d[2] !== void 0, m = [d[3]];
      for (; ; ) {
        const f = a[n]?.match(Va);
        if (!f || p !== (f[2] !== void 0)) break;
        m.push(f[3]), n++;
      }
      const h = p ? "ol" : "ul";
      s.push(/* @__PURE__ */ t.jsx(h, { start: p ? Number(d[2]) : void 0, children: m.map((f, v) => /* @__PURE__ */ t.jsx("li", { children: zn(f) }, v)) }, i));
    } else if (na.test(r)) {
      const p = [r.replace(na, "")];
      for (; n < a.length && na.test(a[n]); ) p.push(a[n++].replace(na, ""));
      s.push(/* @__PURE__ */ t.jsx("blockquote", { children: Vs(p) }, i));
    } else if (g) {
      n++;
      const p = [];
      for (; n < a.length && a[n].trim() && !Zs(a[n]); )
        p.push(qa(a[n++]));
      s.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((m, h) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: g.align[h] }, children: Us(m) }, h)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: p.map((m, h) => /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((f, v) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: g.align[v] }, children: Us(m[v] ?? "") }, v)) }, h)) })
      ] }) }, i));
    } else {
      const p = [r];
      for (; n < a.length && a[n].trim() && !Zs(a[n]); ) p.push(a[n++]);
      s.push(/* @__PURE__ */ t.jsx("p", { children: Vs(p) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function Ho({
  data: e,
  defaultScopeTag: a,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: n,
  onDirectExport: i
}) {
  const { report: r } = e, [l, d] = c.useState(!1), [g, p] = c.useState(!1), [m, h] = c.useState(
    e.contactSheetPreviewDataUrl
  ), [f, v] = c.useState(!1), [y, k] = c.useState(null), P = m ?? e.contactSheetPreviewDataUrl, z = async () => {
    const T = !l;
    if (d(T), k(null), T && !P && s && (e.videoPath || e.contactSheetPngPath)) {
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
  }, C = r.gradeTier === "S" ? "ovs-tier-s" : r.gradeTier === "A" ? "ovs-tier-a" : r.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", Z = r.purityHardGatePassed ? r.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${r.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", D = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${C}`,
                "data-testid": "aesthetic-grade-tier",
                children: r.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              r.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: Z })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            r.round
          ] })
        ] }),
        r.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: r.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Xi.map((T) => {
          const N = Gi[T], E = r.dimensions[T];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${E.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: N.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  E.earnedPoints,
                  "/",
                  E.maxPoints
                ] })
              ]
            },
            T
          );
        }) }),
        r.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: r.purityViolationReasonsZh.map((T, N) => /* @__PURE__ */ t.jsx("li", { children: T }, N)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": l,
              onClick: () => void z(),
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
              onClick: () => p((T) => !T),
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
              P ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: P,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !f && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: D ? `已生成本地 1920x1080 接触表（${D}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        n && /* @__PURE__ */ t.jsx(
          ur,
          {
            open: g,
            report: r,
            defaultScopeTag: e.scopeTag ?? a,
            onClose: () => p(!1),
            onSubmitTasteCorrection: n
          }
        )
      ]
    }
  );
}
function Wo({
  data: e,
  onStartShoot: a,
  onSwitchLook: s
}) {
  const n = e.lutLabel ?? e.lutId, i = [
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
        (n || i || e.budgetLabel) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-treatment-meta", children: [
          n && /* @__PURE__ */ t.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-lut", children: [
            "影调：",
            n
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
              onClick: () => a?.(e),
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
  return e.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function Mi(e, a) {
  if (!(e === void 0 || a === void 0 || !Number.isFinite(e) || !Number.isFinite(a) || e < 0 || a < e))
    return Math.floor((a - e) / 1e3);
}
const Uo = c.memo(function({
  startedAtMs: a
}) {
  const [s, n] = c.useState(Date.now);
  c.useEffect(() => {
    n(Date.now());
    const r = setInterval(() => n(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [a]);
  const i = Mi(a, Math.max(s, a));
  return i !== void 0 ? /* @__PURE__ */ t.jsx(t.Fragment, { children: ` · ${i}s` }) : null;
});
function Vo({ messageId: e, steps: a, live: s }) {
  const n = c.useRef(null);
  return c.useEffect(() => {
    s && n.current && (n.current.scrollTop = n.current.scrollHeight);
  }, [s, a]), /* @__PURE__ */ t.jsx("ul", { ref: n, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: a.map((i) => /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
    /* @__PURE__ */ t.jsxs("div", { children: [
      i.label,
      " ",
      i.toolName && i.toolName !== i.label && /* @__PURE__ */ t.jsx("code", { children: i.toolName }),
      i.detail && i.detail !== i.label && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail", children: i.detail })
    ] })
  ] }, i.stepId)) });
}
function qo(e, a) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, l]) => l > 1 ? `${r} ×${l}` : r).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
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
  locale: a,
  demoBusy: s,
  demoStatusMessage: n,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: l,
  activeCompareCandidateId: d = null,
  guardrailMessage: g,
  permissionMode: p = "ask_before_generating",
  budgetGuard: m = tr,
  costLedger: h = [],
  vaultRecords: f = [],
  onRefreshProviderBalance: v,
  activeExecutionPlan: y = null,
  pendingNeedsMeCards: k = [],
  conflictSessions: P = [],
  autoApprovePolicy: z,
  conflictAuditLog: C = [],
  rolledBackAuditIds: Z = [],
  initialCostLedgerOpen: D = !1,
  roomTitle: T = null,
  roomMode: N = "local_builtin_studio",
  orcaGroupTitle: E,
  orcaConnected: W = !1,
  discoveredBots: K,
  defaultResponderBotId: S = "director-bot",
  roomMessages: B = [],
  harnessManifest: R,
  continueInOrcaNote: oe = null,
  orcaDispatchFeedback: O,
  projectName: q = "未命名工程",
  environments: $ = [],
  activeEnvironmentId: Y = "local",
  onSelectEnvironment: w,
  installedEngines: ae = [],
  loadingEngines: X = !1,
  engineModels: te = [],
  loadingModels: le = !1,
  selectedAgentId: se = null,
  selectedModelId: je = null,
  selectedEffort: U = null,
  onSelectEngine: be,
  onSelectModel: we,
  onSelectEffort: Gt,
  memberSessions: ge = [],
  activeSessionId: Wt = null,
  loadingSessions: mn = !1,
  onOpenSessionsPopover: hn,
  onSelectSession: _t,
  onCreateNewSession: tn,
  onRenameSession: jt,
  mentionOnlyMode: kt = !1,
  onToggleMentionOnlyMode: Zt,
  onSteerNowMessage: qe,
  onResolveRuntimeApproval: et,
  onRecoverFailedMessage: Be,
  onOpenRoleSoulEditor: Oe,
  queuedFollowUps: tt = [],
  nativeFollowUp: Tt = !1,
  canRetryOrcaReply: Ae,
  onRetryOrcaReply: wt,
  canUndoChatActions: Yt,
  onUndoChatActions: In,
  onAdoptChatActions: Hn,
  onConfirmChatMedia: pn,
  onConfirmAllChatMedia: $e,
  teamLiveStatus: Ut = [],
  initialTeamMenuOpen: nn = !1,
  initialMoreMenuOpen: pe = !1,
  initialMembersPopoverOpen: fn = !1,
  onSetDefaultResponderBotId: ft,
  onOpenManageBotsDrawer: St,
  onOpenImportOrcaGroupWizard: nt,
  onOpenCreateTeamTemplateWizard: at,
  onRetryOrcaDispatch: ot,
  onPickAttachments: _e,
  onDropAttachments: bt,
  onSendRoomMessage: st,
  onInterruptTurn: Ke,
  onQueueFollowUp: ue,
  onRunFourBotDemo: Mt,
  onSendInstruction: ve,
  onAcceptPatch: Wn,
  onRetryPatch: Vt,
  onRejectPatch: qt,
  onToggleComparePatch: an,
  onPromoteTakeProposal: Xe,
  onChangePermissionMode: Kt,
  onUpdateBudgetCap: sn,
  onSelectNeedsMeOption: gt,
  onFreeformNeedsMeReply: Dt,
  onToggleSplitCompareCandidate: Ft,
  onToggleAutoApprovePolicy: At,
  onRollbackConflictAudit: Pt,
  shotRoutingPreview: ze = null,
  onOpenModelSettings: it,
  virtualGroupRelayStatus: xe = null,
  onStopTeamCollaboration: Pe,
  defaultAestheticScopeTag: Jt,
  onLoadContactSheetPreview: bn,
  onSubmitTasteCorrection: gn,
  onDirectExportFromAesthetic: vn,
  hostAdapter: Qt,
  onProviderNeedsMeCard: ct,
  onApproveUniversalProviderBudget: xn,
  onRejectUniversalProviderBudget: jn,
  onUpsertNeedsMeCard: Lt,
  onDismissNeedsMeCard: Q,
  disableProviderNeedsMeSubscription: lt = !1,
  pendingNeedsMeDecisionIds: Zn,
  onResumeApprovedProviderTurn: Tn
}) {
  const rn = c.useRef(0);
  c.useEffect(() => {
    rn.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = rn.current);
  });
  const [Et, fe] = c.useState(""), [Bt, u] = c.useState(nn), [I, M] = c.useState(pe), [L, ee] = c.useState(
    fn
  ), [H, V] = c.useState(D), [j, J] = c.useState(!1), [Ne, De] = c.useState(!1), [Ge, dt] = c.useState(!1), [Te, Ee] = c.useState(!1), [Me, ut] = c.useState({}), [F, G] = c.useState([]), [Ce, He] = c.useState(null), [Ot, vt] = c.useState(!1), [Ye, Re] = c.useState(!1), [Je, Xt] = c.useState(!1), [xt, We] = c.useState(null), [Ie, Se] = c.useState(), [Ze, on] = c.useState(-1), [cn, yn] = c.useState([]), en = c.useRef(), [oa, Na] = c.useState({}), [ca, En] = c.useState([]), [Ca, Rt] = c.useState(null), [Un, ka] = c.useState({}), mt = c.useRef(/* @__PURE__ */ new Set()), [wa, b] = c.useState(() => /* @__PURE__ */ new Set()), _ = c.useRef(Lt);
  _.current = Lt;
  const re = lt ? void 0 : Qt?.onProviderNeedsMeCard ?? ct;
  c.useEffect(() => {
    if (!re) return;
    const o = re((x) => {
      if (_.current) {
        _.current(x);
        return;
      }
      En((A) => {
        const ie = A.findIndex((he) => he.decisionId === x.decisionId);
        return ie >= 0 ? A.map((he, ye) => ye === ie ? x : he) : [...A, x];
      });
    });
    return () => {
      o?.();
    };
  }, [re]);
  const ne = c.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const x of k)
      o.set(x.decisionId, x);
    for (const x of ca)
      o.has(x.decisionId) || o.set(x.decisionId, x);
    return Array.from(o.values());
  }, [k, ca]), de = async (o, x, A) => {
    if (mt.current.has(o.decisionId))
      return;
    if (Rt(null), gt) {
      mt.current.add(o.decisionId), b(new Set(mt.current));
      try {
        await gt(o, x, A);
      } finally {
        mt.current.delete(o.decisionId), b(new Set(mt.current));
      }
      return;
    }
    if (!o.providerBudgetRequest) return;
    const ie = o.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const he = Qt?.rejectUniversalProviderBudget ?? jn;
      mt.current.add(o.decisionId), b(new Set(mt.current));
      try {
        he && await Promise.resolve(he({ decisionId: o.decisionId })).catch(
          () => {
          }
        );
      } finally {
        mt.current.delete(o.decisionId), b(new Set(mt.current)), En(
          (ye) => ye.filter((ht) => ht.decisionId !== o.decisionId)
        ), Q?.(o.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const he = Qt?.approveUniversalProviderBudget ?? xn;
      if (!he) {
        Rt(
          a === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const ye = x.payload?.maxBudgetCeilingUsd, ht = typeof ye == "number" && Number.isFinite(ye) && ye > 0 ? ye : ie.recommendedCeilingUsd;
      mt.current.add(o.decisionId), b(new Set(mt.current));
      try {
        const Nt = await he({
          projectId: ie.projectId,
          providerId: ie.providerId,
          modelId: ie.modelId,
          inputSha256: ie.inputSha256,
          maxBudgetCeilingUsd: ht,
          decisionId: o.decisionId
        });
        if (!Nt.ok) {
          Rt(Nt.messageZh);
          return;
        }
        En((fa) => fa.filter((ea) => ea.decisionId !== o.decisionId)), Q?.(o.decisionId), Tn?.({
          card: o,
          approvalToken: Nt.approvalToken,
          maxBudgetCeilingUsd: Nt.maxBudgetCeilingUsd
        }), st?.({
          content: `已批准 ${ie.modelId} 单次预算上限 $${Nt.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${Nt.approvalToken} 继续执行。`
        });
      } catch (Nt) {
        Rt(
          Nt instanceof Error ? Nt.message : a === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        mt.current.delete(o.decisionId), b(new Set(mt.current));
      }
    }
  }, Le = c.useRef(null), Ue = c.useRef(null), rt = c.useRef(null), Fe = c.useRef(null), yt = c.useRef(!0), zt = c.useRef(0), Ve = c.useRef(null), la = c.useRef(null), da = Yi(h);
  c.useEffect(() => {
    const o = Fe.current;
    o && yt.current && o.scrollTo({ top: o.scrollHeight, behavior: "smooth" });
  }, [B]), c.useEffect(() => {
    const o = Fe.current;
    if (!o || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      yt.current && (o.scrollTop = o.scrollHeight);
    });
    return x.observe(o), () => x.disconnect();
  }, []);
  const Sa = K?.filter((o) => o.origin === "orca_real_bot") ?? [], Rn = N === "orca_linked_group" ? Sa.filter(vs) : [], $n = Rn.length > 0 ? Rn : Ji(S), as = Ie?.query ?? "", ss = Rn.filter(({ displayName: o }) => o.toLowerCase().includes(as)), is = /* @__PURE__ */ new Set([...cn, ...[...B].reverse().flatMap((o) => o.senderType === "bot" ? [o.senderId] : o.mentions)]), rs = [
    ...Qi.some((o) => o.includes(as)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(is).flatMap((o) => ss.filter(({ botId: x }) => x === o))
  ], os = ss.filter(({ botId: o }) => !is.has(o)), _n = [...rs, ...os], Vn = !!(Ie && _n.length);
  c.useEffect(() => {
    if (en.current === void 0 || !Ve.current) return;
    const o = en.current;
    en.current = void 0, Ve.current.focus(), Ve.current.setSelectionRange(o, o);
  }, [Et]);
  const qn = Rn.filter((o) => !o.paused).length, Dn = Rn.length > 0 ? "orca_linked_group" : "local_builtin_studio", cs = Dn === "local_builtin_studio" && Sa.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Sa.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: nt, children: "导入已有团队" })
  ] }), Kn = $n.find((o) => o.botId === S) ?? $n[0] ?? null, Xn = R ?? er({
    roomMode: Dn,
    orcaConnected: W,
    linkedBotCount: qn
  }), Fn = [...B].reverse().find(
    (o) => o.turnTrace && (o.turnTrace.state === "working" || o.turnTrace.state === "thinking" || o.turnTrace.state === "queued")
  ), Nn = () => {
    u(!1), M(!1), ee(!1);
  }, Qe = () => {
    Se(void 0), Re(!1), Xt(!1), V(!1), J(!1), De(!1), dt(!1), Ee(!1);
  }, ls = Bt || I || L || Vn || Ye || Je || H || j || Ne || Ge || Te;
  c.useEffect(() => {
    if (!ls) return;
    const o = (A) => {
      A.key === "Escape" && (Nn(), Qe());
    }, x = (A) => {
      const ie = A.target;
      if (ie instanceof Node) {
        if (!Le.current?.contains(ie)) {
          Nn(), Qe();
          return;
        }
        Ue.current?.contains(ie) || Nn(), rt.current?.contains(ie) || Qe();
      }
    };
    return document.addEventListener("keydown", o), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", o), document.removeEventListener("mousedown", x);
    };
  }, [ls]);
  const Ri = (o) => {
    o && (o.style.height = "auto", o.style.height = `${Math.min(120, Math.max(40, o.scrollHeight))}px`);
  }, Ma = (o, x) => {
    const A = o.slice(0, x), ie = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(A), he = ie?.[1]?.toLowerCase();
    if (he === void 0 || he.includes(" ") && !Rn.some(({ displayName: Nt }) => Nt.toLowerCase().startsWith(he))) {
      Se(void 0);
      return;
    }
    const ye = x - (ie?.[1]?.length ?? 0) - 1, ht = o[ye - 1];
    if (ht && /[._%+@-]/.test(ht)) {
      Se(void 0);
      return;
    }
    Ie?.start === ye && Ie.end === x && Ie.query === he || (Se({ start: ye, end: x, query: he }), on(-1), Xt(!1), V(!1));
  }, $i = (o, x) => {
    fe(o), o.startsWith("/") ? (Re(!0), Se(void 0), Xt(!1), V(!1)) : (Re(!1), Ma(o, x));
  }, Ia = async (o) => {
    He(null);
    try {
      const x = await o();
      G((A) => [...new Map(
        [...A, ...x].map((ie) => [ie.filePath, ie])
      ).values()].slice(0, 16));
    } catch (x) {
      He(x instanceof Error ? x.message : String(x));
    }
  }, ds = (o) => Ia(
    async () => o.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: ar(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), _i = (o) => {
    o.preventDefault(), vt(!1);
    const x = Array.from(o.dataTransfer.files);
    x.length && (bt ? Ia(() => bt(x)) : ds(x));
  }, ua = (o = "idle") => {
    const x = Et.trim();
    if (!(!x && F.length === 0)) {
      if (o === "steer_now" && qe) {
        qe({
          content: x,
          ...F.length > 0 ? { attachments: F } : {},
          ...xt ? { selectedSkillId: xt } : {}
        }), fe(""), G([]), We(null), Qe(), Ve.current && (Ve.current.style.height = "auto");
        return;
      }
      if (o === "queue" && !Tt && ue) {
        ue(x), fe(""), We(null), Ve.current && (Ve.current.style.height = "auto");
        return;
      }
      st ? st({
        content: x,
        ...F.length > 0 ? { attachments: F } : {},
        ...xt ? { selectedSkillId: xt } : {}
      }) : ve(x), fe(""), G([]), We(null), Qe(), Ve.current && (Ve.current.style.height = "auto");
    }
  }, Di = (o) => {
    o.preventDefault(), ua(Fn ? "queue" : "idle");
  }, Fi = (o) => {
    if (!o.nativeEvent.isComposing) {
      if (Vn) {
        if (o.key === "Escape") {
          o.preventDefault(), Se(void 0);
          return;
        }
        if (o.key === "ArrowDown" || o.key === "ArrowUp") {
          o.preventDefault();
          const x = _n.length, A = Ze < 0 ? o.key === "ArrowDown" ? 0 : x - 1 : (Ze + (o.key === "ArrowDown" ? 1 : -1) + x) % x;
          on(A), document.getElementById(`mention-option-${_n[A]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (o.key === "Enter" && !o.shiftKey || o.key === "Tab") {
          o.preventDefault();
          const x = _n[Math.max(Ze, 0)];
          x && us(x);
          return;
        }
      }
      o.key === "Enter" && !o.shiftKey && !o.nativeEvent.isComposing && (o.preventDefault(), ua(Fn ? "queue" : "idle"));
    }
  }, us = (o) => {
    if (!Ie) return;
    const x = `@${o.displayName} `, A = Et.slice(Ie.end).replace(/^ +/, "");
    en.current = Ie.start + x.length, fe(Et.slice(0, Ie.start) + x + A), o.botId !== "everyone" && yn((ie) => [o.botId, ...ie.filter((he) => he !== o.botId)]), Se(void 0);
  }, Ai = (o) => {
    Na((x) => ({
      ...x,
      [o]: !x[o]
    }));
  }, ln = Kn ? Kn.displayName : "分镜导演", ja = ae.find((o) => o.agentId === se) ?? ae.find((o) => o.isDefault) ?? ae[0] ?? null, Cn = te.find((o) => o.modelId === je) ?? te.find((o) => o.isDefault) ?? te[0] ?? null, Pi = $.find((o) => o.id === Y) ?? $[0] ?? { label: "本机" }, ma = ge.find((o) => o.sessionId === Wt) ?? null, ha = W && ae.length > 0, ms = ha ? [
    ja?.displayName ?? ja?.agentId,
    Cn?.label ?? Cn?.modelId,
    Cn && Cn.effortsKnown !== !1 && Cn.efforts.length > 0 ? U ?? Cn.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", hs = new Map(Ut.map((o) => [o.botId, o])), Li = Ut.filter(({ state: o }) => o === "working").length, Gn = Xn.mcpServers[0], Ta = T?.trim() || (a === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Yn = Dn === "orca_linked_group" ? `${qn} 位真实 Bot 已连接 · ${Li} 位工作中 · 默认负责人：${ln}` : `本地协作模式 · 默认负责人：${ln}（连接 Orca 后可切换真实团队）`, Bi = new Set(Z), Jn = [...C].reverse().find((o) => !Bi.has(o.auditId)), Oi = i.length > 0 || r.length > 0, ps = B.length > 0 || ne.length > 0 || !!(ze && ze.length > 0) || !!(Jn && Pt), pa = m.projectCostCapUsd <= 0 || m.runCostCapUsd <= 0, Qn = pa ? a === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${da.toFixed(2)}/$${Yo(
    m.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: Le,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Dn,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: Ue,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${qn > 0 && W ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": qn > 0 && W ? "green" : "muted",
                    title: E ? `${E} · ${Yn}` : Yn,
                    "aria-label": E ? `${E} · ${Yn}` : Yn
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": E ? !0 : void 0, title: E ?? Ta, children: E ? `Orca Group · ${E}` : Ta }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": L,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${ln}）`,
                    onClick: () => {
                      const o = !L;
                      Nn(), ee(o);
                    },
                    children: [
                      Dn === "local_builtin_studio" ? "内置预览 · " : "",
                      $n.length,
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
                    className: `ovs-header-icon-btn ${Bt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Bt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !Bt;
                      Nn(), u(o);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${I ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": I,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !I;
                      Nn(), M(o);
                    },
                    children: "···"
                  }
                )
              ] }),
              L && /* @__PURE__ */ t.jsxs(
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
                        ln,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: Dn === "orca_linked_group" ? `${qn} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    $n.map((o) => {
                      const x = o.botId === Kn?.botId, A = W && o.origin === "orca_real_bot" && vs(o) && !o.paused, ie = hs.get(o.botId), he = ie?.state === "waiting" ? "dot-warn" : ie?.state === "offline" ? "dot-muted" : A ? "dot-ok" : o.paused ? "dot-warn" : "dot-muted";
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
                                  className: `aio-status-dot ${he}`,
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
                                  ft?.(o.botId), ee(!1);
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
              Bt && /* @__PURE__ */ t.jsxs(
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
                          u(!1), nt?.();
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
                          u(!1), at?.();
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
                          u(!1), St?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Oe && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          u(!1), Oe(Kn?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    Gn && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Gn.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: Gn.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              I && /* @__PURE__ */ t.jsxs(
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
                          M(!1), Mt("brand-15s-flagship");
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
                          M(!1), Mt("tech-unboxing-15s");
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
                          M(!1), Mt("mood-color-demo");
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
                          M(!1), Qe(), V((o) => !o);
                        },
                        children: [
                          "费用账本（",
                          Qn,
                          "）"
                        ]
                      }
                    ),
                    it && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          M(!1), it();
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
        Ut.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: $n.map(({ botId: o, displayName: x }) => {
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
        xe && !xe.cancelled && (xe.activeRelays.length > 0 || xe.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                a === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, xe.hopCount)}/${xe.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, xe.hopCount)}/${xe.maxHops})`,
                xe.queuedTargets.length > 0 && (a === "zh-CN" ? ` · 排队 ${xe.queuedTargets.length} 项` : ` · ${xe.queuedTargets.length} queued`)
              ] }),
              Pe && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Pe,
                  children: a === "zh-CN" ? "一键停止团队协作" : "Stop team collaboration"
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
            ref: Fe,
            onScroll: ({ currentTarget: o }) => {
              o.scrollHeight - o.scrollTop - o.clientHeight <= 64 ? yt.current = !0 : o.scrollTop < zt.current && (yt.current = !1), zt.current = o.scrollTop;
            },
            onClick: Nn,
            children: [
              E && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: a === "zh-CN" ? `已接入 Orca 协作群「${E}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${E}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              oe && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: oe
                }
              ),
              n && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: n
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
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: a === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                cs,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: Ko.map((o) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      st ? st({ content: o }) : ve(o);
                    },
                    children: o
                  },
                  o
                )) })
              ] }),
              B.map((o) => {
                const x = o.turnTrace, A = x?.actionExecution, ie = O?.[o.messageId], he = !!oa[o.messageId], ye = x?.state === "working", ht = x?.activitySteps?.length ? x.activitySteps : x ? Zo(x) : [], Nt = [...ht].reverse().find((ce) => ce.kind === "tool" && ce.state === "running"), fa = [...ht].reverse().find((ce) => ce.kind === "assistant_note"), ea = ye && x.agentStatusDetail === "waiting_approval", zi = ye ? void 0 : Mi(x?.startedAtMs, x?.completedAtMs), Hi = ea ? "等待确认中" : Nt ? `正在执行：${Nt.label}` : "思考中", Wi = !ye || o.content !== fa?.label && o.content !== fa?.detail && !(x.orcaChatId && ht.length && o.content.startsWith("已发送给「"));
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
                        Hi,
                        ht.length > 0 && ` · ${ht.length} 步`,
                        x?.startedAtMs !== void 0 && /* @__PURE__ */ t.jsx(Uo, { startedAtMs: x.startedAtMs })
                      ] }),
                      ht.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !ye && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${o.messageId}`,
                            "aria-expanded": he,
                            onClick: () => Ai(o.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: he ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: qo(ht, zi) })
                            ]
                          }
                        ),
                        (ye || he) && /* @__PURE__ */ t.jsx(Vo, { messageId: o.messageId, steps: ht, live: ye })
                      ] }),
                      Wi && (o.senderType === "bot" && (x?.state === "done" || !x) ? mr(o.content).map((ce, pt) => {
                        if (ce.kind === "treatment") {
                          const dn = (An) => {
                            st ? st({ content: An }) : ve(An);
                          };
                          return /* @__PURE__ */ t.jsx(
                            Wo,
                            {
                              data: ce.data,
                              onStartShoot: (An) => dn(`按视觉方案「${An.title}」立即按此开拍执行`),
                              onSwitchLook: (An) => dn(`保留「${An.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${o.messageId}_t_${pt}`
                          );
                        }
                        return ce.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          Ho,
                          {
                            data: ce.data,
                            defaultScopeTag: Jt,
                            onLoadContactSheetPreview: bn,
                            onSubmitTasteCorrection: gn,
                            onDirectExport: vn
                          },
                          `${o.messageId}_r_${pt}`
                        ) : /* @__PURE__ */ t.jsx(zo, { text: ce.text }, `${o.messageId}_m_${pt}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: o.content })),
                      A && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: A.summaryZh }),
                        A.status === "applied" && Yt?.(A.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => In?.(o.messageId), children: "撤销" }),
                        A.pendingActions?.some((ce) => ce.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Hn?.(o.messageId), children: "采纳到时间轴" }),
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
                                checked: !!Un[o.messageId],
                                onChange: (ce) => {
                                  const pt = ce.currentTarget.checked;
                                  ka((dn) => ({ ...dn, [o.messageId]: pt }));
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
                              disabled: !$e,
                              onClick: () => $e?.(o.messageId, !!Un[o.messageId]),
                              children: `全部上轨（共 ${A.pendingMediaAuthorizations.length} 项）`
                            }
                          )
                        ] }),
                        A.pendingMediaAuthorizations?.map((ce) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (pt) => {
                              pt.preventDefault(), pn?.(o.messageId, ce.requestId, new FormData(pt.currentTarget).has("directory"));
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
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !pn, children: "确认授权并导入时间轴" })
                            ]
                          },
                          ce.requestId
                        )),
                        A.pendingActions?.map((ce, pt) => ce.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          ce.prompt
                        ] }, pt))
                      ] }),
                      o.senderType === "system" && o.content === nr && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: nt,
                          children: "导入已有团队"
                        }
                      ),
                      (o.orcaChatId ?? x?.orcaChatId) && (ea || x?.state === "blocked" && Ae?.(o.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        ea && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${o.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: Me[o.messageId] ?? "",
                                onChange: (ce) => {
                                  const pt = ce.target.value;
                                  ut((dn) => ({ ...dn, [o.messageId]: pt }));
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
                                  const ce = o.orcaChatId ?? x?.orcaChatId ?? "", pt = (Me[o.messageId] ?? "").trim() || "同意继续";
                                  et && ce ? et({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? Y,
                                    sessionId: ce,
                                    replyText: pt
                                  }) : st && st({ content: pt }), ut((dn) => ({ ...dn, [o.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && Ae?.(o.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => wt?.(o.messageId),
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
                                Be ? Be(o, { kind: "retry", labelZh: "一键重试投递" }) : ot?.(o);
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
                                Be ? Be(o, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : ot?.(o);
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
                                Be ? Be(o, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Qe(), dt(!0));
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
                          onClick: () => Ke?.(o.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  o.messageId
                );
              }),
              ze && ze.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        ze.reduce((o, x) => o + x.estimatedCostUsd, 0).toFixed(2),
                        ze.some((o) => o.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: ze.map((o, x) => {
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
                                children: A ? "本地动效 / AE · $0.00" : `${o.selectedModelIds.map((ie) => va(ie)).join(" + ")} · $${o.estimatedCostUsd.toFixed(2)}`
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
                const x = o.conflictId ? P.find(
                  (ie) => ie.conflictId === o.conflictId
                ) ?? null : null, A = (o.planId && y?.planId === o.planId, y);
                return /* @__PURE__ */ t.jsx(
                  Lo,
                  {
                    locale: a,
                    card: o,
                    activePlan: A,
                    conflictSession: x,
                    autoApprovePolicy: z,
                    conflictAuditLog: C,
                    rolledBackAuditIds: Z,
                    activeCompareCandidateId: d,
                    errorMessage: o.providerBudgetRequest ? Ca ?? g : null,
                    actionPending: !!(Zn?.has(o.decisionId) || wa.has(o.decisionId)),
                    onSelectOption: (ie, he, ye) => de(ie, he, ye),
                    onFreeformReply: (ie, he) => Dt?.(ie, he),
                    onToggleSplitComparePatch: Ft,
                    onToggleAutoApprovePolicy: At,
                    onRollbackConflictAudit: Pt
                  },
                  o.decisionId
                );
              }) }),
              Jn && Pt && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Jn.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Jn.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Pt(Jn.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              ps && Oi && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: a === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((o) => {
                    const x = Go(o.authorBotId), A = l === o.patchId;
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
                                onClick: () => Wn(o.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${A ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${o.patchId}`,
                                onClick: () => an(o.patchId),
                                children: A ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${o.patchId}`,
                                onClick: () => Vt(o.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${o.patchId}`,
                                onClick: () => qt(o.patchId),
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
                            onClick: () => Xe(o.clipId, o.takeId),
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
            ref: rt,
            className: `ovs-composer-dock${Ot ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Di,
            onDragOver: (o) => {
              o.dataTransfer.types.includes("Files") && (o.preventDefault(), vt(!0));
            },
            onDragLeave: (o) => {
              (!(o.relatedTarget instanceof Node) || !o.currentTarget.contains(o.relatedTarget)) && vt(!1);
            },
            onDrop: _i,
            children: [
              /* @__PURE__ */ t.jsx(
                hr,
                {
                  open: H,
                  locale: a,
                  permissionMode: p,
                  budgetGuard: m,
                  projectSpentUsd: da,
                  costLedger: h,
                  vaultRecords: f,
                  onRefreshProviderBalance: v,
                  onChangePermissionMode: Kt,
                  onUpdateBudgetCap: sn,
                  onOpenModelSettings: it
                }
              ),
              /* @__PURE__ */ t.jsx(
                pr,
                {
                  open: j,
                  locale: a,
                  onPickAttachment: () => {
                    Qe(), _e ? Ia(_e) : la.current?.click();
                  },
                  onTriggerMention: () => {
                    const o = Ve.current;
                    if (Qe(), !o) return;
                    o.focus();
                    const { selectionStart: x, selectionEnd: A } = o, ie = Et.slice(0, x), he = ie + (ie && !/[\s\p{P}]$/u.test(ie) ? " @" : "@"), ye = he + Et.slice(A);
                    en.current = he.length, fe(ye), Ma(ye, he.length);
                  },
                  onTriggerSlash: () => {
                    Qe(), Re(!0);
                  },
                  onTriggerSkills: () => {
                    Qe(), Xt(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                fr,
                {
                  open: Ne,
                  locale: a,
                  members: $n,
                  defaultResponderBotId: Kn?.botId ?? null,
                  mentionOnly: kt,
                  onSelectResponder: (o) => {
                    Zt?.(!1), ft?.(o), De(!1);
                  },
                  onSelectMentionOnly: () => {
                    Zt?.(!0), De(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                br,
                {
                  open: Ge,
                  locale: a,
                  orcaConnected: W,
                  loadingEngines: X,
                  loadingModels: le,
                  engines: ae,
                  models: te,
                  selectedAgentId: ja?.agentId ?? null,
                  selectedModelId: Cn?.modelId ?? null,
                  selectedEffort: U,
                  hasActiveSession: !!(Wt || B.some((o) => o.orcaChatId || o.turnTrace?.orcaChatId)),
                  onSelectEngine: (o) => be?.(o),
                  onSelectModel: (o, x) => {
                    we?.(o, x), dt(!1);
                  },
                  onSelectEffort: (o) => {
                    Gt?.(o), dt(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                gr,
                {
                  open: Te,
                  locale: a,
                  memberName: ln,
                  environments: $,
                  activeEnvironmentId: Y,
                  sessions: ge,
                  activeSessionId: Wt,
                  loading: mn,
                  onClose: () => Ee(!1),
                  onSelectEnvironment: w,
                  onSelectSession: (o) => {
                    _t?.(o), Ee(!1);
                  },
                  onCreateNewSession: () => {
                    tn?.(), Ee(!1);
                  },
                  onRenameSession: (o, x) => jt?.(o, x)
                }
              ),
              !_e && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: la,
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
              Ce && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                Ce
              ] }),
              Vn && /* @__PURE__ */ t.jsx(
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
                        "aria-selected": _n[Math.max(Ze, 0)]?.botId === A.botId,
                        onMouseDown: (he) => he.preventDefault(),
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
              Ye && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Xn.slashCommands.map((o) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${o.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${o.command.slice(1)}`,
                      disabled: !o.available,
                      onClick: () => {
                        fe(`${o.command} `), Re(!1);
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
              Je && (() => {
                const o = Xn.installedSkills.filter(
                  (A) => A.category !== "director" && !xs(A.skillId)
                ), x = Xn.installedSkills.filter(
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
                                  fe(A.triggerPromptZh), We(null), Xt(!1);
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
                                  fe(A.triggerPromptZh), We(A.skillId), Xt(!1);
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
                xt && (() => {
                  const o = Xn.installedSkills.find(
                    (x) => x.skillId === xt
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
                              o?.labelZh ?? xt
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => We(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                F.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: F.map((o) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => G(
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
                tt.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      tt.length,
                      "）：",
                      tt[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: Ve,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${ln}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: a === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Et,
                    "aria-autocomplete": "list",
                    "aria-controls": Vn ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Vn && Ze >= 0 ? `mention-option-${_n[Ze]?.botId}` : void 0,
                    onChange: (o) => {
                      $i(o.target.value, o.target.selectionStart), Ri(o.target);
                    },
                    onSelect: (o) => {
                      const x = o.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Ma(x.value, x.selectionStart) : Se(void 0);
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
                            className: `ovs-composer-icon-btn ${j ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": j,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const o = !j;
                              Qe(), J(o);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Ne ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": a === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Ne,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const o = !Ne;
                              Qe(), De(o);
                            },
                            children: a === "zh-CN" ? `回复：${kt ? "仅 @" : ln} ▾` : `Replies: ${kt ? "Mentions" : ln} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${pa ? "ovs-composer-budget-local" : ""} ${H ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": p,
                            "data-local-only": pa ? "true" : "false",
                            "aria-label": a === "zh-CN" ? `执行护栏与预算：${Qn}` : `Guardrail & budget: ${Qn}`,
                            "aria-expanded": H,
                            title: pa ? a === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${m.runCostCapUsd.toFixed(2)} · 工程 ${Qn}）`,
                            onClick: () => {
                              const o = !H;
                              Qe(), V(o);
                            },
                            children: [
                              "🛡 ",
                              Qn
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Ge ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !ha,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ge,
                            title: ms,
                            onClick: () => {
                              if (!ha) return;
                              const o = !Ge;
                              Qe(), dt(o);
                            },
                            children: [
                              ms,
                              ha ? " ▾" : ""
                            ]
                          }
                        ),
                        Fn ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Fn.turnTrace?.workerLinks?.length || !Fn.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Ke?.(Fn.messageId),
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
                              onClick: () => ua("queue"),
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
                              onClick: () => ua("steer_now"),
                              children: "⚡"
                            }
                          )
                        ] }) : /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "submit",
                            className: "ovs-composer-send-btn ovs-composer-circle-btn",
                            "data-testid": "bot-chat-send-btn",
                            "aria-label": a === "zh-CN" ? "发送" : "Send",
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
                        "aria-expanded": Te,
                        onClick: () => {
                          const o = !Te;
                          Qe(), o && hn?.(), Ee(o);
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
                        "aria-expanded": Te,
                        onClick: () => {
                          const o = !Te;
                          Qe(), o && hn?.(), Ee(o);
                        },
                        children: [
                          "👥 ",
                          E || q || Ta,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: ma ? ma.title : Yn,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Gn?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: ma ? ma.title : Gn?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
}), ts = 0.25, ns = 4, Ba = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Ks = [0.5, 1, 1.5, 2, 3], Jo = 960, Qo = 540, Ii = 480, ji = 270, Xs = Ii, Gs = ji, Ti = 4;
function ec(e) {
  if (!e) return !0;
  if (e.domainMin[0] !== 0 || e.domainMin[1] !== 0 || e.domainMin[2] !== 0 || e.domainMax[0] !== 1 || e.domainMax[1] !== 1 || e.domainMax[2] !== 1)
    return !1;
  const a = e.size, s = Math.max(1, a - 1);
  let n = 0;
  for (let i = 0; i < a; i++)
    for (let r = 0; r < a; r++)
      for (let l = 0; l < a; l++)
        if (Math.abs((e.data[n++] ?? 0) - l / s) > 1e-4 || Math.abs((e.data[n++] ?? 0) - r / s) > 1e-4 || Math.abs((e.data[n++] ?? 0) - i / s) > 1e-4)
          return !1;
  return !0;
}
function tc(e, a) {
  if (!e) return !0;
  for (const s of e.nodes)
    if (s.enabled)
      switch (s.kind) {
        case "input":
        case "output":
          break;
        case "color_grade": {
          const n = s.params;
          if (n.exposure !== 0 || n.contrast !== 1 || n.saturation !== 1 || n.temperature !== 0 || n.tint !== 0 || n.highlights !== 0 || n.shadows !== 0 || n.lift[0] !== 0 || n.lift[1] !== 0 || n.lift[2] !== 0 || n.gamma[0] !== 1 || n.gamma[1] !== 1 || n.gamma[2] !== 1 || n.gain[0] !== 1 || n.gain[1] !== 1 || n.gain[2] !== 1)
            return !1;
          break;
        }
        case "lut_3d": {
          if (s.params.lutId !== null && s.params.intensity > 0) {
            const n = a.find((i) => i.id === s.params.lutId);
            if (!ec(n)) return !1;
          }
          break;
        }
        case "transform": {
          const n = s.params;
          if (n.translateX !== 0 || n.translateY !== 0 || n.scaleX !== 1 || n.scaleY !== 1 || n.rotationDeg !== 0 || n.opacity !== 1)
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
function nc(e, a, s = Ti) {
  const n = [], i = a + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !$t(r)))
      for (const l of r.clips) {
        if (!l.enabled || l.mediaRef.kind === "missing" || l.mediaRef.kind === "image" || l.metadata?.storyboard === !0)
          continue;
        const d = me(l.timelineStart);
        d > a && d <= i && n.push({
          pinId: `${r.id}:${l.id}`,
          uri: l.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, me(l.sourceRange.startTime)),
          timelineStartSec: d
        });
      }
  return n.sort((r, l) => r.timelineStartSec - l.timelineStartSec), n;
}
function ac(e, a, s, n, i) {
  const r = typeof HTMLVideoElement < "u" && a instanceof HTMLVideoElement ? a.videoWidth : a.naturalWidth, l = typeof HTMLVideoElement < "u" && a instanceof HTMLVideoElement ? a.videoHeight : a.naturalHeight;
  if (!r || !l) return !1;
  const d = Math.min(s / r, n / l), g = r * d, p = l * d, m = (s - g) / 2, h = (n - p) / 2;
  return i ? e.clearRect(0, 0, s, n) : (e.fillStyle = "#000", e.fillRect(0, 0, s, n)), e.drawImage(a, m, h, g, p), !0;
}
function sc({
  subscribePlayhead: e,
  getPlayhead: a,
  fallbackPlayhead: s
}) {
  const n = c.useCallback((r) => () => {
  }, []), i = c.useSyncExternalStore(
    e ?? n,
    a ?? (() => s),
    () => s
  );
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ra(e && a ? i : s) });
}
function Ys(e) {
  if (!Number.isFinite(e)) return 1;
  const a = Math.max(ts, Math.min(ns, e));
  return Math.round(a * 100) / 100;
}
function Js(e, a) {
  if (a === "in")
    return Ba.find((n) => n > e + 1e-4) ?? ns;
  for (let s = Ba.length - 1; s >= 0; s -= 1) {
    const n = Ba[s];
    if (n < e - 1e-4)
      return n;
  }
  return ts;
}
function ic(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function rc(e, a) {
  const s = ga(e.rate), n = ga(a);
  return s.num === n.num && s.den === n.den ? e.value : li(e, a, "nearest").value;
}
function Qs(e, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, rc(a, n));
  return rr(e, n).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function oc(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function ei(e, a) {
  const s = Math.max(0, me(a)), n = e.tracks.filter(
    (d) => d.kind === "video" && $t(d)
  ), i = n.some((d) => d.solo), r = n.filter((d) => !i || d.solo), l = [];
  for (const d of r) {
    const g = d.clips.find((p) => {
      if (!p.enabled || oc(p)) return !1;
      const m = s - me(p.timelineStart);
      return m >= 0 && m < me(p.sourceRange.duration);
    });
    g && l.push({
      track: d,
      clip: g,
      sourceOffset: s - me(g.timelineStart)
    });
  }
  return l;
}
function cc(e, a, s) {
  const n = s.filter((r) => !!(r && r.width === e && r.height === a));
  if (n.length === 0) return;
  const i = new Uint8ClampedArray(e * a * 4);
  for (const r of n) {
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
  return { width: e, height: a, data: i };
}
function Ei(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function ti(e, a) {
  const s = Math.max(0, me(a)), n = e.filter(
    (d) => d.kind === "audio" && $t(d)
  ), i = n.some((d) => d.solo), r = n.filter((d) => !d.muted && (!i || d.solo)), l = [];
  for (const d of r) {
    const g = typeof d.volumeDb == "number" ? d.volumeDb : typeof d.metadata?.volumeDb == "number" ? d.metadata.volumeDb : void 0, p = Ei(g), m = Math.max(0, Math.min(1, p));
    for (const h of d.clips) {
      if (!h.enabled || h.mediaRef.kind === "missing") continue;
      const f = me(h.timelineStart), v = me(h.sourceRange.duration), y = s - f;
      if (y < 0 || y >= v) continue;
      const k = me(h.sourceRange.startTime) + Math.min(Math.max(0, v - 1e-3), Math.max(0, y));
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
function ni(e, a, s) {
  const n = Math.max(0, me(s));
  let i = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !$t(v))) {
      for (const y of v.clips) {
        if (!y.enabled) continue;
        const k = me(y.timelineStart), P = k + Math.max(0.04, me(y.sourceRange.duration));
        if (n >= k - 1e-4 && n <= P + 1e-4) {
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
  if (i || (i = a), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const r = me(i.timelineStart), l = Math.max(0.04, me(i.sourceRange.duration)), d = r + l;
  if (n < r - 1e-4 || n > d + 1e-4)
    return null;
  const g = e.tracks.find(
    (v) => v.clips.some((y) => y.id === i.id)
  ), p = g ? [...g.clips].sort(
    (v, y) => me(v.timelineStart) - me(y.timelineStart)
  ) : [], m = p.findIndex((v) => v.id === i.id), h = m > 0 ? p[m - 1] ?? null : null, f = m >= 0 && m < p.length - 1 ? p[m + 1] ?? null : null;
  if (i.transitionIn) {
    const v = i.transitionIn, y = Math.max(0.04, Math.min(v.durationSec, l * 0.5)), k = n - r;
    if (k >= -1e-4 && k <= y + 1e-4) {
      const P = Math.max(0.02, Math.min(0.98, k / y)), z = ys(v.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: v,
        progress: P,
        displayNameZh: z.displayNameZh,
        displayNameEn: z.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: P,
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
    const v = i.transitionOut, y = Math.max(0.04, Math.min(v.durationSec, l * 0.5)), k = d - y;
    if (n >= k - 1e-4 && n <= d + 1e-4) {
      const P = Math.max(0.02, Math.min(0.98, (n - k) / y)), z = ys(v.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: v,
        progress: P,
        displayNameZh: z.displayNameZh,
        displayNameEn: z.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: P,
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
  const a = e?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = jr.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Tr(n.data), r = Er.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    nameZh: i.nameZh,
    nameEn: i.nameEn,
    params: r.success ? r.data : i.defaultParams
  };
}
function si(e, a, s, n) {
  const i = Math.max(0, me(s));
  let r = null, l = null;
  for (const p of e.tracks)
    if (!(p.kind !== "video" || !$t(p))) {
      for (const m of p.clips) {
        if (!m.enabled) continue;
        const h = me(m.timelineStart), f = Math.max(0.04, me(m.sourceRange.duration)), v = h + f;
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
    const p = me(r.timelineStart), m = Math.max(0, i - p), h = Math.min(l.params.durationSec, m);
    return {
      ...l,
      clipId: r.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: h
    };
  }
  if (n)
    return null;
  const d = ai(a);
  if (!a || !d)
    return null;
  const g = Math.min(
    d.params.durationSec,
    Math.max(0.35, d.params.durationSec * 0.35)
  );
  return {
    ...d,
    clipId: a.id,
    mode: "audition",
    localTimeSec: g
  };
}
function ii(e) {
  const a = e?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = or.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Rr(n.data), r = cr.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    titleZh: i.title,
    titleEn: i.titleEn,
    params: r.success ? r.data : i.defaultParams
  };
}
function ri(e, a, s, n) {
  const i = Math.max(0, me(s));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !$t(l)))
      for (const d of l.clips) {
        if (!d.enabled || !d.mathExplainer) continue;
        const g = me(d.timelineStart), p = Math.max(0.04, me(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + p + 1e-4) {
          const m = Ns(d.mathExplainer.templateId);
          return {
            clipId: d.id,
            scene: d.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              d.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (n || !a?.mathExplainer) return null;
  const r = Ns(a.mathExplainer.templateId);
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
function oi(e, a, s, n) {
  const i = Math.max(0, me(s));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !$t(l)))
      for (const d of l.clips) {
        if (!d.enabled || !d.motion3D) continue;
        const g = me(d.timelineStart), p = Math.max(0.04, me(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + p + 1e-4) {
          const m = ws(d.motion3D.presetId);
          return {
            clipId: d.id,
            scene: d.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(d.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (n || !a?.motion3D) return null;
  const r = ws(a.motion3D.presetId);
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
function ci(e, a, s, n) {
  const i = Math.max(0, me(s));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !$t(l)))
      for (const d of l.clips) {
        if (!d.enabled) continue;
        const g = me(d.timelineStart), p = Math.max(0.04, me(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + p + 1e-4) {
          const m = ii(d);
          if (m)
            return {
              clipId: d.id,
              ...m,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (n) return null;
  const r = ii(a);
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
const Tc = c.memo(function({
  locale: a,
  embedBotChat: s = !0,
  project: n,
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
  canUndo: k,
  canRedo: P,
  cursorsHidden: z,
  splitCompareOpen: C,
  splitPositionPct: Z,
  comparePatch: D,
  isExpanded: T = !1,
  onToggleExpand: N,
  onImportMedia: E,
  onOpenProject: W,
  onGenerateFirstShot: K,
  onTogglePlay: S,
  onUndo: B,
  onRedo: R,
  onToggleCursorsHidden: oe,
  onToggleSplitCompare: O,
  onChangeSplitPosition: q
}) {
  const $ = i?.enabled && !n.tracks.some((b) => !$t(b) && b.clips.some((_) => _.id === i.id)) ? i : null, [Y, w] = c.useState("16:9"), [ae, X] = c.useState(!1), [te, le] = c.useState("fit"), [se, je] = c.useState(1), [U, be] = c.useState({
    x: 0,
    y: 0
  }), [we, Gt] = c.useState(!1), [ge, Wt] = c.useState({ width: 0, height: 0 }), mn = c.useRef(null), hn = c.useRef(null), _t = c.useRef(null), tn = c.useRef(null), jt = c.useRef(null), kt = c.useRef(null), Zt = c.useRef(null), qe = c.useRef(null), et = c.useRef(null), Be = c.useRef(null), Oe = c.useRef(null), [tt, Tt] = c.useState(!1), [Ae, wt] = c.useState(!1), [Yt, In] = c.useState({ status: "idle" }), [Hn, pn] = c.useState(0), $e = c.useRef({
    key: "",
    time: h
  }), Ut = c.useCallback((b) => () => {
  }, []), nn = c.useCallback(() => {
    const b = v ? v() : h;
    if (!y) {
      const Fe = `paused:${b.value}:${b.rate}`;
      return $e.current.key !== Fe && ($e.current = { key: Fe, time: b }), $e.current.time;
    }
    const _ = Math.max(0, me(b)), re = ei(n, b).map((Fe) => `${Fe.track.id}:${Fe.clip.id}`).join(","), ne = ti(n.tracks, b).map((Fe) => `${Fe.track.id}:${Fe.clip.id}`).join(","), de = Qs(n.tracks, b, n.settings.fps).map((Fe) => Fe.id).join(","), Le = ni(n, $, b), Ue = !!(si(n, $, b, !0) || oi(n, $, b, !0) || ri(n, $, b, !0) || ci(n, $, b, !0)), rt = Le || Ue ? `dyn:${b.value}:${b.rate}` : `play:${re}|${ne}|${de}|${Math.floor(_)}`;
    return $e.current.key !== rt && ($e.current = { key: rt, time: b }), $e.current.time;
  }, [v, h, y, n, $]), pe = c.useSyncExternalStore(
    f ?? Ut,
    nn,
    () => h
  ), fn = c.useRef(pe);
  fn.current = v ? v() : h;
  const ft = c.useRef(null), [St, nt] = c.useState(!1), [at, ot] = c.useState(null), _e = c.useRef(!1), bt = c.useRef(null), st = c.useRef(void 0), Ke = c.useRef(n.id), [ue, Mt] = c.useState(0), ve = c.useRef(y);
  ve.current = y;
  const Wn = c.useRef(() => {
  }), Vt = c.useRef(() => {
  }), qt = c.useRef(!0), an = c.useRef(!0);
  Ke.current !== n.id && (Ke.current = n.id, _e.current = !1, ft.current = null, bt.current = null, st.current = void 0, $e.current = { key: "", time: h });
  const Xe = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const b = mn.current;
    if (!b) return;
    (() => {
      const ne = b.getBoundingClientRect();
      if (ne.width > 0 && ne.height > 0) {
        const de = Math.floor(ne.width), Le = Math.floor(ne.height);
        Wt(
          (Ue) => Ue.width === de && Ue.height === Le ? Ue : { width: de, height: Le }
        );
      }
    })();
    let re = null;
    return typeof ResizeObserver < "u" && (re = new ResizeObserver((ne) => {
      const de = ne[0];
      if (!de) return;
      const Le = Math.floor(de.contentRect.width), Ue = Math.floor(de.contentRect.height);
      Le > 0 && Ue > 0 && Wt(
        (rt) => rt.width === Le && rt.height === Ue ? rt : { width: Le, height: Ue }
      );
    }), re.observe(b)), () => {
      re?.disconnect();
    };
  }, []);
  const Kt = c.useMemo(() => {
    if (ge.width <= 0 || ge.height <= 0) return null;
    const b = ic(Y), _ = Math.max(1, ge.width - 4), re = Math.max(1, ge.height - 4), ne = Math.max(1, Math.floor(Math.min(_, re * b))), de = Math.max(1, Math.floor(ne / b));
    return { width: ne, height: de };
  }, [ge.width, ge.height, Y]), sn = te === "fit" ? 1 : se, gt = te === "custom" && se > 1, Dt = c.useMemo(() => {
    if (!gt) return { maxX: 0, maxY: 0 };
    const b = Kt?.width ?? Xs, _ = Kt?.height ?? Gs, re = ge.width > 0 ? ge.width : b, ne = ge.height > 0 ? ge.height : _;
    return {
      maxX: Math.max(0, Math.round((b * se - re) / 2)),
      maxY: Math.max(0, Math.round((_ * se - ne) / 2))
    };
  }, [gt, Kt, ge.width, ge.height, se]), Ft = c.useCallback(
    (b, _) => ({
      x: Math.max(-Dt.maxX, Math.min(Dt.maxX, Math.round(b))),
      y: Math.max(-Dt.maxY, Math.min(Dt.maxY, Math.round(_)))
    }),
    [Dt.maxX, Dt.maxY]
  ), At = c.useMemo(
    () => gt ? Ft(U.x, U.y) : { x: 0, y: 0 },
    [gt, Ft, U.x, U.y]
  ), Pt = c.useCallback(() => {
    le("fit"), je(1), be({ x: 0, y: 0 });
  }, []), ze = c.useCallback((b) => {
    const _ = Ys(b);
    le("custom"), je(_), _ <= 1 && be({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const b = mn.current;
    if (!b) return;
    const _ = (re) => {
      if (!(re.ctrlKey || re.metaKey)) return;
      re.preventDefault();
      const ne = re.deltaY < 0 ? 1.2 : 1 / 1.2;
      le("custom"), je((de) => {
        const Le = Ys(de * ne);
        return Le <= 1 && be({ x: 0, y: 0 }), Le;
      });
    };
    return b.addEventListener("wheel", _, { passive: !1 }), () => {
      b.removeEventListener("wheel", _);
    };
  }, []), c.useEffect(() => () => {
    et.current?.(), et.current = null;
  }, []);
  const it = c.useMemo(() => xa(m), [m]), xe = c.useMemo(
    () => Qs(
      n.tracks,
      pe,
      n.settings.fps
    ),
    [n.tracks, pe, n.settings.fps]
  ), Pe = c.useMemo(
    () => ni(n, $, pe),
    [n, $, pe]
  ), Jt = Math.max(2, xe.reduce((b, _) => b + _.text.split(/\r?\n/).length, 0)), bn = me(pe), gn = (b) => b ? n.tracks.filter($t).flatMap((_) => _.clips).find((_) => _.id === b && _.enabled) : void 0, vn = c.useMemo(
    () => ei(n, pe),
    [n, pe]
  ), Qt = vn[0]?.clip, ct = c.useMemo(
    () => r && !y ? [] : vn.slice(1),
    [r, y, vn]
  ), xn = c.useMemo(
    () => r && !y ? [] : ti(n.tracks, pe),
    [r, y, n.tracks, pe]
  ), jn = c.useMemo(
    () => Ae ? xn.map((b) => ({ ...b, elementVolume: 0 })) : xn,
    [xn, Ae]
  ), Lt = go(
    jn,
    y,
    d,
    g,
    p
  ), Q = r && !y ? $ : Qt, lt = c.useMemo(
    () => Q ? n.tracks.find((b) => b.clips.some((_) => _.id === Q.id)) : void 0,
    [n.tracks, Q]
  ), Zn = c.useMemo(
    () => n.tracks.some((b) => b.kind === "audio" && $t(b) && b.solo),
    [n.tracks]
  ), Tn = lt ? typeof lt.volumeDb == "number" ? lt.volumeDb : typeof lt.metadata?.volumeDb == "number" ? lt.metadata.volumeDb : void 0 : void 0, rn = Math.max(0, Math.min(1, Ei(Tn))), Et = Ae || !lt || lt.muted || !$t(lt) || Zn && !lt.solo || rn <= 0, fe = !!Q, Bt = !!(Q && !sr(Q) && ct.length === 0), u = Pe?.blendOptions, I = Q && (Q.id === u?.fromSeed || Q.id === u?.toSeed) ? u : void 0, M = I ? gn(Q?.id === I.fromSeed ? I.toSeed : I.fromSeed) : void 0, L = c.useMemo(
    () => n.nodeGraphs.find((b) => b.id === Q?.nodeGraphId) ?? l,
    [n.nodeGraphs, Q?.nodeGraphId, l]
  ), ee = Q?.metadata?.storyboard === !0, H = !!(!C && !I && tc(L, it) && (!Q || !ee && Q.mediaRef.kind !== "missing")), V = !C;
  qt.current = H, an.current = V;
  const j = H ? Jo : Ii, J = H ? Qo : ji, Ne = Q?.mediaRef.uri ? d?.[Q.mediaRef.uri] : void 0;
  c.useEffect(() => {
    _e.current = !1, ft.current = null, nt(!1), ot(null);
    for (const b of [
      _t.current,
      tn.current,
      jt.current,
      kt.current
    ]) {
      const _ = b?.getContext("2d");
      b && _ && _.clearRect(0, 0, b.width, b.height);
    }
    ke.syncLookaheadPins([]);
  }, [n.id]), c.useEffect(() => {
    ot(null);
  }, [Q?.id, Ne]), st.current !== Q?.id && (st.current && Q?.id && Q.mediaRef.kind !== "missing" && !ee ? bt.current = {
    clipId: Q.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : bt.current = null, st.current = Q?.id), (!Q || Q.mediaRef.kind === "missing" || at === Q.id) && (_e.current = !1);
  const De = c.useCallback((b) => {
    nt(b), b && ot(null);
  }, []), Ge = c.useCallback(() => {
    ve.current || ((qt.current || an.current) && Wn.current(), qt.current || Vt.current());
  }, []), dt = c.useCallback(() => {
    Q?.id && ot(Q.id);
  }, [Q?.id]), Te = c.useCallback(() => {
    Xe.current.getImageDataCallCount += 1;
  }, []), Ee = zs(
    Q,
    Q ? bn - me(Q.timelineStart) : 0,
    y,
    Et,
    j,
    J,
    d,
    g,
    p,
    Bt,
    {
      volume: rn,
      onAudioStatus: In,
      retrySignal: Hn,
      zeroCopy: H,
      liveHandleRef: ft,
      onReadyChange: De,
      onFrameAvailable: Ge,
      onError: dt,
      onGetImageDataCall: Te
    }
  ), Me = Lt.status === "error" ? Lt : Yt.status === "error" ? Yt : Lt.status === "blocked" ? Lt : Yt.status === "blocked" ? Yt : { status: "idle" }, ut = c.useCallback(() => {
    Lt.retryAudioPlayback(), pn((b) => b + 1);
  }, [Lt.retryAudioPlayback]), F = c.useCallback(() => {
    Mt((b) => b + 1);
  }, []), G = fo(
    V ? ct : [],
    y,
    d,
    g,
    p,
    V,
    F,
    Ge
  ), Ce = bo(
    V ? [] : ct,
    y,
    j,
    J,
    d,
    g,
    p,
    Te
  ), He = Pe?.transition.durationSec ?? 0, Ot = M ? me(M.sourceRange.duration) : 0, vt = (M?.id === I?.fromSeed ? Ot - He : 0) + He * (I?.progress ?? 0), Ye = zs(
    M?.id !== Q?.id ? M : null,
    vt,
    !1,
    !0,
    j,
    J,
    d,
    g,
    p,
    !1,
    {
      onGetImageDataCall: Te
    }
  ), Re = c.useMemo(() => ({
    ...Q && !H ? { [Q.id]: Ee ?? za(Q, j, J) } : {},
    ...M && !H ? { [M.id]: Ye ?? za(M, j, J) } : {}
  }), [Q, Ee, M, Ye, H, j, J]), Je = H ? !!(Q && at !== Q.id && (St || _e.current)) : !!(ui(Q?.id, Re, I) || ee), Xt = H ? Je ? "true" : void 0 : Ee ? "true" : void 0;
  c.useEffect(() => {
    const b = H && !!ft.current?.ready;
    y && fe && !Je && !b && Q?.mediaRef.kind !== "missing" && (Xe.current.notReadyFlashCount += 1);
  }, [y, fe, Je, H, Q?.mediaRef.kind]), c.useEffect(() => {
    const b = /* @__PURE__ */ new Set();
    if (d)
      for (const _ of n.tracks)
        for (const re of _.clips) {
          const ne = d[re.mediaRef.uri];
          ne && b.add(ne);
        }
    ke.pruneUnusedUrls(b);
  }, [n.tracks, d]);
  const xt = c.useCallback(
    (b) => {
      if (!d) return;
      const _ = nc(n.tracks, b, Ti), re = [];
      for (const ne of _) {
        const de = d[ne.uri];
        !de || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(de) || re.push({
          pinId: ne.pinId,
          url: de,
          kind: ne.kind,
          seekTimeSec: ne.sourceStartSec
        });
      }
      ke.syncLookaheadPins(re);
    },
    [n.tracks, d]
  );
  c.useEffect(() => {
    xt(bn);
  }, [xt, bn]);
  const We = c.useMemo(
    () => si(
      n,
      $,
      pe,
      y
    ),
    [n, $, pe, y]
  ), Ie = c.useMemo(
    () => oi(n, $, pe, y),
    [n, $, pe, y]
  ), Se = c.useMemo(
    () => ri(
      n,
      $,
      pe,
      y
    ),
    [n, $, pe, y]
  ), Ze = c.useMemo(
    () => ci(
      n,
      $,
      pe,
      y
    ),
    [n, $, pe, y]
  ), on = c.useMemo(() => {
    if (!C || !l)
      return null;
    const b = D ?? {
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
      const _ = ir(n, {
        ...b,
        mode: "human_confirmed_apply",
        expectedRevision: n.revision
      });
      return {
        graph: _.nodeGraphs.find((ne) => ne.id === l.id) ?? _.nodeGraphs[0] ?? l,
        luts: xa(_.luts),
        label: b.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: l,
        luts: it,
        label: b.summaryZh ?? "Bot 新方案"
      };
    }
  }, [C, l, D, n, it]);
  c.useEffect(() => {
    if (H) {
      Tt(!1), Zt.current?.dispose(), qe.current?.dispose(), Zt.current = null, qe.current = null;
      return;
    }
    let b = !1;
    Tt(!1);
    const _ = Ms(), re = Ms();
    return Zt.current = _, qe.current = re, Promise.all([
      _.initialize(_t.current),
      re.initialize(kt.current)
    ]).then(() => {
      b || Tt(!0);
    }), () => {
      b = !0, _.dispose(), re.dispose(), Zt.current = null, qe.current = null;
    };
  }, [H]);
  const cn = c.useCallback(() => {
    if (typeof window > "u") return;
    const b = ke.getStats(), _ = {
      zeroCopyDrawCount: Xe.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: Xe.current.rgbaFallbackDrawCount,
      getImageDataCallCount: Xe.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: Xe.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: Xe.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...Xe.current.cutTransitionLatenciesMs],
      poolHits: b.hits,
      poolMisses: b.misses,
      videoPoolSize: b.videoPoolSize,
      audioPoolSize: b.audioPoolSize,
      canvasWidth: j,
      canvasHeight: J,
      zeroCopyActive: H
    };
    window.__OVS_PREVIEW_PERF__ = _;
  }, [j, J, H]), yn = c.useCallback(() => {
    if (H && Q) {
      const b = _t.current, _ = ft.current;
      if (b && _ && _.ready && (_.kind === "image" || _.element.readyState >= 2 && !_.element.seeking)) {
        const ne = b.getContext("2d");
        if (ne && ac(ne, _.element, j, J, Bt) && (_e.current = !0, Xe.current.zeroCopyDrawCount += 1, bt.current && bt.current.clipId === Q.id)) {
          const de = typeof performance < "u" ? performance.now() : Date.now();
          Xe.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, de - bt.current.startMs).toFixed(2))
          ), bt.current = null;
        }
      }
    }
    if (V) {
      const b = tn.current;
      if (b) {
        const _ = b.getContext("2d");
        if (_) {
          _.clearRect(0, 0, j, J);
          const re = G.current;
          if (re.length > 0) {
            let ne = !1;
            for (const de of re) {
              if (!(de.ready && (de.kind === "image" || de.element.readyState >= 2 && !de.element.seeking))) continue;
              const Ue = de.kind === "video" ? de.element.videoWidth : de.element.naturalWidth, rt = de.kind === "video" ? de.element.videoHeight : de.element.naturalHeight;
              if (!Ue || !rt) continue;
              const Fe = Math.min(j / Ue, J / rt), yt = Ue * Fe, zt = rt * Fe;
              _.drawImage(
                de.element,
                (j - yt) / 2,
                (J - zt) / 2,
                yt,
                zt
              ), ne = !0;
            }
            ne && (Xe.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    cn();
  }, [
    H,
    V,
    Q,
    j,
    J,
    Bt,
    cn
  ]);
  Wn.current = yn, c.useEffect(() => {
    if (!H && !V) {
      cn();
      return;
    }
    yn();
  }, [
    H,
    V,
    St,
    ue,
    ct,
    Q?.id,
    pe,
    yn,
    cn
  ]), c.useEffect(() => {
    if (!y || !H && !V) return;
    let b = !1, _ = 0, re = 0;
    const ne = (de) => {
      b || (yn(), de - re >= 250 && (re = de, xt(me(fn.current))), _ = requestAnimationFrame(ne));
    };
    return _ = requestAnimationFrame(ne), () => {
      b = !0, cancelAnimationFrame(_);
    };
  }, [y, H, V, yn, xt]);
  const en = c.useCallback(() => {
    H || !tt || !L || !Je || !Ss(L)?.ok || (Is({
      graph: L,
      luts: it,
      activeClip: Q ?? null,
      width: j,
      height: J,
      renderer: Zt.current ?? void 0,
      transitionBlend: I,
      decodedFrames: Re
    }), Xe.current.rgbaFallbackDrawCount += 1, C && on && kt.current && (qe.current?.attachFallbackCanvas(kt.current), Ss(on.graph)?.ok && Is({
      graph: on.graph,
      luts: on.luts,
      activeClip: Q ?? null,
      width: j,
      height: J,
      renderer: qe.current ?? void 0,
      transitionBlend: I,
      decodedFrames: Re
    })), cn());
  }, [
    H,
    tt,
    Je,
    L,
    it,
    Q,
    Re,
    pe,
    j,
    J,
    C,
    on,
    I,
    cn
  ]);
  Vt.current = en, c.useEffect(() => {
    en();
  }, [en]), c.useEffect(() => {
    if (V) return;
    const b = tn.current;
    if (!b) return;
    const _ = b.getContext("2d");
    if (!_) return;
    if (ct.length === 0) {
      _.clearRect(0, 0, j, J);
      return;
    }
    const re = ct.map((Le) => Ce[Le.clip.id]), ne = cc(j, J, re);
    if (_.clearRect(0, 0, j, J), !ne) return;
    const de = typeof _.createImageData == "function" ? _.createImageData(j, J) : new ImageData(j, J);
    de.data.set(ne.data), _.putImageData(de, 0, 0);
  }, [V, ct, Ce, j, J]), c.useEffect(() => {
    const b = jt.current;
    if (!b) return;
    const _ = b.getContext("2d");
    if (!_) return;
    if (Se) {
      const ne = wr({
        scene: Se.scene,
        timeSec: Se.localTimeSec,
        width: j,
        height: J
      });
      ba(_, ne);
      return;
    }
    if (Ie) {
      const ne = Sr({
        scene: Ie.scene,
        timeSec: Ie.localTimeSec,
        width: j,
        height: J
      });
      ba(_, ne);
      return;
    }
    if (Ze) {
      const ne = Mr({
        templateId: Ze.templateId,
        timeSec: Ze.localTimeSec,
        params: Ze.params,
        width: j,
        height: J
      });
      ba(_, ne);
      return;
    }
    if (!We) {
      _.clearRect(0, 0, j, J);
      return;
    }
    const re = Ir({
      templateId: We.templateId,
      timeSec: We.localTimeSec,
      params: We.params,
      width: j,
      height: J
    });
    ba(_, re);
  }, [Se, Ie, Ze, We, j, J]);
  const oa = (b) => {
    const _ = hn.current;
    if (!_) return;
    const re = _.getBoundingClientRect();
    if (re.width <= 0) return;
    const ne = Math.round(
      Math.max(0, Math.min(100, (b - re.left) / re.width * 100))
    );
    q(ne);
  }, Na = (b) => {
    if (b.stopPropagation(), b.preventDefault(), Oe.current = b.pointerId, X(!0), typeof b.currentTarget.setPointerCapture == "function")
      try {
        b.currentTarget.setPointerCapture(b.pointerId);
      } catch {
      }
    oa(b.clientX);
  }, ca = (b) => {
    ae && (Oe.current !== null && typeof b.pointerId == "number" && b.pointerId !== Oe.current || (b.stopPropagation(), oa(b.clientX)));
  }, En = (b) => {
    if (ae && !(Oe.current !== null && typeof b.pointerId == "number" && b.pointerId !== Oe.current) && (b.stopPropagation(), Oe.current = null, X(!1), typeof b.currentTarget.releasePointerCapture == "function"))
      try {
        b.currentTarget.releasePointerCapture(b.pointerId);
      } catch {
      }
  }, Ca = (b) => {
    if (!gt || typeof b.button == "number" && b.button !== 0 || b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]'))
      return;
    b.preventDefault(), et.current?.(), et.current = null;
    const _ = b.currentTarget, re = b.pointerId;
    if (Be.current = re, typeof _.setPointerCapture == "function")
      try {
        _.setPointerCapture(re);
      } catch {
      }
    const ne = b.clientX, de = b.clientY, Le = At.x, Ue = At.y, rt = (zt) => {
      const Ve = zt;
      if (Be.current !== null && typeof Ve.pointerId == "number" && Ve.pointerId !== Be.current || !Number.isFinite(Ve.clientX) || !Number.isFinite(Ve.clientY))
        return;
      const la = Ve.clientX - ne, da = Ve.clientY - de;
      be(Ft(Le + la, Ue + da));
    }, Fe = () => {
      if (Be.current = null, typeof window < "u" && (window.removeEventListener("pointermove", rt), window.removeEventListener("pointerup", yt), window.removeEventListener("pointercancel", yt), window.removeEventListener("blur", yt)), typeof _.releasePointerCapture == "function")
        try {
          _.releasePointerCapture(re);
        } catch {
        }
    }, yt = (zt) => {
      zt.type !== "blur" && Be.current !== null && typeof zt.pointerId == "number" && zt.pointerId !== Be.current || (et.current = null, Fe(), Gt(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", rt), window.addEventListener("pointerup", yt), window.addEventListener("pointercancel", yt), window.addEventListener("blur", yt)), et.current = Fe, Gt(!0);
  }, Rt = Math.max(0, Math.min(100, Z)), Un = mi(n).length, ka = te === "custom" && Ks.some((b) => Math.abs(b - se) < 1e-4), mt = te === "fit" ? "fit" : String(se), wa = {
    ...Kt ? {
      width: `${Kt.width}px`,
      height: `${Kt.height}px`
    } : {},
    ...te === "custom" ? {
      transform: `translate3d(${At.x}px, ${At.y}px, 0) scale(${sn})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: $?.name ?? (a === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ t.jsxs("div", { className: "aio-preview-zoom-controls", role: "group", "aria-label": a === "zh-CN" ? "预览缩放" : "Preview Zoom", children: [
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-out-btn",
                  "aria-label": a === "zh-CN" ? "缩小预览" : "Zoom out preview",
                  title: a === "zh-CN" ? "缩小预览 (Ctrl/Cmd+滚轮)" : "Zoom out (Ctrl/Cmd+Wheel)",
                  disabled: te === "custom" && se <= ts,
                  onClick: () => ze(Js(sn, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": a === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: mt,
                  onChange: (b) => {
                    const _ = b.target.value;
                    _ === "fit" ? Pt() : ze(Number(_));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: a === "zh-CN" ? "适应" : "Fit" }),
                    te === "custom" && !ka && /* @__PURE__ */ t.jsxs("option", { value: String(se), children: [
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
                  "aria-label": a === "zh-CN" ? "放大画面" : "Zoom in preview",
                  title: a === "zh-CN" ? "放大画面 (Ctrl/Cmd+滚轮)" : "Zoom in (Ctrl/Cmd+Wheel)",
                  disabled: te === "custom" && se >= ns,
                  onClick: () => ze(Js(sn, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${te === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: a === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Pt,
                  children: a === "zh-CN" ? "适应" : "Fit"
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
                onClick: O,
                children: a === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !z,
                onClick: oe,
                children: z ? a === "zh-CN" ? "显示指针" : "Show Cursors" : a === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${T ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": T,
                title: T ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => N?.(),
                children: T ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Un && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => E?.(),
            children: [
              "含未绑定占位分镜 (",
              Un,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: mn,
              className: `aio-viewport-stage-box ${gt ? "aio-viewport-pannable" : ""} ${we ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: hn,
                  className: `aio-viewport-frame aio-aspect-${Y.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": te,
                  "data-preview-zoom-scale": sn.toFixed(2),
                  "data-preview-pan-x": String(At.x),
                  "data-preview-pan-y": String(At.y),
                  style: wa,
                  onDragOver: (b) => {
                    !fe && E && b.dataTransfer.types.includes("Files") && b.preventDefault();
                  },
                  onDrop: (b) => {
                    !fe && E && b.dataTransfer.files.length && (b.preventDefault(), E(Array.from(b.dataTransfer.files)));
                  },
                  onPointerDown: Ca,
                  onDoubleClick: (b) => {
                    b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]') || Pt();
                  },
                  children: [
                    !fe && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !E,
                            onClick: () => E?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: K, children: "AI 生成首镜" }),
                        W && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: W, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    fe && !Je && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: Q?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: _t,
                        width: j,
                        height: J,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": Q?.metadata?.storyboard === !0 ? Q.name : void 0,
                        "data-decoded-media": Xt,
                        "data-active-transition-preset": Pe?.transition.presetId ?? "",
                        hidden: !Je,
                        "aria-label": a === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      },
                      H ? "zero-copy-2d" : "rgba-compositor"
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: tn,
                        width: j,
                        height: J,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": ct.length,
                        "data-overlay-clip-ids": ct.map((b) => b.clip.id).join(","),
                        hidden: !fe || ct.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: jt,
                        width: j,
                        height: J,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": We?.templateId ?? "",
                        "data-motion-window-mode": We?.mode ?? "",
                        hidden: !fe,
                        "aria-hidden": "true"
                      }
                    ),
                    fe && Pe && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: a === "zh-CN" ? `转场 · ${Pe.displayNameZh} ${Math.round(Pe.progress * 100)}%` : `Transition · ${Pe.displayNameEn} ${Math.round(Pe.progress * 100)}%`
                      }
                    ),
                    fe && !Pe && Se && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: a === "zh-CN" ? `公式动效 · ${Se.titleZh}` : `Math Motion · ${Se.titleEn}`
                      }
                    ),
                    fe && !Pe && !Se && Ie && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: a === "zh-CN" ? `3D · ${Ie.titleZh}` : `3D · ${Ie.titleEn}`
                      }
                    ),
                    fe && !Pe && !Se && !Ie && Ze && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: a === "zh-CN" ? `编程动效 · ${Ze.titleZh}` : `Motion Canvas · ${Ze.titleEn}`
                      }
                    ),
                    fe && !Pe && !Se && !Ie && !Ze && We && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: a === "zh-CN" ? `动效 · ${We.nameZh}` : `Motion · ${We.nameEn}`
                      }
                    ),
                    fe && xe.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Jt > 2 ? {
                          WebkitLineClamp: Jt,
                          fontSize: `${10.5 / Jt}cqh`
                        } : void 0, children: xe.map((b, _) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: b.style && /^#[0-9a-f]{6}$/i.test(b.style.color) ? b.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${b.id}`,
                            children: [
                              _ > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              b.text
                            ]
                          },
                          b.id
                        )) })
                      }
                    ),
                    fe && C && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Rt}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: kt,
                                  width: Xs,
                                  height: Gs,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !Je
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-split-badge aio-split-badge-left", children: a === "zh-CN" ? "修改前" : "Before" }),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-split-badge aio-split-badge-right", children: a === "zh-CN" ? "Bot 新方案" : "Bot Proposal" }),
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-divider",
                              "data-testid": "split-compare-divider",
                              role: "separator",
                              "aria-orientation": "vertical",
                              "aria-label": a === "zh-CN" ? "拖动分屏对比线" : "Drag split compare divider",
                              "aria-valuemin": 0,
                              "aria-valuemax": 100,
                              "aria-valuenow": Rt,
                              tabIndex: 0,
                              style: { left: `${Rt}%` },
                              onMouseDown: (b) => b.stopPropagation(),
                              onDoubleClick: (b) => b.stopPropagation(),
                              onPointerDown: Na,
                              onPointerMove: ca,
                              onPointerUp: En,
                              onPointerCancel: En,
                              onKeyDown: (b) => {
                                b.key === "ArrowLeft" ? (b.preventDefault(), q(Math.max(0, Rt - 5))) : b.key === "ArrowRight" && (b.preventDefault(), q(Math.min(100, Rt + 5)));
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
          fe && C && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Rt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (b) => q(Number(b.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Rt,
              "%）"
            ] })
          ] })
        ] }),
        !Ae && (Me.status === "blocked" || Me.status === "error") && /* @__PURE__ */ t.jsxs(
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
              background: Me.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: Me.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ t.jsx("span", { children: Me.message ?? (Me.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: ut,
                  children: Me.status === "blocked" ? "启用音频" : "重试音频"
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
                onClick: B,
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !P,
                title: "重做 (Cmd+Shift+Z)",
                onClick: R,
                children: a === "zh-CN" ? "重做" : "Redo"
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
                children: y ? a === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : a === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ae ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": Ae,
                "aria-label": Ae ? a === "zh-CN" ? "取消静音" : "Unmute" : a === "zh-CN" ? "静音预览" : "Mute",
                title: Ae ? a === "zh-CN" ? "取消静音" : "Unmute preview" : a === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => wt((b) => !b),
                children: Ae ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx(
              sc,
              {
                subscribePlayhead: f,
                getPlayhead: v,
                fallbackPlayhead: pe
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((b) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${Y === b ? "aio-ratio-active" : ""}`,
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
function Ec({ project: e, clip: a, queueAvailable: s, ready: n, quote: i, run: r, adopt: l, audition: d, openSettings: g, focusPrompt: p }) {
  const [m, h] = c.useState(!1), [f, v] = c.useState([]), [y, k] = c.useState(""), P = c.useRef(null);
  c.useEffect(() => {
    p && P.current?.focus();
  }, [p]);
  const [z, C] = c.useState(5), [Z, D] = c.useState("480p"), [T, N] = c.useState("16:9"), [E, W] = c.useState(!1), [K, S] = c.useState({}), [B, R] = c.useState(), [oe, O] = c.useState(!1), [q, $] = c.useState(), Y = e.modelPoolConfig ?? lr, w = c.useMemo(() => dr(Y.customFalEndpoints).filter((U) => U.modality === "video" && Y.enabledModelIds.includes(U.modelId)), [Y]), ae = a?.id ?? "new-shot", X = c.useMemo(() => {
    const U = f.filter((we) => w.some((Gt) => Gt.modelId === we)), be = (we) => K[we]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: ae,
      prompt: y.trim(),
      endpointIds: (U.length ? U : w.slice(0, 1).map((we) => we.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: z,
      resolution: Z,
      aspectRatio: T,
      audio: E,
      startImageUrl: K.startImageUrl?.trim() || void 0,
      endImageUrl: K.endImageUrl?.trim() || void 0,
      videoUrl: K.videoUrl?.trim() || void 0,
      referenceImageUrls: be("referenceImageUrls"),
      referenceVideoUrls: be("referenceVideoUrls"),
      referenceAudioUrls: be("referenceAudioUrls")
    };
  }, [y, w, f, m, ae, e.id, z, Z, T, E, K]);
  c.useEffect(() => {
    if (!s || !n || !i || !X.prompt || !X.endpointIds.length || !X.durationSec || X.durationSec < 2 || X.durationSec > 45) return;
    let U = !0;
    const be = setTimeout(() => {
      i(X).then((we) => {
        U && R({ request: X, quote: we });
      }).catch(() => {
        U && R({ request: X, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      U = !1, clearTimeout(be);
    };
  }, [s, n, i, X, e.costLedger, e.budgetGuard]);
  const te = B?.request === X ? B.quote : void 0, le = te?.ok ? te.reservedCostUsd : te?.estimatedCostUsd, se = e.tracks.filter((U) => U.kind === "take-candidates").flatMap((U) => U.clips.flatMap((be) => be.takes.filter((we) => we.mediaRef.metadata?.gatewayProviderId === "fal").map((we) => ({ carrier: be, take: we })))), je = async () => {
    if (!(oe || !te?.ok)) {
      O(!0), $(void 0);
      try {
        $(await r({ ...X, confirmedMaxCostUsd: te.reservedCostUsd }));
      } catch {
        $({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        O(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: P, value: y, maxLength: 4e3, disabled: oe, onChange: (U) => k(U.target.value) })
    ] }),
    s ? n ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: oe, children: [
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
            value: m ? [...X.endpointIds] : X.endpointIds[0] ?? "",
            onChange: (U) => v(Array.from(U.target.selectedOptions, (be) => be.value).slice(0, 3)),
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
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: z, onChange: (U) => C(Number(U.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: Z, onChange: (U) => D(Cs.parse(U.target.value)), children: Cs.options.map((U) => /* @__PURE__ */ t.jsx("option", { children: U }, U)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: T, onChange: (U) => N(ks.parse(U.target.value)), children: ks.options.map((U) => /* @__PURE__ */ t.jsx("option", { children: U }, U)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: E, onChange: (U) => W(U.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        lc.map(([U, be]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          be,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: K[U] ?? "",
              placeholder: U.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (we) => S({ ...K, [U]: we.target.value })
            }
          )
        ] }, U))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        le !== void 0 && `预占 $${le.toFixed(2)} · `,
        te?.ok ? "预算充足" : te?.messageZh ?? "填写生成参数后显示预算与费用。",
        te?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void je(), disabled: !te?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (oe || q) && /* @__PURE__ */ t.jsx("p", { role: "status", children: oe ? "正在生成并下载候选镜头…" : q?.messageZh }),
    q?.lanes?.filter((U) => !U.ok).map((U) => /* @__PURE__ */ t.jsxs("small", { children: [
      U.endpointId,
      "：",
      U.errorMessage ?? "生成失败"
    ] }, U.endpointId)),
    se.map(({ carrier: U, take: be }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: be.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => d(U.id, be.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => l(be.id), children: "采用到主轨 V1" })
    ] }, be.id))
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
  $r as c,
  Nc as d,
  js as e,
  xc as f,
  xa as g,
  kc as h,
  fi as i,
  jc as j,
  wc as k,
  Ic as l,
  yc as m,
  Fr as n,
  Ho as o,
  fc as p,
  ni as q,
  Is as r,
  ai as s,
  bc as u
};
