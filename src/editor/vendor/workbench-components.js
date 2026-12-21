/* Bundled offline from IcestoneTech/video-studio-core@bb7ddb4dec66348de02f210555877fd148526c15 (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { Y as Ba, B as ce, Z as ln, y as vn, o as xi, u as yi, createRationalTime as St, D as Rs, w as Ka, _ as ia, $ as Ni, a0 as ki, createTimeRange as Qn, a1 as Xa, a2 as es, a3 as ts, a4 as wi, a5 as Ci, a6 as Mi, a7 as Si, a8 as as, a9 as Ii, BROADCAST_MENTION_ALIASES as ji, aa as Ti, ab as $i, ac as Ei, isBuiltinDirectorSkillId as ns, ad as _i, z as Bt, E as ss, ae as Di, af as Ri, ag as Fi, getMathExplainerTemplate as is, e as Ai, d as Pi, ah as Bi, ai as Oi, H as rs, i as os } from "./core-schema.js";
import { A as Li, s as zi, C as Hi, a as Wi, b as Zi, c as Ui, M as Vi } from "./workbench-modals.js";
import { c as qi, a as Ki, e as Fs, N as Xi, r as dn, C as Gi, b as un, W as Ji, p as Yi, d as Qi, g as er, f as tr, h as ar, i as qa, j as nr, k as sr, l as ir, m as cs, n as rr } from "./ovs-engines.js";
const or = qi();
function Ga(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...or])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function ls(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: Fs(e) };
  } catch (n) {
    return n instanceof Xi ? {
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
function ds() {
  return new Ji();
}
function Bo(e) {
  return Yi(e);
}
function As(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function xn(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = Ki(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const c = o.createImageData(n, a);
  c.data.set(s.data), o.putImageData(c, 0, 0);
  const u = n * 0.075, g = n - 2 * u, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(u, 0, g, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${Ba(e.timelineStart)} · ${ce(e.sourceRange.duration).toFixed(2)}s`, u, a * 0.14, g), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const h = m.length - 1, b = m[h] + p;
    if (o.measureText(b).width <= g) m[h] = b;
    else if (h === 0 && m[h] && o.measureText(p).width <= g) m.push(p.trimStart());
    else {
      let y = m[h].trimEnd();
      for (; y.includes(" ") && o.measureText(y + "…").width > g; )
        y = y.slice(0, y.lastIndexOf(" ")).trimEnd();
      const x = Array.from(new Intl.Segmenter().segment(y || b.trimEnd()), (k) => k.segment);
      for (; x.length && o.measureText(x.join("") + "…").width > g; ) x.pop();
      m[h] = x.join("") + "…";
      break;
    }
  }
  return m.forEach((p, h) => o.fillText(p, u, a * (0.25 + h * 0.092), g)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", u, a * (0.26 + m.length * 0.092), g), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function us(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = As(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : xn(e.activeClip, n, a);
  if (o) {
    const g = { graph: e.graph, sourceFrame: o, luts: Ga(e.luts) };
    return e.renderer?.renderFrame(g) ?? dn(g, e.capability);
  }
  if (!i)
    return {
      frame: un(n, a, [10, 14, 24, 255]),
      plan: Fs(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? Gi,
      renderTimeMs: 0
    };
  const { source: c } = i, u = Ga(e.luts);
  if (s) {
    const g = i.from && !s.fadeFromBlack ? i.from : un(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : un(n, a, [10, 14, 24, 255]), m = e.graph.nodes.find((h) => h.kind === "output"), p = m ? e.graph.edges.find((h) => h.toNodeId === m.id) : void 0;
    if (m && p) {
      const h = {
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
          ...e.graph.edges.filter((b) => b.id !== p.id),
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
            toNodeId: m.id,
            toPort: p.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: h,
        sourceFrame: g,
        secondarySources: { secondary: f },
        luts: u
      }) : dn(
        {
          graph: h,
          sourceFrame: g,
          secondarySources: { secondary: f },
          luts: u
        },
        e.capability
      );
    }
  }
  return e.renderer ? e.renderer.renderFrame({
    graph: e.graph,
    sourceFrame: c,
    luts: u
  }) : dn(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: u
    },
    e.capability
  );
}
function Ps(e) {
  return vn(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Oo(e, n) {
  const [a, s] = d.useState();
  d.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let u = !0;
    const g = vn(e.tracks).all, f = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (m) => {
      if (m.mediaRef.kind === "missing") f.add(m.id);
      else try {
        await n(m.mediaRef.uri);
      } catch {
        f.add(m.id);
      }
    })).then(() => {
      u && s({ project: e, ids: f });
    }), () => {
      u = !1;
    };
  }, [e, n]);
  const { video: i, all: o } = vn(e.tracks), c = n && a?.project === e ? o.filter((u) => a.ids.has(u.id)) : Ps(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Lo = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Mn = null;
function Sn(e, n = {}) {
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
function cr(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, c = i.reduce(
    (p, h) => p + h.clips.length,
    0
  ), u = e.tracks.reduce((p, h) => p + h.clips.length, 0);
  if (n === "otio") {
    const p = ms(e, "otio", a);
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
            projectId: e.id,
            revision: e.revision,
            tracks: e.tracks.length,
            clips: u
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
        { label: "Clips", value: String(u) },
        { label: "Schema", value: `OTIO ${p.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = ms(e, "fcpxml", a);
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
  const g = Sn(e, a.localRender), f = a.alphaMode ?? "none", m = a.outputDir ?? ".work/renders";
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
        alphaMode: f,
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
      { label: "Alpha", value: f }
    ]
  };
}
function mn(e, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : Mn;
  if (!s)
    return cr(e, n, a);
  const i = `${e.id}-rev${e.revision}`;
  if (n === "otio") {
    const p = s.serializeProjectToOtio(e, {
      schemaVersion: a.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
      includeMarkers: a.otio?.includeMarkers ?? !0,
      prettyPrint: a.otio?.prettyPrint ?? !0
    }), h = s.validateOtioDocument(p.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: p.json,
      validationValid: h.valid,
      validationIssues: h.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: p.warnings,
      metrics: [
        { label: "Tracks", value: String(h.summary.trackCount) },
        { label: "Clips", value: String(h.summary.clipCount) },
        { label: "Gaps", value: String(h.summary.gapCount) },
        { label: "Markers", value: String(h.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = s.exportProjectToFcpxml(e, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), h = s.validateFcpxmlDocument(
      p.xml,
      e
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: p.xml,
      validationValid: h.valid,
      validationIssues: h.issues.map((b) => `${b.path}: ${b.message}`),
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
    e,
    a.localRender
  ), c = a.outputDir ?? ".work/renders";
  let u = a.overlayAssets;
  if (!u && a.captureOverlayAssets) {
    const p = a.captureOverlayAssets(e, o, { outputDir: c });
    p && typeof p == "object" && !("then" in p && typeof p.then == "function") && (u = p);
  }
  const g = u !== void 0 && Object.keys(u).length > 0, f = s.planFfmpegRender(e, o, {
    outputDir: c,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: u } : {},
    ...a.overlayFpsMap && Object.keys(a.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: a.overlayFpsMap } : {}
  }), m = [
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
    content: m.join(`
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
async function zo(e, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return mn(e, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : Mn, i = s ? s.createDefaultLocalRenderSpec(e, a.localRender) : Sn(e, a.localRender), o = a.outputDir ?? ".work/renders", u = {
      ...await a.captureOverlayAssets(e, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return mn(e, n, {
      ...a,
      overlayAssets: u
    });
  }
  return mn(e, n, a);
}
function ms(e, n, a = {}) {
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
  const o = a.provider !== void 0 ? a.provider : Mn, c = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : Sn(e, a.localRender);
  return ln.parse({
    id: s,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const va = 0.25, xa = 8, hn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function lr(e, n) {
  const a = Ka(e), s = Ka(n);
  return a.num === s.num && a.den === s.den;
}
function yn(e, n) {
  return lr(e.rate, n) ? { value: e.value, rate: n } : Rs(e, n, "nearest");
}
function Ho(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function qt(e, n) {
  return yn(e.sourceRange.duration, n).value;
}
function dr(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const c of o.clips) {
      const u = c.timelineStart.value + qt(c, a);
      u > i && (i = u);
    }
  return Math.max(s, i);
}
function hs(e, n) {
  if (n === "in")
    return hn.find((s) => s > e + 1e-6) ?? xa;
  for (let a = hn.length - 1; a >= 0; a--) {
    const s = hn[a];
    if (s < e - 1e-6)
      return s;
  }
  return va;
}
function ur(e) {
  const n = e.settings.fps, a = [];
  for (const s of e.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const o = yn(i.time, n);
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
        const o = yn(i.sourceRange.duration, n);
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || xi(c.time, o) > 0) continue;
          const u = yi(i.timelineStart, c.time, n);
          u.value >= 0 && a.push({
            id: c.id,
            frame: u.value,
            time: u,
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
function mr(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, u = Math.max(1, Math.round(o * c)), g = [4, 5, 3, 2].find(
    (h) => u >= h && u % h === 0
  ), f = g ?? (u >= 4 ? 4 : Math.max(1, u)), m = [];
  let p = -1;
  for (let h = 0; h <= s; h += u) {
    h !== p && (m.push({
      frame: h,
      pct: Math.min(100, h / i * 100),
      label: Ba(St(h, n)),
      isMajor: !0
    }), p = h);
    for (let b = 1; b < f; b += 1) {
      const y = g ? h + u / g * b : h + Math.round(u * b / f);
      y <= p || y >= h + u || y > s || (m.push({
        frame: y,
        pct: Math.min(100, y / i * 100),
        label: "",
        isMajor: !1
      }), p = y);
    }
  }
  return m;
}
function hr(e, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < e.length; o++)
    a ^= e.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const c = (a >>> 0) % 1e3 / 1e3, u = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), g = 0.2 + (0.45 * c + 0.3 * u);
    s.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return s;
}
const pr = 220, ps = 750, fs = 864e5, bs = 9e4, gs = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], ya = [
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
function In(e) {
  let n = 2166136261;
  for (let a = 0; a < e.length; a++)
    n ^= e.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function fr(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function Bs(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function Os(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function br(e, n) {
  if (Os(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : gs[In(e) % gs.length];
}
function vs(e) {
  return Os(e) ? ia[e].colorHex : ya[In(e) % ya.length];
}
const gr = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, vr = {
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
}, xr = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), yr = /* @__PURE__ */ new Set([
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
function Nr(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a || yr.has(a))
    return null;
  const s = n ? gr.exec(n) : null, i = s ? s[1] : null, o = vr[a];
  if (o)
    return i ?? o;
  if (!xr.has(a))
    return null;
  if (i) return i;
  const c = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(c) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(c) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(c) ? "zone:pro_inspector" : /split|对比/.test(c) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(c) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(c) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(c) ? "track:V1" : null;
}
function Nn(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function kr(e, n, a) {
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
    return Nn(o, 16);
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
function wr(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, c) => Bs(o.botId, c.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const c = In(o.botId) % ya.length;
    let u = o.colorHex;
    for (let g = 0; g < ya.length; g++) {
      const f = ya[(c + g) % ya.length];
      if (!a.has(f)) {
        u = f;
        break;
      }
    }
    a.add(u), s.set(o.botId, u);
  }
  return e.map((o) => {
    const c = s.get(o.botId) ?? o.colorHex;
    return c === o.colorHex ? o : { ...o, colorHex: c };
  });
}
function Cr(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Mr(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Cr(a.botId)}`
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
      (o, c) => Bs(e[o].botId, e[c].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const c = e[s[o]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let u = o + 1; u < s.length; u++) {
        const g = e[s[u]].relativeOffset;
        if (!g || Math.abs(c.x - g.x) < 0.16 && Math.abs(c.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, c) => {
      const u = pn[c % pn.length], g = Math.floor(c / pn.length), f = Math.min(0.92, Math.max(0.08, u.x + g * 0.04)), m = Math.min(0.88, Math.max(0.12, u.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return Mr(wr(a));
}
const Sr = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function kn(e, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function Ir(e, n, a, s, i) {
  const o = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return kn(360 + n * 110 + o * 80, 555 + c * 24, a, s);
  const u = Sr[e] ?? { x: 480 + n * 90, y: 260 };
  return kn(u.x + (o - 0.5) * 90, u.y + (c - 0.5) * 40, a, s);
}
function jr(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (c) {
      const u = e.getBoundingClientRect(), g = c.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, m = n.relativeOffset?.y ?? 0.5, p = g.left - u.left + g.width * f, h = g.top - u.top + g.height * m;
        return kn(p, h, s, i);
      }
    }
  }
  return Ir(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function Ls(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function Tr(e, n, a) {
  const s = Aa(
    e.filter((f) => Ls(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, u = Math.max(24, c - 88), g = [];
  for (let f = 0; f < s.length; f++) {
    const m = s[f];
    let { x: p, y: h } = jr(n, m, f, o, c);
    for (let b = 0; b < 6 && g.some(
      (k) => Math.abs(k.point.x - p) < 156 && Math.abs(k.point.y - h) < 42
    ); b++) {
      const x = p + 164;
      x <= Math.max(40, o - 200) ? p = x : (p = Math.max(12, p - 164), h = Math.min(u, Math.max(12, h + (b % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: m, point: { x: p, y: h } });
  }
  return g;
}
function Wo(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Aa(a);
  if (a.length === 0) return Aa(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Aa(Array.from(i.values()));
}
function $r(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function Zo(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((p) => [p.id, p])), c = /* @__PURE__ */ new Map();
  for (const p of e.tracks)
    for (const h of p.clips)
      c.set(h.id, h);
  const u = $r(n.tracks);
  for (const p of n.tracks) {
    const h = o.get(p.id), b = u.get(p.id) ?? "V1", y = `track:${b}`;
    h || (s[p.id] = i++, p.clips.length === 0 && a.push({
      targetId: p.id,
      targetAnchor: y,
      role: p.kind === "audio" ? "audio-beat-bot" : p.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${b}`
    }));
    for (const x of p.clips) {
      const k = c.get(x.id);
      if (p.kind === "subtitle") {
        const z = new Map(
          (k?.subtitleCues ?? []).map((S) => [S.id, S])
        );
        for (const S of x.subtitleCues) {
          const D = z.get(S.id);
          (!k || !D || S.text !== D.text || JSON.stringify(S.range) !== JSON.stringify(D.range)) && (s[S.id] = i++, a.push({
            targetId: S.id,
            targetAnchor: `clip:${S.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!k) {
        s[x.id] = i++;
        const z = Nn(x.name, 10);
        p.kind === "audio" ? a.push({
          targetId: x.id,
          targetAnchor: `clip:${x.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${z}`
        }) : p.kind === "take-candidates" ? a.push({
          targetId: x.id,
          targetAnchor: `clip:${x.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${z}`
        }) : a.push({
          targetId: x.id,
          targetAnchor: `clip:${x.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${z}`
        });
        continue;
      }
      const _ = JSON.stringify(x.transitionIn) !== JSON.stringify(k.transitionIn) || JSON.stringify(x.transitionOut) !== JSON.stringify(k.transitionOut), F = JSON.stringify(x.motion3D) !== JSON.stringify(k.motion3D) || JSON.stringify(x.metadata?.commercialMotion) !== JSON.stringify(k.metadata?.commercialMotion), P = JSON.stringify(x.timelineStart) !== JSON.stringify(k.timelineStart) || JSON.stringify(x.sourceRange) !== JSON.stringify(k.sourceRange);
      (_ || F || P) && (s[x.id] = i++, a.push({
        targetId: x.id,
        targetAnchor: `clip:${x.id}`,
        role: _ || F ? "edit-export-bot" : "director-bot",
        actionBubbleZh: _ ? "添加转场动效" : F ? "应用动效参数" : `调整 ${Nn(x.name, 10)}`
      }));
    }
  }
  const g = /* @__PURE__ */ new Map();
  for (const p of e.nodeGraphs)
    for (const h of p.nodes)
      (h.kind === "color_grade" || h.kind === "lut_3d") && g.set(`${p.id}:${h.id}`, h.params);
  let f = !1, m = "更新调色";
  for (const p of n.nodeGraphs)
    for (const h of p.nodes) {
      if (h.kind !== "color_grade" && h.kind !== "lut_3d") continue;
      const b = g.get(`${p.id}:${h.id}`);
      if (JSON.stringify(b) !== JSON.stringify(h.params) && (f = !0, h.kind === "color_grade")) {
        const y = Number(h.params.temperature ?? 0), x = Number(b?.temperature ?? 0);
        y > x ? m = "应用暖色调" : y < x ? m = "应用冷色调" : m = "调整调色参数";
      }
    }
  return f && (s["zone:pro_inspector"] = i++, a.push({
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
function xs(e, n, a, s) {
  const i = s?.find((c) => c.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : ia[n].displayNameZh;
}
class Uo {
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
    const a = n.phase === "stepping" ? pr : ps;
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
    for (const [c, u] of a.entries()) {
      const g = s.get(c);
      if (g && g.state !== "working") continue;
      const f = u.turnTrace?.state;
      if (f !== "working" && f !== "thinking") continue;
      const m = u.turnTrace?.activitySteps ?? [], p = u.turnTrace?.toolCalls ?? [], h = [...m].reverse().find((Q) => Q.kind === "tool" && Q.state === "running"), b = [...p].reverse().find((Q) => Q.status === "running");
      if (!h && !b) continue;
      const y = h?.toolName ?? b?.toolName, x = h?.label ?? h?.detail ?? b?.outputSummary ?? b?.argsPreview, k = Nr(y, x);
      if (!k) continue;
      const _ = fr(u);
      if (_ === void 0) continue;
      const F = Math.min(_, n);
      if (!g && n - F > bs) continue;
      const P = i.get(c), z = P ? `${P.role ?? ""} ${P.displayName}` : void 0, S = br(c, z), D = g?.state === "working";
      o.push({
        botId: c,
        role: S,
        displayNameZh: xs(
          c,
          S,
          u.senderName,
          this.discoveredBots
        ),
        colorHex: vs(c),
        status: "working",
        targetAnchor: k,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: kr(x, S, y),
        updatedAtIso: D ? new Date(n).toISOString() : new Date(F).toISOString(),
        ttlMs: D ? fs : bs
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", c = a.actor?.botId, u = a.actor?.bots ?? this.discoveredBots, g = a.steps[0].role, f = /* @__PURE__ */ new Map();
    for (let p = 0; p <= a.stepIndex; p++) {
      const h = a.steps[p];
      f.set(h.role, h);
    }
    const m = [];
    for (const [p, h] of f.entries()) {
      const b = !!c && c !== "bot" && (p === g || f.size === 1), y = b ? c : p, x = xs(
        y,
        p,
        b ? a.actor?.displayName : void 0,
        u
      );
      m.push({
        botId: y,
        role: p,
        displayNameZh: x,
        colorHex: vs(y),
        status: "working",
        targetAnchor: h.targetAnchor,
        relativeOffset: h.role === s.role && h.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: h.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? ps : fs
      });
    }
    return m;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const c = Aa(Array.from(o.values())), u = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(u);
    this.cachedPresence = c, this.cachedEnteringTargets = u, a && g && this.onChange();
  }
}
const zs = "ovs.workbench.layout.v1", Hs = 356, na = 304, Er = 580, Ws = 312, sa = 240, _r = 540, Zs = 260, fn = 168, Dr = 52, Pa = 8, Us = 42, Rr = 360, Fr = 260, Ar = 300, Vs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function ht(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function qs(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function Pr(e, n, a) {
  const s = (n ? Pa : 0) + (a ? Pa : 0), c = (n ? na : 0) + (a ? sa : Us) + s, u = Math.min(
    Rr,
    Math.max(Fr, e - c)
  );
  return e < 480 ? Math.min(u, Math.max(180, Math.floor(e * 0.45))) : u;
}
function bn(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, c = s?.leftHubActive ?? !0, u = s?.rightDrawerOpen ?? !0, g = (c ? Pa : 0) + (u ? Pa : 0), f = Pr(
    i,
    c,
    u
  ), m = Math.max(
    180,
    Math.min(Er, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(_r, Math.floor(i * 0.4))
  );
  let h, b, y, x, k, _;
  if (c && u) {
    const O = Math.max(
      0,
      Math.floor(i - g - f)
    ), re = Math.min(na, m), E = Math.min(sa, p);
    h = ht(a.leftHubWidth, re, m), b = ht(
      a.rightDrawerWidth,
      E,
      p
    );
    let q = h + b - O;
    if (q > 0) {
      const U = Math.max(0, b - E), B = Math.min(q, U);
      b -= B, q -= B;
    }
    if (q > 0) {
      const U = Math.max(0, h - re), B = Math.min(q, U);
      h -= B, q -= B;
    }
    if (q > 0) {
      const U = Math.min(q, Math.max(0, b - 160));
      b -= U, q -= U;
    }
    if (q > 0) {
      const U = Math.min(q, Math.max(0, h - 180));
      h -= U, q -= U;
    }
    if (q > 0) {
      const U = Math.min(q, b);
      b -= U, q -= U, h = Math.max(0, h - q);
    }
    const J = Math.max(
      0,
      Math.floor(i - b - g - f)
    ), V = Math.max(
      0,
      Math.floor(i - h - g - f)
    );
    x = Math.max(h, Math.min(m, J)), y = Math.min(na, x), _ = Math.max(b, Math.min(p, V)), k = Math.min(sa, _);
  } else if (c) {
    const O = Math.max(
      0,
      Math.floor(
        i - Us - g - f
      )
    );
    x = Math.max(
      Math.min(na, O),
      Math.min(m, O)
    ), y = Math.min(na, x), h = ht(a.leftHubWidth, y, x), _ = p, k = Math.min(sa, _), b = ht(a.rightDrawerWidth, k, _);
  } else if (u) {
    const O = Math.max(
      0,
      Math.floor(i - g - f)
    );
    _ = Math.max(
      Math.min(sa, O),
      Math.min(p, O)
    ), k = Math.min(sa, _), b = ht(a.rightDrawerWidth, k, _), x = m, y = Math.min(na, x), h = ht(a.leftHubWidth, y, x);
  } else
    x = m, y = Math.min(na, x), h = ht(a.leftHubWidth, y, x), _ = p, k = Math.min(sa, _), b = ht(a.rightDrawerWidth, k, _);
  const F = Dr + Pa, P = Math.max(
    0,
    Math.floor(o - F - fn)
  ), z = Math.min(
    Ar,
    P
  ), S = Math.max(
    fn,
    Math.floor(o - F - z)
  ), D = Math.min(fn, S), Q = ht(
    a.timelineHeight,
    D,
    S
  );
  return {
    leftHubWidth: h,
    rightDrawerWidth: b,
    timelineHeight: Q,
    bounds: {
      leftMin: y,
      leftMax: x,
      rightMin: k,
      rightMax: _,
      timelineMin: D,
      timelineMax: S
    }
  };
}
function Br() {
  const e = {
    leftHubWidth: Hs,
    rightDrawerWidth: Ws,
    timelineHeight: Zs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(zs);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, c = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, u = qs(s.trackDensity) ? s.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: c,
      trackDensity: u
    };
  } catch {
    return e;
  }
}
function Or(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        zs,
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
function ys() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Vo(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => Br()
  ), [c, u] = d.useState(() => ys()), [g, f] = d.useState("none"), [m, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const B = () => {
      const w = e.current?.getBoundingClientRect(), ee = ys(), G = w && Number.isFinite(w.width) && w.width > 0 ? Math.round(w.width) : ee.width, me = w && Number.isFinite(w.height) && w.height > 0 ? Math.round(w.height) : ee.height;
      u(
        (le) => le.width === G && le.height === me ? le : { width: G, height: me }
      );
    };
    B(), window.addEventListener("resize", B);
    let W = null;
    return typeof ResizeObserver < "u" && e.current && (W = new ResizeObserver((ae) => {
      const w = ae[0];
      if (!w) return;
      const { width: ee, height: G } = w.contentRect;
      if (ee > 0 && G > 0) {
        const me = Math.round(ee), le = Math.round(G);
        u(
          (pe) => pe.width === me && pe.height === le ? pe : { width: me, height: le }
        );
      }
    }), W.observe(e.current)), () => {
      window.removeEventListener("resize", B), W?.disconnect();
    };
  }, [e]);
  const h = d.useMemo(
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
  ), { bounds: b, leftHubWidth: y, rightDrawerWidth: x, timelineHeight: k } = h, _ = i.trackDensity, F = Vs[_], P = d.useCallback(
    (B) => {
      o((W) => {
        const ae = B(W);
        return Or(ae), ae;
      });
    },
    []
  ), z = d.useCallback(
    (B) => {
      Number.isFinite(B) && P((W) => {
        const ae = bn(
          c.width,
          c.height,
          {
            leftHubWidth: W.leftHubWidth,
            rightDrawerWidth: W.rightDrawerWidth,
            timelineHeight: W.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), w = ht(
          B,
          ae.bounds.leftMin,
          ae.bounds.leftMax
        ), ee = a && s && W.rightDrawerWidth > ae.rightDrawerWidth ? ae.rightDrawerWidth : W.rightDrawerWidth;
        return W.leftHubWidth === w && W.rightDrawerWidth === ee ? W : { ...W, leftHubWidth: w, rightDrawerWidth: ee };
      });
    },
    [c.width, c.height, a, s, P]
  ), S = d.useCallback(() => {
    z(Hs);
  }, [z]), D = d.useCallback(
    (B) => {
      Number.isFinite(B) && P((W) => {
        const ae = bn(
          c.width,
          c.height,
          {
            leftHubWidth: W.leftHubWidth,
            rightDrawerWidth: W.rightDrawerWidth,
            timelineHeight: W.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), w = ht(
          B,
          ae.bounds.rightMin,
          ae.bounds.rightMax
        ), ee = a && s && W.leftHubWidth > ae.leftHubWidth ? ae.leftHubWidth : W.leftHubWidth;
        return W.rightDrawerWidth === w && W.leftHubWidth === ee ? W : { ...W, leftHubWidth: ee, rightDrawerWidth: w };
      });
    },
    [c.width, c.height, a, s, P]
  ), Q = d.useCallback(() => {
    D(Ws);
  }, [D]), O = d.useCallback(
    (B) => {
      if (!Number.isFinite(B)) return;
      const W = ht(
        B,
        b.timelineMin,
        b.timelineMax
      );
      P(
        (ae) => ae.timelineHeight === W ? ae : { ...ae, timelineHeight: W }
      );
    },
    [b.timelineMin, b.timelineMax, P]
  ), re = d.useCallback(() => {
    const B = ht(
      Zs,
      b.timelineMin,
      b.timelineMax
    );
    P((W) => ({ ...W, timelineHeight: B }));
  }, [b.timelineMin, b.timelineMax, P]), E = d.useCallback(
    (B) => {
      qs(B) && P(
        (W) => W.trackDensity === B ? W : { ...W, trackDensity: B }
      );
    },
    [P]
  ), q = d.useCallback(() => {
    f((B) => B === "preview" ? "none" : "preview");
  }, []), J = d.useCallback(() => {
    f((B) => B === "timeline" ? "none" : "timeline");
  }, []), V = d.useCallback(() => {
    f("none");
  }, []), U = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${y}px`,
      "--aio-right-drawer-width": `${x}px`,
      "--aio-timeline-height": `${k}px`,
      "--aio-track-row-height": `${F}px`
    }),
    [y, x, k, F]
  );
  return {
    leftHubWidth: y,
    rightDrawerWidth: x,
    timelineHeight: k,
    trackDensity: _,
    trackRowHeight: F,
    bounds: b,
    expandedZone: g,
    isResizing: m,
    layoutStyle: U,
    setLeftHubWidth: z,
    resetLeftHubWidth: S,
    setRightDrawerWidth: D,
    resetRightDrawerWidth: Q,
    setTimelineHeight: O,
    resetTimelineHeight: re,
    setTrackDensity: E,
    toggleExpandPreview: q,
    toggleExpandTimeline: J,
    restoreExpandedZone: V,
    setIsResizing: p
  };
}
const Lr = 16;
function qo({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: c = !1,
  stepPx: u = Lr,
  title: g,
  onResizeStart: f,
  onResize: m,
  onResizeEnd: p,
  onReset: h
}) {
  const [b, y] = d.useState(!1), x = d.useRef(null), k = d.useRef(null), _ = d.useRef({
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: p
  });
  _.current = {
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: p
  };
  const F = d.useCallback(() => {
    const S = x.current;
    if (S) {
      if (x.current = null, k.current = null, S.cleanup(), S.captureElement && typeof S.captureElement.releasePointerCapture == "function")
        try {
          S.captureElement.releasePointerCapture(S.pointerId);
        } catch {
        }
      y(!1), _.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    F();
  }, [F]);
  const P = (S) => {
    if (typeof S.button == "number" && S.button !== 0) return;
    S.preventDefault(), S.stopPropagation(), F();
    const D = S.currentTarget, Q = S.pointerId;
    if (k.current = Q, typeof D.setPointerCapture == "function")
      try {
        D.setPointerCapture(Q);
      } catch {
      }
    const O = n === "vertical" ? S.clientX : S.clientY, re = s, E = (J) => {
      const V = J;
      if (k.current !== null && typeof V.pointerId == "number" && V.pointerId !== k.current)
        return;
      const U = _.current, B = U.orientation === "vertical" ? V.clientX : V.clientY;
      if (!Number.isFinite(B)) return;
      const W = B - O, ae = U.reverseDelta ? -W : W, w = Math.max(
        U.min,
        Math.min(Math.max(U.min, U.max), Math.round(re + ae))
      );
      U.onResize(w);
    }, q = (J) => {
      J.type !== "blur" && k.current !== null && typeof J.pointerId == "number" && J.pointerId !== k.current || F();
    };
    typeof window < "u" && (window.addEventListener("pointermove", E), window.addEventListener("pointerup", q), window.addEventListener("pointercancel", q), window.addEventListener("blur", q)), x.current = {
      startPos: O,
      startValue: re,
      pointerId: S.pointerId,
      captureElement: D,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", q), window.removeEventListener("pointercancel", q), window.removeEventListener("blur", q));
      }
    }, y(!0), f?.();
  }, z = (S) => {
    let D = 0;
    if (n === "vertical" ? S.key === "ArrowRight" ? D = 1 : S.key === "ArrowLeft" && (D = -1) : S.key === "ArrowDown" ? D = 1 : S.key === "ArrowUp" && (D = -1), D === 0) return;
    S.preventDefault();
    const Q = (c ? -D : D) * u, O = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + Q))
    );
    m(O);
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
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: P,
      onKeyDown: z,
      onDoubleClick: (S) => {
        S.preventDefault(), S.stopPropagation(), h();
      }
    }
  );
}
function zr(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Hr(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Wr(e, n) {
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
function Ko({
  projectName: e,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: u,
  orcaHostProbe: g,
  activeBotCount: f,
  pendingProposalCount: m,
  pendingNeedsMeCount: p = 0,
  githubBinding: h,
  orcaPopoverOpen: b,
  githubPopoverOpen: y,
  systemPopoverOpen: x,
  onRenameProject: k,
  onToggleOrcaPopover: _,
  onToggleGitHubPopover: F,
  onToggleSplitCompare: P,
  onTogglePluginProposals: z,
  onOpenExportModal: S,
  onToggleLocale: D,
  onToggleSystemPopover: Q
}) {
  const [O, re] = d.useState(!1), [E, q] = d.useState(e), J = () => {
    re(!1);
    const ae = E.trim();
    ae && ae !== e ? k(ae) : q(e);
  }, V = zr(g, u), U = Hr(
    n,
    g,
    u,
    f,
    m,
    p
  ), B = Wr(n, h), W = m + p;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          O ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: E,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ae) => q(ae.target.value),
              onBlur: J,
              onKeyDown: (ae) => {
                ae.key === "Enter" && J(), ae.key === "Escape" && (q(e), re(!1));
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
                q(e), re(!0);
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
              onClick: z,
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
              onClick: P,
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
              onClick: S,
              children: n === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${x ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": x,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: Q,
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
              className: `aio-pill-btn ${b ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": b,
              "aria-haspopup": "dialog",
              onClick: _,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${V}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: U })
              ]
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${y ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": y,
              "aria-haspopup": "dialog",
              onClick: F,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${B.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: B.label })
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
              onClick: S,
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
              onClick: D,
              children: n === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${x ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": x,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: Q,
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
function Xo({
  presence: e,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, c] = d.useState(
    () => s ?? Date.now()
  ), [u, g] = d.useState(0), f = s ?? o, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (s !== void 0 || a || e.length === 0) return;
    c(Date.now());
    const h = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [s, a, e]), d.useEffect(() => {
    if (typeof window > "u" || a) return;
    const h = () => g((y) => y + 1);
    window.addEventListener("resize", h);
    const b = typeof requestAnimationFrame == "function" ? requestAnimationFrame(h) : null;
    return () => {
      window.removeEventListener("resize", h), b !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(b);
    };
  }, [e, a]);
  const p = d.useMemo(
    () => a ? [] : Tr(e, n?.current, f),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, f, n, u, a]
  );
  return a || p.length === 0 ? null : /* @__PURE__ */ t.jsx(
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
      children: p.map(({ bot: h, point: b }) => /* @__PURE__ */ t.jsxs(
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
            transform: `translate3d(${b.x}px, ${b.y}px, 0)`,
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
                    fill: h.colorHex,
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
                  background: h.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-name", children: h.displayNameZh }),
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-bubble", children: h.actionBubbleZh })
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
const Zr = 8, Ra = 0.05, Ur = 184;
function Ns(e) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, e.onEndTransaction?.());
  }, i = (g) => {
    n && e.onMove(g);
  }, o = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", u), e.windowTarget.removeEventListener("pointercancel", c), e.windowTarget.removeEventListener("blur", c), e.windowTarget.removeEventListener("lostpointercapture", c), e.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (n) {
      n = !1, o();
      try {
        e.onAbort();
      } finally {
        s();
      }
    }
  }, u = () => {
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
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", u), e.windowTarget.addEventListener("pointercancel", c), e.windowTarget.addEventListener("blur", c), e.windowTarget.addEventListener("lostpointercapture", c), e.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => n,
    dispose: () => {
      c();
    }
  };
}
function Vr() {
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
function qr(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Kr(e, n) {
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
        shortLabel: n === "zh-CN" ? o === 1 ? i.markers.some((u) => u.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${c} 辅助音频` : `${c} Audio`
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
function Xr(e) {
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
function Gr(e, n) {
  const a = Math.max(1, qt(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function Jr(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function ks(e) {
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
function Go({
  onImportMedia: e,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: c,
  botPresence: u,
  botActions: g,
  choreoEnteringTargets: f,
  canUndo: m = !1,
  canRedo: p = !1,
  lastTimelineError: h = null,
  nowMs: b,
  onSelectClip: y,
  onScrubPlayhead: x,
  onSplitAtPlayhead: k,
  onSplitClipAtFrame: _,
  onMoveClip: F,
  onTrimClip: P,
  onRippleDeleteClip: z,
  onCloseTrackGaps: S,
  onSnapCutsToBeats: D,
  onToggleTrackSolo: Q,
  onToggleTrackMute: O,
  onToggleTrackLock: re,
  onAddVideoTrack: E,
  onAddAudioTrack: q,
  onInsertMediaClip: J,
  onUpsertSubtitleCue: V,
  onUndo: U,
  onRedo: B,
  onBeginTimelineTransaction: W,
  onEndTimelineTransaction: ae,
  trackDensity: w,
  onChangeTrackDensity: ee,
  isExpanded: G = !1,
  onToggleExpand: me
}) {
  const [le, pe] = d.useState("select"), [Ue, Z] = d.useState(!0), [te, ve] = d.useState(1), [It, Ot] = d.useState("standard"), Ft = w ?? It, Kt = d.useCallback(
    (l) => {
      ee ? ee(l) : Ot(l);
    },
    [ee]
  ), gt = d.useCallback((l) => {
    if (!Number.isFinite(l)) return 1;
    const M = Math.max(va, Math.min(xa, l)), C = Math.round(M / Ra) * Ra, j = Math.max(va, Math.min(xa, C));
    return Number(j.toFixed(2));
  }, []), [jt, Xt] = d.useState(!1), [Oe, Le] = d.useState(null), [Je, je] = d.useState(
    null
  ), [we, vt] = d.useState(null), [Re, ze] = d.useState(null), [pt, xt] = d.useState(null), [Gt, yt] = d.useState(
    () => b ?? Date.now()
  ), Ye = d.useRef(null), Nt = d.useRef(null), ft = d.useRef(null), Tt = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ne = d.useRef(null), Qe = d.useRef(null), rt = d.useRef(null);
  rt.current = we;
  const He = d.useRef(null);
  He.current = Re;
  const ot = d.useRef(
    Vr()
  ), We = d.useRef(null), et = d.useRef(null), ra = b ?? Gt;
  d.useEffect(() => {
    if (b !== void 0 || u.length === 0) return;
    yt(Date.now());
    const l = setInterval(() => {
      yt(Date.now());
    }, 1e3);
    return () => clearInterval(l);
  }, [b, u]), d.useEffect(() => () => {
    We.current?.dispose(), We.current = null, Ne.current && clearTimeout(Ne.current), Qe.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Qe.current);
  }, []);
  const se = d.useCallback((l) => {
    xt(l), Ne.current && clearTimeout(Ne.current), Ne.current = setTimeout(() => {
      xt(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!h) {
      et.current = null;
      return;
    }
    h !== et.current && (et.current = h, se(h));
  }, [h, se]);
  const K = s.settings.fps, Ce = dr(s, 15), he = te < 1 ? Math.max(Ce, Math.round(Ce / te)) : Ce, Me = d.useMemo(
    () => i.reduce((l, M) => l + M.clips.length, 0),
    [i]
  ) === 0, bt = d.useMemo(
    () => Kr(i, a),
    [i, a]
  ), Lt = d.useMemo(() => ur(s), [s]), Jt = d.useMemo(
    () => Lt.filter((l) => l.isDownbeat).map((l) => l.frame),
    [Lt]
  ), ka = d.useMemo(
    () => Ni(s),
    [s]
  ), wa = d.useMemo(
    () => mr(he, K, te),
    [he, K, te]
  ), zt = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, he) * 100)
  );
  Tt.current = { zoom: te, displayTotalFrames: he, playheadPct: zt };
  const kt = d.useCallback(
    (l, M) => {
      const C = l.getBoundingClientRect(), j = Ye.current?.getBoundingClientRect() ?? null, L = l.scrollLeft, X = l.clientWidth > 0 ? l.clientWidth : C.width, H = j && j.width > 0 ? Math.max(0, j.left - C.left + L) : Ur, $ = j && j.width > 0 ? j.width : l.scrollWidth > H ? l.scrollWidth - H : X > H ? Math.max(
        1,
        (M > 1 ? X * M : X) - H
      ) : 0, ie = l.scrollWidth > X ? l.scrollWidth - X : M > 1 && X > 0 ? Math.max(0, Math.round(X * M) - X) : 0;
      return {
        scrollRect: C,
        rulerRect: j,
        oldScrollLeft: L,
        viewportWidth: X,
        gutterWidth: H,
        trackWidth: $,
        maxScrollLeft: ie
      };
    },
    []
  ), $t = d.useCallback(
    (l) => {
      const M = Nt.current;
      if (!M) return;
      const C = Tt.current, j = kt(M, C.zoom);
      if (j.trackWidth <= 0) return;
      let L;
      if (typeof l == "number" && Number.isFinite(l))
        L = l;
      else {
        const ie = j.scrollRect.left + j.gutterWidth - j.oldScrollLeft + C.playheadPct / 100 * j.trackWidth, Ie = j.scrollRect.left + j.gutterWidth, _e = j.scrollRect.left + j.viewportWidth;
        ie >= Ie && ie <= _e ? L = ie : L = Ie + Math.max(0, _e - Ie) / 2;
      }
      const X = L - j.scrollRect.left - j.gutterWidth, $ = (j.oldScrollLeft + X) / j.trackWidth * Math.max(1, C.displayTotalFrames);
      ft.current = {
        anchorFrame: $,
        anchorViewportOffset: X,
        gutterWidth: j.gutterWidth
      };
    },
    [kt]
  ), Se = d.useCallback(
    (l, M) => {
      ft.current || $t(M), ve((C) => {
        const j = typeof l == "function" ? l(C) : l;
        return gt(j);
      });
    },
    [$t, gt]
  );
  d.useLayoutEffect(() => {
    const l = ft.current;
    if (!l) return;
    ft.current = null;
    const M = Nt.current;
    if (!M) return;
    const C = kt(M, te);
    if (C.trackWidth <= 0) return;
    const L = l.anchorFrame / Math.max(1, he) * C.trackWidth - l.anchorViewportOffset, X = Math.max(
      0,
      Math.min(C.maxScrollLeft, Math.round(L))
    );
    M.scrollLeft = X;
  }, [te, he, kt]), d.useEffect(() => {
    const l = Nt.current;
    if (!l) return;
    const M = (C) => {
      if (!(C.ctrlKey || C.metaKey)) return;
      C.preventDefault();
      const j = C.deltaY < 0, L = j ? 1.2 : 1 / 1.2;
      Se((X) => {
        let H = gt(X * L);
        return j && H <= X && X < xa ? H = gt(X + Ra) : !j && H >= X && X > va && (H = gt(X - Ra)), H;
      }, C.clientX);
    };
    return l.addEventListener("wheel", M, { passive: !1 }), () => {
      l.removeEventListener("wheel", M);
    };
  }, [gt, Se]);
  const at = d.useCallback(
    (l) => {
      const M = l && l > 0 ? l : Ye.current?.getBoundingClientRect().width || 960, C = Math.max(1, he / Math.max(1, K));
      return Math.max(10, M / C);
    },
    [he, K]
  ), Ve = d.useCallback(
    (l) => {
      const M = [];
      for (const C of i)
        for (const j of C.clips) {
          if (l && j.id === l) continue;
          const L = j.timelineStart.value, X = L + qt(j, K);
          M.push(L, X);
        }
      return M;
    },
    [i, K]
  ), Te = d.useCallback(
    (l, M) => ki({
      rawFrame: l,
      snappingEnabled: Ue,
      snapTolerancePx: Zr,
      zoomPxPerSec: at(M?.laneWidthPx),
      fps: K,
      playheadFrame: M?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: Ve(M?.excludeClipId),
      downbeatFrames: Jt
    }),
    [
      Ue,
      at,
      K,
      o.value,
      Ve,
      Jt
    ]
  ), Fe = d.useCallback(
    (l) => l ? i.find((M) => M.clips.some((C) => C.id === l)) ?? null : null,
    [i]
  ), be = d.useCallback(
    (l) => {
      if (!l || !l.locked) return !1;
      const C = bt.get(l.id)?.shortLabel ?? l.name;
      return se(
        a === "zh-CN" ? `「${C}」轨道已锁定，请先解锁后再编辑` : `Track "${C}" is locked. Unlock it before editing.`
      ), !0;
    },
    [bt, se, a]
  ), At = d.useCallback(() => {
    if (!c) return;
    const l = Fe(c);
    be(l) || k(c);
  }, [c, Fe, be, k]), Ae = d.useCallback(() => {
    if (!c || !z) return;
    const l = Fe(c);
    be(l) || (z(c), se(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    z,
    Fe,
    be,
    se,
    a
  ]), Yt = d.useCallback(() => {
    const l = Fe(c), M = l && l.kind === "video" ? l : i.find((C) => C.kind === "video") ?? i[0];
    M && (be(M) || S(M.id));
  }, [c, Fe, i, be, S]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const l = (M) => {
      if (qr(M.target)) return;
      const C = M.key.toLowerCase();
      if ((M.metaKey || M.ctrlKey) && C === "b") {
        M.preventDefault(), At();
        return;
      }
      if (!(M.metaKey || M.ctrlKey || M.altKey)) {
        if (M.shiftKey && C === "z") {
          M.preventDefault(), ve(1);
          return;
        }
        if (C === "a" || C === "v") {
          M.preventDefault(), pe("select"), Le(null);
          return;
        }
        if (C === "b") {
          M.preventDefault(), pe("blade");
          return;
        }
        if (C === "n") {
          M.preventDefault(), Z((j) => !j);
          return;
        }
        (M.key === "Delete" || M.key === "Backspace") && c && z && (M.preventDefault(), Ae());
      }
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [
    At,
    Ae,
    c,
    z
  ]);
  const Qt = d.useCallback(
    (l, M) => {
      const C = Math.max(1, M.width), j = Math.min(1, Math.max(0, (l - M.left) / C)), L = Math.min(Ce, Math.round(j * he)), X = Te(L, {
        excludePlayhead: !0,
        laneWidthPx: C
      });
      je(X.guideFrame), x(St(X.frame, K));
    },
    [Ce, he, Te, x, K]
  ), wt = (l) => {
    if (l.button !== 0) return;
    const M = Ye.current;
    if (!M) return;
    l.preventDefault(), We.current?.dispose(), We.current = null;
    let C = null;
    const j = () => {
      Qe.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Qe.current), Qe.current = null), C = null;
    }, L = () => {
      Qe.current = null, !(C === null || !Ye.current) && (Qt(C, Ye.current.getBoundingClientRect()), C = null);
    }, X = Ns({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: W,
      onEndTransaction: () => {
        We.current = null, ae?.();
      },
      onMove: (H) => {
        C = H.clientX, typeof requestAnimationFrame == "function" ? Qe.current === null && (Qe.current = requestAnimationFrame(L)) : L();
      },
      onCommit: () => {
        const H = C;
        j(), H !== null && Ye.current && Qt(H, Ye.current.getBoundingClientRect()), je(null);
      },
      onAbort: () => {
        j(), je(null);
      },
      onCommitError: (H) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", H);
      }
    });
    We.current = X;
    try {
      const H = M.getBoundingClientRect();
      Qt(l.clientX, H);
    } catch (H) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", H), X.dispose();
    }
  }, Ht = (l, M, C, j) => {
    if (l.button !== 0 || le === "blade" && M === "move" || (l.stopPropagation(), be(C))) return;
    We.current?.dispose(), We.current = null;
    const X = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), H = Math.max(1, X?.width ?? 960), $ = j.timelineStart.value, ie = Math.max(1, qt(j, K)), Ie = $ + ie, _e = Math.max(0, j.sourceRange.startTime.value), Et = Gr(j, K);
    let ct = 0, Ze;
    if (C.kind === "video" || C.kind === "subtitle")
      for (const T of C.clips) {
        if (T.id === j.id) continue;
        const R = T.timelineStart.value, ge = R + qt(T, K);
        ge <= $ && ge > ct && (ct = ge), R >= Ie && (Ze === void 0 || R < Ze) && (Ze = R);
      }
    y(j.id);
    const Pe = {
      kind: M,
      clipId: j.id,
      sourceTrackId: C.id,
      sourceTrackKind: C.kind,
      startClientX: l.clientX,
      origStartFrame: $,
      origDurationFrames: ie,
      origSourceInFrame: _e,
      mediaDurationFrames: Et,
      minNeighborStartFrame: ct,
      maxNeighborEndFrame: Ze,
      laneWidthPx: H,
      currentStartFrame: $,
      currentDurationFrames: ie,
      targetTrackId: C.id,
      targetTrackKind: C.kind,
      deltaFrames: 0
    };
    vt(Pe), rt.current = Pe;
    const De = (T) => {
      const R = rt.current;
      if (!R) return;
      const ge = T.clientX - R.startClientX, qe = Math.round(ge / R.laneWidthPx * he);
      if (R.kind === "move") {
        const _t = Math.max(0, R.origStartFrame + qe), Dt = Te(_t, {
          excludeClipId: R.clipId,
          laneWidthPx: R.laneWidthPx
        });
        je(Dt.guideFrame);
        let Ke = R.targetTrackId, dt = R.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Oa = document.elementsFromPoint(
            T.clientX,
            T.clientY
          );
          for (const Wt of Oa) {
            const Pt = Wt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Pt) {
              const ut = i.find((Rt) => Rt.id === Pt);
              ut && (Ke = ut.id, dt = ut.kind);
              break;
            }
          }
        }
        const Ct = {
          ...R,
          currentStartFrame: Dt.frame,
          targetTrackId: Ke,
          targetTrackKind: dt,
          deltaFrames: Dt.frame - R.origStartFrame
        };
        rt.current = Ct, vt(Ct);
      } else if (R.kind === "trim-in") {
        const _t = R.origStartFrame + qe, Dt = Te(_t, {
          excludeClipId: R.clipId,
          laneWidthPx: R.laneWidthPx
        }), Ke = ts({
          edge: "in",
          currentStartFrame: R.origStartFrame,
          currentEndFrame: R.origStartFrame + R.origDurationFrames,
          currentSourceInFrame: R.origSourceInFrame,
          currentSourceOutFrame: R.origSourceInFrame + R.origDurationFrames,
          mediaDurationFrames: R.mediaDurationFrames,
          requestedFrame: Dt.frame,
          fps: K,
          minStartFrame: R.minNeighborStartFrame
        });
        je(Dt.snapped ? Ke.clampedFrame : null);
        const dt = {
          ...R,
          currentStartFrame: Ke.nextStartFrame,
          currentDurationFrames: Ke.nextEndFrame - Ke.nextStartFrame,
          deltaFrames: Ke.nextStartFrame - R.origStartFrame
        };
        rt.current = dt, vt(dt);
      } else {
        const _t = R.origStartFrame + R.origDurationFrames, Dt = _t + qe, Ke = Te(Dt, {
          excludeClipId: R.clipId,
          laneWidthPx: R.laneWidthPx
        }), dt = ts({
          edge: "out",
          currentStartFrame: R.origStartFrame,
          currentEndFrame: _t,
          currentSourceInFrame: R.origSourceInFrame,
          currentSourceOutFrame: R.origSourceInFrame + R.origDurationFrames,
          mediaDurationFrames: R.mediaDurationFrames,
          requestedFrame: Ke.frame,
          fps: K,
          maxEndFrame: R.maxNeighborEndFrame
        });
        je(Ke.snapped ? dt.clampedFrame : null);
        const Ct = {
          ...R,
          currentDurationFrames: dt.nextEndFrame - dt.nextStartFrame,
          deltaFrames: dt.nextEndFrame - _t
        };
        rt.current = Ct, vt(Ct);
      }
    }, lt = Ns({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: W,
      onEndTransaction: () => {
        We.current = null, ae?.();
      },
      onMove: De,
      onAbort: () => {
        rt.current = null, vt(null), je(null);
      },
      onCommit: () => {
        const T = rt.current;
        if (rt.current = null, vt(null), je(null), !!T)
          if (T.kind === "move") {
            const R = i.find(
              (ge) => ge.id === T.targetTrackId
            );
            R && R.kind !== T.sourceTrackKind ? se(
              a === "zh-CN" ? `「${ks(T.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${T.sourceTrackKind} clip onto ${R.kind} track`
            ) : R && R.locked ? be(R) : F && (T.currentStartFrame !== T.origStartFrame || T.targetTrackId !== T.sourceTrackId) && F(
              T.clipId,
              T.targetTrackId,
              St(T.currentStartFrame, K)
            );
          } else T.kind === "trim-in" && P ? T.deltaFrames !== 0 && P(
            T.clipId,
            "in",
            St(T.deltaFrames, K)
          ) : T.kind === "trim-out" && P && T.deltaFrames !== 0 && P(
            T.clipId,
            "out",
            St(T.deltaFrames, K)
          );
      },
      onCommitError: (T) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", T), se(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    We.current = lt;
  }, oa = (l, M) => {
    const C = M.timelineStart.value, j = Math.max(1, qt(M, K)), L = C + j, H = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let $;
    if (H && H.width > 0) {
      const _e = Math.min(
        1,
        Math.max(0, (l.clientX - H.left) / H.width)
      );
      $ = Math.round(_e * he);
    } else
      $ = Math.round(C + j / 2);
    const ie = Te($, {
      excludeClipId: M.id,
      laneWidthPx: H?.width
    }), Ie = es(K);
    return j >= Ie * 2 ? Math.min(L - Ie, Math.max(C + Ie, ie.frame)) : Math.min(L - 1, Math.max(C + 1, ie.frame));
  }, ea = (l, M, C) => {
    if (le === "blade") {
      if (l.stopPropagation(), be(M)) return;
      const j = C.timelineStart.value, L = Math.max(1, qt(C, K)), X = j + L, H = es(K), $ = Oe && Oe.clipId === C.id ? Oe.frame : oa(l, C);
      if (L < H * 2 || $ - j < H || X - $ < H) {
        se(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${H} 帧` : `Cannot split: both resulting segments must be at least ${H} frames`
        ), Le(null);
        return;
      }
      _ ? _(C.id, $) : (x(St($, K)), k(C.id)), Le(null);
      return;
    }
    y(C.id);
  }, ca = (l, M, C) => {
    if (!J) return;
    const j = l.kind === "audio" ? "audio" : "video", L = M ? i.find((H) => H.id === M) : (() => {
      const H = i.filter((ie) => ie.kind === j);
      return H.find((ie) => !ie.locked) ?? H[0];
    })();
    if (!L) return;
    if (L.kind !== j) {
      se(
        a === "zh-CN" ? `「${l.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${ks(L.kind)}」轨道` : `Incompatible track kind for ${l.label}`
      );
      return;
    }
    if (be(L)) return;
    J(L.id, {
      mediaAssetId: l.mediaAssetId,
      label: l.label,
      kind: l.kind,
      atFrame: C ?? o.value,
      durationFrames: Math.min(l.durationFrames, Math.round(K * 4)),
      mode: "insert"
    });
    const X = bt.get(L.id);
    se(
      a === "zh-CN" ? `已将素材插入到 ${X?.shortLabel ?? L.name}` : `Inserted media onto ${X?.shortLabel ?? L.name}`
    );
  }, N = (l, M) => {
    l.preventDefault();
    const C = l.dataTransfer?.getData("application/x-ovs-media");
    if (C)
      try {
        const j = JSON.parse(C), L = l.currentTarget.getBoundingClientRect(), X = L.width > 0 ? Math.min(1, Math.max(0, (l.clientX - L.left) / L.width)) : 0, H = Math.round(X * he);
        ca(j, M.id, H);
      } catch {
      }
  }, A = d.useCallback(() => {
    const l = He.current;
    if (!l || !V) {
      He.current = null, ze(null);
      return;
    }
    const M = l.text.trim();
    if (!M) {
      He.current = null, ze(null);
      return;
    }
    const C = Math.max(0, Math.round(l.startFrame)), j = Math.max(C + 1, Math.round(l.endFrame));
    He.current = null, ze(null), V(l.trackId, l.clipId, {
      id: l.cueId,
      range: Qn(
        St(C, K),
        St(j - C, K)
      ),
      text: M
    });
  }, [V, K]), oe = d.useCallback(() => {
    He.current = null, ze(null);
  }, []), de = (l) => {
    if (be(l) || !V) return;
    const M = l.clips[0];
    if (!M) return;
    const C = Math.max(0, o.value), j = Math.max(12, Math.round(K * 2)), L = `cue_custom_${Date.now().toString(36).slice(-5)}`, X = {
      id: L,
      range: Qn(
        St(C, K),
        St(j, K)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    V(l.id, M.id, X), ot.current.open();
    const H = {
      trackId: l.id,
      clipId: M.id,
      cueId: L,
      text: X.text,
      startFrame: C,
      endFrame: C + j
    };
    He.current = H, ze(H);
  }, ke = u.filter(
    (l) => Ls(l, ra)
  ), $e = g.slice(-3).reverse(), nt = $e.length > 0 ? $e.map((l) => ({
    id: l.id,
    name: ia[l.role].displayNameZh,
    color: ia[l.role].colorHex,
    text: l.summaryZh
  })) : ke.map((l) => ({
    id: l.botId,
    name: l.displayNameZh,
    color: l.colorHex,
    text: l.actionBubbleZh
  })), Ee = (l) => ke.find((M) => M.targetAnchor === l) ?? null, st = (l) => {
    const M = hr(l.id, 36), C = M.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${C} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: M.map((j, L) => {
          const X = Math.max(2, j * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: L * 4 + 0.5,
              y: (14 - X) / 2,
              width: 2.5,
              height: X,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            L
          );
        })
      }
    );
  };
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${le === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": le,
      "data-snapping-enabled": Ue ? "true" : "false",
      "data-track-density": Ft,
      style: {
        "--aio-track-row-height": `${Vs[Ft]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: nt.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : nt.map((l) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: l.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ t.jsx("strong", { children: l.name }),
                /* @__PURE__ */ t.jsx("span", { children: l.text })
              ] }, l.id)) }),
              pt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: pt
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
                  className: `aio-tool-btn ${le === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": le === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    pe("select"), Le(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${le === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": le === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => pe("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${Ue ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": Ue,
                title: "磁吸对齐开关 (N)",
                onClick: () => Z((l) => !l),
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
                disabled: Me || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: At,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Me || !c || !z,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Ae,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Me,
                onClick: Yt,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Me,
                onClick: D,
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
                disabled: !m || !U,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => U?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !p || !B,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => B?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${jt ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": jt,
                onClick: () => Xt((l) => !l),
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
                max: Ce,
                step: 1,
                value: o.value,
                onChange: (l) => x(St(Number(l.target.value), K))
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
                ].map((l) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Ft === l.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${l.id}`,
                    "aria-pressed": Ft === l.id,
                    title: `${a === "zh-CN" ? l.zh : l.en} (${l.px}px)`,
                    onClick: () => Kt(l.id),
                    children: a === "zh-CN" ? l.zh : l.en
                  },
                  l.id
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
                  disabled: te <= va,
                  onClick: () => Se((l) => hs(l, "out")),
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
                  min: va,
                  max: xa,
                  step: Ra,
                  value: te,
                  onChange: (l) => Se(Number(l.target.value))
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
                  disabled: te >= xa,
                  onClick: () => Se((l) => hs(l, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(te * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => ve(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${G ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": G,
                title: G ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => me?.(),
                children: G ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        jt && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: ka.map((l) => {
            const M = Xa(l.label), C = (l.durationFrames / Math.max(1, K)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (j) => {
                  j.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(l)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: M }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    C,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${l.mediaAssetId}`,
                      onClick: () => ca(l),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              l.mediaAssetId
            );
          }) })
        ] }),
        Me && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: Nt, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: te > 1 ? `${Math.round(te * 100)}%` : "100%" },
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
                      disabled: !E,
                      onClick: () => E?.(),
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
                      disabled: !q,
                      onClick: () => q?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Ye,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Ce,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: wt,
                    children: [
                      wa.map((l) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${l.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${l.pct}%` },
                          children: l.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: l.label })
                        },
                        l.frame
                      )),
                      Je !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Je / Math.max(1, he) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${zt}%` },
                          title: Ba(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((l) => {
                const M = bt.get(l.id), C = M?.anchor ?? `track:${l.id}`, j = M?.shortLabel ?? l.name, L = Ee(C), X = we !== null && we.kind === "move" && we.targetTrackId === l.id && we.sourceTrackId !== l.id, H = f?.[l.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${l.locked ? "aio-track-locked" : ""} ${X ? "aio-track-drop-target" : ""} ${H !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${l.id}`,
                    "data-track-id": l.id,
                    "data-track-kind": l.kind,
                    "data-track-locked": l.locked ? "true" : "false",
                    "data-ovs-target": C,
                    "data-ovs-choreo-entering": H !== void 0 ? "true" : void 0,
                    style: L || H !== void 0 ? {
                      ...L ? {
                        boxShadow: `inset 0 0 0 1.5px ${L.colorHex}`,
                        background: `${L.colorHex}12`
                      } : {},
                      ...H !== void 0 ? { "--stagger-index": H } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: j }),
                          L && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${C}`,
                              style: { background: L.colorHex },
                              children: L.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          l.kind === "subtitle" && V && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => de(l),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${l.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${l.id}`,
                              "aria-pressed": l.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => Q?.(l.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${l.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${l.id}`,
                              "aria-pressed": l.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => O(l.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${l.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${l.id}`,
                              "aria-pressed": l.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => re(l.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${l.id}`,
                          onDragOver: ($) => $.preventDefault(),
                          onDrop: ($) => N($, l),
                          onMouseLeave: () => {
                            Oe?.trackId === l.id && Le(null);
                          },
                          children: [
                            l.locked && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${l.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            Lt.filter(($) => $.isDownbeat).map(($) => {
                              const ie = Math.min(
                                100,
                                $.frame / Math.max(1, he) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ie}%` },
                                  "aria-hidden": "true"
                                },
                                `${l.id}-${$.id}`
                              );
                            }),
                            Je !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Je / Math.max(1, he) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Oe && Oe.trackId === l.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Oe.frame / Math.max(1, he) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${zt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            l.kind === "subtitle" ? l.clips.flatMap(
                              ($) => $.subtitleCues.map((ie) => {
                                const Ie = ie.range.startTime.value, _e = Math.max(1, ie.range.duration.value), Et = Ie / Math.max(1, he) * 100, ct = Math.max(
                                  8,
                                  _e / Math.max(1, he) * 100
                                ), Ze = Re !== null && Re.cueId === ie.id, Pe = f?.[ie.id], De = `clip:${ie.id}`, lt = Ee(De);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Ze ? "aio-subtitle-editing" : ""} ${Pe !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${ie.id}`,
                                    "data-ovs-target": De,
                                    "data-ovs-choreo-entering": Pe !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Et}%`,
                                      width: `${ct}%`,
                                      opacity: l.muted ? 0.45 : 1,
                                      ...lt ? {
                                        borderColor: lt.colorHex,
                                        boxShadow: `0 0 0 1.5px ${lt.colorHex}`
                                      } : {},
                                      ...Pe !== void 0 ? { "--stagger-index": Pe } : {}
                                    },
                                    onClick: () => y($.id),
                                    onDoubleClick: (T) => {
                                      if (T.stopPropagation(), be(l)) return;
                                      ot.current.open();
                                      const R = {
                                        trackId: l.id,
                                        clipId: $.id,
                                        cueId: ie.id,
                                        text: ie.text,
                                        startFrame: Ie,
                                        endFrame: Ie + _e
                                      };
                                      He.current = R, ze(R);
                                    },
                                    children: Ze ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (T) => T.stopPropagation(),
                                        onPointerDown: (T) => T.stopPropagation(),
                                        onBlur: (T) => {
                                          const R = T.relatedTarget, ge = !!(R && T.currentTarget.contains(R));
                                          ot.current.handleBlur(
                                            ge,
                                            A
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
                                              value: Re.text,
                                              onChange: (T) => {
                                                const R = T.target.value;
                                                ze((ge) => {
                                                  const qe = ge ? { ...ge, text: R } : null;
                                                  return He.current = qe, qe;
                                                });
                                              },
                                              onKeyDown: (T) => {
                                                (T.key === "Enter" || T.key === "Escape") && (T.preventDefault(), ot.current.handleKeyDown(
                                                  T.key,
                                                  A,
                                                  oe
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
                                              value: Re.startFrame,
                                              onChange: (T) => {
                                                const R = Number(T.target.value);
                                                ze((ge) => {
                                                  const qe = ge ? { ...ge, startFrame: R } : null;
                                                  return He.current = qe, qe;
                                                });
                                              },
                                              onKeyDown: (T) => {
                                                (T.key === "Enter" || T.key === "Escape") && (T.preventDefault(), ot.current.handleKeyDown(
                                                  T.key,
                                                  A,
                                                  oe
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
                                              value: Re.endFrame,
                                              onChange: (T) => {
                                                const R = Number(T.target.value);
                                                ze((ge) => {
                                                  const qe = ge ? { ...ge, endFrame: R } : null;
                                                  return He.current = qe, qe;
                                                });
                                              },
                                              onKeyDown: (T) => {
                                                (T.key === "Enter" || T.key === "Escape") && (T.preventDefault(), ot.current.handleKeyDown(
                                                  T.key,
                                                  A,
                                                  oe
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
                                                  A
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
                                        children: ie.text
                                      }
                                    )
                                  },
                                  ie.id
                                );
                              })
                            ) : l.clips.map(($) => {
                              const ie = we?.clipId === $.id, Ie = ie ? we.currentStartFrame : $.timelineStart.value, _e = ie ? we.currentDurationFrames : Math.max(1, qt($, K)), Et = Ie / Math.max(1, he) * 100, ct = Math.max(
                                4,
                                _e / Math.max(1, he) * 100
                              ), Ze = $.id === c, Pe = `clip:${$.id}`, De = Ee(Pe), lt = f?.[$.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Ze,
                                  "data-testid": `timeline-clip-${$.id}`,
                                  "data-clip-start-frame": Ie,
                                  "data-clip-duration-frames": _e,
                                  "data-ovs-target": Pe,
                                  "data-ovs-choreo-entering": lt !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Xr(l.kind)} ${Ze ? "clip-selected" : ""} ${ie ? "clip-dragging" : ""} ${lt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${Et}%`,
                                    width: `${ct}%`,
                                    opacity: l.muted ? 0.45 : 1,
                                    ...De ? {
                                      borderColor: De.colorHex,
                                      boxShadow: `0 0 0 1.5px ${De.colorHex}`
                                    } : {},
                                    ...lt !== void 0 ? { "--stagger-index": lt } : {}
                                  },
                                  onPointerDown: (T) => Ht(T, "move", l, $),
                                  onMouseMove: (T) => {
                                    if (le !== "blade" || l.locked) return;
                                    const R = oa(T, $);
                                    Le({
                                      trackId: l.id,
                                      clipId: $.id,
                                      frame: R
                                    });
                                  },
                                  onClick: (T) => ea(T, l, $),
                                  onKeyDown: (T) => {
                                    (T.key === "Enter" || T.key === " ") && (T.preventDefault(), y($.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${$.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (T) => Ht(T, "trim-in", l, $)
                                      }
                                    ),
                                    $.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${$.id}`,
                                        title: `入场转场 · ${$.transitionIn.presetId} (${$.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          $.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: $.name }),
                                      $.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${$.id}`,
                                          title: `公式与架构动效 · ${$.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      $.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${$.id}`,
                                          title: `3D 动效 · ${$.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!$.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${$.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      De && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${$.id}`,
                                          style: { background: De.colorHex },
                                          children: De.displayNameZh
                                        }
                                      )
                                    ] }),
                                    l.kind === "audio" && st($),
                                    $.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${$.id}`,
                                        title: `出场转场 · ${$.transitionOut.presetId} (${$.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          $.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    ie && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Jr(we.deltaFrames, K)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${$.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (T) => Ht(T, "trim-out", l, $)
                                      }
                                    )
                                  ]
                                },
                                $.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  l.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const Yr = [0.5, 1, 1.5];
function Qr({
  locale: e,
  request: n,
  ceilingUsd: a,
  onChangeCeilingUsd: s
}) {
  const i = e === "zh-CN", o = n.recommendedCeilingUsd || 0.5, c = Number.isFinite(a) && a > 0 ? a : o, [u, g] = d.useState(() => c.toFixed(2)), [f, m] = d.useState(!1);
  return d.useEffect(() => {
    f || g(c.toFixed(2));
  }, [c, f]), /* @__PURE__ */ t.jsxs(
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
                value: u,
                onFocus: () => m(!0),
                onChange: (p) => {
                  const h = p.target.value;
                  g(h);
                  const b = Number.parseFloat(h);
                  Number.isFinite(b) && b > 0 && s(b);
                },
                onBlur: () => {
                  m(!1);
                  const p = Number.parseFloat(u);
                  if (Number.isFinite(p) && p > 0) {
                    const h = Math.min(1e3, Math.max(0.01, p));
                    s(h), g(h.toFixed(2));
                  } else
                    g(c.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Yr.map((p) => {
            const h = Math.abs(c - p) < 1e-3, b = Math.abs(p - o) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${h ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${p.toFixed(2)}`,
                onClick: () => {
                  m(!1), g(p.toFixed(2)), s(p);
                },
                children: [
                  "$",
                  p.toFixed(2),
                  b ? i ? "（推荐）" : " (Rec)" : ""
                ]
              },
              p
            );
          }) })
        ] })
      ]
    }
  );
}
const eo = {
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
function to(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function ao({
  locale: e,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: u,
  errorMessage: g,
  actionPending: f = !1,
  onSelectOption: m,
  onFreeformReply: p,
  onToggleSplitComparePatch: h,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: y
}) {
  const [x, k] = d.useState(""), [_, F] = d.useState({}), [P, z] = d.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), S = d.useRef(!0), D = d.useRef(!1), [Q, O] = d.useState(!1);
  d.useEffect(() => (S.current = !0, () => {
    S.current = !1;
  }), []);
  const re = eo[n.triggerKind], E = i ?? wi, q = [...n.options].sort((w, ee) => w.recommended && !ee.recommended ? -1 : !w.recommended && ee.recommended ? 1 : 0), J = a ? Math.round(
    a.steps.reduce((w, ee) => {
      const G = _[ee.stepId], me = G?.enabledByUser ?? ee.enabledByUser, le = !!G?.downgradeToLocal;
      return !me || le || ee.routeTier !== "external_paid_hero" ? w : w + ee.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, V = (w) => {
    w.preventDefault();
    const ee = x.trim();
    ee && (p(n, ee), k(""));
  }, U = s?.candidates[0] ?? null, B = Xa(n.pausedNodeId), W = new Set(c), ae = (o ?? []).filter(
    (w) => !W.has(w.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${re.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": re.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? re.badgeZh : re.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${B}` : `Paused: ${B}` })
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
                    (J ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((w) => {
                const ee = _[w.stepId], G = ee?.enabledByUser ?? w.enabledByUser, me = !!ee?.downgradeToLocal, le = to(w, me);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${G ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": me ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: G,
                            onChange: (pe) => F((Ue) => ({
                              ...Ue,
                              [w.stepId]: {
                                ...Ue[w.stepId],
                                enabledByUser: pe.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${le.cls}`, children: le.label }),
                        w.routeTier === "external_paid_hero" && !me && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => F((pe) => ({
                              ...pe,
                              [w.stepId]: {
                                ...pe[w.stepId],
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
          Qr,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: P,
            onChangeCeilingUsd: z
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
                /* @__PURE__ */ t.jsx("ul", { children: s.failingQcItemsZh.map((w) => /* @__PURE__ */ t.jsx("li", { children: w }, w)) })
              ] }),
              U && s.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    U.score.weightedTotal,
                    " 分"
                  ] }),
                  h && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${u === U.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => h(
                        U.candidateId,
                        U.patchPayload
                      ),
                      children: u === U.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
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
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((w, ee) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      ee + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((G) => Xa(G)).join(" + "),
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
              b && /* @__PURE__ */ t.jsx(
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
                        checked: E.mode === "authorized_bot_auto",
                        onChange: (w) => b(w.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      E.mode === "authorized_bot_auto" ? `开启 · >=${E.minOutcomeScore}分且领先+${E.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              ae.length > 0 && y && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: ae.slice(-2).map((w, ee) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  ee + 1,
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
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: q.map((w) => {
          const ee = n.providerBudgetRequest, me = !!ee && w.actionType === "approve_plan" ? ee?.pricingUnknown ? `允许并预留 $${P.toFixed(2)} 上限${w.recommended ? "（推荐）" : ""}` : Math.abs(P - (ee?.recommendedCeilingUsd ?? 0)) < 1e-3 ? w.labelZh : `确认生成（上限 $${P.toFixed(2)}）${w.recommended ? "（推荐）" : ""}` : w.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${w.optionId}`,
              "data-action-type": w.actionType,
              disabled: !!(f || Q),
              "aria-busy": !!(f || Q),
              onClick: () => {
                if (f || D.current) return;
                const le = n.providerBudgetRequest && w.actionType === "approve_plan" ? {
                  ...w,
                  payload: {
                    ...w.payload,
                    maxBudgetCeilingUsd: P
                  }
                } : w;
                D.current = !0;
                const pe = m(
                  n,
                  le,
                  _
                );
                pe && typeof pe.then == "function" ? (O(!0), pe.finally(() => {
                  D.current = !1, S.current && O(!1);
                }).catch(() => {
                })) : D.current = !1;
              },
              children: me
            },
            w.optionId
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
              value: x,
              onChange: (w) => k(w.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function no(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function Na(e, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), s = new Int32Array(e.length), i = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? a[++m] = 1 : e[m] === "(" ? i.push(m) : e[m] === ")" && i.length && (s[i.pop()] = m);
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), u = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    o[m] = e[m] === "`" ? m : o[m + 1], c[m] = !a[m] && e[m] === "*" ? m : c[m + 1], u[m] = !a[m] && e[m] === "]" ? m : u[m + 1];
  const g = [];
  let f = 0;
  for (let m = 0; m < e.length; m++) {
    let p, h;
    if (a[m + 1])
      h = m + 1, p = e[h];
    else if (e[m] === "`" && o[m + 1] > m + 1)
      h = o[m + 1], p = /* @__PURE__ */ t.jsx("code", { children: e.slice(m + 1, h) }, m);
    else if (e[m] === "[") {
      const b = u[m + 1];
      if (b <= m + 1 || e[b + 1] !== "(" || (h = s[b + 1], h <= b + 2)) continue;
      const y = no(e.slice(b + 2, h)), x = Na(e.slice(m + 1, b), n + 1);
      p = y ? /* @__PURE__ */ t.jsx("a", { href: y, target: "_blank", rel: "noopener noreferrer", children: x }, m) : /* @__PURE__ */ t.jsx(d.Fragment, { children: x }, m);
    } else if (e[m] === "*") {
      const b = e[m + 1] === "*", y = m + (b ? 2 : 1), x = c[y] ?? 0;
      if (x <= y || b && e[x + 1] !== "*") continue;
      const k = Na(e.slice(y, x), n + 1);
      h = x + (b ? 1 : 0), p = b ? /* @__PURE__ */ t.jsx("strong", { children: k }, m) : /* @__PURE__ */ t.jsx("em", { children: k }, m);
    } else continue;
    g.push(e.slice(f, m), p), f = h + 1, m = h;
  }
  return g.push(e.slice(f)), g;
}
const Ks = /^\s*```/, Xs = /^\s*(#{1,6})\s+(.+)$/, wn = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Fa = /^\s*>\s?/, ws = (e) => Ks.test(e) || Xs.test(e) || wn.test(e) || Fa.test(e);
function Cn(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function so(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = Cn(e), s = Cn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const Cs = (e) => Na(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function Ms(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    Na(n)
  ] }, a));
}
function io({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const c = o.match(Xs), u = o.match(wn), g = so(o, n[s]);
    if (Ks.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (c) {
      const f = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(f, { children: Na(c[2]) }, i));
    } else if (u) {
      const f = u[2] !== void 0, m = [u[3]];
      for (; ; ) {
        const h = n[s]?.match(wn);
        if (!h || f !== (h[2] !== void 0)) break;
        m.push(h[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(p, { start: f ? Number(u[2]) : void 0, children: m.map((h, b) => /* @__PURE__ */ t.jsx("li", { children: Na(h) }, b)) }, i));
    } else if (Fa.test(o)) {
      const f = [o.replace(Fa, "")];
      for (; s < n.length && Fa.test(n[s]); ) f.push(n[s++].replace(Fa, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: Ms(f) }, i));
    } else if (g) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !ws(n[s]); )
        f.push(Cn(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((m, p) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: g.align[p] }, children: Cs(m) }, p)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: f.map((m, p) => /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((h, b) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: g.align[b] }, children: Cs(m[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !ws(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: Ms(f) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function ro({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = e, [c, u] = d.useState(!1), [g, f] = d.useState(!1), [m, p] = d.useState(
    e.contactSheetPreviewDataUrl
  ), [h, b] = d.useState(!1), [y, x] = d.useState(null), k = m ?? e.contactSheetPreviewDataUrl, _ = async () => {
    const S = !c;
    if (u(S), x(null), S && !k && a && (e.videoPath || e.contactSheetPngPath)) {
      b(!0);
      try {
        const D = await a({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        D && D.startsWith("data:image/png;base64,") && p(D);
      } catch (D) {
        x(
          D instanceof Error ? D.message : "接触表预览加载失败。"
        );
      } finally {
        b(!1);
      }
    }
  }, F = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", P = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", z = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${F}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: P })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Ci.map((S) => {
          const D = Mi[S], Q = o.dimensions[S];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${Q.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: D.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  Q.earnedPoints,
                  "/",
                  Q.maxPoints
                ] })
              ]
            },
            S
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((S, D) => /* @__PURE__ */ t.jsx("li", { children: S }, D)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": c,
              onClick: () => void _(),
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
              onClick: () => f((S) => !S),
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
              h && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              y && /* @__PURE__ */ t.jsx("div", { className: "ovs-taste-error", role: "alert", children: y }),
              k ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: k,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !h && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: z ? `已生成本地 1920x1080 接触表（${z}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ t.jsx(
          Li,
          {
            open: g,
            report: o,
            defaultScopeTag: e.scopeTag ?? n,
            onClose: () => f(!1),
            onSubmitTasteCorrection: s
          }
        )
      ]
    }
  );
}
function oo({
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
            const u = typeof o == "string" ? o : o.timecode ? `${o.timecode} · ${o.label}` : o.label;
            return /* @__PURE__ */ t.jsx("li", { children: u }, c);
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
function co(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function lo(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function uo({ messageId: e, steps: n, live: a }) {
  const s = d.useRef(null);
  return d.useEffect(() => {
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
function mo(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const ho = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Ss = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, po = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function fo(e) {
  return ia[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function bo(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function Jo({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: u,
  permissionMode: g = "ask_before_generating",
  budgetGuard: f = $i,
  costLedger: m = [],
  vaultRecords: p = [],
  onRefreshProviderBalance: h,
  activeExecutionPlan: b = null,
  pendingNeedsMeCards: y = [],
  conflictSessions: x = [],
  autoApprovePolicy: k,
  conflictAuditLog: _ = [],
  rolledBackAuditIds: F = [],
  initialCostLedgerOpen: P = !1,
  roomTitle: z = null,
  roomMode: S = "local_builtin_studio",
  orcaGroupTitle: D,
  orcaConnected: Q = !1,
  discoveredBots: O,
  defaultResponderBotId: re = "director-bot",
  roomMessages: E = [],
  harnessManifest: q,
  continueInOrcaNote: J = null,
  orcaDispatchFeedback: V,
  projectName: U = "未命名工程",
  environments: B = [],
  activeEnvironmentId: W = "local",
  onSelectEnvironment: ae,
  installedEngines: w = [],
  loadingEngines: ee = !1,
  engineModels: G = [],
  loadingModels: me = !1,
  selectedAgentId: le = null,
  selectedModelId: pe = null,
  selectedEffort: Ue = null,
  onSelectEngine: Z,
  onSelectModel: te,
  onSelectEffort: ve,
  memberSessions: It = [],
  activeSessionId: Ot = null,
  loadingSessions: Ft = !1,
  onOpenSessionsPopover: Kt,
  onSelectSession: gt,
  onCreateNewSession: jt,
  onRenameSession: Xt,
  mentionOnlyMode: Oe = !1,
  onToggleMentionOnlyMode: Le,
  onSteerNowMessage: Je,
  onResolveRuntimeApproval: je,
  onRecoverFailedMessage: we,
  onOpenRoleSoulEditor: vt,
  queuedFollowUps: Re = [],
  nativeFollowUp: ze = !1,
  canRetryOrcaReply: pt,
  onRetryOrcaReply: xt,
  canUndoChatActions: Gt,
  onUndoChatActions: yt,
  onAdoptChatActions: Ye,
  onConfirmChatMedia: Nt,
  onConfirmAllChatMedia: ft,
  teamLiveStatus: Tt = [],
  initialTeamMenuOpen: Ne = !1,
  initialMoreMenuOpen: Qe = !1,
  initialMembersPopoverOpen: rt = !1,
  onSetDefaultResponderBotId: He,
  onOpenManageBotsDrawer: ot,
  onOpenImportOrcaGroupWizard: We,
  onOpenCreateTeamTemplateWizard: et,
  onRetryOrcaDispatch: ra,
  onPickAttachments: se,
  onDropAttachments: K,
  onSendRoomMessage: Ce,
  onInterruptTurn: he,
  onQueueFollowUp: tt,
  onRunFourBotDemo: Me,
  onSendInstruction: bt,
  onAcceptPatch: Lt,
  onRetryPatch: Jt,
  onRejectPatch: ka,
  onToggleComparePatch: wa,
  onPromoteTakeProposal: zt,
  onChangePermissionMode: kt,
  onUpdateBudgetCap: $t,
  onSelectNeedsMeOption: Se,
  onFreeformNeedsMeReply: at,
  onToggleSplitCompareCandidate: Ve,
  onToggleAutoApprovePolicy: Te,
  onRollbackConflictAudit: Fe,
  shotRoutingPreview: be = null,
  onOpenModelSettings: At,
  virtualGroupRelayStatus: Ae = null,
  onStopTeamCollaboration: Yt,
  defaultAestheticScopeTag: Qt,
  onLoadContactSheetPreview: wt,
  onSubmitTasteCorrection: Ht,
  onDirectExportFromAesthetic: oa,
  hostAdapter: ea,
  onProviderNeedsMeCard: ca,
  onApproveUniversalProviderBudget: N,
  onRejectUniversalProviderBudget: A,
  onUpsertNeedsMeCard: oe,
  onDismissNeedsMeCard: de,
  disableProviderNeedsMeSubscription: ke = !1,
  pendingNeedsMeDecisionIds: $e,
  onResumeApprovedProviderTurn: nt
}) {
  const [Ee, st] = d.useState(""), [l, M] = d.useState(Ne), [C, j] = d.useState(Qe), [L, X] = d.useState(
    rt
  ), [H, $] = d.useState(P), [ie, Ie] = d.useState(!1), [_e, Et] = d.useState(!1), [ct, Ze] = d.useState(!1), [Pe, De] = d.useState(!1), [lt, T] = d.useState({}), [R, ge] = d.useState([]), [qe, _t] = d.useState(null), [Dt, Ke] = d.useState(!1), [dt, Ct] = d.useState(!1), [Oa, Wt] = d.useState(!1), [Zt, Pt] = d.useState(null), [ut, Rt] = d.useState(), [la, $n] = d.useState(-1), [Ys, Qs] = d.useState([]), Ca = d.useRef(), [ei, ti] = d.useState({}), [En, Ya] = d.useState([]), [ai, La] = d.useState(null), [_n, ni] = d.useState({}), mt = d.useRef(/* @__PURE__ */ new Set()), [si, da] = d.useState(() => /* @__PURE__ */ new Set()), Qa = d.useRef(oe);
  Qa.current = oe;
  const en = ke ? void 0 : ea?.onProviderNeedsMeCard ?? ca;
  d.useEffect(() => {
    if (!en) return;
    const r = en((v) => {
      if (Qa.current) {
        Qa.current(v);
        return;
      }
      Ya((I) => {
        const Y = I.findIndex((ue) => ue.decisionId === v.decisionId);
        return Y >= 0 ? I.map((ue, fe) => fe === Y ? v : ue) : [...I, v];
      });
    });
    return () => {
      r?.();
    };
  }, [en]);
  const ua = d.useMemo(() => {
    const r = /* @__PURE__ */ new Map();
    for (const v of y)
      r.set(v.decisionId, v);
    for (const v of En)
      r.has(v.decisionId) || r.set(v.decisionId, v);
    return Array.from(r.values());
  }, [y, En]), ii = async (r, v, I) => {
    if (mt.current.has(r.decisionId))
      return;
    if (La(null), Se) {
      mt.current.add(r.decisionId), da(new Set(mt.current));
      try {
        await Se(r, v, I);
      } finally {
        mt.current.delete(r.decisionId), da(new Set(mt.current));
      }
      return;
    }
    if (!r.providerBudgetRequest) return;
    const Y = r.providerBudgetRequest;
    if (v.actionType === "cancel") {
      const ue = ea?.rejectUniversalProviderBudget ?? A;
      mt.current.add(r.decisionId), da(new Set(mt.current));
      try {
        ue && await Promise.resolve(ue({ decisionId: r.decisionId })).catch(
          () => {
          }
        );
      } finally {
        mt.current.delete(r.decisionId), da(new Set(mt.current)), Ya(
          (fe) => fe.filter((Xe) => Xe.decisionId !== r.decisionId)
        ), de?.(r.decisionId);
      }
      return;
    }
    if (v.actionType === "approve_plan" || v.actionType === "raise_cap") {
      const ue = ea?.approveUniversalProviderBudget ?? N;
      if (!ue) {
        La(
          e === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const fe = v.payload?.maxBudgetCeilingUsd, Xe = typeof fe == "number" && Number.isFinite(fe) && fe > 0 ? fe : Y.recommendedCeilingUsd;
      mt.current.add(r.decisionId), da(new Set(mt.current));
      try {
        const it = await ue({
          projectId: Y.projectId,
          providerId: Y.providerId,
          modelId: Y.modelId,
          inputSha256: Y.inputSha256,
          maxBudgetCeilingUsd: Xe,
          decisionId: r.decisionId
        });
        if (!it.ok) {
          La(it.messageZh);
          return;
        }
        Ya((Va) => Va.filter((Da) => Da.decisionId !== r.decisionId)), de?.(r.decisionId), nt?.({
          card: r,
          approvalToken: it.approvalToken,
          maxBudgetCeilingUsd: it.maxBudgetCeilingUsd
        }), Ce?.({
          content: `已批准 ${Y.modelId} 单次预算上限 $${it.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${it.approvalToken} 继续执行。`
        });
      } catch (it) {
        La(
          it instanceof Error ? it.message : e === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        mt.current.delete(r.decisionId), da(new Set(mt.current));
      }
    }
  }, Dn = d.useRef(null), Rn = d.useRef(null), Fn = d.useRef(null), tn = d.useRef(null), za = d.useRef(!0), An = d.useRef(0), Pn = E.some((r) => r.turnTrace?.state === "working"), [ri, Bn] = d.useState(Date.now), Mt = d.useRef(null), On = d.useRef(null), Ln = Si(m);
  d.useEffect(() => {
    const r = tn.current;
    r && za.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [E]), d.useEffect(() => {
    const r = tn.current;
    if (!r || typeof ResizeObserver > "u") return;
    const v = new ResizeObserver(() => {
      za.current && (r.scrollTop = r.scrollHeight);
    });
    return v.observe(r), () => v.disconnect();
  }, []), d.useEffect(() => {
    if (!Pn) return;
    Bn(Date.now());
    const r = setInterval(() => Bn(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [Pn]);
  const an = O?.filter((r) => r.origin === "orca_real_bot") ?? [], ma = S === "orca_linked_group" ? an.filter(as) : [], ha = ma.length > 0 ? ma : Ii(re), zn = ut?.query ?? "", Hn = ma.filter(({ displayName: r }) => r.toLowerCase().includes(zn)), Wn = /* @__PURE__ */ new Set([...Ys, ...[...E].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), Zn = [
    ...ji.some((r) => r.includes(zn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Wn).flatMap((r) => Hn.filter(({ botId: v }) => v === r))
  ], Un = Hn.filter(({ botId: r }) => !Wn.has(r)), pa = [...Zn, ...Un], Ma = !!(ut && pa.length);
  d.useEffect(() => {
    if (Ca.current === void 0 || !Mt.current) return;
    const r = Ca.current;
    Ca.current = void 0, Mt.current.focus(), Mt.current.setSelectionRange(r, r);
  }, [Ee]);
  const Sa = ma.filter((r) => !r.paused).length, fa = ma.length > 0 ? "orca_linked_group" : "local_builtin_studio", Vn = fa === "local_builtin_studio" && an.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    an.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: We, children: "导入已有团队" })
  ] }), Ia = ha.find((r) => r.botId === re) ?? ha[0] ?? null, ja = q ?? Ti({
    roomMode: fa,
    orcaConnected: Q,
    linkedBotCount: Sa
  }), ba = [...E].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), ta = () => {
    M(!1), j(!1), X(!1);
  }, Be = () => {
    Rt(void 0), Ct(!1), Wt(!1), $(!1), Ie(!1), Et(!1), Ze(!1), De(!1);
  }, qn = l || C || L || Ma || dt || Oa || H || ie || _e || ct || Pe;
  d.useEffect(() => {
    if (!qn) return;
    const r = (I) => {
      I.key === "Escape" && (ta(), Be());
    }, v = (I) => {
      const Y = I.target;
      if (Y instanceof Node) {
        if (!Dn.current?.contains(Y)) {
          ta(), Be();
          return;
        }
        Rn.current?.contains(Y) || ta(), Fn.current?.contains(Y) || Be();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", v), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", v);
    };
  }, [qn]);
  const oi = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, nn = (r, v) => {
    const I = r.slice(0, v), Y = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(I), ue = Y?.[1]?.toLowerCase();
    if (ue === void 0 || ue.includes(" ") && !ma.some(({ displayName: it }) => it.toLowerCase().startsWith(ue))) {
      Rt(void 0);
      return;
    }
    const fe = v - (Y?.[1]?.length ?? 0) - 1, Xe = r[fe - 1];
    if (Xe && /[._%+@-]/.test(Xe)) {
      Rt(void 0);
      return;
    }
    ut?.start === fe && ut.end === v && ut.query === ue || (Rt({ start: fe, end: v, query: ue }), $n(-1), Wt(!1), $(!1));
  }, ci = (r, v) => {
    st(r), r.startsWith("/") ? (Ct(!0), Rt(void 0), Wt(!1), $(!1)) : (Ct(!1), nn(r, v));
  }, sn = async (r) => {
    _t(null);
    try {
      const v = await r();
      ge((I) => [...new Map(
        [...I, ...v].map((Y) => [Y.filePath, Y])
      ).values()].slice(0, 16));
    } catch (v) {
      _t(v instanceof Error ? v.message : String(v));
    }
  }, Kn = (r) => sn(
    async () => r.map((v) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: _i(v.name),
      filePath: v.name,
      displayName: v.name,
      ...v.type ? { mimeType: v.type } : {},
      sizeBytes: v.size
    }))
  ), li = (r) => {
    r.preventDefault(), Ke(!1);
    const v = Array.from(r.dataTransfer.files);
    v.length && (K ? sn(() => K(v)) : Kn(v));
  }, Ha = (r = "idle") => {
    const v = Ee.trim();
    if (!(!v && R.length === 0)) {
      if (r === "steer_now" && Je) {
        Je({
          content: v,
          ...R.length > 0 ? { attachments: R } : {},
          ...Zt ? { selectedSkillId: Zt } : {}
        }), st(""), ge([]), Pt(null), Be(), Mt.current && (Mt.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !ze && tt) {
        tt(v), st(""), Pt(null), Mt.current && (Mt.current.style.height = "auto");
        return;
      }
      Ce ? Ce({
        content: v,
        ...R.length > 0 ? { attachments: R } : {},
        ...Zt ? { selectedSkillId: Zt } : {}
      }) : bt(v), st(""), ge([]), Pt(null), Be(), Mt.current && (Mt.current.style.height = "auto");
    }
  }, di = (r) => {
    r.preventDefault(), Ha(ba ? "queue" : "idle");
  }, ui = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (Ma) {
        if (r.key === "Escape") {
          r.preventDefault(), Rt(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const v = pa.length, I = la < 0 ? r.key === "ArrowDown" ? 0 : v - 1 : (la + (r.key === "ArrowDown" ? 1 : -1) + v) % v;
          $n(I), document.getElementById(`mention-option-${pa[I]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const v = pa[Math.max(la, 0)];
          v && Xn(v);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), Ha(ba ? "queue" : "idle"));
    }
  }, Xn = (r) => {
    if (!ut) return;
    const v = `@${r.displayName} `, I = Ee.slice(ut.end).replace(/^ +/, "");
    Ca.current = ut.start + v.length, st(Ee.slice(0, ut.start) + v + I), r.botId !== "everyone" && Qs((Y) => [r.botId, ...Y.filter((ue) => ue !== r.botId)]), Rt(void 0);
  }, mi = (r) => {
    ti((v) => ({
      ...v,
      [r]: !v[r]
    }));
  }, Ut = Ia ? Ia.displayName : "分镜导演", rn = w.find((r) => r.agentId === le) ?? w.find((r) => r.isDefault) ?? w[0] ?? null, aa = G.find((r) => r.modelId === pe) ?? G.find((r) => r.isDefault) ?? G[0] ?? null, hi = B.find((r) => r.id === W) ?? B[0] ?? { label: "本机" }, Wa = It.find((r) => r.sessionId === Ot) ?? null, Za = Q && w.length > 0, Gn = Za ? [
    rn?.displayName ?? rn?.agentId,
    aa?.label ?? aa?.modelId,
    aa && aa.effortsKnown !== !1 && aa.efforts.length > 0 ? Ue ?? aa.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Jn = new Map(Tt.map((r) => [r.botId, r])), pi = Tt.filter(({ state: r }) => r === "working").length, Ta = ja.mcpServers[0], on = z?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), $a = fa === "orca_linked_group" ? `${Sa} 位真实 Bot 已连接 · ${pi} 位工作中 · 默认负责人：${Ut}` : `本地协作模式 · 默认负责人：${Ut}（连接 Orca 后可切换真实团队）`, fi = new Set(F), Ea = [..._].reverse().find((r) => !fi.has(r.auditId)), bi = s.length > 0 || i.length > 0, Yn = E.length > 0 || ua.length > 0 || !!(be && be.length > 0) || !!(Ea && Fe), Ua = f.projectCostCapUsd <= 0 || f.runCostCapUsd <= 0, _a = Ua ? e === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Ln.toFixed(2)}/$${bo(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: Dn,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": fa,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: Rn,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Sa > 0 && Q ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Sa > 0 && Q ? "green" : "muted",
                    title: D ? `${D} · ${$a}` : $a,
                    "aria-label": D ? `${D} · ${$a}` : $a
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": D ? !0 : void 0, title: D ?? on, children: D ? `Orca Group · ${D}` : on }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": L,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Ut}）`,
                    onClick: () => {
                      const r = !L;
                      ta(), X(r);
                    },
                    children: [
                      fa === "local_builtin_studio" ? "内置预览 · " : "",
                      ha.length,
                      " 人"
                    ]
                  }
                ),
                ua.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      ua.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${l ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": l,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !l;
                      ta(), M(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${C ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": C,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !C;
                      ta(), j(r);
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
                        Ut,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: fa === "orca_linked_group" ? `${Sa} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    ha.map((r) => {
                      const v = r.botId === Ia?.botId, I = Q && r.origin === "orca_real_bot" && as(r) && !r.paused, Y = Jn.get(r.botId), ue = Y?.state === "waiting" ? "dot-warn" : Y?.state === "offline" ? "dot-muted" : I ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${v ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(v),
                          "data-online-dot": I ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${ue}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : Y ? Ss[Y.state] : I ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${v ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${r.botId}`,
                                title: v ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${r.displayName}）`,
                                "aria-label": `设 ${r.displayName} 为默认负责人`,
                                "aria-pressed": v,
                                onClick: () => {
                                  He?.(r.botId), X(!1);
                                },
                                children: v ? "★ 默认" : "☆ 设为默认"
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
              l && /* @__PURE__ */ t.jsxs(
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
                          M(!1), We?.();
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
                          M(!1), et?.();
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
                          M(!1), ot?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    vt && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          M(!1), vt(Ia?.botId, "soul");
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
              C && /* @__PURE__ */ t.jsxs(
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
                          j(!1), Me("brand-15s-flagship");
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
                          j(!1), Me("tech-unboxing-15s");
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
                          j(!1), Me("mood-color-demo");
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
                          j(!1), Be(), $((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          _a,
                          "）"
                        ]
                      }
                    ),
                    At && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          j(!1), At();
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
        Tt.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: ha.map(({ botId: r, displayName: v }) => {
          const I = Jn.get(r);
          return I && /* @__PURE__ */ t.jsxs("div", { "data-state": I.state, "data-active-chat-id": I.activeChatId, title: I.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              v,
              " · ",
              Ss[I.state]
            ] }),
            I.activeSummary && /* @__PURE__ */ t.jsx("small", { children: I.activeSummary })
          ] }, r);
        }) }),
        Vn,
        Ae && !Ae.cancelled && (Ae.activeRelays.length > 0 || Ae.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                e === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, Ae.hopCount)}/${Ae.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, Ae.hopCount)}/${Ae.maxHops})`,
                Ae.queuedTargets.length > 0 && (e === "zh-CN" ? ` · 排队 ${Ae.queuedTargets.length} 项` : ` · ${Ae.queuedTargets.length} queued`)
              ] }),
              Yt && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Yt,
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
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? za.current = !0 : r.scrollTop < An.current && (za.current = !1), An.current = r.scrollTop;
            },
            onClick: ta,
            children: [
              D && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: e === "zh-CN" ? `已接入 Orca 协作群「${D}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${D}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              J && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: J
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
              u && !ua.some(
                (r) => !!r.providerBudgetRequest
              ) && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: u
                }
              ),
              !Yn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Vn,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: ho.map((r) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ce ? Ce({ content: r }) : bt(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              E.map((r) => {
                const v = r.turnTrace, I = v?.actionExecution, Y = V?.[r.messageId], ue = !!ei[r.messageId], fe = v?.state === "working", Xe = v?.activitySteps?.length ? v.activitySteps : v ? co(v) : [], it = [...Xe].reverse().find((ne) => ne.kind === "tool" && ne.state === "running"), Va = [...Xe].reverse().find((ne) => ne.kind === "assistant_note"), Da = fe && v.agentStatusDetail === "waiting_approval", cn = lo(v?.startedAtMs, fe ? Math.max(ri, v.startedAtMs ?? 0) : v?.completedAtMs), gi = Da ? "等待确认中" : it ? `正在执行：${it.label}` : "思考中", vi = !fe || r.content !== Va?.label && r.content !== Va?.detail && !(v.orcaChatId && Xe.length && r.content.startsWith("已发送给「"));
                return /* @__PURE__ */ t.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${r.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${r.messageId}`,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ t.jsx("strong", { children: r.senderName }),
                        v && /* @__PURE__ */ t.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${v.state}`,
                            "data-testid": `turn-state-pill-${r.messageId}`,
                            children: po[v.state]
                          }
                        )
                      ] }),
                      fe && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: v.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        gi,
                        Xe.length > 0 && ` · ${Xe.length} 步`,
                        cn !== void 0 && ` · ${cn}s`
                      ] }),
                      Xe.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !fe && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": ue,
                            onClick: () => mi(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: ue ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: mo(Xe, cn) })
                            ]
                          }
                        ),
                        (fe || ue) && /* @__PURE__ */ t.jsx(uo, { messageId: r.messageId, steps: Xe, live: fe })
                      ] }),
                      vi && (r.senderType === "bot" && (v?.state === "done" || !v) ? zi(r.content).map((ne, Ge) => {
                        if (ne.kind === "treatment") {
                          const Vt = (ga) => {
                            Ce ? Ce({ content: ga }) : bt(ga);
                          };
                          return /* @__PURE__ */ t.jsx(
                            oo,
                            {
                              data: ne.data,
                              onStartShoot: (ga) => Vt(`按视觉方案「${ga.title}」立即按此开拍执行`),
                              onSwitchLook: (ga) => Vt(`保留「${ga.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${Ge}`
                          );
                        }
                        return ne.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          ro,
                          {
                            data: ne.data,
                            defaultScopeTag: Qt,
                            onLoadContactSheetPreview: wt,
                            onSubmitTasteCorrection: Ht,
                            onDirectExport: oa
                          },
                          `${r.messageId}_r_${Ge}`
                        ) : /* @__PURE__ */ t.jsx(io, { text: ne.text }, `${r.messageId}_m_${Ge}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      I && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: I.summaryZh }),
                        I.status === "applied" && Gt?.(I.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => yt?.(r.messageId), children: "撤销" }),
                        I.pendingActions?.some((ne) => ne.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Ye?.(r.messageId), children: "采纳到时间轴" }),
                        I.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          I.skippedCount,
                          " 项：",
                          I.warnings?.at(-1)
                        ] }),
                        I.pendingMediaAuthorizations && I.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                          /* @__PURE__ */ t.jsxs("label", { children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: !!_n[r.messageId],
                                onChange: (ne) => {
                                  const Ge = ne.currentTarget.checked;
                                  ni((Vt) => ({ ...Vt, [r.messageId]: Ge }));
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
                              disabled: !ft,
                              onClick: () => ft?.(r.messageId, !!_n[r.messageId]),
                              children: `全部上轨（共 ${I.pendingMediaAuthorizations.length} 项）`
                            }
                          )
                        ] }),
                        I.pendingMediaAuthorizations?.map((ne) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (Ge) => {
                              Ge.preventDefault(), Nt?.(r.messageId, ne.requestId, new FormData(Ge.currentTarget).has("directory"));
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
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Nt, children: "确认授权并导入时间轴" })
                            ]
                          },
                          ne.requestId
                        )),
                        I.pendingActions?.map((ne, Ge) => ne.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          ne.prompt
                        ] }, Ge))
                      ] }),
                      r.senderType === "system" && r.content === Ei && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: We,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? v?.orcaChatId) && (Da || v?.state === "blocked" && pt?.(r.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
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
                                value: lt[r.messageId] ?? "",
                                onChange: (ne) => {
                                  const Ge = ne.target.value;
                                  T((Vt) => ({ ...Vt, [r.messageId]: Ge }));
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
                                  const ne = r.orcaChatId ?? v?.orcaChatId ?? "", Ge = (lt[r.messageId] ?? "").trim() || "同意继续";
                                  je && ne ? je({
                                    kind: "chat_waiting_reply",
                                    environmentId: v?.orcaChatEnvironment ?? W,
                                    sessionId: ne,
                                    replyText: Ge
                                  }) : Ce && Ce({ content: Ge }), T((Vt) => ({ ...Vt, [r.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        v?.state === "blocked" && pt?.(r.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => xt?.(r.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      Y && /* @__PURE__ */ t.jsxs("div", { role: "error" in Y ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in Y ? `未能投递至执行引擎：${Y.error}` : `已投递 · 回执：${Y.messageId}`,
                        "error" in Y && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                we ? we(r, { kind: "retry", labelZh: "一键重试投递" }) : ra?.(r);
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
                                we ? we(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : ra?.(r);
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
                                we ? we(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Be(), Ze(!0));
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
                      v?.thinkingSummary && !fe && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${r.messageId}`,
                          children: [
                            "💭 ",
                            v.thinkingSummary
                          ]
                        }
                      ),
                      v?.artifactLinks && v.artifactLinks.length > 0 && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${r.messageId}`,
                          children: v.artifactLinks.map((ne) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                            ne.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            ne.labelZh
                          ] }, ne.artifactId))
                        }
                      ),
                      v && !v.orcaChatId && (v.state === "working" || v.state === "thinking" || v.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${r.messageId}`,
                          onClick: () => he?.(r.messageId),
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
                        be.reduce((r, v) => r + v.estimatedCostUsd, 0).toFixed(2),
                        be.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: be.map((r, v) => {
                      const I = r.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ t.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${v + 1}`,
                          "data-channel": r.chosenChannel,
                          children: [
                            /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              v + 1,
                              " 镜 ·",
                              " ",
                              r.shotSemanticClass === "title_typography" ? "标题字卡" : r.shotSemanticClass === "infographic_motion" ? "数据动效" : r.shotSemanticClass === "brand_endcard" ? "品牌落版" : r.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: I ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: I ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((Y) => Xa(Y)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
              ua.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: ua.map((r) => {
                const v = r.conflictId ? x.find(
                  (Y) => Y.conflictId === r.conflictId
                ) ?? null : null, I = (r.planId && b?.planId === r.planId, b);
                return /* @__PURE__ */ t.jsx(
                  ao,
                  {
                    locale: e,
                    card: r,
                    activePlan: I,
                    conflictSession: v,
                    autoApprovePolicy: k,
                    conflictAuditLog: _,
                    rolledBackAuditIds: F,
                    activeCompareCandidateId: c,
                    errorMessage: r.providerBudgetRequest ? ai ?? u : null,
                    actionPending: !!($e?.has(r.decisionId) || si.has(r.decisionId)),
                    onSelectOption: (Y, ue, fe) => ii(Y, ue, fe),
                    onFreeformReply: (Y, ue) => at?.(Y, ue),
                    onToggleSplitComparePatch: Ve,
                    onToggleAutoApprovePolicy: Te,
                    onRollbackConflictAudit: Fe
                  },
                  r.decisionId
                );
              }) }),
              Ea && Fe && /* @__PURE__ */ t.jsxs(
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
                        onClick: () => Fe(Ea.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Yn && bi && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const v = fo(r.authorBotId), I = o === r.patchId;
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${r.patchId}`,
                        style: { borderLeftColor: v.colorHex },
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${v.colorHex}26`,
                                  color: v.colorHex,
                                  borderColor: `${v.colorHex}66`
                                },
                                children: v.displayNameZh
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
                                onClick: () => Lt(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${I ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => wa(r.patchId),
                                children: I ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => Jt(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${r.patchId}`,
                                onClick: () => ka(r.patchId),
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
                        borderLeftColor: ia["director-bot"].colorHex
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
                              children: ia["director-bot"].displayNameZh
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
                            onClick: () => zt(r.clipId, r.takeId),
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
            ref: Fn,
            className: `ovs-composer-dock${Dt ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: di,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), Ke(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && Ke(!1);
            },
            onDrop: li,
            children: [
              /* @__PURE__ */ t.jsx(
                Hi,
                {
                  open: H,
                  locale: e,
                  permissionMode: g,
                  budgetGuard: f,
                  projectSpentUsd: Ln,
                  costLedger: m,
                  vaultRecords: p,
                  onRefreshProviderBalance: h,
                  onChangePermissionMode: kt,
                  onUpdateBudgetCap: $t,
                  onOpenModelSettings: At
                }
              ),
              /* @__PURE__ */ t.jsx(
                Wi,
                {
                  open: ie,
                  locale: e,
                  onPickAttachment: () => {
                    Be(), se ? sn(se) : On.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = Mt.current;
                    if (Be(), !r) return;
                    r.focus();
                    const { selectionStart: v, selectionEnd: I } = r, Y = Ee.slice(0, v), ue = Y + (Y && !/[\s\p{P}]$/u.test(Y) ? " @" : "@"), fe = ue + Ee.slice(I);
                    Ca.current = ue.length, st(fe), nn(fe, ue.length);
                  },
                  onTriggerSlash: () => {
                    Be(), Ct(!0);
                  },
                  onTriggerSkills: () => {
                    Be(), Wt(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Zi,
                {
                  open: _e,
                  locale: e,
                  members: ha,
                  defaultResponderBotId: Ia?.botId ?? null,
                  mentionOnly: Oe,
                  onSelectResponder: (r) => {
                    Le?.(!1), He?.(r), Et(!1);
                  },
                  onSelectMentionOnly: () => {
                    Le?.(!0), Et(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Ui,
                {
                  open: ct,
                  locale: e,
                  orcaConnected: Q,
                  loadingEngines: ee,
                  loadingModels: me,
                  engines: w,
                  models: G,
                  selectedAgentId: rn?.agentId ?? null,
                  selectedModelId: aa?.modelId ?? null,
                  selectedEffort: Ue,
                  hasActiveSession: !!(Ot || E.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => Z?.(r),
                  onSelectModel: (r, v) => {
                    te?.(r, v), Ze(!1);
                  },
                  onSelectEffort: (r) => {
                    ve?.(r), Ze(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Vi,
                {
                  open: Pe,
                  locale: e,
                  memberName: Ut,
                  environments: B,
                  activeEnvironmentId: W,
                  sessions: It,
                  activeSessionId: Ot,
                  loading: Ft,
                  onClose: () => De(!1),
                  onSelectEnvironment: ae,
                  onSelectSession: (r) => {
                    gt?.(r), De(!1);
                  },
                  onCreateNewSession: () => {
                    jt?.(), De(!1);
                  },
                  onRenameSession: (r, v) => Xt?.(r, v)
                }
              ),
              !se && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: On,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    Kn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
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
                  children: [["RECENT", Zn], ["BOTS", Un]].map(([r, v]) => v.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    v.map((I, Y) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${I.botId}`,
                        "data-testid": `mention-option-${I.botId}`,
                        "aria-selected": pa[Math.max(la, 0)]?.botId === I.botId,
                        onMouseDown: (ue) => ue.preventDefault(),
                        onClick: () => Xn(I),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${Y % 3}`, children: I.botId === "everyone" ? "👥" : I.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: I.displayName }),
                          I.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      I.botId
                    ))
                  ] }, r))
                }
              ),
              dt && /* @__PURE__ */ t.jsx(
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
                        st(`${r.command} `), Ct(!1);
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
              Oa && (() => {
                const r = ja.installedSkills.filter(
                  (I) => I.category !== "director" && !ns(I.skillId)
                ), v = ja.installedSkills.filter(
                  (I) => I.category === "director" || ns(I.skillId)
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
                            r.map((I) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${I.skillId}`,
                                onClick: () => {
                                  st(I.triggerPromptZh), Pt(null), Wt(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: I.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: I.descriptionZh })
                                ]
                              },
                              I.skillId
                            ))
                          ]
                        }
                      ),
                      v.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            v.map((I) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${I.skillId}`,
                                onClick: () => {
                                  st(I.triggerPromptZh), Pt(I.skillId), Wt(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: I.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: I.descriptionZh })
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
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                Zt && (() => {
                  const r = ja.installedSkills.find(
                    (v) => v.skillId === Zt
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
                              r?.labelZh ?? Zt
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Pt(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                R.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: R.map((r) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => ge(
                                (v) => v.filter(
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
                Re.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Re.length,
                      "）：",
                      Re[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: Mt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Ut}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Ee,
                    "aria-autocomplete": "list",
                    "aria-controls": Ma ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Ma && la >= 0 ? `mention-option-${pa[la]?.botId}` : void 0,
                    onChange: (r) => {
                      ci(r.target.value, r.target.selectionStart), oi(r.target);
                    },
                    onSelect: (r) => {
                      const v = r.currentTarget;
                      v.selectionStart === v.selectionEnd && !v.value.startsWith("/") ? nn(v.value, v.selectionStart) : Rt(void 0);
                    },
                    onKeyDown: ui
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
                            className: `ovs-composer-icon-btn ${ie ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": ie,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !ie;
                              Be(), Ie(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${_e ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": e === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": _e,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !_e;
                              Be(), Et(r);
                            },
                            children: e === "zh-CN" ? `回复：${Oe ? "仅 @" : Ut} ▾` : `Replies: ${Oe ? "Mentions" : Ut} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Ua ? "ovs-composer-budget-local" : ""} ${H ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": Ua ? "true" : "false",
                            "aria-label": e === "zh-CN" ? `执行护栏与预算：${_a}` : `Guardrail & budget: ${_a}`,
                            "aria-expanded": H,
                            title: Ua ? e === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${f.runCostCapUsd.toFixed(2)} · 工程 ${_a}）`,
                            onClick: () => {
                              const r = !H;
                              Be(), $(r);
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
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${ct ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Za,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": ct,
                            title: Gn,
                            onClick: () => {
                              if (!Za) return;
                              const r = !ct;
                              Be(), Ze(r);
                            },
                            children: [
                              Gn,
                              Za ? " ▾" : ""
                            ]
                          }
                        ),
                        ba ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!ba.turnTrace?.workerLinks?.length || !ba.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => he?.(ba.messageId),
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
                        "aria-expanded": Pe,
                        onClick: () => {
                          const r = !Pe;
                          Be(), r && Kt?.(), De(r);
                        },
                        children: [
                          "🖥 ",
                          hi.label,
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
                          const r = !Pe;
                          Be(), r && Kt?.(), De(r);
                        },
                        children: [
                          "👥 ",
                          D || U || on,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Wa ? Wa.title : $a,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ta?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: Wa ? Wa.title : Ta?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function Gs(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function Js(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const a = e.mediaRef.uri;
  return n?.[a] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(a) ? a : void 0;
}
function Is(e, n, a, s, i, o, c, u, g, f = !1) {
  const m = Gs(e) ? e.mediaRef.uri : void 0, p = e?.mediaRef.kind === "image", h = m ? c?.[m] : void 0, [b, y] = d.useState(), x = h ?? (b?.uri === m && b?.projectFilePath === g ? b?.url : void 0), [k, _] = d.useState(), F = d.useRef(null), P = e ? ce(e.sourceRange.startTime) + Math.min(Math.max(0, ce(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, z = d.useRef({ sourceTime: P, playing: a, muted: s });
  return z.current = { sourceTime: P, playing: a, muted: s }, d.useEffect(() => {
    if (!m || h || !u) return;
    let S = !0;
    return u(m).then((D) => {
      S && y({ uri: m, url: D, projectFilePath: g });
    }).catch(() => {
    }), () => {
      S = !1;
    };
  }, [m, h, u, g]), d.useEffect(() => {
    if (!x || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(x)) return;
    const S = document.createElement("canvas");
    S.width = i, S.height = o;
    const D = S.getContext("2d", { willReadFrequently: !0 });
    if (!D) return;
    const Q = (J, V, U) => {
      if (!V || !U) return;
      const B = Math.min(i / V, o / U);
      f ? D.clearRect(0, 0, i, o) : (D.fillStyle = "#000", D.fillRect(0, 0, i, o)), D.drawImage(J, (i - V * B) / 2, (o - U * B) / 2, V * B, U * B), _({ url: x, frame: D.getImageData(0, 0, i, o) });
    };
    if (p) {
      const J = new Image();
      return J.crossOrigin = "anonymous", J.onload = () => Q(J, J.naturalWidth, J.naturalHeight), J.src = x, () => {
        J.onload = null, J.removeAttribute("src");
      };
    }
    const O = document.createElement("video");
    F.current = O, O.playsInline = !0, O.crossOrigin = "anonymous", O.preload = "auto";
    let re;
    const E = () => {
      !O.seeking && O.readyState >= 2 && Q(O, O.videoWidth, O.videoHeight);
    }, q = () => {
      F.current === O && (E(), re = O.requestVideoFrameCallback(q));
    };
    return O.onloadedmetadata = () => Ja(O, z.current, !0), O.onloadeddata = E, O.onseeked = E, O.requestVideoFrameCallback ? re = O.requestVideoFrameCallback(q) : O.ontimeupdate = E, O.src = x, () => {
      F.current = null, re !== void 0 && O.cancelVideoFrameCallback(re), O.pause(), O.onloadedmetadata = O.onloadeddata = O.onseeked = O.ontimeupdate = null, O.removeAttribute("src"), O.load();
    };
  }, [x, p, i, o, f]), d.useEffect(() => {
    F.current && Ja(F.current, z.current);
  }, [x, e?.id, P, a, s]), k?.url === x ? k?.frame : void 0;
}
function go(e, n, a, s, i, o, c) {
  const [u, g] = d.useState({}), [f, m] = d.useState({}), p = d.useRef(/* @__PURE__ */ new Map()), h = d.useRef({ playing: n, width: a, height: s });
  h.current = { playing: n, width: a, height: s };
  const b = e.map((k) => {
    const _ = Gs(k.clip) ? k.clip.mediaRef.uri : Js(k.clip, i), F = `${c ?? ""}::${_ ?? ""}`, P = _ ? i?.[_] ?? u[F] : void 0, z = ce(k.clip.sourceRange.startTime) + Math.min(
      Math.max(0, ce(k.clip.sourceRange.duration) - 1e-3),
      Math.max(0, k.sourceOffset)
    );
    return { clip: k.clip, uri: _, cacheKey: F, url: P, sourceTime: z };
  }), y = b.filter((k) => k.uri && !k.url).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!o || !y) return;
    let k = !0;
    for (const _ of b) {
      if (!_.uri || _.url) continue;
      const { uri: F, cacheKey: P } = _;
      o(F).then((z) => {
        !k || !z || g((S) => S[P] === z ? S : { ...S, [P]: z });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [o, y]);
  const x = b.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}`).join("|");
  return d.useEffect(() => {
    const k = p.current, _ = /* @__PURE__ */ new Set();
    for (const F of b) {
      if (!F.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(F.url)) continue;
      _.add(F.clip.id);
      const P = k.get(F.clip.id);
      if (P && P.url === F.url) {
        P.sync(F.sourceTime, h.current.playing);
        continue;
      }
      P && (P.cleanup(), k.delete(F.clip.id));
      const { url: z, clip: S } = F, D = S.mediaRef.kind === "image", Q = document.createElement("canvas");
      Q.width = a, Q.height = s;
      const O = Q.getContext("2d", { willReadFrequently: !0 });
      if (!O) continue;
      const re = (E, q, J) => {
        if (!q || !J) return;
        const V = Math.min(a / q, s / J);
        O.clearRect(0, 0, a, s), O.drawImage(E, (a - q * V) / 2, (s - J * V) / 2, q * V, J * V);
        const U = O.getImageData(0, 0, a, s);
        m((B) => ({ ...B, [S.id]: U }));
      };
      if (D) {
        const E = new Image();
        E.crossOrigin = "anonymous", E.onload = () => re(E, E.naturalWidth, E.naturalHeight), E.src = z, k.set(S.id, {
          url: z,
          sync: () => {
          },
          cleanup: () => {
            E.onload = null, E.removeAttribute("src");
          }
        });
      } else {
        const E = document.createElement("video");
        E.playsInline = !0, E.crossOrigin = "anonymous", E.preload = "auto", E.muted = !0;
        let q = { sourceTime: F.sourceTime, playing: h.current.playing, muted: !0 }, J;
        const V = () => {
          !E.seeking && E.readyState >= 2 && re(E, E.videoWidth, E.videoHeight);
        }, U = () => {
          k.has(S.id) && (V(), J = E.requestVideoFrameCallback(U));
        };
        E.onloadedmetadata = () => Ja(E, q, !0), E.onloadeddata = V, E.onseeked = V, E.requestVideoFrameCallback ? J = E.requestVideoFrameCallback(U) : E.ontimeupdate = V, E.src = z, k.set(S.id, {
          url: z,
          sync: (B, W) => {
            q = { sourceTime: B, playing: W, muted: !0 }, Ja(E, q);
          },
          cleanup: () => {
            J !== void 0 && E.cancelVideoFrameCallback(J), E.pause(), E.onloadedmetadata = E.onloadeddata = E.onseeked = E.ontimeupdate = null, E.removeAttribute("src"), E.load();
          }
        });
      }
    }
    for (const [F, P] of k.entries())
      _.has(F) || (P.cleanup(), k.delete(F), m((z) => {
        if (!(F in z)) return z;
        const S = { ...z };
        return delete S[F], S;
      }));
  }, [x, a, s]), d.useEffect(() => {
    for (const k of b)
      p.current.get(k.clip.id)?.sync(k.sourceTime, n);
  }, [n, e, x]), d.useEffect(() => () => {
    for (const k of p.current.values())
      k.cleanup();
    p.current.clear();
  }, []), f;
}
function vo(e, n, a, s, i) {
  const [o, c] = d.useState({}), u = d.useRef(/* @__PURE__ */ new Map()), g = d.useRef({ clips: [], playing: n }), f = e.map((h) => {
    const b = Js(h.clip, a), y = `${i ?? ""}::${b ?? ""}`, x = b ? a?.[b] ?? o[y] : void 0;
    return {
      clipId: h.clip.id,
      uri: b,
      cacheKey: y,
      url: x,
      sourceTimeSec: h.sourceTimeSec,
      elementVolume: h.elementVolume
    };
  });
  g.current = { clips: f, playing: n };
  const m = f.filter((h) => h.uri && !h.url).map((h) => h.cacheKey).join("|");
  d.useEffect(() => {
    if (!s || !m) return;
    let h = !0;
    for (const b of f) {
      if (!b.uri || b.url) continue;
      const { uri: y, cacheKey: x } = b;
      s(y).then((k) => {
        !h || !k || c((_) => _[x] === k ? _ : { ..._, [x]: k });
      }).catch(() => {
      });
    }
    return () => {
      h = !1;
    };
  }, [s, m]);
  const p = f.map((h) => `${h.clipId}:${h.url ?? ""}`).join("|");
  d.useEffect(() => {
    const h = u.current, b = /* @__PURE__ */ new Set();
    for (const y of f) {
      if (!y.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(y.url)) continue;
      b.add(y.clipId);
      let x = h.get(y.clipId);
      if (x && x.url !== y.url && (x.element.onloadedmetadata = null, x.element.pause(), x.element.removeAttribute("src"), x.element.load(), h.delete(y.clipId), x = void 0), !x) {
        const k = document.createElement("audio");
        k.preload = "auto", k.crossOrigin = "anonymous";
        const _ = y.clipId;
        k.onloadedmetadata = () => {
          const F = g.current.clips.find((P) => P.clipId === _);
          F && js(k, F.sourceTimeSec, F.elementVolume, g.current.playing, !0);
        }, k.src = y.url, x = { url: y.url, element: k }, h.set(y.clipId, x);
      }
      js(x.element, y.sourceTimeSec, y.elementVolume, n);
    }
    for (const [y, x] of h.entries())
      b.has(y) || (x.element.onloadedmetadata = null, x.element.pause(), x.element.removeAttribute("src"), x.element.load(), h.delete(y));
  }, [p, n, e]), d.useEffect(() => () => {
    for (const h of u.current.values())
      h.element.onloadedmetadata = null, h.element.pause(), h.element.removeAttribute("src"), h.element.load();
    u.current.clear();
  }, []);
}
function js(e, n, a, s, i = !1) {
  if (e.muted = !1, e.volume = Math.max(0, Math.min(1, a)), s || e.pause(), e.readyState >= 1) {
    const o = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, c = Math.min(Math.max(0, n), o);
    Number.isFinite(c) && Math.abs(e.currentTime - c) > (s && !i ? 0.15 : 2e-3) && (e.currentTime = c);
  }
  s && e.paused && e.play().catch(() => {
  });
}
function Ja(e, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (e.muted = s, a || e.pause(), !e.readyState) return;
  const o = Math.min(n, Math.max(0, e.duration - 1e-3));
  Number.isFinite(o) && Math.abs(e.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (e.currentTime = o), a && e.paused && e.play().catch(() => {
  });
}
const jn = 0.25, Tn = 4, gn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Ts = [0.5, 1, 1.5, 2, 3], xe = 480, ye = 270;
function $s(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(jn, Math.min(Tn, e));
  return Math.round(n * 100) / 100;
}
function Es(e, n) {
  if (n === "in")
    return gn.find((s) => s > e + 1e-4) ?? Tn;
  for (let a = gn.length - 1; a >= 0; a -= 1) {
    const s = gn[a];
    if (s < e - 1e-4)
      return s;
  }
  return jn;
}
function xo(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function yo(e, n) {
  const a = Ka(e.rate), s = Ka(n);
  return a.num === s.num && a.den === s.den ? e.value : Rs(e, n, "nearest").value;
}
function No(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, yo(n, s));
  return Fi(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function ko(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function wo(e, n) {
  const a = Math.max(0, ce(n)), s = e.tracks.filter(
    (u) => u.kind === "video" && Bt(u)
  ), i = s.some((u) => u.solo), o = s.filter((u) => !i || u.solo), c = [];
  for (const u of o) {
    const g = u.clips.find((f) => {
      if (!f.enabled || ko(f)) return !1;
      const m = a - ce(f.timelineStart);
      return m >= 0 && m < ce(f.sourceRange.duration);
    });
    g && c.push({
      track: u,
      clip: g,
      sourceOffset: a - ce(g.timelineStart)
    });
  }
  return c;
}
function Co(e, n, a) {
  const s = a.filter((o) => !!(o && o.width === e && o.height === n));
  if (s.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const o of s) {
    const c = o.data;
    for (let u = 0; u < i.length; u += 4) {
      const g = c[u + 3] ?? 0;
      if (g === 0) continue;
      if (g === 255) {
        i[u] = c[u], i[u + 1] = c[u + 1], i[u + 2] = c[u + 2], i[u + 3] = 255;
        continue;
      }
      const f = g / 255, m = (i[u + 3] ?? 0) / 255, p = f + m * (1 - f);
      p <= 0 || (i[u] = Math.round((c[u] * f + i[u] * m * (1 - f)) / p), i[u + 1] = Math.round((c[u + 1] * f + i[u + 1] * m * (1 - f)) / p), i[u + 2] = Math.round((c[u + 2] * f + i[u + 2] * m * (1 - f)) / p), i[u + 3] = Math.round(p * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function Mo(e) {
  return e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function So(e, n) {
  const a = Math.max(0, ce(n)), s = e.filter(
    (u) => u.kind === "audio" && Bt(u)
  ), i = s.some((u) => u.solo), o = s.filter((u) => !u.muted && (!i || u.solo)), c = [];
  for (const u of o) {
    const g = typeof u.volumeDb == "number" ? u.volumeDb : typeof u.metadata?.volumeDb == "number" ? u.metadata.volumeDb : void 0, f = Mo(g), m = Math.max(0, Math.min(1, f));
    for (const p of u.clips) {
      if (!p.enabled || p.mediaRef.kind === "missing") continue;
      const h = ce(p.timelineStart), b = ce(p.sourceRange.duration), y = a - h;
      if (y < 0 || y >= b) continue;
      const x = ce(p.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, y));
      c.push({
        track: u,
        clip: p,
        sourceTimeSec: x,
        gain: f,
        elementVolume: m
      });
    }
  }
  return c;
}
function Io(e, n, a) {
  const s = Math.max(0, ce(a));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !Bt(b))) {
      for (const y of b.clips) {
        if (!y.enabled) continue;
        const x = ce(y.timelineStart), k = x + Math.max(0.04, ce(y.sourceRange.duration));
        if (s >= x - 1e-4 && s <= k + 1e-4) {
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
  const o = ce(i.timelineStart), c = Math.max(0.04, ce(i.sourceRange.duration)), u = o + c;
  if (s < o - 1e-4 || s > u + 1e-4)
    return null;
  const g = e.tracks.find(
    (b) => b.clips.some((y) => y.id === i.id)
  ), f = g ? [...g.clips].sort(
    (b, y) => ce(b.timelineStart) - ce(y.timelineStart)
  ) : [], m = f.findIndex((b) => b.id === i.id), p = m > 0 ? f[m - 1] ?? null : null, h = m >= 0 && m < f.length - 1 ? f[m + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, y = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), x = s - o;
    if (x >= -1e-4 && x <= y + 1e-4) {
      const k = Math.max(0.02, Math.min(0.98, x / y)), _ = ss(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: k,
        displayNameZh: _.displayNameZh,
        displayNameEn: _.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: k,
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
    const b = i.transitionOut, y = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), x = u - y;
    if (s >= x - 1e-4 && s <= u + 1e-4) {
      const k = Math.max(0.02, Math.min(0.98, (s - x) / y)), _ = ss(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: k,
        displayNameZh: _.displayNameZh,
        displayNameEn: _.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: k,
          easing: b.easing,
          smoothness: b.params?.smoothness,
          strength: b.params?.strength,
          squaresX: b.params?.squaresX,
          squaresY: b.params?.squaresY,
          fromSeed: i.id,
          toSeed: h?.id,
          fadeToBlack: h === null
        }
      };
    }
  }
  return null;
}
function _s(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Qi.safeParse(a.templateId);
  if (!s.success) return null;
  const i = er(s.data), o = tr.safeParse({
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
function jo(e, n, a, s) {
  const i = Math.max(0, ce(a));
  let o = null, c = null;
  for (const f of e.tracks)
    if (!(f.kind !== "video" || !Bt(f))) {
      for (const m of f.clips) {
        if (!m.enabled) continue;
        const p = ce(m.timelineStart), h = Math.max(0.04, ce(m.sourceRange.duration)), b = p + h;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const y = _s(m);
          if (y) {
            o = m, c = y;
            break;
          }
        }
      }
      if (o && c)
        break;
    }
  if (o && c) {
    const f = ce(o.timelineStart), m = Math.max(0, i - f), p = Math.min(c.params.durationSec, m);
    return {
      ...c,
      clipId: o.id,
      mode: s ? "playback" : "scrub",
      localTimeSec: p
    };
  }
  if (s)
    return null;
  const u = _s(n);
  if (!n || !u)
    return null;
  const g = Math.min(
    u.params.durationSec,
    Math.max(0.35, u.params.durationSec * 0.35)
  );
  return {
    ...u,
    clipId: n.id,
    mode: "audition",
    localTimeSec: g
  };
}
function Ds(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Ai.safeParse(a.templateId);
  if (!s.success) return null;
  const i = rr(s.data), o = Pi.safeParse({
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
function To(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Bt(c)))
      for (const u of c.clips) {
        if (!u.enabled || !u.mathExplainer) continue;
        const g = ce(u.timelineStart), f = Math.max(0.04, ce(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const m = is(u.mathExplainer.templateId);
          return {
            clipId: u.id,
            scene: u.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              u.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (s || !n?.mathExplainer) return null;
  const o = is(n.mathExplainer.templateId);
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
function $o(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Bt(c)))
      for (const u of c.clips) {
        if (!u.enabled || !u.motion3D) continue;
        const g = ce(u.timelineStart), f = Math.max(0.04, ce(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const m = cs(u.motion3D.presetId);
          return {
            clipId: u.id,
            scene: u.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(u.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (s || !n?.motion3D) return null;
  const o = cs(n.motion3D.presetId);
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
function Eo(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Bt(c)))
      for (const u of c.clips) {
        if (!u.enabled) continue;
        const g = ce(u.timelineStart), f = Math.max(0.04, ce(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const m = Ds(u);
          if (m)
            return {
              clipId: u.id,
              ...m,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (s) return null;
  const o = Ds(n);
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
function Yo({
  locale: e,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: u,
  projectFilePath: g,
  luts: f,
  playhead: m,
  isPlaying: p,
  canUndo: h,
  canRedo: b,
  cursorsHidden: y,
  splitCompareOpen: x,
  splitPositionPct: k,
  comparePatch: _,
  isExpanded: F = !1,
  onToggleExpand: P,
  onImportMedia: z,
  onOpenProject: S,
  onGenerateFirstShot: D,
  onTogglePlay: Q,
  onUndo: O,
  onRedo: re,
  onToggleCursorsHidden: E,
  onToggleSplitCompare: q,
  onChangeSplitPosition: J
}) {
  const V = s?.enabled && !a.tracks.some((N) => !Bt(N) && N.clips.some((A) => A.id === s.id)) ? s : null, [U, B] = d.useState("16:9"), [W, ae] = d.useState(!1), [w, ee] = d.useState("fit"), [G, me] = d.useState(1), [le, pe] = d.useState({
    x: 0,
    y: 0
  }), [Ue, Z] = d.useState(!1), [te, ve] = d.useState({ width: 0, height: 0 }), It = d.useRef(null), Ot = d.useRef(null), Ft = d.useRef(null), Kt = d.useRef(null), gt = d.useRef(null), jt = d.useRef(null), Xt = d.useRef(null), Oe = d.useRef(null), Le = d.useRef(null), Je = d.useRef(null), je = d.useRef(null), [we, vt] = d.useState(!1);
  d.useEffect(() => {
    const N = It.current;
    if (!N) return;
    (() => {
      const de = N.getBoundingClientRect();
      if (de.width > 0 && de.height > 0) {
        const ke = Math.floor(de.width), $e = Math.floor(de.height);
        ve(
          (nt) => nt.width === ke && nt.height === $e ? nt : { width: ke, height: $e }
        );
      }
    })();
    let oe = null;
    return typeof ResizeObserver < "u" && (oe = new ResizeObserver((de) => {
      const ke = de[0];
      if (!ke) return;
      const $e = Math.floor(ke.contentRect.width), nt = Math.floor(ke.contentRect.height);
      $e > 0 && nt > 0 && ve(
        (Ee) => Ee.width === $e && Ee.height === nt ? Ee : { width: $e, height: nt }
      );
    }), oe.observe(N)), () => {
      oe?.disconnect();
    };
  }, []);
  const Re = d.useMemo(() => {
    if (te.width <= 0 || te.height <= 0) return null;
    const N = xo(U), A = Math.max(1, te.width - 4), oe = Math.max(1, te.height - 4), de = Math.max(1, Math.floor(Math.min(A, oe * N))), ke = Math.max(1, Math.floor(de / N));
    return { width: de, height: ke };
  }, [te.width, te.height, U]), ze = w === "fit" ? 1 : G, pt = w === "custom" && G > 1, xt = d.useMemo(() => {
    if (!pt) return { maxX: 0, maxY: 0 };
    const N = Re?.width ?? xe, A = Re?.height ?? ye, oe = te.width > 0 ? te.width : N, de = te.height > 0 ? te.height : A;
    return {
      maxX: Math.max(0, Math.round((N * G - oe) / 2)),
      maxY: Math.max(0, Math.round((A * G - de) / 2))
    };
  }, [pt, Re, te.width, te.height, G]), Gt = d.useCallback(
    (N, A) => ({
      x: Math.max(-xt.maxX, Math.min(xt.maxX, Math.round(N))),
      y: Math.max(-xt.maxY, Math.min(xt.maxY, Math.round(A)))
    }),
    [xt.maxX, xt.maxY]
  ), yt = d.useMemo(
    () => pt ? Gt(le.x, le.y) : { x: 0, y: 0 },
    [pt, Gt, le.x, le.y]
  ), Ye = d.useCallback(() => {
    ee("fit"), me(1), pe({ x: 0, y: 0 });
  }, []), Nt = d.useCallback((N) => {
    const A = $s(N);
    ee("custom"), me(A), A <= 1 && pe({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const N = It.current;
    if (!N) return;
    const A = (oe) => {
      if (!(oe.ctrlKey || oe.metaKey)) return;
      oe.preventDefault();
      const de = oe.deltaY < 0 ? 1.2 : 1 / 1.2;
      ee("custom"), me((ke) => {
        const $e = $s(ke * de);
        return $e <= 1 && pe({ x: 0, y: 0 }), $e;
      });
    };
    return N.addEventListener("wheel", A, { passive: !1 }), () => {
      N.removeEventListener("wheel", A);
    };
  }, []), d.useEffect(() => () => {
    Le.current?.(), Le.current = null;
  }, []);
  const ft = d.useMemo(() => Ga(f), [f]), Tt = d.useMemo(
    () => No(
      a.tracks,
      m,
      a.settings.fps
    ),
    [a.tracks, m, a.settings.fps]
  ), Ne = d.useMemo(
    () => Io(a, V, m),
    [a, V, m]
  ), Qe = Math.max(2, Tt.reduce((N, A) => N + A.text.split(/\r?\n/).length, 0)), rt = ce(m), He = (N) => N ? a.tracks.filter(Bt).flatMap((A) => A.clips).find((A) => A.id === N && A.enabled) : void 0, ot = d.useMemo(
    () => wo(a, m),
    [a, m]
  ), We = ot[0]?.clip, et = d.useMemo(
    () => i && !p ? [] : ot.slice(1),
    [i, p, ot]
  ), ra = d.useMemo(
    () => i && !p ? [] : So(a.tracks, m),
    [i, p, a.tracks, m]
  );
  vo(
    ra,
    p,
    c,
    u,
    g
  );
  const se = i && !p ? V : We, K = !!se, Ce = !!(se && !Di(se) && et.length === 0), he = Ne?.blendOptions, tt = se && (se.id === he?.fromSeed || se.id === he?.toSeed) ? he : void 0, Me = tt ? He(se?.id === tt.fromSeed ? tt.toSeed : tt.fromSeed) : void 0, bt = Is(
    se,
    se ? rt - ce(se.timelineStart) : 0,
    p,
    !1,
    xe,
    ye,
    c,
    u,
    g,
    Ce
  ), Lt = go(
    et,
    p,
    xe,
    ye,
    c,
    u,
    g
  ), Jt = Ne?.transition.durationSec ?? 0, ka = Me ? ce(Me.sourceRange.duration) : 0, wa = (Me?.id === tt?.fromSeed ? ka - Jt : 0) + Jt * (tt?.progress ?? 0), zt = Is(
    Me?.id !== se?.id ? Me : null,
    wa,
    !1,
    !0,
    xe,
    ye,
    c,
    u,
    g
  ), kt = d.useMemo(() => ({
    ...se ? { [se.id]: bt ?? xn(se, xe, ye) } : {},
    ...Me ? { [Me.id]: zt ?? xn(Me, xe, ye) } : {}
  }), [se, bt, Me, zt]), $t = !!(As(se?.id, kt, tt) || se?.metadata?.storyboard === !0), Se = d.useMemo(
    () => jo(
      a,
      V,
      m,
      p
    ),
    [a, V, m, p]
  ), at = d.useMemo(
    () => $o(a, V, m, p),
    [a, V, m, p]
  ), Ve = d.useMemo(
    () => To(
      a,
      V,
      m,
      p
    ),
    [a, V, m, p]
  ), Te = d.useMemo(
    () => Eo(
      a,
      V,
      m,
      p
    ),
    [a, V, m, p]
  ), Fe = d.useMemo(() => {
    if (!x || !o)
      return null;
    const N = _ ?? {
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
      const A = Ri(a, {
        ...N,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: A.nodeGraphs.find((de) => de.id === o.id) ?? A.nodeGraphs[0] ?? o,
        luts: Ga(A.luts),
        label: N.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: ft,
        label: N.summaryZh ?? "Bot 新方案"
      };
    }
  }, [x, o, _, a, ft]);
  d.useEffect(() => {
    let N = !1;
    const A = ds(), oe = ds();
    return Xt.current = A, Oe.current = oe, Promise.all([
      A.initialize(Ft.current),
      oe.initialize(jt.current)
    ]).then(() => {
      N || vt(!0);
    }), () => {
      N = !0, A.dispose(), oe.dispose(), Xt.current = null, Oe.current = null;
    };
  }, []), d.useEffect(() => {
    const N = a.nodeGraphs.find((oe) => oe.id === se?.nodeGraphId) ?? o;
    !we || !N || !$t || !ls(N)?.ok || (us({
      graph: N,
      luts: ft,
      activeClip: se ?? null,
      width: xe,
      height: ye,
      renderer: Xt.current ?? void 0,
      transitionBlend: tt,
      decodedFrames: kt
    }), x && Fe && jt.current && (Oe.current?.attachFallbackCanvas(jt.current), ls(Fe.graph)?.ok && us({
      graph: Fe.graph,
      luts: Fe.luts,
      activeClip: se ?? null,
      width: xe,
      height: ye,
      renderer: Oe.current ?? void 0,
      transitionBlend: tt,
      decodedFrames: kt
    })));
  }, [
    we,
    $t,
    o,
    ft,
    se,
    a.nodeGraphs,
    kt,
    m,
    x,
    Fe,
    tt
  ]), d.useEffect(() => {
    const N = Kt.current;
    if (!N) return;
    const A = N.getContext("2d");
    if (!A) return;
    if (et.length === 0) {
      A.clearRect(0, 0, xe, ye);
      return;
    }
    const oe = et.map(($e) => Lt[$e.clip.id]), de = Co(xe, ye, oe);
    if (A.clearRect(0, 0, xe, ye), !de) return;
    const ke = typeof A.createImageData == "function" ? A.createImageData(xe, ye) : new ImageData(xe, ye);
    ke.data.set(de.data), A.putImageData(ke, 0, 0);
  }, [et, Lt]), d.useEffect(() => {
    const N = gt.current;
    if (!N) return;
    const A = N.getContext("2d");
    if (!A) return;
    if (Ve) {
      const de = ar({
        scene: Ve.scene,
        timeSec: Ve.localTimeSec,
        width: xe,
        height: ye
      });
      qa(A, de);
      return;
    }
    if (at) {
      const de = nr({
        scene: at.scene,
        timeSec: at.localTimeSec,
        width: xe,
        height: ye
      });
      qa(A, de);
      return;
    }
    if (Te) {
      const de = sr({
        templateId: Te.templateId,
        timeSec: Te.localTimeSec,
        params: Te.params,
        width: xe,
        height: ye
      });
      qa(A, de);
      return;
    }
    if (!Se) {
      A.clearRect(0, 0, xe, ye);
      return;
    }
    const oe = ir({
      templateId: Se.templateId,
      timeSec: Se.localTimeSec,
      params: Se.params,
      width: xe,
      height: ye
    });
    qa(A, oe);
  }, [Ve, at, Te, Se]);
  const be = (N) => {
    const A = Ot.current;
    if (!A) return;
    const oe = A.getBoundingClientRect();
    if (oe.width <= 0) return;
    const de = Math.round(
      Math.max(0, Math.min(100, (N - oe.left) / oe.width * 100))
    );
    J(de);
  }, At = (N) => {
    if (N.stopPropagation(), N.preventDefault(), je.current = N.pointerId, ae(!0), typeof N.currentTarget.setPointerCapture == "function")
      try {
        N.currentTarget.setPointerCapture(N.pointerId);
      } catch {
      }
    be(N.clientX);
  }, Ae = (N) => {
    W && (je.current !== null && typeof N.pointerId == "number" && N.pointerId !== je.current || (N.stopPropagation(), be(N.clientX)));
  }, Yt = (N) => {
    if (W && !(je.current !== null && typeof N.pointerId == "number" && N.pointerId !== je.current) && (N.stopPropagation(), je.current = null, ae(!1), typeof N.currentTarget.releasePointerCapture == "function"))
      try {
        N.currentTarget.releasePointerCapture(N.pointerId);
      } catch {
      }
  }, Qt = (N) => {
    if (!pt || typeof N.button == "number" && N.button !== 0 || N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]'))
      return;
    N.preventDefault(), Le.current?.(), Le.current = null;
    const A = N.currentTarget, oe = N.pointerId;
    if (Je.current = oe, typeof A.setPointerCapture == "function")
      try {
        A.setPointerCapture(oe);
      } catch {
      }
    const de = N.clientX, ke = N.clientY, $e = yt.x, nt = yt.y, Ee = (M) => {
      const C = M;
      if (Je.current !== null && typeof C.pointerId == "number" && C.pointerId !== Je.current || !Number.isFinite(C.clientX) || !Number.isFinite(C.clientY))
        return;
      const j = C.clientX - de, L = C.clientY - ke;
      pe(Gt($e + j, nt + L));
    }, st = () => {
      if (Je.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ee), window.removeEventListener("pointerup", l), window.removeEventListener("pointercancel", l), window.removeEventListener("blur", l)), typeof A.releasePointerCapture == "function")
        try {
          A.releasePointerCapture(oe);
        } catch {
        }
    }, l = (M) => {
      M.type !== "blur" && Je.current !== null && typeof M.pointerId == "number" && M.pointerId !== Je.current || (Le.current = null, st(), Z(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ee), window.addEventListener("pointerup", l), window.addEventListener("pointercancel", l), window.addEventListener("blur", l)), Le.current = st, Z(!0);
  }, wt = Math.max(0, Math.min(100, k)), Ht = Ps(a).length, oa = w === "custom" && Ts.some((N) => Math.abs(N - G) < 1e-4), ea = w === "fit" ? "fit" : String(G), ca = {
    ...Re ? {
      width: `${Re.width}px`,
      height: `${Re.height}px`
    } : {},
    ...w === "custom" ? {
      transform: `translate3d(${yt.x}px, ${yt.y}px, 0) scale(${ze})`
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
                  disabled: w === "custom" && G <= jn,
                  onClick: () => Nt(Es(ze, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: ea,
                  onChange: (N) => {
                    const A = N.target.value;
                    A === "fit" ? Ye() : Nt(Number(A));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    w === "custom" && !oa && /* @__PURE__ */ t.jsxs("option", { value: String(G), children: [
                      Math.round(G * 100),
                      "%"
                    ] }),
                    Ts.map((N) => /* @__PURE__ */ t.jsxs("option", { value: String(N), children: [
                      Math.round(N * 100),
                      "%"
                    ] }, N))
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
                  disabled: w === "custom" && G >= Tn,
                  onClick: () => Nt(Es(ze, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${w === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: e === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Ye,
                  children: e === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${x ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": x,
                onClick: q,
                children: e === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !y,
                onClick: E,
                children: y ? e === "zh-CN" ? "显示指针" : "Show Cursors" : e === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${F ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": F,
                title: F ? e === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : e === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => P?.(),
                children: F ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Ht && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => z?.(),
            children: [
              "含未绑定占位分镜 (",
              Ht,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: It,
              className: `aio-viewport-stage-box ${pt ? "aio-viewport-pannable" : ""} ${Ue ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: Ot,
                  className: `aio-viewport-frame aio-aspect-${U.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": w,
                  "data-preview-zoom-scale": ze.toFixed(2),
                  "data-preview-pan-x": String(yt.x),
                  "data-preview-pan-y": String(yt.y),
                  style: ca,
                  onDragOver: (N) => {
                    !K && z && N.dataTransfer.types.includes("Files") && N.preventDefault();
                  },
                  onDrop: (N) => {
                    !K && z && N.dataTransfer.files.length && (N.preventDefault(), z(Array.from(N.dataTransfer.files)));
                  },
                  onPointerDown: Qt,
                  onDoubleClick: (N) => {
                    N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]') || Ye();
                  },
                  children: [
                    !K && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !z,
                            onClick: () => z?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: D, children: "AI 生成首镜" }),
                        S && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: S, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    K && !$t && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: se?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Ft,
                        width: xe,
                        height: ye,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": se?.metadata?.storyboard === !0 ? se.name : void 0,
                        "data-decoded-media": bt ? "true" : void 0,
                        "data-active-transition-preset": Ne?.transition.presetId ?? "",
                        hidden: !$t,
                        "aria-label": e === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Kt,
                        width: xe,
                        height: ye,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": et.length,
                        "data-overlay-clip-ids": et.map((N) => N.clip.id).join(","),
                        hidden: !K || et.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: gt,
                        width: xe,
                        height: ye,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Se?.templateId ?? "",
                        "data-motion-window-mode": Se?.mode ?? "",
                        hidden: !K,
                        "aria-hidden": "true"
                      }
                    ),
                    K && Ne && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: e === "zh-CN" ? `转场 · ${Ne.displayNameZh} ${Math.round(Ne.progress * 100)}%` : `Transition · ${Ne.displayNameEn} ${Math.round(Ne.progress * 100)}%`
                      }
                    ),
                    K && !Ne && Ve && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${Ve.titleZh}` : `Math Motion · ${Ve.titleEn}`
                      }
                    ),
                    K && !Ne && !Ve && at && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${at.titleZh}` : `3D · ${at.titleEn}`
                      }
                    ),
                    K && !Ne && !Ve && !at && Te && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${Te.titleZh}` : `Motion Canvas · ${Te.titleEn}`
                      }
                    ),
                    K && !Ne && !Ve && !at && !Te && Se && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${Se.nameZh}` : `Motion · ${Se.nameEn}`
                      }
                    ),
                    K && Tt.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Qe > 2 ? {
                          WebkitLineClamp: Qe,
                          fontSize: `${10.5 / Qe}cqh`
                        } : void 0, children: Tt.map((N, A) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: N.style && /^#[0-9a-f]{6}$/i.test(N.style.color) ? N.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${N.id}`,
                            children: [
                              A > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              N.text
                            ]
                          },
                          N.id
                        )) })
                      }
                    ),
                    K && x && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${wt}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: jt,
                                  width: xe,
                                  height: ye,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !$t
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
                              "aria-valuenow": wt,
                              tabIndex: 0,
                              style: { left: `${wt}%` },
                              onMouseDown: (N) => N.stopPropagation(),
                              onDoubleClick: (N) => N.stopPropagation(),
                              onPointerDown: At,
                              onPointerMove: Ae,
                              onPointerUp: Yt,
                              onPointerCancel: Yt,
                              onKeyDown: (N) => {
                                N.key === "ArrowLeft" ? (N.preventDefault(), J(Math.max(0, wt - 5))) : N.key === "ArrowRight" && (N.preventDefault(), J(Math.min(100, wt + 5)));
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
          K && x && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: wt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (N) => J(Number(N.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              wt,
              "%）"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-transport-bar", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "aio-transport-left", children: [
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-undo-btn",
                disabled: !h,
                title: "撤销 (Cmd+Z)",
                onClick: O,
                children: e === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !b,
                title: "重做 (Cmd+Shift+Z)",
                onClick: re,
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
                onClick: Q,
                children: p ? e === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : e === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Ba(m) })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((N) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${U === N ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${N}`,
              onClick: () => B(N),
              children: N
            },
            N
          )) })
        ] })
      ]
    }
  );
}
const _o = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Qo({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: c, audition: u, openSettings: g, focusPrompt: f }) {
  const [m, p] = d.useState(!1), [h, b] = d.useState([]), [y, x] = d.useState(""), k = d.useRef(null);
  d.useEffect(() => {
    f && k.current?.focus();
  }, [f]);
  const [_, F] = d.useState(5), [P, z] = d.useState("480p"), [S, D] = d.useState("16:9"), [Q, O] = d.useState(!1), [re, E] = d.useState({}), [q, J] = d.useState(), [V, U] = d.useState(!1), [B, W] = d.useState(), ae = e.modelPoolConfig ?? Bi, w = d.useMemo(() => Oi(ae.customFalEndpoints).filter((Z) => Z.modality === "video" && ae.enabledModelIds.includes(Z.modelId)), [ae]), ee = n?.id ?? "new-shot", G = d.useMemo(() => {
    const Z = h.filter((ve) => w.some((It) => It.modelId === ve)), te = (ve) => re[ve]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: ee,
      prompt: y.trim(),
      endpointIds: (Z.length ? Z : w.slice(0, 1).map((ve) => ve.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: _,
      resolution: P,
      aspectRatio: S,
      audio: Q,
      startImageUrl: re.startImageUrl?.trim() || void 0,
      endImageUrl: re.endImageUrl?.trim() || void 0,
      videoUrl: re.videoUrl?.trim() || void 0,
      referenceImageUrls: te("referenceImageUrls"),
      referenceVideoUrls: te("referenceVideoUrls"),
      referenceAudioUrls: te("referenceAudioUrls")
    };
  }, [y, w, h, m, ee, e.id, _, P, S, Q, re]);
  d.useEffect(() => {
    if (!a || !s || !i || !G.prompt || !G.endpointIds.length || !G.durationSec || G.durationSec < 2 || G.durationSec > 45) return;
    let Z = !0;
    const te = setTimeout(() => {
      i(G).then((ve) => {
        Z && J({ request: G, quote: ve });
      }).catch(() => {
        Z && J({ request: G, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      Z = !1, clearTimeout(te);
    };
  }, [a, s, i, G, e.costLedger, e.budgetGuard]);
  const me = q?.request === G ? q.quote : void 0, le = me?.ok ? me.reservedCostUsd : me?.estimatedCostUsd, pe = e.tracks.filter((Z) => Z.kind === "take-candidates").flatMap((Z) => Z.clips.flatMap((te) => te.takes.filter((ve) => ve.mediaRef.metadata?.gatewayProviderId === "fal").map((ve) => ({ carrier: te, take: ve })))), Ue = async () => {
    if (!(V || !me?.ok)) {
      U(!0), W(void 0);
      try {
        W(await o({ ...G, confirmedMaxCostUsd: me.reservedCostUsd }));
      } catch {
        W({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        U(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: k, value: y, maxLength: 4e3, disabled: V, onChange: (Z) => x(Z.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: V, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: m, onChange: (Z) => p(Z.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: m,
            value: m ? [...G.endpointIds] : G.endpointIds[0] ?? "",
            onChange: (Z) => b(Array.from(Z.target.selectedOptions, (te) => te.value).slice(0, 3)),
            children: [
              !w.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              w.map((Z) => /* @__PURE__ */ t.jsx("option", { value: Z.modelId, children: Z.displayName }, Z.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: _, onChange: (Z) => F(Number(Z.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: P, onChange: (Z) => z(rs.parse(Z.target.value)), children: rs.options.map((Z) => /* @__PURE__ */ t.jsx("option", { children: Z }, Z)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: S, onChange: (Z) => D(os.parse(Z.target.value)), children: os.options.map((Z) => /* @__PURE__ */ t.jsx("option", { children: Z }, Z)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: Q, onChange: (Z) => O(Z.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        _o.map(([Z, te]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          te,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: re[Z] ?? "",
              placeholder: Z.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ve) => E({ ...re, [Z]: ve.target.value })
            }
          )
        ] }, Z))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        le !== void 0 && `预占 $${le.toFixed(2)} · `,
        me?.ok ? "预算充足" : me?.messageZh ?? "填写生成参数后显示预算与费用。",
        me?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Ue(), disabled: !me?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (V || B) && /* @__PURE__ */ t.jsx("p", { role: "status", children: V ? "正在生成并下载候选镜头…" : B?.messageZh }),
    B?.lanes?.filter((Z) => !Z.ok).map((Z) => /* @__PURE__ */ t.jsxs("small", { children: [
      Z.endpointId,
      "：",
      Z.errorMessage ?? "生成失败"
    ] }, Z.endpointId)),
    pe.map(({ carrier: Z, take: te }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: te.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => u(Z.id, te.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(te.id), children: "采用到主轨 V1" })
    ] }, te.id))
  ] });
}
export {
  Ko as A,
  Uo as B,
  Qo as F,
  Xo as M,
  ao as N,
  Yo as P,
  Lo as S,
  oo as V,
  zo as a,
  mn as b,
  or as c,
  Zo as d,
  ms as e,
  Ho as f,
  Ga as g,
  Vo as h,
  dr as i,
  Ls as j,
  Jo as k,
  qo as l,
  Wo as m,
  Go as n,
  ro as o,
  Bo as p,
  Io as q,
  us as r,
  _s as s,
  Oo as u
};
