/* Bundled offline from IcestoneTech/video-studio-core@3560cb859a26153008ef17add40cd503b8b97f7b (@ovs/workbench-ui) */
import { r as l, j as t } from "./react-vendor.js";
import { Y as Oa, B as ie, Z as ln, y as yn, o as Si, u as Ii, createRationalTime as Nt, D as Os, w as Xa, _ as aa, $ as ji, a0 as Ti, createTimeRange as ss, a1 as Ga, a2 as is, a3 as rs, a4 as $i, a5 as Ei, a6 as _i, a7 as Di, a8 as os, a9 as Ri, BROADCAST_MENTION_ALIASES as Fi, aa as Ai, ab as Pi, ac as Bi, isBuiltinDirectorSkillId as cs, ad as Oi, z as kt, E as ls, ae as Li, af as zi, ag as Hi, getMathExplainerTemplate as ds, e as Wi, d as Zi, ah as Ui, ai as Vi, H as us, i as ms } from "./core-schema.js";
import { A as qi, s as Ki, C as Xi, a as Gi, b as Ji, c as Yi, M as Qi } from "./workbench-modals.js";
import { c as er, a as tr, e as Ls, N as ar, r as dn, C as nr, b as un, W as sr, p as ir, d as rr, g as or, f as cr, h as lr, i as Ka, j as dr, k as ur, l as mr, m as hs, n as hr } from "./ovs-engines.js";
const pr = er();
function Ja(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...pr])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function ps(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: Ls(e) };
  } catch (n) {
    return n instanceof ar ? {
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
function fs() {
  return new sr();
}
function Uo(e) {
  return ir(e);
}
function zs(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function Nn(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = tr(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const c = o.createImageData(n, a);
  c.data.set(s.data), o.putImageData(c, 0, 0);
  const d = n * 0.075, v = n - 2 * d, b = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(d, 0, v, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${b * 0.036}px monospace`, o.fillText(`STORYBOARD · ${Oa(e.timelineStart)} · ${ie(e.sourceRange.duration).toFixed(2)}s`, d, a * 0.14, v), o.fillStyle = "#f1ede7", o.font = `600 ${b * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: h } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const f = m.length - 1, g = m[f] + h;
    if (o.measureText(g).width <= v) m[f] = g;
    else if (f === 0 && m[f] && o.measureText(h).width <= v) m.push(h.trimStart());
    else {
      let M = m[f].trimEnd();
      for (; M.includes(" ") && o.measureText(M + "…").width > v; )
        M = M.slice(0, M.lastIndexOf(" ")).trimEnd();
      const w = Array.from(new Intl.Segmenter().segment(M || g.trimEnd()), (k) => k.segment);
      for (; w.length && o.measureText(w.join("") + "…").width > v; ) w.pop();
      m[f] = w.join("") + "…";
      break;
    }
  }
  return m.forEach((h, f) => o.fillText(h, d, a * (0.25 + f * 0.092), v)), o.fillStyle = "#c3bbb1", o.font = `${b * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", d, a * (0.26 + m.length * 0.092), v), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function bs(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = zs(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : Nn(e.activeClip, n, a);
  if (o) {
    const v = { graph: e.graph, sourceFrame: o, luts: Ja(e.luts) };
    return e.renderer?.renderFrame(v) ?? dn(v, e.capability);
  }
  if (!i)
    return {
      frame: un(n, a, [10, 14, 24, 255]),
      plan: Ls(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? nr,
      renderTimeMs: 0
    };
  const { source: c } = i, d = Ja(e.luts);
  if (s) {
    const v = i.from && !s.fadeFromBlack ? i.from : un(n, a, [10, 14, 24, 255]), b = i.to && !s.fadeToBlack ? i.to : un(n, a, [10, 14, 24, 255]), m = e.graph.nodes.find((f) => f.kind === "output"), h = m ? e.graph.edges.find((f) => f.toNodeId === m.id) : void 0;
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
          ...e.graph.edges.filter((g) => g.id !== h.id),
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
        sourceFrame: v,
        secondarySources: { secondary: b },
        luts: d
      }) : dn(
        {
          graph: f,
          sourceFrame: v,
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
  }) : dn(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: d
    },
    e.capability
  );
}
function Hs(e) {
  return yn(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Vo(e, n) {
  const [a, s] = l.useState();
  l.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let d = !0;
    const v = yn(e.tracks).all, b = /* @__PURE__ */ new Set();
    return Promise.all(v.map(async (m) => {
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
  const { video: i, all: o } = yn(e.tracks), c = n && a?.project === e ? o.filter((d) => a.ids.has(d.id)) : Hs(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const qo = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let jn = null;
function Tn(e, n = {}) {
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
function fr(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (h) => h.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, c = i.reduce(
    (h, f) => h + f.clips.length,
    0
  ), d = e.tracks.reduce((h, f) => h + f.clips.length, 0);
  if (n === "otio") {
    const h = gs(e, "otio", a);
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
    const h = gs(e, "fcpxml", a);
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
  const v = Tn(e, a.localRender), b = a.alphaMode ?? "none", m = a.outputDir ?? ".work/renders";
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
        outputDir: m,
        alphaMode: b,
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
      { label: "Alpha", value: b }
    ]
  };
}
function mn(e, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : jn;
  if (!s)
    return fr(e, n, a);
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
      validationIssues: f.issues.map((g) => `${g.path}: ${g.message}`),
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
      validationIssues: f.issues.map((g) => `${g.path}: ${g.message}`),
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
  const v = d !== void 0 && Object.keys(d).length > 0, b = s.planFfmpegRender(e, o, {
    outputDir: c,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...v ? { commercialMotionOverlayMap: d } : {},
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
async function Ko(e, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return mn(e, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : jn, i = s ? s.createDefaultLocalRenderSpec(e, a.localRender) : Tn(e, a.localRender), o = a.outputDir ?? ".work/renders", d = {
      ...await a.captureOverlayAssets(e, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return mn(e, n, {
      ...a,
      overlayAssets: d
    });
  }
  return mn(e, n, a);
}
function gs(e, n, a = {}) {
  const s = a.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return ln.parse({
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
    return ln.parse({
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
  const o = a.provider !== void 0 ? a.provider : jn, c = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : Tn(e, a.localRender);
  return ln.parse({
    id: s,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const ga = 0.25, va = 8, hn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function br(e, n) {
  const a = Xa(e), s = Xa(n);
  return a.num === s.num && a.den === s.den;
}
function kn(e, n) {
  return br(e.rate, n) ? { value: e.value, rate: n } : Os(e, n, "nearest");
}
function Xo(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Zt(e, n) {
  return kn(e.sourceRange.duration, n).value;
}
function gr(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const c of o.clips) {
      const d = c.timelineStart.value + Zt(c, a);
      d > i && (i = d);
    }
  return Math.max(s, i);
}
function vs(e, n) {
  if (n === "in")
    return hn.find((s) => s > e + 1e-6) ?? va;
  for (let a = hn.length - 1; a >= 0; a--) {
    const s = hn[a];
    if (s < e - 1e-6)
      return s;
  }
  return ga;
}
function vr(e) {
  const n = e.settings.fps, a = [];
  for (const s of e.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const o = kn(i.time, n);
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
        const o = kn(i.sourceRange.duration, n);
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || Si(c.time, o) > 0) continue;
          const d = Ii(i.timelineStart, c.time, n);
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
function xr(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, d = Math.max(1, Math.round(o * c)), v = [4, 5, 3, 2].find(
    (f) => d >= f && d % f === 0
  ), b = v ?? (d >= 4 ? 4 : Math.max(1, d)), m = [];
  let h = -1;
  for (let f = 0; f <= s; f += d) {
    f !== h && (m.push({
      frame: f,
      pct: Math.min(100, f / i * 100),
      label: Oa(Nt(f, n)),
      isMajor: !0
    }), h = f);
    for (let g = 1; g < b; g += 1) {
      const M = v ? f + d / v * g : f + Math.round(d * g / b);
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
function yr(e, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < e.length; o++)
    a ^= e.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const c = (a >>> 0) % 1e3 / 1e3, d = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), v = 0.2 + (0.45 * c + 0.3 * d);
    s.push(Number(Math.min(0.95, Math.max(0.18, v)).toFixed(3)));
  }
  return s;
}
const Nr = 220, xs = 750, ys = 864e5, Ns = 9e4, ks = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], xa = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], pn = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function $n(e) {
  let n = 2166136261;
  for (let a = 0; a < e.length; a++)
    n ^= e.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function kr(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function Ws(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function Zs(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function wr(e, n) {
  if (Zs(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : ks[$n(e) % ks.length];
}
function ws(e) {
  return Zs(e) ? aa[e].colorHex : xa[$n(e) % xa.length];
}
const Cr = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Mr = {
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
}, Sr = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Ir = /* @__PURE__ */ new Set([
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
function jr(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a || Ir.has(a))
    return null;
  const s = n ? Cr.exec(n) : null, i = s ? s[1] : null, o = Mr[a];
  if (o)
    return i ?? o;
  if (!Sr.has(a))
    return null;
  if (i) return i;
  const c = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(c) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(c) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(c) ? "zone:pro_inspector" : /split|对比/.test(c) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(c) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(c) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(c) ? "track:V1" : null;
}
function wn(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function Tr(e, n, a) {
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
    return wn(o, 16);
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
function $r(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, c) => Ws(o.botId, c.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const c = $n(o.botId) % xa.length;
    let d = o.colorHex;
    for (let v = 0; v < xa.length; v++) {
      const b = xa[(c + v) % xa.length];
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
function Er(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function _r(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Er(a.botId)}`
  });
}
function Aa(e) {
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
      (o, c) => Ws(e[o].botId, e[c].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const c = e[s[o]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let d = o + 1; d < s.length; d++) {
        const v = e[s[d]].relativeOffset;
        if (!v || Math.abs(c.x - v.x) < 0.16 && Math.abs(c.y - v.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, c) => {
      const d = pn[c % pn.length], v = Math.floor(c / pn.length), b = Math.min(0.92, Math.max(0.08, d.x + v * 0.04)), m = Math.min(0.88, Math.max(0.12, d.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(b.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return _r($r(a));
}
const Dr = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Cn(e, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function Rr(e, n, a, s, i) {
  const o = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Cn(360 + n * 110 + o * 80, 555 + c * 24, a, s);
  const d = Dr[e] ?? { x: 480 + n * 90, y: 260 };
  return Cn(d.x + (o - 0.5) * 90, d.y + (c - 0.5) * 40, a, s);
}
function Fr(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (c) {
      const d = e.getBoundingClientRect(), v = c.getBoundingClientRect();
      if (v.width > 0 && v.height > 0) {
        const b = n.relativeOffset?.x ?? 0.5, m = n.relativeOffset?.y ?? 0.5, h = v.left - d.left + v.width * b, f = v.top - d.top + v.height * m;
        return Cn(h, f, s, i);
      }
    }
  }
  return Rr(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function Us(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function Ar(e, n, a) {
  const s = Aa(
    e.filter((b) => Us(b, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, d = Math.max(24, c - 88), v = [];
  for (let b = 0; b < s.length; b++) {
    const m = s[b];
    let { x: h, y: f } = Fr(n, m, b, o, c);
    for (let g = 0; g < 6 && v.some(
      (k) => Math.abs(k.point.x - h) < 156 && Math.abs(k.point.y - f) < 42
    ); g++) {
      const w = h + 164;
      w <= Math.max(40, o - 200) ? h = w : (h = Math.max(12, h - 164), f = Math.min(d, Math.max(12, f + (g % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: m, point: { x: h, y: f } });
  }
  return v;
}
function Go(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Aa(a);
  if (a.length === 0) return Aa(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Aa(Array.from(i.values()));
}
function Pr(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function Jo(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((h) => [h.id, h])), c = /* @__PURE__ */ new Map();
  for (const h of e.tracks)
    for (const f of h.clips)
      c.set(f.id, f);
  const d = Pr(n.tracks);
  for (const h of n.tracks) {
    const f = o.get(h.id), g = d.get(h.id) ?? "V1", M = `track:${g}`;
    f || (s[h.id] = i++, h.clips.length === 0 && a.push({
      targetId: h.id,
      targetAnchor: M,
      role: h.kind === "audio" ? "audio-beat-bot" : h.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${g}`
    }));
    for (const w of h.clips) {
      const k = c.get(w.id);
      if (h.kind === "subtitle") {
        const Z = new Map(
          (k?.subtitleCues ?? []).map((y) => [y.id, y])
        );
        for (const y of w.subtitleCues) {
          const T = Z.get(y.id);
          (!k || !T || y.text !== T.text || JSON.stringify(y.range) !== JSON.stringify(T.range)) && (s[y.id] = i++, a.push({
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
        const Z = wn(w.name, 10);
        h.kind === "audio" ? a.push({
          targetId: w.id,
          targetAnchor: `clip:${w.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${Z}`
        }) : h.kind === "take-candidates" ? a.push({
          targetId: w.id,
          targetAnchor: `clip:${w.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${Z}`
        }) : a.push({
          targetId: w.id,
          targetAnchor: `clip:${w.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${Z}`
        });
        continue;
      }
      const A = JSON.stringify(w.transitionIn) !== JSON.stringify(k.transitionIn) || JSON.stringify(w.transitionOut) !== JSON.stringify(k.transitionOut), L = JSON.stringify(w.motion3D) !== JSON.stringify(k.motion3D) || JSON.stringify(w.metadata?.commercialMotion) !== JSON.stringify(k.metadata?.commercialMotion), O = JSON.stringify(w.timelineStart) !== JSON.stringify(k.timelineStart) || JSON.stringify(w.sourceRange) !== JSON.stringify(k.sourceRange);
      (A || L || O) && (s[w.id] = i++, a.push({
        targetId: w.id,
        targetAnchor: `clip:${w.id}`,
        role: A || L ? "edit-export-bot" : "director-bot",
        actionBubbleZh: A ? "添加转场动效" : L ? "应用动效参数" : `调整 ${wn(w.name, 10)}`
      }));
    }
  }
  const v = /* @__PURE__ */ new Map();
  for (const h of e.nodeGraphs)
    for (const f of h.nodes)
      (f.kind === "color_grade" || f.kind === "lut_3d") && v.set(`${h.id}:${f.id}`, f.params);
  let b = !1, m = "更新调色";
  for (const h of n.nodeGraphs)
    for (const f of h.nodes) {
      if (f.kind !== "color_grade" && f.kind !== "lut_3d") continue;
      const g = v.get(`${h.id}:${f.id}`);
      if (JSON.stringify(g) !== JSON.stringify(f.params) && (b = !0, f.kind === "color_grade")) {
        const M = Number(f.params.temperature ?? 0), w = Number(g?.temperature ?? 0);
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
function Cs(e, n, a, s) {
  const i = s?.find((c) => c.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : aa[n].displayNameZh;
}
class Yo {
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
    const a = n.phase === "stepping" ? Nr : xs;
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
      const v = s.get(c);
      if (v && v.state !== "working") continue;
      const b = d.turnTrace?.state;
      if (b !== "working" && b !== "thinking") continue;
      const m = d.turnTrace?.activitySteps ?? [], h = d.turnTrace?.toolCalls ?? [], f = [...m].reverse().find((D) => D.kind === "tool" && D.state === "running"), g = [...h].reverse().find((D) => D.status === "running");
      if (!f && !g) continue;
      const M = f?.toolName ?? g?.toolName, w = f?.label ?? f?.detail ?? g?.outputSummary ?? g?.argsPreview, k = jr(M, w);
      if (!k) continue;
      const A = kr(d);
      if (A === void 0) continue;
      const L = Math.min(A, n);
      if (!v && n - L > Ns) continue;
      const O = i.get(c), Z = O ? `${O.role ?? ""} ${O.displayName}` : void 0, y = wr(c, Z), T = v?.state === "working";
      o.push({
        botId: c,
        role: y,
        displayNameZh: Cs(
          c,
          y,
          d.senderName,
          this.discoveredBots
        ),
        colorHex: ws(c),
        status: "working",
        targetAnchor: k,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Tr(w, y, M),
        updatedAtIso: T ? new Date(n).toISOString() : new Date(L).toISOString(),
        ttlMs: T ? ys : Ns
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", c = a.actor?.botId, d = a.actor?.bots ?? this.discoveredBots, v = a.steps[0].role, b = /* @__PURE__ */ new Map();
    for (let h = 0; h <= a.stepIndex; h++) {
      const f = a.steps[h];
      b.set(f.role, f);
    }
    const m = [];
    for (const [h, f] of b.entries()) {
      const g = !!c && c !== "bot" && (h === v || b.size === 1), M = g ? c : h, w = Cs(
        M,
        h,
        g ? a.actor?.displayName : void 0,
        d
      );
      m.push({
        botId: M,
        role: h,
        displayNameZh: w,
        colorHex: ws(M),
        status: "working",
        targetAnchor: f.targetAnchor,
        relativeOffset: f.role === s.role && f.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: f.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? xs : ys
      });
    }
    return m;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const b of s) o.set(b.botId, b);
    for (const b of i) o.set(b.botId, b);
    const c = Aa(Array.from(o.values())), d = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, v = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(d);
    this.cachedPresence = c, this.cachedEnteringTargets = d, a && v && this.onChange();
  }
}
const Vs = "ovs.workbench.layout.v1", qs = 356, ea = 304, Br = 580, Ks = 312, ta = 240, Or = 540, Xs = 260, fn = 168, Lr = 52, Pa = 8, Gs = 42, zr = 360, Hr = 260, Wr = 300, Js = {
  compact: 38,
  standard: 52,
  wide: 74
};
function mt(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function Ys(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function Zr(e, n, a) {
  const s = (n ? Pa : 0) + (a ? Pa : 0), c = (n ? ea : 0) + (a ? ta : Gs) + s, d = Math.min(
    zr,
    Math.max(Hr, e - c)
  );
  return e < 480 ? Math.min(d, Math.max(180, Math.floor(e * 0.45))) : d;
}
function bn(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, c = s?.leftHubActive ?? !0, d = s?.rightDrawerOpen ?? !0, v = (c ? Pa : 0) + (d ? Pa : 0), b = Zr(
    i,
    c,
    d
  ), m = Math.max(
    180,
    Math.min(Br, Math.floor(i * 0.45))
  ), h = Math.max(
    180,
    Math.min(Or, Math.floor(i * 0.4))
  );
  let f, g, M, w, k, A;
  if (c && d) {
    const B = Math.max(
      0,
      Math.floor(i - v - b)
    ), U = Math.min(ea, m), j = Math.min(ta, h);
    f = mt(a.leftHubWidth, U, m), g = mt(
      a.rightDrawerWidth,
      j,
      h
    );
    let X = f + g - B;
    if (X > 0) {
      const H = Math.max(0, g - j), z = Math.min(X, H);
      g -= z, X -= z;
    }
    if (X > 0) {
      const H = Math.max(0, f - U), z = Math.min(X, H);
      f -= z, X -= z;
    }
    if (X > 0) {
      const H = Math.min(X, Math.max(0, g - 160));
      g -= H, X -= H;
    }
    if (X > 0) {
      const H = Math.min(X, Math.max(0, f - 180));
      f -= H, X -= H;
    }
    if (X > 0) {
      const H = Math.min(X, g);
      g -= H, X -= H, f = Math.max(0, f - X);
    }
    const R = Math.max(
      0,
      Math.floor(i - g - v - b)
    ), q = Math.max(
      0,
      Math.floor(i - f - v - b)
    );
    w = Math.max(f, Math.min(m, R)), M = Math.min(ea, w), A = Math.max(g, Math.min(h, q)), k = Math.min(ta, A);
  } else if (c) {
    const B = Math.max(
      0,
      Math.floor(
        i - Gs - v - b
      )
    );
    w = Math.max(
      Math.min(ea, B),
      Math.min(m, B)
    ), M = Math.min(ea, w), f = mt(a.leftHubWidth, M, w), A = h, k = Math.min(ta, A), g = mt(a.rightDrawerWidth, k, A);
  } else if (d) {
    const B = Math.max(
      0,
      Math.floor(i - v - b)
    );
    A = Math.max(
      Math.min(ta, B),
      Math.min(h, B)
    ), k = Math.min(ta, A), g = mt(a.rightDrawerWidth, k, A), w = m, M = Math.min(ea, w), f = mt(a.leftHubWidth, M, w);
  } else
    w = m, M = Math.min(ea, w), f = mt(a.leftHubWidth, M, w), A = h, k = Math.min(ta, A), g = mt(a.rightDrawerWidth, k, A);
  const L = Lr + Pa, O = Math.max(
    0,
    Math.floor(o - L - fn)
  ), Z = Math.min(
    Wr,
    O
  ), y = Math.max(
    fn,
    Math.floor(o - L - Z)
  ), T = Math.min(fn, y), D = mt(
    a.timelineHeight,
    T,
    y
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: g,
    timelineHeight: D,
    bounds: {
      leftMin: M,
      leftMax: w,
      rightMin: k,
      rightMax: A,
      timelineMin: T,
      timelineMax: y
    }
  };
}
function Ur() {
  const e = {
    leftHubWidth: qs,
    rightDrawerWidth: Ks,
    timelineHeight: Xs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(Vs);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, c = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, d = Ys(s.trackDensity) ? s.trackDensity : e.trackDensity;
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
function Vr(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Vs,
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
function Ms() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Qo(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = l.useState(
    () => Ur()
  ), [c, d] = l.useState(() => Ms()), [v, b] = l.useState("none"), [m, h] = l.useState(!1);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const z = () => {
      const C = e.current?.getBoundingClientRect(), Q = Ms(), J = C && Number.isFinite(C.width) && C.width > 0 ? Math.round(C.width) : Q.width, de = C && Number.isFinite(C.height) && C.height > 0 ? Math.round(C.height) : Q.height;
      d(
        (oe) => oe.width === J && oe.height === de ? oe : { width: J, height: de }
      );
    };
    z(), window.addEventListener("resize", z);
    let W = null;
    return typeof ResizeObserver < "u" && e.current && (W = new ResizeObserver((G) => {
      const C = G[0];
      if (!C) return;
      const { width: Q, height: J } = C.contentRect;
      if (Q > 0 && J > 0) {
        const de = Math.round(Q), oe = Math.round(J);
        d(
          (ue) => ue.width === de && ue.height === oe ? ue : { width: de, height: oe }
        );
      }
    }), W.observe(e.current)), () => {
      window.removeEventListener("resize", z), W?.disconnect();
    };
  }, [e]);
  const f = l.useMemo(
    () => bn(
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
  ), { bounds: g, leftHubWidth: M, rightDrawerWidth: w, timelineHeight: k } = f, A = i.trackDensity, L = Js[A], O = l.useCallback(
    (z) => {
      o((W) => {
        const G = z(W);
        return Vr(G), G;
      });
    },
    []
  ), Z = l.useCallback(
    (z) => {
      Number.isFinite(z) && O((W) => {
        const G = bn(
          c.width,
          c.height,
          {
            leftHubWidth: W.leftHubWidth,
            rightDrawerWidth: W.rightDrawerWidth,
            timelineHeight: W.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), C = mt(
          z,
          G.bounds.leftMin,
          G.bounds.leftMax
        ), Q = a && s && W.rightDrawerWidth > G.rightDrawerWidth ? G.rightDrawerWidth : W.rightDrawerWidth;
        return W.leftHubWidth === C && W.rightDrawerWidth === Q ? W : { ...W, leftHubWidth: C, rightDrawerWidth: Q };
      });
    },
    [c.width, c.height, a, s, O]
  ), y = l.useCallback(() => {
    Z(qs);
  }, [Z]), T = l.useCallback(
    (z) => {
      Number.isFinite(z) && O((W) => {
        const G = bn(
          c.width,
          c.height,
          {
            leftHubWidth: W.leftHubWidth,
            rightDrawerWidth: W.rightDrawerWidth,
            timelineHeight: W.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), C = mt(
          z,
          G.bounds.rightMin,
          G.bounds.rightMax
        ), Q = a && s && W.leftHubWidth > G.leftHubWidth ? G.leftHubWidth : W.leftHubWidth;
        return W.rightDrawerWidth === C && W.leftHubWidth === Q ? W : { ...W, leftHubWidth: Q, rightDrawerWidth: C };
      });
    },
    [c.width, c.height, a, s, O]
  ), D = l.useCallback(() => {
    T(Ks);
  }, [T]), B = l.useCallback(
    (z) => {
      if (!Number.isFinite(z)) return;
      const W = mt(
        z,
        g.timelineMin,
        g.timelineMax
      );
      O(
        (G) => G.timelineHeight === W ? G : { ...G, timelineHeight: W }
      );
    },
    [g.timelineMin, g.timelineMax, O]
  ), U = l.useCallback(() => {
    const z = mt(
      Xs,
      g.timelineMin,
      g.timelineMax
    );
    O((W) => ({ ...W, timelineHeight: z }));
  }, [g.timelineMin, g.timelineMax, O]), j = l.useCallback(
    (z) => {
      Ys(z) && O(
        (W) => W.trackDensity === z ? W : { ...W, trackDensity: z }
      );
    },
    [O]
  ), X = l.useCallback(() => {
    b((z) => z === "preview" ? "none" : "preview");
  }, []), R = l.useCallback(() => {
    b((z) => z === "timeline" ? "none" : "timeline");
  }, []), q = l.useCallback(() => {
    b("none");
  }, []), H = l.useMemo(
    () => ({
      "--aio-left-hub-width": `${M}px`,
      "--aio-right-drawer-width": `${w}px`,
      "--aio-timeline-height": `${k}px`,
      "--aio-track-row-height": `${L}px`
    }),
    [M, w, k, L]
  );
  return {
    leftHubWidth: M,
    rightDrawerWidth: w,
    timelineHeight: k,
    trackDensity: A,
    trackRowHeight: L,
    bounds: g,
    expandedZone: v,
    isResizing: m,
    layoutStyle: H,
    setLeftHubWidth: Z,
    resetLeftHubWidth: y,
    setRightDrawerWidth: T,
    resetRightDrawerWidth: D,
    setTimelineHeight: B,
    resetTimelineHeight: U,
    setTrackDensity: j,
    toggleExpandPreview: X,
    toggleExpandTimeline: R,
    restoreExpandedZone: q,
    setIsResizing: h
  };
}
const qr = 16;
function ec({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: c = !1,
  stepPx: d = qr,
  title: v,
  onResizeStart: b,
  onResize: m,
  onResizeEnd: h,
  onReset: f
}) {
  const [g, M] = l.useState(!1), w = l.useRef(null), k = l.useRef(null), A = l.useRef({
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: h
  });
  A.current = {
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: h
  };
  const L = l.useCallback(() => {
    const y = w.current;
    if (y) {
      if (w.current = null, k.current = null, y.cleanup(), y.captureElement && typeof y.captureElement.releasePointerCapture == "function")
        try {
          y.captureElement.releasePointerCapture(y.pointerId);
        } catch {
        }
      M(!1), A.current.onResizeEnd?.();
    }
  }, []);
  l.useEffect(() => () => {
    L();
  }, [L]);
  const O = (y) => {
    if (typeof y.button == "number" && y.button !== 0) return;
    y.preventDefault(), y.stopPropagation(), L();
    const T = y.currentTarget, D = y.pointerId;
    if (k.current = D, typeof T.setPointerCapture == "function")
      try {
        T.setPointerCapture(D);
      } catch {
      }
    const B = n === "vertical" ? y.clientX : y.clientY, U = s, j = (R) => {
      const q = R;
      if (k.current !== null && typeof q.pointerId == "number" && q.pointerId !== k.current)
        return;
      const H = A.current, z = H.orientation === "vertical" ? q.clientX : q.clientY;
      if (!Number.isFinite(z)) return;
      const W = z - B, G = H.reverseDelta ? -W : W, C = Math.max(
        H.min,
        Math.min(Math.max(H.min, H.max), Math.round(U + G))
      );
      H.onResize(C);
    }, X = (R) => {
      R.type !== "blur" && k.current !== null && typeof R.pointerId == "number" && R.pointerId !== k.current || L();
    };
    typeof window < "u" && (window.addEventListener("pointermove", j), window.addEventListener("pointerup", X), window.addEventListener("pointercancel", X), window.addEventListener("blur", X)), w.current = {
      startPos: B,
      startValue: U,
      pointerId: y.pointerId,
      captureElement: T,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", j), window.removeEventListener("pointerup", X), window.removeEventListener("pointercancel", X), window.removeEventListener("blur", X));
      }
    }, M(!0), b?.();
  }, Z = (y) => {
    let T = 0;
    if (n === "vertical" ? y.key === "ArrowRight" ? T = 1 : y.key === "ArrowLeft" && (T = -1) : y.key === "ArrowDown" ? T = 1 : y.key === "ArrowUp" && (T = -1), T === 0) return;
    y.preventDefault();
    const D = (c ? -T : T) * d, B = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + D))
    );
    m(B);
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
      title: v ?? a,
      "data-testid": e,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: O,
      onKeyDown: Z,
      onDoubleClick: (y) => {
        y.preventDefault(), y.stopPropagation(), f();
      }
    }
  );
}
function Kr(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Xr(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Gr(e, n) {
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
function tc({
  projectName: e,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: d,
  orcaHostProbe: v,
  activeBotCount: b,
  pendingProposalCount: m,
  pendingNeedsMeCount: h = 0,
  githubBinding: f,
  orcaPopoverOpen: g,
  githubPopoverOpen: M,
  systemPopoverOpen: w,
  onRenameProject: k,
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: L,
  onToggleSplitCompare: O,
  onTogglePluginProposals: Z,
  onOpenExportModal: y,
  onToggleLocale: T,
  onToggleSystemPopover: D
}) {
  const [B, U] = l.useState(!1), [j, X] = l.useState(e), R = () => {
    U(!1);
    const G = j.trim();
    G && G !== e ? k(G) : X(e);
  }, q = Kr(v, d), H = Xr(
    n,
    v,
    d,
    b,
    m,
    h
  ), z = Gr(n, f), W = m + h;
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
              value: j,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (G) => X(G.target.value),
              onBlur: R,
              onKeyDown: (G) => {
                G.key === "Enter" && R(), G.key === "Escape" && (X(e), U(!1));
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
                X(e), U(!0);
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${q}`, "aria-hidden": "true" }),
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
              onClick: Z,
              children: /* @__PURE__ */ t.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${W})` : `Proposals / Needs Me (${W})` })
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
              onClick: O,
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
              className: `aio-pill-btn ${g ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": g,
              "aria-haspopup": "dialog",
              onClick: A,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${q}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: H })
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
              onClick: L,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${z.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: z.label })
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
              onClick: T,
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
function ac({
  presence: e,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, c] = l.useState(
    () => s ?? Date.now()
  ), [d, v] = l.useState(0), b = s ?? o, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  l.useEffect(() => {
    if (s !== void 0 || a || e.length === 0) return;
    c(Date.now());
    const f = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(f);
  }, [s, a, e]), l.useEffect(() => {
    if (typeof window > "u" || a) return;
    const f = () => v((M) => M + 1);
    window.addEventListener("resize", f);
    const g = typeof requestAnimationFrame == "function" ? requestAnimationFrame(f) : null;
    return () => {
      window.removeEventListener("resize", f), g !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(g);
    };
  }, [e, a]);
  const h = l.useMemo(
    () => a ? [] : Ar(e, n?.current, b),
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
      children: h.map(({ bot: f, point: g }) => /* @__PURE__ */ t.jsxs(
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
            transform: `translate3d(${g.x}px, ${g.y}px, 0)`,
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
const Jr = 8, Ra = 0.05, Yr = 184;
function Ss(e) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, e.onEndTransaction?.());
  }, i = (v) => {
    n && e.onMove(v);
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
      } catch (v) {
        e.onCommitError?.(v);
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
function Qr() {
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
function eo(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function to(e, n) {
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
function ao(e) {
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
function no(e, n) {
  const a = Math.max(1, Zt(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function so(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function Is(e) {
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
function nc({
  onImportMedia: e,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: c,
  botPresence: d,
  botActions: v,
  choreoEnteringTargets: b,
  canUndo: m = !1,
  canRedo: h = !1,
  lastTimelineError: f = null,
  nowMs: g,
  onSelectClip: M,
  onScrubPlayhead: w,
  onSplitAtPlayhead: k,
  onSplitClipAtFrame: A,
  onMoveClip: L,
  onTrimClip: O,
  onRippleDeleteClip: Z,
  onCloseTrackGaps: y,
  onSnapCutsToBeats: T,
  onToggleTrackSolo: D,
  onToggleTrackMute: B,
  onToggleTrackLock: U,
  onAddVideoTrack: j,
  onAddAudioTrack: X,
  onInsertMediaClip: R,
  onUpsertSubtitleCue: q,
  onUndo: H,
  onRedo: z,
  onBeginTimelineTransaction: W,
  onEndTimelineTransaction: G,
  trackDensity: C,
  onChangeTrackDensity: Q,
  isExpanded: J = !1,
  onToggleExpand: de
}) {
  const [oe, ue] = l.useState("select"), [Ze, K] = l.useState(!0), [ae, Ne] = l.useState(1), [wt, At] = l.useState("standard"), Dt = C ?? wt, Ut = l.useCallback(
    (u) => {
      Q ? Q(u) : At(u);
    },
    [Q]
  ), bt = l.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const S = Math.max(ga, Math.min(va, u)), I = Math.round(S / Ra) * Ra, _ = Math.max(ga, Math.min(va, I));
    return Number(_.toFixed(2));
  }, []), [Ct, Vt] = l.useState(!1), [He, We] = l.useState(null), [Je, Ee] = l.useState(
    null
  ), [je, gt] = l.useState(null), [Se, st] = l.useState(null), [Mt, na] = l.useState(null), [Na, sa] = l.useState(
    () => g ?? Date.now()
  ), Fe = l.useRef(null), ht = l.useRef(null), Ye = l.useRef(null), it = l.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), vt = l.useRef(null), Ae = l.useRef(null), Ue = l.useRef(null);
  Ue.current = je;
  const _e = l.useRef(null);
  _e.current = Se;
  const Qe = l.useRef(
    Qr()
  ), De = l.useRef(null), Re = l.useRef(null), Pt = g ?? Na;
  l.useEffect(() => {
    if (g !== void 0 || d.length === 0) return;
    sa(Date.now());
    const u = setInterval(() => {
      sa(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [g, d]), l.useEffect(() => () => {
    De.current?.dispose(), De.current = null, vt.current && clearTimeout(vt.current), Ae.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Ae.current);
  }, []);
  const Pe = l.useCallback((u) => {
    na(u), vt.current && clearTimeout(vt.current), vt.current = setTimeout(() => {
      na(null);
    }, 3200);
  }, []);
  l.useEffect(() => {
    if (!f) {
      Re.current = null;
      return;
    }
    f !== Re.current && (Re.current = f, Pe(f));
  }, [f, Pe]);
  const se = s.settings.fps, Ce = gr(s, 15), me = ae < 1 ? Math.max(Ce, Math.round(Ce / ae)) : Ce, rt = l.useMemo(
    () => i.reduce((u, S) => u + S.clips.length, 0),
    [i]
  ) === 0, St = l.useMemo(
    () => to(i, a),
    [i, a]
  ), ft = l.useMemo(() => vr(s), [s]), le = l.useMemo(
    () => ft.filter((u) => u.isDownbeat).map((u) => u.frame),
    [ft]
  ), ot = l.useMemo(
    () => ji(s),
    [s]
  ), ka = l.useMemo(
    () => xr(me, se, ae),
    [me, se, ae]
  ), qt = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, me) * 100)
  );
  it.current = { zoom: ae, displayTotalFrames: me, playheadPct: qt };
  const Rt = l.useCallback(
    (u, S) => {
      const I = u.getBoundingClientRect(), _ = Fe.current?.getBoundingClientRect() ?? null, V = u.scrollLeft, Y = u.clientWidth > 0 ? u.clientWidth : I.width, p = _ && _.width > 0 ? Math.max(0, _.left - I.left + V) : Yr, N = _ && _.width > 0 ? _.width : u.scrollWidth > p ? u.scrollWidth - p : Y > p ? Math.max(
        1,
        (S > 1 ? Y * S : Y) - p
      ) : 0, F = u.scrollWidth > Y ? u.scrollWidth - Y : S > 1 && Y > 0 ? Math.max(0, Math.round(Y * S) - Y) : 0;
      return {
        scrollRect: I,
        rulerRect: _,
        oldScrollLeft: V,
        viewportWidth: Y,
        gutterWidth: p,
        trackWidth: N,
        maxScrollLeft: F
      };
    },
    []
  ), ia = l.useCallback(
    (u) => {
      const S = ht.current;
      if (!S) return;
      const I = it.current, _ = Rt(S, I.zoom);
      if (_.trackWidth <= 0) return;
      let V;
      if (typeof u == "number" && Number.isFinite(u))
        V = u;
      else {
        const F = _.scrollRect.left + _.gutterWidth - _.oldScrollLeft + I.playheadPct / 100 * _.trackWidth, ee = _.scrollRect.left + _.gutterWidth, re = _.scrollRect.left + _.viewportWidth;
        F >= ee && F <= re ? V = F : V = ee + Math.max(0, re - ee) / 2;
      }
      const Y = V - _.scrollRect.left - _.gutterWidth, N = (_.oldScrollLeft + Y) / _.trackWidth * Math.max(1, I.displayTotalFrames);
      Ye.current = {
        anchorFrame: N,
        anchorViewportOffset: Y,
        gutterWidth: _.gutterWidth
      };
    },
    [Rt]
  ), ve = l.useCallback(
    (u, S) => {
      Ye.current || ia(S), Ne((I) => {
        const _ = typeof u == "function" ? u(I) : u;
        return bt(_);
      });
    },
    [ia, bt]
  );
  l.useLayoutEffect(() => {
    const u = Ye.current;
    if (!u) return;
    Ye.current = null;
    const S = ht.current;
    if (!S) return;
    const I = Rt(S, ae);
    if (I.trackWidth <= 0) return;
    const V = u.anchorFrame / Math.max(1, me) * I.trackWidth - u.anchorViewportOffset, Y = Math.max(
      0,
      Math.min(I.maxScrollLeft, Math.round(V))
    );
    S.scrollLeft = Y;
  }, [ae, me, Rt]), l.useEffect(() => {
    const u = ht.current;
    if (!u) return;
    const S = (I) => {
      if (!(I.ctrlKey || I.metaKey)) return;
      I.preventDefault();
      const _ = I.deltaY < 0, V = _ ? 1.2 : 1 / 1.2;
      ve((Y) => {
        let p = bt(Y * V);
        return _ && p <= Y && Y < va ? p = bt(Y + Ra) : !_ && p >= Y && Y > ga && (p = bt(Y - Ra)), p;
      }, I.clientX);
    };
    return u.addEventListener("wheel", S, { passive: !1 }), () => {
      u.removeEventListener("wheel", S);
    };
  }, [bt, ve]);
  const ra = l.useCallback(
    (u) => {
      const S = u && u > 0 ? u : Fe.current?.getBoundingClientRect().width || 960, I = Math.max(1, me / Math.max(1, se));
      return Math.max(10, S / I);
    },
    [me, se]
  ), Bt = l.useCallback(
    (u) => {
      const S = [];
      for (const I of i)
        for (const _ of I.clips) {
          if (u && _.id === u) continue;
          const V = _.timelineStart.value, Y = V + Zt(_, se);
          S.push(V, Y);
        }
      return S;
    },
    [i, se]
  ), Te = l.useCallback(
    (u, S) => Ti({
      rawFrame: u,
      snappingEnabled: Ze,
      snapTolerancePx: Jr,
      zoomPxPerSec: ra(S?.laneWidthPx),
      fps: se,
      playheadFrame: S?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: Bt(S?.excludeClipId),
      downbeatFrames: le
    }),
    [
      Ze,
      ra,
      se,
      o.value,
      Bt,
      le
    ]
  ), Me = l.useCallback(
    (u) => u ? i.find((S) => S.clips.some((I) => I.id === u)) ?? null : null,
    [i]
  ), be = l.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const I = St.get(u.id)?.shortLabel ?? u.name;
      return Pe(
        a === "zh-CN" ? `「${I}」轨道已锁定，请先解锁后再编辑` : `Track "${I}" is locked. Unlock it before editing.`
      ), !0;
    },
    [St, Pe, a]
  ), Ve = l.useCallback(() => {
    if (!c) return;
    const u = Me(c);
    be(u) || k(c);
  }, [c, Me, be, k]), Be = l.useCallback(() => {
    if (!c || !Z) return;
    const u = Me(c);
    be(u) || (Z(c), Pe(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    Z,
    Me,
    be,
    Pe,
    a
  ]), Kt = l.useCallback(() => {
    const u = Me(c), S = u && u.kind === "video" ? u : i.find((I) => I.kind === "video") ?? i[0];
    S && (be(S) || y(S.id));
  }, [c, Me, i, be, y]);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const u = (S) => {
      if (eo(S.target)) return;
      const I = S.key.toLowerCase();
      if ((S.metaKey || S.ctrlKey) && I === "b") {
        S.preventDefault(), Ve();
        return;
      }
      if (!(S.metaKey || S.ctrlKey || S.altKey)) {
        if (S.shiftKey && I === "z") {
          S.preventDefault(), Ne(1);
          return;
        }
        if (I === "a" || I === "v") {
          S.preventDefault(), ue("select"), We(null);
          return;
        }
        if (I === "b") {
          S.preventDefault(), ue("blade");
          return;
        }
        if (I === "n") {
          S.preventDefault(), K((_) => !_);
          return;
        }
        (S.key === "Delete" || S.key === "Backspace") && c && Z && (S.preventDefault(), Be());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    Ve,
    Be,
    c,
    Z
  ]);
  const Ot = l.useCallback(
    (u, S) => {
      const I = Math.max(1, S.width), _ = Math.min(1, Math.max(0, (u - S.left) / I)), V = Math.min(Ce, Math.round(_ * me)), Y = Te(V, {
        excludePlayhead: !0,
        laneWidthPx: I
      });
      Ee(Y.guideFrame), w(Nt(Y.frame, se));
    },
    [Ce, me, Te, w, se]
  ), wa = (u) => {
    if (u.button !== 0) return;
    const S = Fe.current;
    if (!S) return;
    u.preventDefault(), De.current?.dispose(), De.current = null;
    let I = null;
    const _ = () => {
      Ae.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Ae.current), Ae.current = null), I = null;
    }, V = () => {
      Ae.current = null, !(I === null || !Fe.current) && (Ot(I, Fe.current.getBoundingClientRect()), I = null);
    }, Y = Ss({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: W,
      onEndTransaction: () => {
        De.current = null, G?.();
      },
      onMove: (p) => {
        I = p.clientX, typeof requestAnimationFrame == "function" ? Ae.current === null && (Ae.current = requestAnimationFrame(V)) : V();
      },
      onCommit: () => {
        const p = I;
        _(), p !== null && Fe.current && Ot(p, Fe.current.getBoundingClientRect()), Ee(null);
      },
      onAbort: () => {
        _(), Ee(null);
      },
      onCommitError: (p) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", p);
      }
    });
    De.current = Y;
    try {
      const p = S.getBoundingClientRect();
      Ot(u.clientX, p);
    } catch (p) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", p), Y.dispose();
    }
  }, Xt = (u, S, I, _) => {
    if (u.button !== 0 || oe === "blade" && S === "move" || (u.stopPropagation(), be(I))) return;
    De.current?.dispose(), De.current = null;
    const Y = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), p = Math.max(1, Y?.width ?? 960), N = _.timelineStart.value, F = Math.max(1, Zt(_, se)), ee = N + F, re = Math.max(0, _.sourceRange.startTime.value), ge = no(_, se);
    let xe = 0, ye;
    if (I.kind === "video" || I.kind === "subtitle")
      for (const $ of I.clips) {
        if ($.id === _.id) continue;
        const P = $.timelineStart.value, fe = P + Zt($, se);
        fe <= N && fe > xe && (xe = fe), P >= ee && (ye === void 0 || P < ye) && (ye = P);
      }
    M(_.id);
    const Ie = {
      kind: S,
      clipId: _.id,
      sourceTrackId: I.id,
      sourceTrackKind: I.kind,
      startClientX: u.clientX,
      origStartFrame: N,
      origDurationFrames: F,
      origSourceInFrame: re,
      mediaDurationFrames: ge,
      minNeighborStartFrame: xe,
      maxNeighborEndFrame: ye,
      laneWidthPx: p,
      currentStartFrame: N,
      currentDurationFrames: F,
      targetTrackId: I.id,
      targetTrackKind: I.kind,
      deltaFrames: 0
    };
    gt(Ie), Ue.current = Ie;
    const pe = ($) => {
      const P = Ue.current;
      if (!P) return;
      const fe = $.clientX - P.startClientX, qe = Math.round(fe / P.laneWidthPx * me);
      if (P.kind === "move") {
        const $t = Math.max(0, P.origStartFrame + qe), Et = Te($t, {
          excludeClipId: P.clipId,
          laneWidthPx: P.laneWidthPx
        });
        Ee(Et.guideFrame);
        let Ke = P.targetTrackId, lt = P.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const La = document.elementsFromPoint(
            $.clientX,
            $.clientY
          );
          for (const Lt of La) {
            const Ft = Lt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Ft) {
              const dt = i.find((_t) => _t.id === Ft);
              dt && (Ke = dt.id, lt = dt.kind);
              break;
            }
          }
        }
        const xt = {
          ...P,
          currentStartFrame: Et.frame,
          targetTrackId: Ke,
          targetTrackKind: lt,
          deltaFrames: Et.frame - P.origStartFrame
        };
        Ue.current = xt, gt(xt);
      } else if (P.kind === "trim-in") {
        const $t = P.origStartFrame + qe, Et = Te($t, {
          excludeClipId: P.clipId,
          laneWidthPx: P.laneWidthPx
        }), Ke = rs({
          edge: "in",
          currentStartFrame: P.origStartFrame,
          currentEndFrame: P.origStartFrame + P.origDurationFrames,
          currentSourceInFrame: P.origSourceInFrame,
          currentSourceOutFrame: P.origSourceInFrame + P.origDurationFrames,
          mediaDurationFrames: P.mediaDurationFrames,
          requestedFrame: Et.frame,
          fps: se,
          minStartFrame: P.minNeighborStartFrame
        });
        Ee(Et.snapped ? Ke.clampedFrame : null);
        const lt = {
          ...P,
          currentStartFrame: Ke.nextStartFrame,
          currentDurationFrames: Ke.nextEndFrame - Ke.nextStartFrame,
          deltaFrames: Ke.nextStartFrame - P.origStartFrame
        };
        Ue.current = lt, gt(lt);
      } else {
        const $t = P.origStartFrame + P.origDurationFrames, Et = $t + qe, Ke = Te(Et, {
          excludeClipId: P.clipId,
          laneWidthPx: P.laneWidthPx
        }), lt = rs({
          edge: "out",
          currentStartFrame: P.origStartFrame,
          currentEndFrame: $t,
          currentSourceInFrame: P.origSourceInFrame,
          currentSourceOutFrame: P.origSourceInFrame + P.origDurationFrames,
          mediaDurationFrames: P.mediaDurationFrames,
          requestedFrame: Ke.frame,
          fps: se,
          maxEndFrame: P.maxNeighborEndFrame
        });
        Ee(Ke.snapped ? lt.clampedFrame : null);
        const xt = {
          ...P,
          currentDurationFrames: lt.nextEndFrame - lt.nextStartFrame,
          deltaFrames: lt.nextEndFrame - $t
        };
        Ue.current = xt, gt(xt);
      }
    }, $e = Ss({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: W,
      onEndTransaction: () => {
        De.current = null, G?.();
      },
      onMove: pe,
      onAbort: () => {
        Ue.current = null, gt(null), Ee(null);
      },
      onCommit: () => {
        const $ = Ue.current;
        if (Ue.current = null, gt(null), Ee(null), !!$)
          if ($.kind === "move") {
            const P = i.find(
              (fe) => fe.id === $.targetTrackId
            );
            P && P.kind !== $.sourceTrackKind ? Pe(
              a === "zh-CN" ? `「${Is($.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${$.sourceTrackKind} clip onto ${P.kind} track`
            ) : P && P.locked ? be(P) : L && ($.currentStartFrame !== $.origStartFrame || $.targetTrackId !== $.sourceTrackId) && L(
              $.clipId,
              $.targetTrackId,
              Nt($.currentStartFrame, se)
            );
          } else $.kind === "trim-in" && O ? $.deltaFrames !== 0 && O(
            $.clipId,
            "in",
            Nt($.deltaFrames, se)
          ) : $.kind === "trim-out" && O && $.deltaFrames !== 0 && O(
            $.clipId,
            "out",
            Nt($.deltaFrames, se)
          );
      },
      onCommitError: ($) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", $), Pe(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    De.current = $e;
  }, Gt = (u, S) => {
    const I = S.timelineStart.value, _ = Math.max(1, Zt(S, se)), V = I + _, p = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let N;
    if (p && p.width > 0) {
      const re = Math.min(
        1,
        Math.max(0, (u.clientX - p.left) / p.width)
      );
      N = Math.round(re * me);
    } else
      N = Math.round(I + _ / 2);
    const F = Te(N, {
      excludeClipId: S.id,
      laneWidthPx: p?.width
    }), ee = is(se);
    return _ >= ee * 2 ? Math.min(V - ee, Math.max(I + ee, F.frame)) : Math.min(V - 1, Math.max(I + 1, F.frame));
  }, It = (u, S, I) => {
    if (oe === "blade") {
      if (u.stopPropagation(), be(S)) return;
      const _ = I.timelineStart.value, V = Math.max(1, Zt(I, se)), Y = _ + V, p = is(se), N = He && He.clipId === I.id ? He.frame : Gt(u, I);
      if (V < p * 2 || N - _ < p || Y - N < p) {
        Pe(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${p} 帧` : `Cannot split: both resulting segments must be at least ${p} frames`
        ), We(null);
        return;
      }
      A ? A(I.id, N) : (w(Nt(N, se)), k(I.id)), We(null);
      return;
    }
    M(I.id);
  }, jt = (u, S, I) => {
    if (!R) return;
    const _ = u.kind === "audio" ? "audio" : "video", V = S ? i.find((p) => p.id === S) : (() => {
      const p = i.filter((F) => F.kind === _);
      return p.find((F) => !F.locked) ?? p[0];
    })();
    if (!V) return;
    if (V.kind !== _) {
      Pe(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Is(V.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (be(V)) return;
    R(V.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: I ?? o.value,
      durationFrames: Math.min(u.durationFrames, Math.round(se * 4)),
      mode: "insert"
    });
    const Y = St.get(V.id);
    Pe(
      a === "zh-CN" ? `已将素材插入到 ${Y?.shortLabel ?? V.name}` : `Inserted media onto ${Y?.shortLabel ?? V.name}`
    );
  }, et = (u, S) => {
    u.preventDefault();
    const I = u.dataTransfer?.getData("application/x-ovs-media");
    if (I)
      try {
        const _ = JSON.parse(I), V = u.currentTarget.getBoundingClientRect(), Y = V.width > 0 ? Math.min(1, Math.max(0, (u.clientX - V.left) / V.width)) : 0, p = Math.round(Y * me);
        jt(_, S.id, p);
      } catch {
      }
  }, Oe = l.useCallback(() => {
    const u = _e.current;
    if (!u || !q) {
      _e.current = null, st(null);
      return;
    }
    const S = u.text.trim();
    if (!S) {
      _e.current = null, st(null);
      return;
    }
    const I = Math.max(0, Math.round(u.startFrame)), _ = Math.max(I + 1, Math.round(u.endFrame));
    _e.current = null, st(null), q(u.trackId, u.clipId, {
      id: u.cueId,
      range: ss(
        Nt(I, se),
        Nt(_ - I, se)
      ),
      text: S
    });
  }, [q, se]), Le = l.useCallback(() => {
    _e.current = null, st(null);
  }, []), tt = (u) => {
    if (be(u) || !q) return;
    const S = u.clips[0];
    if (!S) return;
    const I = Math.max(0, o.value), _ = Math.max(12, Math.round(se * 2)), V = `cue_custom_${Date.now().toString(36).slice(-5)}`, Y = {
      id: V,
      range: ss(
        Nt(I, se),
        Nt(_, se)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    q(u.id, S.id, Y), Qe.current.open();
    const p = {
      trackId: u.id,
      clipId: S.id,
      cueId: V,
      text: Y.text,
      startFrame: I,
      endFrame: I + _
    };
    _e.current = p, st(p);
  }, Tt = d.filter(
    (u) => Us(u, Pt)
  ), Jt = v.slice(-3).reverse(), oa = Jt.length > 0 ? Jt.map((u) => ({
    id: u.id,
    name: aa[u.role].displayNameZh,
    color: aa[u.role].colorHex,
    text: u.summaryZh
  })) : Tt.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), ct = (u) => Tt.find((S) => S.targetAnchor === u) ?? null, at = (u) => {
    const S = yr(u.id, 36), I = S.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${I} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: S.map((_, V) => {
          const Y = Math.max(2, _ * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: V * 4 + 0.5,
              y: (14 - Y) / 2,
              width: 2.5,
              height: Y,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            V
          );
        })
      }
    );
  };
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${oe === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": oe,
      "data-snapping-enabled": Ze ? "true" : "false",
      "data-track-density": Dt,
      style: {
        "--aio-track-row-height": `${Js[Dt]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: oa.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : oa.map((u) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Mt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Mt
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
                  className: `aio-tool-btn ${oe === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": oe === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ue("select"), We(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${oe === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": oe === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => ue("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${Ze ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": Ze,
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
                disabled: rt || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Ve,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: rt || !c || !Z,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Be,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: rt,
                onClick: Kt,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: rt,
                onClick: T,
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
                disabled: !m || !H,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => H?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !h || !z,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => z?.(),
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
                onClick: () => Vt((u) => !u),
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
                children: Oa(o)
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
                max: Ce,
                step: 1,
                value: o.value,
                onChange: (u) => w(Nt(Number(u.target.value), se))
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
                    className: `aio-density-btn ${Dt === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": Dt === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => Ut(u.id),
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
                  disabled: ae <= ga,
                  onClick: () => ve((u) => vs(u, "out")),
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
                  min: ga,
                  max: va,
                  step: Ra,
                  value: ae,
                  onChange: (u) => ve(Number(u.target.value))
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
                  disabled: ae >= va,
                  onClick: () => ve((u) => vs(u, "in")),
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
                  onClick: () => Ne(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${J ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": J,
                title: J ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => de?.(),
                children: J ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ct && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: ot.map((u) => {
            const S = Ga(u.label), I = (u.durationFrames / Math.max(1, se)).toFixed(1);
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
                      onClick: () => jt(u),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        rt && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: ht, children: /* @__PURE__ */ t.jsxs(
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
                    ref: Fe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Ce,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: wa,
                    children: [
                      ka.map((u) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      Je !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Je / Math.max(1, me) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${qt}%` },
                          title: Oa(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((u) => {
                const S = St.get(u.id), I = S?.anchor ?? `track:${u.id}`, _ = S?.shortLabel ?? u.name, V = ct(I), Y = je !== null && je.kind === "move" && je.targetTrackId === u.id && je.sourceTrackId !== u.id, p = b?.[u.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${Y ? "aio-track-drop-target" : ""} ${p !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": I,
                    "data-ovs-choreo-entering": p !== void 0 ? "true" : void 0,
                    style: V || p !== void 0 ? {
                      ...V ? {
                        boxShadow: `inset 0 0 0 1.5px ${V.colorHex}`,
                        background: `${V.colorHex}12`
                      } : {},
                      ...p !== void 0 ? { "--stagger-index": p } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: _ }),
                          V && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${I}`,
                              style: { background: V.colorHex },
                              children: V.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && q && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => tt(u),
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
                              onClick: () => U(u.id),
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
                          onDrop: (N) => et(N, u),
                          onMouseLeave: () => {
                            He?.trackId === u.id && We(null);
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
                            ft.filter((N) => N.isDownbeat).map((N) => {
                              const F = Math.min(
                                100,
                                N.frame / Math.max(1, me) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${F}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${N.id}`
                              );
                            }),
                            Je !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Je / Math.max(1, me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            He && He.trackId === u.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, He.frame / Math.max(1, me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${qt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (N) => N.subtitleCues.map((F) => {
                                const ee = F.range.startTime.value, re = Math.max(1, F.range.duration.value), ge = ee / Math.max(1, me) * 100, xe = Math.max(
                                  8,
                                  re / Math.max(1, me) * 100
                                ), ye = Se !== null && Se.cueId === F.id, Ie = b?.[F.id], pe = `clip:${F.id}`, $e = ct(pe);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${ye ? "aio-subtitle-editing" : ""} ${Ie !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${F.id}`,
                                    "data-ovs-target": pe,
                                    "data-ovs-choreo-entering": Ie !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${ge}%`,
                                      width: `${xe}%`,
                                      opacity: u.muted ? 0.45 : 1,
                                      ...$e ? {
                                        borderColor: $e.colorHex,
                                        boxShadow: `0 0 0 1.5px ${$e.colorHex}`
                                      } : {},
                                      ...Ie !== void 0 ? { "--stagger-index": Ie } : {}
                                    },
                                    onClick: () => M(N.id),
                                    onDoubleClick: ($) => {
                                      if ($.stopPropagation(), be(u)) return;
                                      Qe.current.open();
                                      const P = {
                                        trackId: u.id,
                                        clipId: N.id,
                                        cueId: F.id,
                                        text: F.text,
                                        startFrame: ee,
                                        endFrame: ee + re
                                      };
                                      _e.current = P, st(P);
                                    },
                                    children: ye ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: ($) => $.stopPropagation(),
                                        onPointerDown: ($) => $.stopPropagation(),
                                        onBlur: ($) => {
                                          const P = $.relatedTarget, fe = !!(P && $.currentTarget.contains(P));
                                          Qe.current.handleBlur(
                                            fe,
                                            Oe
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
                                              value: Se.text,
                                              onChange: ($) => {
                                                const P = $.target.value;
                                                st((fe) => {
                                                  const qe = fe ? { ...fe, text: P } : null;
                                                  return _e.current = qe, qe;
                                                });
                                              },
                                              onKeyDown: ($) => {
                                                ($.key === "Enter" || $.key === "Escape") && ($.preventDefault(), Qe.current.handleKeyDown(
                                                  $.key,
                                                  Oe,
                                                  Le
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
                                              value: Se.startFrame,
                                              onChange: ($) => {
                                                const P = Number($.target.value);
                                                st((fe) => {
                                                  const qe = fe ? { ...fe, startFrame: P } : null;
                                                  return _e.current = qe, qe;
                                                });
                                              },
                                              onKeyDown: ($) => {
                                                ($.key === "Enter" || $.key === "Escape") && ($.preventDefault(), Qe.current.handleKeyDown(
                                                  $.key,
                                                  Oe,
                                                  Le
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
                                              value: Se.endFrame,
                                              onChange: ($) => {
                                                const P = Number($.target.value);
                                                st((fe) => {
                                                  const qe = fe ? { ...fe, endFrame: P } : null;
                                                  return _e.current = qe, qe;
                                                });
                                              },
                                              onKeyDown: ($) => {
                                                ($.key === "Enter" || $.key === "Escape") && ($.preventDefault(), Qe.current.handleKeyDown(
                                                  $.key,
                                                  Oe,
                                                  Le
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
                                                Qe.current.handleExplicitSave(
                                                  Oe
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
                                        children: F.text
                                      }
                                    )
                                  },
                                  F.id
                                );
                              })
                            ) : u.clips.map((N) => {
                              const F = je?.clipId === N.id, ee = F ? je.currentStartFrame : N.timelineStart.value, re = F ? je.currentDurationFrames : Math.max(1, Zt(N, se)), ge = ee / Math.max(1, me) * 100, xe = Math.max(
                                4,
                                re / Math.max(1, me) * 100
                              ), ye = N.id === c, Ie = `clip:${N.id}`, pe = ct(Ie), $e = b?.[N.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": ye,
                                  "data-testid": `timeline-clip-${N.id}`,
                                  "data-clip-start-frame": ee,
                                  "data-clip-duration-frames": re,
                                  "data-ovs-target": Ie,
                                  "data-ovs-choreo-entering": $e !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${ao(u.kind)} ${ye ? "clip-selected" : ""} ${F ? "clip-dragging" : ""} ${$e !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${ge}%`,
                                    width: `${xe}%`,
                                    opacity: u.muted ? 0.45 : 1,
                                    ...pe ? {
                                      borderColor: pe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${pe.colorHex}`
                                    } : {},
                                    ...$e !== void 0 ? { "--stagger-index": $e } : {}
                                  },
                                  onPointerDown: ($) => Xt($, "move", u, N),
                                  onMouseMove: ($) => {
                                    if (oe !== "blade" || u.locked) return;
                                    const P = Gt($, N);
                                    We({
                                      trackId: u.id,
                                      clipId: N.id,
                                      frame: P
                                    });
                                  },
                                  onClick: ($) => It($, u, N),
                                  onKeyDown: ($) => {
                                    ($.key === "Enter" || $.key === " ") && ($.preventDefault(), M(N.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${N.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: ($) => Xt($, "trim-in", u, N)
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
                                      pe && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${N.id}`,
                                          style: { background: pe.colorHex },
                                          children: pe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && at(N),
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
                                    F && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: so(je.deltaFrames, se)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${N.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: ($) => Xt($, "trim-out", u, N)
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
const io = [0.5, 1, 1.5];
function ro({
  locale: e,
  request: n,
  ceilingUsd: a,
  onChangeCeilingUsd: s
}) {
  const i = e === "zh-CN", o = n.recommendedCeilingUsd || 0.5, c = Number.isFinite(a) && a > 0 ? a : o, [d, v] = l.useState(() => c.toFixed(2)), [b, m] = l.useState(!1);
  return l.useEffect(() => {
    b || v(c.toFixed(2));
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
                  v(f);
                  const g = Number.parseFloat(f);
                  Number.isFinite(g) && g > 0 && s(g);
                },
                onBlur: () => {
                  m(!1);
                  const h = Number.parseFloat(d);
                  if (Number.isFinite(h) && h > 0) {
                    const f = Math.min(1e3, Math.max(0.01, h));
                    s(f), v(f.toFixed(2));
                  } else
                    v(c.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: io.map((h) => {
            const f = Math.abs(c - h) < 1e-3, g = Math.abs(h - o) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${f ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${h.toFixed(2)}`,
                onClick: () => {
                  m(!1), v(h.toFixed(2)), s(h);
                },
                children: [
                  "$",
                  h.toFixed(2),
                  g ? i ? "（推荐）" : " (Rec)" : ""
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
const oo = {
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
function co(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function lo({
  locale: e,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: d,
  errorMessage: v,
  actionPending: b = !1,
  onSelectOption: m,
  onFreeformReply: h,
  onToggleSplitComparePatch: f,
  onToggleAutoApprovePolicy: g,
  onRollbackConflictAudit: M
}) {
  const [w, k] = l.useState(""), [A, L] = l.useState({}), [O, Z] = l.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), y = l.useRef(!0), T = l.useRef(!1), [D, B] = l.useState(!1);
  l.useEffect(() => (y.current = !0, () => {
    y.current = !1;
  }), []);
  const U = oo[n.triggerKind], j = i ?? $i, X = [...n.options].sort((C, Q) => C.recommended && !Q.recommended ? -1 : !C.recommended && Q.recommended ? 1 : 0), R = a ? Math.round(
    a.steps.reduce((C, Q) => {
      const J = A[Q.stepId], de = J?.enabledByUser ?? Q.enabledByUser, oe = !!J?.downgradeToLocal;
      return !de || oe || Q.routeTier !== "external_paid_hero" ? C : C + Q.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, q = (C) => {
    C.preventDefault();
    const Q = w.trim();
    Q && (h(n, Q), k(""));
  }, H = s?.candidates[0] ?? null, z = Ga(n.pausedNodeId), W = new Set(c), G = (o ?? []).filter(
    (C) => !W.has(C.auditId)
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
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${z}` : `Paused: ${z}` })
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
                const Q = A[C.stepId], J = Q?.enabledByUser ?? C.enabledByUser, de = !!Q?.downgradeToLocal, oe = co(C, de);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${J ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${C.stepId}`,
                    "data-route-tier": de ? "local_zero_cost" : C.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: J,
                            onChange: (ue) => L((Ze) => ({
                              ...Ze,
                              [C.stepId]: {
                                ...Ze[C.stepId],
                                enabledByUser: ue.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: C.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${oe.cls}`, children: oe.label }),
                        C.routeTier === "external_paid_hero" && !de && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${C.stepId}`,
                            onClick: () => L((ue) => ({
                              ...ue,
                              [C.stepId]: {
                                ...ue[C.stepId],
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
          ro,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: O,
            onChangeCeilingUsd: Z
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
              H && s.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    H.score.weightedTotal,
                    " 分"
                  ] }),
                  f && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${d === H.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => f(
                        H.candidateId,
                        H.patchPayload
                      ),
                      children: d === H.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: H.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: H.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: H.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: H.score.narrativeIntegrityScore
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
                      C.origin === "hybrid_merged" ? "融合最优" : C.authorBotIds.map((J) => Ga(J)).join(" + "),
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
              g && /* @__PURE__ */ t.jsx(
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
                        onChange: (C) => g(C.target.checked)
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
        v && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${n.decisionId}`,
            children: v
          }
        ),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: X.map((C) => {
          const Q = n.providerBudgetRequest, de = !!Q && C.actionType === "approve_plan" ? Q?.pricingUnknown ? `允许并预留 $${O.toFixed(2)} 上限${C.recommended ? "（推荐）" : ""}` : Math.abs(O - (Q?.recommendedCeilingUsd ?? 0)) < 1e-3 ? C.labelZh : `确认生成（上限 $${O.toFixed(2)}）${C.recommended ? "（推荐）" : ""}` : C.labelZh;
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
                if (b || T.current) return;
                const oe = n.providerBudgetRequest && C.actionType === "approve_plan" ? {
                  ...C,
                  payload: {
                    ...C.payload,
                    maxBudgetCeilingUsd: O
                  }
                } : C;
                T.current = !0;
                const ue = m(
                  n,
                  oe,
                  A
                );
                ue && typeof ue.then == "function" ? (B(!0), ue.finally(() => {
                  T.current = !1, y.current && B(!1);
                }).catch(() => {
                })) : T.current = !1;
              },
              children: de
            },
            C.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: q, children: [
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
function uo(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function ya(e, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), s = new Int32Array(e.length), i = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? a[++m] = 1 : e[m] === "(" ? i.push(m) : e[m] === ")" && i.length && (s[i.pop()] = m);
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), d = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    o[m] = e[m] === "`" ? m : o[m + 1], c[m] = !a[m] && e[m] === "*" ? m : c[m + 1], d[m] = !a[m] && e[m] === "]" ? m : d[m + 1];
  const v = [];
  let b = 0;
  for (let m = 0; m < e.length; m++) {
    let h, f;
    if (a[m + 1])
      f = m + 1, h = e[f];
    else if (e[m] === "`" && o[m + 1] > m + 1)
      f = o[m + 1], h = /* @__PURE__ */ t.jsx("code", { children: e.slice(m + 1, f) }, m);
    else if (e[m] === "[") {
      const g = d[m + 1];
      if (g <= m + 1 || e[g + 1] !== "(" || (f = s[g + 1], f <= g + 2)) continue;
      const M = uo(e.slice(g + 2, f)), w = ya(e.slice(m + 1, g), n + 1);
      h = M ? /* @__PURE__ */ t.jsx("a", { href: M, target: "_blank", rel: "noopener noreferrer", children: w }, m) : /* @__PURE__ */ t.jsx(l.Fragment, { children: w }, m);
    } else if (e[m] === "*") {
      const g = e[m + 1] === "*", M = m + (g ? 2 : 1), w = c[M] ?? 0;
      if (w <= M || g && e[w + 1] !== "*") continue;
      const k = ya(e.slice(M, w), n + 1);
      f = w + (g ? 1 : 0), h = g ? /* @__PURE__ */ t.jsx("strong", { children: k }, m) : /* @__PURE__ */ t.jsx("em", { children: k }, m);
    } else continue;
    v.push(e.slice(b, m), h), b = f + 1, m = f;
  }
  return v.push(e.slice(b)), v;
}
const Qs = /^\s*```/, ei = /^\s*(#{1,6})\s+(.+)$/, Mn = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Fa = /^\s*>\s?/, js = (e) => Qs.test(e) || ei.test(e) || Mn.test(e) || Fa.test(e);
function Sn(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function mo(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = Sn(e), s = Sn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const Ts = (e) => ya(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function $s(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(l.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    ya(n)
  ] }, a));
}
function ho({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const c = o.match(ei), d = o.match(Mn), v = mo(o, n[s]);
    if (Qs.test(o)) {
      const b = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) b.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: b.join(`
`) }) }, i));
    } else if (c) {
      const b = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(b, { children: ya(c[2]) }, i));
    } else if (d) {
      const b = d[2] !== void 0, m = [d[3]];
      for (; ; ) {
        const f = n[s]?.match(Mn);
        if (!f || b !== (f[2] !== void 0)) break;
        m.push(f[3]), s++;
      }
      const h = b ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(h, { start: b ? Number(d[2]) : void 0, children: m.map((f, g) => /* @__PURE__ */ t.jsx("li", { children: ya(f) }, g)) }, i));
    } else if (Fa.test(o)) {
      const b = [o.replace(Fa, "")];
      for (; s < n.length && Fa.test(n[s]); ) b.push(n[s++].replace(Fa, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: $s(b) }, i));
    } else if (v) {
      s++;
      const b = [];
      for (; s < n.length && n[s].trim() && !js(n[s]); )
        b.push(Sn(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((m, h) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[h] }, children: Ts(m) }, h)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: b.map((m, h) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((f, g) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[g] }, children: Ts(m[g] ?? "") }, g)) }, h)) })
      ] }) }, i));
    } else {
      const b = [o];
      for (; s < n.length && n[s].trim() && !js(n[s]); ) b.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: $s(b) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function po({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = e, [c, d] = l.useState(!1), [v, b] = l.useState(!1), [m, h] = l.useState(
    e.contactSheetPreviewDataUrl
  ), [f, g] = l.useState(!1), [M, w] = l.useState(null), k = m ?? e.contactSheetPreviewDataUrl, A = async () => {
    const y = !c;
    if (d(y), w(null), y && !k && a && (e.videoPath || e.contactSheetPngPath)) {
      g(!0);
      try {
        const T = await a({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        T && T.startsWith("data:image/png;base64,") && h(T);
      } catch (T) {
        w(
          T instanceof Error ? T.message : "接触表预览加载失败。"
        );
      } finally {
        g(!1);
      }
    }
  }, L = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", O = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", Z = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${L}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: O })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Ei.map((y) => {
          const T = _i[y], D = o.dimensions[y];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${D.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: T.labelZh }),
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
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((y, T) => /* @__PURE__ */ t.jsx("li", { children: y }, T)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": c,
              onClick: () => void A(),
              children: c ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": v,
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
              ) : !f && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: Z ? `已生成本地 1920x1080 接触表（${Z}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ t.jsx(
          qi,
          {
            open: v,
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
function fo({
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
function bo(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function go(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function vo({ messageId: e, steps: n, live: a }) {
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
function xo(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const yo = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Es = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, No = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function ko(e) {
  return aa[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function wo(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function sc({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: d,
  permissionMode: v = "ask_before_generating",
  budgetGuard: b = Pi,
  costLedger: m = [],
  vaultRecords: h = [],
  onRefreshProviderBalance: f,
  activeExecutionPlan: g = null,
  pendingNeedsMeCards: M = [],
  conflictSessions: w = [],
  autoApprovePolicy: k,
  conflictAuditLog: A = [],
  rolledBackAuditIds: L = [],
  initialCostLedgerOpen: O = !1,
  roomTitle: Z = null,
  roomMode: y = "local_builtin_studio",
  orcaGroupTitle: T,
  orcaConnected: D = !1,
  discoveredBots: B,
  defaultResponderBotId: U = "director-bot",
  roomMessages: j = [],
  harnessManifest: X,
  continueInOrcaNote: R = null,
  orcaDispatchFeedback: q,
  projectName: H = "未命名工程",
  environments: z = [],
  activeEnvironmentId: W = "local",
  onSelectEnvironment: G,
  installedEngines: C = [],
  loadingEngines: Q = !1,
  engineModels: J = [],
  loadingModels: de = !1,
  selectedAgentId: oe = null,
  selectedModelId: ue = null,
  selectedEffort: Ze = null,
  onSelectEngine: K,
  onSelectModel: ae,
  onSelectEffort: Ne,
  memberSessions: wt = [],
  activeSessionId: At = null,
  loadingSessions: Dt = !1,
  onOpenSessionsPopover: Ut,
  onSelectSession: bt,
  onCreateNewSession: Ct,
  onRenameSession: Vt,
  mentionOnlyMode: He = !1,
  onToggleMentionOnlyMode: We,
  onSteerNowMessage: Je,
  onResolveRuntimeApproval: Ee,
  onRecoverFailedMessage: je,
  onOpenRoleSoulEditor: gt,
  queuedFollowUps: Se = [],
  nativeFollowUp: st = !1,
  canRetryOrcaReply: Mt,
  onRetryOrcaReply: na,
  canUndoChatActions: Na,
  onUndoChatActions: sa,
  onAdoptChatActions: Fe,
  onConfirmChatMedia: ht,
  onConfirmAllChatMedia: Ye,
  teamLiveStatus: it = [],
  initialTeamMenuOpen: vt = !1,
  initialMoreMenuOpen: Ae = !1,
  initialMembersPopoverOpen: Ue = !1,
  onSetDefaultResponderBotId: _e,
  onOpenManageBotsDrawer: Qe,
  onOpenImportOrcaGroupWizard: De,
  onOpenCreateTeamTemplateWizard: Re,
  onRetryOrcaDispatch: Pt,
  onPickAttachments: Pe,
  onDropAttachments: se,
  onSendRoomMessage: Ce,
  onInterruptTurn: me,
  onQueueFollowUp: pt,
  onRunFourBotDemo: rt,
  onSendInstruction: St,
  onAcceptPatch: ft,
  onRetryPatch: le,
  onRejectPatch: ot,
  onToggleComparePatch: ka,
  onPromoteTakeProposal: qt,
  onChangePermissionMode: Rt,
  onUpdateBudgetCap: ia,
  onSelectNeedsMeOption: ve,
  onFreeformNeedsMeReply: ra,
  onToggleSplitCompareCandidate: Bt,
  onToggleAutoApprovePolicy: Te,
  onRollbackConflictAudit: Me,
  shotRoutingPreview: be = null,
  onOpenModelSettings: Ve,
  virtualGroupRelayStatus: Be = null,
  onStopTeamCollaboration: Kt,
  defaultAestheticScopeTag: Ot,
  onLoadContactSheetPreview: wa,
  onSubmitTasteCorrection: Xt,
  onDirectExportFromAesthetic: Gt,
  hostAdapter: It,
  onProviderNeedsMeCard: jt,
  onApproveUniversalProviderBudget: et,
  onRejectUniversalProviderBudget: Oe,
  onUpsertNeedsMeCard: Le,
  onDismissNeedsMeCard: tt,
  disableProviderNeedsMeSubscription: Tt = !1,
  pendingNeedsMeDecisionIds: Jt,
  onResumeApprovedProviderTurn: oa
}) {
  const [ct, at] = l.useState(""), [u, S] = l.useState(vt), [I, _] = l.useState(Ae), [V, Y] = l.useState(
    Ue
  ), [p, N] = l.useState(O), [F, ee] = l.useState(!1), [re, ge] = l.useState(!1), [xe, ye] = l.useState(!1), [Ie, pe] = l.useState(!1), [$e, $] = l.useState({}), [P, fe] = l.useState([]), [qe, $t] = l.useState(null), [Et, Ke] = l.useState(!1), [lt, xt] = l.useState(!1), [La, Lt] = l.useState(!1), [zt, Ft] = l.useState(null), [dt, _t] = l.useState(), [ca, Fn] = l.useState(-1), [ii, ri] = l.useState([]), Ca = l.useRef(), [oi, ci] = l.useState({}), [An, Ya] = l.useState([]), [li, za] = l.useState(null), [Pn, di] = l.useState({}), ut = l.useRef(/* @__PURE__ */ new Set()), [ui, la] = l.useState(() => /* @__PURE__ */ new Set()), Qa = l.useRef(Le);
  Qa.current = Le;
  const en = Tt ? void 0 : It?.onProviderNeedsMeCard ?? jt;
  l.useEffect(() => {
    if (!en) return;
    const r = en((x) => {
      if (Qa.current) {
        Qa.current(x);
        return;
      }
      Ya((E) => {
        const te = E.findIndex((ce) => ce.decisionId === x.decisionId);
        return te >= 0 ? E.map((ce, he) => he === te ? x : ce) : [...E, x];
      });
    });
    return () => {
      r?.();
    };
  }, [en]);
  const da = l.useMemo(() => {
    const r = /* @__PURE__ */ new Map();
    for (const x of M)
      r.set(x.decisionId, x);
    for (const x of An)
      r.has(x.decisionId) || r.set(x.decisionId, x);
    return Array.from(r.values());
  }, [M, An]), mi = async (r, x, E) => {
    if (ut.current.has(r.decisionId))
      return;
    if (za(null), ve) {
      ut.current.add(r.decisionId), la(new Set(ut.current));
      try {
        await ve(r, x, E);
      } finally {
        ut.current.delete(r.decisionId), la(new Set(ut.current));
      }
      return;
    }
    if (!r.providerBudgetRequest) return;
    const te = r.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const ce = It?.rejectUniversalProviderBudget ?? Oe;
      ut.current.add(r.decisionId), la(new Set(ut.current));
      try {
        ce && await Promise.resolve(ce({ decisionId: r.decisionId })).catch(
          () => {
          }
        );
      } finally {
        ut.current.delete(r.decisionId), la(new Set(ut.current)), Ya(
          (he) => he.filter((Xe) => Xe.decisionId !== r.decisionId)
        ), tt?.(r.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const ce = It?.approveUniversalProviderBudget ?? et;
      if (!ce) {
        za(
          e === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const he = x.payload?.maxBudgetCeilingUsd, Xe = typeof he == "number" && Number.isFinite(he) && he > 0 ? he : te.recommendedCeilingUsd;
      ut.current.add(r.decisionId), la(new Set(ut.current));
      try {
        const nt = await ce({
          projectId: te.projectId,
          providerId: te.providerId,
          modelId: te.modelId,
          inputSha256: te.inputSha256,
          maxBudgetCeilingUsd: Xe,
          decisionId: r.decisionId
        });
        if (!nt.ok) {
          za(nt.messageZh);
          return;
        }
        Ya((qa) => qa.filter((Da) => Da.decisionId !== r.decisionId)), tt?.(r.decisionId), oa?.({
          card: r,
          approvalToken: nt.approvalToken,
          maxBudgetCeilingUsd: nt.maxBudgetCeilingUsd
        }), Ce?.({
          content: `已批准 ${te.modelId} 单次预算上限 $${nt.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${nt.approvalToken} 继续执行。`
        });
      } catch (nt) {
        za(
          nt instanceof Error ? nt.message : e === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        ut.current.delete(r.decisionId), la(new Set(ut.current));
      }
    }
  }, Bn = l.useRef(null), On = l.useRef(null), Ln = l.useRef(null), tn = l.useRef(null), Ha = l.useRef(!0), zn = l.useRef(0), Hn = j.some((r) => r.turnTrace?.state === "working"), [hi, Wn] = l.useState(Date.now), yt = l.useRef(null), Zn = l.useRef(null), Un = Di(m);
  l.useEffect(() => {
    const r = tn.current;
    r && Ha.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [j]), l.useEffect(() => {
    const r = tn.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      Ha.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), l.useEffect(() => {
    if (!Hn) return;
    Wn(Date.now());
    const r = setInterval(() => Wn(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [Hn]);
  const an = B?.filter((r) => r.origin === "orca_real_bot") ?? [], ua = y === "orca_linked_group" ? an.filter(os) : [], ma = ua.length > 0 ? ua : Ri(U), Vn = dt?.query ?? "", qn = ua.filter(({ displayName: r }) => r.toLowerCase().includes(Vn)), Kn = /* @__PURE__ */ new Set([...ii, ...[...j].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), Xn = [
    ...Fi.some((r) => r.includes(Vn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Kn).flatMap((r) => qn.filter(({ botId: x }) => x === r))
  ], Gn = qn.filter(({ botId: r }) => !Kn.has(r)), ha = [...Xn, ...Gn], Ma = !!(dt && ha.length);
  l.useEffect(() => {
    if (Ca.current === void 0 || !yt.current) return;
    const r = Ca.current;
    Ca.current = void 0, yt.current.focus(), yt.current.setSelectionRange(r, r);
  }, [ct]);
  const Sa = ua.filter((r) => !r.paused).length, pa = ua.length > 0 ? "orca_linked_group" : "local_builtin_studio", Jn = pa === "local_builtin_studio" && an.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    an.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: De, children: "导入已有团队" })
  ] }), Ia = ma.find((r) => r.botId === U) ?? ma[0] ?? null, ja = X ?? Ai({
    roomMode: pa,
    orcaConnected: D,
    linkedBotCount: Sa
  }), fa = [...j].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Yt = () => {
    S(!1), _(!1), Y(!1);
  }, ze = () => {
    _t(void 0), xt(!1), Lt(!1), N(!1), ee(!1), ge(!1), ye(!1), pe(!1);
  }, Yn = u || I || V || Ma || lt || La || p || F || re || xe || Ie;
  l.useEffect(() => {
    if (!Yn) return;
    const r = (E) => {
      E.key === "Escape" && (Yt(), ze());
    }, x = (E) => {
      const te = E.target;
      if (te instanceof Node) {
        if (!Bn.current?.contains(te)) {
          Yt(), ze();
          return;
        }
        On.current?.contains(te) || Yt(), Ln.current?.contains(te) || ze();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [Yn]);
  const pi = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, nn = (r, x) => {
    const E = r.slice(0, x), te = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(E), ce = te?.[1]?.toLowerCase();
    if (ce === void 0 || ce.includes(" ") && !ua.some(({ displayName: nt }) => nt.toLowerCase().startsWith(ce))) {
      _t(void 0);
      return;
    }
    const he = x - (te?.[1]?.length ?? 0) - 1, Xe = r[he - 1];
    if (Xe && /[._%+@-]/.test(Xe)) {
      _t(void 0);
      return;
    }
    dt?.start === he && dt.end === x && dt.query === ce || (_t({ start: he, end: x, query: ce }), Fn(-1), Lt(!1), N(!1));
  }, fi = (r, x) => {
    at(r), r.startsWith("/") ? (xt(!0), _t(void 0), Lt(!1), N(!1)) : (xt(!1), nn(r, x));
  }, sn = async (r) => {
    $t(null);
    try {
      const x = await r();
      fe((E) => [...new Map(
        [...E, ...x].map((te) => [te.filePath, te])
      ).values()].slice(0, 16));
    } catch (x) {
      $t(x instanceof Error ? x.message : String(x));
    }
  }, Qn = (r) => sn(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: Oi(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), bi = (r) => {
    r.preventDefault(), Ke(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (se ? sn(() => se(x)) : Qn(x));
  }, Wa = (r = "idle") => {
    const x = ct.trim();
    if (!(!x && P.length === 0)) {
      if (r === "steer_now" && Je) {
        Je({
          content: x,
          ...P.length > 0 ? { attachments: P } : {},
          ...zt ? { selectedSkillId: zt } : {}
        }), at(""), fe([]), Ft(null), ze(), yt.current && (yt.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !st && pt) {
        pt(x), at(""), Ft(null), yt.current && (yt.current.style.height = "auto");
        return;
      }
      Ce ? Ce({
        content: x,
        ...P.length > 0 ? { attachments: P } : {},
        ...zt ? { selectedSkillId: zt } : {}
      }) : St(x), at(""), fe([]), Ft(null), ze(), yt.current && (yt.current.style.height = "auto");
    }
  }, gi = (r) => {
    r.preventDefault(), Wa(fa ? "queue" : "idle");
  }, vi = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (Ma) {
        if (r.key === "Escape") {
          r.preventDefault(), _t(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const x = ha.length, E = ca < 0 ? r.key === "ArrowDown" ? 0 : x - 1 : (ca + (r.key === "ArrowDown" ? 1 : -1) + x) % x;
          Fn(E), document.getElementById(`mention-option-${ha[E]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const x = ha[Math.max(ca, 0)];
          x && es(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), Wa(fa ? "queue" : "idle"));
    }
  }, es = (r) => {
    if (!dt) return;
    const x = `@${r.displayName} `, E = ct.slice(dt.end).replace(/^ +/, "");
    Ca.current = dt.start + x.length, at(ct.slice(0, dt.start) + x + E), r.botId !== "everyone" && ri((te) => [r.botId, ...te.filter((ce) => ce !== r.botId)]), _t(void 0);
  }, xi = (r) => {
    ci((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, Ht = Ia ? Ia.displayName : "分镜导演", rn = C.find((r) => r.agentId === oe) ?? C.find((r) => r.isDefault) ?? C[0] ?? null, Qt = J.find((r) => r.modelId === ue) ?? J.find((r) => r.isDefault) ?? J[0] ?? null, yi = z.find((r) => r.id === W) ?? z[0] ?? { label: "本机" }, Za = wt.find((r) => r.sessionId === At) ?? null, Ua = D && C.length > 0, ts = Ua ? [
    rn?.displayName ?? rn?.agentId,
    Qt?.label ?? Qt?.modelId,
    Qt && Qt.effortsKnown !== !1 && Qt.efforts.length > 0 ? Ze ?? Qt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", as = new Map(it.map((r) => [r.botId, r])), Ni = it.filter(({ state: r }) => r === "working").length, Ta = ja.mcpServers[0], on = Z?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), $a = pa === "orca_linked_group" ? `${Sa} 位真实 Bot 已连接 · ${Ni} 位工作中 · 默认负责人：${Ht}` : `本地协作模式 · 默认负责人：${Ht}（连接 Orca 后可切换真实团队）`, ki = new Set(L), Ea = [...A].reverse().find((r) => !ki.has(r.auditId)), wi = s.length > 0 || i.length > 0, ns = j.length > 0 || da.length > 0 || !!(be && be.length > 0) || !!(Ea && Me), Va = b.projectCostCapUsd <= 0 || b.runCostCapUsd <= 0, _a = Va ? e === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Un.toFixed(2)}/$${wo(
    b.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: Bn,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": pa,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: On,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Sa > 0 && D ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Sa > 0 && D ? "green" : "muted",
                    title: T ? `${T} · ${$a}` : $a,
                    "aria-label": T ? `${T} · ${$a}` : $a
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": T ? !0 : void 0, title: T ?? on, children: T ? `Orca Group · ${T}` : on }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": V,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Ht}）`,
                    onClick: () => {
                      const r = !V;
                      Yt(), Y(r);
                    },
                    children: [
                      pa === "local_builtin_studio" ? "内置预览 · " : "",
                      ma.length,
                      " 人"
                    ]
                  }
                ),
                da.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      da.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${u ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": u,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !u;
                      Yt(), S(r);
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
                      const r = !I;
                      Yt(), _(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              V && /* @__PURE__ */ t.jsxs(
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
                        Ht,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: pa === "orca_linked_group" ? `${Sa} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    ma.map((r) => {
                      const x = r.botId === Ia?.botId, E = D && r.origin === "orca_real_bot" && os(r) && !r.paused, te = as.get(r.botId), ce = te?.state === "waiting" ? "dot-warn" : te?.state === "offline" ? "dot-muted" : E ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": E ? "green" : "muted",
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
                                r.paused ? "暂停" : te ? Es[te.state] : E ? "在线" : "待命"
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
                                  _e?.(r.botId), Y(!1);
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
              u && /* @__PURE__ */ t.jsxs(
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
                          S(!1), De?.();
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
                          S(!1), Re?.();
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
                          S(!1), Qe?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    gt && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          S(!1), gt(Ia?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    Ta && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ta.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: Ta.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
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
                        disabled: n,
                        onClick: () => {
                          _(!1), rt("brand-15s-flagship");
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
                          _(!1), rt("tech-unboxing-15s");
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
                          _(!1), rt("mood-color-demo");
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
                          _(!1), ze(), N((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          _a,
                          "）"
                        ]
                      }
                    ),
                    Ve && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          _(!1), Ve();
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
        it.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: ma.map(({ botId: r, displayName: x }) => {
          const E = as.get(r);
          return E && /* @__PURE__ */ t.jsxs("div", { "data-state": E.state, "data-active-chat-id": E.activeChatId, title: E.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              Es[E.state]
            ] }),
            E.activeSummary && /* @__PURE__ */ t.jsx("small", { children: E.activeSummary })
          ] }, r);
        }) }),
        Jn,
        Be && !Be.cancelled && (Be.activeRelays.length > 0 || Be.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                e === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, Be.hopCount)}/${Be.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, Be.hopCount)}/${Be.maxHops})`,
                Be.queuedTargets.length > 0 && (e === "zh-CN" ? ` · 排队 ${Be.queuedTargets.length} 项` : ` · ${Be.queuedTargets.length} queued`)
              ] }),
              Kt && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Kt,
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
            ref: tn,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? Ha.current = !0 : r.scrollTop < zn.current && (Ha.current = !1), zn.current = r.scrollTop;
            },
            onClick: Yt,
            children: [
              T && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: e === "zh-CN" ? `已接入 Orca 协作群「${T}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${T}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              R && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: R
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
              d && !da.some(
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
              !ns && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Jn,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: yo.map((r) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ce ? Ce({ content: r }) : St(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              j.map((r) => {
                const x = r.turnTrace, E = x?.actionExecution, te = q?.[r.messageId], ce = !!oi[r.messageId], he = x?.state === "working", Xe = x?.activitySteps?.length ? x.activitySteps : x ? bo(x) : [], nt = [...Xe].reverse().find((ne) => ne.kind === "tool" && ne.state === "running"), qa = [...Xe].reverse().find((ne) => ne.kind === "assistant_note"), Da = he && x.agentStatusDetail === "waiting_approval", cn = go(x?.startedAtMs, he ? Math.max(hi, x.startedAtMs ?? 0) : x?.completedAtMs), Ci = Da ? "等待确认中" : nt ? `正在执行：${nt.label}` : "思考中", Mi = !he || r.content !== qa?.label && r.content !== qa?.detail && !(x.orcaChatId && Xe.length && r.content.startsWith("已发送给「"));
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
                            children: No[x.state]
                          }
                        )
                      ] }),
                      he && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Ci,
                        Xe.length > 0 && ` · ${Xe.length} 步`,
                        cn !== void 0 && ` · ${cn}s`
                      ] }),
                      Xe.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !he && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": ce,
                            onClick: () => xi(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: ce ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: xo(Xe, cn) })
                            ]
                          }
                        ),
                        (he || ce) && /* @__PURE__ */ t.jsx(vo, { messageId: r.messageId, steps: Xe, live: he })
                      ] }),
                      Mi && (r.senderType === "bot" && (x?.state === "done" || !x) ? Ki(r.content).map((ne, Ge) => {
                        if (ne.kind === "treatment") {
                          const Wt = (ba) => {
                            Ce ? Ce({ content: ba }) : St(ba);
                          };
                          return /* @__PURE__ */ t.jsx(
                            fo,
                            {
                              data: ne.data,
                              onStartShoot: (ba) => Wt(`按视觉方案「${ba.title}」立即按此开拍执行`),
                              onSwitchLook: (ba) => Wt(`保留「${ba.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${Ge}`
                          );
                        }
                        return ne.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          po,
                          {
                            data: ne.data,
                            defaultScopeTag: Ot,
                            onLoadContactSheetPreview: wa,
                            onSubmitTasteCorrection: Xt,
                            onDirectExport: Gt
                          },
                          `${r.messageId}_r_${Ge}`
                        ) : /* @__PURE__ */ t.jsx(ho, { text: ne.text }, `${r.messageId}_m_${Ge}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      E && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: E.summaryZh }),
                        E.status === "applied" && Na?.(E.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => sa?.(r.messageId), children: "撤销" }),
                        E.pendingActions?.some((ne) => ne.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Fe?.(r.messageId), children: "采纳到时间轴" }),
                        E.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          E.skippedCount,
                          " 项：",
                          E.warnings?.at(-1)
                        ] }),
                        E.pendingMediaAuthorizations && E.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                          /* @__PURE__ */ t.jsxs("label", { children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: !!Pn[r.messageId],
                                onChange: (ne) => {
                                  const Ge = ne.currentTarget.checked;
                                  di((Wt) => ({ ...Wt, [r.messageId]: Ge }));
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
                              disabled: !Ye,
                              onClick: () => Ye?.(r.messageId, !!Pn[r.messageId]),
                              children: `全部上轨（共 ${E.pendingMediaAuthorizations.length} 项）`
                            }
                          )
                        ] }),
                        E.pendingMediaAuthorizations?.map((ne) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (Ge) => {
                              Ge.preventDefault(), ht?.(r.messageId, ne.requestId, new FormData(Ge.currentTarget).has("directory"));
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
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !ht, children: "确认授权并导入时间轴" })
                            ]
                          },
                          ne.requestId
                        )),
                        E.pendingActions?.map((ne, Ge) => ne.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          ne.prompt
                        ] }, Ge))
                      ] }),
                      r.senderType === "system" && r.content === Bi && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: De,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? x?.orcaChatId) && (Da || x?.state === "blocked" && Mt?.(r.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        Da && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${r.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: $e[r.messageId] ?? "",
                                onChange: (ne) => {
                                  const Ge = ne.target.value;
                                  $((Wt) => ({ ...Wt, [r.messageId]: Ge }));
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
                                  const ne = r.orcaChatId ?? x?.orcaChatId ?? "", Ge = ($e[r.messageId] ?? "").trim() || "同意继续";
                                  Ee && ne ? Ee({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? W,
                                    sessionId: ne,
                                    replyText: Ge
                                  }) : Ce && Ce({ content: Ge }), $((Wt) => ({ ...Wt, [r.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && Mt?.(r.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => na?.(r.messageId),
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
                                je ? je(r, { kind: "retry", labelZh: "一键重试投递" }) : Pt?.(r);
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
                                je ? je(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Pt?.(r);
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
                                je ? je(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (ze(), ye(!0));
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
                      x?.thinkingSummary && !he && /* @__PURE__ */ t.jsxs(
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
                          onClick: () => me?.(r.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  r.messageId
                );
              }),
              be && be.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        be.reduce((r, x) => r + x.estimatedCostUsd, 0).toFixed(2),
                        be.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: be.map((r, x) => {
                      const E = r.chosenChannel === "local_motion_graphic_ae";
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
                                className: E ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: E ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((te) => Ga(te)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
              da.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: da.map((r) => {
                const x = r.conflictId ? w.find(
                  (te) => te.conflictId === r.conflictId
                ) ?? null : null, E = (r.planId && g?.planId === r.planId, g);
                return /* @__PURE__ */ t.jsx(
                  lo,
                  {
                    locale: e,
                    card: r,
                    activePlan: E,
                    conflictSession: x,
                    autoApprovePolicy: k,
                    conflictAuditLog: A,
                    rolledBackAuditIds: L,
                    activeCompareCandidateId: c,
                    errorMessage: r.providerBudgetRequest ? li ?? d : null,
                    actionPending: !!(Jt?.has(r.decisionId) || ui.has(r.decisionId)),
                    onSelectOption: (te, ce, he) => mi(te, ce, he),
                    onFreeformReply: (te, ce) => ra?.(te, ce),
                    onToggleSplitComparePatch: Bt,
                    onToggleAutoApprovePolicy: Te,
                    onRollbackConflictAudit: Me
                  },
                  r.decisionId
                );
              }) }),
              Ea && Me && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Ea.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Ea.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Me(Ea.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              ns && wi && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = ko(r.authorBotId), E = o === r.patchId;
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
                                onClick: () => ft(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${E ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => ka(r.patchId),
                                children: E ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => le(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${r.patchId}`,
                                onClick: () => ot(r.patchId),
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
                            onClick: () => qt(r.clipId, r.takeId),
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
            ref: Ln,
            className: `ovs-composer-dock${Et ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: gi,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), Ke(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && Ke(!1);
            },
            onDrop: bi,
            children: [
              /* @__PURE__ */ t.jsx(
                Xi,
                {
                  open: p,
                  locale: e,
                  permissionMode: v,
                  budgetGuard: b,
                  projectSpentUsd: Un,
                  costLedger: m,
                  vaultRecords: h,
                  onRefreshProviderBalance: f,
                  onChangePermissionMode: Rt,
                  onUpdateBudgetCap: ia,
                  onOpenModelSettings: Ve
                }
              ),
              /* @__PURE__ */ t.jsx(
                Gi,
                {
                  open: F,
                  locale: e,
                  onPickAttachment: () => {
                    ze(), Pe ? sn(Pe) : Zn.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = yt.current;
                    if (ze(), !r) return;
                    r.focus();
                    const { selectionStart: x, selectionEnd: E } = r, te = ct.slice(0, x), ce = te + (te && !/[\s\p{P}]$/u.test(te) ? " @" : "@"), he = ce + ct.slice(E);
                    Ca.current = ce.length, at(he), nn(he, ce.length);
                  },
                  onTriggerSlash: () => {
                    ze(), xt(!0);
                  },
                  onTriggerSkills: () => {
                    ze(), Lt(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Ji,
                {
                  open: re,
                  locale: e,
                  members: ma,
                  defaultResponderBotId: Ia?.botId ?? null,
                  mentionOnly: He,
                  onSelectResponder: (r) => {
                    We?.(!1), _e?.(r), ge(!1);
                  },
                  onSelectMentionOnly: () => {
                    We?.(!0), ge(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Yi,
                {
                  open: xe,
                  locale: e,
                  orcaConnected: D,
                  loadingEngines: Q,
                  loadingModels: de,
                  engines: C,
                  models: J,
                  selectedAgentId: rn?.agentId ?? null,
                  selectedModelId: Qt?.modelId ?? null,
                  selectedEffort: Ze,
                  hasActiveSession: !!(At || j.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => K?.(r),
                  onSelectModel: (r, x) => {
                    ae?.(r, x), ye(!1);
                  },
                  onSelectEffort: (r) => {
                    Ne?.(r), ye(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Qi,
                {
                  open: Ie,
                  locale: e,
                  memberName: Ht,
                  environments: z,
                  activeEnvironmentId: W,
                  sessions: wt,
                  activeSessionId: At,
                  loading: Dt,
                  onClose: () => pe(!1),
                  onSelectEnvironment: G,
                  onSelectSession: (r) => {
                    bt?.(r), pe(!1);
                  },
                  onCreateNewSession: () => {
                    Ct?.(), pe(!1);
                  },
                  onRenameSession: (r, x) => Vt?.(r, x)
                }
              ),
              !Pe && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: Zn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    Qn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              qe && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                qe
              ] }),
              Ma && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Xn], ["BOTS", Gn]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map((E, te) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${E.botId}`,
                        "data-testid": `mention-option-${E.botId}`,
                        "aria-selected": ha[Math.max(ca, 0)]?.botId === E.botId,
                        onMouseDown: (ce) => ce.preventDefault(),
                        onClick: () => es(E),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${te % 3}`, children: E.botId === "everyone" ? "👥" : E.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: E.displayName }),
                          E.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      E.botId
                    ))
                  ] }, r))
                }
              ),
              lt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: ja.slashCommands.map((r) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${r.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${r.command.slice(1)}`,
                      disabled: !r.available,
                      onClick: () => {
                        at(`${r.command} `), xt(!1);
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
              La && (() => {
                const r = ja.installedSkills.filter(
                  (E) => E.category !== "director" && !cs(E.skillId)
                ), x = ja.installedSkills.filter(
                  (E) => E.category === "director" || cs(E.skillId)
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
                            r.map((E) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${E.skillId}`,
                                onClick: () => {
                                  at(E.triggerPromptZh), Ft(null), Lt(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: E.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: E.descriptionZh })
                                ]
                              },
                              E.skillId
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
                            x.map((E) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${E.skillId}`,
                                onClick: () => {
                                  at(E.triggerPromptZh), Ft(E.skillId), Lt(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: E.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: E.descriptionZh })
                                ]
                              },
                              E.skillId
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
                  const r = ja.installedSkills.find(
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
                              r?.labelZh ?? zt
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Ft(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                P.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: P.map((r) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => fe(
                                (x) => x.filter(
                                  (E) => E.attachmentId !== r.attachmentId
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
                Se.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Se.length,
                      "）：",
                      Se[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: yt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Ht}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ct,
                    "aria-autocomplete": "list",
                    "aria-controls": Ma ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Ma && ca >= 0 ? `mention-option-${ha[ca]?.botId}` : void 0,
                    onChange: (r) => {
                      fi(r.target.value, r.target.selectionStart), pi(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? nn(x.value, x.selectionStart) : _t(void 0);
                    },
                    onKeyDown: vi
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
                            className: `ovs-composer-icon-btn ${F ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": F,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !F;
                              ze(), ee(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${re ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": e === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": re,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !re;
                              ze(), ge(r);
                            },
                            children: e === "zh-CN" ? `回复：${He ? "仅 @" : Ht} ▾` : `Replies: ${He ? "Mentions" : Ht} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Va ? "ovs-composer-budget-local" : ""} ${p ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "data-local-only": Va ? "true" : "false",
                            "aria-label": e === "zh-CN" ? `执行护栏与预算：${_a}` : `Guardrail & budget: ${_a}`,
                            "aria-expanded": p,
                            title: Va ? e === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${b.runCostCapUsd.toFixed(2)} · 工程 ${_a}）`,
                            onClick: () => {
                              const r = !p;
                              ze(), N(r);
                            },
                            children: [
                              "🛡 ",
                              _a
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${xe ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Ua,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": xe,
                            title: ts,
                            onClick: () => {
                              if (!Ua) return;
                              const r = !xe;
                              ze(), ye(r);
                            },
                            children: [
                              ts,
                              Ua ? " ▾" : ""
                            ]
                          }
                        ),
                        fa ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!fa.turnTrace?.workerLinks?.length || !fa.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => me?.(fa.messageId),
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
                              onClick: () => Wa("queue"),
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
                              onClick: () => Wa("steer_now"),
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
                        "aria-expanded": Ie,
                        onClick: () => {
                          const r = !Ie;
                          ze(), r && Ut?.(), pe(r);
                        },
                        children: [
                          "🖥 ",
                          yi.label,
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
                        "aria-expanded": Ie,
                        onClick: () => {
                          const r = !Ie;
                          ze(), r && Ut?.(), pe(r);
                        },
                        children: [
                          "👥 ",
                          T || H || on,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Za ? Za.title : $a,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ta?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: Za ? Za.title : Ta?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function ti(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function ai(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const a = e.mediaRef.uri;
  return n?.[a] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(a) ? a : void 0;
}
function _s(e) {
  const n = e?.name ?? "", a = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || a.includes("notallowed") || a.includes("user gesture") || a.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
const In = "data-ovs-preview-media-host";
function Co() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${In}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(In, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function En(e, n, a, s) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), a && e.setAttribute("data-ovs-clip-id", a), s && e.setAttribute("data-ovs-preview-role", s), n === "audio" && (e.controls = !0, e.tabIndex = -1), e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = Co();
  i && e.parentElement !== i && i.appendChild(e);
}
function _n(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(In) === "true" && n.childElementCount === 0 && n.remove());
}
function ni(e, n, a = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        a && n?.({ status: "playing" });
      },
      (s) => {
        a && n?.(_s(s));
      }
    );
  } catch (s) {
    a && n?.(_s(s));
  }
}
function Ds(e, n, a, s, i, o, c, d, v, b = !1, m) {
  const h = ti(e) ? e.mediaRef.uri : void 0, f = e?.mediaRef.kind === "image", g = h ? c?.[h] : void 0, [M, w] = l.useState(), k = g ?? (M?.uri === h && M?.projectFilePath === v ? M?.url : void 0), [A, L] = l.useState(), O = l.useRef(null), Z = e ? ie(e.sourceRange.startTime) + Math.min(Math.max(0, ie(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, y = m?.volume ?? 1, T = m?.onAudioStatus, D = m?.retrySignal ?? 0, B = l.useRef({ sourceTime: Z, playing: a, muted: s, volume: y, onAudioStatus: T });
  return B.current = { sourceTime: Z, playing: a, muted: s, volume: y, onAudioStatus: T }, l.useEffect(() => {
    if (!h || g || !d) return;
    let U = !0;
    return d(h).then((j) => {
      U && w({ uri: h, url: j, projectFilePath: v });
    }).catch(() => {
    }), () => {
      U = !1;
    };
  }, [h, g, d, v]), l.useEffect(() => {
    if (!k || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(k)) {
      B.current.onAudioStatus?.({ status: "idle" });
      return;
    }
    const U = document.createElement("canvas");
    U.width = i, U.height = o;
    const j = U.getContext("2d", { willReadFrequently: !0 });
    if (!j) return;
    const X = (G, C, Q) => {
      if (!C || !Q) return;
      const J = Math.min(i / C, o / Q);
      b ? j.clearRect(0, 0, i, o) : (j.fillStyle = "#000", j.fillRect(0, 0, i, o)), j.drawImage(G, (i - C * J) / 2, (o - Q * J) / 2, C * J, Q * J), L({ url: k, frame: j.getImageData(0, 0, i, o) });
    };
    if (f) {
      B.current.onAudioStatus?.({ status: "idle" });
      const G = new Image();
      return G.crossOrigin = "anonymous", G.onload = () => X(G, G.naturalWidth, G.naturalHeight), G.src = k, () => {
        G.onload = null, G.removeAttribute("src");
      };
    }
    const R = document.createElement("video");
    O.current = R, R.playsInline = !0, R.crossOrigin = "anonymous", R.preload = "auto", En(R, "video", e?.id, b ? "overlay" : "primary");
    let q;
    const H = () => {
      !R.seeking && R.readyState >= 2 && X(R, R.videoWidth, R.videoHeight);
    }, z = () => {
      O.current === R && (H(), q = R.requestVideoFrameCallback(z));
    }, W = () => {
      B.current.playing && R.paused && Ba(R, B.current);
    };
    return R.onloadedmetadata = () => Ba(R, B.current, !0), R.onloadeddata = () => {
      H(), W();
    }, R.oncanplay = W, R.onseeked = H, R.onerror = () => {
      B.current.muted || B.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
    }, R.requestVideoFrameCallback ? q = R.requestVideoFrameCallback(z) : R.ontimeupdate = H, R.src = k, () => {
      O.current = null, q !== void 0 && R.cancelVideoFrameCallback(q), R.pause(), R.onloadedmetadata = R.onloadeddata = R.oncanplay = R.onseeked = R.ontimeupdate = R.onerror = null, R.removeAttribute("src"), R.load(), _n(R), B.current.onAudioStatus?.({ status: "idle" });
    };
  }, [k, f, i, o, b]), l.useEffect(() => {
    O.current && Ba(O.current, B.current);
  }, [k, e?.id, Z, a, s, y, D]), A?.url === k ? A?.frame : void 0;
}
function Mo(e, n, a, s, i, o, c) {
  const [d, v] = l.useState({}), [b, m] = l.useState({}), h = l.useRef(/* @__PURE__ */ new Map()), f = l.useRef({ playing: n, width: a, height: s });
  f.current = { playing: n, width: a, height: s };
  const g = e.map((k) => {
    const A = ti(k.clip) ? k.clip.mediaRef.uri : ai(k.clip, i), L = `${c ?? ""}::${A ?? ""}`, O = A ? i?.[A] ?? d[L] : void 0, Z = ie(k.clip.sourceRange.startTime) + Math.min(
      Math.max(0, ie(k.clip.sourceRange.duration) - 1e-3),
      Math.max(0, k.sourceOffset)
    );
    return { clip: k.clip, uri: A, cacheKey: L, url: O, sourceTime: Z };
  }), M = g.filter((k) => k.uri && !k.url).map((k) => k.cacheKey).join("|");
  l.useEffect(() => {
    if (!o || !M) return;
    let k = !0;
    for (const A of g) {
      if (!A.uri || A.url) continue;
      const { uri: L, cacheKey: O } = A;
      o(L).then((Z) => {
        !k || !Z || v((y) => y[O] === Z ? y : { ...y, [O]: Z });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [o, M]);
  const w = g.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}`).join("|");
  return l.useEffect(() => {
    const k = h.current, A = /* @__PURE__ */ new Set();
    for (const L of g) {
      if (!L.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(L.url)) continue;
      A.add(L.clip.id);
      const O = k.get(L.clip.id);
      if (O && O.url === L.url) {
        O.sync(L.sourceTime, f.current.playing);
        continue;
      }
      O && (O.cleanup(), k.delete(L.clip.id));
      const { url: Z, clip: y } = L, T = y.mediaRef.kind === "image", D = document.createElement("canvas");
      D.width = a, D.height = s;
      const B = D.getContext("2d", { willReadFrequently: !0 });
      if (!B) continue;
      const U = (j, X, R) => {
        if (!X || !R) return;
        const q = Math.min(a / X, s / R);
        B.clearRect(0, 0, a, s), B.drawImage(j, (a - X * q) / 2, (s - R * q) / 2, X * q, R * q);
        const H = B.getImageData(0, 0, a, s);
        m((z) => ({ ...z, [y.id]: H }));
      };
      if (T) {
        const j = new Image();
        j.crossOrigin = "anonymous", j.onload = () => U(j, j.naturalWidth, j.naturalHeight), j.src = Z, k.set(y.id, {
          url: Z,
          sync: () => {
          },
          cleanup: () => {
            j.onload = null, j.removeAttribute("src");
          }
        });
      } else {
        const j = document.createElement("video");
        j.playsInline = !0, j.crossOrigin = "anonymous", j.preload = "auto", j.muted = !0, En(j, "video", y.id, "overlay");
        let X = { sourceTime: L.sourceTime, playing: f.current.playing, muted: !0 }, R;
        const q = () => {
          !j.seeking && j.readyState >= 2 && U(j, j.videoWidth, j.videoHeight);
        }, H = () => {
          k.has(y.id) && (q(), R = j.requestVideoFrameCallback(H));
        };
        j.onloadedmetadata = () => Ba(j, X, !0), j.onloadeddata = q, j.onseeked = q, j.requestVideoFrameCallback ? R = j.requestVideoFrameCallback(H) : j.ontimeupdate = q, j.src = Z, k.set(y.id, {
          url: Z,
          sync: (z, W) => {
            X = { sourceTime: z, playing: W, muted: !0 }, Ba(j, X);
          },
          cleanup: () => {
            R !== void 0 && j.cancelVideoFrameCallback(R), j.pause(), j.onloadedmetadata = j.onloadeddata = j.onseeked = j.ontimeupdate = null, j.removeAttribute("src"), j.load(), _n(j);
          }
        });
      }
    }
    for (const [L, O] of k.entries())
      A.has(L) || (O.cleanup(), k.delete(L), m((Z) => {
        if (!(L in Z)) return Z;
        const y = { ...Z };
        return delete y[L], y;
      }));
  }, [w, a, s]), l.useEffect(() => {
    for (const k of g)
      h.current.get(k.clip.id)?.sync(k.sourceTime, n);
  }, [n, e, w]), l.useEffect(() => () => {
    for (const k of h.current.values())
      k.cleanup();
    h.current.clear();
  }, []), b;
}
function gn(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onerror = null, e.pause(), e.removeAttribute("src"), e.load(), _n(e);
}
function So(e, n, a, s, i) {
  const [o, c] = l.useState({}), [d, v] = l.useState({}), b = l.useRef(/* @__PURE__ */ new Map()), m = l.useRef({ clips: [], playing: n }), h = e.map((y) => {
    const T = ai(y.clip, a), D = `${i ?? ""}::${T ?? ""}`, B = T ? a?.[T] ?? o[D] : void 0;
    return {
      clipId: y.clip.id,
      uri: T,
      cacheKey: D,
      url: B,
      sourceTimeSec: y.sourceTimeSec,
      elementVolume: y.elementVolume
    };
  });
  m.current = { clips: h, playing: n };
  const f = l.useCallback((y, T) => {
    v((D) => {
      const B = D[y];
      return B?.status === T.status && B?.message === T.message ? D : { ...D, [y]: T };
    });
  }, []), g = h.filter((y) => y.uri && !y.url).map((y) => y.cacheKey).join("|");
  l.useEffect(() => {
    if (!s || !g) return;
    let y = !0;
    for (const T of h) {
      if (!T.uri || T.url) continue;
      const { uri: D, cacheKey: B } = T;
      s(D).then((U) => {
        !y || !U || c((j) => j[B] === U ? j : { ...j, [B]: U });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [s, g]);
  const M = h.map((y) => `${y.clipId}:${y.url ?? ""}`).join("|"), w = h.map((y) => `${y.clipId}:${y.sourceTimeSec.toFixed(3)}:${y.elementVolume.toFixed(4)}`).join("|");
  l.useEffect(() => {
    const y = b.current, T = /* @__PURE__ */ new Set();
    for (const D of m.current.clips) {
      if (!D.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(D.url)) continue;
      T.add(D.clipId);
      let B = y.get(D.clipId);
      if (B && B.url !== D.url && (gn(B.element), y.delete(D.clipId), B = void 0), !B) {
        const U = document.createElement("audio");
        U.preload = "auto", U.crossOrigin = "anonymous", En(U, "audio", D.clipId);
        const j = D.clipId, X = (q) => {
          const H = m.current.clips.find((z) => z.clipId === j);
          H && vn(
            U,
            H.sourceTimeSec,
            H.elementVolume,
            m.current.playing,
            q,
            (z) => f(j, z)
          );
        }, R = () => {
          m.current.playing && U.paused && X(!1);
        };
        U.onloadedmetadata = () => X(!0), U.onloadeddata = R, U.oncanplay = R, U.onerror = () => f(j, { status: "error", message: "音频加载失败，请检查素材文件" }), U.src = D.url, B = { url: D.url, element: U }, y.set(D.clipId, B);
      }
    }
    for (const [D, B] of y.entries())
      T.has(D) || (gn(B.element), y.delete(D));
    v((D) => {
      let B = !1;
      const U = {};
      for (const j of T)
        D[j] && (U[j] = D[j]);
      for (const j of Object.keys(D))
        T.has(j) || (B = !0);
      return B ? U : D;
    });
  }, [M, f]), l.useEffect(() => {
    for (const y of m.current.clips) {
      const T = b.current.get(y.clipId);
      T && vn(
        T.element,
        y.sourceTimeSec,
        y.elementVolume,
        n,
        !1,
        (D) => f(y.clipId, D)
      );
    }
  }, [M, n, w, f]), l.useEffect(() => () => {
    for (const y of b.current.values())
      gn(y.element);
    b.current.clear();
  }, []);
  const k = l.useCallback(() => {
    for (const [y, T] of b.current.entries()) {
      const D = m.current.clips.find((B) => B.clipId === y);
      D && vn(
        T.element,
        D.sourceTimeSec,
        D.elementVolume,
        m.current.playing,
        !1,
        (B) => f(y, B)
      );
    }
  }, [f]), A = Object.values(d), L = A.find((y) => y.status === "error");
  if (L) return { ...L, retryAudioPlayback: k };
  const O = A.find((y) => y.status === "blocked");
  return O ? { ...O, retryAudioPlayback: k } : {
    status: n && A.some((y) => y.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: k
  };
}
function vn(e, n, a, s, i = !1, o) {
  const c = Math.max(0, Math.min(1, Number.isFinite(a) ? a : 1));
  if (e.muted = c <= 0, e.volume = c, s || (e.pause(), o?.({ status: "idle" })), e.readyState >= 1) {
    const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, v = Math.min(Math.max(0, n), d);
    Number.isFinite(v) && (!s || i || !e.seeking) && Math.abs(e.currentTime - v) > (s && !i ? 0.35 : 2e-3) && (e.currentTime = v);
  }
  s && e.paused ? ni(e, o, c > 0) : s && !e.paused && o?.({ status: "playing" });
}
function Ba(e, { sourceTime: n, playing: a, muted: s, volume: i = 1, onAudioStatus: o }, c = !1) {
  if (e.muted = s, e.volume = s ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), a || (e.pause(), s || o?.({ status: "idle" })), !e.readyState) return;
  const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, v = Math.min(Math.max(0, n), d);
  Number.isFinite(v) && (!a || c || !e.seeking) && Math.abs(e.currentTime - v) > (a && !c ? 0.35 : 2e-3) && (e.currentTime = v), a && e.paused ? ni(e, o, !s) : a && !e.paused && !s && o?.({ status: "playing" });
}
const Dn = 0.25, Rn = 4, xn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Rs = [0.5, 1, 1.5, 2, 3], ke = 480, we = 270;
function Fs(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(Dn, Math.min(Rn, e));
  return Math.round(n * 100) / 100;
}
function As(e, n) {
  if (n === "in")
    return xn.find((s) => s > e + 1e-4) ?? Rn;
  for (let a = xn.length - 1; a >= 0; a -= 1) {
    const s = xn[a];
    if (s < e - 1e-4)
      return s;
  }
  return Dn;
}
function Io(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function jo(e, n) {
  const a = Xa(e.rate), s = Xa(n);
  return a.num === s.num && a.den === s.den ? e.value : Os(e, n, "nearest").value;
}
function To(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, jo(n, s));
  return Hi(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function $o(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Eo(e, n) {
  const a = Math.max(0, ie(n)), s = e.tracks.filter(
    (d) => d.kind === "video" && kt(d)
  ), i = s.some((d) => d.solo), o = s.filter((d) => !i || d.solo), c = [];
  for (const d of o) {
    const v = d.clips.find((b) => {
      if (!b.enabled || $o(b)) return !1;
      const m = a - ie(b.timelineStart);
      return m >= 0 && m < ie(b.sourceRange.duration);
    });
    v && c.push({
      track: d,
      clip: v,
      sourceOffset: a - ie(v.timelineStart)
    });
  }
  return c;
}
function _o(e, n, a) {
  const s = a.filter((o) => !!(o && o.width === e && o.height === n));
  if (s.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const o of s) {
    const c = o.data;
    for (let d = 0; d < i.length; d += 4) {
      const v = c[d + 3] ?? 0;
      if (v === 0) continue;
      if (v === 255) {
        i[d] = c[d], i[d + 1] = c[d + 1], i[d + 2] = c[d + 2], i[d + 3] = 255;
        continue;
      }
      const b = v / 255, m = (i[d + 3] ?? 0) / 255, h = b + m * (1 - b);
      h <= 0 || (i[d] = Math.round((c[d] * b + i[d] * m * (1 - b)) / h), i[d + 1] = Math.round((c[d + 1] * b + i[d + 1] * m * (1 - b)) / h), i[d + 2] = Math.round((c[d + 2] * b + i[d + 2] * m * (1 - b)) / h), i[d + 3] = Math.round(h * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function si(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Do(e, n) {
  const a = Math.max(0, ie(n)), s = e.filter(
    (d) => d.kind === "audio" && kt(d)
  ), i = s.some((d) => d.solo), o = s.filter((d) => !d.muted && (!i || d.solo)), c = [];
  for (const d of o) {
    const v = typeof d.volumeDb == "number" ? d.volumeDb : typeof d.metadata?.volumeDb == "number" ? d.metadata.volumeDb : void 0, b = si(v), m = Math.max(0, Math.min(1, b));
    for (const h of d.clips) {
      if (!h.enabled || h.mediaRef.kind === "missing") continue;
      const f = ie(h.timelineStart), g = ie(h.sourceRange.duration), M = a - f;
      if (M < 0 || M >= g) continue;
      const w = ie(h.sourceRange.startTime) + Math.min(Math.max(0, g - 1e-3), Math.max(0, M));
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
function Ro(e, n, a) {
  const s = Math.max(0, ie(a));
  let i = null;
  for (const g of e.tracks)
    if (!(g.kind !== "video" || !kt(g))) {
      for (const M of g.clips) {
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
  const v = e.tracks.find(
    (g) => g.clips.some((M) => M.id === i.id)
  ), b = v ? [...v.clips].sort(
    (g, M) => ie(g.timelineStart) - ie(M.timelineStart)
  ) : [], m = b.findIndex((g) => g.id === i.id), h = m > 0 ? b[m - 1] ?? null : null, f = m >= 0 && m < b.length - 1 ? b[m + 1] ?? null : null;
  if (i.transitionIn) {
    const g = i.transitionIn, M = Math.max(0.04, Math.min(g.durationSec, c * 0.5)), w = s - o;
    if (w >= -1e-4 && w <= M + 1e-4) {
      const k = Math.max(0.02, Math.min(0.98, w / M)), A = ls(g.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: g,
        progress: k,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: k,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: h?.id,
          toSeed: i.id,
          fadeFromBlack: h === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const g = i.transitionOut, M = Math.max(0.04, Math.min(g.durationSec, c * 0.5)), w = d - M;
    if (s >= w - 1e-4 && s <= d + 1e-4) {
      const k = Math.max(0.02, Math.min(0.98, (s - w) / M)), A = ls(g.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: g,
        progress: k,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: k,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: i.id,
          toSeed: f?.id,
          fadeToBlack: f === null
        }
      };
    }
  }
  return null;
}
function Ps(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = rr.safeParse(a.templateId);
  if (!s.success) return null;
  const i = or(s.data), o = cr.safeParse({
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
function Fo(e, n, a, s) {
  const i = Math.max(0, ie(a));
  let o = null, c = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !kt(b))) {
      for (const m of b.clips) {
        if (!m.enabled) continue;
        const h = ie(m.timelineStart), f = Math.max(0.04, ie(m.sourceRange.duration)), g = h + f;
        if (i >= h - 1e-4 && i <= g + 1e-4) {
          const M = Ps(m);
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
  const d = Ps(n);
  if (!n || !d)
    return null;
  const v = Math.min(
    d.params.durationSec,
    Math.max(0.35, d.params.durationSec * 0.35)
  );
  return {
    ...d,
    clipId: n.id,
    mode: "audition",
    localTimeSec: v
  };
}
function Bs(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Wi.safeParse(a.templateId);
  if (!s.success) return null;
  const i = hr(s.data), o = Zi.safeParse({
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
function Ao(e, n, a, s) {
  const i = Math.max(0, ie(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !kt(c)))
      for (const d of c.clips) {
        if (!d.enabled || !d.mathExplainer) continue;
        const v = ie(d.timelineStart), b = Math.max(0.04, ie(d.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + b + 1e-4) {
          const m = ds(d.mathExplainer.templateId);
          return {
            clipId: d.id,
            scene: d.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              d.mathExplainer.durationSec,
              Math.max(0, i - v)
            )
          };
        }
      }
  if (s || !n?.mathExplainer) return null;
  const o = ds(n.mathExplainer.templateId);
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
function Po(e, n, a, s) {
  const i = Math.max(0, ie(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !kt(c)))
      for (const d of c.clips) {
        if (!d.enabled || !d.motion3D) continue;
        const v = ie(d.timelineStart), b = Math.max(0.04, ie(d.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + b + 1e-4) {
          const m = hs(d.motion3D.presetId);
          return {
            clipId: d.id,
            scene: d.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(d.motion3D.durationSec, Math.max(0, i - v))
          };
        }
      }
  if (s || !n?.motion3D) return null;
  const o = hs(n.motion3D.presetId);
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
function Bo(e, n, a, s) {
  const i = Math.max(0, ie(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !kt(c)))
      for (const d of c.clips) {
        if (!d.enabled) continue;
        const v = ie(d.timelineStart), b = Math.max(0.04, ie(d.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + b + 1e-4) {
          const m = Bs(d);
          if (m)
            return {
              clipId: d.id,
              ...m,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, i - v))
            };
        }
      }
  if (s) return null;
  const o = Bs(n);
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
function ic({
  locale: e,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: d,
  projectFilePath: v,
  luts: b,
  playhead: m,
  isPlaying: h,
  canUndo: f,
  canRedo: g,
  cursorsHidden: M,
  splitCompareOpen: w,
  splitPositionPct: k,
  comparePatch: A,
  isExpanded: L = !1,
  onToggleExpand: O,
  onImportMedia: Z,
  onOpenProject: y,
  onGenerateFirstShot: T,
  onTogglePlay: D,
  onUndo: B,
  onRedo: U,
  onToggleCursorsHidden: j,
  onToggleSplitCompare: X,
  onChangeSplitPosition: R
}) {
  const q = s?.enabled && !a.tracks.some((p) => !kt(p) && p.clips.some((N) => N.id === s.id)) ? s : null, [H, z] = l.useState("16:9"), [W, G] = l.useState(!1), [C, Q] = l.useState("fit"), [J, de] = l.useState(1), [oe, ue] = l.useState({
    x: 0,
    y: 0
  }), [Ze, K] = l.useState(!1), [ae, Ne] = l.useState({ width: 0, height: 0 }), wt = l.useRef(null), At = l.useRef(null), Dt = l.useRef(null), Ut = l.useRef(null), bt = l.useRef(null), Ct = l.useRef(null), Vt = l.useRef(null), He = l.useRef(null), We = l.useRef(null), Je = l.useRef(null), Ee = l.useRef(null), [je, gt] = l.useState(!1), [Se, st] = l.useState(!1), [Mt, na] = l.useState({ status: "idle" }), [Na, sa] = l.useState(0);
  l.useEffect(() => {
    const p = wt.current;
    if (!p) return;
    (() => {
      const ee = p.getBoundingClientRect();
      if (ee.width > 0 && ee.height > 0) {
        const re = Math.floor(ee.width), ge = Math.floor(ee.height);
        Ne(
          (xe) => xe.width === re && xe.height === ge ? xe : { width: re, height: ge }
        );
      }
    })();
    let F = null;
    return typeof ResizeObserver < "u" && (F = new ResizeObserver((ee) => {
      const re = ee[0];
      if (!re) return;
      const ge = Math.floor(re.contentRect.width), xe = Math.floor(re.contentRect.height);
      ge > 0 && xe > 0 && Ne(
        (ye) => ye.width === ge && ye.height === xe ? ye : { width: ge, height: xe }
      );
    }), F.observe(p)), () => {
      F?.disconnect();
    };
  }, []);
  const Fe = l.useMemo(() => {
    if (ae.width <= 0 || ae.height <= 0) return null;
    const p = Io(H), N = Math.max(1, ae.width - 4), F = Math.max(1, ae.height - 4), ee = Math.max(1, Math.floor(Math.min(N, F * p))), re = Math.max(1, Math.floor(ee / p));
    return { width: ee, height: re };
  }, [ae.width, ae.height, H]), ht = C === "fit" ? 1 : J, Ye = C === "custom" && J > 1, it = l.useMemo(() => {
    if (!Ye) return { maxX: 0, maxY: 0 };
    const p = Fe?.width ?? ke, N = Fe?.height ?? we, F = ae.width > 0 ? ae.width : p, ee = ae.height > 0 ? ae.height : N;
    return {
      maxX: Math.max(0, Math.round((p * J - F) / 2)),
      maxY: Math.max(0, Math.round((N * J - ee) / 2))
    };
  }, [Ye, Fe, ae.width, ae.height, J]), vt = l.useCallback(
    (p, N) => ({
      x: Math.max(-it.maxX, Math.min(it.maxX, Math.round(p))),
      y: Math.max(-it.maxY, Math.min(it.maxY, Math.round(N)))
    }),
    [it.maxX, it.maxY]
  ), Ae = l.useMemo(
    () => Ye ? vt(oe.x, oe.y) : { x: 0, y: 0 },
    [Ye, vt, oe.x, oe.y]
  ), Ue = l.useCallback(() => {
    Q("fit"), de(1), ue({ x: 0, y: 0 });
  }, []), _e = l.useCallback((p) => {
    const N = Fs(p);
    Q("custom"), de(N), N <= 1 && ue({ x: 0, y: 0 });
  }, []);
  l.useEffect(() => {
    const p = wt.current;
    if (!p) return;
    const N = (F) => {
      if (!(F.ctrlKey || F.metaKey)) return;
      F.preventDefault();
      const ee = F.deltaY < 0 ? 1.2 : 1 / 1.2;
      Q("custom"), de((re) => {
        const ge = Fs(re * ee);
        return ge <= 1 && ue({ x: 0, y: 0 }), ge;
      });
    };
    return p.addEventListener("wheel", N, { passive: !1 }), () => {
      p.removeEventListener("wheel", N);
    };
  }, []), l.useEffect(() => () => {
    We.current?.(), We.current = null;
  }, []);
  const Qe = l.useMemo(() => Ja(b), [b]), De = l.useMemo(
    () => To(
      a.tracks,
      m,
      a.settings.fps
    ),
    [a.tracks, m, a.settings.fps]
  ), Re = l.useMemo(
    () => Ro(a, q, m),
    [a, q, m]
  ), Pt = Math.max(2, De.reduce((p, N) => p + N.text.split(/\r?\n/).length, 0)), Pe = ie(m), se = (p) => p ? a.tracks.filter(kt).flatMap((N) => N.clips).find((N) => N.id === p && N.enabled) : void 0, Ce = l.useMemo(
    () => Eo(a, m),
    [a, m]
  ), me = Ce[0]?.clip, pt = l.useMemo(
    () => i && !h ? [] : Ce.slice(1),
    [i, h, Ce]
  ), rt = l.useMemo(
    () => i && !h ? [] : Do(a.tracks, m),
    [i, h, a.tracks, m]
  ), St = l.useMemo(
    () => Se ? rt.map((p) => ({ ...p, elementVolume: 0 })) : rt,
    [rt, Se]
  ), ft = So(
    St,
    h,
    c,
    d,
    v
  ), le = i && !h ? q : me, ot = l.useMemo(
    () => le ? a.tracks.find((p) => p.clips.some((N) => N.id === le.id)) : void 0,
    [a.tracks, le]
  ), ka = l.useMemo(
    () => a.tracks.some((p) => p.kind === "audio" && kt(p) && p.solo),
    [a.tracks]
  ), qt = ot ? typeof ot.volumeDb == "number" ? ot.volumeDb : typeof ot.metadata?.volumeDb == "number" ? ot.metadata.volumeDb : void 0 : void 0, Rt = Math.max(0, Math.min(1, si(qt))), ia = Se || !ot || ot.muted || !kt(ot) || ka && !ot.solo || Rt <= 0, ve = !!le, ra = !!(le && !Li(le) && pt.length === 0), Bt = Re?.blendOptions, Te = le && (le.id === Bt?.fromSeed || le.id === Bt?.toSeed) ? Bt : void 0, Me = Te ? se(le?.id === Te.fromSeed ? Te.toSeed : Te.fromSeed) : void 0, be = Ds(
    le,
    le ? Pe - ie(le.timelineStart) : 0,
    h,
    ia,
    ke,
    we,
    c,
    d,
    v,
    ra,
    {
      volume: Rt,
      onAudioStatus: na,
      retrySignal: Na
    }
  ), Ve = ft.status === "error" ? ft : Mt.status === "error" ? Mt : ft.status === "blocked" ? ft : Mt.status === "blocked" ? Mt : { status: "idle" }, Be = l.useCallback(() => {
    ft.retryAudioPlayback(), sa((p) => p + 1);
  }, [ft.retryAudioPlayback]), Kt = Mo(
    pt,
    h,
    ke,
    we,
    c,
    d,
    v
  ), Ot = Re?.transition.durationSec ?? 0, wa = Me ? ie(Me.sourceRange.duration) : 0, Xt = (Me?.id === Te?.fromSeed ? wa - Ot : 0) + Ot * (Te?.progress ?? 0), Gt = Ds(
    Me?.id !== le?.id ? Me : null,
    Xt,
    !1,
    !0,
    ke,
    we,
    c,
    d,
    v
  ), It = l.useMemo(() => ({
    ...le ? { [le.id]: be ?? Nn(le, ke, we) } : {},
    ...Me ? { [Me.id]: Gt ?? Nn(Me, ke, we) } : {}
  }), [le, be, Me, Gt]), jt = !!(zs(le?.id, It, Te) || le?.metadata?.storyboard === !0), et = l.useMemo(
    () => Fo(
      a,
      q,
      m,
      h
    ),
    [a, q, m, h]
  ), Oe = l.useMemo(
    () => Po(a, q, m, h),
    [a, q, m, h]
  ), Le = l.useMemo(
    () => Ao(
      a,
      q,
      m,
      h
    ),
    [a, q, m, h]
  ), tt = l.useMemo(
    () => Bo(
      a,
      q,
      m,
      h
    ),
    [a, q, m, h]
  ), Tt = l.useMemo(() => {
    if (!w || !o)
      return null;
    const p = A ?? {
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
      const N = zi(a, {
        ...p,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: N.nodeGraphs.find((ee) => ee.id === o.id) ?? N.nodeGraphs[0] ?? o,
        luts: Ja(N.luts),
        label: p.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Qe,
        label: p.summaryZh ?? "Bot 新方案"
      };
    }
  }, [w, o, A, a, Qe]);
  l.useEffect(() => {
    let p = !1;
    const N = fs(), F = fs();
    return Vt.current = N, He.current = F, Promise.all([
      N.initialize(Dt.current),
      F.initialize(Ct.current)
    ]).then(() => {
      p || gt(!0);
    }), () => {
      p = !0, N.dispose(), F.dispose(), Vt.current = null, He.current = null;
    };
  }, []), l.useEffect(() => {
    const p = a.nodeGraphs.find((F) => F.id === le?.nodeGraphId) ?? o;
    !je || !p || !jt || !ps(p)?.ok || (bs({
      graph: p,
      luts: Qe,
      activeClip: le ?? null,
      width: ke,
      height: we,
      renderer: Vt.current ?? void 0,
      transitionBlend: Te,
      decodedFrames: It
    }), w && Tt && Ct.current && (He.current?.attachFallbackCanvas(Ct.current), ps(Tt.graph)?.ok && bs({
      graph: Tt.graph,
      luts: Tt.luts,
      activeClip: le ?? null,
      width: ke,
      height: we,
      renderer: He.current ?? void 0,
      transitionBlend: Te,
      decodedFrames: It
    })));
  }, [
    je,
    jt,
    o,
    Qe,
    le,
    a.nodeGraphs,
    It,
    m,
    w,
    Tt,
    Te
  ]), l.useEffect(() => {
    const p = Ut.current;
    if (!p) return;
    const N = p.getContext("2d");
    if (!N) return;
    if (pt.length === 0) {
      N.clearRect(0, 0, ke, we);
      return;
    }
    const F = pt.map((ge) => Kt[ge.clip.id]), ee = _o(ke, we, F);
    if (N.clearRect(0, 0, ke, we), !ee) return;
    const re = typeof N.createImageData == "function" ? N.createImageData(ke, we) : new ImageData(ke, we);
    re.data.set(ee.data), N.putImageData(re, 0, 0);
  }, [pt, Kt]), l.useEffect(() => {
    const p = bt.current;
    if (!p) return;
    const N = p.getContext("2d");
    if (!N) return;
    if (Le) {
      const ee = lr({
        scene: Le.scene,
        timeSec: Le.localTimeSec,
        width: ke,
        height: we
      });
      Ka(N, ee);
      return;
    }
    if (Oe) {
      const ee = dr({
        scene: Oe.scene,
        timeSec: Oe.localTimeSec,
        width: ke,
        height: we
      });
      Ka(N, ee);
      return;
    }
    if (tt) {
      const ee = ur({
        templateId: tt.templateId,
        timeSec: tt.localTimeSec,
        params: tt.params,
        width: ke,
        height: we
      });
      Ka(N, ee);
      return;
    }
    if (!et) {
      N.clearRect(0, 0, ke, we);
      return;
    }
    const F = mr({
      templateId: et.templateId,
      timeSec: et.localTimeSec,
      params: et.params,
      width: ke,
      height: we
    });
    Ka(N, F);
  }, [Le, Oe, tt, et]);
  const Jt = (p) => {
    const N = At.current;
    if (!N) return;
    const F = N.getBoundingClientRect();
    if (F.width <= 0) return;
    const ee = Math.round(
      Math.max(0, Math.min(100, (p - F.left) / F.width * 100))
    );
    R(ee);
  }, oa = (p) => {
    if (p.stopPropagation(), p.preventDefault(), Ee.current = p.pointerId, G(!0), typeof p.currentTarget.setPointerCapture == "function")
      try {
        p.currentTarget.setPointerCapture(p.pointerId);
      } catch {
      }
    Jt(p.clientX);
  }, ct = (p) => {
    W && (Ee.current !== null && typeof p.pointerId == "number" && p.pointerId !== Ee.current || (p.stopPropagation(), Jt(p.clientX)));
  }, at = (p) => {
    if (W && !(Ee.current !== null && typeof p.pointerId == "number" && p.pointerId !== Ee.current) && (p.stopPropagation(), Ee.current = null, G(!1), typeof p.currentTarget.releasePointerCapture == "function"))
      try {
        p.currentTarget.releasePointerCapture(p.pointerId);
      } catch {
      }
  }, u = (p) => {
    if (!Ye || typeof p.button == "number" && p.button !== 0 || p.target instanceof Element && p.target.closest('[data-testid="split-compare-divider"]'))
      return;
    p.preventDefault(), We.current?.(), We.current = null;
    const N = p.currentTarget, F = p.pointerId;
    if (Je.current = F, typeof N.setPointerCapture == "function")
      try {
        N.setPointerCapture(F);
      } catch {
      }
    const ee = p.clientX, re = p.clientY, ge = Ae.x, xe = Ae.y, ye = ($e) => {
      const $ = $e;
      if (Je.current !== null && typeof $.pointerId == "number" && $.pointerId !== Je.current || !Number.isFinite($.clientX) || !Number.isFinite($.clientY))
        return;
      const P = $.clientX - ee, fe = $.clientY - re;
      ue(vt(ge + P, xe + fe));
    }, Ie = () => {
      if (Je.current = null, typeof window < "u" && (window.removeEventListener("pointermove", ye), window.removeEventListener("pointerup", pe), window.removeEventListener("pointercancel", pe), window.removeEventListener("blur", pe)), typeof N.releasePointerCapture == "function")
        try {
          N.releasePointerCapture(F);
        } catch {
        }
    }, pe = ($e) => {
      $e.type !== "blur" && Je.current !== null && typeof $e.pointerId == "number" && $e.pointerId !== Je.current || (We.current = null, Ie(), K(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", ye), window.addEventListener("pointerup", pe), window.addEventListener("pointercancel", pe), window.addEventListener("blur", pe)), We.current = Ie, K(!0);
  }, S = Math.max(0, Math.min(100, k)), I = Hs(a).length, _ = C === "custom" && Rs.some((p) => Math.abs(p - J) < 1e-4), V = C === "fit" ? "fit" : String(J), Y = {
    ...Fe ? {
      width: `${Fe.width}px`,
      height: `${Fe.height}px`
    } : {},
    ...C === "custom" ? {
      transform: `translate3d(${Ae.x}px, ${Ae.y}px, 0) scale(${ht})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: q?.name ?? (e === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: C === "custom" && J <= Dn,
                  onClick: () => _e(As(ht, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: V,
                  onChange: (p) => {
                    const N = p.target.value;
                    N === "fit" ? Ue() : _e(Number(N));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    C === "custom" && !_ && /* @__PURE__ */ t.jsxs("option", { value: String(J), children: [
                      Math.round(J * 100),
                      "%"
                    ] }),
                    Rs.map((p) => /* @__PURE__ */ t.jsxs("option", { value: String(p), children: [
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
                  disabled: C === "custom" && J >= Rn,
                  onClick: () => _e(As(ht, "in")),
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
                  onClick: Ue,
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
                className: `btn btn-secondary btn-compact ${L ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": L,
                title: L ? e === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : e === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => O?.(),
                children: L ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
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
            onClick: () => Z?.(),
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
              ref: wt,
              className: `aio-viewport-stage-box ${Ye ? "aio-viewport-pannable" : ""} ${Ze ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: At,
                  className: `aio-viewport-frame aio-aspect-${H.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": C,
                  "data-preview-zoom-scale": ht.toFixed(2),
                  "data-preview-pan-x": String(Ae.x),
                  "data-preview-pan-y": String(Ae.y),
                  style: Y,
                  onDragOver: (p) => {
                    !ve && Z && p.dataTransfer.types.includes("Files") && p.preventDefault();
                  },
                  onDrop: (p) => {
                    !ve && Z && p.dataTransfer.files.length && (p.preventDefault(), Z(Array.from(p.dataTransfer.files)));
                  },
                  onPointerDown: u,
                  onDoubleClick: (p) => {
                    p.target instanceof Element && p.target.closest('[data-testid="split-compare-divider"]') || Ue();
                  },
                  children: [
                    !ve && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !Z,
                            onClick: () => Z?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: T, children: "AI 生成首镜" }),
                        y && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: y, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    ve && !jt && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: le?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Dt,
                        width: ke,
                        height: we,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": le?.metadata?.storyboard === !0 ? le.name : void 0,
                        "data-decoded-media": be ? "true" : void 0,
                        "data-active-transition-preset": Re?.transition.presetId ?? "",
                        hidden: !jt,
                        "aria-label": e === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Ut,
                        width: ke,
                        height: we,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": pt.length,
                        "data-overlay-clip-ids": pt.map((p) => p.clip.id).join(","),
                        hidden: !ve || pt.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: bt,
                        width: ke,
                        height: we,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": et?.templateId ?? "",
                        "data-motion-window-mode": et?.mode ?? "",
                        hidden: !ve,
                        "aria-hidden": "true"
                      }
                    ),
                    ve && Re && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: e === "zh-CN" ? `转场 · ${Re.displayNameZh} ${Math.round(Re.progress * 100)}%` : `Transition · ${Re.displayNameEn} ${Math.round(Re.progress * 100)}%`
                      }
                    ),
                    ve && !Re && Le && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${Le.titleZh}` : `Math Motion · ${Le.titleEn}`
                      }
                    ),
                    ve && !Re && !Le && Oe && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${Oe.titleZh}` : `3D · ${Oe.titleEn}`
                      }
                    ),
                    ve && !Re && !Le && !Oe && tt && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${tt.titleZh}` : `Motion Canvas · ${tt.titleEn}`
                      }
                    ),
                    ve && !Re && !Le && !Oe && !tt && et && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${et.nameZh}` : `Motion · ${et.nameEn}`
                      }
                    ),
                    ve && De.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Pt > 2 ? {
                          WebkitLineClamp: Pt,
                          fontSize: `${10.5 / Pt}cqh`
                        } : void 0, children: De.map((p, N) => /* @__PURE__ */ t.jsxs(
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
                    ve && w && /* @__PURE__ */ t.jsxs(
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
                                  ref: Ct,
                                  width: ke,
                                  height: we,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !jt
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
                              onPointerDown: oa,
                              onPointerMove: ct,
                              onPointerUp: at,
                              onPointerCancel: at,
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
          ve && w && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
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
        !Se && (Ve.status === "blocked" || Ve.status === "error") && /* @__PURE__ */ t.jsxs(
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
              background: Ve.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: Ve.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ t.jsx("span", { children: Ve.message ?? (Ve.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: Be,
                  children: Ve.status === "blocked" ? "启用音频" : "重试音频"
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
                onClick: B,
                children: e === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !g,
                title: "重做 (Cmd+Shift+Z)",
                onClick: U,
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
                className: `btn btn-secondary btn-compact ${Se ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": Se,
                "aria-label": Se ? e === "zh-CN" ? "取消静音" : "Unmute" : e === "zh-CN" ? "静音预览" : "Mute",
                title: Se ? e === "zh-CN" ? "取消静音" : "Unmute preview" : e === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => st((p) => !p),
                children: Se ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Oa(m) })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((p) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${H === p ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${p}`,
              onClick: () => z(p),
              children: p
            },
            p
          )) })
        ] })
      ]
    }
  );
}
const Oo = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function rc({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: c, audition: d, openSettings: v, focusPrompt: b }) {
  const [m, h] = l.useState(!1), [f, g] = l.useState([]), [M, w] = l.useState(""), k = l.useRef(null);
  l.useEffect(() => {
    b && k.current?.focus();
  }, [b]);
  const [A, L] = l.useState(5), [O, Z] = l.useState("480p"), [y, T] = l.useState("16:9"), [D, B] = l.useState(!1), [U, j] = l.useState({}), [X, R] = l.useState(), [q, H] = l.useState(!1), [z, W] = l.useState(), G = e.modelPoolConfig ?? Ui, C = l.useMemo(() => Vi(G.customFalEndpoints).filter((K) => K.modality === "video" && G.enabledModelIds.includes(K.modelId)), [G]), Q = n?.id ?? "new-shot", J = l.useMemo(() => {
    const K = f.filter((Ne) => C.some((wt) => wt.modelId === Ne)), ae = (Ne) => U[Ne]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: Q,
      prompt: M.trim(),
      endpointIds: (K.length ? K : C.slice(0, 1).map((Ne) => Ne.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: A,
      resolution: O,
      aspectRatio: y,
      audio: D,
      startImageUrl: U.startImageUrl?.trim() || void 0,
      endImageUrl: U.endImageUrl?.trim() || void 0,
      videoUrl: U.videoUrl?.trim() || void 0,
      referenceImageUrls: ae("referenceImageUrls"),
      referenceVideoUrls: ae("referenceVideoUrls"),
      referenceAudioUrls: ae("referenceAudioUrls")
    };
  }, [M, C, f, m, Q, e.id, A, O, y, D, U]);
  l.useEffect(() => {
    if (!a || !s || !i || !J.prompt || !J.endpointIds.length || !J.durationSec || J.durationSec < 2 || J.durationSec > 45) return;
    let K = !0;
    const ae = setTimeout(() => {
      i(J).then((Ne) => {
        K && R({ request: J, quote: Ne });
      }).catch(() => {
        K && R({ request: J, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      K = !1, clearTimeout(ae);
    };
  }, [a, s, i, J, e.costLedger, e.budgetGuard]);
  const de = X?.request === J ? X.quote : void 0, oe = de?.ok ? de.reservedCostUsd : de?.estimatedCostUsd, ue = e.tracks.filter((K) => K.kind === "take-candidates").flatMap((K) => K.clips.flatMap((ae) => ae.takes.filter((Ne) => Ne.mediaRef.metadata?.gatewayProviderId === "fal").map((Ne) => ({ carrier: ae, take: Ne })))), Ze = async () => {
    if (!(q || !de?.ok)) {
      H(!0), W(void 0);
      try {
        W(await o({ ...J, confirmedMaxCostUsd: de.reservedCostUsd }));
      } catch {
        W({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        H(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: k, value: M, maxLength: 4e3, disabled: q, onChange: (K) => w(K.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: q, children: [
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
            value: m ? [...J.endpointIds] : J.endpointIds[0] ?? "",
            onChange: (K) => g(Array.from(K.target.selectedOptions, (ae) => ae.value).slice(0, 3)),
            children: [
              !C.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              C.map((K) => /* @__PURE__ */ t.jsx("option", { value: K.modelId, children: K.displayName }, K.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: A, onChange: (K) => L(Number(K.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: O, onChange: (K) => Z(us.parse(K.target.value)), children: us.options.map((K) => /* @__PURE__ */ t.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: y, onChange: (K) => T(ms.parse(K.target.value)), children: ms.options.map((K) => /* @__PURE__ */ t.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: D, onChange: (K) => B(K.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Oo.map(([K, ae]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          ae,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: U[K] ?? "",
              placeholder: K.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (Ne) => j({ ...U, [K]: Ne.target.value })
            }
          )
        ] }, K))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        oe !== void 0 && `预占 $${oe.toFixed(2)} · `,
        de?.ok ? "预算充足" : de?.messageZh ?? "填写生成参数后显示预算与费用。",
        de?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Ze(), disabled: !de?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (q || z) && /* @__PURE__ */ t.jsx("p", { role: "status", children: q ? "正在生成并下载候选镜头…" : z?.messageZh }),
    z?.lanes?.filter((K) => !K.ok).map((K) => /* @__PURE__ */ t.jsxs("small", { children: [
      K.endpointId,
      "：",
      K.errorMessage ?? "生成失败"
    ] }, K.endpointId)),
    ue.map(({ carrier: K, take: ae }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: ae.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => d(K.id, ae.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(ae.id), children: "采用到主轨 V1" })
    ] }, ae.id))
  ] });
}
export {
  tc as A,
  Yo as B,
  rc as F,
  ac as M,
  lo as N,
  ic as P,
  qo as S,
  fo as V,
  Ko as a,
  mn as b,
  pr as c,
  Jo as d,
  gs as e,
  Xo as f,
  Ja as g,
  Qo as h,
  Us as i,
  sc as j,
  ec as k,
  nc as l,
  Go as m,
  gr as n,
  po as o,
  Uo as p,
  Ro as q,
  bs as r,
  Ps as s,
  Vo as u
};
