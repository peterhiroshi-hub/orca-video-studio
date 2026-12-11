/* Bundled offline from IcestoneTech/video-studio-core@48db6addaa65e69af57f9b2125ba73499c8cba0e (@ovs/workbench-ui) */
import { $ as ia, E as Oe, a0 as ka, u as Qs, z as en, i as Rt, J as Ss, B as fa, a1 as tn, a2 as an, a3 as sn, a4 as nn, h as qa, a5 as qt, a6 as Gt, a7 as Xa, a8 as Ya, a9 as on, aa as Is, ab as Ja, ac as rn, BROADCAST_MENTION_ALIASES as ln, ad as dn, ae as Ms, af as cn, ag as un, I as Qa, ah as mn, getMathExplainerTemplate as xa, e as pn, d as hn, MATH_EXPLAINER_TEMPLATES as es, ai as bn, D as fn, aj as xn, ak as vn, al as gn, am as Ba, an as Nn, ao as Ca, ap as _s, aq as yn, ar as jn, as as kn, at as Ts, au as Es, av as Cn, aw as wn, ax as Sn, ay as In, az as ua, H as ts, k as as } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Mn, a as _n, e as $s, N as Tn, r as wa, C as En, b as Sa, W as $n, p as Fn, d as Dn, g as Fs, f as Rn, h as An, i as ma, j as On, k as Pn, l as zn, m as va, n as Ds, o as Ia, M as ss, P as ns } from "./ovs-engines.js";
const Ln = Mn();
function oa(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...Ln])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function is(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: $s(t) };
  } catch (a) {
    return a instanceof Tn ? {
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
function os() {
  return new $n();
}
function oo(t) {
  return Fn(t);
}
function Rs(t, a, s) {
  const n = t ? a?.[t] : void 0;
  if (!n) return;
  const i = s?.fromSeed ? a?.[s.fromSeed] : n, o = s?.toSeed ? a?.[s.toSeed] : n;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !o))
    return { source: n, from: i, to: o };
}
function Aa(t, a, s) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const n = _n(a, s);
  if (typeof document > "u") return n;
  const i = document.createElement("canvas");
  i.width = a, i.height = s;
  const o = i.getContext("2d");
  if (!o) return n;
  const u = o.createImageData(a, s);
  u.data.set(n.data), o.putImageData(u, 0, 0);
  const f = a * 0.075, N = a - 2 * f, p = s / 180;
  return o.fillStyle = "#ae8c67", o.fillRect(f, s * 0.18, a * 0.07, Math.max(1, 2 * p)), o.font = `600 ${11 * p}px monospace`, o.fillText(`STORYBOARD  /  ${ia(t.timelineStart)}  /  ${Oe(t.sourceRange.duration).toFixed(2)}s`, f, s * 0.31, N), o.fillStyle = "#f1ede7", o.font = `600 ${27 * p}px system-ui`, o.fillText(t.name, f, s * 0.49, N), o.fillStyle = "#c3bbb1", o.font = `${12 * p}px system-ui`, ([t.metadata?.label === t.name ? void 0 : t.metadata?.label, t.metadata?.notes, t.metadata?.prompt].filter((b) => typeof b == "string").join(" · ").match(/.{1,52}/gu)?.slice(0, 3) ?? []).forEach((b, g) => o.fillText(b, f, s * (0.61 + g * 0.085), N)), { width: a, height: s, data: o.getImageData(0, 0, a, s).data };
}
function rs(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = t.transitionBlend, i = Rs(t.activeClip?.id, t.decodedFrames, n), o = i ? void 0 : Aa(t.activeClip, a, s);
  if (o) {
    const N = { graph: t.graph, sourceFrame: o, luts: oa(t.luts) };
    return t.renderer?.renderFrame(N) ?? wa(N, t.capability);
  }
  if (!i)
    return {
      frame: Sa(a, s, [10, 14, 24, 255]),
      plan: $s(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? En,
      renderTimeMs: 0
    };
  const { source: u } = i, f = oa(t.luts);
  if (n) {
    const N = i.from && !n.fadeFromBlack ? i.from : Sa(a, s, [10, 14, 24, 255]), p = i.to && !n.fadeToBlack ? i.to : Sa(a, s, [10, 14, 24, 255]), d = t.graph.nodes.find((b) => b.kind === "output"), x = d ? t.graph.edges.find((b) => b.toNodeId === d.id) : void 0;
    if (d && x) {
      const b = {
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
          ...t.graph.edges.filter((g) => g.id !== x.id),
          {
            id: "__tr_e_primary",
            fromNodeId: x.fromNodeId,
            fromPort: x.fromPort,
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
            toPort: x.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: b,
        sourceFrame: N,
        secondarySources: { secondary: p },
        luts: f
      }) : wa(
        {
          graph: b,
          sourceFrame: N,
          secondarySources: { secondary: p },
          luts: f
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: u,
    luts: f
  }) : wa(
    {
      graph: t.graph,
      sourceFrame: u,
      luts: f
    },
    t.capability
  );
}
const Bn = [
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
function Hn(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (x) => x.kind !== "take-candidates"
  ), o = t.tracks.length - i.length, u = i.reduce(
    (x, b) => x + b.clips.length,
    0
  ), f = t.tracks.reduce((x, b) => x + b.clips.length, 0);
  if (a === "otio") {
    const x = ls(t, "otio", s);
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
          manifest: x,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: f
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
        { label: "Clips", value: String(f) },
        { label: "Schema", value: `OTIO ${x.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const x = ls(t, "fcpxml", s);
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
          manifest: x,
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
  const N = Wa(t, s.localRender), p = s.alphaMode ?? "none", d = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: N.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: d,
        alphaMode: p,
        localRender: N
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
      { label: "Codec", value: N.videoCodec },
      { label: "Container", value: N.container },
      { label: "Alpha", value: p }
    ]
  };
}
function ba(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Ha;
  if (!n)
    return Hn(t, a, s);
  const i = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const x = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), b = n.validateOtioDocument(x.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: x.json,
      validationValid: b.valid,
      validationIssues: b.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: x.warnings,
      metrics: [
        { label: "Tracks", value: String(b.summary.trackCount) },
        { label: "Clips", value: String(b.summary.clipCount) },
        { label: "Gaps", value: String(b.summary.gapCount) },
        { label: "Markers", value: String(b.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const x = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), b = n.validateFcpxmlDocument(
      x.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: x.xml,
      validationValid: b.valid,
      validationIssues: b.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: x.warnings,
      metrics: [
        { label: "Resources", value: String(x.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            x.summary.committedVideoClips + x.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(x.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(x.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const o = n.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), u = s.outputDir ?? ".work/renders";
  let f = s.overlayAssets;
  if (!f && s.captureOverlayAssets) {
    const x = s.captureOverlayAssets(t, o, { outputDir: u });
    x && typeof x == "object" && !("then" in x && typeof x.then == "function") && (f = x);
  }
  const N = f !== void 0 && Object.keys(f).length > 0, p = n.planFfmpegRender(t, o, {
    outputDir: u,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...N ? { commercialMotionOverlayMap: f } : {},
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
async function Wn(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return ba(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : Ha, i = n ? n.createDefaultLocalRenderSpec(t, s.localRender) : Wa(t, s.localRender), o = s.outputDir ?? ".work/renders", f = {
      ...await s.captureOverlayAssets(t, i, {
        outputDir: o,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return ba(t, a, {
      ...s,
      overlayAssets: f
    });
  }
  return ba(t, a, s);
}
function ls(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return ka.parse({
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
    return ka.parse({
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
  const o = s.provider !== void 0 ? s.provider : Ha, u = o ? o.createDefaultLocalRenderSpec(t, s.localRender) : Wa(t, s.localRender);
  return ka.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: u,
    createdAt: i
  });
}
const Zt = 0.25, Kt = 8, Ma = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Un(t, a) {
  const s = fa(t), n = fa(a);
  return s.num === n.num && s.den === n.den;
}
function Oa(t, a) {
  return Un(t.rate, a) ? { value: t.value, rate: a } : Ss(t, a, "nearest");
}
function ro(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Bt(t, a) {
  return Oa(t.sourceRange.duration, a).value;
}
function Vn(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let i = n * a;
  for (const o of t.tracks)
    for (const u of o.clips) {
      const f = u.timelineStart.value + Bt(u, s);
      f > i && (i = f);
    }
  return Math.max(n, i);
}
function ds(t, a) {
  if (a === "in")
    return Ma.find((n) => n > t + 1e-6) ?? Kt;
  for (let s = Ma.length - 1; s >= 0; s--) {
    const n = Ma[s];
    if (n < t - 1e-6)
      return n;
  }
  return Zt;
}
function Zn(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const i of n.markers)
        if (i.kind === "beat" && i.beat) {
          const o = Oa(i.time, a);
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
        const o = Oa(i.sourceRange.duration, a);
        for (const u of i.beatMarkers) {
          if (u.time.value < 0 || Qs(u.time, o) > 0) continue;
          const f = en(i.timelineStart, u.time, a);
          f.value >= 0 && s.push({
            id: u.id,
            frame: f.value,
            time: f,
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
function Kn(t, a, s) {
  const n = Math.max(0, Math.floor(t)), i = Math.max(1, n), o = Math.max(1, Math.round(a)), u = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, f = Math.max(1, Math.round(o * u)), N = [4, 5, 3, 2].find(
    (b) => f >= b && f % b === 0
  ), p = N ?? (f >= 4 ? 4 : Math.max(1, f)), d = [];
  let x = -1;
  for (let b = 0; b <= n; b += f) {
    b !== x && (d.push({
      frame: b,
      pct: Math.min(100, b / i * 100),
      label: ia(Rt(b, a)),
      isMajor: !0
    }), x = b);
    for (let g = 1; g < p; g += 1) {
      const S = N ? b + f / N * g : b + Math.round(f * g / p);
      S <= x || S >= b + f || S > n || (d.push({
        frame: S,
        pct: Math.min(100, S / i * 100),
        label: "",
        isMajor: !1
      }), x = S);
    }
  }
  return d;
}
function Gn(t, a = 48) {
  let s = 2166136261;
  for (let o = 0; o < t.length; o++)
    s ^= t.charCodeAt(o), s = Math.imul(s, 16777619);
  const n = [], i = Math.max(8, a);
  for (let o = 0; o < i; o++) {
    s = Math.imul(s ^ o + 1, 1664525) + 1013904223;
    const u = (s >>> 0) % 1e3 / 1e3, f = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), N = 0.2 + (0.45 * u + 0.3 * f);
    n.push(Number(Math.min(0.95, Math.max(0.18, N)).toFixed(3)));
  }
  return n;
}
function lo(t) {
  return tn(t);
}
function co(t, a) {
  return an(t, a);
}
const cs = Object.freeze([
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
]), uo = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), mo = Object.freeze([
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
function po(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, a)), o = Math.round(n * s), u = new Float32Array(o), f = Math.round(60 / i * s), N = Math.round(0.025 * s);
  for (let p = 0; p < o; p += f) {
    const d = Math.min(o, p + N);
    for (let x = p; x < d; x += 1) {
      const b = 1 - (x - p) / N, g = (x - p) / s;
      u[x] = 0.85 * b * Math.sin(2 * Math.PI * 120 * g);
    }
  }
  return u;
}
const As = "ovs.workbench.layout.v1", Os = 356, Ut = 304, qn = 580, Ps = 312, Vt = 240, Xn = 540, zs = 260, _a = 168, Yn = 52, na = 8, Ls = 42, Jn = 360, Qn = 260, ei = 300, Bs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Mt(t, a, s) {
  const n = Math.max(a, s), i = Math.round(t);
  return Math.max(a, Math.min(n, i));
}
function Hs(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function ti(t, a, s) {
  const n = (a ? na : 0) + (s ? na : 0), u = (a ? Ut : 0) + (s ? Vt : Ls) + n, f = Math.min(
    Jn,
    Math.max(Qn, t - u)
  );
  return t < 480 ? Math.min(f, Math.max(180, Math.floor(t * 0.45))) : f;
}
function Ta(t, a, s, n) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(a) && a > 0 ? a : 900, u = n?.leftHubActive ?? !0, f = n?.rightDrawerOpen ?? !0, N = (u ? na : 0) + (f ? na : 0), p = ti(
    i,
    u,
    f
  ), d = Math.max(
    180,
    Math.min(qn, Math.floor(i * 0.45))
  ), x = Math.max(
    180,
    Math.min(Xn, Math.floor(i * 0.4))
  );
  let b, g, S, T, L, z;
  if (u && f) {
    const te = Math.max(
      0,
      Math.floor(i - N - p)
    ), W = Math.min(Ut, d), $ = Math.min(Vt, x);
    b = Mt(s.leftHubWidth, W, d), g = Mt(
      s.rightDrawerWidth,
      $,
      x
    );
    let k = b + g - te;
    if (k > 0) {
      const G = Math.max(0, g - $), U = Math.min(k, G);
      g -= U, k -= U;
    }
    if (k > 0) {
      const G = Math.max(0, b - W), U = Math.min(k, G);
      b -= U, k -= U;
    }
    if (k > 0) {
      const G = Math.min(k, Math.max(0, g - 160));
      g -= G, k -= G;
    }
    if (k > 0) {
      const G = Math.min(k, Math.max(0, b - 180));
      b -= G, k -= G;
    }
    if (k > 0) {
      const G = Math.min(k, g);
      g -= G, k -= G, b = Math.max(0, b - k);
    }
    const q = Math.max(
      0,
      Math.floor(i - g - N - p)
    ), Y = Math.max(
      0,
      Math.floor(i - b - N - p)
    );
    T = Math.max(b, Math.min(d, q)), S = Math.min(Ut, T), z = Math.max(g, Math.min(x, Y)), L = Math.min(Vt, z);
  } else if (u) {
    const te = Math.max(
      0,
      Math.floor(
        i - Ls - N - p
      )
    );
    T = Math.max(
      Math.min(Ut, te),
      Math.min(d, te)
    ), S = Math.min(Ut, T), b = Mt(s.leftHubWidth, S, T), z = x, L = Math.min(Vt, z), g = Mt(s.rightDrawerWidth, L, z);
  } else if (f) {
    const te = Math.max(
      0,
      Math.floor(i - N - p)
    );
    z = Math.max(
      Math.min(Vt, te),
      Math.min(x, te)
    ), L = Math.min(Vt, z), g = Mt(s.rightDrawerWidth, L, z), T = d, S = Math.min(Ut, T), b = Mt(s.leftHubWidth, S, T);
  } else
    T = d, S = Math.min(Ut, T), b = Mt(s.leftHubWidth, S, T), z = x, L = Math.min(Vt, z), g = Mt(s.rightDrawerWidth, L, z);
  const K = Yn + na, D = Math.max(
    0,
    Math.floor(o - K - _a)
  ), B = Math.min(
    ei,
    D
  ), E = Math.max(
    _a,
    Math.floor(o - K - B)
  ), R = Math.min(_a, E), A = Mt(
    s.timelineHeight,
    R,
    E
  );
  return {
    leftHubWidth: b,
    rightDrawerWidth: g,
    timelineHeight: A,
    bounds: {
      leftMin: S,
      leftMax: T,
      rightMin: L,
      rightMax: z,
      timelineMin: R,
      timelineMax: E
    }
  };
}
function ai() {
  const t = {
    leftHubWidth: Os,
    rightDrawerWidth: Ps,
    timelineHeight: zs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(As);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const n = s, i = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, o = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, u = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, f = Hs(n.trackDensity) ? n.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: u,
      trackDensity: f
    };
  } catch {
    return t;
  }
}
function si(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        As,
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
function us() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function ho(t, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [i, o] = r.useState(
    () => ai()
  ), [u, f] = r.useState(() => us()), [N, p] = r.useState("none"), [d, x] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const U = () => {
      const X = t.current?.getBoundingClientRect(), ae = us(), J = X && Number.isFinite(X.width) && X.width > 0 ? Math.round(X.width) : ae.width, re = X && Number.isFinite(X.height) && X.height > 0 ? Math.round(X.height) : ae.height;
      f(
        (be) => be.width === J && be.height === re ? be : { width: J, height: re }
      );
    };
    U(), window.addEventListener("resize", U);
    let H = null;
    return typeof ResizeObserver < "u" && t.current && (H = new ResizeObserver((V) => {
      const X = V[0];
      if (!X) return;
      const { width: ae, height: J } = X.contentRect;
      if (ae > 0 && J > 0) {
        const re = Math.round(ae), be = Math.round(J);
        f(
          (w) => w.width === re && w.height === be ? w : { width: re, height: be }
        );
      }
    }), H.observe(t.current)), () => {
      window.removeEventListener("resize", U), H?.disconnect();
    };
  }, [t]);
  const b = r.useMemo(
    () => Ta(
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
  ), { bounds: g, leftHubWidth: S, rightDrawerWidth: T, timelineHeight: L } = b, z = i.trackDensity, K = Bs[z], D = r.useCallback(
    (U) => {
      o((H) => {
        const V = U(H);
        return si(V), V;
      });
    },
    []
  ), B = r.useCallback(
    (U) => {
      Number.isFinite(U) && D((H) => {
        const V = Ta(
          u.width,
          u.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), X = Mt(
          U,
          V.bounds.leftMin,
          V.bounds.leftMax
        ), ae = s && n && H.rightDrawerWidth > V.rightDrawerWidth ? V.rightDrawerWidth : H.rightDrawerWidth;
        return H.leftHubWidth === X && H.rightDrawerWidth === ae ? H : { ...H, leftHubWidth: X, rightDrawerWidth: ae };
      });
    },
    [u.width, u.height, s, n, D]
  ), E = r.useCallback(() => {
    B(Os);
  }, [B]), R = r.useCallback(
    (U) => {
      Number.isFinite(U) && D((H) => {
        const V = Ta(
          u.width,
          u.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), X = Mt(
          U,
          V.bounds.rightMin,
          V.bounds.rightMax
        ), ae = s && n && H.leftHubWidth > V.leftHubWidth ? V.leftHubWidth : H.leftHubWidth;
        return H.rightDrawerWidth === X && H.leftHubWidth === ae ? H : { ...H, leftHubWidth: ae, rightDrawerWidth: X };
      });
    },
    [u.width, u.height, s, n, D]
  ), A = r.useCallback(() => {
    R(Ps);
  }, [R]), te = r.useCallback(
    (U) => {
      if (!Number.isFinite(U)) return;
      const H = Mt(
        U,
        g.timelineMin,
        g.timelineMax
      );
      D(
        (V) => V.timelineHeight === H ? V : { ...V, timelineHeight: H }
      );
    },
    [g.timelineMin, g.timelineMax, D]
  ), W = r.useCallback(() => {
    const U = Mt(
      zs,
      g.timelineMin,
      g.timelineMax
    );
    D((H) => ({ ...H, timelineHeight: U }));
  }, [g.timelineMin, g.timelineMax, D]), $ = r.useCallback(
    (U) => {
      Hs(U) && D(
        (H) => H.trackDensity === U ? H : { ...H, trackDensity: U }
      );
    },
    [D]
  ), k = r.useCallback(() => {
    p((U) => U === "preview" ? "none" : "preview");
  }, []), q = r.useCallback(() => {
    p((U) => U === "timeline" ? "none" : "timeline");
  }, []), Y = r.useCallback(() => {
    p("none");
  }, []), G = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${S}px`,
      "--aio-right-drawer-width": `${T}px`,
      "--aio-timeline-height": `${L}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [S, T, L, K]
  );
  return {
    leftHubWidth: S,
    rightDrawerWidth: T,
    timelineHeight: L,
    trackDensity: z,
    trackRowHeight: K,
    bounds: g,
    expandedZone: N,
    isResizing: d,
    layoutStyle: G,
    setLeftHubWidth: B,
    resetLeftHubWidth: E,
    setRightDrawerWidth: R,
    resetRightDrawerWidth: A,
    setTimelineHeight: te,
    resetTimelineHeight: W,
    setTrackDensity: $,
    toggleExpandPreview: k,
    toggleExpandTimeline: q,
    restoreExpandedZone: Y,
    setIsResizing: x
  };
}
const ni = 16;
function bo({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: i,
  max: o,
  reverseDelta: u = !1,
  stepPx: f = ni,
  title: N,
  onResizeStart: p,
  onResize: d,
  onResizeEnd: x,
  onReset: b
}) {
  const [g, S] = r.useState(!1), T = r.useRef(null), L = r.useRef(null), z = r.useRef({
    min: i,
    max: o,
    reverseDelta: u,
    orientation: a,
    onResize: d,
    onResizeEnd: x
  });
  z.current = {
    min: i,
    max: o,
    reverseDelta: u,
    orientation: a,
    onResize: d,
    onResizeEnd: x
  };
  const K = r.useCallback(() => {
    const E = T.current;
    if (E) {
      if (T.current = null, L.current = null, E.cleanup(), E.captureElement && typeof E.captureElement.releasePointerCapture == "function")
        try {
          E.captureElement.releasePointerCapture(E.pointerId);
        } catch {
        }
      S(!1), z.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    K();
  }, [K]);
  const D = (E) => {
    if (typeof E.button == "number" && E.button !== 0) return;
    E.preventDefault(), E.stopPropagation(), K();
    const R = E.currentTarget, A = E.pointerId;
    if (L.current = A, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(A);
      } catch {
      }
    const te = a === "vertical" ? E.clientX : E.clientY, W = n, $ = (q) => {
      const Y = q;
      if (L.current !== null && typeof Y.pointerId == "number" && Y.pointerId !== L.current)
        return;
      const G = z.current, U = G.orientation === "vertical" ? Y.clientX : Y.clientY;
      if (!Number.isFinite(U)) return;
      const H = U - te, V = G.reverseDelta ? -H : H, X = Math.max(
        G.min,
        Math.min(Math.max(G.min, G.max), Math.round(W + V))
      );
      G.onResize(X);
    }, k = (q) => {
      q.type !== "blur" && L.current !== null && typeof q.pointerId == "number" && q.pointerId !== L.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", $), window.addEventListener("pointerup", k), window.addEventListener("pointercancel", k), window.addEventListener("blur", k)), T.current = {
      startPos: te,
      startValue: W,
      pointerId: E.pointerId,
      captureElement: R,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", $), window.removeEventListener("pointerup", k), window.removeEventListener("pointercancel", k), window.removeEventListener("blur", k));
      }
    }, S(!0), p?.();
  }, B = (E) => {
    let R = 0;
    if (a === "vertical" ? E.key === "ArrowRight" ? R = 1 : E.key === "ArrowLeft" && (R = -1) : E.key === "ArrowDown" ? R = 1 : E.key === "ArrowUp" && (R = -1), R === 0) return;
    E.preventDefault();
    const A = (u ? -R : R) * f, te = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(n + A))
    );
    d(te);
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
      title: N ?? s,
      "data-testid": t,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: D,
      onKeyDown: B,
      onDoubleClick: (E) => {
        E.preventDefault(), E.stopPropagation(), b();
      }
    }
  );
}
function ii(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function oi(t, a, s, n, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const u = s?.liveSyncPhase;
  return u === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : u === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : u === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function ri(t, a) {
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
function fo({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: u = !1,
  orcaConnection: f,
  orcaHostProbe: N,
  activeBotCount: p,
  pendingProposalCount: d,
  pendingNeedsMeCount: x = 0,
  githubBinding: b,
  orcaPopoverOpen: g,
  githubPopoverOpen: S,
  systemPopoverOpen: T,
  onRenameProject: L,
  onToggleOrcaPopover: z,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: D,
  onTogglePluginProposals: B,
  onOpenExportModal: E,
  onToggleLocale: R,
  onToggleSystemPopover: A
}) {
  const [te, W] = r.useState(!1), [$, k] = r.useState(t), q = () => {
    W(!1);
    const V = $.trim();
    V && V !== t ? L(V) : k(t);
  }, Y = ii(N, f), G = oi(
    a,
    N,
    f,
    p,
    d,
    x
  ), U = ri(a, b), H = d + x;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          te ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: $,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (V) => k(V.target.value),
              onBlur: q,
              onKeyDown: (V) => {
                V.key === "Enter" && q(), V.key === "Escape" && (k(t), W(!1));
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
                k(t), W(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Y}`, "aria-hidden": "true" }),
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
              onClick: B,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${H})` : `Proposals / Needs Me (${H})` })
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
              onClick: E,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${T ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": T,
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
              className: `aio-pill-btn ${g ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": g,
              "aria-haspopup": "dialog",
              onClick: z,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Y}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: G })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${S ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": S,
              "aria-haspopup": "dialog",
              onClick: K,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${U.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: U.label })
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
              onClick: E,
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
              className: `aio-icon-btn ${T ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": T,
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
const li = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function di(t, a, s) {
  const n = s?.x ?? 0.5, i = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + i * 24)
    };
  const o = li[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(o.x + (n - 0.5) * 90),
    y: Math.round(o.y + (i - 0.5) * 40)
  };
}
function ci(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (i) {
      const o = t.getBoundingClientRect(), u = i.getBoundingClientRect();
      if (u.width > 0 && u.height > 0) {
        const f = a.relativeOffset?.x ?? 0.5, N = a.relativeOffset?.y ?? 0.5, p = u.left - o.left + u.width * f, d = u.top - o.top + u.height * N, x = Math.max(24, o.width - 320), b = Math.max(24, o.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(x, p))),
          y: Math.round(Math.max(12, Math.min(b, d)))
        };
      }
    }
  }
  return di(a.targetAnchor, s, a.relativeOffset);
}
function Ws(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function xo({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [i, o] = r.useState(
    () => n ?? Date.now()
  ), [u, f] = r.useState(0), N = n ?? i;
  r.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    o(Date.now());
    const d = setInterval(() => {
      o(Date.now());
    }, 1e3);
    return () => clearInterval(d);
  }, [n, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const d = () => f((b) => b + 1);
    window.addEventListener("resize", d);
    const x = typeof requestAnimationFrame == "function" ? requestAnimationFrame(d) : null;
    return () => {
      window.removeEventListener("resize", d), x !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(x);
    };
  }, [t, s]);
  const p = r.useMemo(
    () => t.filter((d) => Ws(d, N)).map((d, x) => ({
      bot: d,
      point: ci(a?.current, d, x)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, N, a, u]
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
      children: p.map(({ bot: d, point: x }) => /* @__PURE__ */ e.jsxs(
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
            transform: `translate3d(${x.x}px, ${x.y}px, 0)`,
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
const ui = 8, ta = 0.05, mi = 184;
function ms(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, i = (N) => {
    a && t.onMove(N);
  }, o = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", f), t.windowTarget.removeEventListener("pointercancel", u), t.windowTarget.removeEventListener("blur", u), t.windowTarget.removeEventListener("lostpointercapture", u), t.captureTarget?.removeEventListener("lostpointercapture", u);
  }, u = () => {
    if (a) {
      a = !1, o();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, f = () => {
    if (a) {
      a = !1, o();
      try {
        t.onCommit();
      } catch (N) {
        t.onCommitError?.(N);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", f), t.windowTarget.addEventListener("pointercancel", u), t.windowTarget.addEventListener("blur", u), t.windowTarget.addEventListener("lostpointercapture", u), t.captureTarget?.addEventListener("lostpointercapture", u), {
    isActive: () => a,
    dispose: () => {
      u();
    }
  };
}
function pi() {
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
function hi(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function bi(t, a) {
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
        shortLabel: a === "zh-CN" ? o === 1 ? i.markers.some((f) => f.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${u} 辅助音频` : `${u} Audio`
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
function fi(t) {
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
function xi(t, a) {
  const s = Math.max(1, Bt(t, a)), i = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const u = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, u);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function vi(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function ps(t) {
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
function vo({
  onImportMedia: t,
  importingMedia: a,
  locale: s,
  project: n,
  tracks: i,
  playhead: o,
  selectedClipId: u,
  botPresence: f,
  botActions: N,
  canUndo: p = !1,
  canRedo: d = !1,
  lastTimelineError: x = null,
  nowMs: b,
  onSelectClip: g,
  onScrubPlayhead: S,
  onSplitAtPlayhead: T,
  onSplitClipAtFrame: L,
  onMoveClip: z,
  onTrimClip: K,
  onRippleDeleteClip: D,
  onCloseTrackGaps: B,
  onSnapCutsToBeats: E,
  onToggleTrackSolo: R,
  onToggleTrackMute: A,
  onToggleTrackLock: te,
  onAddVideoTrack: W,
  onAddAudioTrack: $,
  onInsertMediaClip: k,
  onUpsertSubtitleCue: q,
  onUndo: Y,
  onRedo: G,
  onBeginTimelineTransaction: U,
  onEndTimelineTransaction: H,
  trackDensity: V,
  onChangeTrackDensity: X,
  isExpanded: ae = !1,
  onToggleExpand: J
}) {
  const [re, be] = r.useState("select"), [w, Me] = r.useState(!0), [I, Ce] = r.useState(1), [ue, Pe] = r.useState("standard"), qe = V ?? ue, it = r.useCallback(
    (c) => {
      X ? X(c) : Pe(c);
    },
    [X]
  ), ye = r.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const F = Math.max(Zt, Math.min(Kt, c)), _ = Math.round(F / ta) * ta, O = Math.max(Zt, Math.min(Kt, _));
    return Number(O.toFixed(2));
  }, []), [Ue, ot] = r.useState(!1), [Fe, Z] = r.useState(null), [pe, we] = r.useState(
    null
  ), [me, Se] = r.useState(null), [De, Re] = r.useState(null), [Qe, et] = r.useState(null), [tt, rt] = r.useState(
    () => b ?? Date.now()
  ), Le = r.useRef(null), at = r.useRef(null), Xe = r.useRef(null), _e = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ke = r.useRef(null), Te = r.useRef(null), Be = r.useRef(null);
  Be.current = me;
  const ie = r.useRef(null);
  ie.current = De;
  const y = r.useRef(
    pi()
  ), ne = r.useRef(null), le = r.useRef(null), he = b ?? tt;
  r.useEffect(() => {
    if (b !== void 0 || f.length === 0) return;
    rt(Date.now());
    const c = setInterval(() => {
      rt(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [b, f]), r.useEffect(() => () => {
    ne.current?.dispose(), ne.current = null, Ke.current && clearTimeout(Ke.current), Te.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Te.current);
  }, []);
  const $e = r.useCallback((c) => {
    et(c), Ke.current && clearTimeout(Ke.current), Ke.current = setTimeout(() => {
      et(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!x) {
      le.current = null;
      return;
    }
    x !== le.current && (le.current = x, $e(x));
  }, [x, $e]);
  const de = n.settings.fps, mt = Vn(n, 15), je = I < 1 ? Math.max(mt, Math.round(mt / I)) : mt, pt = r.useMemo(
    () => i.reduce((c, F) => c + F.clips.length, 0),
    [i]
  ) === 0, lt = r.useMemo(
    () => bi(i, s),
    [i, s]
  ), Ge = r.useMemo(() => Zn(n), [n]), He = r.useMemo(
    () => Ge.filter((c) => c.isDownbeat).map((c) => c.frame),
    [Ge]
  ), Ee = r.useMemo(
    () => sn(n),
    [n]
  ), Ne = r.useMemo(
    () => Kn(je, de, I),
    [je, de, I]
  ), Ye = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, je) * 100)
  );
  _e.current = { zoom: I, displayTotalFrames: je, playheadPct: Ye };
  const st = r.useCallback(
    (c, F) => {
      const _ = c.getBoundingClientRect(), O = Le.current?.getBoundingClientRect() ?? null, ee = c.scrollLeft, se = c.clientWidth > 0 ? c.clientWidth : _.width, M = O && O.width > 0 ? Math.max(0, O.left - _.left + ee) : mi, ge = O && O.width > 0 ? O.width : c.scrollWidth > M ? c.scrollWidth - M : se > M ? Math.max(
        1,
        (F > 1 ? se * F : se) - M
      ) : 0, ze = c.scrollWidth > se ? c.scrollWidth - se : F > 1 && se > 0 ? Math.max(0, Math.round(se * F) - se) : 0;
      return {
        scrollRect: _,
        rulerRect: O,
        oldScrollLeft: ee,
        viewportWidth: se,
        gutterWidth: M,
        trackWidth: ge,
        maxScrollLeft: ze
      };
    },
    []
  ), kt = r.useCallback(
    (c) => {
      const F = at.current;
      if (!F) return;
      const _ = _e.current, O = st(F, _.zoom);
      if (O.trackWidth <= 0) return;
      let ee;
      if (typeof c == "number" && Number.isFinite(c))
        ee = c;
      else {
        const ze = O.scrollRect.left + O.gutterWidth - O.oldScrollLeft + _.playheadPct / 100 * O.trackWidth, ut = O.scrollRect.left + O.gutterWidth, ht = O.scrollRect.left + O.viewportWidth;
        ze >= ut && ze <= ht ? ee = ze : ee = ut + Math.max(0, ht - ut) / 2;
      }
      const se = ee - O.scrollRect.left - O.gutterWidth, ge = (O.oldScrollLeft + se) / O.trackWidth * Math.max(1, _.displayTotalFrames);
      Xe.current = {
        anchorFrame: ge,
        anchorViewportOffset: se,
        gutterWidth: O.gutterWidth
      };
    },
    [st]
  ), gt = r.useCallback(
    (c, F) => {
      Xe.current || kt(F), Ce((_) => {
        const O = typeof c == "function" ? c(_) : c;
        return ye(O);
      });
    },
    [kt, ye]
  );
  r.useLayoutEffect(() => {
    const c = Xe.current;
    if (!c) return;
    Xe.current = null;
    const F = at.current;
    if (!F) return;
    const _ = st(F, I);
    if (_.trackWidth <= 0) return;
    const ee = c.anchorFrame / Math.max(1, je) * _.trackWidth - c.anchorViewportOffset, se = Math.max(
      0,
      Math.min(_.maxScrollLeft, Math.round(ee))
    );
    F.scrollLeft = se;
  }, [I, je, st]), r.useEffect(() => {
    const c = at.current;
    if (!c) return;
    const F = (_) => {
      if (!(_.ctrlKey || _.metaKey)) return;
      _.preventDefault();
      const O = _.deltaY < 0, ee = O ? 1.2 : 1 / 1.2;
      gt((se) => {
        let M = ye(se * ee);
        return O && M <= se && se < Kt ? M = ye(se + ta) : !O && M >= se && se > Zt && (M = ye(se - ta)), M;
      }, _.clientX);
    };
    return c.addEventListener("wheel", F, { passive: !1 }), () => {
      c.removeEventListener("wheel", F);
    };
  }, [ye, gt]);
  const Ct = r.useCallback(
    (c) => {
      const F = c && c > 0 ? c : Le.current?.getBoundingClientRect().width || 960, _ = Math.max(1, je / Math.max(1, de));
      return Math.max(10, F / _);
    },
    [je, de]
  ), dt = r.useCallback(
    (c) => {
      const F = [];
      for (const _ of i)
        for (const O of _.clips) {
          if (c && O.id === c) continue;
          const ee = O.timelineStart.value, se = ee + Bt(O, de);
          F.push(ee, se);
        }
      return F;
    },
    [i, de]
  ), Je = r.useCallback(
    (c, F) => nn({
      rawFrame: c,
      snappingEnabled: w,
      snapTolerancePx: ui,
      zoomPxPerSec: Ct(F?.laneWidthPx),
      fps: de,
      playheadFrame: F?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: dt(F?.excludeClipId),
      downbeatFrames: He
    }),
    [
      w,
      Ct,
      de,
      o.value,
      dt,
      He
    ]
  ), ct = r.useCallback(
    (c) => c ? i.find((F) => F.clips.some((_) => _.id === c)) ?? null : null,
    [i]
  ), We = r.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const _ = lt.get(c.id)?.shortLabel ?? c.name;
      return $e(
        s === "zh-CN" ? `「${_}」轨道已锁定，请先解锁后再编辑` : `Track "${_}" is locked. Unlock it before editing.`
      ), !0;
    },
    [lt, $e, s]
  ), v = r.useCallback(() => {
    if (!u) return;
    const c = ct(u);
    We(c) || T(u);
  }, [u, ct, We, T]), m = r.useCallback(() => {
    if (!u || !D) return;
    const c = ct(u);
    We(c) || (D(u), $e(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    u,
    D,
    ct,
    We,
    $e,
    s
  ]), Q = r.useCallback(() => {
    const c = ct(u), F = c && c.kind === "video" ? c : i.find((_) => _.kind === "video") ?? i[0];
    F && (We(F) || B(F.id));
  }, [u, ct, i, We, B]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const c = (F) => {
      if (hi(F.target)) return;
      const _ = F.key.toLowerCase();
      if ((F.metaKey || F.ctrlKey) && _ === "b") {
        F.preventDefault(), v();
        return;
      }
      if (!(F.metaKey || F.ctrlKey || F.altKey)) {
        if (F.shiftKey && _ === "z") {
          F.preventDefault(), Ce(1);
          return;
        }
        if (_ === "a" || _ === "v") {
          F.preventDefault(), be("select"), Z(null);
          return;
        }
        if (_ === "b") {
          F.preventDefault(), be("blade");
          return;
        }
        if (_ === "n") {
          F.preventDefault(), Me((O) => !O);
          return;
        }
        (F.key === "Delete" || F.key === "Backspace") && u && D && (F.preventDefault(), m());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [
    v,
    m,
    u,
    D
  ]);
  const fe = r.useCallback(
    (c, F) => {
      const _ = Math.max(1, F.width), O = Math.min(1, Math.max(0, (c - F.left) / _)), ee = Math.min(mt, Math.round(O * je)), se = Je(ee, {
        excludePlayhead: !0,
        laneWidthPx: _
      });
      we(se.guideFrame), S(Rt(se.frame, de));
    },
    [mt, je, Je, S, de]
  ), h = (c) => {
    if (c.button !== 0) return;
    const F = Le.current;
    if (!F) return;
    c.preventDefault(), ne.current?.dispose(), ne.current = null;
    let _ = null;
    const O = () => {
      Te.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Te.current), Te.current = null), _ = null;
    }, ee = () => {
      Te.current = null, !(_ === null || !Le.current) && (fe(_, Le.current.getBoundingClientRect()), _ = null);
    }, se = ms({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: U,
      onEndTransaction: () => {
        ne.current = null, H?.();
      },
      onMove: (M) => {
        _ = M.clientX, typeof requestAnimationFrame == "function" ? Te.current === null && (Te.current = requestAnimationFrame(ee)) : ee();
      },
      onCommit: () => {
        const M = _;
        O(), M !== null && Le.current && fe(M, Le.current.getBoundingClientRect()), we(null);
      },
      onAbort: () => {
        O(), we(null);
      },
      onCommitError: (M) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", M);
      }
    });
    ne.current = se;
    try {
      const M = F.getBoundingClientRect();
      fe(c.clientX, M);
    } catch (M) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", M), se.dispose();
    }
  }, j = (c, F, _, O) => {
    if (c.button !== 0 || re === "blade" && F === "move" || (c.stopPropagation(), We(_))) return;
    ne.current?.dispose(), ne.current = null;
    const se = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), M = Math.max(1, se?.width ?? 960), ge = O.timelineStart.value, ze = Math.max(1, Bt(O, de)), ut = ge + ze, ht = Math.max(0, O.sourceRange.startTime.value), ft = xi(O, de);
    let _t = 0, xe;
    if (_.kind === "video" || _.kind === "subtitle")
      for (const Ie of _.clips) {
        if (Ie.id === O.id) continue;
        const oe = Ie.timelineStart.value, Et = oe + Bt(Ie, de);
        Et <= ge && Et > _t && (_t = Et), oe >= ut && (xe === void 0 || oe < xe) && (xe = oe);
      }
    g(O.id);
    const Ze = {
      kind: F,
      clipId: O.id,
      sourceTrackId: _.id,
      sourceTrackKind: _.kind,
      startClientX: c.clientX,
      origStartFrame: ge,
      origDurationFrames: ze,
      origSourceInFrame: ht,
      mediaDurationFrames: ft,
      minNeighborStartFrame: _t,
      maxNeighborEndFrame: xe,
      laneWidthPx: M,
      currentStartFrame: ge,
      currentDurationFrames: ze,
      targetTrackId: _.id,
      targetTrackKind: _.kind,
      deltaFrames: 0
    };
    Se(Ze), Be.current = Ze;
    const Ae = (Ie) => {
      const oe = Be.current;
      if (!oe) return;
      const Et = Ie.clientX - oe.startClientX, Qt = Math.round(Et / oe.laneWidthPx * je);
      if (oe.kind === "move") {
        const Pt = Math.max(0, oe.origStartFrame + Qt), $t = Je(Pt, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        });
        we($t.guideFrame);
        let It = oe.targetTrackId, Tt = oe.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ea = document.elementsFromPoint(
            Ie.clientX,
            Ie.clientY
          );
          for (const ra of ea) {
            const la = ra.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (la) {
              const zt = i.find((Na) => Na.id === la);
              zt && (It = zt.id, Tt = zt.kind);
              break;
            }
          }
        }
        const Ft = {
          ...oe,
          currentStartFrame: $t.frame,
          targetTrackId: It,
          targetTrackKind: Tt,
          deltaFrames: $t.frame - oe.origStartFrame
        };
        Be.current = Ft, Se(Ft);
      } else if (oe.kind === "trim-in") {
        const Pt = oe.origStartFrame + Qt, $t = Je(Pt, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), It = Ya({
          edge: "in",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: oe.origStartFrame + oe.origDurationFrames,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: $t.frame,
          fps: de,
          minStartFrame: oe.minNeighborStartFrame
        });
        we($t.snapped ? It.clampedFrame : null);
        const Tt = {
          ...oe,
          currentStartFrame: It.nextStartFrame,
          currentDurationFrames: It.nextEndFrame - It.nextStartFrame,
          deltaFrames: It.nextStartFrame - oe.origStartFrame
        };
        Be.current = Tt, Se(Tt);
      } else {
        const Pt = oe.origStartFrame + oe.origDurationFrames, $t = Pt + Qt, It = Je($t, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), Tt = Ya({
          edge: "out",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: Pt,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: It.frame,
          fps: de,
          maxEndFrame: oe.maxNeighborEndFrame
        });
        we(It.snapped ? Tt.clampedFrame : null);
        const Ft = {
          ...oe,
          currentDurationFrames: Tt.nextEndFrame - Tt.nextStartFrame,
          deltaFrames: Tt.nextEndFrame - Pt
        };
        Be.current = Ft, Se(Ft);
      }
    }, xt = ms({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: U,
      onEndTransaction: () => {
        ne.current = null, H?.();
      },
      onMove: Ae,
      onAbort: () => {
        Be.current = null, Se(null), we(null);
      },
      onCommit: () => {
        const Ie = Be.current;
        if (Be.current = null, Se(null), we(null), !!Ie)
          if (Ie.kind === "move") {
            const oe = i.find(
              (Et) => Et.id === Ie.targetTrackId
            );
            oe && oe.kind !== Ie.sourceTrackKind ? $e(
              s === "zh-CN" ? `「${ps(Ie.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${Ie.sourceTrackKind} clip onto ${oe.kind} track`
            ) : oe && oe.locked ? We(oe) : z && (Ie.currentStartFrame !== Ie.origStartFrame || Ie.targetTrackId !== Ie.sourceTrackId) && z(
              Ie.clipId,
              Ie.targetTrackId,
              Rt(Ie.currentStartFrame, de)
            );
          } else Ie.kind === "trim-in" && K ? Ie.deltaFrames !== 0 && K(
            Ie.clipId,
            "in",
            Rt(Ie.deltaFrames, de)
          ) : Ie.kind === "trim-out" && K && Ie.deltaFrames !== 0 && K(
            Ie.clipId,
            "out",
            Rt(Ie.deltaFrames, de)
          );
      },
      onCommitError: (Ie) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", Ie), $e(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ne.current = xt;
  }, P = (c, F) => {
    const _ = F.timelineStart.value, O = Math.max(1, Bt(F, de)), ee = _ + O, M = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ge;
    if (M && M.width > 0) {
      const ht = Math.min(
        1,
        Math.max(0, (c.clientX - M.left) / M.width)
      );
      ge = Math.round(ht * je);
    } else
      ge = Math.round(_ + O / 2);
    const ze = Je(ge, {
      excludeClipId: F.id,
      laneWidthPx: M?.width
    }), ut = Xa(de);
    return O >= ut * 2 ? Math.min(ee - ut, Math.max(_ + ut, ze.frame)) : Math.min(ee - 1, Math.max(_ + 1, ze.frame));
  }, ve = (c, F, _) => {
    if (re === "blade") {
      if (c.stopPropagation(), We(F)) return;
      const O = _.timelineStart.value, ee = Math.max(1, Bt(_, de)), se = O + ee, M = Xa(de), ge = Fe && Fe.clipId === _.id ? Fe.frame : P(c, _);
      if (ee < M * 2 || ge - O < M || se - ge < M) {
        $e(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${M} 帧` : `Cannot split: both resulting segments must be at least ${M} frames`
        ), Z(null);
        return;
      }
      L ? L(_.id, ge) : (S(Rt(ge, de)), T(_.id)), Z(null);
      return;
    }
    g(_.id);
  }, Ve = (c, F, _) => {
    if (!k) return;
    const O = c.kind === "audio" ? "audio" : "video", ee = F ? i.find((M) => M.id === F) : (() => {
      const M = i.filter((ze) => ze.kind === O);
      return M.find((ze) => !ze.locked) ?? M[0];
    })();
    if (!ee) return;
    if (ee.kind !== O) {
      $e(
        s === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${ps(ee.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (We(ee)) return;
    k(ee.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: _ ?? o.value,
      durationFrames: Math.min(c.durationFrames, Math.round(de * 4)),
      mode: "insert"
    });
    const se = lt.get(ee.id);
    $e(
      s === "zh-CN" ? `已将素材插入到 ${se?.shortLabel ?? ee.name}` : `Inserted media onto ${se?.shortLabel ?? ee.name}`
    );
  }, Ht = (c, F) => {
    c.preventDefault();
    const _ = c.dataTransfer?.getData("application/x-ovs-media");
    if (_)
      try {
        const O = JSON.parse(_), ee = c.currentTarget.getBoundingClientRect(), se = ee.width > 0 ? Math.min(1, Math.max(0, (c.clientX - ee.left) / ee.width)) : 0, M = Math.round(se * je);
        Ve(O, F.id, M);
      } catch {
      }
  }, wt = r.useCallback(() => {
    const c = ie.current;
    if (!c || !q) {
      ie.current = null, Re(null);
      return;
    }
    const F = c.text.trim();
    if (!F) {
      ie.current = null, Re(null);
      return;
    }
    const _ = Math.max(0, Math.round(c.startFrame)), O = Math.max(_ + 1, Math.round(c.endFrame));
    ie.current = null, Re(null), q(c.trackId, c.clipId, {
      id: c.cueId,
      range: qa(
        Rt(_, de),
        Rt(O - _, de)
      ),
      text: F
    });
  }, [q, de]), St = r.useCallback(() => {
    ie.current = null, Re(null);
  }, []), Nt = (c) => {
    if (We(c) || !q) return;
    const F = c.clips[0];
    if (!F) return;
    const _ = Math.max(0, o.value), O = Math.max(12, Math.round(de * 2)), ee = `cue_custom_${Date.now().toString(36).slice(-5)}`, se = {
      id: ee,
      range: qa(
        Rt(_, de),
        Rt(O, de)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    q(c.id, F.id, se), y.current.open();
    const M = {
      trackId: c.id,
      clipId: F.id,
      cueId: ee,
      text: se.text,
      startFrame: _,
      endFrame: _ + O
    };
    ie.current = M, Re(M);
  }, Ot = f.filter(
    (c) => Ws(c, he)
  ), Wt = N.slice(-3).reverse(), Yt = Wt.length > 0 ? Wt.map((c) => ({
    id: c.id,
    name: qt[c.role].displayNameZh,
    color: qt[c.role].colorHex,
    text: c.summaryZh
  })) : Ot.map((c) => ({
    id: c.botId,
    name: c.displayNameZh,
    color: c.colorHex,
    text: c.actionBubbleZh
  })), Jt = (c) => Ot.find((F) => F.targetAnchor === c) ?? null, Za = (c) => {
    const F = Gn(c.id, 36), _ = F.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${_} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: F.map((O, ee) => {
          const se = Math.max(2, O * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: ee * 4 + 0.5,
              y: (14 - se) / 2,
              width: 2.5,
              height: se,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            ee
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${re === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": re,
      "data-snapping-enabled": w ? "true" : "false",
      "data-track-density": qe,
      style: {
        "--aio-track-row-height": `${Bs[qe]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Yt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Yt.map((c) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Qe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Qe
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
                  className: `aio-tool-btn ${re === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": re === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    be("select"), Z(null);
                  },
                  children: s === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${re === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": re === "blade",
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
                className: `aio-tool-btn ${w ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": w,
                title: "磁吸对齐开关 (N)",
                onClick: () => Me((c) => !c),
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
                disabled: pt || !u,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: v,
                children: s === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: pt || !u || !D,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: m,
                children: s === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: pt,
                onClick: Q,
                children: s === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: pt,
                onClick: E,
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
                disabled: !p || !Y,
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
                disabled: !d || !G,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => G?.(),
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
                onClick: () => ot((c) => !c),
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
                children: ia(o)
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
                max: mt,
                step: 1,
                value: o.value,
                onChange: (c) => S(Rt(Number(c.target.value), de))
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
                    className: `aio-density-btn ${qe === c.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${c.id}`,
                    "aria-pressed": qe === c.id,
                    title: `${s === "zh-CN" ? c.zh : c.en} (${c.px}px)`,
                    onClick: () => it(c.id),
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
                  disabled: I <= Zt,
                  onClick: () => gt((c) => ds(c, "out")),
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
                  min: Zt,
                  max: Kt,
                  step: ta,
                  value: I,
                  onChange: (c) => gt(Number(c.target.value))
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
                  disabled: I >= Kt,
                  onClick: () => gt((c) => ds(c, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(I * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Ce(1),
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
                onClick: () => J?.(),
                children: ae ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ue && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Ee.map((c) => {
            const F = Gt(c.label), _ = (c.durationFrames / Math.max(1, de)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (O) => {
                  O.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(c)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: F }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    _,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${c.mediaAssetId}`,
                      onClick: () => Ve(c),
                      children: s === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              c.mediaAssetId
            );
          }) })
        ] }),
        pt && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: s === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: at, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: I > 1 ? `${Math.round(I * 100)}%` : "100%" },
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
                      disabled: !W,
                      onClick: () => W?.(),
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
                      disabled: !$,
                      onClick: () => $?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: Le,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": mt,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: h,
                    children: [
                      Ne.map((c) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${c.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${c.pct}%` },
                          children: c.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: c.label })
                        },
                        c.frame
                      )),
                      pe !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, pe / Math.max(1, je) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Ye}%` },
                          title: ia(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const F = lt.get(c.id), _ = F?.anchor ?? `track:${c.id}`, O = F?.shortLabel ?? c.name, ee = Jt(_), se = me !== null && me.kind === "move" && me.targetTrackId === c.id && me.sourceTrackId !== c.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${se ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": _,
                    style: ee ? {
                      boxShadow: `inset 0 0 0 1.5px ${ee.colorHex}`,
                      background: `${ee.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: O }),
                          ee && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${_}`,
                              style: { background: ee.colorHex },
                              children: ee.displayNameZh.split(" ")[0]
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
                              onClick: () => Nt(c),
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
                              onClick: () => te(c.id),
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
                          onDragOver: (M) => M.preventDefault(),
                          onDrop: (M) => Ht(M, c),
                          onMouseLeave: () => {
                            Fe?.trackId === c.id && Z(null);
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
                            Ge.filter((M) => M.isDownbeat).map((M) => {
                              const ge = Math.min(
                                100,
                                M.frame / Math.max(1, je) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ge}%` },
                                  "aria-hidden": "true"
                                },
                                `${c.id}-${M.id}`
                              );
                            }),
                            pe !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, pe / Math.max(1, je) * 100)}%`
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
                                style: { left: `${Ye}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            c.kind === "subtitle" ? c.clips.flatMap(
                              (M) => M.subtitleCues.map((ge) => {
                                const ze = ge.range.startTime.value, ut = Math.max(1, ge.range.duration.value), ht = ze / Math.max(1, je) * 100, ft = Math.max(
                                  8,
                                  ut / Math.max(1, je) * 100
                                ), _t = De !== null && De.cueId === ge.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${_t ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${ge.id}`,
                                    style: {
                                      left: `${ht}%`,
                                      width: `${ft}%`,
                                      opacity: c.muted ? 0.45 : 1
                                    },
                                    onClick: () => g(M.id),
                                    onDoubleClick: (xe) => {
                                      if (xe.stopPropagation(), We(c)) return;
                                      y.current.open();
                                      const Ze = {
                                        trackId: c.id,
                                        clipId: M.id,
                                        cueId: ge.id,
                                        text: ge.text,
                                        startFrame: ze,
                                        endFrame: ze + ut
                                      };
                                      ie.current = Ze, Re(Ze);
                                    },
                                    children: _t ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (xe) => xe.stopPropagation(),
                                        onPointerDown: (xe) => xe.stopPropagation(),
                                        onBlur: (xe) => {
                                          const Ze = xe.relatedTarget, Ae = !!(Ze && xe.currentTarget.contains(Ze));
                                          y.current.handleBlur(
                                            Ae,
                                            wt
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
                                              value: De.text,
                                              onChange: (xe) => {
                                                const Ze = xe.target.value;
                                                Re((Ae) => {
                                                  const xt = Ae ? { ...Ae, text: Ze } : null;
                                                  return ie.current = xt, xt;
                                                });
                                              },
                                              onKeyDown: (xe) => {
                                                (xe.key === "Enter" || xe.key === "Escape") && (xe.preventDefault(), y.current.handleKeyDown(
                                                  xe.key,
                                                  wt,
                                                  St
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
                                              value: De.startFrame,
                                              onChange: (xe) => {
                                                const Ze = Number(xe.target.value);
                                                Re((Ae) => {
                                                  const xt = Ae ? { ...Ae, startFrame: Ze } : null;
                                                  return ie.current = xt, xt;
                                                });
                                              },
                                              onKeyDown: (xe) => {
                                                (xe.key === "Enter" || xe.key === "Escape") && (xe.preventDefault(), y.current.handleKeyDown(
                                                  xe.key,
                                                  wt,
                                                  St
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
                                              value: De.endFrame,
                                              onChange: (xe) => {
                                                const Ze = Number(xe.target.value);
                                                Re((Ae) => {
                                                  const xt = Ae ? { ...Ae, endFrame: Ze } : null;
                                                  return ie.current = xt, xt;
                                                });
                                              },
                                              onKeyDown: (xe) => {
                                                (xe.key === "Enter" || xe.key === "Escape") && (xe.preventDefault(), y.current.handleKeyDown(
                                                  xe.key,
                                                  wt,
                                                  St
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
                                                  wt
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
                                        children: ge.text
                                      }
                                    )
                                  },
                                  ge.id
                                );
                              })
                            ) : c.clips.map((M) => {
                              const ge = me?.clipId === M.id, ze = ge ? me.currentStartFrame : M.timelineStart.value, ut = ge ? me.currentDurationFrames : Math.max(1, Bt(M, de)), ht = ze / Math.max(1, je) * 100, ft = Math.max(
                                4,
                                ut / Math.max(1, je) * 100
                              ), _t = M.id === u, xe = `clip:${M.id}`, Ze = Jt(xe);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": _t,
                                  "data-testid": `timeline-clip-${M.id}`,
                                  "data-clip-start-frame": ze,
                                  "data-clip-duration-frames": ut,
                                  "data-ovs-target": xe,
                                  className: `timeline-clip ${fi(c.kind)} ${_t ? "clip-selected" : ""} ${ge ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${ht}%`,
                                    width: `${ft}%`,
                                    opacity: c.muted ? 0.45 : 1,
                                    ...Ze ? {
                                      borderColor: Ze.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ze.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Ae) => j(Ae, "move", c, M),
                                  onMouseMove: (Ae) => {
                                    if (re !== "blade" || c.locked) return;
                                    const xt = P(Ae, M);
                                    Z({
                                      trackId: c.id,
                                      clipId: M.id,
                                      frame: xt
                                    });
                                  },
                                  onClick: (Ae) => ve(Ae, c, M),
                                  onKeyDown: (Ae) => {
                                    (Ae.key === "Enter" || Ae.key === " ") && (Ae.preventDefault(), g(M.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${M.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Ae) => j(Ae, "trim-in", c, M)
                                      }
                                    ),
                                    M.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${M.id}`,
                                        title: `入场转场 · ${M.transitionIn.presetId} (${M.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          M.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: M.name }),
                                      M.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${M.id}`,
                                          title: `公式与架构动效 · ${M.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      M.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${M.id}`,
                                          title: `3D 动效 · ${M.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!M.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${M.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Ze && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${M.id}`,
                                          style: { background: Ze.colorHex },
                                          children: Ze.displayNameZh
                                        }
                                      )
                                    ] }),
                                    c.kind === "audio" && Za(M),
                                    M.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${M.id}`,
                                        title: `出场转场 · ${M.transitionOut.presetId} (${M.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          M.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    ge && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: vi(me.deltaFrames, de)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${M.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Ae) => j(Ae, "trim-out", c, M)
                                      }
                                    )
                                  ]
                                },
                                M.id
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
const gi = {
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
function Ni(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Us({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: u = [],
  activeCompareCandidateId: f,
  onSelectOption: N,
  onFreeformReply: p,
  onToggleSplitComparePatch: d,
  onToggleAutoApprovePolicy: x,
  onRollbackConflictAudit: b
}) {
  const [g, S] = r.useState(""), [T, L] = r.useState({}), z = gi[a.triggerKind], K = i ?? on, D = [...a.options].sort(($, k) => $.recommended && !k.recommended ? -1 : !$.recommended && k.recommended ? 1 : 0), B = s ? Math.round(
    s.steps.reduce(($, k) => {
      const q = T[k.stepId], Y = q?.enabledByUser ?? k.enabledByUser, G = !!q?.downgradeToLocal;
      return !Y || G || k.routeTier !== "external_paid_hero" ? $ : $ + k.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, E = ($) => {
    $.preventDefault();
    const k = g.trim();
    k && (p(a, k), S(""));
  }, R = n?.candidates[0] ?? null, A = Gt(a.pausedNodeId), te = new Set(u), W = (o ?? []).filter(
    ($) => !te.has($.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${z.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": z.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? z.badgeZh : z.badgeEn }),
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
                    (B ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map(($) => {
                const k = T[$.stepId], q = k?.enabledByUser ?? $.enabledByUser, Y = !!k?.downgradeToLocal, G = Ni($, Y);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${$.stepId}`,
                    "data-route-tier": Y ? "local_zero_cost" : $.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: q,
                            onChange: (U) => L((H) => ({
                              ...H,
                              [$.stepId]: {
                                ...H[$.stepId],
                                enabledByUser: U.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: $.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${G.cls}`, children: G.label }),
                        $.routeTier === "external_paid_hero" && !Y && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${$.stepId}`,
                            onClick: () => L((U) => ({
                              ...U,
                              [$.stepId]: {
                                ...U[$.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  $.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: n.failingQcItemsZh.map(($) => /* @__PURE__ */ e.jsx("li", { children: $ }, $)) })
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
                      className: `btn btn-secondary btn-compact ${f === R.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => d(
                        R.candidateId,
                        R.patchPayload
                      ),
                      children: f === R.candidateId ? "退出分屏对比" : "分屏对比"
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
                ].map(($) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: $.label }),
                    /* @__PURE__ */ e.jsx("span", { children: $.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${$.val}%` }
                    }
                  ) })
                ] }, $.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map(($, k) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${$.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      k + 1,
                      " ",
                      $.origin === "hybrid_merged" ? "融合最优" : $.authorBotIds.map((q) => Gt(q)).join(" + "),
                      " · ",
                      $.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      $.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                $.candidateId
              )) }),
              x && /* @__PURE__ */ e.jsx(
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
                        onChange: ($) => x($.target.checked)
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
              W.length > 0 && b && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: W.slice(-2).map(($, k) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  k + 1,
                  " · ",
                  $.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${$.auditId}`,
                    onClick: () => b($.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, $.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: D.map(($) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${$.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${$.optionId}`,
            "data-action-type": $.actionType,
            onClick: () => N(a, $, T),
            children: $.labelZh
          },
          $.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: E, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: g,
              onChange: ($) => S($.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function yi(t) {
  const a = t.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(a) || a !== t || t.includes("\\")))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function Xt(t, a = 0) {
  if (a >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const s = new Uint8Array(t.length), n = new Int32Array(t.length), i = [];
  for (let d = 0; d < t.length; d++)
    t[d] === "\\" && /[\\`*_[\]()]/.test(t[d + 1] ?? "") ? s[++d] = 1 : t[d] === "(" ? i.push(d) : t[d] === ")" && i.length && (n[i.pop()] = d);
  const o = new Int32Array(t.length + 1), u = new Int32Array(t.length + 1), f = new Int32Array(t.length + 1);
  for (let d = t.length - 1; d >= 0; d--)
    o[d] = t[d] === "`" ? d : o[d + 1], u[d] = !s[d] && t[d] === "*" ? d : u[d + 1], f[d] = !s[d] && t[d] === "]" ? d : f[d + 1];
  const N = [];
  let p = 0;
  for (let d = 0; d < t.length; d++) {
    let x, b;
    if (s[d + 1])
      b = d + 1, x = t[b];
    else if (t[d] === "`" && o[d + 1] > d + 1)
      b = o[d + 1], x = /* @__PURE__ */ e.jsx("code", { children: t.slice(d + 1, b) }, d);
    else if (t[d] === "[") {
      const g = f[d + 1];
      if (g <= d + 1 || t[g + 1] !== "(" || (b = n[g + 1], b <= g + 2)) continue;
      const S = yi(t.slice(g + 2, b)), T = Xt(t.slice(d + 1, g), a + 1);
      x = S ? /* @__PURE__ */ e.jsx("a", { href: S, target: "_blank", rel: "noopener noreferrer", children: T }, d) : /* @__PURE__ */ e.jsx(r.Fragment, { children: T }, d);
    } else if (t[d] === "*") {
      const g = t[d + 1] === "*", S = d + (g ? 2 : 1), T = u[S] ?? 0;
      if (T <= S || g && t[T + 1] !== "*") continue;
      const L = Xt(t.slice(S, T), a + 1);
      b = T + (g ? 1 : 0), x = g ? /* @__PURE__ */ e.jsx("strong", { children: L }, d) : /* @__PURE__ */ e.jsx("em", { children: L }, d);
    } else continue;
    N.push(t.slice(p, d), x), p = b + 1, d = b;
  }
  return N.push(t.slice(p)), N;
}
const Vs = /^\s*```/, Zs = /^\s*(#{1,6})\s+(.+)$/, Pa = /^\s*([-*]|(\d+)\.)\s+(.+)$/, sa = /^\s*>\s?/, hs = (t) => Vs.test(t) || Zs.test(t) || Pa.test(t) || sa.test(t);
function za(t) {
  const a = t.trim(), s = [];
  let n = 0;
  for (let i = 0; i < a.length; i++)
    a[i] === "\\" ? i++ : a[i] === "|" && (i > 0 && s.push(a.slice(n, i).trim()), n = i + 1);
  return n < a.length && s.push(a.slice(n).trim()), s;
}
function ji(t, a) {
  if (!t.includes("|") || !a?.includes("-")) return;
  const s = za(t), n = za(a);
  if (!s.length || s.length !== n.length || !n.every((o) => /^:?-+:?$/.test(o))) return;
  const i = n.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const bs = (t) => Xt(t.replace(/\\\\|\\\|/g, (a) => a === "\\|" ? "|" : a));
function fs(t) {
  return t.map((a, s) => /* @__PURE__ */ e.jsxs(r.Fragment, { children: [
    s > 0 && /* @__PURE__ */ e.jsx("br", {}),
    Xt(a)
  ] }, s));
}
function ki({ text: t }) {
  const a = t.split(/\r\n?|\n/), s = [];
  let n = 0;
  for (; n < a.length; ) {
    const i = n, o = a[n++];
    if (!o.trim()) continue;
    const u = o.match(Zs), f = o.match(Pa), N = ji(o, a[n]);
    if (Vs.test(o)) {
      const p = [];
      for (; n < a.length && !/^\s*```\s*$/.test(a[n]); ) p.push(a[n++]);
      n < a.length && n++, s.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: p.join(`
`) }) }, i));
    } else if (u) {
      const p = u[1].length === 1 ? "h1" : u[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ e.jsx(p, { children: Xt(u[2]) }, i));
    } else if (f) {
      const p = f[2] !== void 0, d = [f[3]];
      for (; ; ) {
        const b = a[n]?.match(Pa);
        if (!b || p !== (b[2] !== void 0)) break;
        d.push(b[3]), n++;
      }
      const x = p ? "ol" : "ul";
      s.push(/* @__PURE__ */ e.jsx(x, { start: p ? Number(f[2]) : void 0, children: d.map((b, g) => /* @__PURE__ */ e.jsx("li", { children: Xt(b) }, g)) }, i));
    } else if (sa.test(o)) {
      const p = [o.replace(sa, "")];
      for (; n < a.length && sa.test(a[n]); ) p.push(a[n++].replace(sa, ""));
      s.push(/* @__PURE__ */ e.jsx("blockquote", { children: fs(p) }, i));
    } else if (N) {
      n++;
      const p = [];
      for (; n < a.length && a[n].trim() && !hs(a[n]); )
        p.push(za(a[n++]));
      s.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: N.cells.map((d, x) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: N.align[x] }, children: bs(d) }, x)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: p.map((d, x) => /* @__PURE__ */ e.jsx("tr", { children: N.cells.map((b, g) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: N.align[g] }, children: bs(d[g] ?? "") }, g)) }, x)) })
      ] }) }, i));
    } else {
      const p = [o];
      for (; n < a.length && a[n].trim() && !hs(a[n]); ) p.push(a[n++]);
      s.push(/* @__PURE__ */ e.jsx("p", { children: fs(p) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function Ci(t) {
  return t.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function wi(t, a) {
  if (!(t === void 0 || a === void 0 || !Number.isFinite(t) || !Number.isFinite(a) || t < 0 || a < t))
    return Math.floor((a - t) / 1e3);
}
function Si({ messageId: t, steps: a, live: s }) {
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
function Ii(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && s.set(o.label, (s.get(o.label) ?? 0) + 1);
  const i = [Array.from(s, ([o, u]) => u > 1 ? `${o} ×${u}` : o).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const Mi = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], _i = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Ti(t) {
  return qt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Ei(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function go({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: u = null,
  guardrailMessage: f,
  permissionMode: N = "ask_before_generating",
  budgetGuard: p = Ms,
  costLedger: d = [],
  activeExecutionPlan: x = null,
  pendingNeedsMeCards: b = [],
  conflictSessions: g = [],
  autoApprovePolicy: S,
  conflictAuditLog: T = [],
  rolledBackAuditIds: L = [],
  initialCostLedgerOpen: z = !1,
  roomTitle: K = null,
  roomMode: D = "local_builtin_studio",
  orcaConnected: B = !1,
  discoveredBots: E,
  defaultResponderBotId: R = "director-bot",
  roomMessages: A = [],
  harnessManifest: te,
  continueInOrcaNote: W = null,
  orcaDispatchFeedback: $,
  queuedFollowUps: k = [],
  nativeFollowUp: q = !1,
  canRetryOrcaReply: Y,
  onRetryOrcaReply: G,
  canUndoChatActions: U,
  onUndoChatActions: H,
  onAdoptChatActions: V,
  initialTeamMenuOpen: X = !1,
  initialMoreMenuOpen: ae = !1,
  initialMembersPopoverOpen: J = !1,
  onSetDefaultResponderBotId: re,
  onOpenManageBotsDrawer: be,
  onOpenImportOrcaGroupWizard: w,
  onOpenCreateTeamTemplateWizard: Me,
  onContinueInOrca: I,
  onRetryOrcaDispatch: Ce,
  onPickAttachments: ue,
  onDropAttachments: Pe,
  onSendRoomMessage: qe,
  onInterruptTurn: it,
  onQueueFollowUp: ye,
  onRunFourBotDemo: Ue,
  onSendInstruction: ot,
  onAcceptPatch: Fe,
  onRetryPatch: Z,
  onRejectPatch: pe,
  onToggleComparePatch: we,
  onPromoteTakeProposal: me,
  onChangePermissionMode: Se,
  onUpdateBudgetCap: De,
  onSelectNeedsMeOption: Re,
  onFreeformNeedsMeReply: Qe,
  onToggleSplitCompareCandidate: et,
  onToggleAutoApprovePolicy: tt,
  onRollbackConflictAudit: rt,
  shotRoutingPreview: Le = null,
  onOpenModelSettings: at
}) {
  const [Xe, _e] = r.useState(""), [Ke, Te] = r.useState(X), [Be, ie] = r.useState(ae), [y, ne] = r.useState(
    J
  ), [le, he] = r.useState(z), [$e, de] = r.useState([]), [mt, je] = r.useState(null), [At, pt] = r.useState(!1), [lt, Ge] = r.useState(!1), [He, Ee] = r.useState(!1), [Ne, Ye] = r.useState(), [st, kt] = r.useState(-1), [gt, Ct] = r.useState([]), dt = r.useRef(), [Je, ct] = r.useState({}), We = r.useRef(null), v = r.useRef(null), m = r.useRef(null), Q = r.useRef(null), fe = r.useRef(!0), h = r.useRef(0), j = A.some((l) => l.turnTrace?.state === "working"), [P, ve] = r.useState(Date.now), Ve = r.useRef(null), Ht = r.useRef(null), wt = Is(d);
  r.useEffect(() => {
    const l = Q.current;
    l && fe.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [A]), r.useEffect(() => {
    if (!j) return;
    ve(Date.now());
    const l = setInterval(() => ve(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [j]);
  const St = E?.filter((l) => l.origin === "orca_real_bot") ?? [], Nt = D === "orca_linked_group" ? St.filter(Ja) : [], Ot = Nt.length > 0 ? Nt : rn(R), Wt = Ne?.query ?? "", Yt = Nt.filter(({ displayName: l }) => l.toLowerCase().includes(Wt)), Jt = /* @__PURE__ */ new Set([...gt, ...[...A].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), c = [
    ...ln.some((l) => l.includes(Wt)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Jt).flatMap((l) => Yt.filter(({ botId: C }) => C === l))
  ], F = Yt.filter(({ botId: l }) => !Jt.has(l)), _ = [...c, ...F], O = !!(Ne && _.length);
  r.useEffect(() => {
    if (dt.current === void 0 || !Ve.current) return;
    const l = dt.current;
    dt.current = void 0, Ve.current.focus(), Ve.current.setSelectionRange(l, l);
  }, [Xe]);
  const ee = Nt.filter((l) => !l.paused).length, se = Nt.length > 0 ? "orca_linked_group" : "local_builtin_studio", M = se === "local_builtin_studio" && St.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    St.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: w, children: "导入已有团队" })
  ] }), ge = Ot.find((l) => l.botId === R) ?? Ot[0] ?? null, ze = te ?? dn({
    roomMode: se,
    orcaConnected: B,
    linkedBotCount: ee
  }), ut = [...A].reverse().find(
    (l) => l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), ht = () => {
    Te(!1), ie(!1), ne(!1);
  }, ft = () => {
    Ye(void 0), Ge(!1), Ee(!1), he(!1);
  }, _t = Ke || Be || y || O || lt || He || le;
  r.useEffect(() => {
    if (!_t) return;
    const l = (ce) => {
      ce.key === "Escape" && (ht(), ft());
    }, C = (ce) => {
      const ke = ce.target;
      if (ke instanceof Node) {
        if (!We.current?.contains(ke)) {
          ht(), ft();
          return;
        }
        v.current?.contains(ke) || ht(), m.current?.contains(ke) || ft();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", C), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", C);
    };
  }, [_t]);
  const xe = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, Ze = (l, C) => {
    const ce = l.slice(0, C), ke = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(ce), nt = ke?.[1]?.toLowerCase();
    if (nt === void 0 || nt.includes(" ") && !Nt.some(({ displayName: da }) => da.toLowerCase().startsWith(nt))) {
      Ye(void 0);
      return;
    }
    const bt = C - (ke?.[1]?.length ?? 0) - 1, Dt = l[bt - 1];
    if (Dt && /[._%+@-]/.test(Dt)) {
      Ye(void 0);
      return;
    }
    Ne?.start === bt && Ne.end === C && Ne.query === nt || (Ye({ start: bt, end: C, query: nt }), kt(-1), Ee(!1), he(!1));
  }, Ae = (l, C) => {
    _e(l), l.startsWith("/") ? (Ge(!0), Ye(void 0), Ee(!1), he(!1)) : (Ge(!1), Ze(l, C));
  }, xt = async (l) => {
    je(null);
    try {
      const C = await l();
      de((ce) => [...new Map(
        [...ce, ...C].map((ke) => [ke.filePath, ke])
      ).values()].slice(0, 16));
    } catch (C) {
      je(C instanceof Error ? C.message : String(C));
    }
  }, Ie = (l) => xt(
    async () => l.map((C) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: un(C.name),
      filePath: C.name,
      displayName: C.name,
      ...C.type ? { mimeType: C.type } : {},
      sizeBytes: C.size
    }))
  ), oe = (l) => {
    l.preventDefault(), pt(!1);
    const C = Array.from(l.dataTransfer.files);
    C.length && (Pe ? xt(() => Pe(C)) : Ie(C));
  }, Et = (l = !1) => {
    const C = Xe.trim();
    if (!(!C && $e.length === 0)) {
      if (l && !q && ye) {
        ye(C), _e(""), Ve.current && (Ve.current.style.height = "auto");
        return;
      }
      qe ? qe({
        content: C,
        ...$e.length > 0 ? { attachments: $e } : {}
      }) : ot(C), _e(""), de([]), ft(), Ve.current && (Ve.current.style.height = "auto");
    }
  }, Qt = (l) => {
    l.preventDefault(), Et(!1);
  }, Pt = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (O) {
        if (l.key === "Escape") {
          l.preventDefault(), Ye(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const C = _.length, ce = st < 0 ? l.key === "ArrowDown" ? 0 : C - 1 : (st + (l.key === "ArrowDown" ? 1 : -1) + C) % C;
          kt(ce), document.getElementById(`mention-option-${_[ce]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const C = _[Math.max(st, 0)];
          C && $t(C);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), Et(!!ut));
    }
  }, $t = (l) => {
    if (!Ne) return;
    const C = `@${l.displayName} `, ce = Xe.slice(Ne.end).replace(/^ +/, "");
    dt.current = Ne.start + C.length, _e(Xe.slice(0, Ne.start) + C + ce), l.botId !== "everyone" && Ct((ke) => [l.botId, ...ke.filter((nt) => nt !== l.botId)]), Ye(void 0);
  }, It = (l) => {
    ct((C) => ({
      ...C,
      [l]: !C[l]
    }));
  }, Tt = () => {
    Se?.(N === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, Ft = ge ? ge.displayName : "分镜导演", ea = ze.mcpServers[0], ra = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ga = se === "orca_linked_group" ? `${ee} 位真实 Bot 已连接 · 默认负责人：${Ft}` : `本地协作模式 · 默认负责人：${Ft}（连接 Orca 后可切换真实团队）`, la = new Set(L), zt = [...T].reverse().find((l) => !la.has(l.auditId)), Na = n.length > 0 || i.length > 0, Ka = A.length > 0 || b.length > 0 || !!(Le && Le.length > 0) || !!(zt && rt), ya = `$${wt.toFixed(2)}/$${Ei(
    p.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: We,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": se,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: v,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ee > 0 && B ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ee > 0 && B ? "green" : "muted",
                    title: ga,
                    "aria-label": ga
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: ra, children: ra }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": y,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Ft}）`,
                    onClick: () => {
                      const l = !y;
                      ht(), ne(l);
                    },
                    children: [
                      se === "local_builtin_studio" ? "内置预览 · " : "",
                      Ot.length,
                      " 人"
                    ]
                  }
                ),
                b.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      b.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Ke ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Ke,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !Ke;
                      ht(), Te(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Be ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Be,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !Be;
                      ht(), ie(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              y && /* @__PURE__ */ e.jsxs(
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
                        Ft,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: se === "orca_linked_group" ? `${ee} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Ot.map((l) => {
                      const C = l.botId === ge?.botId, ce = B && l.origin === "orca_real_bot" && Ja(l) && !l.paused, ke = ce ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${C ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(C),
                          "data-online-dot": ce ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${ke}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : ce ? "在线" : "待命"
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
                                  re?.(l.botId), ne(!1);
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
              Ke && /* @__PURE__ */ e.jsxs(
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
                          Te(!1), w?.();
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
                          Te(!1), Me?.();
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
                          Te(!1), be?.();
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
                          Te(!1), I?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    ea && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ea.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: ea.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Be && /* @__PURE__ */ e.jsxs(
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
                          ie(!1), Ue("brand-15s-flagship");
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
                          ie(!1), Ue("tech-unboxing-15s");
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
                          ie(!1), Ue("mood-color-demo");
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
                          ie(!1), ft(), he((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          ya,
                          "）"
                        ]
                      }
                    ),
                    at && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          ie(!1), at();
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
        M,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: Q,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? fe.current = !0 : l.scrollTop < h.current && (fe.current = !1), h.current = l.scrollTop;
            },
            onClick: ht,
            children: [
              W && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: W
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
              f && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: f
                }
              ),
              !Ka && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                M,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Mi.map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      qe ? qe({ content: l }) : ot(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              A.map((l) => {
                const C = l.turnTrace, ce = C?.actionExecution, ke = $?.[l.messageId], nt = !!Je[l.messageId], bt = C?.state === "working", Dt = C?.activitySteps?.length ? C.activitySteps : C ? Ci(C) : [], da = [...Dt].reverse().find((vt) => vt.kind === "tool" && vt.state === "running"), Ga = [...Dt].reverse().find((vt) => vt.kind === "assistant_note"), ca = bt && C.agentStatusDetail === "waiting_approval", ja = wi(C?.startedAtMs, bt ? Math.max(P, C.startedAtMs ?? 0) : C?.completedAtMs), Xs = ca ? "等待确认中" : da ? `正在执行：${da.label}` : "思考中", Ys = !bt || l.content !== Ga?.label && l.content !== Ga?.detail && !(C.orcaChatId && Dt.length && l.content.startsWith("已发送给「"));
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
                            children: _i[C.state]
                          }
                        )
                      ] }),
                      bt && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${l.messageId}`, title: C.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Xs,
                        Dt.length > 0 && ` · ${Dt.length} 步`,
                        ja !== void 0 && ` · ${ja}s`
                      ] }),
                      Dt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !bt && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${l.messageId}`,
                            "aria-expanded": nt,
                            onClick: () => It(l.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: nt ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: Ii(Dt, ja) })
                            ]
                          }
                        ),
                        (bt || nt) && /* @__PURE__ */ e.jsx(Si, { messageId: l.messageId, steps: Dt, live: bt })
                      ] }),
                      Ys && (C?.state === "done" && l.senderType === "bot" ? /* @__PURE__ */ e.jsx(ki, { text: l.content }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: l.content })),
                      ce && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: ce.summaryZh }),
                        ce.status === "applied" && U?.(ce.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => H?.(l.messageId), children: "撤销" }),
                        ce.status === "proposed" && ce.pendingActions?.some((vt) => vt.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => V?.(l.messageId), children: "采纳到时间轴" }),
                        ce.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { title: ce.warnings?.join(`
`), children: [
                          "已跳过 ",
                          ce.skippedCount,
                          " 项"
                        ] }),
                        ce.pendingActions?.map((vt, Js) => vt.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          vt.prompt
                        ] }, Js))
                      ] }),
                      l.senderType === "system" && l.content === cn && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: w,
                          children: "导入已有团队"
                        }
                      ),
                      C?.orcaChatId && (C.state === "blocked" || ca) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        ca && /* @__PURE__ */ e.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        C.state === "blocked" && Y?.(l.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => G?.(l.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => I?.({
                          botId: l.senderId,
                          chatId: C.orcaChatId,
                          environment: C.orcaChatEnvironment
                        }), children: ca ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      ke && /* @__PURE__ */ e.jsxs("div", { role: "error" in ke ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in ke ? `未能派单到 Orca：${ke.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${ke.messageId}`,
                        "error" in ke && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Ce?.(l), children: "重试" }),
                        "error" in ke && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => I?.(),
                            children: "在 Orca 中查看"
                          }
                        )
                      ] }),
                      l.attachments && l.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: l.attachments.map((vt) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        vt.displayName
                      ] }, vt.attachmentId)) }),
                      C?.thinkingSummary && !bt && /* @__PURE__ */ e.jsxs(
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
                          children: C.artifactLinks.map((vt) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            vt.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            vt.labelZh
                          ] }, vt.artifactId))
                        }
                      ),
                      C && !C.orcaChatId && (C.state === "working" || C.state === "thinking" || C.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${l.messageId}`,
                          onClick: () => it?.(l.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  l.messageId
                );
              }),
              Le && Le.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Le.reduce((l, C) => l + C.estimatedCostUsd, 0).toFixed(2),
                        Le.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Le.map((l, C) => {
                      const ce = l.chosenChannel === "local_motion_graphic_ae";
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
                                className: ce ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: ce ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((ke) => Gt(ke)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              b.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: b.map((l) => {
                const C = l.conflictId ? g.find(
                  (ke) => ke.conflictId === l.conflictId
                ) ?? null : null, ce = (l.planId && x?.planId === l.planId, x);
                return /* @__PURE__ */ e.jsx(
                  Us,
                  {
                    locale: t,
                    card: l,
                    activePlan: ce,
                    conflictSession: C,
                    autoApprovePolicy: S,
                    conflictAuditLog: T,
                    rolledBackAuditIds: L,
                    activeCompareCandidateId: u,
                    onSelectOption: (ke, nt, bt) => Re?.(ke, nt, bt),
                    onFreeformReply: (ke, nt) => Qe?.(ke, nt),
                    onToggleSplitComparePatch: et,
                    onToggleAutoApprovePolicy: tt,
                    onRollbackConflictAudit: rt
                  },
                  l.decisionId
                );
              }) }),
              zt && rt && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      zt.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      zt.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => rt(zt.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Ka && Na && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((l) => {
                    const C = Ti(l.authorBotId), ce = o === l.patchId;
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
                                onClick: () => Fe(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${ce ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => we(l.patchId),
                                children: ce ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => Z(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => pe(l.patchId),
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
                        borderLeftColor: qt["director-bot"].colorHex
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
                              children: qt["director-bot"].displayNameZh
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
                            onClick: () => me(l.clipId, l.takeId),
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
            className: `ovs-composer-dock${At ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Qt,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), pt(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && pt(!1);
            },
            onDrop: oe,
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
                        ya
                      ] })
                    ] }),
                    De && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${p.runCostCapUsd === l.run ? "aio-btn-active" : ""}`,
                          onClick: () => De(l.run, l.proj),
                          children: l.label
                        },
                        l.label
                      )),
                      at && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: at,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: d.slice(-6).map((l) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Gt(l.stepId),
                        " ·",
                        " ",
                        Gt(l.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (l.actualCostUsd ?? l.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, l.entryId)) })
                  ]
                }
              ),
              !ue && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: Ht,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    Ie(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              mt && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                mt
              ] }),
              O && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", c], ["BOTS", F]].map(([l, C]) => C.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: l }),
                    C.map((ce, ke) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${ce.botId}`,
                        "data-testid": `mention-option-${ce.botId}`,
                        "aria-selected": _[Math.max(st, 0)]?.botId === ce.botId,
                        onMouseDown: (nt) => nt.preventDefault(),
                        onClick: () => $t(ce),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ke % 3}`, children: ce.botId === "everyone" ? "👥" : ce.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: ce.displayName }),
                          ce.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      ce.botId
                    ))
                  ] }, l))
                }
              ),
              lt && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: ze.slashCommands.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        _e(`${l.command} `), Ge(!1);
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
              He && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: ze.installedSkills.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${l.skillId}`,
                      onClick: () => {
                        _e(l.triggerPromptZh), Ee(!1);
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
                $e.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: $e.map((l) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => de(
                                (C) => C.filter(
                                  (ce) => ce.attachmentId !== l.attachmentId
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
                k.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      k.length,
                      "）：",
                      k[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: Ve,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Ft}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Xe,
                    "aria-autocomplete": "list",
                    "aria-controls": O ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": O && st >= 0 ? `mention-option-${_[st]?.botId}` : void 0,
                    onChange: (l) => {
                      Ae(l.target.value, l.target.selectionStart), xe(l.target);
                    },
                    onSelect: (l) => {
                      const C = l.currentTarget;
                      C.selectionStart === C.selectionEnd && !C.value.startsWith("/") ? Ze(C.value, C.selectionStart) : Ye(void 0);
                    },
                    onKeyDown: Pt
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
                              ft(), ue ? xt(ue) : Ht.current?.click();
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${O ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const l = Ve.current;
                              if (!l || (l.focus(), O)) return;
                              ft();
                              const { selectionStart: C, selectionEnd: ce } = l, ke = Xe.slice(0, C), nt = ke + (ke && !/[\s\p{P}]$/u.test(ke) ? " @" : "@"), bt = nt + Xe.slice(ce);
                              dt.current = nt.length, _e(bt), Ze(bt, nt.length);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${lt ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const l = !lt;
                              ft(), Ge(l);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${He ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const l = !He;
                              ft(), Ee(l);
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
                            className: `ovs-composer-pill-btn ${N === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": N,
                            "aria-pressed": N === "generate_without_asking",
                            title: N === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: Tt,
                            children: N === "plan_only" ? "仅计划" : N === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        Se && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "ovs-composer-pill-btn",
                            "aria-pressed": N === "plan_only",
                            onClick: () => Se(N === "plan_only" ? "ask_before_generating" : "plan_only"),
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
                              ft(), he(l);
                            },
                            children: ya
                          }
                        ),
                        ut ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => it?.(ut.messageId),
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
                              onClick: () => Et(!0),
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
function $i(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function xs(t, a, s, n, i, o, u, f, N) {
  const p = $i(t) ? t.mediaRef.uri : void 0, d = t?.mediaRef.kind === "image", x = p ? u?.[p] : void 0, [b, g] = r.useState(), S = x ?? (b?.uri === p && b?.projectFilePath === N ? b?.url : void 0), [T, L] = r.useState(), z = r.useRef(null), K = t ? Oe(t.sourceRange.startTime) + Math.min(Math.max(0, Oe(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, D = r.useRef({ sourceTime: K, playing: s, muted: n });
  return D.current = { sourceTime: K, playing: s, muted: n }, r.useEffect(() => {
    if (!p || x || !f) return;
    let B = !0;
    return f(p).then((E) => {
      B && g({ uri: p, url: E, projectFilePath: N });
    }).catch(() => {
    }), () => {
      B = !1;
    };
  }, [p, x, f, N]), r.useEffect(() => {
    if (!S || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(S)) return;
    const B = document.createElement("canvas");
    B.width = i, B.height = o;
    const E = B.getContext("2d", { willReadFrequently: !0 });
    if (!E) return;
    const R = (k, q, Y) => {
      if (!q || !Y) return;
      const G = Math.min(i / q, o / Y);
      E.fillStyle = "#000", E.fillRect(0, 0, i, o), E.drawImage(k, (i - q * G) / 2, (o - Y * G) / 2, q * G, Y * G), L({ url: S, frame: E.getImageData(0, 0, i, o) });
    };
    if (d) {
      const k = new Image();
      return k.crossOrigin = "anonymous", k.onload = () => R(k, k.naturalWidth, k.naturalHeight), k.src = S, () => {
        k.onload = null, k.removeAttribute("src");
      };
    }
    const A = document.createElement("video");
    z.current = A, A.playsInline = !0, A.crossOrigin = "anonymous", A.preload = "auto";
    let te;
    const W = () => {
      !A.seeking && A.readyState >= 2 && R(A, A.videoWidth, A.videoHeight);
    }, $ = () => {
      z.current === A && (W(), te = A.requestVideoFrameCallback($));
    };
    return A.onloadedmetadata = () => vs(A, D.current, !0), A.onloadeddata = W, A.onseeked = W, A.requestVideoFrameCallback ? te = A.requestVideoFrameCallback($) : A.ontimeupdate = W, A.src = S, () => {
      z.current = null, te !== void 0 && A.cancelVideoFrameCallback(te), A.pause(), A.onloadedmetadata = A.onloadeddata = A.onseeked = A.ontimeupdate = null, A.removeAttribute("src"), A.load();
    };
  }, [S, d, i, o]), r.useEffect(() => {
    z.current && vs(z.current, D.current);
  }, [S, t?.id, K, s, n]), T?.url === S ? T?.frame : void 0;
}
function vs(t, { sourceTime: a, playing: s, muted: n }, i = !1) {
  if (t.muted = n, s || t.pause(), !t.readyState) return;
  const o = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (s && !i ? 0.15 : 2e-3) && (t.currentTime = o), s && t.paused && t.play().catch(() => {
  });
}
const Ua = 0.25, Va = 4, Ea = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], gs = [0.5, 1, 1.5, 2, 3], yt = 480, jt = 270;
function Ns(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(Ua, Math.min(Va, t));
  return Math.round(a * 100) / 100;
}
function ys(t, a) {
  if (a === "in")
    return Ea.find((n) => n > t + 1e-4) ?? Va;
  for (let s = Ea.length - 1; s >= 0; s -= 1) {
    const n = Ea[s];
    if (n < t - 1e-4)
      return n;
  }
  return Ua;
}
function Fi(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function $a(t, a) {
  const s = fa(t.rate), n = fa(a);
  return s.num === n.num && s.den === n.den ? t.value : Ss(t, a, "nearest").value;
}
function Di(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, $a(a, n)), o = t.filter((p) => p.kind === "subtitle");
  if (o.length === 0) return [];
  const u = o.some((p) => p.solo), f = o.filter(
    (p) => !p.muted && (!u || p.solo)
  ), N = [];
  for (const p of f)
    for (const d of p.clips)
      if (d.enabled)
        for (const x of d.subtitleCues) {
          if (!x.text || x.text.trim().length === 0) continue;
          const b = Math.max(0, $a(x.range.startTime, n)), g = Math.max(1, $a(x.range.duration, n)), S = b + g;
          b <= i && i < S && N.push(x);
        }
  return N;
}
function Ri(t, a, s) {
  const n = Math.max(0, Oe(s));
  let i = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || g.muted)) {
      for (const S of g.clips) {
        if (!S.enabled) continue;
        const T = Oe(S.timelineStart), L = T + Math.max(0.04, Oe(S.sourceRange.duration));
        if (n >= T - 1e-4 && n <= L + 1e-4) {
          if (S.transitionIn || S.transitionOut) {
            i = S;
            break;
          }
          i || (i = S);
        }
      }
      if (i && (i.transitionIn || i.transitionOut))
        break;
    }
  if (i || (i = a), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const o = Oe(i.timelineStart), u = Math.max(0.04, Oe(i.sourceRange.duration)), f = o + u;
  if (n < o - 1e-4 || n > f + 1e-4)
    return null;
  const N = t.tracks.find(
    (g) => g.clips.some((S) => S.id === i.id)
  ), p = N ? [...N.clips].sort(
    (g, S) => Oe(g.timelineStart) - Oe(S.timelineStart)
  ) : [], d = p.findIndex((g) => g.id === i.id), x = d > 0 ? p[d - 1] ?? null : null, b = d >= 0 && d < p.length - 1 ? p[d + 1] ?? null : null;
  if (i.transitionIn) {
    const g = i.transitionIn, S = Math.max(0.04, Math.min(g.durationSec, u * 0.5)), T = n - o;
    if (T >= -1e-4 && T <= S + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, T / S)), z = Qa(g.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: g,
        progress: L,
        displayNameZh: z.displayNameZh,
        displayNameEn: z.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: L,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: x?.id,
          toSeed: i.id,
          fadeFromBlack: x === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const g = i.transitionOut, S = Math.max(0.04, Math.min(g.durationSec, u * 0.5)), T = f - S;
    if (n >= T - 1e-4 && n <= f + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, (n - T) / S)), z = Qa(g.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: g,
        progress: L,
        displayNameZh: z.displayNameZh,
        displayNameEn: z.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: L,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: i.id,
          toSeed: b?.id,
          fadeToBlack: b === null
        }
      };
    }
  }
  return null;
}
function js(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = Dn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Fs(n.data), o = Rn.safeParse({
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
function Ai(t, a, s, n) {
  const i = Math.max(0, Oe(s));
  let o = null, u = null;
  for (const p of t.tracks)
    if (!(p.kind !== "video" || p.muted)) {
      for (const d of p.clips) {
        if (!d.enabled) continue;
        const x = Oe(d.timelineStart), b = Math.max(0.04, Oe(d.sourceRange.duration)), g = x + b;
        if (i >= x - 1e-4 && i <= g + 1e-4) {
          const S = js(d);
          if (S) {
            o = d, u = S;
            break;
          }
        }
      }
      if (o && u)
        break;
    }
  if (o && u) {
    const p = Oe(o.timelineStart), d = Math.max(0, i - p), x = Math.min(u.params.durationSec, d);
    return {
      ...u,
      clipId: o.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: x
    };
  }
  if (n)
    return null;
  const f = js(a);
  if (!a || !f)
    return null;
  const N = Math.min(
    f.params.durationSec,
    Math.max(0.35, f.params.durationSec * 0.35)
  );
  return {
    ...f,
    clipId: a.id,
    mode: "audition",
    localTimeSec: N
  };
}
function ks(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = pn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Ds(n.data), o = hn.safeParse({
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
function Oi(t, a, s, n) {
  const i = Math.max(0, Oe(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled || !f.mathExplainer) continue;
        const N = Oe(f.timelineStart), p = Math.max(0.04, Oe(f.sourceRange.duration));
        if (i >= N - 1e-4 && i <= N + p + 1e-4) {
          const d = xa(f.mathExplainer.templateId);
          return {
            clipId: f.id,
            scene: f.mathExplainer,
            titleZh: d.title,
            titleEn: d.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              f.mathExplainer.durationSec,
              Math.max(0, i - N)
            )
          };
        }
      }
  if (n || !a?.mathExplainer) return null;
  const o = xa(a.mathExplainer.templateId);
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
function Pi(t, a, s, n) {
  const i = Math.max(0, Oe(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled || !f.motion3D) continue;
        const N = Oe(f.timelineStart), p = Math.max(0.04, Oe(f.sourceRange.duration));
        if (i >= N - 1e-4 && i <= N + p + 1e-4) {
          const d = va(f.motion3D.presetId);
          return {
            clipId: f.id,
            scene: f.motion3D,
            titleZh: d.title,
            titleEn: d.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(f.motion3D.durationSec, Math.max(0, i - N))
          };
        }
      }
  if (n || !a?.motion3D) return null;
  const o = va(a.motion3D.presetId);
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
function zi(t, a, s, n) {
  const i = Math.max(0, Oe(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled) continue;
        const N = Oe(f.timelineStart), p = Math.max(0.04, Oe(f.sourceRange.duration));
        if (i >= N - 1e-4 && i <= N + p + 1e-4) {
          const d = ks(f);
          if (d)
            return {
              clipId: f.id,
              ...d,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(d.params.durationSec, Math.max(0, i - N))
            };
        }
      }
  if (n) return null;
  const o = ks(a);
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
function No({
  locale: t,
  embedBotChat: a = !0,
  project: s,
  activeClip: n,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: u,
  resolveMediaPlaybackUrl: f,
  projectFilePath: N,
  luts: p,
  playhead: d,
  isPlaying: x,
  canUndo: b,
  canRedo: g,
  cursorsHidden: S,
  splitCompareOpen: T,
  splitPositionPct: L,
  comparePatch: z,
  isExpanded: K = !1,
  onToggleExpand: D,
  onImportMedia: B,
  onOpenProject: E,
  onGenerateFirstShot: R,
  onTogglePlay: A,
  onUndo: te,
  onRedo: W,
  onToggleCursorsHidden: $,
  onToggleSplitCompare: k,
  onChangeSplitPosition: q
}) {
  const [Y, G] = r.useState("16:9"), [U, H] = r.useState(!1), [V, X] = r.useState("fit"), [ae, J] = r.useState(1), [re, be] = r.useState({
    x: 0,
    y: 0
  }), [w, Me] = r.useState(!1), [I, Ce] = r.useState({ width: 0, height: 0 }), ue = r.useRef(null), Pe = r.useRef(null), qe = r.useRef(null), it = r.useRef(null), ye = r.useRef(null), Ue = r.useRef(null), ot = r.useRef(null), Fe = r.useRef(null), Z = r.useRef(null), pe = r.useRef(null), [we, me] = r.useState(!1);
  r.useEffect(() => {
    const m = ue.current;
    if (!m) return;
    (() => {
      const h = m.getBoundingClientRect();
      if (h.width > 0 && h.height > 0) {
        const j = Math.floor(h.width), P = Math.floor(h.height);
        Ce(
          (ve) => ve.width === j && ve.height === P ? ve : { width: j, height: P }
        );
      }
    })();
    let fe = null;
    return typeof ResizeObserver < "u" && (fe = new ResizeObserver((h) => {
      const j = h[0];
      if (!j) return;
      const P = Math.floor(j.contentRect.width), ve = Math.floor(j.contentRect.height);
      P > 0 && ve > 0 && Ce(
        (Ve) => Ve.width === P && Ve.height === ve ? Ve : { width: P, height: ve }
      );
    }), fe.observe(m)), () => {
      fe?.disconnect();
    };
  }, []);
  const Se = r.useMemo(() => {
    if (I.width <= 0 || I.height <= 0) return null;
    const m = Fi(Y), Q = Math.max(1, I.width - 4), fe = Math.max(1, I.height - 4), h = Math.max(1, Math.floor(Math.min(Q, fe * m))), j = Math.max(1, Math.floor(h / m));
    return { width: h, height: j };
  }, [I.width, I.height, Y]), De = V === "fit" ? 1 : ae, Re = V === "custom" && ae > 1, Qe = r.useMemo(() => {
    if (!Re) return { maxX: 0, maxY: 0 };
    const m = Se?.width ?? yt, Q = Se?.height ?? jt, fe = I.width > 0 ? I.width : m, h = I.height > 0 ? I.height : Q;
    return {
      maxX: Math.max(0, Math.round((m * ae - fe) / 2)),
      maxY: Math.max(0, Math.round((Q * ae - h) / 2))
    };
  }, [Re, Se, I.width, I.height, ae]), et = r.useCallback(
    (m, Q) => ({
      x: Math.max(-Qe.maxX, Math.min(Qe.maxX, Math.round(m))),
      y: Math.max(-Qe.maxY, Math.min(Qe.maxY, Math.round(Q)))
    }),
    [Qe.maxX, Qe.maxY]
  ), tt = r.useMemo(
    () => Re ? et(re.x, re.y) : { x: 0, y: 0 },
    [Re, et, re.x, re.y]
  ), rt = r.useCallback(() => {
    X("fit"), J(1), be({ x: 0, y: 0 });
  }, []), Le = r.useCallback((m) => {
    const Q = Ns(m);
    X("custom"), J(Q), Q <= 1 && be({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const m = ue.current;
    if (!m) return;
    const Q = (fe) => {
      if (!(fe.ctrlKey || fe.metaKey)) return;
      fe.preventDefault();
      const h = fe.deltaY < 0 ? 1.2 : 1 / 1.2;
      X("custom"), J((j) => {
        const P = Ns(j * h);
        return P <= 1 && be({ x: 0, y: 0 }), P;
      });
    };
    return m.addEventListener("wheel", Q, { passive: !1 }), () => {
      m.removeEventListener("wheel", Q);
    };
  }, []), r.useEffect(() => () => {
    Fe.current?.(), Fe.current = null;
  }, []);
  const at = r.useMemo(() => oa(p), [p]), Xe = r.useMemo(
    () => Di(
      s.tracks,
      d,
      s.settings.fps
    ),
    [s.tracks, d, s.settings.fps]
  ), _e = r.useMemo(
    () => Ri(s, n, d),
    [s, n, d]
  ), Ke = Oe(d), Te = (m) => m ? s.tracks.flatMap((Q) => Q.clips).find((Q) => Q.id === m && Q.enabled) : void 0, Be = s.tracks.filter((m) => m.kind === "video" && !m.muted).flatMap((m) => m.clips).find((m) => {
    const Q = Ke - Oe(m.timelineStart);
    return m.enabled && Q >= 0 && Q < Oe(m.sourceRange.duration);
  }), ie = i && !x ? n : Be, y = !!ie, ne = _e?.blendOptions, le = ie && (ie.id === ne?.fromSeed || ie.id === ne?.toSeed) ? ne : void 0, he = le ? Te(ie?.id === le.fromSeed ? le.toSeed : le.fromSeed) : void 0, $e = xs(
    ie,
    ie ? Ke - Oe(ie.timelineStart) : 0,
    x,
    !1,
    yt,
    jt,
    u,
    f,
    N
  ), de = _e?.transition.durationSec ?? 0, mt = he ? Oe(he.sourceRange.duration) : 0, je = (he?.id === le?.fromSeed ? mt - de : 0) + de * (le?.progress ?? 0), At = xs(
    he?.id !== ie?.id ? he : null,
    je,
    !1,
    !0,
    yt,
    jt,
    u,
    f,
    N
  ), pt = r.useMemo(() => ({
    ...ie ? { [ie.id]: $e ?? Aa(ie, yt, jt) } : {},
    ...he ? { [he.id]: At ?? Aa(he, yt, jt) } : {}
  }), [ie, $e, he, At]), lt = !!(Rs(ie?.id, pt, le) || ie?.metadata?.storyboard === !0), Ge = r.useMemo(
    () => Ai(
      s,
      n,
      d,
      x
    ),
    [s, n, d, x]
  ), He = r.useMemo(
    () => Pi(s, n, d, x),
    [s, n, d, x]
  ), Ee = r.useMemo(
    () => Oi(
      s,
      n,
      d,
      x
    ),
    [s, n, d, x]
  ), Ne = r.useMemo(
    () => zi(
      s,
      n,
      d,
      x
    ),
    [s, n, d, x]
  ), Ye = r.useMemo(() => {
    if (!T || !o)
      return null;
    const m = z ?? {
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
      const Q = mn(s, {
        ...m,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: Q.nodeGraphs.find((h) => h.id === o.id) ?? Q.nodeGraphs[0] ?? o,
        luts: oa(Q.luts),
        label: m.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: at,
        label: m.summaryZh ?? "Bot 新方案"
      };
    }
  }, [T, o, z, s, at]);
  r.useEffect(() => {
    let m = !1;
    const Q = os(), fe = os();
    return Ue.current = Q, ot.current = fe, Promise.all([
      Q.initialize(qe.current),
      fe.initialize(ye.current)
    ]).then(() => {
      m || me(!0);
    }), () => {
      m = !0, Q.dispose(), fe.dispose(), Ue.current = null, ot.current = null;
    };
  }, []), r.useEffect(() => {
    const m = s.nodeGraphs.find((fe) => fe.id === ie?.nodeGraphId) ?? o;
    !we || !m || !lt || !is(m)?.ok || (rs({
      graph: m,
      luts: at,
      activeClip: ie ?? null,
      width: yt,
      height: jt,
      renderer: Ue.current ?? void 0,
      transitionBlend: le,
      decodedFrames: pt
    }), T && Ye && ye.current && (ot.current?.attachFallbackCanvas(ye.current), is(Ye.graph)?.ok && rs({
      graph: Ye.graph,
      luts: Ye.luts,
      activeClip: ie ?? null,
      width: yt,
      height: jt,
      renderer: ot.current ?? void 0,
      transitionBlend: le,
      decodedFrames: pt
    })));
  }, [
    we,
    lt,
    o,
    at,
    ie,
    s.nodeGraphs,
    pt,
    d,
    T,
    Ye,
    le
  ]), r.useEffect(() => {
    const m = it.current;
    if (!m) return;
    const Q = m.getContext("2d");
    if (!Q) return;
    if (Ee) {
      const h = An({
        scene: Ee.scene,
        timeSec: Ee.localTimeSec,
        width: yt,
        height: jt
      });
      ma(Q, h);
      return;
    }
    if (He) {
      const h = On({
        scene: He.scene,
        timeSec: He.localTimeSec,
        width: yt,
        height: jt
      });
      ma(Q, h);
      return;
    }
    if (Ne) {
      const h = Pn({
        templateId: Ne.templateId,
        timeSec: Ne.localTimeSec,
        params: Ne.params,
        width: yt,
        height: jt
      });
      ma(Q, h);
      return;
    }
    if (!Ge) {
      Q.clearRect(0, 0, yt, jt);
      return;
    }
    const fe = zn({
      templateId: Ge.templateId,
      timeSec: Ge.localTimeSec,
      params: Ge.params,
      width: yt,
      height: jt
    });
    ma(Q, fe);
  }, [Ee, He, Ne, Ge]);
  const st = (m) => {
    const Q = Pe.current;
    if (!Q) return;
    const fe = Q.getBoundingClientRect();
    if (fe.width <= 0) return;
    const h = Math.round(
      Math.max(0, Math.min(100, (m - fe.left) / fe.width * 100))
    );
    q(h);
  }, kt = (m) => {
    if (m.stopPropagation(), m.preventDefault(), pe.current = m.pointerId, H(!0), typeof m.currentTarget.setPointerCapture == "function")
      try {
        m.currentTarget.setPointerCapture(m.pointerId);
      } catch {
      }
    st(m.clientX);
  }, gt = (m) => {
    U && (pe.current !== null && typeof m.pointerId == "number" && m.pointerId !== pe.current || (m.stopPropagation(), st(m.clientX)));
  }, Ct = (m) => {
    if (U && !(pe.current !== null && typeof m.pointerId == "number" && m.pointerId !== pe.current) && (m.stopPropagation(), pe.current = null, H(!1), typeof m.currentTarget.releasePointerCapture == "function"))
      try {
        m.currentTarget.releasePointerCapture(m.pointerId);
      } catch {
      }
  }, dt = (m) => {
    if (!Re || typeof m.button == "number" && m.button !== 0 || m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]'))
      return;
    m.preventDefault(), Fe.current?.(), Fe.current = null;
    const Q = m.currentTarget, fe = m.pointerId;
    if (Z.current = fe, typeof Q.setPointerCapture == "function")
      try {
        Q.setPointerCapture(fe);
      } catch {
      }
    const h = m.clientX, j = m.clientY, P = tt.x, ve = tt.y, Ve = (St) => {
      const Nt = St;
      if (Z.current !== null && typeof Nt.pointerId == "number" && Nt.pointerId !== Z.current || !Number.isFinite(Nt.clientX) || !Number.isFinite(Nt.clientY))
        return;
      const Ot = Nt.clientX - h, Wt = Nt.clientY - j;
      be(et(P + Ot, ve + Wt));
    }, Ht = () => {
      if (Z.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ve), window.removeEventListener("pointerup", wt), window.removeEventListener("pointercancel", wt), window.removeEventListener("blur", wt)), typeof Q.releasePointerCapture == "function")
        try {
          Q.releasePointerCapture(fe);
        } catch {
        }
    }, wt = (St) => {
      St.type !== "blur" && Z.current !== null && typeof St.pointerId == "number" && St.pointerId !== Z.current || (Fe.current = null, Ht(), Me(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ve), window.addEventListener("pointerup", wt), window.addEventListener("pointercancel", wt), window.addEventListener("blur", wt)), Fe.current = Ht, Me(!0);
  }, Je = Math.max(0, Math.min(100, L)), ct = V === "custom" && gs.some((m) => Math.abs(m - ae) < 1e-4), We = V === "fit" ? "fit" : String(ae), v = {
    ...Se ? {
      width: `${Se.width}px`,
      height: `${Se.height}px`
    } : {},
    ...V === "custom" ? {
      transform: `translate3d(${tt.x}px, ${tt.y}px, 0) scale(${De})`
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
                  disabled: V === "custom" && ae <= Ua,
                  onClick: () => Le(ys(De, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: We,
                  onChange: (m) => {
                    const Q = m.target.value;
                    Q === "fit" ? rt() : Le(Number(Q));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    V === "custom" && !ct && /* @__PURE__ */ e.jsxs("option", { value: String(ae), children: [
                      Math.round(ae * 100),
                      "%"
                    ] }),
                    gs.map((m) => /* @__PURE__ */ e.jsxs("option", { value: String(m), children: [
                      Math.round(m * 100),
                      "%"
                    ] }, m))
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
                  disabled: V === "custom" && ae >= Va,
                  onClick: () => Le(ys(De, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${V === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: rt,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${T ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": T,
                onClick: k,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !S,
                onClick: $,
                children: S ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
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
                onClick: () => D?.(),
                children: K ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: ue,
              className: `aio-viewport-stage-box ${Re ? "aio-viewport-pannable" : ""} ${w ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Pe,
                  className: `aio-viewport-frame aio-aspect-${Y.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": V,
                  "data-preview-zoom-scale": De.toFixed(2),
                  "data-preview-pan-x": String(tt.x),
                  "data-preview-pan-y": String(tt.y),
                  style: v,
                  onDragOver: (m) => {
                    !y && B && m.dataTransfer.types.includes("Files") && m.preventDefault();
                  },
                  onDrop: (m) => {
                    !y && B && m.dataTransfer.files.length && (m.preventDefault(), B(Array.from(m.dataTransfer.files)));
                  },
                  onPointerDown: dt,
                  onDoubleClick: (m) => {
                    m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]') || rt();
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
                            disabled: !B,
                            onClick: () => B?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: R, children: "AI 生成首镜" }),
                        E && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: E, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: a ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    y && !lt && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: ie?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: qe,
                        width: yt,
                        height: jt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": ie?.metadata?.storyboard === !0 ? ie.name : void 0,
                        "data-decoded-media": $e ? "true" : void 0,
                        "data-active-transition-preset": _e?.transition.presetId ?? "",
                        hidden: !lt,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: it,
                        width: yt,
                        height: jt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Ge?.templateId ?? "",
                        "data-motion-window-mode": Ge?.mode ?? "",
                        hidden: !y,
                        "aria-hidden": "true"
                      }
                    ),
                    y && _e && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${_e.displayNameZh} ${Math.round(_e.progress * 100)}%` : `Transition · ${_e.displayNameEn} ${Math.round(_e.progress * 100)}%`
                      }
                    ),
                    y && !_e && Ee && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ee.titleZh}` : `Math Motion · ${Ee.titleEn}`
                      }
                    ),
                    y && !_e && !Ee && He && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${He.titleZh}` : `3D · ${He.titleEn}`
                      }
                    ),
                    y && !_e && !Ee && !He && Ne && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Ne.titleZh}` : `Motion Canvas · ${Ne.titleEn}`
                      }
                    ),
                    y && !_e && !Ee && !He && !Ne && Ge && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Ge.nameZh}` : `Motion · ${Ge.nameEn}`
                      }
                    ),
                    y && Xe.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: Xe.map((m) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${m.id}`,
                            children: m.text
                          },
                          m.id
                        ))
                      }
                    ),
                    y && T && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Je}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: ye,
                                  width: yt,
                                  height: jt,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !lt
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
                              "aria-valuenow": Je,
                              tabIndex: 0,
                              style: { left: `${Je}%` },
                              onMouseDown: (m) => m.stopPropagation(),
                              onDoubleClick: (m) => m.stopPropagation(),
                              onPointerDown: kt,
                              onPointerMove: gt,
                              onPointerUp: Ct,
                              onPointerCancel: Ct,
                              onKeyDown: (m) => {
                                m.key === "ArrowLeft" ? (m.preventDefault(), q(Math.max(0, Je - 5))) : m.key === "ArrowRight" && (m.preventDefault(), q(Math.min(100, Je + 5)));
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
          y && T && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Je,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (m) => q(Number(m.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Je,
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
                disabled: !b,
                title: "撤销 (Cmd+Z)",
                onClick: te,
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
                onClick: W,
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
                children: x ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ia(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((m) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${Y === m ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${m}`,
              onClick: () => G(m),
              children: m
            },
            m
          )) })
        ] })
      ]
    }
  );
}
function yo({
  generationCard: t,
  locale: a,
  open: s,
  connectedMemberCount: n = 0,
  project: i,
  activeClip: o,
  activeGraph: u,
  luts: f,
  onToggleOpen: N,
  onUpdateColorGrade: p,
  onUpdateLut3d: d,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: b,
  onApplyMotionTemplate: g,
  onSetClipTransition: S,
  onApplyCommercialMotion: T,
  onClearCommercialMotion: L,
  onApplyMotion3D: z,
  onClearMotion3D: K,
  onApplyProgrammaticMotion: D,
  onClearProgrammaticMotion: B,
  manimProbe: E = null,
  onApplyMathExplainer: R,
  onClearMathExplainer: A,
  onUpdateSubtitleCue: te
}) {
  const [W, $] = r.useState(
    cs[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [k, q] = r.useState("in"), [Y, G] = r.useState("circleopen"), [U, H] = r.useState(0.6), [V, X] = r.useState("kinetic_title"), [ae, J] = r.useState(
    Ia[0].defaultParams.title
  ), [re, be] = r.useState(
    Ia[0].defaultParams.subtitle
  ), [w, Me] = r.useState(320), [I, Ce] = r.useState("#38BDF8"), ue = ss[0], [Pe, qe] = r.useState(ue.id), [it, ye] = r.useState(
    ue.defaultScene.headline
  ), [Ue, ot] = r.useState(
    ue.defaultScene.subtitle
  ), [Fe, Z] = r.useState(
    ue.defaultScene.accentColor
  ), [pe, we] = r.useState(
    ue.defaultScene.cameraOrbitDeg
  ), [me, Se] = r.useState(
    ue.defaultPostprocessing
  ), De = ns[0], [Re, Qe] = r.useState(De.id), [et, tt] = r.useState(
    De.defaultParams.title
  ), [rt, Le] = r.useState(
    De.defaultParams.subtitle
  ), [at, Xe] = r.useState(De.defaultParams.bpm), [_e, Ke] = r.useState(
    De.defaultParams.accentColor
  ), Te = es[0], [Be, ie] = r.useState(Te.id), [y, ne] = r.useState(
    Te.defaultScene.title
  ), [le, he] = r.useState(
    Te.defaultScene.subtitle
  ), [$e, de] = r.useState(
    Te.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [mt, je] = r.useState(
    Te.defaultScene.accentColor
  ), At = (v) => {
    ie(v);
    const m = xa(v);
    ne(m.defaultScene.title), he(m.defaultScene.subtitle), de(
      m.defaultScene.equations[0] ?? m.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), je(m.defaultScene.accentColor);
  }, pt = (v) => {
    qe(v);
    const m = va(v);
    ye(m.defaultScene.headline), ot(m.defaultScene.subtitle), Z(m.defaultScene.accentColor), we(m.defaultScene.cameraOrbitDeg), Se(m.defaultPostprocessing);
  }, lt = (v) => {
    Qe(v);
    const m = Ds(v);
    tt(m.defaultParams.title), Le(m.defaultParams.subtitle), Xe(m.defaultParams.bpm), Ke(m.defaultParams.accentColor);
  }, Ge = (v) => {
    X(v);
    const m = Fs(v);
    J(m.defaultParams.title), be(m.defaultParams.subtitle), Me(m.defaultParams.kpiValue), Ce(m.defaultParams.accentColor);
  }, He = u?.nodes.find((v) => v.kind === "color_grade"), Ee = u?.nodes.find((v) => v.kind === "lut_3d"), Ne = He && He.kind === "color_grade" ? He.params : bn, Ye = oa(f), st = i.audioMixSpec, kt = st && st.targetLufs <= -15 ? -16 : -14, gt = st?.ducking.enabled ?? !0, Ct = st?.ducking.attenuationDb ?? -8, dt = i.tracks.find((v) => v.kind === "subtitle"), Je = dt?.clips[0] ?? null, ct = Je?.subtitleCues[0] ?? null, We = (v) => {
    !u || !He || He.kind !== "color_grade" || p(u.id, He.id, {
      ...Ne,
      ...v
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
            onClick: N,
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
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Ne.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Ne.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (v) => We({ exposure: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Ne.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Ne.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (v) => We({ contrast: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Ne.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Ne.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (v) => We({ saturation: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Ne.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Ne.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (v) => We({ temperature: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Ne.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Ne.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (v) => {
                        const m = Number(v.target.value);
                        We({ lift: [m, m, m] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Ne.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Ne.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (v) => {
                        const m = Number(v.target.value);
                        We({ gamma: [m, m, m] });
                      }
                    }
                  )
                ] }),
                Ee && Ee.kind === "lut_3d" && u && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ee.params.lutId ?? "__none__",
                        onChange: (v) => d(
                          u.id,
                          Ee.id,
                          v.target.value === "__none__" ? null : v.target.value,
                          Ee.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Ye.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.title }, v.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Ee.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Ee.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (v) => d(
                          u.id,
                          Ee.id,
                          Ee.params.lutId,
                          Number(v.target.value)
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
                      className: `btn btn-secondary btn-compact ${kt === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-14, gt, Ct),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${kt === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, gt, Ct),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: gt,
                      onChange: (v) => x(
                        kt,
                        v.target.checked,
                        Ct
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Ct,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: b,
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
                            className: `btn btn-secondary btn-compact ${k === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => q("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${k === "out" ? "aio-btn-active" : ""}`,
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
                            value: Y,
                            onChange: (v) => G(
                              v.target.value
                            ),
                            children: fn.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.presetId, children: a === "zh-CN" ? `${v.displayNameZh} (${v.presetId})` : v.displayNameEn }, v.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          a === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          U.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: U,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (v) => H(Number(v.target.value))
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
                              o && S?.(o.id, k, {
                                id: `tr_${o.id}_${k}`,
                                presetId: Y,
                                durationSec: U,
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
                            disabled: !o || !(k === "in" ? o.transitionIn : o.transitionOut),
                            onClick: () => {
                              o && S?.(o.id, k, null);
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
                          children: Ia.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${V === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${v.id}`,
                              onClick: () => Ge(v.id),
                              children: a === "zh-CN" ? v.nameZh : v.nameEn
                            },
                            v.id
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
                            onChange: (v) => J(v.target.value)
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
                            value: re,
                            onChange: (v) => be(v.target.value)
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
                              value: w,
                              onChange: (v) => Me(Math.max(0, Number(v.target.value) || 0))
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
                              value: I,
                              onChange: (v) => Ce(v.target.value)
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
                              o && T?.(o.id, V, {
                                title: ae.trim() || "ORCA VIDEO STUDIO",
                                subtitle: re,
                                kpiValue: w,
                                accentColor: I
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ss.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Pe === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${v.id}`,
                              onClick: () => pt(v.id),
                              children: a === "zh-CN" ? v.title : v.titleEn
                            },
                            v.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: it,
                                onChange: (v) => ye(v.target.value)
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
                                  onChange: (v) => ot(v.target.value)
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
                                  onChange: (v) => Z(v.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              pe,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: pe,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (v) => we(Number(v.target.value))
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
                                  checked: me.bloom.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    bloom: { ...m.bloom, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                me.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            me.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: me.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  bloom: { ...m.bloom, intensity: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: me.glitch.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    glitch: { ...m.glitch, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(me.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            me.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: me.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  glitch: { ...m.glitch, intensity: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: me.noise.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    noise: { ...m.noise, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(me.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            me.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: me.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  noise: { ...m.noise, opacity: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: me.depthOfField.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    depthOfField: {
                                      ...m.depthOfField,
                                      enabled: v.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                me.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            me.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: me.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  depthOfField: {
                                    ...m.depthOfField,
                                    bokehScale: Number(v.target.value)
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
                                  checked: me.vignette.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    vignette: { ...m.vignette, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(me.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            me.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: me.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  vignette: { ...m.vignette, darkness: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: me.godRays.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    godRays: { ...m.godRays, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                me.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            me.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: me.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  godRays: { ...m.godRays, exposure: Number(v.target.value) }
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
                                  const v = va(Pe);
                                  z?.(o.id, {
                                    ...v.defaultScene,
                                    presetId: Pe,
                                    headline: it.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ue,
                                    accentColor: Fe,
                                    cameraOrbitDeg: pe,
                                    postprocessing: me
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
                                  o && K?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ns.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Re === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${v.id}`,
                              onClick: () => lt(v.id),
                              children: a === "zh-CN" ? v.title : v.titleEn
                            },
                            v.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: et,
                                onChange: (v) => tt(v.target.value)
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
                                  value: at,
                                  onChange: (v) => Xe(Math.max(40, Math.min(240, Number(v.target.value) || 120)))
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
                                  value: _e,
                                  onChange: (v) => Ke(v.target.value)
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
                                  o && D?.(o.id, Re, {
                                    title: et.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: rt,
                                    bpm: at,
                                    accentColor: _e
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
                                  o && B?.(o.id);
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
                              className: `aio-manim-readiness-badge ${E?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": E?.healthy ? "true" : "false",
                              title: E?.healthy ? `Manim ${E.version ?? ""} (${E.binaryPath ?? "manim"})` : E?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: E?.healthy ? a === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : a === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: es.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Be === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${v.id}`,
                              onClick: () => At(v.id),
                              children: a === "zh-CN" ? v.title : v.titleEn
                            },
                            v.id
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
                                onChange: (v) => ne(v.target.value)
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
                                  value: $e,
                                  onChange: (v) => de(v.target.value)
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
                                  value: mt,
                                  onChange: (v) => je(v.target.value)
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
                                  const v = xa(Be), m = $e.trim(), Q = m ? [m, ...v.defaultScene.equations.slice(1)] : [...v.defaultScene.equations];
                                  R?.(o.id, {
                                    ...v.defaultScene,
                                    templateId: Be,
                                    title: y.trim() || v.defaultScene.title,
                                    subtitle: le,
                                    equations: Q,
                                    accentColor: mt,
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
                          value: W,
                          onChange: (v) => $(v.target.value),
                          children: cs.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.name }, v.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && g(o.id, W);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    dt && Je && ct && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: ct.text,
                          onChange: (v) => te(dt.id, Je.id, {
                            ...ct,
                            text: v.target.value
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
const Li = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function jo({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: i,
  discoveredBots: o,
  boundProjectPath: u,
  probing: f,
  onClose: N,
  onRecheckHost: p,
  onOpenOrcaApp: d,
  onImportTeam: x,
  onBindAndWatchProject: b,
  onCopyText: g
}) {
  const [S, T] = r.useState(null), [L, z] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const K = n?.status ?? "not_installed", D = n?.installPluginCommand ?? xn, B = u ?? i?.boundProjectPath ?? null, E = i?.liveSyncPhase ?? (B ? "watching" : "unbound"), R = o.filter((k) => k.origin === "orca_real_bot"), A = R.filter((k) => k.signals.explicitProjectBinding || k.linkState === "linked_ready"), te = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void d().then(T),
      children: "在 Orca 中打开"
    }
  ), W = async () => {
    const k = await g(D);
    T(
      k ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${D}`
    );
  }, $ = async () => {
    let k = B;
    if (k || (k = await b()), !k) return;
    const q = k, Y = vn({
      projectFilePath: q,
      projectName: s,
      userIntentZh: L.trim() || "请四位 Bot 协同优化当前视频工程"
    }), G = await g(Y);
    T(
      G ? `已复制多 Bot 协作指令（已嵌入工程路径：${q}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": K,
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
              onClick: N,
              children: "×"
            }
          )
        ] }),
        K === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
                onClick: () => void W(),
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
              disabled: f,
              onClick: p,
              children: f ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        K === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            te,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: f,
                onClick: p,
                children: f ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        K === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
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
                onClick: () => void W(),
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
              disabled: f,
              onClick: p,
              children: f ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        K === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: A.length > 0 ? Li[E] ?? E : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${R.length} 位本机/远端真实 Bot` }),
          A.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: A.map((k) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: k.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: k.isRemoteHost ? `远端 · ${k.hostLabel ?? k.server?.name ?? k.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: k.paused ? "暂停" : k.linkState === "linked_ready" && n?.runtimeReachable ? "在线" : "待命" })
          ] }, k.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: B ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: L,
                onChange: (k) => z(k.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            te,
            A.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: x, children: "导入 Orca 团队" }),
            !B && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  b().then((k) => {
                    k && T(`已绑定并开启 Live Sync：${k}`);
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
                onClick: () => void $(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        S && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: S })
      ]
    }
  );
}
const Bi = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Ks = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Hi(t, a) {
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
  return !u || Ks.test(u) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : u;
}
function aa(t, a) {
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
function ko({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: i,
  statusMessage: o,
  onClose: u,
  onBindProject: f,
  onRunAction: N
}) {
  const [p, d] = r.useState(s?.repoFullName ?? ""), [x, b] = r.useState("variant/warm-cut"), [g, S] = r.useState("保存当前剪辑版本"), T = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const E = s?.repoFullName;
    E && E !== T.current && (T.current = E, d((R) => R.trim().length === 0 ? E : R));
  }, [s?.repoFullName]), !t) return null;
  const L = s?.status ?? "not_connected", z = s?.pendingChangeSummary ?? [], K = {
    repoSlug: p,
    commitMessage: g,
    branchName: x
  }, D = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, B = o ? Ks.test(o) ? Hi(o) : o.replace(/`/g, "") : null;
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Bi[L] ?? L })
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
                f && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: i,
                    onClick: () => void f(),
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
              z.length,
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
                onChange: (E) => d(E.target.value)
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
                value: g,
                onChange: (E) => S(E.target.value)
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
                value: x,
                onChange: (E) => b(E.target.value)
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
              onClick: () => N(
                "init_backup",
                aa("init_backup", K)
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
              onClick: () => N(
                "connect_repo",
                aa("connect_repo", K)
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
              onClick: () => N(
                "commit_version",
                aa("commit_version", K)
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
              onClick: () => N(
                "create_variant_branch",
                aa("create_variant_branch", K)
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
              onClick: () => N(
                "open_review_pr",
                aa("open_review_pr", K)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        B && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: B
          }
        )
      ]
    }
  );
}
function Co({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: i,
  diagnostics: o,
  statusNote: u,
  onClose: f,
  onOpenProjectFile: N,
  onNewProject: p,
  onSaveProjectFile: d,
  onSaveProjectFileAs: x,
  onOpenModelSettings: b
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
              onClick: f,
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
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: N,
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
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: x,
              children: "另存为"
            }
          ),
          b && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                f(), b();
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
const Wi = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], Fa = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function wo({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: o,
  captureOverlayAssets: u,
  provider: f,
  onClose: N,
  onPlanExport: p,
  hostAdapter: d
}) {
  const [x, b] = r.useState(s), [g, S] = r.useState(!0), [T, L] = r.useState(!0), [z, K] = r.useState(
    "relative"
  ), [D, B] = r.useState("h264_videotoolbox"), [E, R] = r.useState(!1), [A, te] = r.useState("mp4"), [W, $] = r.useState(null), [k, q] = r.useState(!1), [Y, G] = r.useState(!1), [U, H] = r.useState(""), [V, X] = r.useState(), ae = r.useRef(), J = x === "local-render", re = !!d?.runLocalFfmpegExport, be = J ? d?.runLocalFfmpegExport : void 0, w = D === "prores_ks" ? "mov" : A, Me = r.useMemo(() => ({
    videoCodec: D,
    container: w,
    audioCodec: D === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${w}`
  }), [w, t.revision, D]), I = D === "prores_ks" && E, Ce = r.useMemo(
    () => ba(t, x, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: T, mediaPathMode: z },
      localRender: Me,
      alphaMode: I ? "straight" : "none",
      outputDir: i,
      overlayAssets: o,
      provider: f
    }),
    [
      t,
      x,
      g,
      T,
      z,
      Me,
      I,
      i,
      o,
      f
    ]
  ), [ue, Pe] = r.useState(
    null
  ), [qe, it] = r.useState(!1);
  r.useEffect(() => {
    if (!a || be || x !== "local-render" || !u || o) {
      Pe(null), it(!1);
      return;
    }
    let Z = !1;
    const pe = typeof AbortController < "u" ? new AbortController() : null;
    return Pe(null), it(!0), Wn(t, x, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: T, mediaPathMode: z },
      localRender: Me,
      alphaMode: I ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: u,
      ...pe ? { signal: pe.signal } : {},
      provider: f
    }).then((we) => {
      Z || pe?.signal.aborted || Pe(we);
    }).catch(() => {
      Z || pe?.signal.aborted || Pe(null);
    }).finally(() => {
      Z || pe?.signal.aborted || it(!1);
    }), () => {
      Z = !0, pe?.abort();
    };
  }, [
    a,
    t,
    x,
    g,
    T,
    z,
    Me,
    be,
    I,
    i,
    o,
    u,
    f
  ]);
  const ye = ue ?? Ce;
  r.useEffect(() => d?.onLocalFfmpegExportProgress?.(({ jobId: Z, percent: pe }) => {
    ae.current?.id === Z && Number.isFinite(pe) && $((we) => we === null ? null : Math.max(we, Math.min(pe, 100)));
  }), [d]);
  const Ue = async () => {
    if (!(!p || Y)) {
      G(!0), H("");
      try {
        J ? (await p(x, {
          localRender: Me,
          alphaMode: I ? "straight" : "none",
          outputDir: i,
          overlayAssets: o
        }), H("已生成离线导出方案。")) : await p(x);
      } catch {
        H("无法保存导出方案，请重试。");
      } finally {
        G(!1);
      }
    }
  }, ot = () => {
    ae.current && (q(!0), ae.current.abort.abort(), d?.cancelLocalFfmpegExport?.(ae.current.id).catch(() => {
    }));
  }, Fe = async () => {
    if (!be || ae.current) return;
    const Z = crypto.randomUUID(), pe = new AbortController();
    ae.current = { id: Z, abort: pe }, $(0), X(void 0);
    try {
      const we = {
        ...Me,
        container: w,
        videoCodec: D,
        outputFileName: Me.outputFileName,
        audioCodec: Me.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, me = o ?? await u?.(t, we, { outputDir: i, signal: pe.signal });
      pe.signal.throwIfAborted(), X(await be({
        jobId: Z,
        project: t,
        spec: we,
        overlayAssets: me,
        alphaMode: I ? "straight" : "none"
      }));
    } catch (we) {
      X(pe.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: we instanceof Error ? we.message : "导出失败。" });
    } finally {
      ae.current = void 0, $(null), q(!1);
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
                    qe && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${ye.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: ye.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    N && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: N,
                        disabled: W !== null,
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
                children: Bn.map((Z) => {
                  const pe = Z.format === x;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": pe,
                      className: `btn ${pe ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        b(Z.format), H("");
                      },
                      disabled: W !== null || Y,
                      children: Z.format === "local-render" ? "MP4 / MOV" : Z.label
                    },
                    Z.format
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
                  x === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: g,
                        onChange: (Z) => S(Z.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  x === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          onChange: (Z) => L(Z.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Fa,
                          value: z,
                          onChange: (Z) => K(
                            Z.target.value === "absolute" ? "absolute" : "relative"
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
                  J && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Fa,
                          value: w,
                          disabled: D === "prores_ks" || W !== null,
                          onChange: (Z) => te(Z.target.value === "mov" ? "mov" : "mp4"),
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
                          style: Fa,
                          value: D,
                          disabled: W !== null,
                          onChange: (Z) => B(
                            Z.target.value
                          ),
                          children: Wi.map((Z) => /* @__PURE__ */ e.jsx("option", { value: Z.value, children: Z.label }, Z.value))
                        }
                      )
                    ] }),
                    D === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: E,
                          disabled: W !== null,
                          onChange: (Z) => R(Z.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !J && ye.metrics.map((Z) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                Z.label,
                ": ",
                Z.value
              ] }, Z.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                ye.fileName
              ] })
            ] }),
            (J ? !re : ye.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: J ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : ye.warnings.map((Z, pe) => /* @__PURE__ */ e.jsx("div", { children: Z }, pe))
              }
            ),
            ye.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: J ? "导出参数无效，请检查项目和所选格式。" : ye.validationIssues.map((Z, pe) => /* @__PURE__ */ e.jsx("div", { children: Z }, pe))
              }
            ),
            !J && /* @__PURE__ */ e.jsx(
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
                children: ye.content
              }
            ),
            be && W !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: W, max: 100 }),
              " ",
              W,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: k, onClick: ot, children: k ? "正在取消…" : "取消导出" })
            ] }),
            be && V && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: V.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: V.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (V.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                V.durationSeconds.toFixed(2),
                " 秒 · ",
                V.width,
                " × ",
                V.height
              ] }),
              d?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                d?.revealExportedFile?.(V.outputPath).catch((Z) => {
                  X({ ok: !1, code: "REVEAL_FAILED", message: Z instanceof Error ? Z.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : V.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: U ? /* @__PURE__ */ e.jsx("span", { role: "status", children: U }) : J ? re ? "桌面端视频导出" : "离线导出方案" : `${ye.title} (${ye.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: be ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ye.validationValid || W !== null,
                      onClick: () => void Fe(),
                      children: [
                        "导出 ",
                        w.toUpperCase()
                      ]
                    }
                  ) : p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ye.validationValid || Y || qe,
                      onClick: () => void Ue(),
                      children: J ? "生成离线导出方案" : `生成 ${x.toUpperCase()} 导出方案`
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
const La = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Cs = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Gs(t, a) {
  const s = a && Object.hasOwn(Cs, a) ? Cs[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const Ui = [void 0, "video", "image", "audio", "3d"], pa = { limit: 5, includePricing: !0 }, Vi = Object.entries(gn).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function qs({ endpointId: t }) {
  const a = Ba(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Vi }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Nn,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Zi(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((o) => o !== s),
      customFalEndpoints: t.customFalEndpoints.filter((o) => o.modelId !== s)
    };
  const n = _s.some((o) => o.modelId === s) || t.customFalEndpoints.some((o) => o.modelId === s), i = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: yn(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: n ? t.customFalEndpoints : [...t.customFalEndpoints, i]
  };
}
function Ki({ search: t, modelPool: a, updateModelPool: s }) {
  const [n, i] = r.useState(""), [o, u] = r.useState(pa), [f, N] = r.useState(() => ({
    result: Ca(pa),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: p } = f, [d, x] = r.useState(!1);
  return r.useEffect(() => {
    let b = !0;
    const g = t ?? Ca;
    return x(!0), Promise.resolve().then(() => g(o)).catch(() => Ca(o)).then((S) => {
      b && (N((T) => {
        const L = !!o.cursor && T.result.source === S.source, z = new Set(L ? T.visitedCursors : []);
        o.cursor && z.add(o.cursor);
        const K = new Map(L ? T.result.models.map((B) => [B.endpointId, B]) : []);
        for (const B of S.models.slice(0, o.limit ?? 10)) K.set(B.endpointId, B);
        const D = S.hasMore && S.nextCursor && !z.has(S.nextCursor) ? S.nextCursor : null;
        return {
          result: { ...S, models: [...K.values()], nextCursor: D, hasMore: D !== null },
          visitedCursors: z
        };
      }), x(!1));
    }), () => {
      b = !1;
    };
  }, [o, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (b) => {
      b.preventDefault(), u({ ...pa, q: n.trim(), modality: o.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Ui.map((b) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${o.modality === b ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": o.modality === b,
          onClick: () => u({ ...pa, q: n.trim(), modality: b }),
          children: b ? La[b] : "全部"
        },
        b ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: n,
          onChange: (b) => i(b.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: d ? "正在搜索…" : p.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      p.models.map((b) => {
        const g = a.enabledModelIds.includes(b.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${b.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: b.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: b.endpointId, children: b.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: La[b.modality] }),
            b.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: b.licenseType }),
            !Ba(b.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Gs(b.unitPriceUsd, b.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(qs, { endpointId: b.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(Zi(a, b)),
              children: g ? "移出" : "加入并启用"
            }
          )
        ] }) }, b.endpointId);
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
function Gi(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function qi({ probe: t, copyText: a }) {
  const [s, n] = r.useState(0), [i, o] = r.useState(), [u, f] = r.useState();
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
    const p = setTimeout(() => f(void 0), 2e3);
    return () => clearTimeout(p);
  }, [u]);
  const N = async (p) => {
    let d = !1;
    try {
      a ? d = await a(p) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(p), d = !0);
    } catch {
    }
    f({ copied: d });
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
    jn.map((p) => {
      const d = t ? i?.find(({ engineId: x }) => x === p.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: p.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${d?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: d ? Gi(d) : i === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void N(p.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, p.engineId);
    }),
    !i?.some(({ ready: p }) => p) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: kn }),
    u && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${u.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: u.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Xi = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Da = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, Ra = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function Yi(t) {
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
function So({
  open: t,
  locale: a,
  modelPoolConfig: s = Es,
  budgetGuard: n = Ms,
  costLedger: i = [],
  cycleSpentUsd: o,
  currentRunSpentUsd: u = 0,
  initialVaultRecords: f,
  initialEncryptionAvailable: N = !1,
  onClose: p,
  onUpdateModelPool: d,
  onUpdateBudgetGuard: x,
  onListVaultSecrets: b,
  onSearchFalModels: g,
  onProbeExternalCodeVideoEngines: S,
  onCopyText: T,
  onUpsertVaultSecret: L,
  onDeleteVaultSecret: z,
  onVerifyVaultSecret: K
}) {
  const [D, B] = r.useState("fal"), [E, R] = r.useState(f ?? []), [A, te] = r.useState(
    N
  ), [W, $] = r.useState(""), [k, q] = r.useState(!1), [Y, G] = r.useState(null), U = !!(b && L), H = U && A, [V, X] = r.useState(!1), [ae, J] = r.useState(""), [re, be] = r.useState(""), [w, Me] = r.useState(
    "video"
  ), [I, Ce] = r.useState("0.28"), [ue, Pe] = r.useState(
    null
  ), [qe, it] = r.useState(
    n.runCostCapUsd.toFixed(2)
  ), [ye, Ue] = r.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [ot, Fe] = r.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [Z, pe] = r.useState(
    n.cyclePeriod
  ), [we, me] = r.useState(null);
  r.useEffect(() => {
    it(n.runCostCapUsd.toFixed(2)), Ue(n.projectCostCapUsd.toFixed(2)), Fe(n.cycleCostCapUsd.toFixed(2)), pe(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !b) return;
    let y = !0;
    return b().then((ne) => {
      y && (te(ne.encryptionAvailable), R(ne.records));
    }).catch(() => {
    }), () => {
      y = !1;
    };
  }, [t, b]);
  const Se = r.useMemo(
    () => Ts(
      s.customFalEndpoints,
      _s
    ),
    [s.customFalEndpoints]
  ), De = r.useMemo(
    () => Is(i),
    [i]
  ), Re = Math.max(o ?? 0, De), Qe = r.useMemo(
    () => Cn({
      budgetGuard: n,
      runSpentUsd: u,
      projectSpentUsd: De,
      cycleSpentUsd: Re
    }),
    [n, u, De, Re]
  );
  if (!t) return null;
  const et = E.find((y) => y.providerId === D) ?? null, tt = async () => {
    if (!b) return;
    const y = await b();
    te(y.encryptionAvailable), R(y.records);
  }, rt = async () => {
    if (!H || !L) return;
    const y = W.trim();
    if (!y) {
      G("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    q(!0), G(null);
    try {
      const ne = await L({
        providerId: D,
        rawApiKey: y
      });
      $(""), G(ne.messageZh), ne.ok && ne.record ? R((le) => [
        ...le.filter((he) => he.providerId !== ne.record.providerId),
        ne.record
      ]) : await tt();
    } finally {
      q(!1);
    }
  }, Le = async () => {
    if (!K) {
      G("当前预览环境未连接连通性测试通道。");
      return;
    }
    q(!0), G(null);
    try {
      const y = await K(D);
      G(y.messageZh), y.record ? R((ne) => [
        ...ne.filter((le) => le.providerId !== y.record.providerId),
        y.record
      ]) : await tt();
    } finally {
      q(!1);
    }
  }, at = async () => {
    if (z) {
      q(!0), G(null);
      try {
        await z(D), R(
          (y) => y.filter((ne) => ne.providerId !== D)
        ), $(""), G(`已清除 ${D} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        q(!1);
      }
    }
  }, Xe = (y) => {
    const le = s.enabledModelIds.includes(y) ? s.enabledModelIds.filter((he) => he !== y) : [...s.enabledModelIds, y];
    d({ enabledModelIds: le });
  }, _e = () => {
    Pe(null);
    const y = ae.trim().toLowerCase();
    if (!wn(y)) {
      Pe(
        `端点 ID 格式需为 ${Ra}。`
      );
      return;
    }
    const ne = Number(I);
    if (!Number.isFinite(ne) || ne < 0 || ne > 100) {
      Pe("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const le = Sn.parse({
      modelId: y,
      displayName: re.trim() || `自定义 · ${y}`,
      modality: w,
      isCustomEndpoint: !0,
      supportsImageToVideo: w === "video",
      estimatedUnitCostUsd: ne,
      typicalLatencySec: w === "video" ? 30 : 6,
      strengthTags: w === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), he = [
      ...s.customFalEndpoints.filter(
        (de) => de.modelId !== le.modelId
      ),
      le
    ], $e = s.enabledModelIds.includes(le.modelId) ? s.enabledModelIds : [...s.enabledModelIds, le.modelId];
    d({
      customFalEndpoints: he,
      enabledModelIds: $e
    }), J(""), be(""), X(!1);
  }, Ke = (y) => {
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
  }, Te = () => {
    const y = Number(qe), ne = Number(ye), le = Number(ot), he = In.safeParse({
      ...n,
      runCostCapUsd: y,
      projectCostCapUsd: ne,
      cycleCostCapUsd: le,
      cyclePeriod: Z,
      autoFallbackToAskOnCap: !0
    });
    if (!he.success) {
      me({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    x(he.data), me({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${he.data.runCostCapUsd.toFixed(2)} / 工程 $${he.data.projectCostCapUsd.toFixed(2)} / ${Da[he.data.cyclePeriod]} $${he.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Be = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", ie = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Qe.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Qe.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${Da[Qe.cyclePeriod]}）`,
      usage: Qe.cycle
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
                      className: `ovs-vault-hw-badge ${H ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: U ? A ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                U && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Xi.map((y) => {
                    const ne = E.find((le) => le.providerId === y.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": D === y.id,
                        "data-testid": `vault-provider-tab-${y.id}`,
                        className: `ovs-provider-tab ${D === y.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          B(y.id), $(""), G(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: y.labelZh }),
                          ne && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      y.id
                    );
                  }) }),
                  et ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${et.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: et.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: et.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const y = Yi(
                            et.verifyStatus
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
                        value: W,
                        disabled: !H || k,
                        onChange: (y) => $(y.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !H || k,
                        onClick: () => void rt(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !K || k,
                        onClick: () => void Le(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !z || k || !et,
                        onClick: () => void at(),
                        children: "清除"
                      }
                    )
                  ] }),
                  Y && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: Y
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
                          className: `ovs-mode-pill ${Be === y.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ke(y.id),
                          children: y.label
                        },
                        y.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Se.map((y) => {
                  const ne = Ba(y.modelId), le = s.enabledModelIds.includes(
                    y.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${le ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${y.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: le,
                            onChange: () => Xe(y.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: y.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              La[y.modality],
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
                            !ne && /* @__PURE__ */ e.jsxs("span", { children: [
                              Gs(
                                y.unitPriceUsd ?? y.estimatedUnitCostUsd ?? void 0,
                                y.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              y.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(qs, { endpointId: y.modelId })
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
                      "aria-label": `添加自定义模型：${Ra}`,
                      onClick: () => {
                        X((y) => !y), Pe(null);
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
                V && /* @__PURE__ */ e.jsxs(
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
                          placeholder: Ra,
                          value: ae,
                          onChange: (y) => J(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: re,
                          onChange: (y) => be(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: w,
                          onChange: (y) => Me(y.target.value),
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
                          value: I,
                          onChange: (y) => Ce(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: _e,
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
            Ki,
            {
              search: g,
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
                          className: `ovs-mode-pill ${Z === y ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => pe(y),
                          children: Da[y]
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
                        value: qe,
                        onChange: (y) => it(y.target.value)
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
                        value: ye,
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
                        value: ot,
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
                      onClick: Te,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                we && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: we.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: we.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: ie.map(({ key: y, labelZh: ne, usage: le }) => {
                  const he = Math.min(100, Math.round(le.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${y}`,
                      "data-tone": le.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: ne }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            le.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            le.capUsd.toFixed(2),
                            " · 剩余 $",
                            le.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${le.tone}`,
                            style: { width: `${he}%` }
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
          /* @__PURE__ */ e.jsx(qi, { probe: S, copyText: T })
        ] })
      ] })
    }
  );
}
function Io({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: i,
  refreshing: o = !1,
  statusMessage: u = null,
  statusTone: f = "info",
  handoffPromptText: N = null,
  autoExpandPrompt: p = !1,
  onClose: d,
  onRefresh: x,
  onAuthorizeBot: b,
  onSetDefaultLead: g,
  onProposeNewBot: S,
  onCopyPrompt: T
}) {
  const [L, z] = r.useState(!1), [K, D] = r.useState(!1), [B, E] = r.useState(p), [R, A] = r.useState(p);
  p && !R ? (A(!0), E(!0)) : !p && R && A(!1);
  const [te, W] = r.useState("idle"), [$, k] = r.useState("VideoDirectorBot"), [q, Y] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    W("idle");
  }, [N]), !t) return null;
  const G = Array.isArray(s) ? s : [], U = G.filter((w) => w.origin === "orca_real_bot"), H = U.filter(
    (w) => w.linkState === "linked_ready" || w.linkState === "needs_mcp_setup"
  ), V = U.filter(
    (w) => w.linkState === "capable_unbound"
  ), X = U.filter(
    (w) => w.linkState === "unrelated_hidden"
  ), ae = G.filter(
    (w) => w.origin === "builtin_local_perspective"
  ), J = (w) => {
    w.preventDefault();
    const Me = $.trim(), I = q.trim();
    !Me || !I || (W("idle"), S(Me, I));
  }, re = async () => {
    if (!N || !T) return;
    let w = !1;
    try {
      w = !!await T(N);
    } catch {
      w = !1;
    }
    w ? W("copied") : (W("failed"), E(!0));
  }, be = (w) => {
    const Me = w.hostLabel ?? (w.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${w.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${w.botId}`,
        children: Me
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
                onClick: x,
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
            className: `aio-hub-banner aio-hub-banner-${f}`,
            role: f === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": f,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: u }),
              N && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": B,
                    onClick: () => E((w) => !w),
                    children: B ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                B && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: N
                    }
                  ),
                  T && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: te === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": te,
                      onClick: () => {
                        re();
                      },
                      children: te === "copied" ? "已重新复制 ✓" : te === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: H.length })
                ] }),
                H.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ae.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: H.map((w) => {
                  const Me = w.botId === n, I = w.linkState === "linked_ready" && !w.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${w.botId}`,
                      "data-link-state": w.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${I ? "dot-ok" : w.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: w.displayName }),
                              be(w),
                              Me && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              w.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              w.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: w.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          w.linkState === "linked_ready" && !Me && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${w.botId}`,
                              onClick: () => g(w.botId),
                              children: "设为默认"
                            }
                          ),
                          w.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${w.botId}`,
                              onClick: () => b(w.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${w.botId}`,
                              onClick: () => b(w.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    w.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: V.length })
                ] }),
                V.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: V.map((w) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${w.botId}`,
                    "data-link-state": w.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: w.displayName }),
                            be(w),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: w.signals.hasVideoStudioMcp ? "视频工具已就绪" : w.signals.installedOvsSkills.length > 0 ? `含 ${w.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: w.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${w.botId}`,
                          onClick: () => b(
                            w.botId,
                            "bind",
                            !w.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  w.botId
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
                    onClick: () => z((w) => !w),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        X.length,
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
                    children: X.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : X.map((w) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${w.botId}`,
                        "data-link-state": w.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: w.displayName }),
                                be(w),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: w.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${w.botId}`,
                              onClick: () => b(w.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      w.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: K ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: J,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: $,
                    onChange: (w) => k(w.target.value)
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
                    onChange: (w) => Y(w.target.value)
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
const Ji = Object.freeze([]), ws = Object.freeze({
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
function Qi(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function eo(t) {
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
function ha(t) {
  return t.filter((a) => !a.isRemoteHost && Qi(a)).map((a) => a.botId);
}
function Mo({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: i,
  discoveredBots: o = Ji,
  loadingGroups: u = !1,
  busy: f = !1,
  provisioningResult: N = null,
  statusMessage: p = null,
  statusTone: d = "info",
  errorMessage: x = null,
  autoExpandPrompt: b = !1,
  onClose: g,
  onRefreshGroups: S,
  onImportGroup: T,
  onProvisionTemplate: L,
  onRefreshTemplateStatus: z,
  onCopyGuidedSetup: K
}) {
  const D = r.useMemo(
    () => i.filter((h) => h.groupKind !== "custom_bots"),
    [i]
  ), B = r.useMemo(() => {
    const h = /* @__PURE__ */ new Map();
    for (const j of o)
      j.origin === "orca_real_bot" && !h.has(j.botId) && h.set(j.botId, eo(j));
    for (const j of i)
      for (const P of j.members)
        h.has(P.botId) || h.set(P.botId, P);
    return Array.from(h.values());
  }, [o, i]), E = D.length > 0, R = D.find((h) => h.isVideoStudioCapable !== !1) ?? D[0] ?? null, [A, te] = r.useState(a), [W, $] = r.useState(
    () => E ? "orca-group" : "custom-bots"
  ), [k, q] = r.useState(!1), [Y, G] = r.useState("all"), [U, H] = r.useState(
    () => R?.groupId ?? ""
  ), [V, X] = r.useState(
    () => E && R ? R.members.map((h) => h.botId) : ha(B)
  ), [ae, J] = r.useState(() => {
    const h = E && R ? R.members.map((P) => P.botId) : ha(B), j = E && R ? R.members : B;
    return Lt(j, h, "");
  }), [re, be] = r.useState(!1), [w, Me] = r.useState(""), [I, Ce] = r.useState("ai-ad-4bot-crew"), ue = r.useMemo(
    () => ua.find(
      (h) => h.templateId === I
    ) ?? ua[0],
    [I]
  ), [Pe, qe] = r.useState(
    ue.defaultGroupName
  ), [it, ye] = r.useState(""), [Ue, ot] = r.useState(
    () => ue.members.map((h) => h.roleKey)
  ), [Fe, Z] = r.useState(
    () => Object.fromEntries(
      ue.members.map((h) => [h.roleKey, h.defaultName])
    )
  ), [pe, we] = r.useState(
    () => ue.members.find((h) => h.isDefaultLead)?.roleKey ?? ue.members[0].roleKey
  ), [me, Se] = r.useState(!1), [De, Re] = r.useState(b), [Qe, et] = r.useState(b);
  b && !Qe ? (et(!0), Re(!0)) : !b && Qe && et(!1);
  const [tt, rt] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (te(a), q(!1));
  }, [t, a]);
  const Le = r.useMemo(() => {
    const h = D.map((P) => `${P.groupId}:${P.members.map((ve) => ve.botId).join(",")}`).join("|"), j = B.map((P) => P.botId).join(",");
    return `${h}::${j}`;
  }, [D, B]);
  r.useEffect(() => {
    if (!k) {
      const h = D.length > 0 ? "orca-group" : "custom-bots";
      if ($(h), h === "orca-group") {
        const j = D.find((P) => P.groupId === U) ?? D.find((P) => P.isVideoStudioCapable !== !1) ?? D[0];
        if (j) {
          H(j.groupId);
          const P = j.members.map((ve) => ve.botId);
          X(P), J(
            (ve) => Lt(j.members, P, ve)
          );
        }
      } else {
        const j = ha(B);
        X(j), J(
          (P) => Lt(B, j, P)
        );
      }
    }
  }, [Le, k]);
  const at = (h) => {
    const j = ua.find(
      (P) => P.templateId === h
    );
    j && (Ce(j.templateId), qe(j.defaultGroupName), ot(j.members.map((P) => P.roleKey)), Z(
      Object.fromEntries(j.members.map((P) => [P.roleKey, P.defaultName]))
    ), we(
      j.members.find((P) => P.isDefaultLead)?.roleKey ?? j.members[0].roleKey
    ), rt("idle"));
  }, Xe = (h) => {
    ot((j) => {
      if (j.includes(h)) {
        if (j.length <= 1) return j;
        const P = j.filter((ve) => ve !== h);
        return pe === h && P[0] && we(P[0]), P;
      }
      return [...j, h];
    });
  };
  if (!t) return null;
  const _e = D.filter(
    (h) => h.isVideoStudioCapable !== !1
  ), Ke = D.filter(
    (h) => h.isVideoStudioCapable === !1
  ), Te = w.trim().toLowerCase(), Be = Te ? Ke.map((h) => ({
    ...h,
    members: h.members.filter(
      (j) => j.displayName.toLowerCase().includes(Te) || j.specialtySummary.toLowerCase().includes(Te)
    )
  })).filter(
    (h) => h.name.toLowerCase().includes(Te) || h.members.length > 0
  ) : Ke, ie = _e.length > 0 ? re ? [..._e, ...Be] : _e : re ? Be : [], y = ie.find((h) => h.groupId === U) ?? ie[0] ?? null, ne = (h) => {
    if (q(!0), $(h), h === "custom-bots") {
      const j = ha(B);
      X(j), J(Lt(B, j, ""));
    } else if (y) {
      const j = y.members.map((P) => P.botId);
      X(j), J(Lt(y.members, j, ""));
    }
  }, le = (h) => {
    H(h.groupId);
    const j = h.members.map((P) => P.botId);
    X(j), J(Lt(h.members, j, ""));
  }, he = W === "orca-group" ? y?.members ?? [] : B, $e = W === "custom-bots" && Y === "local" ? B.filter((h) => !h.isRemoteHost) : he, de = new Set(V), mt = he.filter(
    (h) => de.has(h.botId)
  ), je = mt.length, At = he.length, pt = he.some((h) => !h.isRemoteHost), lt = he.some((h) => h.isRemoteHost === !0), Ge = pt && lt, He = (h) => {
    X((j) => {
      const P = j.includes(h), ve = P ? j.filter((Ve) => Ve !== h) : [...j, h];
      return P && ae === h ? J(Lt(he, ve, "")) : !P && !ae && J(h), ve;
    });
  }, Ee = (h) => {
    X((j) => j.includes(h) ? j : [...j, h]), J(h);
  }, Ne = () => {
    const h = $e.map((j) => j.botId);
    X((j) => {
      const P = Array.from(/* @__PURE__ */ new Set([...j, ...h]));
      return J(
        (ve) => Lt(he, P, ve)
      ), P;
    });
  }, Ye = () => {
    X([]), J("");
  }, st = () => {
    const h = he.filter((j) => !j.isRemoteHost).map((j) => j.botId);
    X(h), J(
      (j) => Lt(he, h, j)
    );
  }, kt = () => {
    if (je === 0) return;
    const h = mt.map((P) => P.botId), j = ae && h.includes(ae) ? ae : h[0] ?? null;
    if (W === "orca-group" && y) {
      T({
        groupId: y.groupId,
        groupName: y.name,
        memberBotIds: h,
        defaultResponderBotId: j
      });
      return;
    }
    T({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: h,
      defaultResponderBotId: j
    });
  }, gt = () => {
    const h = {};
    for (const P of Ue) {
      const ve = (Fe[P] ?? "").trim();
      ve && (h[P] = ve);
    }
    const j = it.trim();
    rt("idle"), L({
      templateId: ue.templateId,
      groupName: Pe.trim() || ue.defaultGroupName,
      selectedRoleKeys: [...Ue],
      memberNameOverrides: h,
      defaultLeadRoleKey: pe,
      ...j ? { worktreeSelector: j } : {}
    });
  }, Ct = () => {
    const h = ue.members.filter((j) => Ue.includes(j.roleKey)).map((j) => ({
      roleKey: j.roleKey,
      requestedName: (Fe[j.roleKey] ?? j.defaultName).trim(),
      isDefaultLead: j.roleKey === pe
    }));
    z({
      templateId: ue.templateId,
      groupName: Pe.trim() || ue.defaultGroupName,
      memberRequests: h
    });
  }, dt = N?.botPromptText ?? N?.guidedGroupSetupPayload?.starterPromptZh ?? null, Je = async () => {
    if (!dt || !K) return;
    let h = !1;
    try {
      h = !!await K(dt);
    } catch {
      h = !1;
    }
    h ? rt("copied") : (rt("failed"), Re(!0));
  }, ct = N?.memberStatuses ?? [], We = ct.filter(
    (h) => h.state === "ready_linked" || h.state === "created_missing_mcp"
  ).length, v = ct.length, m = D.length === 0 && B.length === 0, Q = f ? "正在接入本工程…" : W === "orca-group" && y ? `导入「${y.name}」（${je} 位成员）` : `接入已选 ${je} 位 Bot`, fe = (h) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: h }),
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
                onClick: Ne,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: Ye,
                children: "清空"
              }
            ),
            Ge && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: st,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            je,
            " / ",
            At,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: $e.map((j) => {
          const P = de.has(j.botId), ve = P && j.botId === ae, Ve = j.hostLabel ?? (j.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${P ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${j.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${j.botId}`,
                      "aria-label": `选择 ${j.displayName}`,
                      checked: P,
                      onChange: () => He(j.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${j.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${j.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${j.botId}`,
                          children: Ve
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${j.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: j.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: j.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ve ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${j.botId}`,
                    "aria-pressed": ve,
                    onClick: () => Ee(j.botId),
                    children: ve ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            j.botId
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
              onClick: g,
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
              onClick: () => te("import-group"),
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
              onClick: () => te("create-template"),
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
        x && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: x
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
                          className: `ovs-import-mode-btn ${W === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": W === "orca-group",
                          onClick: () => ne("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${W === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": W === "custom-bots",
                          onClick: () => ne("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  W === "orca-group" && Ke.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    re && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: w,
                        onChange: (h) => Me(h.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": re,
                        onClick: () => be((h) => !h),
                        children: re ? "收起其他项目群组" : `展开其他项目群组 (${Ke.length})`
                      }
                    )
                  ] }),
                  W === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${Y === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": Y === "local",
                            onClick: () => G("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${Y === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": Y === "all",
                            onClick: () => G("all"),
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
                      onClick: S,
                      children: u ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              m ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => te("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : W === "orca-group" ? ie.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      B.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => ne("custom-bots"),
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
                    children: ie.map((h) => {
                      const j = y?.groupId === h.groupId, P = h.hostLabel ?? (h.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${j ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${h.groupId}`,
                          "aria-pressed": j,
                          onClick: () => le(h),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: h.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${h.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${h.groupId}`,
                                    children: P
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  h.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.members.map((ve) => ve.displayName).join(" · ") })
                          ]
                        },
                        h.groupId
                      );
                    })
                  }
                ),
                y && fe(`成员勾选：${y.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || !y || je === 0,
                    onClick: kt,
                    children: Q
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                fe("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || je === 0,
                    onClick: kt,
                    children: Q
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
                  children: ua.map((h) => {
                    const j = h.templateId === ue.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${j ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${h.templateId}`,
                        "aria-pressed": j,
                        onClick: () => at(h.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: h.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              h.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: h.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: h.members.map((P) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: P.isDefaultLead ? `★ ${P.defaultName}` : P.defaultName }, P.roleKey)) })
                        ]
                      },
                      h.templateId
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
                  "aria-expanded": me,
                  onClick: () => Se((h) => !h),
                  children: me ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              me && /* @__PURE__ */ e.jsxs(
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
                            value: Pe,
                            onChange: (h) => qe(h.target.value),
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
                            value: it,
                            onChange: (h) => ye(h.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ue.members.map((h) => {
                      const j = Ue.includes(h.roleKey), P = h.roleKey === pe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${j ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${h.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${h.roleKey}`,
                                checked: j,
                                onChange: () => Xe(h.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${h.roleKey}`,
                                    disabled: !j,
                                    value: Fe[h.roleKey] ?? h.defaultName,
                                    onChange: (ve) => Z((Ve) => ({
                                      ...Ve,
                                      [h.roleKey]: ve.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !j,
                                    className: `ovs-crown-btn ${P ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${h.roleKey}`,
                                    onClick: () => we(h.roleKey),
                                    children: P ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.purposeOneLine })
                            ] })
                          ] })
                        },
                        h.roleKey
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
                    disabled: f || Ue.length === 0,
                    onClick: gt,
                    children: f ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: f,
                    onClick: Ct,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              ct.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            We,
                            " / ",
                            v
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: ct.map((h) => {
                      const j = ws[h.state] ?? ws.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${h.roleKey}`,
                          "data-approval-state": h.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: h.isDefaultLead ? `★ ${h.displayName}` : h.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${j.cls}`, children: j.label })
                          ]
                        },
                        h.roleKey
                      );
                    }) })
                  ]
                }
              ),
              dt && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": De,
                    onClick: () => Re((h) => !h),
                    children: De ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                De && /* @__PURE__ */ e.jsxs(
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
                          children: dt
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
                            Je();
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
function to(t) {
  return qt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function _o({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: i,
  conflictSessions: o,
  autoApprovePolicy: u,
  conflictAuditLog: f,
  rolledBackAuditIds: N,
  activeComparePatchId: p,
  activeCompareCandidateId: d,
  onClose: x,
  onAcceptPatch: b,
  onRejectPatch: g,
  onToggleComparePatch: S,
  onSelectNeedsMeOption: T,
  onFreeformNeedsMeReply: L,
  onToggleSplitCompareCandidate: z,
  onToggleAutoApprovePolicy: K,
  onRollbackConflictAudit: D
}) {
  if (!t) return null;
  const B = new Set(N), E = [...f].reverse().find((R) => !B.has(R.auditId));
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
              onClick: x,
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
              const A = R.conflictId ? o.find((te) => te.conflictId === R.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Us,
                {
                  locale: a,
                  card: R,
                  activePlan: i,
                  conflictSession: A,
                  autoApprovePolicy: u,
                  conflictAuditLog: f,
                  rolledBackAuditIds: N,
                  activeCompareCandidateId: d,
                  onSelectOption: T,
                  onFreeformReply: L,
                  onToggleSplitComparePatch: z,
                  onToggleAutoApprovePolicy: K,
                  onRollbackConflictAudit: D
                },
                R.decisionId
              );
            })
          }
        ),
        E && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                E.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => D(E.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((R) => {
          const A = to(R.authorBotId), te = p === R.patchId;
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
                      onClick: () => b(R.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${te ? "aio-btn-active" : ""}`,
                      onClick: () => S(R.patchId),
                      children: te ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => g(R.patchId),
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
const ao = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function To({ project: t, clip: a, queueAvailable: s, ready: n, quote: i, run: o, adopt: u, audition: f, openSettings: N, focusPrompt: p }) {
  const [d, x] = r.useState(!1), [b, g] = r.useState([]), [S, T] = r.useState(""), L = r.useRef(null);
  r.useEffect(() => {
    p && L.current?.focus();
  }, [p]);
  const [z, K] = r.useState(5), [D, B] = r.useState("480p"), [E, R] = r.useState("16:9"), [A, te] = r.useState(!1), [W, $] = r.useState({}), [k, q] = r.useState(), [Y, G] = r.useState(!1), [U, H] = r.useState(), V = t.modelPoolConfig ?? Es, X = r.useMemo(() => Ts(V.customFalEndpoints).filter((I) => I.modality === "video" && V.enabledModelIds.includes(I.modelId)), [V]), ae = a?.id ?? "new-shot", J = r.useMemo(() => {
    const I = b.filter((ue) => X.some((Pe) => Pe.modelId === ue)), Ce = (ue) => W[ue]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: ae,
      prompt: S.trim(),
      endpointIds: (I.length ? I : X.slice(0, 1).map((ue) => ue.modelId)).slice(0, d ? 3 : 1),
      dispatchMode: d ? "multi_model" : "single",
      durationSec: z,
      resolution: D,
      aspectRatio: E,
      audio: A,
      startImageUrl: W.startImageUrl?.trim() || void 0,
      endImageUrl: W.endImageUrl?.trim() || void 0,
      videoUrl: W.videoUrl?.trim() || void 0,
      referenceImageUrls: Ce("referenceImageUrls"),
      referenceVideoUrls: Ce("referenceVideoUrls"),
      referenceAudioUrls: Ce("referenceAudioUrls")
    };
  }, [S, X, b, d, ae, t.id, z, D, E, A, W]);
  r.useEffect(() => {
    if (!s || !n || !i || !J.prompt || !J.endpointIds.length || !J.durationSec || J.durationSec < 2 || J.durationSec > 45) return;
    let I = !0;
    const Ce = setTimeout(() => {
      i(J).then((ue) => {
        I && q({ request: J, quote: ue });
      }).catch(() => {
        I && q({ request: J, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      I = !1, clearTimeout(Ce);
    };
  }, [s, n, i, J, t.costLedger, t.budgetGuard]);
  const re = k?.request === J ? k.quote : void 0, be = re?.ok ? re.reservedCostUsd : re?.estimatedCostUsd, w = t.tracks.filter((I) => I.kind === "take-candidates").flatMap((I) => I.clips.flatMap((Ce) => Ce.takes.filter((ue) => ue.mediaRef.metadata?.gatewayProviderId === "fal").map((ue) => ({ carrier: Ce, take: ue })))), Me = async () => {
    if (!(Y || !re?.ok)) {
      G(!0), H(void 0);
      try {
        H(await o({ ...J, confirmedMaxCostUsd: re.reservedCostUsd }));
      } catch {
        H({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        G(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: L, value: S, maxLength: 4e3, disabled: Y, onChange: (I) => T(I.target.value) })
    ] }),
    s ? n ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: Y, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: d, onChange: (I) => x(I.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: d,
            value: d ? [...J.endpointIds] : J.endpointIds[0] ?? "",
            onChange: (I) => g(Array.from(I.target.selectedOptions, (Ce) => Ce.value).slice(0, 3)),
            children: [
              !X.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              X.map((I) => /* @__PURE__ */ e.jsx("option", { value: I.modelId, children: I.displayName }, I.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: N, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: z, onChange: (I) => K(Number(I.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: D, onChange: (I) => B(ts.parse(I.target.value)), children: ts.options.map((I) => /* @__PURE__ */ e.jsx("option", { children: I }, I)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: E, onChange: (I) => R(as.parse(I.target.value)), children: as.options.map((I) => /* @__PURE__ */ e.jsx("option", { children: I }, I)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: A, onChange: (I) => te(I.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        ao.map(([I, Ce]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          Ce,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: W[I] ?? "",
              placeholder: I.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ue) => $({ ...W, [I]: ue.target.value })
            }
          )
        ] }, I))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        be !== void 0 && `预占 $${be.toFixed(2)} · `,
        re?.ok ? "预算充足" : re?.messageZh ?? "填写生成参数后显示预算与费用。",
        re?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Me(), disabled: !re?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: N, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (Y || U) && /* @__PURE__ */ e.jsx("p", { role: "status", children: Y ? "正在生成并下载候选镜头…" : U?.messageZh }),
    U?.lanes?.filter((I) => !I.ok).map((I) => /* @__PURE__ */ e.jsxs("small", { children: [
      I.endpointId,
      "：",
      I.errorMessage ?? "生成失败"
    ] }, I.endpointId)),
    w.map(({ carrier: I, take: Ce }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: Ce.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => f(I.id, Ce.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => u(Ce.id), children: "采用到主轨 V1" })
    ] }, Ce.id))
  ] });
}
export {
  fo as A,
  Ln as B,
  mo as D,
  wo as E,
  To as F,
  ko as G,
  uo as I,
  xo as M,
  jo as O,
  _o as P,
  Co as S,
  Mo as T,
  cs as W,
  lo as a,
  ba as b,
  ls as c,
  Vn as d,
  co as e,
  ro as f,
  oa as g,
  go as h,
  Ws as i,
  bo as j,
  No as k,
  yo as l,
  vo as m,
  So as n,
  Io as o,
  oo as p,
  Hi as q,
  rs as r,
  po as s,
  Ri as t,
  ho as u,
  js as v
};
