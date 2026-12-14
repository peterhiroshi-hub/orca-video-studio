/* Bundled offline from IcestoneTech/video-studio-core@60627ccf001a7e5f176e3e93ad3652fc53a3a5f0 (@ovs/workbench-ui) */
import { $ as la, E as Be, a0 as Ia, u as on, z as rn, i as Dt, J as Es, B as Na, a1 as ln, a2 as dn, a3 as cn, a4 as un, h as Qa, a5 as Jt, a6 as Yt, a7 as es, a8 as ts, a9 as mn, aa as $s, ab as as, ac as pn, BROADCAST_MENTION_ALIASES as hn, ad as bn, ae as Fs, af as fn, ag as xn, I as ss, ah as vn, getMathExplainerTemplate as ya, e as gn, d as Nn, MATH_EXPLAINER_TEMPLATES as ns, ai as yn, D as jn, aj as kn, ak as Cn, al as wn, am as Va, an as Sn, ao as Ma, ap as Ds, aq as In, ar as Mn, as as _n, at as Rs, au as As, av as Tn, aw as En, ax as $n, ay as Fn, az as ba, H as is, k as os } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Dn, a as Rn, e as Os, N as An, r as _a, C as On, b as Ta, W as Pn, p as zn, d as Ln, g as Ps, f as Bn, h as Hn, i as fa, j as Wn, k as Un, l as Vn, m as ja, n as zs, o as Ea, M as rs, P as ls } from "./ovs-engines.js";
const Zn = Dn();
function da(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...Zn])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function ds(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Os(t) };
  } catch (a) {
    return a instanceof An ? {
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
function cs() {
  return new Pn();
}
function po(t) {
  return zn(t);
}
function Ls(t, a, s) {
  const n = t ? a?.[t] : void 0;
  if (!n) return;
  const i = s?.fromSeed ? a?.[s.fromSeed] : n, o = s?.toSeed ? a?.[s.toSeed] : n;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !o))
    return { source: n, from: i, to: o };
}
function La(t, a, s) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const n = Rn(a, s);
  if (typeof document > "u") return n;
  const i = document.createElement("canvas");
  i.width = a, i.height = s;
  const o = i.getContext("2d");
  if (!o) return n;
  const u = o.createImageData(a, s);
  u.data.set(n.data), o.putImageData(u, 0, 0);
  const f = a * 0.075, y = a - 2 * f, p = s / 180;
  return o.fillStyle = "#ae8c67", o.fillRect(f, s * 0.18, a * 0.07, Math.max(1, 2 * p)), o.font = `600 ${11 * p}px monospace`, o.fillText(`STORYBOARD  /  ${la(t.timelineStart)}  /  ${Be(t.sourceRange.duration).toFixed(2)}s`, f, s * 0.31, y), o.fillStyle = "#f1ede7", o.font = `600 ${27 * p}px system-ui`, o.fillText(t.name, f, s * 0.49, y), o.fillStyle = "#c3bbb1", o.font = `${12 * p}px system-ui`, ([t.metadata?.label === t.name ? void 0 : t.metadata?.label, t.metadata?.notes, t.metadata?.prompt].filter((b) => typeof b == "string").join(" · ").match(/.{1,52}/gu)?.slice(0, 3) ?? []).forEach((b, g) => o.fillText(b, f, s * (0.61 + g * 0.085), y)), { width: a, height: s, data: o.getImageData(0, 0, a, s).data };
}
function us(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = t.transitionBlend, i = Ls(t.activeClip?.id, t.decodedFrames, n), o = i ? void 0 : La(t.activeClip, a, s);
  if (o) {
    const y = { graph: t.graph, sourceFrame: o, luts: da(t.luts) };
    return t.renderer?.renderFrame(y) ?? _a(y, t.capability);
  }
  if (!i)
    return {
      frame: Ta(a, s, [10, 14, 24, 255]),
      plan: Os(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? On,
      renderTimeMs: 0
    };
  const { source: u } = i, f = da(t.luts);
  if (n) {
    const y = i.from && !n.fadeFromBlack ? i.from : Ta(a, s, [10, 14, 24, 255]), p = i.to && !n.fadeToBlack ? i.to : Ta(a, s, [10, 14, 24, 255]), d = t.graph.nodes.find((b) => b.kind === "output"), x = d ? t.graph.edges.find((b) => b.toNodeId === d.id) : void 0;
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
        sourceFrame: y,
        secondarySources: { secondary: p },
        luts: f
      }) : _a(
        {
          graph: b,
          sourceFrame: y,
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
  }) : _a(
    {
      graph: t.graph,
      sourceFrame: u,
      luts: f
    },
    t.capability
  );
}
const Kn = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Za = null;
function Ka(t, a = {}) {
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
function Gn(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (x) => x.kind !== "take-candidates"
  ), o = t.tracks.length - i.length, u = i.reduce(
    (x, b) => x + b.clips.length,
    0
  ), f = t.tracks.reduce((x, b) => x + b.clips.length, 0);
  if (a === "otio") {
    const x = ms(t, "otio", s);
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
    const x = ms(t, "fcpxml", s);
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
  const y = Ka(t, s.localRender), p = s.alphaMode ?? "none", d = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: y.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: d,
        alphaMode: p,
        localRender: y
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
      { label: "Codec", value: y.videoCodec },
      { label: "Container", value: y.container },
      { label: "Alpha", value: p }
    ]
  };
}
function ga(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Za;
  if (!n)
    return Gn(t, a, s);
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
  const y = f !== void 0 && Object.keys(f).length > 0, p = n.planFfmpegRender(t, o, {
    outputDir: u,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...y ? { commercialMotionOverlayMap: f } : {},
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
async function qn(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return ga(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : Za, i = n ? n.createDefaultLocalRenderSpec(t, s.localRender) : Ka(t, s.localRender), o = s.outputDir ?? ".work/renders", f = {
      ...await s.captureOverlayAssets(t, i, {
        outputDir: o,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return ga(t, a, {
      ...s,
      overlayAssets: f
    });
  }
  return ga(t, a, s);
}
function ms(t, a, s = {}) {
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
  const o = s.provider !== void 0 ? s.provider : Za, u = o ? o.createDefaultLocalRenderSpec(t, s.localRender) : Ka(t, s.localRender);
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
function Xn(t, a) {
  const s = Na(t), n = Na(a);
  return s.num === n.num && s.den === n.den;
}
function Ba(t, a) {
  return Xn(t.rate, a) ? { value: t.value, rate: a } : Es(t, a, "nearest");
}
function ho(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Ht(t, a) {
  return Ba(t.sourceRange.duration, a).value;
}
function Yn(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let i = n * a;
  for (const o of t.tracks)
    for (const u of o.clips) {
      const f = u.timelineStart.value + Ht(u, s);
      f > i && (i = f);
    }
  return Math.max(n, i);
}
function ps(t, a) {
  if (a === "in")
    return $a.find((n) => n > t + 1e-6) ?? Xt;
  for (let s = $a.length - 1; s >= 0; s--) {
    const n = $a[s];
    if (n < t - 1e-6)
      return n;
  }
  return qt;
}
function Jn(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const i of n.markers)
        if (i.kind === "beat" && i.beat) {
          const o = Ba(i.time, a);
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
        const o = Ba(i.sourceRange.duration, a);
        for (const u of i.beatMarkers) {
          if (u.time.value < 0 || on(u.time, o) > 0) continue;
          const f = rn(i.timelineStart, u.time, a);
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
function Qn(t, a, s) {
  const n = Math.max(0, Math.floor(t)), i = Math.max(1, n), o = Math.max(1, Math.round(a)), u = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, f = Math.max(1, Math.round(o * u)), y = [4, 5, 3, 2].find(
    (b) => f >= b && f % b === 0
  ), p = y ?? (f >= 4 ? 4 : Math.max(1, f)), d = [];
  let x = -1;
  for (let b = 0; b <= n; b += f) {
    b !== x && (d.push({
      frame: b,
      pct: Math.min(100, b / i * 100),
      label: la(Dt(b, a)),
      isMajor: !0
    }), x = b);
    for (let g = 1; g < p; g += 1) {
      const w = y ? b + f / y * g : b + Math.round(f * g / p);
      w <= x || w >= b + f || w > n || (d.push({
        frame: w,
        pct: Math.min(100, w / i * 100),
        label: "",
        isMajor: !1
      }), x = w);
    }
  }
  return d;
}
function ei(t, a = 48) {
  let s = 2166136261;
  for (let o = 0; o < t.length; o++)
    s ^= t.charCodeAt(o), s = Math.imul(s, 16777619);
  const n = [], i = Math.max(8, a);
  for (let o = 0; o < i; o++) {
    s = Math.imul(s ^ o + 1, 1664525) + 1013904223;
    const u = (s >>> 0) % 1e3 / 1e3, f = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), y = 0.2 + (0.45 * u + 0.3 * f);
    n.push(Number(Math.min(0.95, Math.max(0.18, y)).toFixed(3)));
  }
  return n;
}
function bo(t) {
  return ln(t);
}
function fo(t, a) {
  return dn(t, a);
}
const hs = Object.freeze([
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
]), xo = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), vo = Object.freeze([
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
function go(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, a)), o = Math.round(n * s), u = new Float32Array(o), f = Math.round(60 / i * s), y = Math.round(0.025 * s);
  for (let p = 0; p < o; p += f) {
    const d = Math.min(o, p + y);
    for (let x = p; x < d; x += 1) {
      const b = 1 - (x - p) / y, g = (x - p) / s;
      u[x] = 0.85 * b * Math.sin(2 * Math.PI * 120 * g);
    }
  }
  return u;
}
const Bs = "ovs.workbench.layout.v1", Hs = 356, Wt = 304, ti = 580, Ws = 312, Ut = 240, ai = 540, Us = 260, Fa = 168, si = 52, ra = 8, Vs = 42, ni = 360, ii = 260, oi = 300, Zs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function It(t, a, s) {
  const n = Math.max(a, s), i = Math.round(t);
  return Math.max(a, Math.min(n, i));
}
function Ks(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function ri(t, a, s) {
  const n = (a ? ra : 0) + (s ? ra : 0), u = (a ? Wt : 0) + (s ? Ut : Vs) + n, f = Math.min(
    ni,
    Math.max(ii, t - u)
  );
  return t < 480 ? Math.min(f, Math.max(180, Math.floor(t * 0.45))) : f;
}
function Da(t, a, s, n) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(a) && a > 0 ? a : 900, u = n?.leftHubActive ?? !0, f = n?.rightDrawerOpen ?? !0, y = (u ? ra : 0) + (f ? ra : 0), p = ri(
    i,
    u,
    f
  ), d = Math.max(
    180,
    Math.min(ti, Math.floor(i * 0.45))
  ), x = Math.max(
    180,
    Math.min(ai, Math.floor(i * 0.4))
  );
  let b, g, w, _, B, z;
  if (u && f) {
    const X = Math.max(
      0,
      Math.floor(i - y - p)
    ), U = Math.min(Wt, d), E = Math.min(Ut, x);
    b = It(s.leftHubWidth, U, d), g = It(
      s.rightDrawerWidth,
      E,
      x
    );
    let C = b + g - X;
    if (C > 0) {
      const q = Math.max(0, g - E), W = Math.min(C, q);
      g -= W, C -= W;
    }
    if (C > 0) {
      const q = Math.max(0, b - U), W = Math.min(C, q);
      b -= W, C -= W;
    }
    if (C > 0) {
      const q = Math.min(C, Math.max(0, g - 160));
      g -= q, C -= q;
    }
    if (C > 0) {
      const q = Math.min(C, Math.max(0, b - 180));
      b -= q, C -= q;
    }
    if (C > 0) {
      const q = Math.min(C, g);
      g -= q, C -= q, b = Math.max(0, b - C);
    }
    const G = Math.max(
      0,
      Math.floor(i - g - y - p)
    ), Q = Math.max(
      0,
      Math.floor(i - b - y - p)
    );
    _ = Math.max(b, Math.min(d, G)), w = Math.min(Wt, _), z = Math.max(g, Math.min(x, Q)), B = Math.min(Ut, z);
  } else if (u) {
    const X = Math.max(
      0,
      Math.floor(
        i - Vs - y - p
      )
    );
    _ = Math.max(
      Math.min(Wt, X),
      Math.min(d, X)
    ), w = Math.min(Wt, _), b = It(s.leftHubWidth, w, _), z = x, B = Math.min(Ut, z), g = It(s.rightDrawerWidth, B, z);
  } else if (f) {
    const X = Math.max(
      0,
      Math.floor(i - y - p)
    );
    z = Math.max(
      Math.min(Ut, X),
      Math.min(x, X)
    ), B = Math.min(Ut, z), g = It(s.rightDrawerWidth, B, z), _ = d, w = Math.min(Wt, _), b = It(s.leftHubWidth, w, _);
  } else
    _ = d, w = Math.min(Wt, _), b = It(s.leftHubWidth, w, _), z = x, B = Math.min(Ut, z), g = It(s.rightDrawerWidth, B, z);
  const K = si + ra, D = Math.max(
    0,
    Math.floor(o - K - Fa)
  ), P = Math.min(
    oi,
    D
  ), T = Math.max(
    Fa,
    Math.floor(o - K - P)
  ), R = Math.min(Fa, T), A = It(
    s.timelineHeight,
    R,
    T
  );
  return {
    leftHubWidth: b,
    rightDrawerWidth: g,
    timelineHeight: A,
    bounds: {
      leftMin: w,
      leftMax: _,
      rightMin: B,
      rightMax: z,
      timelineMin: R,
      timelineMax: T
    }
  };
}
function li() {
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
    const n = s, i = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, o = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, u = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, f = Ks(n.trackDensity) ? n.trackDensity : t.trackDensity;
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
function di(t) {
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
function bs() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function No(t, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [i, o] = r.useState(
    () => li()
  ), [u, f] = r.useState(() => bs()), [y, p] = r.useState("none"), [d, x] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const W = () => {
      const Y = t.current?.getBoundingClientRect(), te = bs(), J = Y && Number.isFinite(Y.width) && Y.width > 0 ? Math.round(Y.width) : te.width, de = Y && Number.isFinite(Y.height) && Y.height > 0 ? Math.round(Y.height) : te.height;
      f(
        (fe) => fe.width === J && fe.height === de ? fe : { width: J, height: de }
      );
    };
    W(), window.addEventListener("resize", W);
    let H = null;
    return typeof ResizeObserver < "u" && t.current && (H = new ResizeObserver((V) => {
      const Y = V[0];
      if (!Y) return;
      const { width: te, height: J } = Y.contentRect;
      if (te > 0 && J > 0) {
        const de = Math.round(te), fe = Math.round(J);
        f(
          (S) => S.width === de && S.height === fe ? S : { width: de, height: fe }
        );
      }
    }), H.observe(t.current)), () => {
      window.removeEventListener("resize", W), H?.disconnect();
    };
  }, [t]);
  const b = r.useMemo(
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
  ), { bounds: g, leftHubWidth: w, rightDrawerWidth: _, timelineHeight: B } = b, z = i.trackDensity, K = Zs[z], D = r.useCallback(
    (W) => {
      o((H) => {
        const V = W(H);
        return di(V), V;
      });
    },
    []
  ), P = r.useCallback(
    (W) => {
      Number.isFinite(W) && D((H) => {
        const V = Da(
          u.width,
          u.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), Y = It(
          W,
          V.bounds.leftMin,
          V.bounds.leftMax
        ), te = s && n && H.rightDrawerWidth > V.rightDrawerWidth ? V.rightDrawerWidth : H.rightDrawerWidth;
        return H.leftHubWidth === Y && H.rightDrawerWidth === te ? H : { ...H, leftHubWidth: Y, rightDrawerWidth: te };
      });
    },
    [u.width, u.height, s, n, D]
  ), T = r.useCallback(() => {
    P(Hs);
  }, [P]), R = r.useCallback(
    (W) => {
      Number.isFinite(W) && D((H) => {
        const V = Da(
          u.width,
          u.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), Y = It(
          W,
          V.bounds.rightMin,
          V.bounds.rightMax
        ), te = s && n && H.leftHubWidth > V.leftHubWidth ? V.leftHubWidth : H.leftHubWidth;
        return H.rightDrawerWidth === Y && H.leftHubWidth === te ? H : { ...H, leftHubWidth: te, rightDrawerWidth: Y };
      });
    },
    [u.width, u.height, s, n, D]
  ), A = r.useCallback(() => {
    R(Ws);
  }, [R]), X = r.useCallback(
    (W) => {
      if (!Number.isFinite(W)) return;
      const H = It(
        W,
        g.timelineMin,
        g.timelineMax
      );
      D(
        (V) => V.timelineHeight === H ? V : { ...V, timelineHeight: H }
      );
    },
    [g.timelineMin, g.timelineMax, D]
  ), U = r.useCallback(() => {
    const W = It(
      Us,
      g.timelineMin,
      g.timelineMax
    );
    D((H) => ({ ...H, timelineHeight: W }));
  }, [g.timelineMin, g.timelineMax, D]), E = r.useCallback(
    (W) => {
      Ks(W) && D(
        (H) => H.trackDensity === W ? H : { ...H, trackDensity: W }
      );
    },
    [D]
  ), C = r.useCallback(() => {
    p((W) => W === "preview" ? "none" : "preview");
  }, []), G = r.useCallback(() => {
    p((W) => W === "timeline" ? "none" : "timeline");
  }, []), Q = r.useCallback(() => {
    p("none");
  }, []), q = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${w}px`,
      "--aio-right-drawer-width": `${_}px`,
      "--aio-timeline-height": `${B}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [w, _, B, K]
  );
  return {
    leftHubWidth: w,
    rightDrawerWidth: _,
    timelineHeight: B,
    trackDensity: z,
    trackRowHeight: K,
    bounds: g,
    expandedZone: y,
    isResizing: d,
    layoutStyle: q,
    setLeftHubWidth: P,
    resetLeftHubWidth: T,
    setRightDrawerWidth: R,
    resetRightDrawerWidth: A,
    setTimelineHeight: X,
    resetTimelineHeight: U,
    setTrackDensity: E,
    toggleExpandPreview: C,
    toggleExpandTimeline: G,
    restoreExpandedZone: Q,
    setIsResizing: x
  };
}
const ci = 16;
function yo({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: i,
  max: o,
  reverseDelta: u = !1,
  stepPx: f = ci,
  title: y,
  onResizeStart: p,
  onResize: d,
  onResizeEnd: x,
  onReset: b
}) {
  const [g, w] = r.useState(!1), _ = r.useRef(null), B = r.useRef(null), z = r.useRef({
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
    const T = _.current;
    if (T) {
      if (_.current = null, B.current = null, T.cleanup(), T.captureElement && typeof T.captureElement.releasePointerCapture == "function")
        try {
          T.captureElement.releasePointerCapture(T.pointerId);
        } catch {
        }
      w(!1), z.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    K();
  }, [K]);
  const D = (T) => {
    if (typeof T.button == "number" && T.button !== 0) return;
    T.preventDefault(), T.stopPropagation(), K();
    const R = T.currentTarget, A = T.pointerId;
    if (B.current = A, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(A);
      } catch {
      }
    const X = a === "vertical" ? T.clientX : T.clientY, U = n, E = (G) => {
      const Q = G;
      if (B.current !== null && typeof Q.pointerId == "number" && Q.pointerId !== B.current)
        return;
      const q = z.current, W = q.orientation === "vertical" ? Q.clientX : Q.clientY;
      if (!Number.isFinite(W)) return;
      const H = W - X, V = q.reverseDelta ? -H : H, Y = Math.max(
        q.min,
        Math.min(Math.max(q.min, q.max), Math.round(U + V))
      );
      q.onResize(Y);
    }, C = (G) => {
      G.type !== "blur" && B.current !== null && typeof G.pointerId == "number" && G.pointerId !== B.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", E), window.addEventListener("pointerup", C), window.addEventListener("pointercancel", C), window.addEventListener("blur", C)), _.current = {
      startPos: X,
      startValue: U,
      pointerId: T.pointerId,
      captureElement: R,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", C), window.removeEventListener("pointercancel", C), window.removeEventListener("blur", C));
      }
    }, w(!0), p?.();
  }, P = (T) => {
    let R = 0;
    if (a === "vertical" ? T.key === "ArrowRight" ? R = 1 : T.key === "ArrowLeft" && (R = -1) : T.key === "ArrowDown" ? R = 1 : T.key === "ArrowUp" && (R = -1), R === 0) return;
    T.preventDefault();
    const A = (u ? -R : R) * f, X = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(n + A))
    );
    d(X);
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
      title: y ?? s,
      "data-testid": t,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: D,
      onKeyDown: P,
      onDoubleClick: (T) => {
        T.preventDefault(), T.stopPropagation(), b();
      }
    }
  );
}
function ui(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function mi(t, a, s, n, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const u = s?.liveSyncPhase;
  return u === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : u === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : u === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function pi(t, a) {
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
function jo({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: u = !1,
  orcaConnection: f,
  orcaHostProbe: y,
  activeBotCount: p,
  pendingProposalCount: d,
  pendingNeedsMeCount: x = 0,
  githubBinding: b,
  orcaPopoverOpen: g,
  githubPopoverOpen: w,
  systemPopoverOpen: _,
  onRenameProject: B,
  onToggleOrcaPopover: z,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: D,
  onTogglePluginProposals: P,
  onOpenExportModal: T,
  onToggleLocale: R,
  onToggleSystemPopover: A
}) {
  const [X, U] = r.useState(!1), [E, C] = r.useState(t), G = () => {
    U(!1);
    const V = E.trim();
    V && V !== t ? B(V) : C(t);
  }, Q = ui(y, f), q = mi(
    a,
    y,
    f,
    p,
    d,
    x
  ), W = pi(a, b), H = d + x;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          X ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: E,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (V) => C(V.target.value),
              onBlur: G,
              onKeyDown: (V) => {
                V.key === "Enter" && G(), V.key === "Escape" && (C(t), U(!1));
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
                C(t), U(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Q}`, "aria-hidden": "true" }),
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
              onClick: T,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${_ ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": _,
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Q}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: q })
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
              onClick: K,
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
              onClick: T,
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
              className: `aio-icon-btn ${_ ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": _,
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
const hi = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function bi(t, a, s) {
  const n = s?.x ?? 0.5, i = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + i * 24)
    };
  const o = hi[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(o.x + (n - 0.5) * 90),
    y: Math.round(o.y + (i - 0.5) * 40)
  };
}
function fi(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (i) {
      const o = t.getBoundingClientRect(), u = i.getBoundingClientRect();
      if (u.width > 0 && u.height > 0) {
        const f = a.relativeOffset?.x ?? 0.5, y = a.relativeOffset?.y ?? 0.5, p = u.left - o.left + u.width * f, d = u.top - o.top + u.height * y, x = Math.max(24, o.width - 320), b = Math.max(24, o.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(x, p))),
          y: Math.round(Math.max(12, Math.min(b, d)))
        };
      }
    }
  }
  return bi(a.targetAnchor, s, a.relativeOffset);
}
function Gs(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function ko({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [i, o] = r.useState(
    () => n ?? Date.now()
  ), [u, f] = r.useState(0), y = n ?? i;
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
    () => t.filter((d) => Gs(d, y)).map((d, x) => ({
      bot: d,
      point: fi(a?.current, d, x)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, y, a, u]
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
const xi = 8, na = 0.05, vi = 184;
function fs(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, i = (y) => {
    a && t.onMove(y);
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
      } catch (y) {
        t.onCommitError?.(y);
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
function gi() {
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
function Ni(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function yi(t, a) {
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
function ji(t) {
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
function ki(t, a) {
  const s = Math.max(1, Ht(t, a)), i = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const u = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, u);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function Ci(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function xs(t) {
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
function Co({
  onImportMedia: t,
  importingMedia: a,
  locale: s,
  project: n,
  tracks: i,
  playhead: o,
  selectedClipId: u,
  botPresence: f,
  botActions: y,
  canUndo: p = !1,
  canRedo: d = !1,
  lastTimelineError: x = null,
  nowMs: b,
  onSelectClip: g,
  onScrubPlayhead: w,
  onSplitAtPlayhead: _,
  onSplitClipAtFrame: B,
  onMoveClip: z,
  onTrimClip: K,
  onRippleDeleteClip: D,
  onCloseTrackGaps: P,
  onSnapCutsToBeats: T,
  onToggleTrackSolo: R,
  onToggleTrackMute: A,
  onToggleTrackLock: X,
  onAddVideoTrack: U,
  onAddAudioTrack: E,
  onInsertMediaClip: C,
  onUpsertSubtitleCue: G,
  onUndo: Q,
  onRedo: q,
  onBeginTimelineTransaction: W,
  onEndTimelineTransaction: H,
  trackDensity: V,
  onChangeTrackDensity: Y,
  isExpanded: te = !1,
  onToggleExpand: J
}) {
  const [de, fe] = r.useState("select"), [S, Se] = r.useState(!0), [M, je] = r.useState(1), [pe, Pe] = r.useState("standard"), at = V ?? pe, Je = r.useCallback(
    (c) => {
      Y ? Y(c) : Pe(c);
    },
    [Y]
  ), ke = r.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const F = Math.max(qt, Math.min(Xt, c)), $ = Math.round(F / na) * na, L = Math.max(qt, Math.min(Xt, $));
    return Number(L.toFixed(2));
  }, []), [Ue, st] = r.useState(!1), [De, Z] = r.useState(null), [ue, Ce] = r.useState(
    null
  ), [me, Ie] = r.useState(null), [He, ze] = r.useState(null), [Ze, qe] = r.useState(null), [Qe, bt] = r.useState(
    () => b ?? Date.now()
  ), nt = r.useRef(null), ut = r.useRef(null), rt = r.useRef(null), _e = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ke = r.useRef(null), Ee = r.useRef(null), Le = r.useRef(null);
  Le.current = me;
  const ce = r.useRef(null);
  ce.current = He;
  const N = r.useRef(
    gi()
  ), ie = r.useRef(null), oe = r.useRef(null), be = b ?? Qe;
  r.useEffect(() => {
    if (b !== void 0 || f.length === 0) return;
    bt(Date.now());
    const c = setInterval(() => {
      bt(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [b, f]), r.useEffect(() => () => {
    ie.current?.dispose(), ie.current = null, Ke.current && clearTimeout(Ke.current), Ee.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Ee.current);
  }, []);
  const We = r.useCallback((c) => {
    qe(c), Ke.current && clearTimeout(Ke.current), Ke.current = setTimeout(() => {
      qe(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!x) {
      oe.current = null;
      return;
    }
    x !== oe.current && (oe.current = x, We(x));
  }, [x, We]);
  const re = n.settings.fps, et = Yn(n, 15), ge = M < 1 ? Math.max(et, Math.round(et / M)) : et, ft = r.useMemo(
    () => i.reduce((c, F) => c + F.clips.length, 0),
    [i]
  ) === 0, xt = r.useMemo(
    () => yi(i, s),
    [i, s]
  ), it = r.useMemo(() => Jn(n), [n]), Ve = r.useMemo(
    () => it.filter((c) => c.isDownbeat).map((c) => c.frame),
    [it]
  ), Re = r.useMemo(
    () => cn(n),
    [n]
  ), Me = r.useMemo(
    () => Qn(ge, re, M),
    [ge, re, M]
  ), mt = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, ge) * 100)
  );
  _e.current = { zoom: M, displayTotalFrames: ge, playheadPct: mt };
  const ot = r.useCallback(
    (c, F) => {
      const $ = c.getBoundingClientRect(), L = nt.current?.getBoundingClientRect() ?? null, se = c.scrollLeft, ne = c.clientWidth > 0 ? c.clientWidth : $.width, I = L && L.width > 0 ? Math.max(0, L.left - $.left + se) : vi, ve = L && L.width > 0 ? L.width : c.scrollWidth > I ? c.scrollWidth - I : ne > I ? Math.max(
        1,
        (F > 1 ? ne * F : ne) - I
      ) : 0, Fe = c.scrollWidth > ne ? c.scrollWidth - ne : F > 1 && ne > 0 ? Math.max(0, Math.round(ne * F) - ne) : 0;
      return {
        scrollRect: $,
        rulerRect: L,
        oldScrollLeft: se,
        viewportWidth: ne,
        gutterWidth: I,
        trackWidth: ve,
        maxScrollLeft: Fe
      };
    },
    []
  ), tt = r.useCallback(
    (c) => {
      const F = ut.current;
      if (!F) return;
      const $ = _e.current, L = ot(F, $.zoom);
      if (L.trackWidth <= 0) return;
      let se;
      if (typeof c == "number" && Number.isFinite(c))
        se = c;
      else {
        const Fe = L.scrollRect.left + L.gutterWidth - L.oldScrollLeft + $.playheadPct / 100 * L.trackWidth, ht = L.scrollRect.left + L.gutterWidth, kt = L.scrollRect.left + L.viewportWidth;
        Fe >= ht && Fe <= kt ? se = Fe : se = ht + Math.max(0, kt - ht) / 2;
      }
      const ne = se - L.scrollRect.left - L.gutterWidth, ve = (L.oldScrollLeft + ne) / L.trackWidth * Math.max(1, $.displayTotalFrames);
      rt.current = {
        anchorFrame: ve,
        anchorViewportOffset: ne,
        gutterWidth: L.gutterWidth
      };
    },
    [ot]
  ), Xe = r.useCallback(
    (c, F) => {
      rt.current || tt(F), je(($) => {
        const L = typeof c == "function" ? c($) : c;
        return ke(L);
      });
    },
    [tt, ke]
  );
  r.useLayoutEffect(() => {
    const c = rt.current;
    if (!c) return;
    rt.current = null;
    const F = ut.current;
    if (!F) return;
    const $ = ot(F, M);
    if ($.trackWidth <= 0) return;
    const se = c.anchorFrame / Math.max(1, ge) * $.trackWidth - c.anchorViewportOffset, ne = Math.max(
      0,
      Math.min($.maxScrollLeft, Math.round(se))
    );
    F.scrollLeft = ne;
  }, [M, ge, ot]), r.useEffect(() => {
    const c = ut.current;
    if (!c) return;
    const F = ($) => {
      if (!($.ctrlKey || $.metaKey)) return;
      $.preventDefault();
      const L = $.deltaY < 0, se = L ? 1.2 : 1 / 1.2;
      Xe((ne) => {
        let I = ke(ne * se);
        return L && I <= ne && ne < Xt ? I = ke(ne + na) : !L && I >= ne && ne > qt && (I = ke(ne - na)), I;
      }, $.clientX);
    };
    return c.addEventListener("wheel", F, { passive: !1 }), () => {
      c.removeEventListener("wheel", F);
    };
  }, [ke, Xe]);
  const lt = r.useCallback(
    (c) => {
      const F = c && c > 0 ? c : nt.current?.getBoundingClientRect().width || 960, $ = Math.max(1, ge / Math.max(1, re));
      return Math.max(10, F / $);
    },
    [ge, re]
  ), gt = r.useCallback(
    (c) => {
      const F = [];
      for (const $ of i)
        for (const L of $.clips) {
          if (c && L.id === c) continue;
          const se = L.timelineStart.value, ne = se + Ht(L, re);
          F.push(se, ne);
        }
      return F;
    },
    [i, re]
  ), Ye = r.useCallback(
    (c, F) => un({
      rawFrame: c,
      snappingEnabled: S,
      snapTolerancePx: xi,
      zoomPxPerSec: lt(F?.laneWidthPx),
      fps: re,
      playheadFrame: F?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: gt(F?.excludeClipId),
      downbeatFrames: Ve
    }),
    [
      S,
      lt,
      re,
      o.value,
      gt,
      Ve
    ]
  ), dt = r.useCallback(
    (c) => c ? i.find((F) => F.clips.some(($) => $.id === c)) ?? null : null,
    [i]
  ), Ae = r.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const $ = xt.get(c.id)?.shortLabel ?? c.name;
      return We(
        s === "zh-CN" ? `「${$}」轨道已锁定，请先解锁后再编辑` : `Track "${$}" is locked. Unlock it before editing.`
      ), !0;
    },
    [xt, We, s]
  ), v = r.useCallback(() => {
    if (!u) return;
    const c = dt(u);
    Ae(c) || _(u);
  }, [u, dt, Ae, _]), m = r.useCallback(() => {
    if (!u || !D) return;
    const c = dt(u);
    Ae(c) || (D(u), We(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    u,
    D,
    dt,
    Ae,
    We,
    s
  ]), ee = r.useCallback(() => {
    const c = dt(u), F = c && c.kind === "video" ? c : i.find(($) => $.kind === "video") ?? i[0];
    F && (Ae(F) || P(F.id));
  }, [u, dt, i, Ae, P]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const c = (F) => {
      if (Ni(F.target)) return;
      const $ = F.key.toLowerCase();
      if ((F.metaKey || F.ctrlKey) && $ === "b") {
        F.preventDefault(), v();
        return;
      }
      if (!(F.metaKey || F.ctrlKey || F.altKey)) {
        if (F.shiftKey && $ === "z") {
          F.preventDefault(), je(1);
          return;
        }
        if ($ === "a" || $ === "v") {
          F.preventDefault(), fe("select"), Z(null);
          return;
        }
        if ($ === "b") {
          F.preventDefault(), fe("blade");
          return;
        }
        if ($ === "n") {
          F.preventDefault(), Se((L) => !L);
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
  const xe = r.useCallback(
    (c, F) => {
      const $ = Math.max(1, F.width), L = Math.min(1, Math.max(0, (c - F.left) / $)), se = Math.min(et, Math.round(L * ge)), ne = Ye(se, {
        excludePlayhead: !0,
        laneWidthPx: $
      });
      Ce(ne.guideFrame), w(Dt(ne.frame, re));
    },
    [et, ge, Ye, w, re]
  ), h = (c) => {
    if (c.button !== 0) return;
    const F = nt.current;
    if (!F) return;
    c.preventDefault(), ie.current?.dispose(), ie.current = null;
    let $ = null;
    const L = () => {
      Ee.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Ee.current), Ee.current = null), $ = null;
    }, se = () => {
      Ee.current = null, !($ === null || !nt.current) && (xe($, nt.current.getBoundingClientRect()), $ = null);
    }, ne = fs({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: W,
      onEndTransaction: () => {
        ie.current = null, H?.();
      },
      onMove: (I) => {
        $ = I.clientX, typeof requestAnimationFrame == "function" ? Ee.current === null && (Ee.current = requestAnimationFrame(se)) : se();
      },
      onCommit: () => {
        const I = $;
        L(), I !== null && nt.current && xe(I, nt.current.getBoundingClientRect()), Ce(null);
      },
      onAbort: () => {
        L(), Ce(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    ie.current = ne;
    try {
      const I = F.getBoundingClientRect();
      xe(c.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), ne.dispose();
    }
  }, j = (c, F, $, L) => {
    if (c.button !== 0 || de === "blade" && F === "move" || (c.stopPropagation(), Ae($))) return;
    ie.current?.dispose(), ie.current = null;
    const ne = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, ne?.width ?? 960), ve = L.timelineStart.value, Fe = Math.max(1, Ht(L, re)), ht = ve + Fe, kt = Math.max(0, L.sourceRange.startTime.value), At = ki(L, re);
    let wt = 0, he;
    if ($.kind === "video" || $.kind === "subtitle")
      for (const we of $.clips) {
        if (we.id === L.id) continue;
        const le = we.timelineStart.value, $t = le + Ht(we, re);
        $t <= ve && $t > wt && (wt = $t), le >= ht && (he === void 0 || le < he) && (he = le);
      }
    g(L.id);
    const Te = {
      kind: F,
      clipId: L.id,
      sourceTrackId: $.id,
      sourceTrackKind: $.kind,
      startClientX: c.clientX,
      origStartFrame: ve,
      origDurationFrames: Fe,
      origSourceInFrame: kt,
      mediaDurationFrames: At,
      minNeighborStartFrame: wt,
      maxNeighborEndFrame: he,
      laneWidthPx: I,
      currentStartFrame: ve,
      currentDurationFrames: Fe,
      targetTrackId: $.id,
      targetTrackKind: $.kind,
      deltaFrames: 0
    };
    Ie(Te), Le.current = Te;
    const Oe = (we) => {
      const le = Le.current;
      if (!le) return;
      const $t = we.clientX - le.startClientX, Kt = Math.round($t / le.laneWidthPx * ge);
      if (le.kind === "move") {
        const Ot = Math.max(0, le.origStartFrame + Kt), Mt = Ye(Ot, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        });
        Ce(Mt.guideFrame);
        let St = le.targetTrackId, _t = le.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ka = document.elementsFromPoint(
            we.clientX,
            we.clientY
          );
          for (const Ca of ka) {
            const ea = Ca.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ea) {
              const ta = i.find((aa) => aa.id === ea);
              ta && (St = ta.id, _t = ta.kind);
              break;
            }
          }
        }
        const Bt = {
          ...le,
          currentStartFrame: Mt.frame,
          targetTrackId: St,
          targetTrackKind: _t,
          deltaFrames: Mt.frame - le.origStartFrame
        };
        Le.current = Bt, Ie(Bt);
      } else if (le.kind === "trim-in") {
        const Ot = le.origStartFrame + Kt, Mt = Ye(Ot, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), St = ts({
          edge: "in",
          currentStartFrame: le.origStartFrame,
          currentEndFrame: le.origStartFrame + le.origDurationFrames,
          currentSourceInFrame: le.origSourceInFrame,
          currentSourceOutFrame: le.origSourceInFrame + le.origDurationFrames,
          mediaDurationFrames: le.mediaDurationFrames,
          requestedFrame: Mt.frame,
          fps: re,
          minStartFrame: le.minNeighborStartFrame
        });
        Ce(Mt.snapped ? St.clampedFrame : null);
        const _t = {
          ...le,
          currentStartFrame: St.nextStartFrame,
          currentDurationFrames: St.nextEndFrame - St.nextStartFrame,
          deltaFrames: St.nextStartFrame - le.origStartFrame
        };
        Le.current = _t, Ie(_t);
      } else {
        const Ot = le.origStartFrame + le.origDurationFrames, Mt = Ot + Kt, St = Ye(Mt, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), _t = ts({
          edge: "out",
          currentStartFrame: le.origStartFrame,
          currentEndFrame: Ot,
          currentSourceInFrame: le.origSourceInFrame,
          currentSourceOutFrame: le.origSourceInFrame + le.origDurationFrames,
          mediaDurationFrames: le.mediaDurationFrames,
          requestedFrame: St.frame,
          fps: re,
          maxEndFrame: le.maxNeighborEndFrame
        });
        Ce(St.snapped ? _t.clampedFrame : null);
        const Bt = {
          ...le,
          currentDurationFrames: _t.nextEndFrame - _t.nextStartFrame,
          deltaFrames: _t.nextEndFrame - Ot
        };
        Le.current = Bt, Ie(Bt);
      }
    }, Ct = fs({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: W,
      onEndTransaction: () => {
        ie.current = null, H?.();
      },
      onMove: Oe,
      onAbort: () => {
        Le.current = null, Ie(null), Ce(null);
      },
      onCommit: () => {
        const we = Le.current;
        if (Le.current = null, Ie(null), Ce(null), !!we)
          if (we.kind === "move") {
            const le = i.find(
              ($t) => $t.id === we.targetTrackId
            );
            le && le.kind !== we.sourceTrackKind ? We(
              s === "zh-CN" ? `「${xs(we.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${we.sourceTrackKind} clip onto ${le.kind} track`
            ) : le && le.locked ? Ae(le) : z && (we.currentStartFrame !== we.origStartFrame || we.targetTrackId !== we.sourceTrackId) && z(
              we.clipId,
              we.targetTrackId,
              Dt(we.currentStartFrame, re)
            );
          } else we.kind === "trim-in" && K ? we.deltaFrames !== 0 && K(
            we.clipId,
            "in",
            Dt(we.deltaFrames, re)
          ) : we.kind === "trim-out" && K && we.deltaFrames !== 0 && K(
            we.clipId,
            "out",
            Dt(we.deltaFrames, re)
          );
      },
      onCommitError: (we) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", we), We(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ie.current = Ct;
  }, O = (c, F) => {
    const $ = F.timelineStart.value, L = Math.max(1, Ht(F, re)), se = $ + L, I = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ve;
    if (I && I.width > 0) {
      const kt = Math.min(
        1,
        Math.max(0, (c.clientX - I.left) / I.width)
      );
      ve = Math.round(kt * ge);
    } else
      ve = Math.round($ + L / 2);
    const Fe = Ye(ve, {
      excludeClipId: F.id,
      laneWidthPx: I?.width
    }), ht = es(re);
    return L >= ht * 2 ? Math.min(se - ht, Math.max($ + ht, Fe.frame)) : Math.min(se - 1, Math.max($ + 1, Fe.frame));
  }, ye = (c, F, $) => {
    if (de === "blade") {
      if (c.stopPropagation(), Ae(F)) return;
      const L = $.timelineStart.value, se = Math.max(1, Ht($, re)), ne = L + se, I = es(re), ve = De && De.clipId === $.id ? De.frame : O(c, $);
      if (se < I * 2 || ve - L < I || ne - ve < I) {
        We(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), Z(null);
        return;
      }
      B ? B($.id, ve) : (w(Dt(ve, re)), _($.id)), Z(null);
      return;
    }
    g($.id);
  }, pt = (c, F, $) => {
    if (!C) return;
    const L = c.kind === "audio" ? "audio" : "video", se = F ? i.find((I) => I.id === F) : (() => {
      const I = i.filter((Fe) => Fe.kind === L);
      return I.find((Fe) => !Fe.locked) ?? I[0];
    })();
    if (!se) return;
    if (se.kind !== L) {
      We(
        s === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${xs(se.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (Ae(se)) return;
    C(se.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: $ ?? o.value,
      durationFrames: Math.min(c.durationFrames, Math.round(re * 4)),
      mode: "insert"
    });
    const ne = xt.get(se.id);
    We(
      s === "zh-CN" ? `已将素材插入到 ${ne?.shortLabel ?? se.name}` : `Inserted media onto ${ne?.shortLabel ?? se.name}`
    );
  }, Vt = (c, F) => {
    c.preventDefault();
    const $ = c.dataTransfer?.getData("application/x-ovs-media");
    if ($)
      try {
        const L = JSON.parse($), se = c.currentTarget.getBoundingClientRect(), ne = se.width > 0 ? Math.min(1, Math.max(0, (c.clientX - se.left) / se.width)) : 0, I = Math.round(ne * ge);
        pt(L, F.id, I);
      } catch {
      }
  }, Nt = r.useCallback(() => {
    const c = ce.current;
    if (!c || !G) {
      ce.current = null, ze(null);
      return;
    }
    const F = c.text.trim();
    if (!F) {
      ce.current = null, ze(null);
      return;
    }
    const $ = Math.max(0, Math.round(c.startFrame)), L = Math.max($ + 1, Math.round(c.endFrame));
    ce.current = null, ze(null), G(c.trackId, c.clipId, {
      id: c.cueId,
      range: Qa(
        Dt($, re),
        Dt(L - $, re)
      ),
      text: F
    });
  }, [G, re]), ct = r.useCallback(() => {
    ce.current = null, ze(null);
  }, []), Et = (c) => {
    if (Ae(c) || !G) return;
    const F = c.clips[0];
    if (!F) return;
    const $ = Math.max(0, o.value), L = Math.max(12, Math.round(re * 2)), se = `cue_custom_${Date.now().toString(36).slice(-5)}`, ne = {
      id: se,
      range: Qa(
        Dt($, re),
        Dt(L, re)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    G(c.id, F.id, ne), N.current.open();
    const I = {
      trackId: c.id,
      clipId: F.id,
      cueId: se,
      text: ne.text,
      startFrame: $,
      endFrame: $ + L
    };
    ce.current = I, ze(I);
  }, Zt = f.filter(
    (c) => Gs(c, be)
  ), zt = y.slice(-3).reverse(), Rt = zt.length > 0 ? zt.map((c) => ({
    id: c.id,
    name: Jt[c.role].displayNameZh,
    color: Jt[c.role].colorHex,
    text: c.summaryZh
  })) : Zt.map((c) => ({
    id: c.botId,
    name: c.displayNameZh,
    color: c.colorHex,
    text: c.actionBubbleZh
  })), Lt = (c) => Zt.find((F) => F.targetAnchor === c) ?? null, ca = (c) => {
    const F = ei(c.id, 36), $ = F.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${$} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: F.map((L, se) => {
          const ne = Math.max(2, L * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: se * 4 + 0.5,
              y: (14 - ne) / 2,
              width: 2.5,
              height: ne,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            se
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
      "data-snapping-enabled": S ? "true" : "false",
      "data-track-density": at,
      style: {
        "--aio-track-row-height": `${Zs[at]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Rt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Rt.map((c) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Ze && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Ze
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
                  className: `aio-tool-btn ${de === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": de === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    fe("select"), Z(null);
                  },
                  children: s === "zh-CN" ? "A 选择" : "A Select"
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
                  onClick: () => fe("blade"),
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
                onClick: () => Se((c) => !c),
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
                disabled: ft || !u || !D,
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
                disabled: ft,
                onClick: ee,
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
                onClick: T,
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
                disabled: !p || !Q,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => Q?.(),
                children: s === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !d || !q,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => q?.(),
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
                onClick: () => st((c) => !c),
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
                max: et,
                step: 1,
                value: o.value,
                onChange: (c) => w(Dt(Number(c.target.value), re))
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
                    className: `aio-density-btn ${at === c.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${c.id}`,
                    "aria-pressed": at === c.id,
                    title: `${s === "zh-CN" ? c.zh : c.en} (${c.px}px)`,
                    onClick: () => Je(c.id),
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
                  disabled: M <= qt,
                  onClick: () => Xe((c) => ps(c, "out")),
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
                  value: M,
                  onChange: (c) => Xe(Number(c.target.value))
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
                  disabled: M >= Xt,
                  onClick: () => Xe((c) => ps(c, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(M * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => je(1),
                  children: s === "zh-CN" ? "适应" : "Fit"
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
                title: te ? s === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => J?.(),
                children: te ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ue && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Re.map((c) => {
            const F = Yt(c.label), $ = (c.durationFrames / Math.max(1, re)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (L) => {
                  L.dataTransfer?.setData(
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
                      onClick: () => pt(c),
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
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: ut, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: M > 1 ? `${Math.round(M * 100)}%` : "100%" },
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
                      disabled: !U,
                      onClick: () => U?.(),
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
                    ref: nt,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": et,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: h,
                    children: [
                      Me.map((c) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${c.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${c.pct}%` },
                          children: c.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: c.label })
                        },
                        c.frame
                      )),
                      ue !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, ue / Math.max(1, ge) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${mt}%` },
                          title: la(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const F = xt.get(c.id), $ = F?.anchor ?? `track:${c.id}`, L = F?.shortLabel ?? c.name, se = Lt($), ne = me !== null && me.kind === "move" && me.targetTrackId === c.id && me.sourceTrackId !== c.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${ne ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": $,
                    style: se ? {
                      boxShadow: `inset 0 0 0 1.5px ${se.colorHex}`,
                      background: `${se.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: L }),
                          se && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${$}`,
                              style: { background: se.colorHex },
                              children: se.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          c.kind === "subtitle" && G && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Et(c),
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
                              onClick: () => X(c.id),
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
                          onDrop: (I) => Vt(I, c),
                          onMouseLeave: () => {
                            De?.trackId === c.id && Z(null);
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
                            it.filter((I) => I.isDownbeat).map((I) => {
                              const ve = Math.min(
                                100,
                                I.frame / Math.max(1, ge) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ve}%` },
                                  "aria-hidden": "true"
                                },
                                `${c.id}-${I.id}`
                              );
                            }),
                            ue !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, ue / Math.max(1, ge) * 100)}%`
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
                                  left: `${Math.min(100, De.frame / Math.max(1, ge) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${mt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            c.kind === "subtitle" ? c.clips.flatMap(
                              (I) => I.subtitleCues.map((ve) => {
                                const Fe = ve.range.startTime.value, ht = Math.max(1, ve.range.duration.value), kt = Fe / Math.max(1, ge) * 100, At = Math.max(
                                  8,
                                  ht / Math.max(1, ge) * 100
                                ), wt = He !== null && He.cueId === ve.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${wt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${ve.id}`,
                                    style: {
                                      left: `${kt}%`,
                                      width: `${At}%`,
                                      opacity: c.muted ? 0.45 : 1
                                    },
                                    onClick: () => g(I.id),
                                    onDoubleClick: (he) => {
                                      if (he.stopPropagation(), Ae(c)) return;
                                      N.current.open();
                                      const Te = {
                                        trackId: c.id,
                                        clipId: I.id,
                                        cueId: ve.id,
                                        text: ve.text,
                                        startFrame: Fe,
                                        endFrame: Fe + ht
                                      };
                                      ce.current = Te, ze(Te);
                                    },
                                    children: wt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (he) => he.stopPropagation(),
                                        onPointerDown: (he) => he.stopPropagation(),
                                        onBlur: (he) => {
                                          const Te = he.relatedTarget, Oe = !!(Te && he.currentTarget.contains(Te));
                                          N.current.handleBlur(
                                            Oe,
                                            Nt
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
                                              value: He.text,
                                              onChange: (he) => {
                                                const Te = he.target.value;
                                                ze((Oe) => {
                                                  const Ct = Oe ? { ...Oe, text: Te } : null;
                                                  return ce.current = Ct, Ct;
                                                });
                                              },
                                              onKeyDown: (he) => {
                                                (he.key === "Enter" || he.key === "Escape") && (he.preventDefault(), N.current.handleKeyDown(
                                                  he.key,
                                                  Nt,
                                                  ct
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
                                              value: He.startFrame,
                                              onChange: (he) => {
                                                const Te = Number(he.target.value);
                                                ze((Oe) => {
                                                  const Ct = Oe ? { ...Oe, startFrame: Te } : null;
                                                  return ce.current = Ct, Ct;
                                                });
                                              },
                                              onKeyDown: (he) => {
                                                (he.key === "Enter" || he.key === "Escape") && (he.preventDefault(), N.current.handleKeyDown(
                                                  he.key,
                                                  Nt,
                                                  ct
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
                                              value: He.endFrame,
                                              onChange: (he) => {
                                                const Te = Number(he.target.value);
                                                ze((Oe) => {
                                                  const Ct = Oe ? { ...Oe, endFrame: Te } : null;
                                                  return ce.current = Ct, Ct;
                                                });
                                              },
                                              onKeyDown: (he) => {
                                                (he.key === "Enter" || he.key === "Escape") && (he.preventDefault(), N.current.handleKeyDown(
                                                  he.key,
                                                  Nt,
                                                  ct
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
                                                N.current.handleExplicitSave(
                                                  Nt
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
                                        children: ve.text
                                      }
                                    )
                                  },
                                  ve.id
                                );
                              })
                            ) : c.clips.map((I) => {
                              const ve = me?.clipId === I.id, Fe = ve ? me.currentStartFrame : I.timelineStart.value, ht = ve ? me.currentDurationFrames : Math.max(1, Ht(I, re)), kt = Fe / Math.max(1, ge) * 100, At = Math.max(
                                4,
                                ht / Math.max(1, ge) * 100
                              ), wt = I.id === u, he = `clip:${I.id}`, Te = Lt(he);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": wt,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": Fe,
                                  "data-clip-duration-frames": ht,
                                  "data-ovs-target": he,
                                  className: `timeline-clip ${ji(c.kind)} ${wt ? "clip-selected" : ""} ${ve ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${kt}%`,
                                    width: `${At}%`,
                                    opacity: c.muted ? 0.45 : 1,
                                    ...Te ? {
                                      borderColor: Te.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Te.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Oe) => j(Oe, "move", c, I),
                                  onMouseMove: (Oe) => {
                                    if (de !== "blade" || c.locked) return;
                                    const Ct = O(Oe, I);
                                    Z({
                                      trackId: c.id,
                                      clipId: I.id,
                                      frame: Ct
                                    });
                                  },
                                  onClick: (Oe) => ye(Oe, c, I),
                                  onKeyDown: (Oe) => {
                                    (Oe.key === "Enter" || Oe.key === " ") && (Oe.preventDefault(), g(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Oe) => j(Oe, "trim-in", c, I)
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
                                      Te && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Te.colorHex },
                                          children: Te.displayNameZh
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
                                    ve && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Ci(me.deltaFrames, re)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Oe) => j(Oe, "trim-out", c, I)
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
const wi = {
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
function Si(t, a) {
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
  activeCompareCandidateId: f,
  onSelectOption: y,
  onFreeformReply: p,
  onToggleSplitComparePatch: d,
  onToggleAutoApprovePolicy: x,
  onRollbackConflictAudit: b
}) {
  const [g, w] = r.useState(""), [_, B] = r.useState({}), z = wi[a.triggerKind], K = i ?? mn, D = [...a.options].sort((E, C) => E.recommended && !C.recommended ? -1 : !E.recommended && C.recommended ? 1 : 0), P = s ? Math.round(
    s.steps.reduce((E, C) => {
      const G = _[C.stepId], Q = G?.enabledByUser ?? C.enabledByUser, q = !!G?.downgradeToLocal;
      return !Q || q || C.routeTier !== "external_paid_hero" ? E : E + C.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, T = (E) => {
    E.preventDefault();
    const C = g.trim();
    C && (p(a, C), w(""));
  }, R = n?.candidates[0] ?? null, A = Yt(a.pausedNodeId), X = new Set(u), U = (o ?? []).filter(
    (E) => !X.has(E.auditId)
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
                    (P ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((E) => {
                const C = _[E.stepId], G = C?.enabledByUser ?? E.enabledByUser, Q = !!C?.downgradeToLocal, q = Si(E, Q);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${G ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${E.stepId}`,
                    "data-route-tier": Q ? "local_zero_cost" : E.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: G,
                            onChange: (W) => B((H) => ({
                              ...H,
                              [E.stepId]: {
                                ...H[E.stepId],
                                enabledByUser: W.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: E.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${q.cls}`, children: q.label }),
                        E.routeTier === "external_paid_hero" && !Q && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${E.stepId}`,
                            onClick: () => B((W) => ({
                              ...W,
                              [E.stepId]: {
                                ...W[E.stepId],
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
                      E.origin === "hybrid_merged" ? "融合最优" : E.authorBotIds.map((G) => Yt(G)).join(" + "),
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
                        onChange: (E) => x(E.target.checked)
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
              U.length > 0 && b && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: U.slice(-2).map((E, C) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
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
                    onClick: () => b(E.auditId),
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
            onClick: () => y(a, E, _),
            children: E.labelZh
          },
          E.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: T, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: g,
              onChange: (E) => w(E.target.value)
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
function Qt(t, a = 0) {
  if (a >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const s = new Uint8Array(t.length), n = new Int32Array(t.length), i = [];
  for (let d = 0; d < t.length; d++)
    t[d] === "\\" && /[\\`*_[\]()]/.test(t[d + 1] ?? "") ? s[++d] = 1 : t[d] === "(" ? i.push(d) : t[d] === ")" && i.length && (n[i.pop()] = d);
  const o = new Int32Array(t.length + 1), u = new Int32Array(t.length + 1), f = new Int32Array(t.length + 1);
  for (let d = t.length - 1; d >= 0; d--)
    o[d] = t[d] === "`" ? d : o[d + 1], u[d] = !s[d] && t[d] === "*" ? d : u[d + 1], f[d] = !s[d] && t[d] === "]" ? d : f[d + 1];
  const y = [];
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
      const w = Ii(t.slice(g + 2, b)), _ = Qt(t.slice(d + 1, g), a + 1);
      x = w ? /* @__PURE__ */ e.jsx("a", { href: w, target: "_blank", rel: "noopener noreferrer", children: _ }, d) : /* @__PURE__ */ e.jsx(r.Fragment, { children: _ }, d);
    } else if (t[d] === "*") {
      const g = t[d + 1] === "*", w = d + (g ? 2 : 1), _ = u[w] ?? 0;
      if (_ <= w || g && t[_ + 1] !== "*") continue;
      const B = Qt(t.slice(w, _), a + 1);
      b = _ + (g ? 1 : 0), x = g ? /* @__PURE__ */ e.jsx("strong", { children: B }, d) : /* @__PURE__ */ e.jsx("em", { children: B }, d);
    } else continue;
    y.push(t.slice(p, d), x), p = b + 1, d = b;
  }
  return y.push(t.slice(p)), y;
}
const Xs = /^\s*```/, Ys = /^\s*(#{1,6})\s+(.+)$/, Ha = /^\s*([-*]|(\d+)\.)\s+(.+)$/, oa = /^\s*>\s?/, vs = (t) => Xs.test(t) || Ys.test(t) || Ha.test(t) || oa.test(t);
function Wa(t) {
  const a = t.trim(), s = [];
  let n = 0;
  for (let i = 0; i < a.length; i++)
    a[i] === "\\" ? i++ : a[i] === "|" && (i > 0 && s.push(a.slice(n, i).trim()), n = i + 1);
  return n < a.length && s.push(a.slice(n).trim()), s;
}
function Mi(t, a) {
  if (!t.includes("|") || !a?.includes("-")) return;
  const s = Wa(t), n = Wa(a);
  if (!s.length || s.length !== n.length || !n.every((o) => /^:?-+:?$/.test(o))) return;
  const i = n.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const gs = (t) => Qt(t.replace(/\\\\|\\\|/g, (a) => a === "\\|" ? "|" : a));
function Ns(t) {
  return t.map((a, s) => /* @__PURE__ */ e.jsxs(r.Fragment, { children: [
    s > 0 && /* @__PURE__ */ e.jsx("br", {}),
    Qt(a)
  ] }, s));
}
function _i({ text: t }) {
  const a = t.split(/\r\n?|\n/), s = [];
  let n = 0;
  for (; n < a.length; ) {
    const i = n, o = a[n++];
    if (!o.trim()) continue;
    const u = o.match(Ys), f = o.match(Ha), y = Mi(o, a[n]);
    if (Xs.test(o)) {
      const p = [];
      for (; n < a.length && !/^\s*```\s*$/.test(a[n]); ) p.push(a[n++]);
      n < a.length && n++, s.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: p.join(`
`) }) }, i));
    } else if (u) {
      const p = u[1].length === 1 ? "h1" : u[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ e.jsx(p, { children: Qt(u[2]) }, i));
    } else if (f) {
      const p = f[2] !== void 0, d = [f[3]];
      for (; ; ) {
        const b = a[n]?.match(Ha);
        if (!b || p !== (b[2] !== void 0)) break;
        d.push(b[3]), n++;
      }
      const x = p ? "ol" : "ul";
      s.push(/* @__PURE__ */ e.jsx(x, { start: p ? Number(f[2]) : void 0, children: d.map((b, g) => /* @__PURE__ */ e.jsx("li", { children: Qt(b) }, g)) }, i));
    } else if (oa.test(o)) {
      const p = [o.replace(oa, "")];
      for (; n < a.length && oa.test(a[n]); ) p.push(a[n++].replace(oa, ""));
      s.push(/* @__PURE__ */ e.jsx("blockquote", { children: Ns(p) }, i));
    } else if (y) {
      n++;
      const p = [];
      for (; n < a.length && a[n].trim() && !vs(a[n]); )
        p.push(Wa(a[n++]));
      s.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: y.cells.map((d, x) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: y.align[x] }, children: gs(d) }, x)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: p.map((d, x) => /* @__PURE__ */ e.jsx("tr", { children: y.cells.map((b, g) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: y.align[g] }, children: gs(d[g] ?? "") }, g)) }, x)) })
      ] }) }, i));
    } else {
      const p = [o];
      for (; n < a.length && a[n].trim() && !vs(a[n]); ) p.push(a[n++]);
      s.push(/* @__PURE__ */ e.jsx("p", { children: Ns(p) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function Ti(t) {
  return t.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function Ei(t, a) {
  if (!(t === void 0 || a === void 0 || !Number.isFinite(t) || !Number.isFinite(a) || t < 0 || a < t))
    return Math.floor((a - t) / 1e3);
}
function $i({ messageId: t, steps: a, live: s }) {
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
function Fi(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && s.set(o.label, (s.get(o.label) ?? 0) + 1);
  const i = [Array.from(s, ([o, u]) => u > 1 ? `${o} ×${u}` : o).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const Di = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], ys = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Ri = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Ai(t) {
  return Jt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Oi(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function wo({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: u = null,
  guardrailMessage: f,
  permissionMode: y = "ask_before_generating",
  budgetGuard: p = Fs,
  costLedger: d = [],
  activeExecutionPlan: x = null,
  pendingNeedsMeCards: b = [],
  conflictSessions: g = [],
  autoApprovePolicy: w,
  conflictAuditLog: _ = [],
  rolledBackAuditIds: B = [],
  initialCostLedgerOpen: z = !1,
  roomTitle: K = null,
  roomMode: D = "local_builtin_studio",
  orcaGroupTitle: P,
  orcaConnected: T = !1,
  discoveredBots: R,
  defaultResponderBotId: A = "director-bot",
  roomMessages: X = [],
  harnessManifest: U,
  continueInOrcaNote: E = null,
  orcaDispatchFeedback: C,
  queuedFollowUps: G = [],
  nativeFollowUp: Q = !1,
  canRetryOrcaReply: q,
  onRetryOrcaReply: W,
  canUndoChatActions: H,
  onUndoChatActions: V,
  onAdoptChatActions: Y,
  onConfirmChatMedia: te,
  teamLiveStatus: J = [],
  initialTeamMenuOpen: de = !1,
  initialMoreMenuOpen: fe = !1,
  initialMembersPopoverOpen: S = !1,
  onSetDefaultResponderBotId: Se,
  onOpenManageBotsDrawer: M,
  onOpenImportOrcaGroupWizard: je,
  onOpenCreateTeamTemplateWizard: pe,
  onContinueInOrca: Pe,
  onRetryOrcaDispatch: at,
  onPickAttachments: Je,
  onDropAttachments: ke,
  onSendRoomMessage: Ue,
  onInterruptTurn: st,
  onQueueFollowUp: De,
  onRunFourBotDemo: Z,
  onSendInstruction: ue,
  onAcceptPatch: Ce,
  onRetryPatch: me,
  onRejectPatch: Ie,
  onToggleComparePatch: He,
  onPromoteTakeProposal: ze,
  onChangePermissionMode: Ze,
  onUpdateBudgetCap: qe,
  onSelectNeedsMeOption: Qe,
  onFreeformNeedsMeReply: bt,
  onToggleSplitCompareCandidate: nt,
  onToggleAutoApprovePolicy: ut,
  onRollbackConflictAudit: rt,
  shotRoutingPreview: _e = null,
  onOpenModelSettings: Ke
}) {
  const [Ee, Le] = r.useState(""), [ce, N] = r.useState(de), [ie, oe] = r.useState(fe), [be, We] = r.useState(
    S
  ), [re, et] = r.useState(z), [ge, Tt] = r.useState([]), [ft, xt] = r.useState(null), [it, Ve] = r.useState(!1), [Re, Me] = r.useState(!1), [mt, ot] = r.useState(!1), [tt, Xe] = r.useState(), [lt, gt] = r.useState(-1), [Ye, dt] = r.useState([]), Ae = r.useRef(), [v, m] = r.useState({}), ee = r.useRef(null), xe = r.useRef(null), h = r.useRef(null), j = r.useRef(null), O = r.useRef(!0), ye = r.useRef(0), pt = X.some((l) => l.turnTrace?.state === "working"), [Vt, Nt] = r.useState(Date.now), ct = r.useRef(null), Et = r.useRef(null), Zt = $s(d);
  r.useEffect(() => {
    const l = j.current;
    l && O.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [X]), r.useEffect(() => {
    const l = j.current;
    if (!l || typeof ResizeObserver > "u") return;
    const k = new ResizeObserver(() => {
      O.current && (l.scrollTop = l.scrollHeight);
    });
    return k.observe(l), () => k.disconnect();
  }, []), r.useEffect(() => {
    if (!pt) return;
    Nt(Date.now());
    const l = setInterval(() => Nt(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [pt]);
  const zt = R?.filter((l) => l.origin === "orca_real_bot") ?? [], Rt = D === "orca_linked_group" ? zt.filter(as) : [], Lt = Rt.length > 0 ? Rt : pn(A), ca = tt?.query ?? "", c = Rt.filter(({ displayName: l }) => l.toLowerCase().includes(ca)), F = /* @__PURE__ */ new Set([...Ye, ...[...X].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), L = [
    ...hn.some((l) => l.includes(ca)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(F).flatMap((l) => c.filter(({ botId: k }) => k === l))
  ], se = c.filter(({ botId: l }) => !F.has(l)), ne = [...L, ...se], I = !!(tt && ne.length);
  r.useEffect(() => {
    if (Ae.current === void 0 || !ct.current) return;
    const l = Ae.current;
    Ae.current = void 0, ct.current.focus(), ct.current.setSelectionRange(l, l);
  }, [Ee]);
  const ve = Rt.filter((l) => !l.paused).length, Fe = Rt.length > 0 ? "orca_linked_group" : "local_builtin_studio", ht = Fe === "local_builtin_studio" && zt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    zt.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: je, children: "导入已有团队" })
  ] }), kt = Lt.find((l) => l.botId === A) ?? Lt[0] ?? null, At = U ?? bn({
    roomMode: Fe,
    orcaConnected: T,
    linkedBotCount: ve
  }), wt = [...X].reverse().find(
    (l) => l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), he = () => {
    N(!1), oe(!1), We(!1);
  }, Te = () => {
    Xe(void 0), Me(!1), ot(!1), et(!1);
  }, Oe = ce || ie || be || I || Re || mt || re;
  r.useEffect(() => {
    if (!Oe) return;
    const l = (ae) => {
      ae.key === "Escape" && (he(), Te());
    }, k = (ae) => {
      const Ne = ae.target;
      if (Ne instanceof Node) {
        if (!ee.current?.contains(Ne)) {
          he(), Te();
          return;
        }
        xe.current?.contains(Ne) || he(), h.current?.contains(Ne) || Te();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", k), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", k);
    };
  }, [Oe]);
  const Ct = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, we = (l, k) => {
    const ae = l.slice(0, k), Ne = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(ae), Ge = Ne?.[1]?.toLowerCase();
    if (Ge === void 0 || Ge.includes(" ") && !Rt.some(({ displayName: ma }) => ma.toLowerCase().startsWith(Ge))) {
      Xe(void 0);
      return;
    }
    const vt = k - (Ne?.[1]?.length ?? 0) - 1, Ft = l[vt - 1];
    if (Ft && /[._%+@-]/.test(Ft)) {
      Xe(void 0);
      return;
    }
    tt?.start === vt && tt.end === k && tt.query === Ge || (Xe({ start: vt, end: k, query: Ge }), gt(-1), ot(!1), et(!1));
  }, le = (l, k) => {
    Le(l), l.startsWith("/") ? (Me(!0), Xe(void 0), ot(!1), et(!1)) : (Me(!1), we(l, k));
  }, $t = async (l) => {
    xt(null);
    try {
      const k = await l();
      Tt((ae) => [...new Map(
        [...ae, ...k].map((Ne) => [Ne.filePath, Ne])
      ).values()].slice(0, 16));
    } catch (k) {
      xt(k instanceof Error ? k.message : String(k));
    }
  }, Kt = (l) => $t(
    async () => l.map((k) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: xn(k.name),
      filePath: k.name,
      displayName: k.name,
      ...k.type ? { mimeType: k.type } : {},
      sizeBytes: k.size
    }))
  ), Ot = (l) => {
    l.preventDefault(), Ve(!1);
    const k = Array.from(l.dataTransfer.files);
    k.length && (ke ? $t(() => ke(k)) : Kt(k));
  }, Mt = (l = !1) => {
    const k = Ee.trim();
    if (!(!k && ge.length === 0)) {
      if (l && !Q && De) {
        De(k), Le(""), ct.current && (ct.current.style.height = "auto");
        return;
      }
      Ue ? Ue({
        content: k,
        ...ge.length > 0 ? { attachments: ge } : {}
      }) : ue(k), Le(""), Tt([]), Te(), ct.current && (ct.current.style.height = "auto");
    }
  }, St = (l) => {
    l.preventDefault(), Mt(!1);
  }, _t = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (I) {
        if (l.key === "Escape") {
          l.preventDefault(), Xe(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const k = ne.length, ae = lt < 0 ? l.key === "ArrowDown" ? 0 : k - 1 : (lt + (l.key === "ArrowDown" ? 1 : -1) + k) % k;
          gt(ae), document.getElementById(`mention-option-${ne[ae]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const k = ne[Math.max(lt, 0)];
          k && Bt(k);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), Mt(!!wt));
    }
  }, Bt = (l) => {
    if (!tt) return;
    const k = `@${l.displayName} `, ae = Ee.slice(tt.end).replace(/^ +/, "");
    Ae.current = tt.start + k.length, Le(Ee.slice(0, tt.start) + k + ae), l.botId !== "everyone" && dt((Ne) => [l.botId, ...Ne.filter((Ge) => Ge !== l.botId)]), Xe(void 0);
  }, ka = (l) => {
    m((k) => ({
      ...k,
      [l]: !k[l]
    }));
  }, Ca = () => {
    Ze?.(y === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, Gt = kt ? kt.displayName : "分镜导演", ea = new Map(J.map((l) => [l.botId, l])), ta = J.filter(({ state: l }) => l === "working").length, aa = At.mcpServers[0], Xa = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ua = Fe === "orca_linked_group" ? `${ve} 位真实 Bot 已连接 · ${ta} 位工作中 · 默认负责人：${Gt}` : `本地协作模式 · 默认负责人：${Gt}（连接 Orca 后可切换真实团队）`, tn = new Set(B), sa = [..._].reverse().find((l) => !tn.has(l.auditId)), an = n.length > 0 || i.length > 0, Ya = X.length > 0 || b.length > 0 || !!(_e && _e.length > 0) || !!(sa && rt), wa = `$${Zt.toFixed(2)}/$${Oi(
    p.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: ee,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Fe,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: xe,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ve > 0 && T ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ve > 0 && T ? "green" : "muted",
                    title: P ? `${P} · ${ua}` : ua,
                    "aria-label": P ? `${P} · ${ua}` : ua
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": P ? !0 : void 0, title: P ?? Xa, children: P ? `Orca Group · ${P}` : Xa }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": be,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Gt}）`,
                    onClick: () => {
                      const l = !be;
                      he(), We(l);
                    },
                    children: [
                      Fe === "local_builtin_studio" ? "内置预览 · " : "",
                      Lt.length,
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
                    className: `ovs-header-icon-btn ${ce ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": ce,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !ce;
                      he(), N(l);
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
                      const l = !ie;
                      he(), oe(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              be && /* @__PURE__ */ e.jsxs(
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
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Fe === "orca_linked_group" ? `${ve} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Lt.map((l) => {
                      const k = l.botId === kt?.botId, ae = T && l.origin === "orca_real_bot" && as(l) && !l.paused, Ne = ea.get(l.botId), Ge = Ne?.state === "waiting" ? "dot-warn" : Ne?.state === "offline" ? "dot-muted" : ae ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${k ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(k),
                          "data-online-dot": ae ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${Ge}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : Ne ? ys[Ne.state] : ae ? "在线" : "待命"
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
                                  Se?.(l.botId), We(!1);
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
              ce && /* @__PURE__ */ e.jsxs(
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
                          N(!1), je?.();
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
                          N(!1), pe?.();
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
                          N(!1), M?.();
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
                          N(!1), Pe?.();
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
                        disabled: a,
                        onClick: () => {
                          oe(!1), Z("brand-15s-flagship");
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
                          oe(!1), Z("tech-unboxing-15s");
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
                          oe(!1), Z("mood-color-demo");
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
                          oe(!1), Te(), et((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          wa,
                          "）"
                        ]
                      }
                    ),
                    Ke && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          oe(!1), Ke();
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
        J.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Lt.map(({ botId: l, displayName: k }) => {
          const ae = ea.get(l);
          return ae && /* @__PURE__ */ e.jsxs("div", { "data-state": ae.state, title: ae.lastActivityAtIso, children: [
            /* @__PURE__ */ e.jsxs("strong", { children: [
              k,
              " · ",
              ys[ae.state]
            ] }),
            ae.activeSummary && /* @__PURE__ */ e.jsx("small", { children: ae.activeSummary })
          ] }, l);
        }) }),
        ht,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: j,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? O.current = !0 : l.scrollTop < ye.current && (O.current = !1), ye.current = l.scrollTop;
            },
            onClick: he,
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
              f && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: f
                }
              ),
              !Ya && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                ht,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Di.map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ue ? Ue({ content: l }) : ue(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              X.map((l) => {
                const k = l.turnTrace, ae = k?.actionExecution, Ne = C?.[l.messageId], Ge = !!v[l.messageId], vt = k?.state === "working", Ft = k?.activitySteps?.length ? k.activitySteps : k ? Ti(k) : [], ma = [...Ft].reverse().find(($e) => $e.kind === "tool" && $e.state === "running"), Ja = [...Ft].reverse().find(($e) => $e.kind === "assistant_note"), pa = vt && k.agentStatusDetail === "waiting_approval", Sa = Ei(k?.startedAtMs, vt ? Math.max(Vt, k.startedAtMs ?? 0) : k?.completedAtMs), sn = pa ? "等待确认中" : ma ? `正在执行：${ma.label}` : "思考中", nn = !vt || l.content !== Ja?.label && l.content !== Ja?.detail && !(k.orcaChatId && Ft.length && l.content.startsWith("已发送给「"));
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
                            children: Ri[k.state]
                          }
                        )
                      ] }),
                      vt && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${l.messageId}`, title: k.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        sn,
                        Ft.length > 0 && ` · ${Ft.length} 步`,
                        Sa !== void 0 && ` · ${Sa}s`
                      ] }),
                      Ft.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !vt && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${l.messageId}`,
                            "aria-expanded": Ge,
                            onClick: () => ka(l.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: Ge ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: Fi(Ft, Sa) })
                            ]
                          }
                        ),
                        (vt || Ge) && /* @__PURE__ */ e.jsx($i, { messageId: l.messageId, steps: Ft, live: vt })
                      ] }),
                      nn && (k?.state === "done" && l.senderType === "bot" ? /* @__PURE__ */ e.jsx(_i, { text: l.content }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: l.content })),
                      ae && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: ae.summaryZh }),
                        ae.status === "applied" && H?.(ae.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => V?.(l.messageId), children: "撤销" }),
                        ae.pendingActions?.some(($e) => $e.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Y?.(l.messageId), children: "采纳到时间轴" }),
                        ae.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          ae.skippedCount,
                          " 项：",
                          ae.warnings?.at(-1)
                        ] }),
                        ae.pendingMediaAuthorizations?.map(($e) => /* @__PURE__ */ e.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (ha) => {
                              ha.preventDefault(), te?.(l.messageId, $e.requestId, new FormData(ha.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ e.jsx("strong", { children: $e.title ?? $e.fileName }),
                              /* @__PURE__ */ e.jsx("small", { title: $e.filePath, children: $e.filePath }),
                              /* @__PURE__ */ e.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[$e.mediaKind],
                                " · ",
                                $e.sizeBytes.toLocaleString(),
                                " B · ",
                                $e.targetTrack ?? ($e.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                $e.startFrame !== void 0 ? `${$e.startFrame} 帧` : $e.startSec !== void 0 ? `${$e.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ e.jsxs("label", { children: [
                                /* @__PURE__ */ e.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !te, children: "确认授权并导入时间轴" })
                            ]
                          },
                          $e.requestId
                        )),
                        ae.pendingActions?.map(($e, ha) => $e.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          $e.prompt
                        ] }, ha))
                      ] }),
                      l.senderType === "system" && l.content === fn && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: je,
                          children: "导入已有团队"
                        }
                      ),
                      k?.orcaChatId && (k.state === "blocked" || pa) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        pa && /* @__PURE__ */ e.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        k.state === "blocked" && q?.(l.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => W?.(l.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Pe?.({
                          botId: l.senderId,
                          chatId: k.orcaChatId,
                          environment: k.orcaChatEnvironment
                        }), children: pa ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      Ne && /* @__PURE__ */ e.jsxs("div", { role: "error" in Ne ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in Ne ? `未能派单到 Orca：${Ne.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${Ne.messageId}`,
                        "error" in Ne && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => at?.(l), children: "重试" }),
                        "error" in Ne && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => Pe?.(),
                            children: "在 Orca 中查看"
                          }
                        )
                      ] }),
                      l.attachments && l.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: l.attachments.map(($e) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        $e.displayName
                      ] }, $e.attachmentId)) }),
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
                          children: k.artifactLinks.map(($e) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            $e.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            $e.labelZh
                          ] }, $e.artifactId))
                        }
                      ),
                      k && !k.orcaChatId && (k.state === "working" || k.state === "thinking" || k.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${l.messageId}`,
                          onClick: () => st?.(l.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  l.messageId
                );
              }),
              _e && _e.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        _e.reduce((l, k) => l + k.estimatedCostUsd, 0).toFixed(2),
                        _e.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: _e.map((l, k) => {
                      const ae = l.chosenChannel === "local_motion_graphic_ae";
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
                                className: ae ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: ae ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((Ne) => Yt(Ne)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
                const k = l.conflictId ? g.find(
                  (Ne) => Ne.conflictId === l.conflictId
                ) ?? null : null, ae = (l.planId && x?.planId === l.planId, x);
                return /* @__PURE__ */ e.jsx(
                  qs,
                  {
                    locale: t,
                    card: l,
                    activePlan: ae,
                    conflictSession: k,
                    autoApprovePolicy: w,
                    conflictAuditLog: _,
                    rolledBackAuditIds: B,
                    activeCompareCandidateId: u,
                    onSelectOption: (Ne, Ge, vt) => Qe?.(Ne, Ge, vt),
                    onFreeformReply: (Ne, Ge) => bt?.(Ne, Ge),
                    onToggleSplitComparePatch: nt,
                    onToggleAutoApprovePolicy: ut,
                    onRollbackConflictAudit: rt
                  },
                  l.decisionId
                );
              }) }),
              sa && rt && /* @__PURE__ */ e.jsxs(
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
                        onClick: () => rt(sa.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Ya && an && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((l) => {
                    const k = Ai(l.authorBotId), ae = o === l.patchId;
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
                                onClick: () => Ce(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${ae ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => He(l.patchId),
                                children: ae ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => me(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => Ie(l.patchId),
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
                            onClick: () => ze(l.clipId, l.takeId),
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
            ref: h,
            className: `ovs-composer-dock${it ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: St,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), Ve(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && Ve(!1);
            },
            onDrop: Ot,
            children: [
              re && /* @__PURE__ */ e.jsxs(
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
                      Ke && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Ke,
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
              !Je && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: Et,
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
                  children: [["RECENT", L], ["BOTS", se]].map(([l, k]) => k.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: l }),
                    k.map((ae, Ne) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${ae.botId}`,
                        "data-testid": `mention-option-${ae.botId}`,
                        "aria-selected": ne[Math.max(lt, 0)]?.botId === ae.botId,
                        onMouseDown: (Ge) => Ge.preventDefault(),
                        onClick: () => Bt(ae),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${Ne % 3}`, children: ae.botId === "everyone" ? "👥" : ae.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: ae.displayName }),
                          ae.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      ae.botId
                    ))
                  ] }, l))
                }
              ),
              Re && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: At.slashCommands.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        Le(`${l.command} `), Me(!1);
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
              mt && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: At.installedSkills.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${l.skillId}`,
                      onClick: () => {
                        Le(l.triggerPromptZh), ot(!1);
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
                ge.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: ge.map((l) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => Tt(
                                (k) => k.filter(
                                  (ae) => ae.attachmentId !== l.attachmentId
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
                G.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      G.length,
                      "）：",
                      G[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: ct,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Gt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Ee,
                    "aria-autocomplete": "list",
                    "aria-controls": I ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": I && lt >= 0 ? `mention-option-${ne[lt]?.botId}` : void 0,
                    onChange: (l) => {
                      le(l.target.value, l.target.selectionStart), Ct(l.target);
                    },
                    onSelect: (l) => {
                      const k = l.currentTarget;
                      k.selectionStart === k.selectionEnd && !k.value.startsWith("/") ? we(k.value, k.selectionStart) : Xe(void 0);
                    },
                    onKeyDown: _t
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
                              Te(), Je ? $t(Je) : Et.current?.click();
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
                              const l = ct.current;
                              if (!l || (l.focus(), I)) return;
                              Te();
                              const { selectionStart: k, selectionEnd: ae } = l, Ne = Ee.slice(0, k), Ge = Ne + (Ne && !/[\s\p{P}]$/u.test(Ne) ? " @" : "@"), vt = Ge + Ee.slice(ae);
                              Ae.current = Ge.length, Le(vt), we(vt, Ge.length);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Re ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const l = !Re;
                              Te(), Me(l);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${mt ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const l = !mt;
                              Te(), ot(l);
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
                            className: `ovs-composer-pill-btn ${y === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": y,
                            "aria-pressed": y === "generate_without_asking",
                            title: y === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: Ca,
                            children: y === "plan_only" ? "仅计划" : y === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        Ze && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "ovs-composer-pill-btn",
                            "aria-pressed": y === "plan_only",
                            onClick: () => Ze(y === "plan_only" ? "ask_before_generating" : "plan_only"),
                            children: "仅计划"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${re ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": re,
                            title: `点击展开费用账本（单次上限 $${p.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const l = !re;
                              Te(), et(l);
                            },
                            children: wa
                          }
                        ),
                        wt ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => st?.(wt.messageId),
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
                              onClick: () => Mt(!0),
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
function Pi(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function js(t, a, s, n, i, o, u, f, y) {
  const p = Pi(t) ? t.mediaRef.uri : void 0, d = t?.mediaRef.kind === "image", x = p ? u?.[p] : void 0, [b, g] = r.useState(), w = x ?? (b?.uri === p && b?.projectFilePath === y ? b?.url : void 0), [_, B] = r.useState(), z = r.useRef(null), K = t ? Be(t.sourceRange.startTime) + Math.min(Math.max(0, Be(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, D = r.useRef({ sourceTime: K, playing: s, muted: n });
  return D.current = { sourceTime: K, playing: s, muted: n }, r.useEffect(() => {
    if (!p || x || !f) return;
    let P = !0;
    return f(p).then((T) => {
      P && g({ uri: p, url: T, projectFilePath: y });
    }).catch(() => {
    }), () => {
      P = !1;
    };
  }, [p, x, f, y]), r.useEffect(() => {
    if (!w || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(w)) return;
    const P = document.createElement("canvas");
    P.width = i, P.height = o;
    const T = P.getContext("2d", { willReadFrequently: !0 });
    if (!T) return;
    const R = (C, G, Q) => {
      if (!G || !Q) return;
      const q = Math.min(i / G, o / Q);
      T.fillStyle = "#000", T.fillRect(0, 0, i, o), T.drawImage(C, (i - G * q) / 2, (o - Q * q) / 2, G * q, Q * q), B({ url: w, frame: T.getImageData(0, 0, i, o) });
    };
    if (d) {
      const C = new Image();
      return C.crossOrigin = "anonymous", C.onload = () => R(C, C.naturalWidth, C.naturalHeight), C.src = w, () => {
        C.onload = null, C.removeAttribute("src");
      };
    }
    const A = document.createElement("video");
    z.current = A, A.playsInline = !0, A.crossOrigin = "anonymous", A.preload = "auto";
    let X;
    const U = () => {
      !A.seeking && A.readyState >= 2 && R(A, A.videoWidth, A.videoHeight);
    }, E = () => {
      z.current === A && (U(), X = A.requestVideoFrameCallback(E));
    };
    return A.onloadedmetadata = () => ks(A, D.current, !0), A.onloadeddata = U, A.onseeked = U, A.requestVideoFrameCallback ? X = A.requestVideoFrameCallback(E) : A.ontimeupdate = U, A.src = w, () => {
      z.current = null, X !== void 0 && A.cancelVideoFrameCallback(X), A.pause(), A.onloadedmetadata = A.onloadeddata = A.onseeked = A.ontimeupdate = null, A.removeAttribute("src"), A.load();
    };
  }, [w, d, i, o]), r.useEffect(() => {
    z.current && ks(z.current, D.current);
  }, [w, t?.id, K, s, n]), _?.url === w ? _?.frame : void 0;
}
function ks(t, { sourceTime: a, playing: s, muted: n }, i = !1) {
  if (t.muted = n, s || t.pause(), !t.readyState) return;
  const o = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (s && !i ? 0.15 : 2e-3) && (t.currentTime = o), s && t.paused && t.play().catch(() => {
  });
}
const Ga = 0.25, qa = 4, Ra = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Cs = [0.5, 1, 1.5, 2, 3], yt = 480, jt = 270;
function ws(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(Ga, Math.min(qa, t));
  return Math.round(a * 100) / 100;
}
function Ss(t, a) {
  if (a === "in")
    return Ra.find((n) => n > t + 1e-4) ?? qa;
  for (let s = Ra.length - 1; s >= 0; s -= 1) {
    const n = Ra[s];
    if (n < t - 1e-4)
      return n;
  }
  return Ga;
}
function zi(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Aa(t, a) {
  const s = Na(t.rate), n = Na(a);
  return s.num === n.num && s.den === n.den ? t.value : Es(t, a, "nearest").value;
}
function Li(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Aa(a, n)), o = t.filter((p) => p.kind === "subtitle");
  if (o.length === 0) return [];
  const u = o.some((p) => p.solo), f = o.filter(
    (p) => !p.muted && (!u || p.solo)
  ), y = [];
  for (const p of f)
    for (const d of p.clips)
      if (d.enabled)
        for (const x of d.subtitleCues) {
          if (!x.text || x.text.trim().length === 0) continue;
          const b = Math.max(0, Aa(x.range.startTime, n)), g = Math.max(1, Aa(x.range.duration, n)), w = b + g;
          b <= i && i < w && y.push(x);
        }
  return y;
}
function Bi(t, a, s) {
  const n = Math.max(0, Be(s));
  let i = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || g.muted)) {
      for (const w of g.clips) {
        if (!w.enabled) continue;
        const _ = Be(w.timelineStart), B = _ + Math.max(0.04, Be(w.sourceRange.duration));
        if (n >= _ - 1e-4 && n <= B + 1e-4) {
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
  const o = Be(i.timelineStart), u = Math.max(0.04, Be(i.sourceRange.duration)), f = o + u;
  if (n < o - 1e-4 || n > f + 1e-4)
    return null;
  const y = t.tracks.find(
    (g) => g.clips.some((w) => w.id === i.id)
  ), p = y ? [...y.clips].sort(
    (g, w) => Be(g.timelineStart) - Be(w.timelineStart)
  ) : [], d = p.findIndex((g) => g.id === i.id), x = d > 0 ? p[d - 1] ?? null : null, b = d >= 0 && d < p.length - 1 ? p[d + 1] ?? null : null;
  if (i.transitionIn) {
    const g = i.transitionIn, w = Math.max(0.04, Math.min(g.durationSec, u * 0.5)), _ = n - o;
    if (_ >= -1e-4 && _ <= w + 1e-4) {
      const B = Math.max(0.02, Math.min(0.98, _ / w)), z = ss(g.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: g,
        progress: B,
        displayNameZh: z.displayNameZh,
        displayNameEn: z.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: B,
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
    const g = i.transitionOut, w = Math.max(0.04, Math.min(g.durationSec, u * 0.5)), _ = f - w;
    if (n >= _ - 1e-4 && n <= f + 1e-4) {
      const B = Math.max(0.02, Math.min(0.98, (n - _) / w)), z = ss(g.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: g,
        progress: B,
        displayNameZh: z.displayNameZh,
        displayNameEn: z.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: B,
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
function Is(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = Ln.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Ps(n.data), o = Bn.safeParse({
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
function Hi(t, a, s, n) {
  const i = Math.max(0, Be(s));
  let o = null, u = null;
  for (const p of t.tracks)
    if (!(p.kind !== "video" || p.muted)) {
      for (const d of p.clips) {
        if (!d.enabled) continue;
        const x = Be(d.timelineStart), b = Math.max(0.04, Be(d.sourceRange.duration)), g = x + b;
        if (i >= x - 1e-4 && i <= g + 1e-4) {
          const w = Is(d);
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
    const p = Be(o.timelineStart), d = Math.max(0, i - p), x = Math.min(u.params.durationSec, d);
    return {
      ...u,
      clipId: o.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: x
    };
  }
  if (n)
    return null;
  const f = Is(a);
  if (!a || !f)
    return null;
  const y = Math.min(
    f.params.durationSec,
    Math.max(0.35, f.params.durationSec * 0.35)
  );
  return {
    ...f,
    clipId: a.id,
    mode: "audition",
    localTimeSec: y
  };
}
function Ms(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = gn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = zs(n.data), o = Nn.safeParse({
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
function Wi(t, a, s, n) {
  const i = Math.max(0, Be(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled || !f.mathExplainer) continue;
        const y = Be(f.timelineStart), p = Math.max(0.04, Be(f.sourceRange.duration));
        if (i >= y - 1e-4 && i <= y + p + 1e-4) {
          const d = ya(f.mathExplainer.templateId);
          return {
            clipId: f.id,
            scene: f.mathExplainer,
            titleZh: d.title,
            titleEn: d.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              f.mathExplainer.durationSec,
              Math.max(0, i - y)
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
function Ui(t, a, s, n) {
  const i = Math.max(0, Be(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled || !f.motion3D) continue;
        const y = Be(f.timelineStart), p = Math.max(0.04, Be(f.sourceRange.duration));
        if (i >= y - 1e-4 && i <= y + p + 1e-4) {
          const d = ja(f.motion3D.presetId);
          return {
            clipId: f.id,
            scene: f.motion3D,
            titleZh: d.title,
            titleEn: d.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(f.motion3D.durationSec, Math.max(0, i - y))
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
function Vi(t, a, s, n) {
  const i = Math.max(0, Be(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled) continue;
        const y = Be(f.timelineStart), p = Math.max(0.04, Be(f.sourceRange.duration));
        if (i >= y - 1e-4 && i <= y + p + 1e-4) {
          const d = Ms(f);
          if (d)
            return {
              clipId: f.id,
              ...d,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(d.params.durationSec, Math.max(0, i - y))
            };
        }
      }
  if (n) return null;
  const o = Ms(a);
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
function So({
  locale: t,
  embedBotChat: a = !0,
  project: s,
  activeClip: n,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: u,
  resolveMediaPlaybackUrl: f,
  projectFilePath: y,
  luts: p,
  playhead: d,
  isPlaying: x,
  canUndo: b,
  canRedo: g,
  cursorsHidden: w,
  splitCompareOpen: _,
  splitPositionPct: B,
  comparePatch: z,
  isExpanded: K = !1,
  onToggleExpand: D,
  onImportMedia: P,
  onOpenProject: T,
  onGenerateFirstShot: R,
  onTogglePlay: A,
  onUndo: X,
  onRedo: U,
  onToggleCursorsHidden: E,
  onToggleSplitCompare: C,
  onChangeSplitPosition: G
}) {
  const [Q, q] = r.useState("16:9"), [W, H] = r.useState(!1), [V, Y] = r.useState("fit"), [te, J] = r.useState(1), [de, fe] = r.useState({
    x: 0,
    y: 0
  }), [S, Se] = r.useState(!1), [M, je] = r.useState({ width: 0, height: 0 }), pe = r.useRef(null), Pe = r.useRef(null), at = r.useRef(null), Je = r.useRef(null), ke = r.useRef(null), Ue = r.useRef(null), st = r.useRef(null), De = r.useRef(null), Z = r.useRef(null), ue = r.useRef(null), [Ce, me] = r.useState(!1);
  r.useEffect(() => {
    const m = pe.current;
    if (!m) return;
    (() => {
      const h = m.getBoundingClientRect();
      if (h.width > 0 && h.height > 0) {
        const j = Math.floor(h.width), O = Math.floor(h.height);
        je(
          (ye) => ye.width === j && ye.height === O ? ye : { width: j, height: O }
        );
      }
    })();
    let xe = null;
    return typeof ResizeObserver < "u" && (xe = new ResizeObserver((h) => {
      const j = h[0];
      if (!j) return;
      const O = Math.floor(j.contentRect.width), ye = Math.floor(j.contentRect.height);
      O > 0 && ye > 0 && je(
        (pt) => pt.width === O && pt.height === ye ? pt : { width: O, height: ye }
      );
    }), xe.observe(m)), () => {
      xe?.disconnect();
    };
  }, []);
  const Ie = r.useMemo(() => {
    if (M.width <= 0 || M.height <= 0) return null;
    const m = zi(Q), ee = Math.max(1, M.width - 4), xe = Math.max(1, M.height - 4), h = Math.max(1, Math.floor(Math.min(ee, xe * m))), j = Math.max(1, Math.floor(h / m));
    return { width: h, height: j };
  }, [M.width, M.height, Q]), He = V === "fit" ? 1 : te, ze = V === "custom" && te > 1, Ze = r.useMemo(() => {
    if (!ze) return { maxX: 0, maxY: 0 };
    const m = Ie?.width ?? yt, ee = Ie?.height ?? jt, xe = M.width > 0 ? M.width : m, h = M.height > 0 ? M.height : ee;
    return {
      maxX: Math.max(0, Math.round((m * te - xe) / 2)),
      maxY: Math.max(0, Math.round((ee * te - h) / 2))
    };
  }, [ze, Ie, M.width, M.height, te]), qe = r.useCallback(
    (m, ee) => ({
      x: Math.max(-Ze.maxX, Math.min(Ze.maxX, Math.round(m))),
      y: Math.max(-Ze.maxY, Math.min(Ze.maxY, Math.round(ee)))
    }),
    [Ze.maxX, Ze.maxY]
  ), Qe = r.useMemo(
    () => ze ? qe(de.x, de.y) : { x: 0, y: 0 },
    [ze, qe, de.x, de.y]
  ), bt = r.useCallback(() => {
    Y("fit"), J(1), fe({ x: 0, y: 0 });
  }, []), nt = r.useCallback((m) => {
    const ee = ws(m);
    Y("custom"), J(ee), ee <= 1 && fe({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const m = pe.current;
    if (!m) return;
    const ee = (xe) => {
      if (!(xe.ctrlKey || xe.metaKey)) return;
      xe.preventDefault();
      const h = xe.deltaY < 0 ? 1.2 : 1 / 1.2;
      Y("custom"), J((j) => {
        const O = ws(j * h);
        return O <= 1 && fe({ x: 0, y: 0 }), O;
      });
    };
    return m.addEventListener("wheel", ee, { passive: !1 }), () => {
      m.removeEventListener("wheel", ee);
    };
  }, []), r.useEffect(() => () => {
    De.current?.(), De.current = null;
  }, []);
  const ut = r.useMemo(() => da(p), [p]), rt = r.useMemo(
    () => Li(
      s.tracks,
      d,
      s.settings.fps
    ),
    [s.tracks, d, s.settings.fps]
  ), _e = r.useMemo(
    () => Bi(s, n, d),
    [s, n, d]
  ), Ke = Be(d), Ee = (m) => m ? s.tracks.flatMap((ee) => ee.clips).find((ee) => ee.id === m && ee.enabled) : void 0, Le = s.tracks.filter((m) => m.kind === "video" && !m.muted).flatMap((m) => m.clips).find((m) => {
    const ee = Ke - Be(m.timelineStart);
    return m.enabled && ee >= 0 && ee < Be(m.sourceRange.duration);
  }), ce = i && !x ? n : Le, N = !!ce, ie = _e?.blendOptions, oe = ce && (ce.id === ie?.fromSeed || ce.id === ie?.toSeed) ? ie : void 0, be = oe ? Ee(ce?.id === oe.fromSeed ? oe.toSeed : oe.fromSeed) : void 0, We = js(
    ce,
    ce ? Ke - Be(ce.timelineStart) : 0,
    x,
    !1,
    yt,
    jt,
    u,
    f,
    y
  ), re = _e?.transition.durationSec ?? 0, et = be ? Be(be.sourceRange.duration) : 0, ge = (be?.id === oe?.fromSeed ? et - re : 0) + re * (oe?.progress ?? 0), Tt = js(
    be?.id !== ce?.id ? be : null,
    ge,
    !1,
    !0,
    yt,
    jt,
    u,
    f,
    y
  ), ft = r.useMemo(() => ({
    ...ce ? { [ce.id]: We ?? La(ce, yt, jt) } : {},
    ...be ? { [be.id]: Tt ?? La(be, yt, jt) } : {}
  }), [ce, We, be, Tt]), xt = !!(Ls(ce?.id, ft, oe) || ce?.metadata?.storyboard === !0), it = r.useMemo(
    () => Hi(
      s,
      n,
      d,
      x
    ),
    [s, n, d, x]
  ), Ve = r.useMemo(
    () => Ui(s, n, d, x),
    [s, n, d, x]
  ), Re = r.useMemo(
    () => Wi(
      s,
      n,
      d,
      x
    ),
    [s, n, d, x]
  ), Me = r.useMemo(
    () => Vi(
      s,
      n,
      d,
      x
    ),
    [s, n, d, x]
  ), mt = r.useMemo(() => {
    if (!_ || !o)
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
      const ee = vn(s, {
        ...m,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: ee.nodeGraphs.find((h) => h.id === o.id) ?? ee.nodeGraphs[0] ?? o,
        luts: da(ee.luts),
        label: m.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: ut,
        label: m.summaryZh ?? "Bot 新方案"
      };
    }
  }, [_, o, z, s, ut]);
  r.useEffect(() => {
    let m = !1;
    const ee = cs(), xe = cs();
    return Ue.current = ee, st.current = xe, Promise.all([
      ee.initialize(at.current),
      xe.initialize(ke.current)
    ]).then(() => {
      m || me(!0);
    }), () => {
      m = !0, ee.dispose(), xe.dispose(), Ue.current = null, st.current = null;
    };
  }, []), r.useEffect(() => {
    const m = s.nodeGraphs.find((xe) => xe.id === ce?.nodeGraphId) ?? o;
    !Ce || !m || !xt || !ds(m)?.ok || (us({
      graph: m,
      luts: ut,
      activeClip: ce ?? null,
      width: yt,
      height: jt,
      renderer: Ue.current ?? void 0,
      transitionBlend: oe,
      decodedFrames: ft
    }), _ && mt && ke.current && (st.current?.attachFallbackCanvas(ke.current), ds(mt.graph)?.ok && us({
      graph: mt.graph,
      luts: mt.luts,
      activeClip: ce ?? null,
      width: yt,
      height: jt,
      renderer: st.current ?? void 0,
      transitionBlend: oe,
      decodedFrames: ft
    })));
  }, [
    Ce,
    xt,
    o,
    ut,
    ce,
    s.nodeGraphs,
    ft,
    d,
    _,
    mt,
    oe
  ]), r.useEffect(() => {
    const m = Je.current;
    if (!m) return;
    const ee = m.getContext("2d");
    if (!ee) return;
    if (Re) {
      const h = Hn({
        scene: Re.scene,
        timeSec: Re.localTimeSec,
        width: yt,
        height: jt
      });
      fa(ee, h);
      return;
    }
    if (Ve) {
      const h = Wn({
        scene: Ve.scene,
        timeSec: Ve.localTimeSec,
        width: yt,
        height: jt
      });
      fa(ee, h);
      return;
    }
    if (Me) {
      const h = Un({
        templateId: Me.templateId,
        timeSec: Me.localTimeSec,
        params: Me.params,
        width: yt,
        height: jt
      });
      fa(ee, h);
      return;
    }
    if (!it) {
      ee.clearRect(0, 0, yt, jt);
      return;
    }
    const xe = Vn({
      templateId: it.templateId,
      timeSec: it.localTimeSec,
      params: it.params,
      width: yt,
      height: jt
    });
    fa(ee, xe);
  }, [Re, Ve, Me, it]);
  const ot = (m) => {
    const ee = Pe.current;
    if (!ee) return;
    const xe = ee.getBoundingClientRect();
    if (xe.width <= 0) return;
    const h = Math.round(
      Math.max(0, Math.min(100, (m - xe.left) / xe.width * 100))
    );
    G(h);
  }, tt = (m) => {
    if (m.stopPropagation(), m.preventDefault(), ue.current = m.pointerId, H(!0), typeof m.currentTarget.setPointerCapture == "function")
      try {
        m.currentTarget.setPointerCapture(m.pointerId);
      } catch {
      }
    ot(m.clientX);
  }, Xe = (m) => {
    W && (ue.current !== null && typeof m.pointerId == "number" && m.pointerId !== ue.current || (m.stopPropagation(), ot(m.clientX)));
  }, lt = (m) => {
    if (W && !(ue.current !== null && typeof m.pointerId == "number" && m.pointerId !== ue.current) && (m.stopPropagation(), ue.current = null, H(!1), typeof m.currentTarget.releasePointerCapture == "function"))
      try {
        m.currentTarget.releasePointerCapture(m.pointerId);
      } catch {
      }
  }, gt = (m) => {
    if (!ze || typeof m.button == "number" && m.button !== 0 || m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]'))
      return;
    m.preventDefault(), De.current?.(), De.current = null;
    const ee = m.currentTarget, xe = m.pointerId;
    if (Z.current = xe, typeof ee.setPointerCapture == "function")
      try {
        ee.setPointerCapture(xe);
      } catch {
      }
    const h = m.clientX, j = m.clientY, O = Qe.x, ye = Qe.y, pt = (ct) => {
      const Et = ct;
      if (Z.current !== null && typeof Et.pointerId == "number" && Et.pointerId !== Z.current || !Number.isFinite(Et.clientX) || !Number.isFinite(Et.clientY))
        return;
      const Zt = Et.clientX - h, zt = Et.clientY - j;
      fe(qe(O + Zt, ye + zt));
    }, Vt = () => {
      if (Z.current = null, typeof window < "u" && (window.removeEventListener("pointermove", pt), window.removeEventListener("pointerup", Nt), window.removeEventListener("pointercancel", Nt), window.removeEventListener("blur", Nt)), typeof ee.releasePointerCapture == "function")
        try {
          ee.releasePointerCapture(xe);
        } catch {
        }
    }, Nt = (ct) => {
      ct.type !== "blur" && Z.current !== null && typeof ct.pointerId == "number" && ct.pointerId !== Z.current || (De.current = null, Vt(), Se(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", pt), window.addEventListener("pointerup", Nt), window.addEventListener("pointercancel", Nt), window.addEventListener("blur", Nt)), De.current = Vt, Se(!0);
  }, Ye = Math.max(0, Math.min(100, B)), dt = V === "custom" && Cs.some((m) => Math.abs(m - te) < 1e-4), Ae = V === "fit" ? "fit" : String(te), v = {
    ...Ie ? {
      width: `${Ie.width}px`,
      height: `${Ie.height}px`
    } : {},
    ...V === "custom" ? {
      transform: `translate3d(${Qe.x}px, ${Qe.y}px, 0) scale(${He})`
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
                  disabled: V === "custom" && te <= Ga,
                  onClick: () => nt(Ss(He, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Ae,
                  onChange: (m) => {
                    const ee = m.target.value;
                    ee === "fit" ? bt() : nt(Number(ee));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    V === "custom" && !dt && /* @__PURE__ */ e.jsxs("option", { value: String(te), children: [
                      Math.round(te * 100),
                      "%"
                    ] }),
                    Cs.map((m) => /* @__PURE__ */ e.jsxs("option", { value: String(m), children: [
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
                  disabled: V === "custom" && te >= qa,
                  onClick: () => nt(Ss(He, "in")),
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
                  onClick: bt,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${_ ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": _,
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
              ref: pe,
              className: `aio-viewport-stage-box ${ze ? "aio-viewport-pannable" : ""} ${S ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Pe,
                  className: `aio-viewport-frame aio-aspect-${Q.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": V,
                  "data-preview-zoom-scale": He.toFixed(2),
                  "data-preview-pan-x": String(Qe.x),
                  "data-preview-pan-y": String(Qe.y),
                  style: v,
                  onDragOver: (m) => {
                    !N && P && m.dataTransfer.types.includes("Files") && m.preventDefault();
                  },
                  onDrop: (m) => {
                    !N && P && m.dataTransfer.files.length && (m.preventDefault(), P(Array.from(m.dataTransfer.files)));
                  },
                  onPointerDown: gt,
                  onDoubleClick: (m) => {
                    m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]') || bt();
                  },
                  children: [
                    !N && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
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
                        T && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: T, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: a ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    N && !xt && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: ce?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: at,
                        width: yt,
                        height: jt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": ce?.metadata?.storyboard === !0 ? ce.name : void 0,
                        "data-decoded-media": We ? "true" : void 0,
                        "data-active-transition-preset": _e?.transition.presetId ?? "",
                        hidden: !xt,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Je,
                        width: yt,
                        height: jt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": it?.templateId ?? "",
                        "data-motion-window-mode": it?.mode ?? "",
                        hidden: !N,
                        "aria-hidden": "true"
                      }
                    ),
                    N && _e && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${_e.displayNameZh} ${Math.round(_e.progress * 100)}%` : `Transition · ${_e.displayNameEn} ${Math.round(_e.progress * 100)}%`
                      }
                    ),
                    N && !_e && Re && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Re.titleZh}` : `Math Motion · ${Re.titleEn}`
                      }
                    ),
                    N && !_e && !Re && Ve && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${Ve.titleZh}` : `3D · ${Ve.titleEn}`
                      }
                    ),
                    N && !_e && !Re && !Ve && Me && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Me.titleZh}` : `Motion Canvas · ${Me.titleEn}`
                      }
                    ),
                    N && !_e && !Re && !Ve && !Me && it && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${it.nameZh}` : `Motion · ${it.nameEn}`
                      }
                    ),
                    N && rt.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: rt.map((m) => /* @__PURE__ */ e.jsx(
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
                    N && _ && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Ye}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: ke,
                                  width: yt,
                                  height: jt,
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
                              "aria-valuenow": Ye,
                              tabIndex: 0,
                              style: { left: `${Ye}%` },
                              onMouseDown: (m) => m.stopPropagation(),
                              onDoubleClick: (m) => m.stopPropagation(),
                              onPointerDown: tt,
                              onPointerMove: Xe,
                              onPointerUp: lt,
                              onPointerCancel: lt,
                              onKeyDown: (m) => {
                                m.key === "ArrowLeft" ? (m.preventDefault(), G(Math.max(0, Ye - 5))) : m.key === "ArrowRight" && (m.preventDefault(), G(Math.min(100, Ye + 5)));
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
          N && _ && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Ye,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (m) => G(Number(m.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Ye,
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
                onClick: X,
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
                onClick: U,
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
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: la(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((m) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${Q === m ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${m}`,
              onClick: () => q(m),
              children: m
            },
            m
          )) })
        ] })
      ]
    }
  );
}
function Io({
  generationCard: t,
  locale: a,
  open: s,
  connectedMemberCount: n = 0,
  project: i,
  activeClip: o,
  activeGraph: u,
  luts: f,
  onToggleOpen: y,
  onUpdateColorGrade: p,
  onUpdateLut3d: d,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: b,
  onApplyMotionTemplate: g,
  onSetClipTransition: w,
  onApplyCommercialMotion: _,
  onClearCommercialMotion: B,
  onApplyMotion3D: z,
  onClearMotion3D: K,
  onApplyProgrammaticMotion: D,
  onClearProgrammaticMotion: P,
  manimProbe: T = null,
  onApplyMathExplainer: R,
  onClearMathExplainer: A,
  onUpdateSubtitleCue: X
}) {
  const [U, E] = r.useState(
    hs[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [C, G] = r.useState("in"), [Q, q] = r.useState("circleopen"), [W, H] = r.useState(0.6), [V, Y] = r.useState("kinetic_title"), [te, J] = r.useState(
    Ea[0].defaultParams.title
  ), [de, fe] = r.useState(
    Ea[0].defaultParams.subtitle
  ), [S, Se] = r.useState(320), [M, je] = r.useState("#38BDF8"), pe = rs[0], [Pe, at] = r.useState(pe.id), [Je, ke] = r.useState(
    pe.defaultScene.headline
  ), [Ue, st] = r.useState(
    pe.defaultScene.subtitle
  ), [De, Z] = r.useState(
    pe.defaultScene.accentColor
  ), [ue, Ce] = r.useState(
    pe.defaultScene.cameraOrbitDeg
  ), [me, Ie] = r.useState(
    pe.defaultPostprocessing
  ), He = ls[0], [ze, Ze] = r.useState(He.id), [qe, Qe] = r.useState(
    He.defaultParams.title
  ), [bt, nt] = r.useState(
    He.defaultParams.subtitle
  ), [ut, rt] = r.useState(He.defaultParams.bpm), [_e, Ke] = r.useState(
    He.defaultParams.accentColor
  ), Ee = ns[0], [Le, ce] = r.useState(Ee.id), [N, ie] = r.useState(
    Ee.defaultScene.title
  ), [oe, be] = r.useState(
    Ee.defaultScene.subtitle
  ), [We, re] = r.useState(
    Ee.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [et, ge] = r.useState(
    Ee.defaultScene.accentColor
  ), Tt = (v) => {
    ce(v);
    const m = ya(v);
    ie(m.defaultScene.title), be(m.defaultScene.subtitle), re(
      m.defaultScene.equations[0] ?? m.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), ge(m.defaultScene.accentColor);
  }, ft = (v) => {
    at(v);
    const m = ja(v);
    ke(m.defaultScene.headline), st(m.defaultScene.subtitle), Z(m.defaultScene.accentColor), Ce(m.defaultScene.cameraOrbitDeg), Ie(m.defaultPostprocessing);
  }, xt = (v) => {
    Ze(v);
    const m = zs(v);
    Qe(m.defaultParams.title), nt(m.defaultParams.subtitle), rt(m.defaultParams.bpm), Ke(m.defaultParams.accentColor);
  }, it = (v) => {
    Y(v);
    const m = Ps(v);
    J(m.defaultParams.title), fe(m.defaultParams.subtitle), Se(m.defaultParams.kpiValue), je(m.defaultParams.accentColor);
  }, Ve = u?.nodes.find((v) => v.kind === "color_grade"), Re = u?.nodes.find((v) => v.kind === "lut_3d"), Me = Ve && Ve.kind === "color_grade" ? Ve.params : yn, mt = da(f), ot = i.audioMixSpec, tt = ot && ot.targetLufs <= -15 ? -16 : -14, Xe = ot?.ducking.enabled ?? !0, lt = ot?.ducking.attenuationDb ?? -8, gt = i.tracks.find((v) => v.kind === "subtitle"), Ye = gt?.clips[0] ?? null, dt = Ye?.subtitleCues[0] ?? null, Ae = (v) => {
    !u || !Ve || Ve.kind !== "color_grade" || p(u.id, Ve.id, {
      ...Me,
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
            onClick: y,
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
                    Me.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Me.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (v) => Ae({ exposure: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Me.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Me.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (v) => Ae({ contrast: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Me.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Me.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (v) => Ae({ saturation: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Me.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Me.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (v) => Ae({ temperature: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Me.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Me.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (v) => {
                        const m = Number(v.target.value);
                        Ae({ lift: [m, m, m] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Me.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Me.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (v) => {
                        const m = Number(v.target.value);
                        Ae({ gamma: [m, m, m] });
                      }
                    }
                  )
                ] }),
                Re && Re.kind === "lut_3d" && u && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Re.params.lutId ?? "__none__",
                        onChange: (v) => d(
                          u.id,
                          Re.id,
                          v.target.value === "__none__" ? null : v.target.value,
                          Re.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          mt.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.title }, v.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Re.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Re.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (v) => d(
                          u.id,
                          Re.id,
                          Re.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${tt === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-14, Xe, lt),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${tt === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, Xe, lt),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Xe,
                      onChange: (v) => x(
                        tt,
                        v.target.checked,
                        lt
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    lt,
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
                            className: `btn btn-secondary btn-compact ${C === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => G("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${C === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => G("out"),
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
                            value: Q,
                            onChange: (v) => q(
                              v.target.value
                            ),
                            children: jn.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.presetId, children: a === "zh-CN" ? `${v.displayNameZh} (${v.presetId})` : v.displayNameEn }, v.presetId))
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
                              o && w?.(o.id, C, {
                                id: `tr_${o.id}_${C}`,
                                presetId: Q,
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
                          children: Ea.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${V === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${v.id}`,
                              onClick: () => it(v.id),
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
                            value: te,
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
                            value: de,
                            onChange: (v) => fe(v.target.value)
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
                              onChange: (v) => Se(Math.max(0, Number(v.target.value) || 0))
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
                              value: M,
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
                            "data-testid": "pro-motion-apply-btn",
                            disabled: !o,
                            onClick: () => {
                              o && _?.(o.id, V, {
                                title: te.trim() || "ORCA VIDEO STUDIO",
                                subtitle: de,
                                kpiValue: S,
                                accentColor: M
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
                              o && B?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: rs.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Pe === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${v.id}`,
                              onClick: () => ft(v.id),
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
                                value: Je,
                                onChange: (v) => ke(v.target.value)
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
                                  onChange: (v) => st(v.target.value)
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
                                  value: De,
                                  onChange: (v) => Z(v.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              ue,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: ue,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (v) => Ce(Number(v.target.value))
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
                                  onChange: (v) => Ie((m) => ({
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
                                onChange: (v) => Ie((m) => ({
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
                                  onChange: (v) => Ie((m) => ({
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
                                onChange: (v) => Ie((m) => ({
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
                                  onChange: (v) => Ie((m) => ({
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
                                onChange: (v) => Ie((m) => ({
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
                                  onChange: (v) => Ie((m) => ({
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
                                onChange: (v) => Ie((m) => ({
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
                                  onChange: (v) => Ie((m) => ({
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
                                onChange: (v) => Ie((m) => ({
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
                                  onChange: (v) => Ie((m) => ({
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
                                onChange: (v) => Ie((m) => ({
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
                                  const v = ja(Pe);
                                  z?.(o.id, {
                                    ...v.defaultScene,
                                    presetId: Pe,
                                    headline: Je.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ue,
                                    accentColor: De,
                                    cameraOrbitDeg: ue,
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ls.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ze === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${v.id}`,
                              onClick: () => xt(v.id),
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
                                value: qe,
                                onChange: (v) => Qe(v.target.value)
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
                                  value: ut,
                                  onChange: (v) => rt(Math.max(40, Math.min(240, Number(v.target.value) || 120)))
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
                                  o && D?.(o.id, ze, {
                                    title: qe.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: bt,
                                    bpm: ut,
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
                              className: `aio-manim-readiness-badge ${T?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": T?.healthy ? "true" : "false",
                              title: T?.healthy ? `Manim ${T.version ?? ""} (${T.binaryPath ?? "manim"})` : T?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: T?.healthy ? a === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : a === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ns.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Le === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${v.id}`,
                              onClick: () => Tt(v.id),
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
                                value: N,
                                onChange: (v) => ie(v.target.value)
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
                                  onChange: (v) => re(v.target.value)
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
                                  value: et,
                                  onChange: (v) => ge(v.target.value)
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
                                  const v = ya(Le), m = We.trim(), ee = m ? [m, ...v.defaultScene.equations.slice(1)] : [...v.defaultScene.equations];
                                  R?.(o.id, {
                                    ...v.defaultScene,
                                    templateId: Le,
                                    title: N.trim() || v.defaultScene.title,
                                    subtitle: oe,
                                    equations: ee,
                                    accentColor: et,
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
                          value: U,
                          onChange: (v) => E(v.target.value),
                          children: hs.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.name }, v.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && g(o.id, U);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    gt && Ye && dt && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: dt.text,
                          onChange: (v) => X(gt.id, Ye.id, {
                            ...dt,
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
const Zi = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Mo({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: i,
  discoveredBots: o,
  boundProjectPath: u,
  probing: f,
  onClose: y,
  onRecheckHost: p,
  onOpenOrcaApp: d,
  onImportTeam: x,
  onBindAndWatchProject: b,
  onCopyText: g
}) {
  const [w, _] = r.useState(null), [B, z] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const K = n?.status ?? "not_installed", D = n?.installPluginCommand ?? kn, P = u ?? i?.boundProjectPath ?? null, T = i?.liveSyncPhase ?? (P ? "watching" : "unbound"), R = o.filter((C) => C.origin === "orca_real_bot"), A = R.filter((C) => C.signals.explicitProjectBinding || C.linkState === "linked_ready"), X = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void d().then(_),
      children: "在 Orca 中打开"
    }
  ), U = async () => {
    const C = await g(D);
    _(
      C ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${D}`
    );
  }, E = async () => {
    let C = P;
    if (C || (C = await b()), !C) return;
    const G = C, Q = Cn({
      projectFilePath: G,
      projectName: s,
      userIntentZh: B.trim() || "请四位 Bot 协同优化当前视频工程"
    }), q = await g(Q);
    _(
      q ? `已复制多 Bot 协作指令（已嵌入工程路径：${G}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
              onClick: y,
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
                onClick: () => void U(),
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
            X,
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
                onClick: () => void U(),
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: A.length > 0 ? Zi[T] ?? T : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${R.length} 位本机/远端真实 Bot` }),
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
                value: B,
                onChange: (C) => z(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            X,
            A.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: x, children: "导入 Orca 团队" }),
            !P && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  b().then((C) => {
                    C && _(`已绑定并开启 Live Sync：${C}`);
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
const Ki = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Js = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Gi(t, a) {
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
function _o({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: i,
  statusMessage: o,
  onClose: u,
  onBindProject: f,
  onRunAction: y
}) {
  const [p, d] = r.useState(s?.repoFullName ?? ""), [x, b] = r.useState("variant/warm-cut"), [g, w] = r.useState("保存当前剪辑版本"), _ = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const T = s?.repoFullName;
    T && T !== _.current && (_.current = T, d((R) => R.trim().length === 0 ? T : R));
  }, [s?.repoFullName]), !t) return null;
  const B = s?.status ?? "not_connected", z = s?.pendingChangeSummary ?? [], K = {
    repoSlug: p,
    commitMessage: g,
    branchName: x
  }, D = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, P = o ? Js.test(o) ? Gi(o) : o.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": B,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Ki[B] ?? B })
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
        B === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                onChange: (T) => d(T.target.value)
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
                onChange: (T) => w(T.target.value)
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
                onChange: (T) => b(T.target.value)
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
              onClick: () => y(
                "init_backup",
                ia("init_backup", K)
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
              onClick: () => y(
                "connect_repo",
                ia("connect_repo", K)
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
              onClick: () => y(
                "commit_version",
                ia("commit_version", K)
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
              onClick: () => y(
                "create_variant_branch",
                ia("create_variant_branch", K)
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
              onClick: () => y(
                "open_review_pr",
                ia("open_review_pr", K)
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
function To({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: i,
  diagnostics: o,
  statusNote: u,
  onClose: f,
  onOpenProjectFile: y,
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
          y && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: y,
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
const qi = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], Oa = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Eo({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: o,
  captureOverlayAssets: u,
  provider: f,
  onClose: y,
  onPlanExport: p,
  hostAdapter: d
}) {
  const [x, b] = r.useState(s), [g, w] = r.useState(!0), [_, B] = r.useState(!0), [z, K] = r.useState(
    "relative"
  ), [D, P] = r.useState("h264_videotoolbox"), [T, R] = r.useState(!1), [A, X] = r.useState("mp4"), [U, E] = r.useState(null), [C, G] = r.useState(!1), [Q, q] = r.useState(!1), [W, H] = r.useState(""), [V, Y] = r.useState(), te = r.useRef(), J = x === "local-render", de = !!d?.runLocalFfmpegExport, fe = J ? d?.runLocalFfmpegExport : void 0, S = D === "prores_ks" ? "mov" : A, Se = r.useMemo(() => ({
    videoCodec: D,
    container: S,
    audioCodec: D === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${S}`
  }), [S, t.revision, D]), M = D === "prores_ks" && T, je = r.useMemo(
    () => ga(t, x, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: _, mediaPathMode: z },
      localRender: Se,
      alphaMode: M ? "straight" : "none",
      outputDir: i,
      overlayAssets: o,
      provider: f
    }),
    [
      t,
      x,
      g,
      _,
      z,
      Se,
      M,
      i,
      o,
      f
    ]
  ), [pe, Pe] = r.useState(
    null
  ), [at, Je] = r.useState(!1);
  r.useEffect(() => {
    if (!a || fe || x !== "local-render" || !u || o) {
      Pe(null), Je(!1);
      return;
    }
    let Z = !1;
    const ue = typeof AbortController < "u" ? new AbortController() : null;
    return Pe(null), Je(!0), qn(t, x, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: _, mediaPathMode: z },
      localRender: Se,
      alphaMode: M ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: u,
      ...ue ? { signal: ue.signal } : {},
      provider: f
    }).then((Ce) => {
      Z || ue?.signal.aborted || Pe(Ce);
    }).catch(() => {
      Z || ue?.signal.aborted || Pe(null);
    }).finally(() => {
      Z || ue?.signal.aborted || Je(!1);
    }), () => {
      Z = !0, ue?.abort();
    };
  }, [
    a,
    t,
    x,
    g,
    _,
    z,
    Se,
    fe,
    M,
    i,
    o,
    u,
    f
  ]);
  const ke = pe ?? je;
  r.useEffect(() => d?.onLocalFfmpegExportProgress?.(({ jobId: Z, percent: ue }) => {
    te.current?.id === Z && Number.isFinite(ue) && E((Ce) => Ce === null ? null : Math.max(Ce, Math.min(ue, 100)));
  }), [d]);
  const Ue = async () => {
    if (!(!p || Q)) {
      q(!0), H("");
      try {
        J ? (await p(x, {
          localRender: Se,
          alphaMode: M ? "straight" : "none",
          outputDir: i,
          overlayAssets: o
        }), H("已生成离线导出方案。")) : await p(x);
      } catch {
        H("无法保存导出方案，请重试。");
      } finally {
        q(!1);
      }
    }
  }, st = () => {
    te.current && (G(!0), te.current.abort.abort(), d?.cancelLocalFfmpegExport?.(te.current.id).catch(() => {
    }));
  }, De = async () => {
    if (!fe || te.current) return;
    const Z = crypto.randomUUID(), ue = new AbortController();
    te.current = { id: Z, abort: ue }, E(0), Y(void 0);
    try {
      const Ce = {
        ...Se,
        container: S,
        videoCodec: D,
        outputFileName: Se.outputFileName,
        audioCodec: Se.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, me = o ?? await u?.(t, Ce, { outputDir: i, signal: ue.signal });
      ue.signal.throwIfAborted(), Y(await fe({
        jobId: Z,
        project: t,
        spec: Ce,
        overlayAssets: me,
        alphaMode: M ? "straight" : "none"
      }));
    } catch (Ce) {
      Y(ue.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: Ce instanceof Error ? Ce.message : "导出失败。" });
    } finally {
      te.current = void 0, E(null), G(!1);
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
                    at && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${ke.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: ke.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    y && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: y,
                        disabled: U !== null,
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
                children: Kn.map((Z) => {
                  const ue = Z.format === x;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": ue,
                      className: `btn ${ue ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        b(Z.format), H("");
                      },
                      disabled: U !== null || Q,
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
                        onChange: (Z) => w(Z.target.checked)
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
                          checked: _,
                          onChange: (Z) => B(Z.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Oa,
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
                          style: Oa,
                          value: S,
                          disabled: D === "prores_ks" || U !== null,
                          onChange: (Z) => X(Z.target.value === "mov" ? "mov" : "mp4"),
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
                          style: Oa,
                          value: D,
                          disabled: U !== null,
                          onChange: (Z) => P(
                            Z.target.value
                          ),
                          children: qi.map((Z) => /* @__PURE__ */ e.jsx("option", { value: Z.value, children: Z.label }, Z.value))
                        }
                      )
                    ] }),
                    D === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          disabled: U !== null,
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
              !J && ke.metrics.map((Z) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                Z.label,
                ": ",
                Z.value
              ] }, Z.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                ke.fileName
              ] })
            ] }),
            (J ? !de : ke.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: J ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : ke.warnings.map((Z, ue) => /* @__PURE__ */ e.jsx("div", { children: Z }, ue))
              }
            ),
            ke.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: J ? "导出参数无效，请检查项目和所选格式。" : ke.validationIssues.map((Z, ue) => /* @__PURE__ */ e.jsx("div", { children: Z }, ue))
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
                children: ke.content
              }
            ),
            fe && U !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: U, max: 100 }),
              " ",
              U,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: C, onClick: st, children: C ? "正在取消…" : "取消导出" })
            ] }),
            fe && V && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: V.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
                  Y({ ok: !1, code: "REVEAL_FAILED", message: Z instanceof Error ? Z.message : "无法显示导出文件。" });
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: W ? /* @__PURE__ */ e.jsx("span", { role: "status", children: W }) : J ? de ? "桌面端视频导出" : "离线导出方案" : `${ke.title} (${ke.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: fe ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ke.validationValid || U !== null,
                      onClick: () => void De(),
                      children: [
                        "导出 ",
                        S.toUpperCase()
                      ]
                    }
                  ) : p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ke.validationValid || Q || at,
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
const Ua = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, _s = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Qs(t, a) {
  const s = a && Object.hasOwn(_s, a) ? _s[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const Xi = [void 0, "video", "image", "audio", "3d"], xa = { limit: 5, includePricing: !0 }, Yi = Object.entries(wn).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function en({ endpointId: t }) {
  const a = Va(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Yi }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Sn,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Ji(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((o) => o !== s),
      customFalEndpoints: t.customFalEndpoints.filter((o) => o.modelId !== s)
    };
  const n = Ds.some((o) => o.modelId === s) || t.customFalEndpoints.some((o) => o.modelId === s), i = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: In(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: n ? t.customFalEndpoints : [...t.customFalEndpoints, i]
  };
}
function Qi({ search: t, modelPool: a, updateModelPool: s }) {
  const [n, i] = r.useState(""), [o, u] = r.useState(xa), [f, y] = r.useState(() => ({
    result: Ma(xa),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: p } = f, [d, x] = r.useState(!1);
  return r.useEffect(() => {
    let b = !0;
    const g = t ?? Ma;
    return x(!0), Promise.resolve().then(() => g(o)).catch(() => Ma(o)).then((w) => {
      b && (y((_) => {
        const B = !!o.cursor && _.result.source === w.source, z = new Set(B ? _.visitedCursors : []);
        o.cursor && z.add(o.cursor);
        const K = new Map(B ? _.result.models.map((P) => [P.endpointId, P]) : []);
        for (const P of w.models.slice(0, o.limit ?? 10)) K.set(P.endpointId, P);
        const D = w.hasMore && w.nextCursor && !z.has(w.nextCursor) ? w.nextCursor : null;
        return {
          result: { ...w, models: [...K.values()], nextCursor: D, hasMore: D !== null },
          visitedCursors: z
        };
      }), x(!1));
    }), () => {
      b = !1;
    };
  }, [o, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (b) => {
      b.preventDefault(), u({ ...xa, q: n.trim(), modality: o.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Xi.map((b) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${o.modality === b ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": o.modality === b,
          onClick: () => u({ ...xa, q: n.trim(), modality: b }),
          children: b ? Ua[b] : "全部"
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
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ua[b.modality] }),
            b.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: b.licenseType }),
            !Va(b.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Qs(b.unitPriceUsd, b.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(en, { endpointId: b.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(Ji(a, b)),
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
function eo(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function to({ probe: t, copyText: a }) {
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
  const y = async (p) => {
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
    Mn.map((p) => {
      const d = t ? i?.find(({ engineId: x }) => x === p.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: p.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${d?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: d ? eo(d) : i === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void y(p.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, p.engineId);
    }),
    !i?.some(({ ready: p }) => p) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: _n }),
    u && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${u.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: u.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const ao = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Pa = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, za = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function so(t) {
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
function $o({
  open: t,
  locale: a,
  modelPoolConfig: s = As,
  budgetGuard: n = Fs,
  costLedger: i = [],
  cycleSpentUsd: o,
  currentRunSpentUsd: u = 0,
  initialVaultRecords: f,
  initialEncryptionAvailable: y = !1,
  onClose: p,
  onUpdateModelPool: d,
  onUpdateBudgetGuard: x,
  onListVaultSecrets: b,
  onSearchFalModels: g,
  onProbeExternalCodeVideoEngines: w,
  onCopyText: _,
  onUpsertVaultSecret: B,
  onDeleteVaultSecret: z,
  onVerifyVaultSecret: K
}) {
  const [D, P] = r.useState("fal"), [T, R] = r.useState(f ?? []), [A, X] = r.useState(
    y
  ), [U, E] = r.useState(""), [C, G] = r.useState(!1), [Q, q] = r.useState(null), W = !!(b && B), H = W && A, [V, Y] = r.useState(!1), [te, J] = r.useState(""), [de, fe] = r.useState(""), [S, Se] = r.useState(
    "video"
  ), [M, je] = r.useState("0.28"), [pe, Pe] = r.useState(
    null
  ), [at, Je] = r.useState(
    n.runCostCapUsd.toFixed(2)
  ), [ke, Ue] = r.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [st, De] = r.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [Z, ue] = r.useState(
    n.cyclePeriod
  ), [Ce, me] = r.useState(null);
  r.useEffect(() => {
    Je(n.runCostCapUsd.toFixed(2)), Ue(n.projectCostCapUsd.toFixed(2)), De(n.cycleCostCapUsd.toFixed(2)), ue(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !b) return;
    let N = !0;
    return b().then((ie) => {
      N && (X(ie.encryptionAvailable), R(ie.records));
    }).catch(() => {
    }), () => {
      N = !1;
    };
  }, [t, b]);
  const Ie = r.useMemo(
    () => Rs(
      s.customFalEndpoints,
      Ds
    ),
    [s.customFalEndpoints]
  ), He = r.useMemo(
    () => $s(i),
    [i]
  ), ze = Math.max(o ?? 0, He), Ze = r.useMemo(
    () => Tn({
      budgetGuard: n,
      runSpentUsd: u,
      projectSpentUsd: He,
      cycleSpentUsd: ze
    }),
    [n, u, He, ze]
  );
  if (!t) return null;
  const qe = T.find((N) => N.providerId === D) ?? null, Qe = async () => {
    if (!b) return;
    const N = await b();
    X(N.encryptionAvailable), R(N.records);
  }, bt = async () => {
    if (!H || !B) return;
    const N = U.trim();
    if (!N) {
      q("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    G(!0), q(null);
    try {
      const ie = await B({
        providerId: D,
        rawApiKey: N
      });
      E(""), q(ie.messageZh), ie.ok && ie.record ? R((oe) => [
        ...oe.filter((be) => be.providerId !== ie.record.providerId),
        ie.record
      ]) : await Qe();
    } finally {
      G(!1);
    }
  }, nt = async () => {
    if (!K) {
      q("当前预览环境未连接连通性测试通道。");
      return;
    }
    G(!0), q(null);
    try {
      const N = await K(D);
      q(N.messageZh), N.record ? R((ie) => [
        ...ie.filter((oe) => oe.providerId !== N.record.providerId),
        N.record
      ]) : await Qe();
    } finally {
      G(!1);
    }
  }, ut = async () => {
    if (z) {
      G(!0), q(null);
      try {
        await z(D), R(
          (N) => N.filter((ie) => ie.providerId !== D)
        ), E(""), q(`已清除 ${D} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        G(!1);
      }
    }
  }, rt = (N) => {
    const oe = s.enabledModelIds.includes(N) ? s.enabledModelIds.filter((be) => be !== N) : [...s.enabledModelIds, N];
    d({ enabledModelIds: oe });
  }, _e = () => {
    Pe(null);
    const N = te.trim().toLowerCase();
    if (!En(N)) {
      Pe(
        `端点 ID 格式需为 ${za}。`
      );
      return;
    }
    const ie = Number(M);
    if (!Number.isFinite(ie) || ie < 0 || ie > 100) {
      Pe("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const oe = $n.parse({
      modelId: N,
      displayName: de.trim() || `自定义 · ${N}`,
      modality: S,
      isCustomEndpoint: !0,
      supportsImageToVideo: S === "video",
      estimatedUnitCostUsd: ie,
      typicalLatencySec: S === "video" ? 30 : 6,
      strengthTags: S === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), be = [
      ...s.customFalEndpoints.filter(
        (re) => re.modelId !== oe.modelId
      ),
      oe
    ], We = s.enabledModelIds.includes(oe.modelId) ? s.enabledModelIds : [...s.enabledModelIds, oe.modelId];
    d({
      customFalEndpoints: be,
      enabledModelIds: We
    }), J(""), fe(""), Y(!1);
  }, Ke = (N) => {
    d(N === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : N === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ee = () => {
    const N = Number(at), ie = Number(ke), oe = Number(st), be = Fn.safeParse({
      ...n,
      runCostCapUsd: N,
      projectCostCapUsd: ie,
      cycleCostCapUsd: oe,
      cyclePeriod: Z,
      autoFallbackToAskOnCap: !0
    });
    if (!be.success) {
      me({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    x(be.data), me({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${be.data.runCostCapUsd.toFixed(2)} / 工程 $${be.data.projectCostCapUsd.toFixed(2)} / ${Pa[be.data.cyclePeriod]} $${be.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Le = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", ce = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ze.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ze.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${Pa[Ze.cyclePeriod]}）`,
      usage: Ze.cycle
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
                      children: W ? A ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                W && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: ao.map((N) => {
                    const ie = T.find((oe) => oe.providerId === N.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": D === N.id,
                        "data-testid": `vault-provider-tab-${N.id}`,
                        className: `ovs-provider-tab ${D === N.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          P(N.id), E(""), q(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: N.labelZh }),
                          ie && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      N.id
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
                          const N = so(
                            qe.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${N.tone}`,
                              "data-testid": "vault-verify-status",
                              children: N.text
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
                        value: U,
                        disabled: !H || C,
                        onChange: (N) => E(N.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !H || C,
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
                        disabled: !K || C,
                        onClick: () => void nt(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !z || C || !qe,
                        onClick: () => void ut(),
                        children: "清除"
                      }
                    )
                  ] }),
                  Q && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: Q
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
                        onChange: (N) => d({
                          preferMotionGraphicForGraphics: N.target.checked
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
                      ].map((N) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${N.id}`,
                          className: `ovs-mode-pill ${Le === N.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ke(N.id),
                          children: N.label
                        },
                        N.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ie.map((N) => {
                  const ie = Va(N.modelId), oe = s.enabledModelIds.includes(
                    N.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${oe ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${N.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: oe,
                            onChange: () => rt(N.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: N.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              Ua[N.modality],
                              N.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: N.modelId,
                                children: N.modelId
                              }
                            ),
                            !ie && /* @__PURE__ */ e.jsxs("span", { children: [
                              Qs(
                                N.unitPriceUsd ?? N.estimatedUnitCostUsd ?? void 0,
                                N.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              N.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(en, { endpointId: N.modelId })
                        ] })
                      ]
                    },
                    N.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${za}`,
                      onClick: () => {
                        Y((N) => !N), Pe(null);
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
                          placeholder: za,
                          value: te,
                          onChange: (N) => J(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: de,
                          onChange: (N) => fe(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: S,
                          onChange: (N) => Se(N.target.value),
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
                          value: M,
                          onChange: (N) => je(N.target.value)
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
                      pe && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: pe })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Qi,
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
                      children: ["daily", "weekly", "monthly"].map((N) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${N}`,
                          className: `ovs-mode-pill ${Z === N ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => ue(N),
                          children: Pa[N]
                        },
                        N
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
                        value: at,
                        onChange: (N) => Je(N.target.value)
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
                        value: ke,
                        onChange: (N) => Ue(N.target.value)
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
                        value: st,
                        onChange: (N) => De(N.target.value)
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
                Ce && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Ce.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Ce.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: ce.map(({ key: N, labelZh: ie, usage: oe }) => {
                  const be = Math.min(100, Math.round(oe.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${N}`,
                      "data-tone": oe.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: ie }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            oe.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            oe.capUsd.toFixed(2),
                            " · 剩余 $",
                            oe.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${oe.tone}`,
                            style: { width: `${be}%` }
                          }
                        ) })
                      ]
                    },
                    N
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(to, { probe: w, copyText: _ })
        ] })
      ] })
    }
  );
}
function Fo({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: i,
  refreshing: o = !1,
  statusMessage: u = null,
  statusTone: f = "info",
  handoffPromptText: y = null,
  autoExpandPrompt: p = !1,
  onClose: d,
  onRefresh: x,
  onAuthorizeBot: b,
  onSetDefaultLead: g,
  onProposeNewBot: w,
  onCopyPrompt: _
}) {
  const [B, z] = r.useState(!1), [K, D] = r.useState(!1), [P, T] = r.useState(p), [R, A] = r.useState(p);
  p && !R ? (A(!0), T(!0)) : !p && R && A(!1);
  const [X, U] = r.useState("idle"), [E, C] = r.useState("VideoDirectorBot"), [G, Q] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    U("idle");
  }, [y]), !t) return null;
  const q = Array.isArray(s) ? s : [], W = q.filter((S) => S.origin === "orca_real_bot"), H = W.filter(
    (S) => S.linkState === "linked_ready" || S.linkState === "needs_mcp_setup"
  ), V = W.filter(
    (S) => S.linkState === "capable_unbound"
  ), Y = W.filter(
    (S) => S.linkState === "unrelated_hidden"
  ), te = q.filter(
    (S) => S.origin === "builtin_local_perspective"
  ), J = (S) => {
    S.preventDefault();
    const Se = E.trim(), M = G.trim();
    !Se || !M || (U("idle"), w(Se, M));
  }, de = async () => {
    if (!y || !_) return;
    let S = !1;
    try {
      S = !!await _(y);
    } catch {
      S = !1;
    }
    S ? U("copied") : (U("failed"), T(!0));
  }, fe = (S) => {
    const Se = S.hostLabel ?? (S.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${S.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${S.botId}`,
        children: Se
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
              y && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": P,
                    onClick: () => T((S) => !S),
                    children: P ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                P && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: y
                    }
                  ),
                  _ && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: X === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": X,
                      onClick: () => {
                        de();
                      },
                      children: X === "copied" ? "已重新复制 ✓" : X === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                H.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: te.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: H.map((S) => {
                  const Se = S.botId === n, M = S.linkState === "linked_ready" && !S.paused;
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
                              className: `aio-status-dot ${M ? "dot-ok" : S.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                              fe(S),
                              Se && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              S.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          S.linkState === "linked_ready" && !Se && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${S.botId}`,
                              onClick: () => g(S.botId),
                              children: "设为默认"
                            }
                          ),
                          S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${S.botId}`,
                              onClick: () => b(S.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${S.botId}`,
                              onClick: () => b(S.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: V.length })
                ] }),
                V.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: V.map((S) => /* @__PURE__ */ e.jsxs(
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
                            fe(S),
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
                          onClick: () => b(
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
                    "aria-expanded": B,
                    onClick: () => z((S) => !S),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Y.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: B ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                B && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: Y.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Y.map((S) => /* @__PURE__ */ e.jsxs(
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
                                fe(S),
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
                              onClick: () => b(S.botId, "bind", !0),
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
                    value: G,
                    onChange: (S) => Q(S.target.value)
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
const no = Object.freeze([]), Ts = Object.freeze({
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
function io(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function oo(t) {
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
function Pt(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const n = new Set(a), i = t.filter((o) => n.has(o.botId));
  return i.find((o) => o.hasVideoStudioMcp)?.botId ?? i[0]?.botId ?? a[0] ?? "";
}
function va(t) {
  return t.filter((a) => !a.isRemoteHost && io(a)).map((a) => a.botId);
}
function Do({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: i,
  discoveredBots: o = no,
  loadingGroups: u = !1,
  busy: f = !1,
  provisioningResult: y = null,
  statusMessage: p = null,
  statusTone: d = "info",
  errorMessage: x = null,
  autoExpandPrompt: b = !1,
  onClose: g,
  onRefreshGroups: w,
  onImportGroup: _,
  onProvisionTemplate: B,
  onRefreshTemplateStatus: z,
  onCopyGuidedSetup: K
}) {
  const D = r.useMemo(
    () => i.filter((h) => h.groupKind !== "custom_bots"),
    [i]
  ), P = r.useMemo(() => {
    const h = /* @__PURE__ */ new Map();
    for (const j of o)
      j.origin === "orca_real_bot" && !h.has(j.botId) && h.set(j.botId, oo(j));
    for (const j of i)
      for (const O of j.members)
        h.has(O.botId) || h.set(O.botId, O);
    return Array.from(h.values());
  }, [o, i]), T = D.length > 0, R = D.find((h) => h.isVideoStudioCapable !== !1) ?? D[0] ?? null, [A, X] = r.useState(a), [U, E] = r.useState(
    () => T ? "orca-group" : "custom-bots"
  ), [C, G] = r.useState(!1), [Q, q] = r.useState("all"), [W, H] = r.useState(
    () => R?.groupId ?? ""
  ), [V, Y] = r.useState(
    () => T && R ? R.members.map((h) => h.botId) : va(P)
  ), [te, J] = r.useState(() => {
    const h = T && R ? R.members.map((O) => O.botId) : va(P), j = T && R ? R.members : P;
    return Pt(j, h, "");
  }), [de, fe] = r.useState(!1), [S, Se] = r.useState(""), [M, je] = r.useState("ai-ad-4bot-crew"), pe = r.useMemo(
    () => ba.find(
      (h) => h.templateId === M
    ) ?? ba[0],
    [M]
  ), [Pe, at] = r.useState(
    pe.defaultGroupName
  ), [Je, ke] = r.useState(""), [Ue, st] = r.useState(
    () => pe.members.map((h) => h.roleKey)
  ), [De, Z] = r.useState(
    () => Object.fromEntries(
      pe.members.map((h) => [h.roleKey, h.defaultName])
    )
  ), [ue, Ce] = r.useState(
    () => pe.members.find((h) => h.isDefaultLead)?.roleKey ?? pe.members[0].roleKey
  ), [me, Ie] = r.useState(!1), [He, ze] = r.useState(b), [Ze, qe] = r.useState(b);
  b && !Ze ? (qe(!0), ze(!0)) : !b && Ze && qe(!1);
  const [Qe, bt] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (X(a), G(!1));
  }, [t, a]);
  const nt = r.useMemo(() => {
    const h = D.map((O) => `${O.groupId}:${O.members.map((ye) => ye.botId).join(",")}`).join("|"), j = P.map((O) => O.botId).join(",");
    return `${h}::${j}`;
  }, [D, P]);
  r.useEffect(() => {
    if (!C) {
      const h = D.length > 0 ? "orca-group" : "custom-bots";
      if (E(h), h === "orca-group") {
        const j = D.find((O) => O.groupId === W) ?? D.find((O) => O.isVideoStudioCapable !== !1) ?? D[0];
        if (j) {
          H(j.groupId);
          const O = j.members.map((ye) => ye.botId);
          Y(O), J(
            (ye) => Pt(j.members, O, ye)
          );
        }
      } else {
        const j = va(P);
        Y(j), J(
          (O) => Pt(P, j, O)
        );
      }
    }
  }, [nt, C]);
  const ut = (h) => {
    const j = ba.find(
      (O) => O.templateId === h
    );
    j && (je(j.templateId), at(j.defaultGroupName), st(j.members.map((O) => O.roleKey)), Z(
      Object.fromEntries(j.members.map((O) => [O.roleKey, O.defaultName]))
    ), Ce(
      j.members.find((O) => O.isDefaultLead)?.roleKey ?? j.members[0].roleKey
    ), bt("idle"));
  }, rt = (h) => {
    st((j) => {
      if (j.includes(h)) {
        if (j.length <= 1) return j;
        const O = j.filter((ye) => ye !== h);
        return ue === h && O[0] && Ce(O[0]), O;
      }
      return [...j, h];
    });
  };
  if (!t) return null;
  const _e = D.filter(
    (h) => h.isVideoStudioCapable !== !1
  ), Ke = D.filter(
    (h) => h.isVideoStudioCapable === !1
  ), Ee = S.trim().toLowerCase(), Le = Ee ? Ke.map((h) => ({
    ...h,
    members: h.members.filter(
      (j) => j.displayName.toLowerCase().includes(Ee) || j.specialtySummary.toLowerCase().includes(Ee)
    )
  })).filter(
    (h) => h.name.toLowerCase().includes(Ee) || h.members.length > 0
  ) : Ke, ce = _e.length > 0 ? de ? [..._e, ...Le] : _e : de ? Le : [], N = ce.find((h) => h.groupId === W) ?? ce[0] ?? null, ie = (h) => {
    if (G(!0), E(h), h === "custom-bots") {
      const j = va(P);
      Y(j), J(Pt(P, j, ""));
    } else if (N) {
      const j = N.members.map((O) => O.botId);
      Y(j), J(Pt(N.members, j, ""));
    }
  }, oe = (h) => {
    H(h.groupId);
    const j = h.members.map((O) => O.botId);
    Y(j), J(Pt(h.members, j, ""));
  }, be = U === "orca-group" ? N?.members ?? [] : P, We = U === "custom-bots" && Q === "local" ? P.filter((h) => !h.isRemoteHost) : be, re = new Set(V), et = be.filter(
    (h) => re.has(h.botId)
  ), ge = et.length, Tt = be.length, ft = be.some((h) => !h.isRemoteHost), xt = be.some((h) => h.isRemoteHost === !0), it = ft && xt, Ve = (h) => {
    Y((j) => {
      const O = j.includes(h), ye = O ? j.filter((pt) => pt !== h) : [...j, h];
      return O && te === h ? J(Pt(be, ye, "")) : !O && !te && J(h), ye;
    });
  }, Re = (h) => {
    Y((j) => j.includes(h) ? j : [...j, h]), J(h);
  }, Me = () => {
    const h = We.map((j) => j.botId);
    Y((j) => {
      const O = Array.from(/* @__PURE__ */ new Set([...j, ...h]));
      return J(
        (ye) => Pt(be, O, ye)
      ), O;
    });
  }, mt = () => {
    Y([]), J("");
  }, ot = () => {
    const h = be.filter((j) => !j.isRemoteHost).map((j) => j.botId);
    Y(h), J(
      (j) => Pt(be, h, j)
    );
  }, tt = () => {
    if (ge === 0) return;
    const h = et.map((O) => O.botId), j = te && h.includes(te) ? te : h[0] ?? null;
    if (U === "orca-group" && N) {
      _({
        groupId: N.groupId,
        groupName: N.name,
        memberBotIds: h,
        defaultResponderBotId: j
      });
      return;
    }
    _({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: h,
      defaultResponderBotId: j
    });
  }, Xe = () => {
    const h = {};
    for (const O of Ue) {
      const ye = (De[O] ?? "").trim();
      ye && (h[O] = ye);
    }
    const j = Je.trim();
    bt("idle"), B({
      templateId: pe.templateId,
      groupName: Pe.trim() || pe.defaultGroupName,
      selectedRoleKeys: [...Ue],
      memberNameOverrides: h,
      defaultLeadRoleKey: ue,
      ...j ? { worktreeSelector: j } : {}
    });
  }, lt = () => {
    const h = pe.members.filter((j) => Ue.includes(j.roleKey)).map((j) => ({
      roleKey: j.roleKey,
      requestedName: (De[j.roleKey] ?? j.defaultName).trim(),
      isDefaultLead: j.roleKey === ue
    }));
    z({
      templateId: pe.templateId,
      groupName: Pe.trim() || pe.defaultGroupName,
      memberRequests: h
    });
  }, gt = y?.botPromptText ?? y?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ye = async () => {
    if (!gt || !K) return;
    let h = !1;
    try {
      h = !!await K(gt);
    } catch {
      h = !1;
    }
    h ? bt("copied") : (bt("failed"), ze(!0));
  }, dt = y?.memberStatuses ?? [], Ae = dt.filter(
    (h) => h.state === "ready_linked" || h.state === "created_missing_mcp"
  ).length, v = dt.length, m = D.length === 0 && P.length === 0, ee = f ? "正在接入本工程…" : U === "orca-group" && N ? `导入「${N.name}」（${ge} 位成员）` : `接入已选 ${ge} 位 Bot`, xe = (h) => /* @__PURE__ */ e.jsxs(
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
                onClick: Me,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: mt,
                children: "清空"
              }
            ),
            it && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: ot,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            ge,
            " / ",
            Tt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: We.map((j) => {
          const O = re.has(j.botId), ye = O && j.botId === te, pt = j.hostLabel ?? (j.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${O ? "" : "ovs-bot-row-muted"}`,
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
                      checked: O,
                      onChange: () => Ve(j.botId)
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
                          children: pt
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
                    className: `ovs-crown-btn ${ye ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${j.botId}`,
                    "aria-pressed": ye,
                    onClick: () => Re(j.botId),
                    children: ye ? "★ 默认负责人" : "☆ 设为默认"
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
              onClick: () => X("import-group"),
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
              onClick: () => X("create-template"),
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
                          className: `ovs-import-mode-btn ${U === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": U === "orca-group",
                          onClick: () => ie("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${U === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": U === "custom-bots",
                          onClick: () => ie("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  U === "orca-group" && Ke.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    de && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: S,
                        onChange: (h) => Se(h.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": de,
                        onClick: () => fe((h) => !h),
                        children: de ? "收起其他项目群组" : `展开其他项目群组 (${Ke.length})`
                      }
                    )
                  ] }),
                  U === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${Q === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": Q === "local",
                            onClick: () => q("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${Q === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": Q === "all",
                            onClick: () => q("all"),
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
                        onClick: () => X("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : U === "orca-group" ? ce.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => ie("custom-bots"),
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
                    children: ce.map((h) => {
                      const j = N?.groupId === h.groupId, O = h.hostLabel ?? (h.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${j ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${h.groupId}`,
                          "aria-pressed": j,
                          onClick: () => oe(h),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: h.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${h.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${h.groupId}`,
                                    children: O
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  h.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.members.map((ye) => ye.displayName).join(" · ") })
                          ]
                        },
                        h.groupId
                      );
                    })
                  }
                ),
                N && xe(`成员勾选：${N.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || !N || ge === 0,
                    onClick: tt,
                    children: ee
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                xe("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || ge === 0,
                    onClick: tt,
                    children: ee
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
                  children: ba.map((h) => {
                    const j = h.templateId === pe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${j ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${h.templateId}`,
                        "aria-pressed": j,
                        onClick: () => ut(h.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: h.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              h.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: h.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: h.members.map((O) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: O.isDefaultLead ? `★ ${O.defaultName}` : O.defaultName }, O.roleKey)) })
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
                  onClick: () => Ie((h) => !h),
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
                            onChange: (h) => at(h.target.value),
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
                            value: Je,
                            onChange: (h) => ke(h.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: pe.members.map((h) => {
                      const j = Ue.includes(h.roleKey), O = h.roleKey === ue;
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
                                onChange: () => rt(h.roleKey)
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
                                    value: De[h.roleKey] ?? h.defaultName,
                                    onChange: (ye) => Z((pt) => ({
                                      ...pt,
                                      [h.roleKey]: ye.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !j,
                                    className: `ovs-crown-btn ${O ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${h.roleKey}`,
                                    onClick: () => Ce(h.roleKey),
                                    children: O ? "★ 默认" : "☆"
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
                    onClick: Xe,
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
                    onClick: lt,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              dt.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Ae,
                            " / ",
                            v
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: dt.map((h) => {
                      const j = Ts[h.state] ?? Ts.awaiting_bot_chat_handoff;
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
              gt && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": He,
                    onClick: () => ze((h) => !h),
                    children: He ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                He && /* @__PURE__ */ e.jsxs(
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
                          className: Qe === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": Qe,
                          onClick: () => {
                            Ye();
                          },
                          children: Qe === "copied" ? "已重新复制 ✓" : Qe === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function ro(t) {
  return Jt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Ro({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: i,
  conflictSessions: o,
  autoApprovePolicy: u,
  conflictAuditLog: f,
  rolledBackAuditIds: y,
  activeComparePatchId: p,
  activeCompareCandidateId: d,
  onClose: x,
  onAcceptPatch: b,
  onRejectPatch: g,
  onToggleComparePatch: w,
  onSelectNeedsMeOption: _,
  onFreeformNeedsMeReply: B,
  onToggleSplitCompareCandidate: z,
  onToggleAutoApprovePolicy: K,
  onRollbackConflictAudit: D
}) {
  if (!t) return null;
  const P = new Set(y), T = [...f].reverse().find((R) => !P.has(R.auditId));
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
              const A = R.conflictId ? o.find((X) => X.conflictId === R.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                qs,
                {
                  locale: a,
                  card: R,
                  activePlan: i,
                  conflictSession: A,
                  autoApprovePolicy: u,
                  conflictAuditLog: f,
                  rolledBackAuditIds: y,
                  activeCompareCandidateId: d,
                  onSelectOption: _,
                  onFreeformReply: B,
                  onToggleSplitComparePatch: z,
                  onToggleAutoApprovePolicy: K,
                  onRollbackConflictAudit: D
                },
                R.decisionId
              );
            })
          }
        ),
        T && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                T.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => D(T.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((R) => {
          const A = ro(R.authorBotId), X = p === R.patchId;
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
                      className: `btn btn-secondary btn-compact ${X ? "aio-btn-active" : ""}`,
                      onClick: () => w(R.patchId),
                      children: X ? "退出对比" : "分屏对比"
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
const lo = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Ao({ project: t, clip: a, queueAvailable: s, ready: n, quote: i, run: o, adopt: u, audition: f, openSettings: y, focusPrompt: p }) {
  const [d, x] = r.useState(!1), [b, g] = r.useState([]), [w, _] = r.useState(""), B = r.useRef(null);
  r.useEffect(() => {
    p && B.current?.focus();
  }, [p]);
  const [z, K] = r.useState(5), [D, P] = r.useState("480p"), [T, R] = r.useState("16:9"), [A, X] = r.useState(!1), [U, E] = r.useState({}), [C, G] = r.useState(), [Q, q] = r.useState(!1), [W, H] = r.useState(), V = t.modelPoolConfig ?? As, Y = r.useMemo(() => Rs(V.customFalEndpoints).filter((M) => M.modality === "video" && V.enabledModelIds.includes(M.modelId)), [V]), te = a?.id ?? "new-shot", J = r.useMemo(() => {
    const M = b.filter((pe) => Y.some((Pe) => Pe.modelId === pe)), je = (pe) => U[pe]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: te,
      prompt: w.trim(),
      endpointIds: (M.length ? M : Y.slice(0, 1).map((pe) => pe.modelId)).slice(0, d ? 3 : 1),
      dispatchMode: d ? "multi_model" : "single",
      durationSec: z,
      resolution: D,
      aspectRatio: T,
      audio: A,
      startImageUrl: U.startImageUrl?.trim() || void 0,
      endImageUrl: U.endImageUrl?.trim() || void 0,
      videoUrl: U.videoUrl?.trim() || void 0,
      referenceImageUrls: je("referenceImageUrls"),
      referenceVideoUrls: je("referenceVideoUrls"),
      referenceAudioUrls: je("referenceAudioUrls")
    };
  }, [w, Y, b, d, te, t.id, z, D, T, A, U]);
  r.useEffect(() => {
    if (!s || !n || !i || !J.prompt || !J.endpointIds.length || !J.durationSec || J.durationSec < 2 || J.durationSec > 45) return;
    let M = !0;
    const je = setTimeout(() => {
      i(J).then((pe) => {
        M && G({ request: J, quote: pe });
      }).catch(() => {
        M && G({ request: J, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      M = !1, clearTimeout(je);
    };
  }, [s, n, i, J, t.costLedger, t.budgetGuard]);
  const de = C?.request === J ? C.quote : void 0, fe = de?.ok ? de.reservedCostUsd : de?.estimatedCostUsd, S = t.tracks.filter((M) => M.kind === "take-candidates").flatMap((M) => M.clips.flatMap((je) => je.takes.filter((pe) => pe.mediaRef.metadata?.gatewayProviderId === "fal").map((pe) => ({ carrier: je, take: pe })))), Se = async () => {
    if (!(Q || !de?.ok)) {
      q(!0), H(void 0);
      try {
        H(await o({ ...J, confirmedMaxCostUsd: de.reservedCostUsd }));
      } catch {
        H({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        q(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: B, value: w, maxLength: 4e3, disabled: Q, onChange: (M) => _(M.target.value) })
    ] }),
    s ? n ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: Q, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: d, onChange: (M) => x(M.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: d,
            value: d ? [...J.endpointIds] : J.endpointIds[0] ?? "",
            onChange: (M) => g(Array.from(M.target.selectedOptions, (je) => je.value).slice(0, 3)),
            children: [
              !Y.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              Y.map((M) => /* @__PURE__ */ e.jsx("option", { value: M.modelId, children: M.displayName }, M.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: y, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: z, onChange: (M) => K(Number(M.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: D, onChange: (M) => P(is.parse(M.target.value)), children: is.options.map((M) => /* @__PURE__ */ e.jsx("option", { children: M }, M)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: T, onChange: (M) => R(os.parse(M.target.value)), children: os.options.map((M) => /* @__PURE__ */ e.jsx("option", { children: M }, M)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: A, onChange: (M) => X(M.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        lo.map(([M, je]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          je,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: U[M] ?? "",
              placeholder: M.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (pe) => E({ ...U, [M]: pe.target.value })
            }
          )
        ] }, M))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        fe !== void 0 && `预占 $${fe.toFixed(2)} · `,
        de?.ok ? "预算充足" : de?.messageZh ?? "填写生成参数后显示预算与费用。",
        de?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Se(), disabled: !de?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: y, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (Q || W) && /* @__PURE__ */ e.jsx("p", { role: "status", children: Q ? "正在生成并下载候选镜头…" : W?.messageZh }),
    W?.lanes?.filter((M) => !M.ok).map((M) => /* @__PURE__ */ e.jsxs("small", { children: [
      M.endpointId,
      "：",
      M.errorMessage ?? "生成失败"
    ] }, M.endpointId)),
    S.map(({ carrier: M, take: je }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: je.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => f(M.id, je.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => u(je.id), children: "采用到主轨 V1" })
    ] }, je.id))
  ] });
}
export {
  jo as A,
  Zn as B,
  vo as D,
  Eo as E,
  Ao as F,
  _o as G,
  xo as I,
  ko as M,
  Mo as O,
  Ro as P,
  To as S,
  Do as T,
  hs as W,
  bo as a,
  ga as b,
  ms as c,
  Yn as d,
  fo as e,
  ho as f,
  da as g,
  wo as h,
  Gs as i,
  yo as j,
  So as k,
  Io as l,
  Co as m,
  $o as n,
  Fo as o,
  po as p,
  Gi as q,
  us as r,
  go as s,
  Bi as t,
  No as u,
  Is as v
};
