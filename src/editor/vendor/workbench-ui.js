/* Bundled offline from IcestoneTech/video-studio-core@af9a1674c984e3dd8b6fb84794d6d5798359f022 (@ovs/workbench-ui) */
import { r as S, j as e, c as lt, R as Ie } from "./react-vendor.js";
import { $ as he, B as ie, I as dt, a0 as se, k as Q, E as ct, i as ne, D as ut, M as xe, J as Pe, a1 as pt, a2 as mt, a3 as ht, a4 as gt, y as bt, v as Me, q as xt, t as ft, a5 as qe, a6 as Ke, a7 as vt, a8 as kt, a9 as de, O as yt } from "./zod-schema.js";
import { c as St, e as Ct, N as jt, g as Nt, r as Rt, p as Tt, W as It, D as Pt, a as Mt, b as wt, v as _t, d as Et, f as At, s as Bt, C as $t, h as Lt, A as Dt, B as Ft, i as Ot, j as Vt, k as Ut, l as Xe, m as Ht, n as we, o as _e, q as Gt, t as ce, u as Ee, w as Ae, x as Be, y as $e, z as zt, E as Wt, F as qt, G as Kt, H as Xt, I as Jt, J as Qt, T as Yt, K as ge, L as Zt, M as ea, O as ta, P as aa, Q as sa, R as ia, S as na, U as ra } from "./ovs-engines.js";
const Je = {
  supported: !1,
  backend: "uninitialized",
  adapterLabel: "Probing WebGPU Hardware…",
  notice: "Initializing OVS-5 WebGPU compositor — falls back automatically to Canvas2D if WebGPU is unavailable."
}, ue = St();
function Se(i) {
  const t = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...i, ...ue])
    t.has(s.id) || (t.add(s.id), a.push(s));
  return a;
}
function oa(i, t) {
  return {
    ...i,
    nodes: i.nodes.map((a) => {
      const s = t.enabledByNodeId?.[a.id] ?? a.enabled;
      if (a.kind === "color_grade") {
        const n = t.colorGradeByNodeId?.[a.id] ?? a.params;
        return { ...a, enabled: s, params: n };
      }
      if (a.kind === "lut_3d") {
        const n = t.lutParamsByNodeId?.[a.id] ?? a.params;
        return { ...a, enabled: s, params: n };
      }
      return { ...a, enabled: s };
    })
  };
}
function la(i) {
  if (!i) return null;
  try {
    return { ok: !0, plan: Ct(i) };
  } catch (t) {
    return t instanceof jt ? {
      ok: !1,
      errorCode: t.code,
      errorMessage: t.message,
      nodeIds: t.nodeIds
    } : {
      ok: !1,
      errorCode: "UNKNOWN_ERROR",
      errorMessage: t instanceof Error ? t.message : String(t),
      nodeIds: []
    };
  }
}
function da(i, t) {
  return {
    ...i,
    ...t,
    lift: t.lift ? [...t.lift] : [...i.lift],
    gamma: t.gamma ? [...t.gamma] : [...i.gamma],
    gain: t.gain ? [...t.gain] : [...i.gain]
  };
}
function ca() {
  return new It();
}
function ua(i) {
  return Tt(i);
}
function Qe(i) {
  const t = i.width ?? 320, a = i.height ?? 180, s = Nt(t, a, {
    frameIndex: i.playhead.value,
    clipSeed: i.activeClip?.id ?? "empty_viewport"
  }), n = Se(i.luts);
  return i.renderer ? i.renderer.renderFrame({
    graph: i.graph,
    sourceFrame: s,
    luts: n
  }) : Rt(
    {
      graph: i.graph,
      sourceFrame: s,
      luts: n
    },
    i.capability
  );
}
function pa(i) {
  return i.backend === "webgpu" && i.supported ? "WebGPU Active" : i.backend === "canvas2d-fallback" ? "Canvas2D Fallback" : "Probing WebGPU…";
}
const Ye = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Ze = null;
function et(i, t = {}) {
  const a = t.videoCodec ?? "h264_videotoolbox", s = t.container ?? (a === "prores_ks" ? "mov" : "mp4");
  return {
    container: s,
    videoCodec: a,
    audioCodec: t.audioCodec ?? (a === "prores_ks" ? "pcm_s16le" : "aac"),
    width: t.width ?? i.settings.width,
    height: t.height ?? i.settings.height,
    fps: t.fps ?? i.settings.fps,
    bitrateKbps: t.bitrateKbps ?? 18e3,
    pixelFormat: t.pixelFormat ?? (a === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: t.outputFileName ?? `${i.id}-rev${i.revision}.${s}`
  };
}
function ma(i, t, a) {
  const s = `${i.id}-rev${i.revision}`, n = i.tracks.filter(
    (u) => u.kind !== "take-candidates"
  ), r = i.tracks.length - n.length, o = n.reduce(
    (u, b) => u + b.clips.length,
    0
  ), l = i.tracks.reduce((u, b) => u + b.clips.length, 0);
  if (t === "otio") {
    const u = fe(i, "otio", a);
    return {
      format: t,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${s}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: u,
          summary: {
            projectId: i.id,
            revision: i.revision,
            tracks: i.tracks.length,
            clips: l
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
        { label: "Tracks", value: String(i.tracks.length) },
        { label: "Clips", value: String(l) },
        { label: "Schema", value: `OTIO ${u.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (t === "fcpxml") {
    const u = fe(i, "fcpxml", a);
    return {
      format: t,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${s}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: u,
          nonLeakagePolicy: {
            committedTracks: n.length,
            committedClips: o,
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
        { label: "Committed Tracks", value: String(n.length) },
        { label: "Committed Clips", value: String(o) },
        {
          label: "Excluded Take Tracks",
          value: String(r)
        }
      ]
    };
  }
  const d = et(i, a.localRender), c = a.alphaMode ?? "none", g = a.outputDir ?? ".work/renders";
  return {
    format: t,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: d.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: g,
        alphaMode: c,
        localRender: d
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
      { label: "Codec", value: d.videoCodec },
      { label: "Container", value: d.container },
      { label: "Alpha", value: c }
    ]
  };
}
function pe(i, t, a = {}) {
  const s = a.provider !== void 0 ? a.provider : Ze;
  if (!s)
    return ma(i, t, a);
  const n = `${i.id}-rev${i.revision}`;
  if (t === "otio") {
    const d = s.serializeProjectToOtio(i, {
      schemaVersion: a.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
      includeMarkers: a.otio?.includeMarkers ?? !0,
      prettyPrint: a.otio?.prettyPrint ?? !0
    }), c = s.validateOtioDocument(d.json);
    return {
      format: t,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${n}.otio`,
      mimeType: "application/json",
      content: d.json,
      validationValid: c.valid,
      validationIssues: c.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: d.warnings,
      metrics: [
        { label: "Tracks", value: String(c.summary.trackCount) },
        { label: "Clips", value: String(c.summary.clipCount) },
        { label: "Gaps", value: String(c.summary.gapCount) },
        { label: "Markers", value: String(c.summary.markerCount) }
      ]
    };
  }
  if (t === "fcpxml") {
    const d = s.exportProjectToFcpxml(i, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), c = s.validateFcpxmlDocument(
      d.xml,
      i
    );
    return {
      format: t,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${n}.fcpxml`,
      mimeType: "application/xml",
      content: d.xml,
      validationValid: c.valid,
      validationIssues: c.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: d.warnings,
      metrics: [
        { label: "Resources", value: String(d.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            d.summary.committedVideoClips + d.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(d.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(d.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const r = s.createDefaultLocalRenderSpec(
    i,
    a.localRender
  ), o = s.planFfmpegRender(i, r, {
    outputDir: a.outputDir ?? ".work/renders",
    alphaMode: a.alphaMode
  }), l = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${o.outputPath}`,
    `# Codec: ${o.videoCodec} (${o.pixelFormat}, alpha=${o.alphaMode}) + ${o.audioCodec}`,
    `# Duration: ${o.durationSeconds.toFixed(2)}s @ ${o.fps} fps (${o.width}x${o.height})`,
    "",
    o.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(o.args, null, 2)
  ];
  return {
    format: t,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: r.outputFileName,
    mimeType: "text/plain",
    content: l.join(`
`),
    validationValid: o.args.length > 0 && o.executable === "ffmpeg",
    validationIssues: [],
    warnings: o.warnings,
    metrics: [
      { label: "Codec", value: o.videoCodec },
      { label: "Pixel Format", value: o.pixelFormat },
      { label: "Alpha", value: o.alphaMode },
      { label: "argv Tokens", value: String(o.args.length) }
    ]
  };
}
function fe(i, t, a = {}) {
  const s = a.id ?? `exp_${t}_${i.exportManifests.length + 1}`, n = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (t === "otio")
    return he.parse({
      id: s,
      projectId: i.id,
      projectRevision: i.revision,
      format: "otio",
      otio: {
        schemaVersion: a.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
        includeMarkers: a.otio?.includeMarkers ?? !0,
        prettyPrint: a.otio?.prettyPrint ?? !0
      },
      createdAt: n
    });
  if (t === "fcpxml")
    return he.parse({
      id: s,
      projectId: i.id,
      projectRevision: i.revision,
      format: "fcpxml",
      fcpxml: {
        version: a.fcpxml?.version ?? "1.10",
        targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: n
    });
  const r = a.provider !== void 0 ? a.provider : Ze, o = r ? r.createDefaultLocalRenderSpec(i, a.localRender) : et(i, a.localRender);
  return he.parse({
    id: s,
    projectId: i.id,
    projectRevision: i.revision,
    format: "local-render",
    localRender: o,
    createdAt: n
  });
}
const Le = "ovs.webgpu-compositor", De = "ovs.export-interop", Fe = Pt.id, Ce = {
  serializeProjectToOtio: Bt,
  validateOtioDocument: At,
  exportProjectToFcpxml: Et,
  validateFcpxmlDocument: _t,
  createDefaultLocalRenderSpec: wt,
  planFfmpegRender: Mt
}, ha = [
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock",
  "audio:tts",
  "audio:auto-ducking",
  "audio:loudness-norm",
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
];
function Oe(i) {
  const t = i.list(), a = t.filter(
    (c) => c.kind === "mcp-external" || c.tier === "external_enhanced"
  ), s = t.filter(
    (c) => c.tier === "builtin_baseline" && !c.isMock
  ), n = ha.filter(
    (c) => t.some(
      (g) => !g.isMock && g.capabilities.includes(c)
    )
  ), r = a.length, o = r > 0 ? "external_enhanced" : "builtin_ready", l = r > 0 ? `Engine: External Enhanced (${r} MCP${r === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", d = r > 0 ? `${r} headless external MCP enhancement${r === 1 ? "" : "s"} connected with built-in fallback active.` : Ut;
  return {
    mode: o,
    externalMcpCount: r,
    builtinPhase2Count: s.length,
    badgeLabel: l,
    notice: d,
    coveredCapabilities: n
  };
}
function ga() {
  return {
    manifest: {
      id: Le,
      version: "0.1.0",
      displayName: "OVS WebGPU Compositor",
      description: "Phase 1 WGSL color grading & 3D LUT compositor with truthful Canvas2D fallback.",
      kind: "webgpu-effect",
      capabilities: ["gpu:wgsl-shader", "gpu:color-grade", "gpu:lut-3d"],
      sandbox: {
        networkHosts: [],
        filesystemRoots: [],
        requiresHostBinary: !1,
        secretEnvVars: []
      },
      fallbackStrategy: "native_webgpu",
      isMock: !1
    },
    async healthCheck() {
      const i = Date.now(), t = await ua(), a = Math.max(0, Date.now() - i);
      return {
        connectorId: Le,
        status: t.supported && t.backend === "webgpu" ? "ready" : "degraded",
        latencyMs: a,
        checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
        diagnostics: {
          backend: t.backend,
          supported: t.supported,
          adapterLabel: t.adapterLabel
        },
        remediationHints: t.supported && t.backend === "webgpu" ? [] : [
          "Hardware WebGPU adapter unavailable in current runtime; Canvas2D fallback is active."
        ]
      };
    },
    async invoke(i) {
      return Qe(i);
    }
  };
}
function ba(i = Ce) {
  return {
    manifest: {
      id: De,
      version: "0.1.0",
      displayName: "OVS Export & Conform Interop",
      description: "Phase 1 OTIO 0.16 JSON, DaVinci Resolve FCPXML v1.10, and FFmpeg VideoToolbox argv[] planner.",
      kind: "exporter",
      capabilities: [
        "export:otio",
        "export:fcpxml",
        "export:ffmpeg-render",
        "export:videotoolbox"
      ],
      sandbox: {
        networkHosts: [],
        filesystemRoots: [],
        requiresHostBinary: !1,
        secretEnvVars: []
      },
      fallbackStrategy: "none",
      isMock: !1
    },
    async healthCheck() {
      return {
        connectorId: De,
        status: "ready",
        latencyMs: 0,
        checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
        diagnostics: {
          formats: "otio,fcpxml,local-render",
          otioSchemaVersion: "0.16",
          fcpxmlVersion: "1.10"
        },
        remediationHints: []
      };
    },
    async invoke(t) {
      return pe(t.project, t.format, {
        ...t.options,
        provider: i
      });
    }
  };
}
function xa(i = {}, t = {}) {
  const a = t.exportProvider ?? Ce, s = new $t(i);
  return s.register(ga()), s.register(ba(a)), Lt(s, t.aiProviders), s.register(new Dt(t.aeBridge)), s.register(new Ft()), s.register(new Ot()), s.register(Vt()), s;
}
function fa(i, t) {
  if (t.manifest.kind !== "ai-provider")
    throw new Xe(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${t.manifest.kind}")`,
      { connectorId: t.manifest.id, retryable: !1 }
    );
  return i.register(t);
}
function va(i, t) {
  if (t.manifest.kind !== "dcc-bridge")
    throw new Xe(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${t.manifest.kind}")`,
      { connectorId: t.manifest.id, retryable: !1 }
    );
  return i.register(t);
}
const tt = 0.5, at = 4, be = [0.5, 0.75, 1, 1.5, 2, 3, 4], je = 4;
function ve(i, t) {
  const a = Pe(i), s = Pe(t);
  return a.num === s.num && a.den === s.den;
}
function re(i, t) {
  return ve(i.rate, t) ? { value: i.value, rate: t } : xe(i, t, "nearest");
}
function Ne(i) {
  if (!i.selectedClipId) return null;
  for (const t of i.tracks) {
    const a = t.clips.find((s) => s.id === i.selectedClipId);
    if (a) return a;
  }
  return null;
}
function ka(i, t) {
  if (!t) return null;
  for (const a of i)
    if (a.clips.some((s) => s.id === t))
      return a;
  return null;
}
function ke(i, t) {
  return re(i.sourceRange.duration, t).value;
}
function st(i, t = 15) {
  const a = i.settings.fps, s = Math.max(1, Math.round(a));
  let n = s * t;
  for (const r of i.tracks)
    for (const o of r.clips) {
      const l = o.timelineStart.value + ke(o, a);
      l > n && (n = l);
    }
  return Math.max(s, n);
}
function ya(i, t, a) {
  if (!i) return !1;
  const s = i.timelineStart, n = ct(
    ne(s, i.sourceRange.duration)
  );
  if (ie(t, s) <= 0 || ie(t, n) >= 0)
    return !1;
  const r = re(t, a);
  if (ie(r, s) <= 0 || ie(r, n) >= 0)
    return !1;
  const o = ut(r, s, a), l = i.sourceRange.startTime.rate, d = ve(o.rate, l) ? o.value : xe(o, l, "floor").value, c = ve(o.rate, l) ? o.value : xe(o, l, "ceil").value, g = i.sourceRange.duration.value - c;
  return d > 0 && g > 0;
}
function Sa(i, t) {
  if (t === "in")
    return be.find((s) => s > i + 1e-6) ?? at;
  for (let a = be.length - 1; a >= 0; a--) {
    const s = be[a];
    if (s < i - 1e-6)
      return s;
  }
  return tt;
}
function it(i) {
  const t = i.settings.fps, a = [];
  for (const s of i.tracks)
    if (s.kind === "audio") {
      for (const n of s.markers)
        if (n.kind === "beat" && n.beat) {
          const r = re(n.time, t);
          r.value >= 0 && a.push({
            id: n.beat.id,
            frame: r.value,
            time: r,
            isDownbeat: n.beat.isDownbeat,
            strength: n.beat.strength,
            barIndex: n.beat.barIndex,
            beatIndex: n.beat.beatIndex,
            trackId: s.id,
            clipId: null
          });
        }
      for (const n of s.clips) {
        if (!n.enabled) continue;
        const r = re(n.sourceRange.duration, t);
        for (const o of n.beatMarkers) {
          if (o.time.value < 0 || ie(o.time, r) > 0) continue;
          const l = dt(n.timelineStart, o.time, t);
          l.value >= 0 && a.push({
            id: o.id,
            frame: l.value,
            time: l,
            isDownbeat: o.isDownbeat,
            strength: o.strength,
            barIndex: o.barIndex,
            beatIndex: o.beatIndex,
            trackId: s.id,
            clipId: n.id
          });
        }
      }
    }
  return a.sort((s, n) => s.frame !== n.frame ? s.frame - n.frame : s.isDownbeat !== n.isDownbeat ? s.isDownbeat ? -1 : 1 : s.strength !== n.strength ? n.strength - s.strength : s.id.localeCompare(n.id)), a;
}
function nt(i, t, a = je) {
  const s = i.settings.fps, n = re(t, s), r = it(i);
  let o = null;
  for (const l of r) {
    const d = Math.abs(l.frame - n.value);
    d > a || (!o || d < o.dist || d === o.dist && (l.isDownbeat && !o.point.isDownbeat || l.isDownbeat === o.point.isDownbeat && l.strength > o.point.strength)) && (o = { point: l, dist: d });
  }
  return o ? { snapped: !0, time: o.point.time, beat: o.point } : { snapped: !1, time: n, beat: null };
}
function Ca(i, t, a, s, n = je) {
  const r = Math.min(1, Math.max(0, Number.isFinite(t) ? t : 0)), o = Math.round(r * a), l = Q(o, i.settings.fps);
  return s ? nt(i, l, n) : { snapped: !1, time: l, beat: null };
}
function ja(i, t, a) {
  const s = Math.max(1, Math.round(t)), n = a >= 2 ? 1 : a >= 1 ? 2 : 3, r = s * n, o = Math.max(1, Math.round(r / 4)), l = [];
  for (let d = 0; d <= i; d += o) {
    const c = d % r === 0;
    l.push({
      frame: d,
      pct: Math.min(100, d / Math.max(1, i) * 100),
      label: c ? se(Q(d, t)) : "",
      isMajor: c
    });
  }
  return l;
}
function Na(i, t = 48) {
  let a = 2166136261;
  for (let r = 0; r < i.length; r++)
    a ^= i.charCodeAt(r), a = Math.imul(a, 16777619);
  const s = [], n = Math.max(8, t);
  for (let r = 0; r < n; r++) {
    a = Math.imul(a ^ r + 1, 1664525) + 1013904223;
    const o = (a >>> 0) % 1e3 / 1e3, l = 0.5 + 0.5 * Math.sin(r / n * Math.PI * 6), d = 0.2 + (0.45 * o + 0.3 * l);
    s.push(Number(Math.min(0.95, Math.max(0.18, d)).toFixed(3)));
  }
  return s;
}
const Ra = [
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
], ye = {
  veo: "Veo",
  kling: "Kling",
  runway: "Runway",
  flux: "Flux",
  comfyui: "ComfyUI",
  mock: "Mock"
}, Ta = {
  veo: "veo-3-pro",
  kling: "kling-2.0-master",
  runway: "gen-4-turbo",
  flux: "flux-1.1-pro",
  comfyui: "comfyui-workflow-default",
  mock: "mock-sandbox-v1"
};
function Ia(i, t) {
  return i.includes(t) ? i.filter((a) => a !== t) : [...i, t];
}
function Pa(i, t = {}) {
  const a = i.trim();
  if (a.length === 0)
    return null;
  const s = t.durationSeconds ?? 6, n = t.fps ?? 24;
  return {
    prompt: a,
    aspectRatio: t.aspectRatio ?? "16:9",
    durationSeconds: s > 0 ? s : 6,
    fps: n > 0 ? n : 24,
    ...t.seed !== void 0 ? { seed: t.seed } : {}
  };
}
function Ma(i, t) {
  return t?.isMock !== void 0 ? t.isMock : i.providerId === "mock" ? !0 : i.modelName.toLowerCase().includes("mock");
}
function rt(i, t, a) {
  if (a?.resolution)
    return a.resolution;
  const s = t === "flux";
  switch (i) {
    case "9:16":
      return s ? "1024x1792" : "1080x1920";
    case "1:1":
      return s ? "1024x1024" : "1080x1080";
    case "4:5":
      return s ? "1024x1280" : "1080x1350";
    case "2.39:1":
      return s ? "1536x640" : "1920x804";
    case "16:9":
    default:
      return s ? "1792x1024" : "1920x1080";
  }
}
function wa(i, t) {
  const a = [];
  for (const s of i)
    for (const n of s.variants) {
      const r = t?.[n.id], o = Ma(n, r);
      a.push({
        takeId: r?.takeId ?? n.id,
        variantId: n.id,
        batchId: s.id,
        targetClipId: s.targetClipId ?? null,
        providerId: n.providerId,
        providerLabel: ye[n.providerId],
        modelName: n.modelName,
        status: n.status,
        prompt: s.prompt,
        seed: n.seed ?? null,
        latencyMs: n.latencyMs ?? null,
        costEstimateUsd: n.costEstimateUsd ?? null,
        resolution: rt(
          s.aspectRatio,
          n.providerId,
          r
        ),
        durationSeconds: r?.durationSeconds ?? s.durationSeconds,
        isMock: o,
        fallbackUsed: !!r?.fallbackUsed,
        ...r?.progress !== void 0 ? { progress: r.progress } : {},
        ...n.assetUri ? { assetUri: n.assetUri } : {},
        ...n.error ? { error: n.error } : {}
      });
    }
  return a;
}
function _a(i, t) {
  if (t) {
    const s = i.some((r) => r.variantId === t[0] || r.takeId === t[0]), n = i.some((r) => r.variantId === t[1] || r.takeId === t[1]);
    if (s && n && t[0] !== t[1])
      return t;
  }
  const a = i.filter((s) => s.status === "succeeded");
  return a.length >= 2 ? [a[0].variantId, a[1].variantId] : null;
}
function Ea(i, t) {
  const a = i.latencyMs !== null && t.latencyMs !== null ? Math.round((i.latencyMs - t.latencyMs) * 100) / 100 : null, s = a === null ? null : a < 0 ? "A" : a > 0 ? "B" : "tie", n = i.costEstimateUsd !== null && t.costEstimateUsd !== null ? Math.round((i.costEstimateUsd - t.costEstimateUsd) * 1e4) / 1e4 : null, r = n === null ? null : n < 0 ? "A" : n > 0 ? "B" : "tie", o = i.isMock || t.isMock, l = o ? "Mock sandbox take included (isMock=true) — not a live provider API render." : null;
  return {
    takeA: i,
    takeB: t,
    promptIdentical: i.prompt === t.prompt,
    seedIdentical: i.seed !== null && i.seed === t.seed,
    latencyDeltaMs: a,
    fasterSide: s,
    costDeltaUsd: n,
    cheaperSide: r,
    resolutionIdentical: i.resolution === t.resolution,
    durationDeltaSeconds: Math.round((i.durationSeconds - t.durationSeconds) * 1e3) / 1e3,
    anyMock: o,
    mockWarning: l
  };
}
function Aa(i) {
  let t = 2166136261;
  for (let a = 0; a < i.length; a += 1)
    t ^= i.charCodeAt(a), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Ba(i, t, a) {
  const s = a.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), n = `batch_mock_preview_${a.batchIndex}`, r = {}, o = t.map((d, c) => {
    const g = Aa(
      `${n}|${d}|${i.prompt}|${c}`
    ), u = i.seed ?? g % 9e5 + 1e5, b = `var_${n}_${d}`, R = g.toString(16).padStart(8, "0");
    return r[b] = {
      isMock: !0,
      takeId: `take_${b}`,
      resolution: rt(i.aspectRatio, d),
      durationSeconds: i.durationSeconds,
      progress: 1
    }, {
      id: b,
      batchId: n,
      providerId: d,
      modelName: `${Ta[d]}-mock`,
      status: "succeeded",
      seed: u,
      costEstimateUsd: 0,
      latencyMs: 240 + g % 620,
      assetUri: `ovs://mock/${d}/${R}.mp4`,
      createdAt: s,
      completedAt: s
    };
  });
  return { batch: {
    id: n,
    projectId: "local_workbench",
    ...a.activeClipId ? { targetClipId: a.activeClipId } : {},
    prompt: i.prompt,
    ...i.negativePrompt ? { negativePrompt: i.negativePrompt } : {},
    aspectRatio: i.aspectRatio,
    durationSeconds: i.durationSeconds,
    providers: [...t],
    variants: o,
    status: "completed",
    createdAt: s
  }, telemetry: r };
}
function $a(i) {
  return pt(i);
}
function La(i, t) {
  return mt(i, t);
}
const me = Object.freeze([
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
]), Da = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
});
function Fa(i) {
  switch (i.status) {
    case "ready":
      return `Ready · Adobe After Effects ${i.version ?? "Installed"} (Tier 1 Local aerender)`;
    case "not_installed":
      return "Not Installed -> Tier 2 Native Motion Active";
    case "binary_not_executable":
      return "Binary Not Executable -> Tier 2 Native Motion Active";
    case "unsupported_platform":
      return `Unsupported Platform (${i.platform}) -> Tier 2 Native Motion Active`;
  }
}
function Oa(i, t) {
  if (t)
    return "Rendering Motion Layer...";
  switch (i) {
    case "local_aerender":
      return "Send to After Effects (Tier 1)";
    case "native_motion_webgpu":
      return "Render Native Motion (Tier 2)";
    case "ai_vfx_and_ffmpeg":
      return "Generate AI VFX + FFmpeg (Tier 3)";
    case "remote_ae_node":
      return "Submit to Remote AE Node (Tier 4)";
  }
}
const Va = [
  "dcc:ae-bridge",
  "dcc:comp-roundtrip",
  "dcc:motion-graphics"
], Ua = Object.freeze([
  {
    id: "one_click",
    stepNumber: 1,
    label: "1. One-Click",
    subtitle: "Brief, Asset Pack, Voice & Look -> Generate Rough-Cut"
  },
  {
    id: "rough_cut",
    stepNumber: 2,
    label: "2. AI Rough-Cut",
    subtitle: "Storyboard, Locked Shot Regen, Beat-Snap & Proposals"
  },
  {
    id: "finishing",
    stepNumber: 3,
    label: "3. Pro Finishing",
    subtitle: "Multi-Track NLE, Color/LUT Sliders, Motion, QC & Export"
  }
]), ae = Object.freeze([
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
]), Ha = Object.freeze([
  {
    id: "preset_brand_commercial_15s",
    label: "15s Brand Commercial (120 BPM · -14 LUFS)",
    breakdown: {
      id: "ref_breakdown_brand_15s",
      sourceVideoUri: "ovs://reference/brand-commercial-15s.mp4",
      durationSec: 15,
      fps: 24,
      aspectRatio: "16:9",
      estimatedBpm: 120,
      dominantPaletteHex: ["#0C0E13", "#38BDF8", "#F8FAFC"],
      recommendedLutId: "lut_preset_teal_orange",
      shots: [
        {
          shotIndex: 0,
          startSec: 0,
          durationSec: 4,
          framing: "close_up",
          cameraMotion: "push_in",
          visualSummary: "Macro product reveal on dark obsidian pedestal",
          voiceoverLine: "Engineered for effortless visual consistency.",
          onScreenText: "BUILT FOR CONSISTENCY",
          cutOnBeat: !0
        },
        {
          shotIndex: 1,
          startSec: 4,
          durationSec: 6,
          framing: "product_hero",
          cameraMotion: "orbit",
          visualSummary: "180-degree hero product orbit with crisp specular rim light",
          voiceoverLine: "Every shot locked to your brand palette, voice, and beat.",
          onScreenText: "LOCKED TO YOUR BRAND",
          cutOnBeat: !0
        },
        {
          shotIndex: 2,
          startSec: 10,
          durationSec: 5,
          framing: "wide",
          cameraMotion: "static",
          visualSummary: "Minimalist endcard lockup with call-to-action",
          voiceoverLine: "Ship broadcast-ready video in minutes.",
          onScreenText: "START WITH ORCA",
          cutOnBeat: !0
        }
      ]
    },
    brief: {
      breakdownId: "ref_breakdown_brand_15s",
      targetBrandName: "Orca Studio",
      targetAssetIds: ["asset_orca_chassis_sku", "asset_orca_brand_palette"],
      targetVoiceProfileId: "voice_builtin_en_us",
      targetLufs: -14,
      executionMode: "auto_progressive"
    }
  }
]);
function Ve(i, t = 120, a = 48e3) {
  const s = Math.max(1, Math.min(30, i)), n = Math.max(60, Math.min(200, t)), r = Math.round(s * a), o = new Float32Array(r), l = Math.round(60 / n * a), d = Math.round(0.025 * a);
  for (let c = 0; c < r; c += l) {
    const g = Math.min(r, c + d);
    for (let u = c; u < g; u += 1) {
      const b = 1 - (u - c) / d, R = (u - c) / a;
      o[u] = 0.85 * b * Math.sin(2 * Math.PI * 120 * R);
    }
  }
  return o;
}
const Ga = "ovs.ae.v1";
function za(i) {
  return {
    status: i.status,
    platform: i.platform,
    aerenderPath: i.aerenderPath,
    version: i.version,
    installedPlugins: [...i.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function Wa(i, t) {
  const a = me.find(
    (s) => s.id === i
  );
  return a ? {
    id: a.id,
    name: a.name,
    format: a.format,
    requiredPlugins: [...a.requiredPlugins],
    params: a.params.map((s) => ({
      id: s.id,
      name: s.name,
      kind: s.kind,
      defaultValue: s.defaultValue,
      required: s.required ?? !1,
      ...s.min !== void 0 ? { min: s.min } : {},
      ...s.max !== void 0 ? { max: s.max } : {}
    })),
    width: t.settings.width,
    height: t.settings.height,
    fps: t.settings.fps,
    durationSec: 5
  } : null;
}
function qa(i, t) {
  const a = {};
  for (const s of i.connectors) {
    if (s.kind !== "ai-provider") continue;
    const r = t.get(s.id)?.manifest?.providerId;
    r && (a[r] = s.health ? s.health.status : "unchecked");
  }
  return a;
}
function Ka(i) {
  const t = i.audioMixSpec ?? ce(-14), a = i.voiceProfiles?.[0] ?? null;
  return {
    targetLufs: t.targetLufs <= -15 ? -16 : -14,
    truePeakLimitDbtp: t.truePeakDbtp,
    sampleRateHz: t.sampleRateHz,
    duckingEnabled: t.ducking.enabled,
    attenuationDb: t.ducking.attenuationDb,
    voiceLocked: a ? a.locked : !1,
    voiceProfileName: a ? a.displayName : "Built-in Narrator (Default)",
    status: t.truePeakDbtp <= -1 ? "ready" : "needs_config"
  };
}
function Xa(i) {
  const t = i.settings.fps, a = i.settings.sampleRate === 44100 ? 44100 : 48e3, s = Number((1e3 / t).toFixed(2)), n = i.avSyncAnchors ?? [], r = n.filter((d) => d.kind === "beat_cut"), o = i.tracks.filter((d) => d.kind === "subtitle").flatMap((d) => d.clips.flatMap((c) => c.subtitleCues)), l = n.reduce((d, c) => {
    const g = c.provenance?.measuredDriftMs ?? 0;
    return g > d ? g : d;
  }, 0);
  return {
    fps: t,
    sampleRateHz: a,
    maxAllowedDriftMs: s,
    measuredDriftMs: Number(l.toFixed(2)),
    withinOneFrame: l <= s,
    beatLockedCutCount: r.length,
    alignedCueCount: o.length
  };
}
function Ja(i) {
  const t = [];
  for (const a of i.tracks)
    if (a.kind === "video")
      for (const s of a.clips)
        for (const n of s.takes)
          n.status === "candidate" && t.push({
            id: `prop_${s.id}_${n.id}`,
            actor: "orca-plugin",
            clipId: s.id,
            takeId: n.id,
            label: n.label,
            summary: `Candidate take (${n.providerId}) ready for human promotion on ${s.name}`,
            status: "pending"
          });
  return t;
}
class Qa {
  history;
  /**
   * Monotonic published revision counter. Increments strictly (+1) on every
   * mutation, undo(), and redo() so optimistic concurrency tokens
   * (`expectedRevision` / `expectedProjectRevision`) can never collide after undo.
   */
  publishedRevision;
  activeStage;
  exportStatusMessage = null;
  lastExportPreview = null;
  lastTimelineError = null;
  aiVariantTelemetry = {};
  aeHostDiagnostics = Da;
  aeSelectedTemplateId = me[0]?.id ?? "ovs_tpl_kinetic_title";
  aeParamValues = {};
  aePluginGuard = null;
  aeLastProvenance = null;
  aeIsRendering = !1;
  aeRenderProgress = 0;
  lastCompiledReferencePack = null;
  lastBeatSnapReport = null;
  listeners = /* @__PURE__ */ new Set();
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(t = gt(), a = {}) {
    if (!Number.isSafeInteger(t.revision) || t.revision < 0 || t.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${t.revision}`
      );
    this.publishedRevision = t.revision, this.activeStage = a.initialStage ?? "one_click", this.history = new ht(t, {
      maxDepth: 100
    }), this.exportProvider = a.exportProvider ?? Ce, this.connectorRegistry = a.connectorRegistry ?? xa(a.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: a.aiProviders,
      aeBridge: a.aeBridge
    }), this.consistencyEngine = new Ht({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    });
  }
  allocateNextRevision() {
    if (!Number.isSafeInteger(this.publishedRevision) || this.publishedRevision >= Number.MAX_SAFE_INTEGER - 1)
      throw new RangeError(
        `WorkbenchStore revision overflow: cannot strictly advance beyond ${this.publishedRevision}`
      );
    const t = this.publishedRevision + 1;
    if (!Number.isSafeInteger(t) || t <= this.publishedRevision)
      throw new RangeError("WorkbenchStore revision failed to strictly increase");
    return t;
  }
  subscribe(t) {
    return this.listeners.add(t), () => {
      this.listeners.delete(t);
    };
  }
  emit() {
    for (const t of this.listeners)
      try {
        t();
      } catch (a) {
        console.error("[WorkbenchStore] listener error", a);
      }
  }
  getAuthoritativeProject() {
    return {
      ...this.history.current,
      revision: this.publishedRevision
    };
  }
  getProgressiveEngineStatus() {
    return Oe(this.connectorRegistry);
  }
  setStage(t) {
    this.activeStage !== t && (this.activeStage = t, this.emit());
  }
  applyExternalProjectDocument(t) {
    const a = bt.parse(t), s = a.revision > this.publishedRevision ? a.revision : this.allocateNextRevision(), n = {
      ...a,
      revision: s
    };
    this.history.execute({
      label: `Sync external project revision ${s}`,
      apply: () => n
    }), this.publishedRevision = s, this.lastTimelineError = null, this.emit();
  }
  getSnapshot() {
    const t = this.getAuthoritativeProject(), a = this.history.getUndoLabels(), s = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: t,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: a[a.length - 1] ?? null,
      invariants: Me(t),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: s,
      progressiveEngineStatus: Oe(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: qa(
        s,
        this.connectorRegistry
      ),
      aeHostDiagnostics: this.aeHostDiagnostics,
      aeSelectedTemplateId: this.aeSelectedTemplateId,
      aeParamValues: { ...this.aeParamValues },
      aePluginGuard: this.aePluginGuard,
      aeLastProvenance: this.aeLastProvenance,
      aeIsRendering: this.aeIsRendering,
      aeRenderProgress: this.aeRenderProgress,
      lastCompiledReferencePack: this.lastCompiledReferencePack,
      lastBeatSnapReport: this.lastBeatSnapReport,
      audioQc: Ka(t),
      syncQc: Xa(t),
      botProposals: Ja(t)
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Consistency, Audio, AV-Sync & Brand Replication (OVS-13/14/15/19)
  // ---------------------------------------------------------------------------
  upsertAssetReferenceAndLock(t, a) {
    const s = xt.parse(t), n = ft.parse(a), r = this.getAuthoritativeProject(), o = [
      ...(r.assetReferences ?? []).filter((u) => u.id !== s.id),
      s
    ], l = [
      ...(r.consistencyLocks ?? []).filter((u) => u.id !== n.id),
      n
    ], d = we(o, l, {
      clipId: r.selectedClipId ?? void 0
    }), c = d.valid ? _e(d, { tier: "builtin_baseline" }) : null, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${s.name} (${n.scope})`,
      apply: (u) => ({
        ...u,
        revision: g,
        assetReferences: o,
        consistencyLocks: l
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = c, this.lastTimelineError = null, this.emit(), { ok: d.valid, referencePack: c };
  }
  upsertVoiceProfile(t) {
    const a = Gt(t), n = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((o) => o.id !== a.id),
      a
    ], r = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${a.displayName}`,
      apply: (o) => ({
        ...o,
        revision: r,
        voiceProfiles: n
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), a;
  }
  updateAudioMixSpec(t = -14, a = {}) {
    const s = ce(t, a), n = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${s.targetLufs} LUFS`,
      apply: (r) => ({
        ...r,
        revision: n,
        audioMixSpec: {
          ...s,
          ducking: {
            ...s.ducking,
            dialogueTrackIds: [...s.ducking.dialogueTrackIds],
            bgmTrackIds: [...s.ducking.bgmTrackIds]
          }
        }
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit();
  }
  /**
   * Loads a validated `ReferenceVideoBreakdown` + `BrandReplicationBrief`
   * (`PRD-OVS-12 v1.3.1` §4.8.2) onto the project in a single atomic Undo/Redo
   * step: populates locked V1 shots, BPM beat markers, aligned captions,
   * brand asset locks, voice profile, recommended LUT, and `-14/-16 LUFS` mix spec.
   */
  loadReferenceVideoBreakdown(t, a) {
    const s = qe.parse(t), n = Ke.parse(a), r = this.getAuthoritativeProject(), o = s.fps, l = Math.max(1, Math.round(o)), d = r.nodeGraphs[0]?.id ?? null, c = ue.find(
      (p) => p.id === s.recommendedLutId
    ), g = c && !r.luts.some((p) => p.id === c.id) ? [...r.luts, c] : [...r.luts], u = g.some(
      (p) => p.id === s.recommendedLutId
    ) ? s.recommendedLutId : g[0]?.id ?? null, b = r.nodeGraphs.map((p) => ({
      ...p,
      nodes: p.nodes.map(
        (P) => P.kind === "lut_3d" ? { ...P, params: { ...P.params, lutId: u } } : P
      )
    })), R = ae[0], C = /* @__PURE__ */ new Map();
    for (const p of [...R.assets, ...r.assetReferences ?? []])
      C.set(p.id, p);
    const N = `asset_${s.id}_palette`;
    s.dominantPaletteHex.length > 0 && C.set(N, {
      id: N,
      kind: "brand_palette",
      name: `${n.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${s.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${n.targetBrandName} brand look`,
        `${s.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...s.dominantPaletteHex]
    });
    for (const p of n.targetAssetIds)
      C.has(p) || C.set(p, {
        id: p,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${p})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${p}.png`],
        framingAnchor: "product_hero"
      });
    const T = [...C.values()], M = /* @__PURE__ */ new Map();
    for (const p of r.consistencyLocks ?? [])
      M.set(p.id, p);
    for (const p of n.targetAssetIds) {
      const P = `lock_brand_${p}`;
      M.set(P, {
        id: P,
        assetId: p,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    s.dominantPaletteHex.length > 0 && M.set(`lock_${N}`, {
      id: `lock_${N}`,
      assetId: N,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const F = [...M.values()], E = Ee({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), z = [
      ...(r.voiceProfiles ?? []).filter((p) => p.id !== E.id),
      E
    ], D = ce(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let m = 0;
    const v = s.shots.map((p) => {
      const P = Math.max(1, Math.round(p.durationSec * l)), k = {
        id: `clip_rep_${p.shotIndex + 1}`,
        name: `${String(p.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${p.framing} (${p.cameraMotion})`,
        sourceRange: ne(
          Q(0, o),
          Q(P, o)
        ),
        timelineStart: Q(m, o),
        mediaRef: {
          uri: `ovs://replication/${s.id}/shot-${p.shotIndex + 1}.mov`,
          kind: "generated",
          mimeType: "video/quicktime"
        },
        activeTakeId: null,
        takes: [],
        nodeGraphId: d,
        markers: [],
        subtitleCues: [],
        beatMarkers: [],
        enabled: !0,
        metadata: {
          framing: p.framing,
          cameraMotion: p.cameraMotion,
          visualSummary: p.visualSummary,
          cutOnBeat: p.cutOnBeat,
          breakdownId: s.id
        }
      };
      return m += P, k;
    }), I = Math.max(
      l,
      m > 0 ? m : Math.round(s.durationSec * l)
    ), j = Math.max(
      1,
      Math.round(60 / s.estimatedBpm * l)
    ), _ = [];
    let O = 0;
    for (let p = 0; p < I; p += j)
      _.push({
        id: `beat_rep_${O + 1}`,
        time: Q(p, o),
        strength: O % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(O / 4),
        beatIndex: O % 4,
        isDownbeat: O % 4 === 0
      }), O += 1;
    let G = 0;
    const B = s.shots.map((p) => {
      const P = Math.max(1, Math.round(p.durationSec * l)), X = {
        id: `cue_rep_${p.shotIndex + 1}`,
        range: ne(
          Q(G, o),
          Q(P, o)
        ),
        text: p.onScreenText ?? p.voiceoverLine ?? p.visualSummary
      };
      return G += P, X;
    }), y = r.tracks.map((p) => {
      if (p.id === "trk_v1" && v.length > 0)
        return { ...p, clips: v };
      if (p.kind === "audio" && p.clips.length > 0) {
        const P = p.clips[0];
        return {
          ...p,
          name: `A1 Brand Bed (${Math.round(s.estimatedBpm)} BPM)`,
          clips: [
            {
              ...P,
              timelineStart: Q(0, o),
              sourceRange: ne(
                Q(0, o),
                Q(I, o)
              ),
              beatMarkers: _
            }
          ]
        };
      }
      if (p.kind === "subtitle" && p.clips.length > 0 && B.length > 0) {
        const P = p.clips[0];
        return {
          ...p,
          clips: [
            {
              ...P,
              timelineStart: Q(0, o),
              sourceRange: ne(
                Q(0, o),
                Q(I, o)
              ),
              subtitleCues: B
            }
          ]
        };
      }
      return p;
    }), x = we(T, F, {
      clipId: v[0]?.id
    }), w = x.valid ? _e(x, { tier: "builtin_baseline" }) : null, W = this.allocateNextRevision(), A = {
      ...r,
      name: `${n.targetBrandName} — Replication (${s.aspectRatio})`,
      revision: W,
      settings: {
        ...r.settings,
        fps: o
      },
      luts: g,
      nodeGraphs: b,
      tracks: y,
      selectedClipId: v[0]?.id ?? r.selectedClipId,
      playhead: Q(0, o),
      assetReferences: T,
      consistencyLocks: F,
      voiceProfiles: z,
      audioMixSpec: {
        ...D,
        ducking: {
          ...D.ducking,
          dialogueTrackIds: [...D.ducking.dialogueTrackIds],
          bgmTrackIds: [...D.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: s,
      brandReplicationBrief: n
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${n.targetBrandName})`,
      apply: () => A
    }), this.publishedRevision = W, this.lastCompiledReferencePack = w, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: w,
      shotCount: v.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(t) {
    const a = this.getAuthoritativeProject(), s = ae.find((A) => A.id === t.assetPackId) ?? ae[0], n = t.targetLufs ?? -14, r = t.voiceLanguage ?? "en-US", o = t.bpm ?? a.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const A of [...s.assets, ...a.assetReferences ?? []])
      l.set(A.id, A);
    const d = /* @__PURE__ */ new Map();
    for (const A of [...s.locks, ...a.consistencyLocks ?? []])
      d.set(A.id, A);
    const c = [...l.values()], g = [...d.values()], u = await this.consistencyEngine.compile({
      assets: c,
      locks: g,
      target: { clipId: a.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), b = Ee({
      id: `voice_builtin_${r.toLowerCase().replace("-", "_")}`,
      language: r,
      locked: !0
    }), R = [
      ...(a.voiceProfiles ?? []).filter((A) => A.id !== b.id),
      b
    ], C = ce(n, {
      sampleRateHz: 48e3
    }), N = t.lutId ?? a.luts[0]?.id ?? null, T = N !== null ? ue.find((A) => A.id === N) : void 0, M = T && !a.luts.some((A) => A.id === T.id) ? [...a.luts, T] : [...a.luts], F = N !== null && M.some((A) => A.id === N) ? a.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (p) => p.kind === "lut_3d" ? { ...p, params: { ...p.params, lutId: N } } : p
      )
    })) : a.nodeGraphs, E = a.settings.fps, z = Math.max(
      4,
      a.referenceBreakdown?.durationSec ?? 15
    ), D = Ve(z, o, 48e3), m = Ae({
      samples: D,
      sampleRateHz: 48e3,
      fps: E
    }), v = a.tracks.map((A) => {
      if (A.kind !== "audio" || A.clips.length === 0) return A;
      const p = A.clips[0];
      return {
        ...A,
        clips: [
          {
            ...p,
            beatMarkers: [...m.markers]
          },
          ...A.clips.slice(1)
        ]
      };
    }), I = t.creativeBrief.trim() || a.name;
    let j = {
      ...a,
      luts: M,
      nodeGraphs: F,
      tracks: v,
      assetReferences: c,
      consistencyLocks: g,
      voiceProfiles: R,
      audioMixSpec: {
        ...C,
        ducking: {
          ...C.ducking,
          dialogueTrackIds: [...C.ducking.dialogueTrackIds],
          bgmTrackIds: [...C.ducking.bgmTrackIds]
        }
      }
    };
    const _ = j.tracks.find((A) => A.kind === "video");
    let O = 0;
    _ && !_.locked && _.clips.length > 0 && (O = Be(j, {
      trackId: _.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(E))
    }).cuts.length, j = $e(j, {
      trackId: _.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(E)),
      tier: u.tier
    }));
    const G = j.tracks.find((A) => A.kind === "subtitle"), B = j.tracks.find((A) => A.kind === "audio");
    if (G && !G.locked && G.clips[0] && B?.clips[0]) {
      const A = I.split(/[.!?。\n]+/).map((P) => P.trim()).filter((P) => P.length > 0), p = zt({
        scriptLines: A.length > 0 ? A : [I],
        audioDurationSec: z,
        fps: E,
        videoTrackId: _?.id ?? "trk_v1",
        videoClipId: _?.clips[0]?.id ?? "clip_hook",
        audioTrackId: B.id,
        audioClipId: B.clips[0].id
      });
      p.ok && (j = Wt(j, {
        trackId: G.id,
        clipId: G.clips[0].id,
        alignment: p
      }));
    }
    const y = this.allocateNextRevision(), x = {
      ...j,
      revision: y
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${n} LUFS)`,
      apply: () => x
    }), this.publishedRevision = y, this.lastCompiledReferencePack = u.pack;
    const w = {
      detectedBeats: m.markers.length,
      estimatedBpm: Math.round(m.estimatedBpm || o),
      snappedCuts: O,
      elapsedMs: Number(m.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = w, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const W = Me(x);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: w,
      targetLufs: n,
      voiceProfileId: b.id,
      invariantsValid: W.valid,
      message: `Rough-cut ready via ${u.tier} (${m.markers.length} beats, ${O} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(t = {}) {
    const a = this.getAuthoritativeProject(), s = a.settings.fps, n = t.bpm ?? a.referenceBreakdown?.estimatedBpm ?? 120, r = a.tracks.find((T) => T.kind === "audio"), o = !!r?.clips.some((T) => T.beatMarkers.length > 0);
    let l = a, d = r?.clips.reduce((T, M) => T + M.beatMarkers.length, 0) ?? 0, c = n, g = 0;
    if (!o || t.redetect) {
      const T = Math.max(4, a.referenceBreakdown?.durationSec ?? 15), M = Ve(T, n, 48e3), F = Ae({
        samples: M,
        sampleRateHz: 48e3,
        fps: s
      });
      d = F.markers.length, c = Math.round(F.estimatedBpm || n), g = Number(F.elapsedMs.toFixed(2)), l = {
        ...l,
        tracks: l.tracks.map((E) => {
          if (E.kind !== "audio" || E.clips.length === 0) return E;
          const z = E.clips[0];
          return {
            ...E,
            clips: [
              { ...z, beatMarkers: [...F.markers] },
              ...E.clips.slice(1)
            ]
          };
        })
      };
    }
    const u = l.tracks.find((T) => T.kind === "video");
    let b = 0;
    u && !u.locked && u.clips.length > 0 && (b = Be(l, {
      trackId: u.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(s))
    }).cuts.length, l = $e(l, {
      trackId: u.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(s)),
      tier: "builtin_baseline"
    }));
    const R = this.allocateNextRevision(), C = {
      ...l,
      revision: R
    };
    this.history.execute({
      label: `Snap ${b} cuts to ${c} BPM beats`,
      apply: () => C
    }), this.publishedRevision = R;
    const N = {
      detectedBeats: d,
      estimatedBpm: c,
      snappedCuts: b,
      elapsedMs: g,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = N, this.lastTimelineError = null, this.emit(), N;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(t) {
    const a = this.getAuthoritativeProject(), s = Ne(a);
    if (!s)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = ae[0], r = a.assetReferences && a.assetReferences.length > 0 ? a.assetReferences : [...n.assets], o = a.consistencyLocks && a.consistencyLocks.length > 0 ? a.consistencyLocks : [...n.locks], l = await this.consistencyEngine.compile({
      assets: r,
      locks: o,
      target: { clipId: s.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), d = t?.trim() || (typeof s.metadata?.visualSummary == "string" ? s.metadata.visualSummary : s.name), c = l.pack.promptConstraintBlock ? `${d}
${l.pack.promptConstraintBlock}` : d, g = `take_locked_${s.id}_${this.publishedRevision + 1}`, u = {
      id: g,
      clipId: s.id,
      batchId: a.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${l.tier}) — ${s.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${g}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: c,
      seed: l.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, b = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${s.id}`,
      apply: (R) => ({
        ...R,
        revision: b,
        assetReferences: r,
        consistencyLocks: o,
        tracks: R.tracks.map((C) => ({
          ...C,
          clips: C.clips.map(
            (N) => N.id !== s.id ? N : {
              ...N,
              takes: [...N.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = b, this.lastCompiledReferencePack = l.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: s.id,
      takeId: g,
      tier: l.tier,
      referencePack: l.pack,
      promptInjected: c
    };
  }
  // ---------------------------------------------------------------------------
  // Connector Registry & Extension Hooks (OVS-11, OVS-4, OVS-10)
  // ---------------------------------------------------------------------------
  registerConnector(t) {
    const a = this.connectorRegistry.register(t);
    return this.emit(), a;
  }
  registerAiProviderConnector(t) {
    const a = fa(
      this.connectorRegistry,
      t
    );
    return this.emit(), a;
  }
  registerDccBridgeConnector(t) {
    const a = va(
      this.connectorRegistry,
      t
    );
    return this.emit(), a;
  }
  async checkConnectorHealth(t) {
    const a = await this.connectorRegistry.healthCheckAll(t), s = a.reports[Fe];
    if (s) {
      const n = s.diagnostics.hostStatus, r = s.diagnostics.platform, o = s.diagnostics.version, l = s.diagnostics.aerenderPath, d = s.diagnostics.remoteNodeHealthy, c = n === "ready" || n === "not_installed" || n === "binary_not_executable" || n === "unsupported_platform" ? n : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: c,
        platform: typeof r == "string" ? r : this.aeHostDiagnostics.platform,
        version: typeof o == "string" ? o : null,
        aerenderPath: typeof l == "string" ? l : null,
        remoteNodeHealthy: !!d,
        activeTier: c === "ready" ? "local_aerender" : "native_motion_webgpu"
      };
    }
    return this.emit(), a;
  }
  getConnectorDiagnostics() {
    return this.connectorRegistry.getDiagnosticsSnapshot();
  }
  // ---------------------------------------------------------------------------
  // AI Multi-Model Generation (OVS-4)
  // ---------------------------------------------------------------------------
  async submitAiGenerationBatch(t, a, s = {}) {
    const n = this.getAuthoritativeProject(), r = s.targetClipId !== void 0 ? s.targetClipId : n.selectedClipId ?? null, o = s.targetTrackId ?? n.tracks.find((b) => b.clips.some((R) => R.id === r))?.id ?? n.tracks.find((b) => b.kind === "video")?.id, d = await new qt({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: n.id,
      request: t,
      providers: a,
      ...o ? { targetTrackId: o } : {},
      ...r ? { targetClipId: r } : {},
      mockMode: s.mockMode,
      allowMockFallback: s.allowMockFallback ?? !0,
      timeoutMs: s.timeoutMs
    }), c = [], g = {
      ...this.aiVariantTelemetry
    };
    for (const b of d.results) {
      const R = `take_${b.variant.id}`;
      if (g[b.variant.id] = {
        isMock: b.isMock,
        takeId: R,
        ...b.resolution ? {
          resolution: `${b.resolution.width}x${b.resolution.height}`
        } : {},
        durationSeconds: d.batch.durationSeconds,
        fallbackUsed: b.fallbackUsed
      }, b.variant.status === "succeeded" && r) {
        const C = Kt(b, d.batch, {
          takeId: R
        });
        c.push(
          Xt({
            take: C,
            targetClipId: r,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${d.batch.id} (${a.join(", ")})`,
      apply: (b) => ({
        ...b,
        revision: u,
        generationBatches: [d.batch, ...b.generationBatches],
        tracks: r && c.length > 0 ? b.tracks.map((R) => ({
          ...R,
          clips: R.clips.map(
            (C) => C.id !== r ? C : {
              ...C,
              takes: [...C.takes, ...c]
            }
          )
        })) : b.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = g, this.lastTimelineError = null, this.emit(), d;
  }
  // ---------------------------------------------------------------------------
  // After Effects 4-Tier Bridge & Native Motion (OVS-10)
  // ---------------------------------------------------------------------------
  selectAeTemplate(t) {
    this.aeSelectedTemplateId !== t && (this.aeSelectedTemplateId = t, this.aeParamValues = {}, this.aePluginGuard = null, this.emit());
  }
  setAeParamValue(t, a) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [t]: a
    }, this.emit();
  }
  resolveAeRoute(t, a = {}) {
    return Jt({
      template: t,
      hostDiscovery: za(this.aeHostDiagnostics),
      preferredMode: a.preferredMode,
      allowAiVfxFallback: a.allowAiVfxFallback,
      hasNativeFallbackMapping: a.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(t, a, s = {}) {
    const n = this.getAuthoritativeProject(), r = typeof a == "string" ? Wa(a, n) : a;
    if (!r)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(a)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        Fe,
        {
          operation: "render",
          template: r,
          params: s.params ?? this.aeParamValues,
          preferredMode: s.preferredMode,
          allowAiVfxFallback: s.allowAiVfxFallback,
          hasNativeFallbackMapping: s.hasNativeFallbackMapping,
          fallbackNativeTemplateId: s.fallbackNativeTemplateId,
          width: n.settings.width,
          height: n.settings.height
        },
        {
          requiredCapabilities: ["dcc:ae-bridge", "dcc:motion-graphics"],
          onProgress: (g) => {
            this.aeRenderProgress = g.progress;
          }
        }
      )).output;
      if (this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: l.hostDiscovery.status,
        platform: l.hostDiscovery.platform,
        version: l.hostDiscovery.version,
        aerenderPath: l.hostDiscovery.aerenderPath,
        installedPlugins: [...l.hostDiscovery.installedPlugins],
        activeTier: l.route.selectedMode ?? (l.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !l.executed || !l.provenance) {
        const g = l.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || l.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? l.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: g,
          message: l.route.reason,
          missingPlugins: [...l.route.missingPlugins],
          remediationOptions: l.route.remediationOptions.map((u) => ({
            tier: u.tier,
            action: u.action,
            label: u.label,
            description: u.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: l,
          error: l.route.reason
        };
      }
      const d = this.getAuthoritativeProject(), c = this.commitAeRoundTrip({
        clipId: t,
        expectedProjectRevision: d.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: l.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = c.ok && c.applied ? 1 : 0, !c.ok || !c.applied ? (this.emit(), {
        ok: !1,
        output: l,
        roundTrip: c,
        error: c.ok ? "Round-trip proposal not applied" : c.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: l.provenance.compId,
        executionMode: l.provenance.executionMode,
        fidelity: l.provenance.fidelity,
        isMock: l.provenance.isMock,
        outputUri: l.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: l,
        roundTrip: c
      });
    } catch (o) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: o instanceof Error ? o.message : String(o)
      };
    }
  }
  commitAeRoundTrip(t) {
    const a = this.getAuthoritativeProject(), s = Qt({
      ...t,
      project: a
    });
    if (!s.ok || !s.applied)
      return s;
    const n = this.allocateNextRevision(), r = {
      ...s.project,
      revision: n,
      tracks: s.project.tracks.map(
        (o) => o.id !== s.trackId ? o : {
          ...o,
          clips: o.clips.map(
            (l) => l.id !== s.clipId ? l : {
              ...l,
              metadata: {
                ...l.metadata ?? {},
                aeBridgeSchemaVersion: Ga
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${s.provenance.compId} onto ${s.clipId}`,
      apply: () => r
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...s,
      project: r
    };
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(t, a) {
    const s = this.getAuthoritativeProject();
    let n;
    try {
      n = a(s);
    } catch (l) {
      if (l instanceof Yt)
        return this.lastTimelineError = l.message, this.emit(), !1;
      throw l;
    }
    if (n.revision === s.revision)
      return !1;
    const r = this.allocateNextRevision(), o = {
      ...n,
      revision: r
    };
    return this.history.execute({
      label: t,
      apply: () => o
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(t) {
    if (this.history.current.selectedClipId === t) return;
    const a = this.allocateNextRevision();
    this.history.execute({
      label: t ? `Select clip ${t}` : "Clear clip selection",
      apply: (s) => ({
        ...s,
        revision: a,
        selectedClipId: t
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(t) {
    const a = Q(Math.max(0, t.value), t.rate), s = this.history.current;
    if (s.playhead.value === a.value && s.playhead.rate === a.rate)
      return;
    const n = this.allocateNextRevision();
    this.history.execute({
      label: `Scrub playhead to frame ${a.value}`,
      apply: (r) => ({
        ...r,
        revision: n,
        playhead: a
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(t) {
    return this.runTimelineMutation(
      `Toggle mute on ${t}`,
      (a) => ge(a, t, "muted")
    );
  }
  toggleTrackSolo(t) {
    return this.runTimelineMutation(
      `Toggle solo on ${t}`,
      (a) => ge(a, t, "solo")
    );
  }
  toggleTrackLock(t) {
    return this.runTimelineMutation(
      `Toggle lock on ${t}`,
      (a) => ge(a, t, "locked")
    );
  }
  promoteTake(t, a) {
    return this.runTimelineMutation(
      `Promote take ${a} on ${t}`,
      (s) => Zt(s, t, a)
    );
  }
  splitClipAtPlayhead(t) {
    return this.runTimelineMutation(
      `Split clip ${t} at frame ${this.history.current.playhead.value}`,
      (a) => ea(a, t, a.playhead)
    );
  }
  moveClip(t, a, s, n) {
    return this.runTimelineMutation(
      `Move clip ${t} to ${a}@${s.value}`,
      (r) => ta(r, t, a, s, n)
    );
  }
  trimClip(t, a, s) {
    return this.runTimelineMutation(
      `Trim ${a} of ${t} by ${s.value}`,
      (n) => aa(n, t, a, s)
    );
  }
  rippleDeleteClip(t) {
    return this.runTimelineMutation(
      `Ripple delete clip ${t}`,
      (a) => sa(a, t)
    );
  }
  closeTrackGaps(t) {
    return this.runTimelineMutation(
      `Close gaps on track ${t}`,
      (a) => ia(a, t)
    );
  }
  upsertSubtitleCue(t, a, s) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${s.id} on ${a}`,
      (n) => na(n, t, a, s)
    );
  }
  deleteSubtitleCue(t, a, s) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${s} on ${a}`,
      (n) => ra(n, t, a, s)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(t, a, s) {
    const n = vt.parse(s), o = this.history.current.nodeGraphs.find((c) => c.id === t), l = o?.nodes.find(
      (c) => c.id === a && c.kind === "color_grade"
    );
    if (!o || !l || l.kind !== "color_grade")
      return !1;
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${a}`,
      apply: (c) => ({
        ...c,
        revision: d,
        nodeGraphs: c.nodeGraphs.map(
          (g) => g.id !== t ? g : {
            ...g,
            nodes: g.nodes.map(
              (u) => u.id === a && u.kind === "color_grade" ? { ...u, params: n } : u
            )
          }
        )
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(t, a, s, n) {
    const r = Math.min(
      1,
      Math.max(0, Number.isFinite(n) ? n : 1)
    ), o = this.history.current, l = o.nodeGraphs.find((u) => u.id === t), d = l?.nodes.find((u) => u.id === a && u.kind === "lut_3d");
    if (!l || !d || d.kind !== "lut_3d")
      return !1;
    const c = s !== null && !o.luts.some((u) => u.id === s) ? ue.find((u) => u.id === s) : void 0;
    if (s !== null && !o.luts.some((u) => u.id === s) && !c)
      return !1;
    const g = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${a}`,
      apply: (u) => ({
        ...u,
        revision: g,
        luts: c && !u.luts.some((b) => b.id === c.id) ? [...u.luts, c] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (b) => b.id !== t ? b : {
            ...b,
            nodes: b.nodes.map(
              (R) => R.id === a && R.kind === "lut_3d" ? {
                ...R,
                params: { lutId: s, intensity: r }
              } : R
            )
          }
        )
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(t, a, s) {
    const r = this.history.current.nodeGraphs.find((c) => c.id === t), o = r?.nodes.find((c) => c.id === a);
    if (!r || !o)
      return !1;
    const l = s ?? !o.enabled;
    if (l === o.enabled)
      return !1;
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `${l ? "Enable" : "Bypass"} pass ${a}`,
      apply: (c) => ({
        ...c,
        revision: d,
        nodeGraphs: c.nodeGraphs.map(
          (g) => g.id !== t ? g : {
            ...g,
            nodes: g.nodes.map(
              (u) => u.id === a ? { ...u, enabled: l } : u
            )
          }
        )
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(t, a = {}) {
    return pe(this.getAuthoritativeProject(), t, {
      ...a,
      provider: this.exportProvider
    });
  }
  planExport(t, a = {}) {
    const s = this.getAuthoritativeProject(), n = this.allocateNextRevision(), r = `exp_${t}_${s.exportManifests.length + 1}`, o = fe(
      { ...s, revision: n },
      t,
      {
        ...a,
        id: r,
        provider: this.exportProvider
      }
    ), l = pe(
      {
        ...s,
        revision: n,
        exportManifests: [...s.exportManifests, o]
      },
      t,
      {
        ...a,
        provider: this.exportProvider
      }
    );
    return this.history.execute({
      label: `Queue ${t.toUpperCase()} export plan`,
      apply: (d) => ({
        ...d,
        revision: n,
        exportManifests: [...d.exportManifests, o]
      })
    }), this.publishedRevision = n, this.lastExportPreview = l, this.exportStatusMessage = `Validated ${t.toUpperCase()} export (${r} · ${l.fileName}).`, this.lastTimelineError = null, this.emit(), o;
  }
  planExportStub(t) {
    return this.planExport(t);
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return $a(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(t) {
    return La(t, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const t = this.allocateNextRevision();
    return this.history.undo() ? (this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const t = this.allocateNextRevision();
    return this.history.redo() ? (this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0) : !1;
  }
}
function Ya({
  project: i,
  canUndo: t,
  canRedo: a,
  lastActionLabel: s,
  invariantsValid: n,
  exportStatusMessage: r,
  connectorCount: o,
  aeActiveTierLabel: l,
  exportModalOpen: d = !1,
  onOpenExportModal: c,
  onUndo: g,
  onRedo: u,
  onPlanExport: b
}) {
  const [R, C] = S.useState(!1), N = () => {
    if (c) {
      c();
      return;
    }
    C((M) => !M);
  }, T = (M) => {
    b(M), C(!1);
  };
  return /* @__PURE__ */ e.jsxs("header", { className: "topbar", "data-testid": "workspace-topbar", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "topbar-left", children: [
      /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
      /* @__PURE__ */ e.jsxs("div", { className: "project-meta", children: [
        /* @__PURE__ */ e.jsx("h1", { className: "project-title", children: i.name }),
        /* @__PURE__ */ e.jsxs("div", { className: "badge-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
            i.settings.width,
            "x",
            i.settings.height,
            " · ",
            i.settings.fps,
            " fps"
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
            i.settings.colorSpace.toUpperCase(),
            " · Rev ",
            i.revision
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: `badge ${n ? "badge-ok" : "badge-error"}`, children: n ? "Schema OK" : "Invariant Error" }),
          o !== void 0 && /* @__PURE__ */ e.jsxs(
            "span",
            {
              className: "badge badge-muted",
              "data-testid": "topbar-connector-count",
              children: [
                o,
                " Connectors"
              ]
            }
          ),
          l && /* @__PURE__ */ e.jsx(
            "span",
            {
              className: "badge badge-tech",
              "data-testid": "topbar-ae-tier-badge",
              children: l
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "topbar-center", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "timecode-readout", "aria-label": "Current playhead timecode", children: [
        /* @__PURE__ */ e.jsx("span", { className: "timecode-label", children: "TC" }),
        /* @__PURE__ */ e.jsx("span", { className: "timecode-value", children: se(i.playhead) })
      ] }),
      s && /* @__PURE__ */ e.jsxs("span", { className: "action-hint", title: s, children: [
        "Last: ",
        s
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "topbar-right", children: [
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn btn-secondary",
          disabled: !t,
          onClick: g,
          "aria-label": "Undo",
          "data-testid": "topbar-undo-btn",
          children: "Undo"
        }
      ),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn btn-secondary",
          disabled: !a,
          onClick: u,
          "aria-label": "Redo",
          "data-testid": "topbar-redo-btn",
          children: "Redo"
        }
      ),
      /* @__PURE__ */ e.jsxs("div", { className: "export-wrapper", children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "btn btn-primary",
            onClick: N,
            "aria-expanded": c ? d : R,
            "aria-haspopup": "dialog",
            "data-testid": "topbar-export-btn",
            children: [
              "Export (",
              i.exportManifests.length,
              ")"
            ]
          }
        ),
        !c && R && /* @__PURE__ */ e.jsxs("div", { className: "export-popover", role: "menu", children: [
          /* @__PURE__ */ e.jsx("div", { className: "popover-header", children: "OVS-6 Export & Conform" }),
          Ye.map((M) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              role: "menuitem",
              className: "export-option",
              onClick: () => T(M.format),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "export-option-title", children: M.label }),
                /* @__PURE__ */ e.jsx("span", { className: "export-option-detail", children: M.detail })
              ]
            },
            M.format
          ))
        ] })
      ] })
    ] }),
    r && /* @__PURE__ */ e.jsx("div", { className: "status-toast", role: "status", "data-testid": "topbar-export-status", children: r })
  ] });
}
function Za({
  activeStage: i,
  engineStatus: t,
  onSelectStage: a
}) {
  const s = t.mode === "external_enhanced" ? "badge badge-tech" : "badge badge-ok";
  return /* @__PURE__ */ e.jsxs(
    "nav",
    {
      className: "stage-stepper-bar",
      "aria-label": "Workflow Stage",
      "data-testid": "stage-stepper-bar",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "stage-tabs", role: "tablist", "aria-label": "3-Stage Workflow", children: Ua.map((n) => {
          const r = n.id === i;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": r,
              "data-testid": `stage-tab-${n.id}`,
              className: `stage-tab-btn ${r ? "stage-tab-active" : ""}`,
              onClick: () => a(n.id),
              title: n.subtitle,
              children: /* @__PURE__ */ e.jsx("span", { className: "stage-tab-label", children: n.label })
            },
            n.id
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "engine-status-strip", "data-testid": "engine-status-strip", children: [
          /* @__PURE__ */ e.jsx("span", { className: s, "data-testid": "engine-status-badge", children: t.badgeLabel }),
          /* @__PURE__ */ e.jsx("span", { className: "engine-status-notice", "data-testid": "engine-status-notice", children: t.notice })
        ] })
      ]
    }
  );
}
function es({
  project: i,
  luts: t,
  lastCompiledReferencePack: a,
  isGenerating: s = !1,
  statusMessage: n = null,
  onGenerateRoughCut: r,
  onLoadBrandReplication: o
}) {
  const l = Se(t), d = ae[0]?.id ?? "", c = i.referenceBreakdown?.recommendedLutId ?? l[0]?.id ?? "lut_rec709_clean", [g, u] = S.useState(
    i.brandReplicationBrief ? `Replicate ${i.brandReplicationBrief.targetBrandName} commercial pacing (${i.referenceBreakdown?.estimatedBpm ?? 120} BPM).` : "15-second studio launch promo with crisp product reveal, locked brand voiceover, and beat-synced cuts."
  ), [b, R] = S.useState(d), [C, N] = S.useState("en-US"), [T, M] = S.useState(
    i.brandReplicationBrief?.targetLufs ?? -14
  ), [F, E] = S.useState(c), [z, D] = S.useState(!1), [m, v] = S.useState(""), [I, j] = S.useState(null), _ = ae.find((y) => y.id === b) ?? ae[0], O = () => {
    const y = Ha[0];
    y && (o(y.breakdown, y.brief), u(
      `${y.brief.targetBrandName} 15s brand replication (${y.breakdown.estimatedBpm} BPM · ${y.breakdown.shots.length} shots).`
    ), M(y.brief.targetLufs), E(y.breakdown.recommendedLutId), j(null));
  }, G = () => {
    try {
      const y = JSON.parse(m), x = qe.parse(y.breakdown), w = Ke.parse(y.brief);
      o(x, w), M(w.targetLufs), E(x.recommendedLutId), j(null), D(!1);
    } catch (y) {
      j(
        y instanceof Error ? y.message : "Invalid ReferenceVideoBreakdown / BrandReplicationBrief JSON"
      );
    }
  }, B = () => {
    r({
      creativeBrief: g,
      assetPackId: b,
      voiceLanguage: C,
      targetLufs: T,
      lutId: F,
      bpm: i.referenceBreakdown?.estimatedBpm ?? 120
    });
  };
  return /* @__PURE__ */ e.jsx(
    "section",
    {
      className: "stage-one-click",
      "data-testid": "stage-one-click",
      "aria-label": "One-Click Video Generation",
      children: /* @__PURE__ */ e.jsxs("div", { className: "one-click-card", children: [
        /* @__PURE__ */ e.jsxs("header", { className: "one-click-header", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h2", { children: "Create Consistent Video in One Click" }),
            /* @__PURE__ */ e.jsx("p", { className: "panel-subcopy", children: "4 guided choices, zero node graphs, zero external MCP setup required." })
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", "data-testid": "one-click-tier-pill", children: "Built-in Baseline Active" })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "one-click-form", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "one-click-field", "data-testid": "one-click-required-field", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "one-click-field-head", children: [
              /* @__PURE__ */ e.jsx("label", { htmlFor: "ovs-one-click-brief", children: "1. Creative Brief & Optional Brand Reference" }),
              /* @__PURE__ */ e.jsxs("div", { className: "one-click-inline-actions", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "load-brand-replication-preset-btn",
                    onClick: O,
                    children: "Load 15s Brand Preset"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "toggle-replication-json-btn",
                    onClick: () => D((y) => !y),
                    children: z ? "Close JSON" : "Paste Reference JSON"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ e.jsx(
              "textarea",
              {
                id: "ovs-one-click-brief",
                "data-testid": "one-click-brief-input",
                className: "one-click-textarea",
                rows: 2,
                value: g,
                onChange: (y) => u(y.target.value),
                placeholder: "Describe your product story, pacing, and key hook..."
              }
            ),
            i.referenceBreakdown && i.brandReplicationBrief && /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "replication-active-banner",
                "data-testid": "brand-replication-loaded-badge",
                children: [
                  "Loaded Reference: ",
                  /* @__PURE__ */ e.jsx("strong", { children: i.brandReplicationBrief.targetBrandName }),
                  " ",
                  "· ",
                  i.referenceBreakdown.shots.length,
                  " shots ·",
                  " ",
                  i.referenceBreakdown.estimatedBpm,
                  " BPM ·",
                  " ",
                  i.brandReplicationBrief.targetLufs,
                  " LUFS"
                ]
              }
            ),
            z && /* @__PURE__ */ e.jsxs("div", { className: "replication-json-drawer", "data-testid": "replication-json-drawer", children: [
              /* @__PURE__ */ e.jsx(
                "textarea",
                {
                  className: "one-click-textarea",
                  rows: 4,
                  "data-testid": "replication-json-input",
                  value: m,
                  onChange: (y) => v(y.target.value),
                  placeholder: '{"breakdown": {...}, "brief": {...}}'
                }
              ),
              I && /* @__PURE__ */ e.jsx("p", { className: "form-error-text", "data-testid": "replication-json-error", children: I }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "apply-replication-json-btn",
                  onClick: G,
                  children: "Apply Brand Replication JSON"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "one-click-field", "data-testid": "one-click-required-field", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "one-click-field-head", children: [
              /* @__PURE__ */ e.jsx("label", { htmlFor: "ovs-one-click-asset-pack", children: "2. Asset Consistency Pack (Character / Product SKU / Palette)" }),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", "data-testid": "one-click-lock-count", children: [
                i.consistencyLocks?.length ?? _?.locks.length ?? 0,
                " Active Locks"
              ] })
            ] }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                id: "ovs-one-click-asset-pack",
                "data-testid": "one-click-asset-pack-select",
                className: "one-click-select",
                value: b,
                onChange: (y) => R(y.target.value),
                children: ae.map((y) => /* @__PURE__ */ e.jsx("option", { value: y.id, children: y.label }, y.id))
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "field-hint", children: [
              _?.summary,
              a ? ` · Compiled Reference Pack (${a.tier})` : ""
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "one-click-field", "data-testid": "one-click-required-field", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "one-click-field-head", children: [
              /* @__PURE__ */ e.jsx("label", { htmlFor: "ovs-one-click-voice", children: "3. Voice Profile & BGM Auto-Ducking Loudness" }),
              /* @__PURE__ */ e.jsx("span", { className: "badge badge-muted", children: "48 kHz · Auto-Duck -12 dB" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "one-click-split-row", children: [
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  id: "ovs-one-click-voice",
                  "data-testid": "one-click-voice-select",
                  className: "one-click-select",
                  value: C,
                  onChange: (y) => N(y.target.value),
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "en-US", children: "Built-in Narrator — English (Samantha · Locked)" }),
                    /* @__PURE__ */ e.jsx("option", { value: "zh-CN", children: "Built-in Narrator — Chinese (Tingting · Locked)" })
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  "aria-label": "Target Loudness LUFS",
                  "data-testid": "one-click-lufs-select",
                  className: "one-click-select",
                  value: String(T),
                  onChange: (y) => M(Number(y.target.value) === -16 ? -16 : -14),
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "-14", children: "-14 LUFS (Streaming / Social)" }),
                    /* @__PURE__ */ e.jsx("option", { value: "-16", children: "-16 LUFS (Broadcast / Podcast)" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "one-click-field", "data-testid": "one-click-required-field", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "one-click-field-head", children: [
              /* @__PURE__ */ e.jsx("label", { htmlFor: "ovs-one-click-lut", children: "4. Look LUT Preset" }),
              /* @__PURE__ */ e.jsx("span", { className: "badge badge-muted", children: "WebGPU 3D LUT" })
            ] }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                id: "ovs-one-click-lut",
                "data-testid": "one-click-lut-select",
                className: "one-click-select",
                value: F,
                onChange: (y) => E(y.target.value),
                children: l.map((y) => /* @__PURE__ */ e.jsxs("option", { value: y.id, children: [
                  y.title,
                  " (",
                  y.size,
                  "³)"
                ] }, y.id))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("footer", { className: "one-click-footer", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary one-click-cta",
              "data-testid": "one-click-generate-btn",
              disabled: s,
              onClick: B,
              children: s ? "Generating Rough-Cut Video…" : "Generate Rough-Cut Video (One-Click)"
            }
          ),
          n && /* @__PURE__ */ e.jsx("p", { className: "one-click-status", "data-testid": "one-click-status", children: n })
        ] })
      ] })
    }
  );
}
const Ue = 320, He = 180, ts = [
  { index: 0, label: "R", color: "#f87171" },
  { index: 1, label: "G", color: "#34d399" },
  { index: 2, label: "B", color: "#38bdf8" }
];
function as(i, t) {
  const a = (s) => Math.min(255, Math.max(0, Math.round(128 + (s - t) * 180)));
  return `rgb(${a(i[0])}, ${a(i[1])}, ${a(i[2])})`;
}
function ot({
  activeClip: i,
  activeGraph: t,
  luts: a,
  playhead: s,
  inspectorTab: n,
  capability: r,
  onSelectInspectorTab: o,
  onUpdateColorGrade: l,
  onUpdateLut3d: d,
  onToggleNodeEnabled: c
}) {
  const g = S.useRef(null), u = S.useRef(null), [b, R] = S.useState(null), [C, N] = S.useState(!1), [T, M] = S.useState(0), [F, E] = S.useState({}), [z, D] = S.useState({}), [m, v] = S.useState({}), [I, j] = S.useState(null);
  S.useEffect(() => {
    E({}), d && D({}), c && v({});
  }, [t, d, c]);
  const _ = t?.id ?? null;
  S.useEffect(() => {
    D({}), v({});
  }, [_]);
  const O = b !== null ? b : r, G = S.useMemo(() => Se(a), [a]), B = S.useMemo(() => t ? oa(t, {
    colorGradeByNodeId: F,
    lutParamsByNodeId: z,
    enabledByNodeId: m
  }) : null, [t, F, z, m]), y = S.useMemo(
    () => la(B),
    [B]
  );
  S.useEffect(() => {
    let f = !1;
    N(!1);
    const V = ca();
    return u.current = V, V.initialize(g.current).then((q) => {
      f || (r.backend === "uninitialized" && R(q), N(!0));
    }), () => {
      f = !0, V.dispose(), u.current = null;
    };
  }, [r.backend]), S.useEffect(() => {
    T > 0 && u.current && g.current && u.current.attachFallbackCanvas(g.current);
  }, [T]), S.useEffect(() => {
    if (!C || !B || !y?.ok) return;
    const f = Qe({
      graph: B,
      luts: G,
      activeClip: i,
      playhead: s,
      width: Ue,
      height: He,
      renderer: u.current ?? void 0,
      capability: O
    });
    f.capability.backend !== O.backend && (R(f.capability), f.capability.backend === "canvas2d-fallback" && M((V) => V + 1)), j({
      passCount: f.executedPassIds.length,
      renderTimeMs: f.renderTimeMs
    });
  }, [
    C,
    T,
    B,
    y,
    G,
    i,
    s,
    O
  ]);
  const x = B?.nodes.find((f) => f.kind === "color_grade"), w = B?.nodes.find((f) => f.kind === "lut_3d"), W = (f) => {
    if (!B || !x || x.kind !== "color_grade")
      return;
    const V = da(x.params, f);
    E((q) => ({ ...q, [x.id]: V })), l?.(B.id, x.id, V);
  }, A = (f, V, q) => {
    if (!x || x.kind !== "color_grade") return;
    const Y = [
      x.params[f][0],
      x.params[f][1],
      x.params[f][2]
    ];
    Y[V] = q, W({ [f]: Y });
  }, p = (f) => {
    if (!B || !w || w.kind !== "lut_3d") return;
    const V = f === "__none__" ? null : f;
    D((q) => ({
      ...q,
      [w.id]: { lutId: V, intensity: w.params.intensity }
    })), d?.(
      B.id,
      w.id,
      V,
      w.params.intensity
    );
  }, P = (f) => {
    B && w && w.kind === "lut_3d" && (D((V) => ({
      ...V,
      [w.id]: { lutId: w.params.lutId, intensity: f }
    })), d?.(
      B.id,
      w.id,
      w.params.lutId,
      f
    )), B && x && x.kind === "color_grade" && W({ lutIntensity: f });
  }, X = () => {
    if (!B || !x || x.kind !== "color_grade")
      return;
    const f = {
      ...de,
      lift: [...de.lift],
      gamma: [...de.gamma],
      gain: [...de.gain]
    };
    E((V) => ({ ...V, [x.id]: f })), l?.(B.id, x.id, f);
  }, k = (f) => {
    const V = !f.enabled;
    v((q) => ({
      ...q,
      [f.id]: V
    })), B && c?.(B.id, f.id, V);
  }, $ = pa(O), J = O.backend === "webgpu" && O.supported ? "badge badge-ok" : "badge badge-tech", H = n === "color-wheels" ? "color-wheels" : "effects-stack";
  return /* @__PURE__ */ e.jsxs("section", { className: "center-stage", "data-testid": "workspace-preview-inspector", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "viewport-column", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "panel-header", children: [
        /* @__PURE__ */ e.jsx("h2", { children: "WebGPU Preview Viewport" }),
        /* @__PURE__ */ e.jsx(
          "span",
          {
            className: J,
            "data-testid": "compositor-capability-badge",
            children: $
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "viewport-canvas-frame", children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "viewport-overlay-top",
            style: { gap: 6, flexWrap: "wrap" },
            children: [
              /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge badge-tech",
                  "data-testid": "compositor-adapter-label",
                  children: O.adapterLabel
                }
              ),
              /* @__PURE__ */ e.jsx("span", { className: "badge badge-muted", children: kt(s) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "viewport-placeholder",
            style: { gap: 8, paddingTop: 8, paddingBottom: 4 },
            children: [
              /* @__PURE__ */ e.jsx(
                "canvas",
                {
                  ref: g,
                  width: Ue,
                  height: He,
                  "data-testid": "compositor-preview-canvas",
                  "aria-label": "Compositor Preview Canvas",
                  style: {
                    width: "100%",
                    maxWidth: 460,
                    aspectRatio: "16 / 9",
                    borderRadius: 6,
                    border: "1px solid var(--border-subtle)",
                    background: "#080a0f",
                    display: "block"
                  }
                },
                T
              ),
              /* @__PURE__ */ e.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    maxWidth: 460,
                    gap: 8
                  },
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { style: { textAlign: "left" }, children: [
                      /* @__PURE__ */ e.jsx("div", { className: "viewport-clip-title", style: { fontSize: 13 }, children: i ? i.name : "No Clip Selected" }),
                      i?.activeTakeId && /* @__PURE__ */ e.jsxs("div", { className: "viewport-take-tag", children: [
                        "Active Take: ",
                        /* @__PURE__ */ e.jsx("code", { children: i.activeTakeId })
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "viewport-timecode", style: { fontSize: 16 }, children: se(s) })
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "p",
                {
                  className: "viewport-notice",
                  "data-testid": "compositor-capability-notice",
                  children: [
                    O.notice,
                    I ? ` · ${I.passCount} passes (${I.renderTimeMs} ms)` : ""
                  ]
                }
              )
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("aside", { className: "inspector-column", children: [
      /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "inspector-tabs",
          role: "tablist",
          "aria-label": "Color and Effects Inspector",
          children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": H === "color-wheels",
                className: `tab-btn ${H === "color-wheels" ? "tab-active" : ""}`,
                onClick: () => o("color-wheels"),
                children: "Color & LUT"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": H === "effects-stack",
                className: `tab-btn ${H === "effects-stack" ? "tab-active" : ""}`,
                onClick: () => o("effects-stack"),
                children: "Effects Stack"
              }
            )
          ]
        }
      ),
      H === "color-wheels" ? /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "inspector-body",
          role: "tabpanel",
          "data-testid": "panel-color-wheels",
          children: [
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "inspector-meta",
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                },
                children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "Look Pipeline: ",
                    /* @__PURE__ */ e.jsx("strong", { children: B?.name ?? "None" })
                  ] }),
                  x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary",
                      style: { padding: "2px 8px", fontSize: 11 },
                      onClick: X,
                      children: "Reset"
                    }
                  )
                ]
              }
            ),
            y && !y.ok && /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "badge badge-error",
                "data-testid": "pipeline-error-banner",
                style: { borderRadius: 6, padding: "6px 8px", lineHeight: 1.4 },
                children: [
                  /* @__PURE__ */ e.jsxs("strong", { children: [
                    y.errorCode,
                    ":"
                  ] }),
                  " ",
                  y.errorMessage
                ]
              }
            ),
            x && x.kind === "color_grade" ? /* @__PURE__ */ e.jsxs("div", { className: "grade-grid", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "grade-params", style: { gap: 6 }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { display: "grid", gap: 2 }, children: [
                  /* @__PURE__ */ e.jsxs(
                    "span",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "space-between"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: "Exposure" }),
                        /* @__PURE__ */ e.jsxs("code", { children: [
                          x.params.exposure.toFixed(2),
                          " EV"
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      "aria-label": "Exposure",
                      "data-testid": "slider-exposure",
                      min: -4,
                      max: 4,
                      step: 0.05,
                      value: x.params.exposure,
                      onChange: (f) => W({ exposure: Number(f.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { display: "grid", gap: 2 }, children: [
                  /* @__PURE__ */ e.jsxs(
                    "span",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "space-between"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: "Contrast" }),
                        /* @__PURE__ */ e.jsx("code", { children: x.params.contrast.toFixed(2) })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      "aria-label": "Contrast",
                      "data-testid": "slider-contrast",
                      min: 0,
                      max: 3,
                      step: 0.02,
                      value: x.params.contrast,
                      onChange: (f) => W({ contrast: Number(f.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { display: "grid", gap: 2 }, children: [
                  /* @__PURE__ */ e.jsxs(
                    "span",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "space-between"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: "Saturation" }),
                        /* @__PURE__ */ e.jsx("code", { children: x.params.saturation.toFixed(2) })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      "aria-label": "Saturation",
                      "data-testid": "slider-saturation",
                      min: 0,
                      max: 3,
                      step: 0.02,
                      value: x.params.saturation,
                      onChange: (f) => W({
                        saturation: Number(f.target.value)
                      })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { display: "grid", gap: 2 }, children: [
                  /* @__PURE__ */ e.jsxs(
                    "span",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "space-between"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: "Temperature" }),
                        /* @__PURE__ */ e.jsx("code", { children: x.params.temperature })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      "aria-label": "Temperature",
                      "data-testid": "slider-temperature",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: x.params.temperature,
                      onChange: (f) => W({
                        temperature: Number(f.target.value)
                      })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { display: "grid", gap: 2 }, children: [
                  /* @__PURE__ */ e.jsxs(
                    "span",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "space-between"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: "Tint" }),
                        /* @__PURE__ */ e.jsx("code", { children: x.params.tint })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      "aria-label": "Tint",
                      "data-testid": "slider-tint",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: x.params.tint,
                      onChange: (f) => W({ tint: Number(f.target.value) })
                    }
                  )
                ] })
              ] }),
              [
                {
                  key: "lift",
                  title: "Lift",
                  min: -0.5,
                  max: 0.5,
                  base: 0
                },
                {
                  key: "gamma",
                  title: "Gamma",
                  min: 0.2,
                  max: 2.5,
                  base: 1
                },
                { key: "gain", title: "Gain", min: 0, max: 2.5, base: 1 }
              ].map((f) => {
                const V = x.params[f.key];
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "wheel-card",
                    style: { flexDirection: "column", gap: 6 },
                    "data-testid": `wheel-${f.key}`,
                    children: [
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                          },
                          children: [
                            /* @__PURE__ */ e.jsxs(
                              "span",
                              {
                                className: "wheel-label",
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 6
                                },
                                children: [
                                  /* @__PURE__ */ e.jsx(
                                    "span",
                                    {
                                      "aria-hidden": "true",
                                      style: {
                                        width: 12,
                                        height: 12,
                                        borderRadius: "50%",
                                        border: "1px solid var(--border-subtle)",
                                        background: as(V, f.base),
                                        display: "inline-block"
                                      }
                                    }
                                  ),
                                  /* @__PURE__ */ e.jsx("strong", { children: f.title })
                                ]
                              }
                            ),
                            /* @__PURE__ */ e.jsx("code", { children: V.map((q) => q.toFixed(2)).join(", ") })
                          ]
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { style: { display: "grid", gap: 3 }, children: ts.map((q) => /* @__PURE__ */ e.jsxs(
                        "label",
                        {
                          style: {
                            display: "grid",
                            gridTemplateColumns: "14px 1fr 34px",
                            alignItems: "center",
                            gap: 4,
                            fontSize: 11
                          },
                          children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                style: { color: q.color, fontWeight: 600 },
                                children: q.label
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                "aria-label": `${f.title} ${q.label}`,
                                "data-testid": `slider-${f.key}-${q.label.toLowerCase()}`,
                                min: f.min,
                                max: f.max,
                                step: 0.02,
                                value: V[q.index],
                                onChange: (Y) => A(
                                  f.key,
                                  q.index,
                                  Number(Y.target.value)
                                )
                              }
                            ),
                            /* @__PURE__ */ e.jsx("code", { style: { textAlign: "right" }, children: V[q.index].toFixed(2) })
                          ]
                        },
                        q.label
                      )) })
                    ]
                  },
                  f.key
                );
              }),
              /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "wheel-card",
                  style: { flexDirection: "column", gap: 6 },
                  "data-testid": "lut-controls",
                  children: [
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        style: { display: "flex", justifyContent: "space-between" },
                        children: [
                          /* @__PURE__ */ e.jsx("strong", { children: "3D LUT (.cube)" }),
                          /* @__PURE__ */ e.jsxs("code", { children: [
                            Math.round(
                              (w && w.kind === "lut_3d" ? w.params.intensity : x.params.lutIntensity) * 100
                            ),
                            "%"
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        "aria-label": "3D LUT Look",
                        "data-testid": "lut-selector",
                        value: w && w.kind === "lut_3d" ? w.params.lutId ?? "__none__" : "__none__",
                        onChange: (f) => p(f.target.value),
                        style: {
                          background: "#0c0e13",
                          color: "var(--text-primary)",
                          border: "1px solid var(--border-subtle)",
                          borderRadius: 4,
                          padding: "4px 6px",
                          fontSize: 11
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "None (Bypass 3D LUT)" }),
                          G.map((f) => /* @__PURE__ */ e.jsxs("option", { value: f.id, children: [
                            f.title,
                            " (",
                            f.size,
                            "³)"
                          ] }, f.id))
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "grid", gap: 2, fontSize: 11 }, children: [
                      /* @__PURE__ */ e.jsx("span", { children: "LUT Intensity" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "range",
                          "aria-label": "3D LUT Intensity",
                          "data-testid": "slider-lut-intensity",
                          min: 0,
                          max: 1,
                          step: 0.01,
                          value: w && w.kind === "lut_3d" ? w.params.intensity : x.params.lutIntensity,
                          onChange: (f) => P(Number(f.target.value))
                        }
                      )
                    ] })
                  ]
                }
              )
            ] }) : /* @__PURE__ */ e.jsx("p", { className: "panel-subcopy", children: "Select a graded clip to adjust primary color sliders and LUT looks." })
          ]
        }
      ) : /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "inspector-body",
          role: "tabpanel",
          "data-testid": "panel-effects-stack",
          children: [
            /* @__PURE__ */ e.jsxs("div", { className: "inspector-meta", children: [
              "Linear Finishing Stack (",
              /* @__PURE__ */ e.jsx("strong", { children: B?.nodes.length ?? 0 }),
              " passes)"
            ] }),
            y && !y.ok && /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "badge badge-error",
                "data-testid": "pipeline-error-banner",
                style: { borderRadius: 6, padding: "6px 8px", lineHeight: 1.4 },
                children: [
                  /* @__PURE__ */ e.jsxs("strong", { children: [
                    y.errorCode,
                    ":"
                  ] }),
                  " ",
                  y.errorMessage
                ]
              }
            ),
            /* @__PURE__ */ e.jsx("ul", { className: "effects-stack-list", "data-testid": "effects-stack-list", children: (B?.nodes ?? []).map((f, V) => /* @__PURE__ */ e.jsxs(
              "li",
              {
                className: "effects-stack-item",
                "data-testid": `effect-pass-${f.id}`,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "effects-stack-title", children: [
                      V + 1,
                      ". ",
                      f.label
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "effects-stack-kind", children: f.kind })
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary",
                      "data-testid": `toggle-pass-${f.id}`,
                      onClick: () => k(f),
                      children: f.enabled ? "Active" : "Bypassed"
                    }
                  )
                ]
              },
              f.id
            )) })
          ]
        }
      )
    ] })
  ] });
}
function ss({
  project: i,
  lastCompiledReferencePack: t,
  lastBeatSnapReport: a,
  audioQc: s,
  syncQc: n,
  botProposals: r,
  onSelectClip: o,
  onRegenerateSelectedShot: l,
  onSnapCutsToBeats: d,
  onPromoteTake: c,
  onUpdateSubtitleCue: g,
  onGoToFinishing: u
}) {
  const [b, R] = S.useState(""), C = i.tracks.find((v) => v.kind === "video") ?? null, N = i.tracks.find((v) => v.kind === "subtitle") ?? null, T = N?.clips[0] ?? null, M = Ne(i) ?? C?.clips[0] ?? null, F = i.nodeGraphs.find((v) => v.id === M?.nodeGraphId) ?? i.nodeGraphs[0] ?? null, E = T?.subtitleCues[0] ?? null, [z, D] = S.useState(
    E?.text ?? ""
  ), m = () => {
    if (!N || !T || !E) return;
    const v = z.trim();
    v && g(N.id, T.id, {
      ...E,
      text: v
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "stage-rough-cut",
      "data-testid": "stage-rough-cut",
      "aria-label": "AI Rough-Cut Workspace",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "rough-cut-top", children: [
          /* @__PURE__ */ e.jsx("div", { className: "rough-cut-preview", children: /* @__PURE__ */ e.jsx(
            ot,
            {
              activeClip: M,
              activeGraph: F,
              luts: i.luts,
              playhead: i.playhead,
              inspectorTab: "color-wheels",
              capability: Je,
              onSelectInspectorTab: () => {
              }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("aside", { className: "rough-cut-actions", "data-testid": "rough-cut-actions", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "panel-header", children: [
              /* @__PURE__ */ e.jsx("h2", { children: "Quick AI Rough-Cut Actions" }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "rough-cut-to-finishing-btn",
                  onClick: u,
                  children: "Open Pro Finishing ->"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "rough-cut-card", "data-testid": "rough-cut-regen-card", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "rough-cut-card-head", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "Regenerate Selected Shot (Locked)" }),
                /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                  i.consistencyLocks?.length ?? 0,
                  " Locks"
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("p", { className: "field-hint", children: [
                "Active shot: ",
                /* @__PURE__ */ e.jsx("code", { children: M?.name ?? "None" }),
                t ? ` · Tier: ${t.tier}` : ""
              ] }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "one-click-select",
                  "data-testid": "rough-cut-regen-prompt",
                  value: b,
                  onChange: (v) => R(v.target.value),
                  placeholder: "Optional tweak (preserves active consistency locks)..."
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary",
                  "data-testid": "rough-cut-regen-btn",
                  disabled: !M,
                  onClick: () => l(b),
                  children: "Regenerate Shot Candidate"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "rough-cut-card", "data-testid": "rough-cut-beat-snap-card", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "rough-cut-card-head", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "Beat-Synced Rhythm" }),
                /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", "data-testid": "rough-cut-sync-pill", children: n.withinOneFrame ? "Sync <= 1 Frame" : "Check Sync" })
              ] }),
              /* @__PURE__ */ e.jsx("p", { className: "field-hint", "data-testid": "rough-cut-beat-summary", children: a ? `${a.detectedBeats} beats (${a.estimatedBpm} BPM) · ${a.snappedCuts} snapped cuts` : "Ready to detect audio beats & snap cuts reversibly (Undo/Redo supported)." }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary",
                  "data-testid": "rough-cut-snap-beats-btn",
                  onClick: d,
                  children: "Snap Cuts to Beats"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "rough-cut-card", "data-testid": "rough-cut-voice-sub-card", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "rough-cut-card-head", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "Voice & Captions" }),
                /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                  s.targetLufs,
                  " LUFS · ",
                  s.voiceLocked ? "Voice Locked" : "Default"
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("p", { className: "field-hint", children: [
                "Narrator: ",
                /* @__PURE__ */ e.jsx("strong", { children: s.voiceProfileName }),
                " ·",
                " ",
                n.alignedCueCount,
                " caption cues"
              ] }),
              E && /* @__PURE__ */ e.jsxs("div", { className: "one-click-split-row", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "aria-label": "Lead Caption Cue",
                    "data-testid": "rough-cut-caption-input",
                    className: "one-click-select",
                    value: z,
                    onChange: (v) => D(v.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "rough-cut-save-caption-btn",
                    onClick: m,
                    children: "Update Caption"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "rough-cut-card", "data-testid": "rough-cut-proposals-card", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "rough-cut-card-head", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "Bot & Candidate Proposals" }),
                /* @__PURE__ */ e.jsx("span", { className: "badge badge-muted", children: "Human Promote Only" })
              ] }),
              r.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "field-hint", children: "No pending candidate takes — regenerate a shot or review proposals here." }) : /* @__PURE__ */ e.jsx("ul", { className: "proposal-list", "data-testid": "rough-cut-proposal-list", children: r.slice(0, 4).map((v) => /* @__PURE__ */ e.jsxs("li", { className: "proposal-item", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "proposal-title", children: v.label }),
                  /* @__PURE__ */ e.jsx("div", { className: "field-hint", children: v.summary })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `promote-proposal-${v.takeId}`,
                    onClick: () => c(v.clipId, v.takeId),
                    children: "Promote"
                  }
                )
              ] }, v.id)) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "storyboard-strip",
            "data-testid": "rough-cut-storyboard-strip",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "storyboard-header", children: [
                /* @__PURE__ */ e.jsxs("h3", { children: [
                  "Storyboard Timeline Strip (",
                  C?.clips.length ?? 0,
                  " Shots)"
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                  i.settings.fps,
                  " fps · ",
                  se(i.playhead)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "storyboard-cards", children: (C?.clips ?? []).map((v, I) => {
                const j = v.id === M?.id, _ = (v.sourceRange.duration.value / v.sourceRange.duration.rate).toFixed(1);
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-testid": `storyboard-shot-${v.id}`,
                    className: `storyboard-card ${j ? "storyboard-card-active" : ""}`,
                    onClick: () => o(v.id),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "storyboard-card-top", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                          "Shot ",
                          I + 1
                        ] }),
                        /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                          _,
                          "s"
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "storyboard-card-title", children: v.name }),
                      /* @__PURE__ */ e.jsxs("div", { className: "storyboard-card-meta", children: [
                        v.takes.length,
                        " take",
                        v.takes.length === 1 ? "" : "s",
                        " ·",
                        " ",
                        v.activeTakeId ? "Active" : "Draft"
                      ] })
                    ]
                  },
                  v.id
                );
              }) })
            ]
          }
        )
      ]
    }
  );
}
function is({
  activeClip: i,
  hostDiagnostics: t,
  templates: a = me,
  selectedTemplateId: s,
  paramValues: n = {},
  mogrtMapping: r = null,
  pluginGuard: o = null,
  lastProvenance: l = null,
  isRendering: d = !1,
  renderProgress: c = 0,
  onSelectTemplate: g,
  onChangeParam: u,
  onTriggerRender: b,
  onSelectRemediation: R,
  onRefreshHostDiagnostics: C
}) {
  const N = a.find((m) => m.id === s) ?? a[0] ?? null, T = t.status === "ready", M = Fa(t), F = N?.format === "ovs_native_template" || N?.format === "lottie_json" ? "native_motion_webgpu" : t.activeTier, E = {};
  if (N)
    for (const m of N.params)
      E[m.id] = n[m.id] ?? m.defaultValue;
  const z = !!o?.blocked, D = Oa(F, d);
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ae-motion-panel",
      "data-testid": "workspace-ae-motion-panel",
      "aria-label": "After Effects and Native Motion Panel",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "panel-header", children: [
          /* @__PURE__ */ e.jsx("h2", { children: "After Effects & Native Motion" }),
          /* @__PURE__ */ e.jsx("span", { className: "seam-pill", children: "OVS-10 Seam" })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ae-host-card", "data-testid": "ae-host-diagnostics", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "badge-row", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: `badge ${T ? "badge-ok" : "badge-tech"}`,
                "data-testid": "ae-host-status-badge",
                children: M
              }
            ),
            t.remoteNodeConfigured && /* @__PURE__ */ e.jsx(
              "span",
              {
                className: `badge ${t.remoteNodeHealthy ? "badge-ok" : "badge-error"}`,
                "data-testid": "ae-remote-node-badge",
                children: t.remoteNodeHealthy ? "Tier 4 Remote AE Online" : "Tier 4 Remote AE Offline"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ae-host-meta", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "Target Clip:",
              " ",
              /* @__PURE__ */ e.jsx("strong", { children: i ? i.name : "No Clip Selected" })
            ] }),
            t.installedPlugins.length > 0 && /* @__PURE__ */ e.jsxs("span", { children: [
              "Installed Plugins: ",
              t.installedPlugins.join(", ")
            ] }),
            C && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "tab-btn",
                onClick: C,
                children: "Re-scan AE Host"
              }
            )
          ] })
        ] }),
        o && o.blocked && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ae-plugin-guard",
            role: "alert",
            "data-testid": "ae-plugin-guard-warning",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "badge-row", children: [
                /* @__PURE__ */ e.jsx("span", { className: "badge badge-error", children: o.diagnosticCode ?? "AE_EXECUTION_BLOCKED" }),
                o.missingPlugins.map((m) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                  "Missing: ",
                  m
                ] }, m))
              ] }),
              /* @__PURE__ */ e.jsx("p", { children: o.message }),
              o.remediationOptions.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ae-remediation-actions", children: o.remediationOptions.map((m) => /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "tab-btn",
                  "data-testid": `ae-remediation-${m.tier}`,
                  onClick: () => R?.(m),
                  children: m.label
                },
                m.action
              )) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "ae-template-section", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "inspector-meta", children: [
            "Templates & Comps (",
            /* @__PURE__ */ e.jsx("strong", { children: a.length }),
            ")"
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ae-template-grid", "data-testid": "ae-template-grid", children: a.map((m) => {
            const v = N?.id === m.id;
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                "aria-pressed": v,
                "data-testid": `ae-tpl-${m.id}`,
                className: `tab-btn ${v ? "tab-active" : ""}`,
                onClick: () => g?.(m.id),
                children: [
                  /* @__PURE__ */ e.jsx("span", { children: m.name }),
                  /* @__PURE__ */ e.jsx("span", { className: "count-pill", children: m.format })
                ]
              },
              m.id
            );
          }) })
        ] }),
        r && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ae-mogrt-mapping",
            "data-testid": "ae-mogrt-fallback-mapping",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "badge-row", children: [
                /* @__PURE__ */ e.jsx("span", { className: "badge badge-tech", children: r.diagnosticCode }),
                /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                  "Target: ",
                  r.targetTemplateId
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { children: [
                "Mapped Slots (",
                r.mappedParams.length,
                "):",
                " ",
                r.mappedParams.map((m) => m.sourceName).join(", ") || "None"
              ] }),
              r.unmappedParams.length > 0 && /* @__PURE__ */ e.jsxs("div", { "data-testid": "ae-mogrt-unmapped-list", children: [
                "Unmapped Slots (",
                r.unmappedParams.length,
                "):",
                " ",
                r.unmappedParams.map((m) => `${m.sourceName} (${m.kind})`).join(", ")
              ] })
            ]
          }
        ),
        N && /* @__PURE__ */ e.jsxs("div", { className: "ae-param-inspector", "data-testid": "ae-param-inspector", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "inspector-meta", children: [
            "Inspector: ",
            /* @__PURE__ */ e.jsx("strong", { children: N.name }),
            " (",
            /* @__PURE__ */ e.jsx("code", { children: N.format }),
            ")"
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ae-param-list", children: N.params.map((m) => {
            const v = E[m.id] ?? m.defaultValue;
            return /* @__PURE__ */ e.jsxs(
              "label",
              {
                className: "ae-param-row",
                "data-testid": `ae-param-${m.id}`,
                children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    m.name,
                    " ",
                    /* @__PURE__ */ e.jsx("span", { className: "count-pill", children: m.kind })
                  ] }),
                  m.kind === "boolean" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: !!v,
                      onChange: (I) => u?.(m.id, I.currentTarget.checked)
                    }
                  ) : m.kind === "number" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "number",
                      value: Number(v),
                      min: m.min,
                      max: m.max,
                      onChange: (I) => u?.(m.id, Number(I.currentTarget.value))
                    }
                  ) : m.kind === "color" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "color",
                      value: String(v),
                      onChange: (I) => u?.(m.id, I.currentTarget.value)
                    }
                  ) : /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      value: String(v),
                      placeholder: m.kind === "media" ? "ovs://media/asset.png" : void 0,
                      onChange: (I) => u?.(m.id, I.currentTarget.value)
                    }
                  )
                ]
              },
              m.id
            );
          }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ae-render-footer", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "tab-btn tab-active",
              "data-testid": "ae-render-trigger",
              disabled: z || d || !N,
              onClick: () => {
                N && !z && b?.(N.id, F, E);
              },
              children: D
            }
          ),
          d && /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", "data-testid": "ae-render-progress", children: [
            Math.round(Math.max(0, Math.min(1, c)) * 100),
            "%"
          ] }),
          l && /* @__PURE__ */ e.jsxs("div", { className: "badge-row", "data-testid": "ae-provenance-summary", children: [
            /* @__PURE__ */ e.jsxs("span", { className: "badge badge-ok", children: [
              "Mode: ",
              l.executionMode
            ] }),
            /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
              "Fidelity: ",
              l.fidelity
            ] }),
            l.isMock && /* @__PURE__ */ e.jsx("span", { className: "badge badge-error", "data-testid": "ae-mock-badge", children: "MOCK RENDER" })
          ] })
        ] })
      ]
    }
  );
}
function Ge(i) {
  return i === null ? "—" : i < 1e3 ? `${Math.round(i)}ms` : `${(i / 1e3).toFixed(1)}s`;
}
function ze(i) {
  return i === null ? "—" : `$${i.toFixed(2)}`;
}
function ns({
  batches: i,
  luts: t,
  availableProviders: a,
  activeClipId: s,
  registeredAiConnectors: n = [],
  dccBridgeSlot: r,
  aeMotionPanel: o,
  connectorDiagnostics: l,
  onSubmitBatch: d,
  onCompareTakes: c,
  onPromoteTake: g,
  variantTelemetry: u,
  providerHealth: b,
  initialPrompt: R = "",
  initialSelectedProviders: C,
  initialComparePair: N,
  initialCompareOpen: T = !1
}) {
  const M = r?.registeredConnectors ?? [], [F, E] = S.useState(
    () => C && C.length > 0 ? [...C] : a.filter((h) => h !== "comfyui").slice(0, 4)
  ), [z, D] = S.useState(R), [m, v] = S.useState("16:9"), [I, j] = S.useState(6), [_, O] = S.useState([]), [G, B] = S.useState(T), [y, x] = S.useState(
    () => N ? [N[0], N[1]] : [null, null]
  ), [w, W] = S.useState(
    null
  ), [A, p] = S.useState(null), P = S.useMemo(
    () => [..._.map((h) => h.batch), ...i],
    [_, i]
  ), X = S.useMemo(() => {
    const h = {
      ...u ?? {}
    };
    for (const L of _)
      Object.assign(h, L.telemetry);
    return h;
  }, [_, u]), k = S.useMemo(
    () => wa(P, X),
    [P, X]
  ), $ = S.useMemo(() => {
    const h = /* @__PURE__ */ new Map();
    for (const L of k)
      h.set(L.variantId, L), h.set(L.takeId, L);
    return h;
  }, [k]), J = S.useMemo(() => {
    const h = y[0], L = y[1];
    return h && L && h !== L ? [h, L] : _a(k, N);
  }, [k, y, N]), H = S.useMemo(() => {
    if (!J) return null;
    const h = $.get(J[0]), L = $.get(J[1]);
    return !h || !L ? null : Ea(h, L);
  }, [J, $]), f = (h) => {
    E((L) => Ia(L, h));
  }, V = () => {
    const h = Pa(z, {
      aspectRatio: m,
      durationSeconds: I
    });
    if (!h || F.length === 0)
      return;
    if (d) {
      d(h, F), p(
        `Dispatched concurrent batch to ${F.map((U) => ye[U]).join(", ")}.`
      );
      return;
    }
    const L = Ba(h, F, {
      batchIndex: _.length + 1,
      activeClipId: s
    });
    O((U) => [L, ...U]), p(
      `Generated ${F.length} deterministic mock preview take(s) (isMock=true).`
    );
  }, q = (h, L) => {
    x((U) => {
      const oe = U[0] ?? J?.[0] ?? null, le = U[1] ?? J?.[1] ?? null;
      let Z = h === "A" ? L : oe, ee = h === "B" ? L : le;
      if (Z && ee && Z === ee) {
        const Re = k.find(
          (Te) => Te.status === "succeeded" && Te.variantId !== L
        )?.variantId ?? null;
        h === "A" ? ee = Re : Z = Re;
      }
      return Z && ee && Z !== ee && c?.(Z, ee), [Z, ee];
    }), B(!0);
  }, Y = () => {
    const h = !G;
    B(h), h && J && c?.(J[0], J[1]);
  }, K = (h) => {
    const L = s ?? h.targetClipId;
    L && (W(h.takeId), g?.(L, h.takeId, {
      batchId: h.batchId,
      variantId: h.variantId,
      takeId: h.takeId,
      clipId: L,
      providerId: h.providerId,
      modelName: h.modelName,
      isMock: h.isMock,
      ...h.assetUri ? { assetUri: h.assetUri } : {}
    }));
  }, te = z.trim().length > 0 && F.length > 0;
  return /* @__PURE__ */ e.jsxs("aside", { className: "left-drawer", "data-testid": "workspace-ai-drawer", children: [
    /* @__PURE__ */ e.jsxs("section", { className: "panel-section", "data-testid": "extension-slot-ovs-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "panel-header", children: [
        /* @__PURE__ */ e.jsx("h2", { children: "AI Multi-Model Batch" }),
        /* @__PURE__ */ e.jsx("span", { className: "seam-pill", children: n.length > 0 ? `OVS-4 Active (${n.length})` : "OVS-4 Seam" })
      ] }),
      /* @__PURE__ */ e.jsx(
        "div",
        {
          className: "provider-chips",
          role: "group",
          "aria-label": "Select AI providers",
          "data-testid": "ai-provider-chips",
          children: a.map((h) => {
            const L = F.includes(h), U = b?.[h];
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: "provider-chip",
                "aria-pressed": L,
                "data-testid": `provider-chip-${h}`,
                "data-selected": L ? "true" : "false",
                onClick: () => f(h),
                style: {
                  cursor: "pointer",
                  borderColor: L ? "var(--accent-cyan)" : void 0,
                  background: L ? "rgba(56, 189, 248, 0.16)" : void 0,
                  color: L ? "var(--text-primary)" : "var(--text-secondary)"
                },
                children: [
                  ye[h],
                  U ? ` · ${U}` : ""
                ]
              },
              h
            );
          })
        }
      ),
      /* @__PURE__ */ e.jsxs(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            marginBottom: "10px"
          },
          children: [
            /* @__PURE__ */ e.jsx(
              "textarea",
              {
                "data-testid": "ai-prompt-input",
                "aria-label": "Generation prompt",
                placeholder: "Describe a shot to generate concurrently across selected models...",
                rows: 2,
                value: z,
                onChange: (h) => D(h.target.value),
                style: {
                  width: "100%",
                  resize: "vertical",
                  background: "#0a0c10",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "6px",
                  padding: "6px 8px",
                  fontSize: "12px",
                  fontFamily: "inherit"
                }
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  gap: "6px",
                  alignItems: "center",
                  justifyContent: "space-between"
                },
                children: [
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "aria-label": "Aspect ratio",
                      "data-testid": "ai-aspect-select",
                      value: m,
                      onChange: (h) => v(
                        h.target.value
                      ),
                      style: {
                        background: "var(--bg-elevated)",
                        color: "var(--text-primary)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "4px",
                        padding: "4px 6px",
                        fontSize: "11px"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("option", { value: "16:9", children: "16:9" }),
                        /* @__PURE__ */ e.jsx("option", { value: "9:16", children: "9:16" }),
                        /* @__PURE__ */ e.jsx("option", { value: "1:1", children: "1:1" }),
                        /* @__PURE__ */ e.jsx("option", { value: "4:5", children: "4:5" }),
                        /* @__PURE__ */ e.jsx("option", { value: "2.39:1", children: "2.39:1" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "aria-label": "Duration seconds",
                      "data-testid": "ai-duration-select",
                      value: I,
                      onChange: (h) => j(Number(h.target.value)),
                      style: {
                        background: "var(--bg-elevated)",
                        color: "var(--text-primary)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "4px",
                        padding: "4px 6px",
                        fontSize: "11px"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("option", { value: 4, children: "4s" }),
                        /* @__PURE__ */ e.jsx("option", { value: 6, children: "6s" }),
                        /* @__PURE__ */ e.jsx("option", { value: 8, children: "8s" }),
                        /* @__PURE__ */ e.jsx("option", { value: 10, children: "10s" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      "data-testid": "ai-launch-batch-btn",
                      disabled: !te,
                      onClick: V,
                      style: { flex: 1, padding: "5px 8px", fontSize: "11px" },
                      children: [
                        "Launch Batch (",
                        F.length,
                        ")"
                      ]
                    }
                  )
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "8px",
            gap: "6px"
          },
          children: [
            /* @__PURE__ */ e.jsxs("p", { className: "panel-subcopy", style: { margin: 0 }, children: [
              "Target clip: ",
              /* @__PURE__ */ e.jsx("code", { children: s ?? "none" })
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary",
                "data-testid": "ai-compare-toggle",
                "aria-pressed": G,
                disabled: !H,
                onClick: Y,
                style: { padding: "3px 8px", fontSize: "11px" },
                children: G ? "Hide A/B Compare" : "A/B Compare"
              }
            )
          ]
        }
      ),
      A ? /* @__PURE__ */ e.jsx(
        "p",
        {
          "data-testid": "ai-launch-notice",
          className: "panel-subcopy",
          style: {
            color: "var(--accent-cyan)",
            fontSize: "11px",
            marginBottom: "8px"
          },
          children: A
        }
      ) : null,
      G && H ? /* @__PURE__ */ e.jsxs(
        "section",
        {
          "data-testid": "ai-compare-panel",
          style: {
            background: "rgba(10, 12, 16, 0.78)",
            border: "1px solid var(--accent-cyan)",
            borderRadius: "8px",
            padding: "8px",
            marginBottom: "10px",
            fontSize: "11px"
          },
          children: [
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "6px"
                },
                children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "A/B Side-by-Side Compare" }),
                  /* @__PURE__ */ e.jsx("span", { className: "badge badge-tech", children: H.promptIdentical ? "Same Prompt" : "Different Prompt" })
                ]
              }
            ),
            H.mockWarning ? /* @__PURE__ */ e.jsx(
              "div",
              {
                "data-testid": "ai-compare-mock-warning",
                style: {
                  background: "rgba(251, 191, 36, 0.14)",
                  color: "var(--accent-amber)",
                  padding: "4px 6px",
                  borderRadius: "4px",
                  marginBottom: "6px"
                },
                children: H.mockWarning
              }
            ) : null,
            /* @__PURE__ */ e.jsx(
              "div",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "6px",
                  marginBottom: "6px"
                },
                children: [
                  { slot: "A", take: H.takeA },
                  { slot: "B", take: H.takeB }
                ].map(({ slot: h, take: L }) => /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    "data-testid": `ai-compare-slot-${h}`,
                    style: {
                      background: "var(--bg-elevated)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "6px",
                      padding: "6px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "3px"
                    },
                    children: [
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                          },
                          children: [
                            /* @__PURE__ */ e.jsxs("strong", { children: [
                              h,
                              ": ",
                              L.providerLabel
                            ] }),
                            L.isMock ? /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "badge",
                                style: {
                                  background: "rgba(251, 191, 36, 0.18)",
                                  color: "var(--accent-amber)"
                                },
                                children: "MOCK"
                              }
                            ) : /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "LIVE" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { style: { color: "var(--text-secondary)" }, children: L.modelName }),
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "Seed: ",
                        L.seed ?? "—"
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "Latency: ",
                        Ge(L.latencyMs),
                        H.fasterSide === h ? " (Faster)" : ""
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "Cost: ",
                        ze(L.costEstimateUsd),
                        H.cheaperSide === h ? " (Cheaper)" : ""
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        L.resolution,
                        " · ",
                        L.durationSeconds,
                        "s"
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary",
                          "data-testid": `ai-compare-promote-${h}`,
                          disabled: !(s ?? L.targetClipId),
                          onClick: () => K(L),
                          style: {
                            marginTop: "4px",
                            padding: "3px 6px",
                            fontSize: "10px"
                          },
                          children: [
                            "Promote ",
                            h,
                            " to Timeline"
                          ]
                        }
                      )
                    ]
                  },
                  h
                ))
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                "data-testid": "ai-compare-diff-summary",
                style: {
                  color: "var(--text-secondary)",
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "4px"
                },
                children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "Δ Latency:",
                    " ",
                    H.latencyDeltaMs !== null ? `${H.latencyDeltaMs > 0 ? "+" : ""}${H.latencyDeltaMs}ms` : "—"
                  ] }),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "Δ Cost:",
                    " ",
                    H.costDeltaUsd !== null ? `${H.costDeltaUsd > 0 ? "+" : ""}$${H.costDeltaUsd.toFixed(2)}` : "—"
                  ] }),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "Resolution:",
                    " ",
                    H.resolutionIdentical ? "Match" : "Differs"
                  ] })
                ]
              }
            )
          ]
        }
      ) : null,
      /* @__PURE__ */ e.jsx("div", { className: "batch-list", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: P.map((h) => {
        const L = k.filter((U) => U.batchId === h.id);
        return /* @__PURE__ */ e.jsxs("article", { className: "batch-card", "data-testid": `batch-card-${h.id}`, children: [
          /* @__PURE__ */ e.jsxs("div", { className: "batch-card-head", children: [
            /* @__PURE__ */ e.jsx("span", { className: "batch-id", children: h.id }),
            /* @__PURE__ */ e.jsx("span", { className: `status-pill status-${h.status}`, children: h.status })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "batch-prompt", children: h.prompt }),
          /* @__PURE__ */ e.jsx("div", { className: "variant-list", children: L.map((U) => {
            const oe = J?.[0] === U.variantId, le = J?.[1] === U.variantId, Z = U.status === "succeeded" && !!(s ?? U.targetClipId), ee = w === U.takeId;
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "variant-row",
                "data-testid": `take-card-${U.variantId}`,
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  padding: "6px"
                },
                children: [
                  /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "4px"
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "5px" }, children: [
                          /* @__PURE__ */ e.jsx("span", { className: "variant-provider", children: U.providerLabel }),
                          /* @__PURE__ */ e.jsx("span", { className: "variant-model", children: U.modelName })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "4px" }, children: [
                          U.isMock ? /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              "data-testid": `mock-badge-${U.variantId}`,
                              className: "badge",
                              style: {
                                background: "rgba(251, 191, 36, 0.18)",
                                color: "var(--accent-amber)"
                              },
                              children: "MOCK"
                            }
                          ) : null,
                          /* @__PURE__ */ e.jsx("span", { className: "variant-meta", children: U.status })
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "variant-meta",
                      style: {
                        display: "flex",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "6px",
                        fontSize: "10px"
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          "Seed: ",
                          U.seed ?? "—"
                        ] }),
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          Ge(U.latencyMs),
                          " ·",
                          " ",
                          ze(U.costEstimateUsd),
                          " ·",
                          " ",
                          U.resolution
                        ] })
                      ]
                    }
                  ),
                  U.error ? /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      "data-testid": `take-error-${U.variantId}`,
                      style: { color: "var(--accent-danger)", fontSize: "10px" },
                      children: U.error
                    }
                  ) : null,
                  U.status === "succeeded" ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        gap: "4px",
                        marginTop: "2px"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "take-mini-btn",
                            "data-testid": `select-compare-a-${U.variantId}`,
                            "aria-pressed": oe,
                            onClick: () => q("A", U.variantId),
                            children: oe ? "A ✓" : "Set A"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "take-mini-btn",
                            "data-testid": `select-compare-b-${U.variantId}`,
                            "aria-pressed": le,
                            onClick: () => q("B", U.variantId),
                            children: le ? "B ✓" : "Set B"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "take-mini-btn",
                            "data-testid": `promote-take-${U.variantId}`,
                            disabled: !Z,
                            onClick: () => K(U),
                            style: {
                              marginLeft: "auto",
                              borderColor: "var(--accent-emerald)",
                              color: "var(--accent-emerald)"
                            },
                            children: ee ? "Promoted ✓" : "Promote to Timeline"
                          }
                        )
                      ]
                    }
                  ) : null
                ]
              },
              U.variantId
            );
          }) })
        ] }, h.id);
      }) })
    ] }),
    o ? /* @__PURE__ */ e.jsx("div", { "data-testid": "extension-slot-ovs-10", children: o }) : /* @__PURE__ */ e.jsxs("section", { className: "panel-section", "data-testid": "extension-slot-ovs-10", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "panel-header", children: [
        /* @__PURE__ */ e.jsx("h2", { children: "After Effects / Motion" }),
        /* @__PURE__ */ e.jsx("span", { className: "seam-pill", children: M.length > 0 ? `OVS-10 Active (${M.length})` : "OVS-10 Slot" })
      ] }),
      M.length > 0 ? /* @__PURE__ */ e.jsx("ul", { className: "bin-list", children: M.map((h) => /* @__PURE__ */ e.jsxs("li", { className: "bin-item", children: [
        /* @__PURE__ */ e.jsx("span", { className: "bin-item-title", children: h.displayName }),
        /* @__PURE__ */ e.jsxs("span", { className: "bin-item-meta", children: [
          "v",
          h.version
        ] })
      ] }, h.id)) }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsxs("p", { className: "panel-subcopy", children: [
          "Reserved extension slot for ",
          /* @__PURE__ */ e.jsx("code", { children: "@ovs/ae-bridge" }),
          " comp roundtrip & motion templates."
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "provider-chips", children: Va.map((h) => /* @__PURE__ */ e.jsx("span", { className: "provider-chip", children: h }, h)) })
      ] })
    ] }),
    l && /* @__PURE__ */ e.jsxs("section", { className: "panel-section", "data-testid": "connector-registry-status", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "panel-header", children: [
        /* @__PURE__ */ e.jsx("h2", { children: "Connector Registry" }),
        /* @__PURE__ */ e.jsxs("span", { className: "count-pill", children: [
          l.summary.total,
          " Active"
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("ul", { className: "bin-list", children: l.connectors.map((h) => /* @__PURE__ */ e.jsxs(
        "li",
        {
          className: "bin-item",
          "data-testid": `registry-connector-${h.id}`,
          children: [
            /* @__PURE__ */ e.jsx("span", { className: "bin-item-title", children: h.displayName }),
            /* @__PURE__ */ e.jsx("span", { className: "bin-item-meta", children: h.health ? h.health.status : h.kind })
          ]
        },
        h.id
      )) })
    ] }),
    /* @__PURE__ */ e.jsxs("section", { className: "panel-section", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "panel-header", children: [
        /* @__PURE__ */ e.jsx("h2", { children: "Media & 3D LUT Bin" }),
        /* @__PURE__ */ e.jsxs("span", { className: "count-pill", children: [
          t.length,
          " LUT"
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("ul", { className: "bin-list", children: t.map((h) => /* @__PURE__ */ e.jsxs("li", { className: "bin-item", children: [
        /* @__PURE__ */ e.jsx("span", { className: "bin-item-title", children: h.title }),
        /* @__PURE__ */ e.jsxs("span", { className: "bin-item-meta", children: [
          h.size,
          "³ .cube"
        ] })
      ] }, h.id)) })
    ] })
  ] });
}
function rs(i) {
  switch (i) {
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
function os({
  project: i,
  tracks: t,
  playhead: a,
  selectedClipId: s,
  onSelectClip: n,
  onPromoteTake: r,
  onSplitAtPlayhead: o,
  onToggleTrackMute: l,
  onToggleTrackSolo: d,
  onToggleTrackLock: c,
  onRippleDeleteClip: g,
  onCloseTrackGaps: u,
  effectiveZoom: b,
  effectiveBeatSnap: R,
  snappedBeatLabel: C,
  onZoomStep: N,
  onToggleBeatSnapClick: T,
  onRangeScrubFrame: M,
  onRulerPointerDown: F,
  onRulerPointerMove: E,
  onRulerPointerUp: z,
  onRulerClick: D,
  rulerRef: m
}) {
  const v = i.settings.fps, I = st(i, 15), j = Math.min(
    100,
    Math.max(0, a.value / Math.max(1, I) * 100)
  ), _ = it(i), O = ja(I, v, b), G = ka(t, s), B = G?.clips.find((k) => k.id === s) ?? null, y = !!(o && B && G && !G.locked && ya(B, a, v)), x = G ?? t.find((k) => k.kind === "video") ?? t[0] ?? null, w = !!(u && x && !x.locked), W = !!(g && B && G && !G.locked), A = `${Math.round(b * 100)}%`, p = (k) => {
    const $ = Na(k.id, 44), J = $.length * 4, H = 20;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        "data-testid": `audio-waveform-${k.id}`,
        "aria-label": `Audio waveform for ${k.name}`,
        viewBox: `0 0 ${J} ${H}`,
        preserveAspectRatio: "none",
        style: {
          width: "100%",
          height: "16px",
          display: "block",
          opacity: 0.78,
          pointerEvents: "none"
        },
        children: $.map((f, V) => {
          const q = Math.max(2, f * (H - 2)), Y = (H - q) / 2;
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: V * 4 + 0.5,
              y: Y,
              width: 2.6,
              height: q,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.85)"
            },
            V
          );
        })
      }
    );
  }, P = (k) => {
    if (k.subtitleCues.length === 0) return null;
    const $ = k.timelineStart.value, J = Math.max(1, ke(k, v));
    return /* @__PURE__ */ e.jsx(
      "div",
      {
        "data-testid": `subtitle-cues-${k.id}`,
        style: {
          position: "relative",
          height: "18px",
          marginTop: "2px"
        },
        children: k.subtitleCues.map((H) => {
          const f = Math.max(0, H.range.startTime.value - $), V = Math.min(96, f / J * 100), q = Math.max(
            6,
            Math.min(100 - V, H.range.duration.value / J * 100)
          );
          return /* @__PURE__ */ e.jsx(
            "span",
            {
              "data-testid": `subtitle-cue-${H.id}`,
              title: `${se(H.range.startTime)} — ${H.text}`,
              style: {
                position: "absolute",
                left: `${V}%`,
                width: `${q}%`,
                top: 0,
                bottom: 0,
                padding: "1px 4px",
                fontSize: "10px",
                lineHeight: "15px",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                borderRadius: "3px",
                background: "rgba(251, 191, 36, 0.25)",
                border: "1px solid rgba(251, 191, 36, 0.55)",
                color: "#fef3c7"
              },
              children: H.text
            },
            H.id
          );
        })
      }
    );
  }, X = (k, $) => {
    const J = Math.max(1, ke($, v)), H = $.timelineStart.value / Math.max(1, I) * 100, f = Math.max(
      4,
      J / Math.max(1, I) * 100
    ), V = $.id === s, q = $.takes.find((K) => K.id === $.activeTakeId) ?? $.takes.find((K) => K.status === "active") ?? null, Y = ($.sourceRange.duration.value / Math.max(1, $.sourceRange.duration.rate)).toFixed(1);
    return /* @__PURE__ */ e.jsxs(
      "div",
      {
        "data-testid": `timeline-clip-${$.id}`,
        role: "button",
        tabIndex: 0,
        "aria-selected": V,
        "aria-label": `${$.name} on ${k.name}`,
        className: `timeline-clip ${rs(k.kind)} ${V ? "clip-selected" : ""}`,
        style: {
          left: `${H}%`,
          width: `${f}%`,
          opacity: k.muted ? 0.45 : 1
        },
        onClick: () => n($.id),
        onKeyDown: (K) => {
          K.target === K.currentTarget && (K.key === "Enter" || K.key === " ") && (K.preventDefault(), n($.id));
        },
        children: [
          /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: $.name }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }, children: [
              /* @__PURE__ */ e.jsxs(
                "span",
                {
                  style: {
                    fontSize: "9px",
                    opacity: 0.8,
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
                  },
                  children: [
                    Y,
                    "s"
                  ]
                }
              ),
              q && /* @__PURE__ */ e.jsx(
                "span",
                {
                  "data-testid": `clip-active-take-${$.id}`,
                  className: "clip-take-badge",
                  style: {
                    background: "rgba(52, 211, 153, 0.25)",
                    color: "#6ee7b7"
                  },
                  children: q.providerId
                }
              ),
              $.takes.length > 1 && /* @__PURE__ */ e.jsxs("span", { className: "clip-take-badge", children: [
                $.takes.length,
                " takes"
              ] })
            ] })
          ] }),
          k.kind === "audio" && p($),
          $.beatMarkers.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "beat-marker-strip", "aria-label": "Audio beat markers", children: $.beatMarkers.map((K) => {
            const te = K.time.value / Math.max(1, J) * 100;
            return /* @__PURE__ */ e.jsx(
              "span",
              {
                "data-testid": `beat-tick-${K.id}`,
                className: `beat-tick ${K.isDownbeat ? "beat-downbeat" : ""}`,
                style: { left: `${te}%` },
                title: `Bar ${K.barIndex + 1} Beat ${K.beatIndex + 1}`
              },
              K.id
            );
          }) }),
          k.kind === "subtitle" && P($),
          $.takes.length > 0 && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "take-switch-row",
              "data-testid": `take-promoter-row-${$.id}`,
              children: $.takes.map((K) => {
                const te = K.status === "active" || $.activeTakeId === K.id, h = k.locked || !r;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    "data-testid": `take-promoter-btn-${K.id}`,
                    "aria-pressed": te,
                    disabled: h,
                    title: k.locked ? "Track is locked" : te ? `Active take: ${K.label}` : `Promote ${K.label}`,
                    className: `take-mini-btn ${te ? "take-mini-active" : ""}`,
                    onClick: (L) => {
                      L.stopPropagation(), !h && r && r($.id, K.id);
                    },
                    children: te ? `★ ${K.providerId}` : K.providerId
                  },
                  K.id
                );
              })
            }
          )
        ]
      },
      $.id
    );
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "timeline-dock", "data-testid": "workspace-timeline", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "timeline-toolbar", style: { flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ e.jsxs("div", { className: "timeline-toolbar-left", style: { flexWrap: "wrap", gap: "8px" }, children: [
        /* @__PURE__ */ e.jsx("h2", { children: "Multi-Track NLE Timeline" }),
        /* @__PURE__ */ e.jsx("span", { className: "seam-pill", children: "OVS-3 Engine" }),
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            "data-testid": "timeline-zoom-controls",
            style: { display: "inline-flex", alignItems: "center", gap: "4px" },
            children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  "data-testid": "timeline-zoom-out",
                  className: "btn btn-secondary",
                  style: { padding: "2px 7px", fontSize: "11px" },
                  disabled: b <= tt,
                  "aria-label": "Zoom out timeline",
                  onClick: () => N("out"),
                  children: "−"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "span",
                {
                  "data-testid": "timeline-zoom-label",
                  className: "count-pill",
                  style: { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" },
                  children: [
                    Math.round(b * 100),
                    "%"
                  ]
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  "data-testid": "timeline-zoom-in",
                  className: "btn btn-secondary",
                  style: { padding: "2px 7px", fontSize: "11px" },
                  disabled: b >= at,
                  "aria-label": "Zoom in timeline",
                  onClick: () => N("in"),
                  children: "+"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            "data-testid": "timeline-beat-snap-toggle",
            "aria-pressed": R,
            className: "btn btn-secondary",
            style: {
              padding: "3px 8px",
              fontSize: "11px",
              borderColor: R ? "var(--accent-emerald)" : void 0,
              color: R ? "var(--accent-emerald)" : void 0,
              background: R ? "rgba(52, 211, 153, 0.14)" : void 0
            },
            onClick: T,
            children: [
              "Beat Snap: ",
              R ? "ON" : "OFF"
            ]
          }
        ),
        C && /* @__PURE__ */ e.jsxs(
          "span",
          {
            "data-testid": "timeline-snap-indicator",
            className: "badge badge-ok",
            children: [
              "Snapped ",
              C
            ]
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            "data-testid": "timeline-split-btn",
            className: "btn btn-secondary",
            style: { padding: "3px 8px", fontSize: "11px" },
            disabled: !y,
            title: y ? "Split selected clip at playhead" : "Select an unlocked clip spanning the playhead to split",
            onClick: () => {
              y && B && o && o(B.id);
            },
            children: "Split at Playhead"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            "data-testid": "timeline-close-gaps-btn",
            className: "btn btn-secondary",
            style: { padding: "3px 8px", fontSize: "11px" },
            disabled: !w,
            title: x ? `Close gaps on ${x.name}` : "No target track",
            onClick: () => {
              w && x && u && u(x.id);
            },
            children: "Close Gaps"
          }
        ),
        g && /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            "data-testid": "timeline-ripple-delete-btn",
            className: "btn btn-secondary",
            style: {
              padding: "3px 8px",
              fontSize: "11px",
              color: W ? "var(--accent-danger)" : void 0
            },
            disabled: !W,
            onClick: () => {
              W && B && g(B.id);
            },
            children: "Ripple Delete"
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "timeline-toolbar-right", children: /* @__PURE__ */ e.jsxs("label", { className: "scrub-control", children: [
        /* @__PURE__ */ e.jsxs("span", { children: [
          "Playhead (",
          se(a),
          ")"
        ] }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            "data-testid": "timeline-scrub-range",
            type: "range",
            min: 0,
            max: I,
            step: 1,
            value: a.value,
            onChange: (k) => M(Number(k.target.value))
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "timeline-tracks", style: { overflowX: "auto" }, children: /* @__PURE__ */ e.jsxs(
      "div",
      {
        style: {
          minWidth: "100%",
          width: b > 1 ? `calc(200px + ${A})` : "100%"
        },
        children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "track-row",
              style: {
                minHeight: "28px",
                background: "#0b0e15",
                position: "sticky",
                top: 0,
                zIndex: 8
              },
              children: [
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "track-header",
                    style: {
                      padding: "4px 12px",
                      fontSize: "10px",
                      color: "var(--text-secondary)",
                      fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
                    },
                    children: [
                      "TIMECODE · ",
                      v,
                      " FPS"
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: m,
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "Timeline playhead ruler",
                    "aria-valuemin": 0,
                    "aria-valuemax": I,
                    "aria-valuenow": a.value,
                    tabIndex: 0,
                    className: "track-lane",
                    style: {
                      minHeight: "28px",
                      cursor: "ew-resize",
                      userSelect: "none",
                      background: "#0b0e15"
                    },
                    onPointerDown: F,
                    onPointerMove: E,
                    onPointerUp: z,
                    onPointerCancel: z,
                    onClick: D,
                    children: [
                      O.map((k) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          style: {
                            position: "absolute",
                            left: `${k.pct}%`,
                            bottom: 0,
                            height: k.isMajor ? "12px" : "6px",
                            borderLeft: k.isMajor ? "1px solid rgba(152, 164, 190, 0.55)" : "1px solid rgba(152, 164, 190, 0.22)",
                            pointerEvents: "none"
                          },
                          children: k.isMajor && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              style: {
                                position: "absolute",
                                top: "-13px",
                                left: "3px",
                                fontSize: "9px",
                                color: "var(--text-secondary)",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                                whiteSpace: "nowrap"
                              },
                              children: k.label
                            }
                          )
                        },
                        k.frame
                      )),
                      _.map((k) => {
                        const $ = Math.min(
                          100,
                          k.frame / Math.max(1, I) * 100
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            "data-testid": `ruler-beat-${k.id}`,
                            title: `Beat Bar ${k.barIndex + 1}.${k.beatIndex + 1} (frame ${k.frame})`,
                            style: {
                              position: "absolute",
                              left: `${$}%`,
                              bottom: "1px",
                              width: "5px",
                              height: "5px",
                              transform: "translateX(-50%) rotate(45deg)",
                              background: k.isDownbeat ? "var(--accent-amber)" : "var(--accent-emerald)",
                              opacity: R ? 0.95 : 0.4,
                              pointerEvents: "none"
                            }
                          },
                          `ruler-beat-${k.id}`
                        );
                      }),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          "data-testid": "timeline-playhead-handle",
                          style: {
                            position: "absolute",
                            left: `${j}%`,
                            top: "2px",
                            transform: "translateX(-50%)",
                            width: "10px",
                            height: "10px",
                            borderRadius: "2px 2px 5px 5px",
                            background: "var(--accent-amber)",
                            pointerEvents: "none",
                            zIndex: 9
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "playhead-line",
                          style: { left: `${j}%` },
                          "aria-hidden": "true"
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          t.map((k) => /* @__PURE__ */ e.jsxs(
            "div",
            {
              "data-testid": `track-row-${k.id}`,
              className: "track-row",
              style: { opacity: k.locked ? 0.85 : 1 },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "track-header", children: [
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "4px" }, children: [
                    /* @__PURE__ */ e.jsx("span", { className: "track-name", children: k.name }),
                    k.locked && /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        "data-testid": `track-locked-badge-${k.id}`,
                        style: {
                          fontSize: "9px",
                          color: "var(--accent-amber)",
                          fontWeight: 700
                        },
                        children: "LOCKED"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "track-controls", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "track-kind", children: k.kind }),
                    /* @__PURE__ */ e.jsxs("div", { style: { display: "inline-flex", gap: "3px" }, children: [
                      l && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `track-mute-${k.id}`,
                          "aria-pressed": k.muted,
                          className: `mute-btn ${k.muted ? "mute-active" : ""}`,
                          onClick: () => l(k.id),
                          children: "M"
                        }
                      ),
                      d && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `track-solo-${k.id}`,
                          "aria-pressed": k.solo,
                          className: "mute-btn",
                          style: k.solo ? {
                            background: "rgba(251, 191, 36, 0.2)",
                            color: "var(--accent-amber)",
                            borderColor: "var(--accent-amber)"
                          } : void 0,
                          onClick: () => d(k.id),
                          children: "S"
                        }
                      ),
                      c && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `track-lock-${k.id}`,
                          "aria-pressed": k.locked,
                          className: "mute-btn",
                          style: k.locked ? {
                            background: "rgba(56, 189, 248, 0.2)",
                            color: "var(--accent-cyan)",
                            borderColor: "var(--accent-cyan)"
                          } : void 0,
                          onClick: () => c(k.id),
                          children: "L"
                        }
                      )
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "track-lane", children: [
                  R && _.filter(($) => $.isDownbeat).map(($) => {
                    const J = Math.min(
                      100,
                      $.frame / Math.max(1, I) * 100
                    );
                    return /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        "aria-hidden": "true",
                        style: {
                          position: "absolute",
                          left: `${J}%`,
                          top: 0,
                          bottom: 0,
                          width: "1px",
                          background: "rgba(52, 211, 153, 0.14)",
                          pointerEvents: "none"
                        }
                      },
                      `grid-${k.id}-${$.id}`
                    );
                  }),
                  /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "playhead-line",
                      style: { left: `${j}%` },
                      "aria-hidden": "true"
                    }
                  ),
                  k.clips.map(($) => X(k, $))
                ] })
              ]
            },
            k.id
          ))
        ]
      }
    ) })
  ] });
}
function ls(i) {
  const {
    project: t,
    onScrubPlayhead: a,
    beatSnapEnabled: s,
    onToggleBeatSnap: n,
    beatSnapThresholdFrames: r = je,
    zoomLevel: o,
    onZoomChange: l
  } = i, [d, c] = S.useState(1), [g, u] = S.useState(!0), [b, R] = S.useState(!1), [C, N] = S.useState(null), T = S.useRef(null), M = S.useRef(!1), F = o ?? d, E = s ?? g, z = st(t, 15), D = (x, w, W) => {
    N(
      x && W ? `Bar ${W.barIndex + 1}·B${W.beatIndex + 1}` : null
    ), a(w);
  }, m = (x) => {
    const w = Ca(
      t,
      x,
      z,
      E,
      r
    );
    D(w.snapped, w.time, w.beat);
  }, v = (x) => {
    const w = Q(
      Math.max(0, Math.round(x)),
      t.settings.fps
    );
    if (!E) {
      D(!1, w, null);
      return;
    }
    const W = nt(t, w, r);
    D(W.snapped, W.time, W.beat);
  }, I = (x, w) => {
    const W = w.getBoundingClientRect();
    return W.width <= 0 ? 0 : (x - W.left) / W.width;
  }, j = (x) => {
    if (M.current = !0, R(!0), typeof x.currentTarget.setPointerCapture == "function")
      try {
        x.currentTarget.setPointerCapture(x.pointerId);
      } catch {
      }
    m(
      I(x.clientX, x.currentTarget)
    );
  }, _ = (x) => {
    b && m(
      I(x.clientX, x.currentTarget)
    );
  }, O = (x) => {
    if (b && (R(!1), typeof x.currentTarget.releasePointerCapture == "function"))
      try {
        x.currentTarget.releasePointerCapture(x.pointerId);
      } catch {
      }
  }, G = (x) => {
    if (M.current) {
      M.current = !1;
      return;
    }
    m(
      I(x.clientX, x.currentTarget)
    );
  }, B = (x) => {
    const w = Sa(F, x);
    l ? l(w) : c(w);
  }, y = () => {
    const x = !E;
    x || N(null), n ? n(x) : u(x);
  };
  return /* @__PURE__ */ e.jsx(
    os,
    {
      ...i,
      effectiveZoom: F,
      effectiveBeatSnap: E,
      snappedBeatLabel: C,
      onZoomStep: B,
      onToggleBeatSnapClick: y,
      onRulerScrubFraction: m,
      onRangeScrubFrame: v,
      onRulerPointerDown: j,
      onRulerPointerMove: _,
      onRulerPointerUp: O,
      onRulerClick: G,
      rulerRef: T
    }
  );
}
function ds({
  store: i,
  snapshot: t,
  activeClip: a,
  activeGraph: s,
  inspectorTab: n,
  registeredAiConnectors: r,
  registeredDccConnectors: o,
  audioQc: l,
  syncQc: d,
  onSelectInspectorTab: c,
  onUpdateColorGrade: g,
  onUpdateLut3d: u,
  onToggleNodeEnabled: b,
  onOpenExportModal: R
}) {
  const {
    project: C,
    connectorDiagnostics: N,
    aiVariantTelemetry: T,
    aiProviderHealth: M,
    aeHostDiagnostics: F,
    aeSelectedTemplateId: E,
    aeParamValues: z,
    aePluginGuard: D,
    aeLastProvenance: m,
    aeIsRendering: v,
    aeRenderProgress: I
  } = t;
  return /* @__PURE__ */ e.jsxs("div", { className: "stage-finishing", "data-testid": "stage-finishing", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "qc-badge-strip", "data-testid": "finishing-qc-strip", children: [
      /* @__PURE__ */ e.jsxs(
        "span",
        {
          className: `badge ${l.status === "ready" ? "badge-ok" : "badge-error"}`,
          "data-testid": "finishing-audio-qc-badge",
          children: [
            "Audio QC: ",
            l.targetLufs,
            " LUFS / <= ",
            l.truePeakLimitDbtp.toFixed(1),
            " dBTP ·",
            " ",
            l.sampleRateHz / 1e3,
            " kHz",
            l.duckingEnabled ? ` · Duck ${l.attenuationDb} dB` : ""
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs(
        "span",
        {
          className: `badge ${d.withinOneFrame ? "badge-ok" : "badge-error"}`,
          "data-testid": "finishing-sync-qc-badge",
          children: [
            "Sync QC: <= 1 Frame (",
            d.measuredDriftMs,
            "ms / ",
            d.maxAllowedDriftMs,
            "ms @",
            " ",
            d.fps,
            "fps) · ",
            d.beatLockedCutCount,
            " Beat Anchors"
          ]
        }
      ),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn btn-secondary btn-compact",
          "data-testid": "finishing-quick-export-btn",
          onClick: R,
          children: "Export MP4 / OTIO / FCPXML"
        }
      )
    ] }),
    /* @__PURE__ */ e.jsxs("main", { className: "workbench-body", children: [
      /* @__PURE__ */ e.jsx(
        ns,
        {
          batches: C.generationBatches,
          luts: C.luts,
          availableProviders: Ra,
          activeClipId: C.selectedClipId ?? null,
          registeredAiConnectors: r,
          variantTelemetry: T,
          providerHealth: M,
          onSubmitBatch: (j, _) => {
            i.submitAiGenerationBatch(j, _);
          },
          onPromoteTake: (j, _) => {
            i.promoteTake(j, _);
          },
          dccBridgeSlot: {
            registeredConnectors: o,
            activeClipId: C.selectedClipId ?? null
          },
          aeMotionPanel: /* @__PURE__ */ e.jsx(
            is,
            {
              activeClip: a,
              hostDiagnostics: F,
              templates: me,
              selectedTemplateId: E,
              paramValues: z,
              pluginGuard: D,
              lastProvenance: m,
              isRendering: v,
              renderProgress: I,
              onSelectTemplate: (j) => i.selectAeTemplate(j),
              onChangeParam: (j, _) => i.setAeParamValue(j, _),
              onTriggerRender: (j, _, O) => {
                const G = a?.id ?? C.selectedClipId;
                G && i.renderAeMotionLayer(G, j, {
                  preferredMode: _,
                  params: O
                });
              },
              onRefreshHostDiagnostics: () => {
                i.checkConnectorHealth();
              }
            }
          ),
          connectorDiagnostics: N
        }
      ),
      /* @__PURE__ */ e.jsx(
        ot,
        {
          activeClip: a,
          activeGraph: s,
          luts: C.luts,
          playhead: C.playhead,
          inspectorTab: n,
          capability: Je,
          onSelectInspectorTab: c,
          onUpdateColorGrade: g,
          onUpdateLut3d: u,
          onToggleNodeEnabled: b
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(
      ls,
      {
        project: C,
        tracks: C.tracks,
        playhead: C.playhead,
        selectedClipId: C.selectedClipId ?? null,
        onSelectClip: (j) => i.selectClip(j),
        onScrubPlayhead: (j) => i.scrubPlayhead(j),
        onPromoteTake: (j, _) => i.promoteTake(j, _),
        onSplitAtPlayhead: (j) => i.splitClipAtPlayhead(j),
        onToggleTrackMute: (j) => i.toggleTrackMute(j),
        onToggleTrackSolo: (j) => i.toggleTrackSolo(j),
        onToggleTrackLock: (j) => i.toggleTrackLock(j),
        onMoveClip: (j, _, O, G) => i.moveClip(j, _, O, G),
        onTrimClip: (j, _, O) => i.trimClip(j, _, O),
        onRippleDeleteClip: (j) => i.rippleDeleteClip(j),
        onCloseTrackGaps: (j) => i.closeTrackGaps(j),
        onUpsertSubtitleCue: (j, _, O) => i.upsertSubtitleCue(j, _, O),
        onDeleteSubtitleCue: (j, _, O) => i.deleteSubtitleCue(j, _, O)
      }
    )
  ] });
}
const cs = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function us({
  project: i,
  open: t,
  initialFormat: a = "otio",
  manifests: s = i.exportManifests,
  outputDir: n = ".work/renders",
  provider: r,
  onClose: o,
  onPlanExport: l
}) {
  const [d, c] = S.useState(a), [g, u] = S.useState(!0), [b, R] = S.useState(!0), [C, N] = S.useState(
    "relative"
  ), [T, M] = S.useState("h264_videotoolbox"), [F, E] = S.useState(!1), z = T === "prores_ks" && F, D = S.useMemo(
    () => pe(i, d, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: b, mediaPathMode: C },
      localRender: {
        videoCodec: T,
        container: T === "prores_ks" ? "mov" : "mp4",
        audioCodec: T === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${i.id}-rev${i.revision}.${T === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: z ? "straight" : "none",
      outputDir: n,
      provider: r
    }),
    [
      i,
      d,
      g,
      b,
      C,
      T,
      z,
      n,
      r
    ]
  );
  return t ? /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "export-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Export & Conform Interop Preview",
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
                      "Export & Conform — ",
                      i.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                      i.settings.width,
                      "x",
                      i.settings.height,
                      " ·",
                      " ",
                      i.settings.fps,
                      " fps · Rev ",
                      i.revision,
                      " ·",
                      " ",
                      s.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${D.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: D.validationValid ? "Validated" : "Validation Failed"
                      }
                    ),
                    o && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: o,
                        "aria-label": "Close export modal",
                        children: "Close"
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
                "aria-label": "Export target format",
                style: { display: "flex", gap: 8, flexWrap: "wrap" },
                children: Ye.map((m) => {
                  const v = m.format === d;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": v,
                      className: `btn ${v ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => c(m.format),
                      children: m.label
                    },
                    m.format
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
                  d === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: g,
                        onChange: (m) => u(m.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  d === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: b,
                          onChange: (m) => R(m.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: C,
                          onChange: (m) => N(
                            m.target.value === "absolute" ? "absolute" : "relative"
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
                  d === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: T,
                          onChange: (m) => M(
                            m.target.value
                          ),
                          children: cs.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.value, children: m.label }, m.value))
                        }
                      )
                    ] }),
                    T === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: F,
                          onChange: (m) => E(m.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              D.metrics.map((m) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                m.label,
                ": ",
                m.value
              ] }, m.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                D.fileName
              ] })
            ] }),
            D.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: D.warnings.map((m, v) => /* @__PURE__ */ e.jsx("div", { children: m }, v))
              }
            ),
            D.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: D.validationIssues.map((m, v) => /* @__PURE__ */ e.jsx("div", { children: m }, v))
              }
            ),
            /* @__PURE__ */ e.jsx(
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
                children: D.content
              }
            ),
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
                  /* @__PURE__ */ e.jsxs("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                    D.title,
                    " (",
                    D.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: l && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !D.validationValid,
                      onClick: () => l(d),
                      children: [
                        "Queue ",
                        d.toUpperCase(),
                        " Export"
                      ]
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
function We({
  store: i,
  hostAdapter: t,
  initialStage: a,
  initialExportModalOpen: s = !1,
  initialTheme: n = "dark"
} = {}) {
  const r = S.useMemo(
    () => i ?? new Qa(void 0, {
      initialStage: a ?? "one_click"
    }),
    [i, a]
  ), [o, l] = S.useState(
    a ?? null
  ), [d, c] = S.useState(
    () => r.getSnapshot()
  ), [g, u] = S.useState("color-wheels"), [b, R] = S.useState(
    s
  ), [C, N] = S.useState("otio"), [T, M] = S.useState(n), [F, E] = S.useState(!1), [z, D] = S.useState(null);
  S.useEffect(() => (c(r.getSnapshot()), r.subscribe(() => {
    c(r.getSnapshot());
  })), [r]), S.useEffect(() => {
    if (!t) return;
    const p = t.subscribeProjectSync((X) => {
      r.applyExternalProjectDocument(X);
    }), P = t.onThemeChange((X) => {
      M(X);
    });
    return () => {
      p(), P();
    };
  }, [t, r]);
  const m = o ?? d.activeStage, v = (p) => {
    l(null), r.setStage(p);
  }, { project: I, connectorDiagnostics: j, aeHostDiagnostics: _ } = d, O = Ne(I), G = I.nodeGraphs.find((p) => p.id === O?.nodeGraphId) ?? I.nodeGraphs[0] ?? null, B = r.connectorRegistry.list(), y = B.filter(
    (p) => p.kind === "ai-provider"
  ), x = B.filter(
    (p) => p.kind === "dcc-bridge"
  ), w = _.activeTier === "local_aerender" ? "AE Tier 1 Local" : _.activeTier === "remote_ae_node" ? "AE Tier 4 Remote" : _.activeTier === "ai_vfx_and_ffmpeg" ? "AE Tier 3 AI VFX" : "AE Tier 2 Native Motion", W = (p) => {
    p && N(p), R(!0);
  }, A = (p) => {
    r.planExport(p);
    const P = r.getSnapshot().lastExportPreview;
    if (t && P) {
      const X = typeof TextEncoder < "u" ? new TextEncoder() : null;
      t.saveExportArtifact({
        suggestedName: P.fileName,
        mimeType: P.mimeType,
        ...X ? { bytes: X.encode(P.content) } : {}
      });
    }
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: `workbench-root workbench-stage-${m}`,
      "data-theme": T,
      "data-host-kind": t?.hostKind ?? "web-standalone",
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ e.jsx(
          Ya,
          {
            project: I,
            manifests: I.exportManifests,
            canUndo: d.canUndo,
            canRedo: d.canRedo,
            lastActionLabel: d.lastActionLabel,
            invariantsValid: d.invariants.valid,
            exportStatusMessage: d.exportStatusMessage,
            connectorCount: j.summary.total,
            aeActiveTierLabel: w,
            exportModalOpen: b,
            onOpenExportModal: W,
            onUndo: () => r.undo(),
            onRedo: () => r.redo(),
            onPlanExport: A
          }
        ),
        /* @__PURE__ */ e.jsx(
          Za,
          {
            activeStage: m,
            engineStatus: d.progressiveEngineStatus,
            onSelectStage: v
          }
        ),
        m === "one_click" && /* @__PURE__ */ e.jsx(
          es,
          {
            project: I,
            luts: I.luts,
            lastCompiledReferencePack: d.lastCompiledReferencePack,
            isGenerating: F,
            statusMessage: z,
            onLoadBrandReplication: (p, P) => {
              const X = r.loadReferenceVideoBreakdown(p, P);
              D(
                `Loaded ${P.targetBrandName} reference (${X.shotCount} shots, ${p.estimatedBpm} BPM, ${P.targetLufs} LUFS).`
              );
            },
            onGenerateRoughCut: (p) => {
              E(!0), l(null), r.runOneClickRoughCut(p).then((P) => {
                D(P.message);
              }).finally(() => {
                E(!1);
              });
            }
          }
        ),
        m === "rough_cut" && /* @__PURE__ */ e.jsx(
          ss,
          {
            project: I,
            lastCompiledReferencePack: d.lastCompiledReferencePack,
            lastBeatSnapReport: d.lastBeatSnapReport,
            audioQc: d.audioQc,
            syncQc: d.syncQc,
            botProposals: d.botProposals,
            onSelectClip: (p) => r.selectClip(p),
            onRegenerateSelectedShot: (p) => {
              r.regenerateSelectedShotWithLocks(p);
            },
            onSnapCutsToBeats: () => {
              r.snapCutsToBeats();
            },
            onPromoteTake: (p, P) => {
              r.promoteTake(p, P);
            },
            onUpdateSubtitleCue: (p, P, X) => {
              r.upsertSubtitleCue(p, P, X);
            },
            onGoToFinishing: () => v("finishing")
          }
        ),
        m === "finishing" && /* @__PURE__ */ e.jsx(
          ds,
          {
            store: r,
            snapshot: d,
            activeClip: O,
            activeGraph: G,
            inspectorTab: g,
            registeredAiConnectors: y,
            registeredDccConnectors: x,
            audioQc: d.audioQc,
            syncQc: d.syncQc,
            onSelectInspectorTab: u,
            onUpdateColorGrade: (p, P, X) => r.updateColorGrade(p, P, X),
            onUpdateLut3d: (p, P, X, k) => r.updateLut3d(p, P, X, k),
            onToggleNodeEnabled: (p, P, X) => r.toggleNodeEnabled(p, P, X),
            onOpenExportModal: () => W()
          }
        ),
        /* @__PURE__ */ e.jsx(
          us,
          {
            project: I,
            open: b,
            initialFormat: C,
            manifests: I.exportManifests,
            provider: r.exportProvider,
            onClose: () => R(!1),
            onPlanExport: A
          }
        )
      ]
    }
  );
}
const gs = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "af9a1674c984e3dd8b6fb84794d6d5798359f022",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: yt
});
function bs(i, t) {
  const a = lt.createRoot(i);
  return a.render(Ie.createElement(We, t)), {
    rerender(s) {
      a.render(Ie.createElement(We, s));
    },
    unmount() {
      a.unmount();
    }
  };
}
export {
  yt as OVS_CORE_SCHEMA_VERSION,
  bt as ProjectDocumentSchema,
  gs as VENDOR_PROVENANCE,
  Ua as WORKBENCH_STAGES,
  We as WorkbenchApp,
  Qa as WorkbenchStore,
  gt as createInitialProject,
  Q as createRationalTime,
  ne as createTimeRange,
  bs as mountWorkbenchUi,
  pt as toBridgeV1Snapshot,
  Me as validateProjectInvariants
};
