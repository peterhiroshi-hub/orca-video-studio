/* Bundled offline from IcestoneTech/video-studio-core@5aaa1ef24f3c4d240f9bede0fcf4a3fe22d3bcd8 (@ovs/workbench-ui) */
import { r as P, j as H, c as Fs, R as no } from "./react-vendor.js";
import { h as ae, i as D, X as Ro, w as _o, az as Us, y as Gs, aA as Hs, aB as Zs, t as Ke, v as ro, n as Vs, o as zs, aC as Ws, aD as Ks, aE as qs, aF as Qs, M as Xs, MathExplainerSceneSchema as Ys, e as Js, d as ei, aG as ti, a6 as X, ag as oi, aH as si, aI as ii, aJ as ai, aK as ni, a as ri, aL as li, aM as ci, aN as di, aO as ui, ab as lo, ax as pi, ae as hi, aP as mi, at as Pt, aQ as gi, aR as fi, aa as vi, aS as bi, aT as co, aU as yi, aV as ft, aW as ki, aX as Ii, aY as Pi, aZ as Si, a_ as St, ac as Ne, a$ as vt, b0 as xi, b1 as uo, b2 as Ci, ai as Ri, ad as _i, b3 as Ti, b4 as Mi, b5 as Bi, b6 as Ei, b7 as Ai, b8 as po, as as Ni, b9 as qe, O as wi } from "./core-schema.js";
import { ba as un, bb as pn, bc as hn, bd as mn, be as gn, $ as fn, bf as vn, bg as bn, ao as yn, bh as kn, bi as In, MATH_EXPLAINER_TEMPLATES as Pn, MATH_EXPLAINER_TEMPLATE_IDS as Sn, E as xn, bj as Cn, bk as Rn, bl as _n, bm as Tn, bn as Mn, bo as Bn, ay as En, bp as An, bq as Nn, c as wn, br as $n, bs as Dn, bt as On, bu as Ln, bv as jn, bw as Fn, bx as Un, by as Gn, aj as Hn, bz as Zn, bA as Vn, bB as zn, J as Wn, bC as Kn, bD as qn, an as Qn, a2 as Xn } from "./core-schema.js";
import { D as $i, o as Di, q as Oi, v as Li, s as ji, t as Fi, u as Ui, w as Gi, x as Hi, A as Zi, B as Vi, y as zi, z as Wi, E as Ki, F as To, G as Ct, T as Ae, H as Mo, I as qi, J as ho, K as mo, L as Qi, O as Xe, Q as go, R as fo, S as vo, U as bo, V as Xi, X as Yi, Y as Ji, Z as ea, _ as ta, $ as oa, a0 as sa, a1 as bt, a2 as yo, a3 as ia, a4 as aa, a5 as na, a6 as ra, a7 as la, a8 as ca, C as da, b as ua, d as pa, m as ha } from "./ovs-engines.js";
import { n as Jn, a9 as er, M as tr, P as or, l as sr, aa as ir, ab as ar, ac as nr } from "./ovs-engines.js";
import { r as ma, p as ga, b as xt, I as fa, W as Bo, B as yt, D as Qe, s as ko, f as Ue, c as va, a as ba, e as ya, u as ka, d as Ia, i as Pa, A as Sa, P as xa, O as Ca, G as Ra, S as _a, g as Ta, h as kt, j as Ma, k as Ba, F as Ea, l as Aa, M as Na, E as wa, m as $a, n as Da, T as Oa, o as Ye } from "./workbench-components.js";
import { q as lr, t as cr } from "./workbench-components.js";
const Io = "ovs.webgpu-compositor", Po = "ovs.export-interop", So = $i.id, Rt = {
  serializeProjectToOtio: Ui,
  validateOtioDocument: Fi,
  exportProjectToFcpxml: ji,
  validateFcpxmlDocument: Li,
  createDefaultLocalRenderSpec: Oi,
  planFfmpegRender: Di
}, La = [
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
function xo(y) {
  const e = y.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = La.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", l = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Ki;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: l,
    notice: c,
    coveredCapabilities: a
  };
}
function ja() {
  return {
    manifest: {
      id: Io,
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
      const y = Date.now(), e = await ga(), o = Math.max(0, Date.now() - y);
      return {
        connectorId: Io,
        status: e.supported && e.backend === "webgpu" ? "ready" : "degraded",
        latencyMs: o,
        checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
        diagnostics: {
          backend: e.backend,
          supported: e.supported,
          adapterLabel: e.adapterLabel
        },
        remediationHints: e.supported && e.backend === "webgpu" ? [] : [
          "Hardware WebGPU adapter unavailable in current runtime; Canvas2D fallback is active."
        ]
      };
    },
    async invoke(y) {
      return ma(y);
    }
  };
}
function Fa(y = Rt) {
  return {
    manifest: {
      id: Po,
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
        connectorId: Po,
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
    async invoke(e) {
      return xt(e.project, e.format, {
        ...e.options,
        provider: y
      });
    }
  };
}
function Ua(y = {}, e = {}) {
  const o = e.exportProvider ?? Rt, t = new Gi(y);
  return t.register(ja()), t.register(Fa(o)), Hi(t, e.aiProviders), t.register(new Zi(e.aeBridge)), t.register(new Vi()), t.register(new zi()), t.register(Wi()), t;
}
function Ga(y, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new To(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return y.register(e);
}
function Ha(y, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new To(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return y.register(e);
}
function _t(y, e, o, t) {
  const a = y.tracks.find((n) => n.id === o && n.kind === e) ?? y.tracks.find((n) => n.kind === e);
  if (a) return { project: y, track: a };
  const i = Us.parse({ id: y.tracks.some((n) => n.id === o) ? `${o}_${y.revision}` : o, name: t, kind: e });
  return { project: { ...y, tracks: [...y.tracks, i] }, track: i };
}
function Tt(y, e) {
  return y.clips.reduce((o, t) => {
    const a = Gs(ae(t.timelineStart, t.sourceRange.duration));
    return _o(a, o) > 0 ? a : o;
  }, D(0, e));
}
function Eo(y, e) {
  return D(Math.max(1, Math.floor(y * e + 1e-6)), e);
}
function Za(y, e) {
  let o = y;
  const t = y.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const l = n.kind === "audio", c = _t(o, l ? "audio" : "video", l ? "trk_a1" : "trk_v1", l ? "A1 音频" : "V1 主轨"), d = `clip_import_${y.revision}_${i}`, m = Eo(n.durationSeconds, t), p = ae(D(0, t), m);
    o = Ct(c.project, c.track.id, Ro.parse({
      id: d,
      name: n.name,
      timelineStart: Tt(c.track, t),
      sourceRange: p,
      nodeGraphId: l ? void 0 : y.nodeGraphs[0]?.id,
      mediaRef: {
        uri: n.filePath,
        kind: n.kind,
        mimeType: n.mimeType,
        availableRange: p,
        metadata: { hasAudio: n.hasAudio, width: n.width, height: n.height, fps: n.fps }
      }
    })), a ??= d;
  }
  return a ? { ...o, selectedClipId: a } : o;
}
function Ao(y, e, o) {
  const t = y.mediaRef.metadata?.duration;
  return Eo(y.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Va(y, e, o) {
  const t = y.settings.fps, a = _t(y, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return y;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((c) => c.id === n)) return y;
  const l = y.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === i.clipId);
  return Ct(a.project, a.track.id, Ro.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: l?.timelineStart ?? Tt(a.track, t),
    sourceRange: ae(D(0, t), Ao(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: n })),
    metadata: { generationTargetClipId: l?.id }
  }));
}
function za(y, e) {
  const o = y.tracks.find((b) => b.kind === "take-candidates"), t = o?.clips.find((b) => b.takes.some((C) => C.id === e)), a = t?.takes.find((b) => b.id === e);
  if (!t || !a || !o) return y;
  const { track: i, project: n } = _t(y, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new Ae("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const l = y.settings.fps, c = i.clips.find((b) => b.id === t.metadata?.generationTargetClipId), d = Ao(a, t.sourceRange.duration.value / l, l), m = ae(
    D(0, l),
    c && _o(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), p = {
    ...c ?? t,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? Tt(i, l),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? y.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, h = t.takes.filter((b) => b.id !== e), _ = {
    ...n,
    selectedClipId: p.id,
    tracks: n.tracks.map((b) => b.id === i.id ? { ...b, clips: c ? b.clips.map((C) => C.id === p.id ? p : C) : [...b.clips, p] } : b.id !== o.id ? b : { ...b, clips: b.clips.flatMap((C) => C.id !== t.id ? [C] : h.length ? [{ ...C, takes: h, mediaRef: h[0].mediaRef }] : []) })
  };
  return Mo(_, p.id, e);
}
const Wa = "ovs.ae.v1";
function Ka(y) {
  return {
    status: y.status,
    platform: y.platform,
    aerenderPath: y.aerenderPath,
    version: y.version,
    installedPlugins: [...y.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function qa(y, e) {
  const o = Bo.find(
    (t) => t.id === y
  );
  return o ? {
    id: o.id,
    name: o.name,
    format: o.format,
    requiredPlugins: [...o.requiredPlugins],
    params: o.params.map((t) => ({
      id: t.id,
      name: t.name,
      kind: t.kind,
      defaultValue: t.defaultValue,
      required: t.required ?? !1,
      ...t.min !== void 0 ? { min: t.min } : {},
      ...t.max !== void 0 ? { max: t.max } : {}
    })),
    width: e.settings.width,
    height: e.settings.height,
    fps: e.settings.fps,
    durationSec: 5
  } : null;
}
function Qa(y, e) {
  const o = {};
  for (const t of y.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Xa(y) {
  const e = y.audioMixSpec ?? Xe(-14), o = y.voiceProfiles?.[0] ?? null;
  return {
    targetLufs: e.targetLufs <= -15 ? -16 : -14,
    truePeakLimitDbtp: e.truePeakDbtp,
    sampleRateHz: e.sampleRateHz,
    duckingEnabled: e.ducking.enabled,
    attenuationDb: e.ducking.attenuationDb,
    voiceLocked: o ? o.locked : !1,
    voiceProfileName: o ? o.displayName : "Built-in Narrator (Default)",
    status: e.truePeakDbtp <= -1 ? "ready" : "needs_config"
  };
}
function Ya(y) {
  const e = y.settings.fps, o = y.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = y.avSyncAnchors ?? [], i = a.filter((c) => c.kind === "beat_cut"), n = y.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), l = a.reduce((c, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > c ? m : c;
  }, 0);
  return {
    fps: e,
    sampleRateHz: o,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(l.toFixed(2)),
    withinOneFrame: l <= t,
    beatLockedCutCount: i.length,
    alignedCueCount: n.length
  };
}
function Ja(y) {
  const e = [];
  for (const o of y.tracks)
    if (o.kind === "video")
      for (const t of o.clips)
        for (const a of t.takes)
          a.status === "candidate" && e.push({
            id: `prop_${t.id}_${a.id}`,
            actor: "orca-plugin",
            clipId: t.id,
            takeId: a.id,
            label: a.label,
            summary: `Candidate take (${a.providerId}) ready for human promotion on ${t.name}`,
            status: "pending"
          });
  return e;
}
class en {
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
  aeHostDiagnostics = fa;
  aeSelectedTemplateId = Bo[0]?.id ?? "ovs_tpl_kinetic_title";
  aeParamValues = {};
  aePluginGuard = null;
  aeLastProvenance = null;
  aeIsRendering = !1;
  aeRenderProgress = 0;
  lastCompiledReferencePack = null;
  lastBeatSnapReport = null;
  activeExecutionPlan = null;
  lastApprovalToken = null;
  humanTimelineDragging = !1;
  executionRequests = [];
  bufferedExternalSyncQueue = [];
  selectedClipId;
  playhead;
  listeners = /* @__PURE__ */ new Set();
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(e = Zs(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Hs(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Rt, this.connectorRegistry = o.connectorRegistry ?? Ua(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new qi({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    });
  }
  allocateNextRevision() {
    if (!Number.isSafeInteger(this.publishedRevision) || this.publishedRevision >= Number.MAX_SAFE_INTEGER - 1)
      throw new RangeError(
        `WorkbenchStore revision overflow: cannot strictly advance beyond ${this.publishedRevision}`
      );
    const e = this.publishedRevision + 1;
    if (!Number.isSafeInteger(e) || e <= this.publishedRevision)
      throw new RangeError("WorkbenchStore revision failed to strictly increase");
    return e;
  }
  subscribe(e) {
    return this.listeners.add(e), () => {
      this.listeners.delete(e);
    };
  }
  emit() {
    for (const e of this.listeners)
      try {
        e();
      } catch (o) {
        console.error("[WorkbenchStore] listener error", o);
      }
  }
  getAuthoritativeProject() {
    return {
      ...this.history.current,
      revision: this.publishedRevision,
      selectedClipId: this.selectedClipId,
      playhead: { ...this.playhead }
    };
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((a) => a.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return xo(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = Ke.parse(e), t = o.revision > this.publishedRevision ? o.revision : this.allocateNextRevision(), a = {
      ...o,
      revision: t
    };
    this.history.execute({
      label: `Sync external project revision ${t}`,
      apply: () => a
    }), this.publishedRevision = t, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, this.emit();
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), o = this.history.getUndoLabels(), t = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: o[o.length - 1] ?? null,
      invariants: ro(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: xo(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Qa(
        t,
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
      audioQc: Xa(e),
      syncQc: Ya(e),
      botProposals: Ja(e),
      activeExecutionPlan: this.activeExecutionPlan,
      lastApprovalToken: this.lastApprovalToken,
      isHumanTimelineDragging: this.humanTimelineDragging,
      bufferedExternalSyncCount: this.bufferedExternalSyncQueue.length
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Consistency, Audio, AV-Sync & Brand Replication (OVS-13/14/15/19)
  // ---------------------------------------------------------------------------
  upsertAssetReferenceAndLock(e, o) {
    const t = Vs.parse(e), a = zs.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], l = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== a.id),
      a
    ], c = ho(n, l, {
      clipId: i.selectedClipId ?? void 0
    }), d = c.valid ? mo(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (p) => ({
        ...p,
        revision: m,
        assetReferences: n,
        consistencyLocks: l
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Qi(e), a = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((n) => n.id !== o.id),
      o
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${o.displayName}`,
      apply: (n) => ({
        ...n,
        revision: i,
        voiceProfiles: a
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), o;
  }
  updateAudioMixSpec(e = -14, o = {}) {
    const t = Xe(e, o), a = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${t.targetLufs} LUFS`,
      apply: (i) => ({
        ...i,
        revision: a,
        audioMixSpec: {
          ...t,
          ducking: {
            ...t.ducking,
            dialogueTrackIds: [...t.ducking.dialogueTrackIds],
            bgmTrackIds: [...t.ducking.bgmTrackIds]
          }
        }
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit();
  }
  /**
   * Loads a validated `ReferenceVideoBreakdown` + `BrandReplicationBrief`
   * (`PRD-OVS-12 v1.3.1` §4.8.2) onto the project in a single atomic Undo/Redo
   * step: populates locked V1 shots, BPM beat markers, aligned captions,
   * brand asset locks, voice profile, recommended LUT, and `-14/-16 LUFS` mix spec.
   */
  loadReferenceVideoBreakdown(e, o) {
    const t = Ws.parse(e), a = Ks.parse(o), i = this.getAuthoritativeProject(), n = t.fps, l = Math.max(1, Math.round(n)), c = i.nodeGraphs[0]?.id ?? null, d = yt.find(
      (k) => k.id === t.recommendedLutId
    ), m = d && !i.luts.some((k) => k.id === d.id) ? [...i.luts, d] : [...i.luts], p = m.some(
      (k) => k.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, h = i.nodeGraphs.map((k) => ({
      ...k,
      nodes: k.nodes.map(
        (O) => O.kind === "lut_3d" ? { ...O, params: { ...O.params, lutId: p } } : O
      )
    })), _ = Qe[0], b = /* @__PURE__ */ new Map();
    for (const k of [..._.assets, ...i.assetReferences ?? []])
      b.set(k.id, k);
    const C = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && b.set(C, {
      id: C,
      kind: "brand_palette",
      name: `${a.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${t.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${a.targetBrandName} brand look`,
        `${t.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...t.dominantPaletteHex]
    });
    for (const k of a.targetAssetIds)
      b.has(k) || b.set(k, {
        id: k,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${k})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${k}.png`],
        framingAnchor: "product_hero"
      });
    const B = [...b.values()], F = /* @__PURE__ */ new Map();
    for (const k of i.consistencyLocks ?? [])
      F.set(k.id, k);
    for (const k of a.targetAssetIds) {
      const O = `lock_brand_${k}`;
      F.set(O, {
        id: O,
        assetId: k,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && F.set(`lock_${C}`, {
      id: `lock_${C}`,
      assetId: C,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const W = [...F.values()], z = go({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), E = [
      ...(i.voiceProfiles ?? []).filter((k) => k.id !== z.id),
      z
    ], U = Xe(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const A = t.shots.map((k) => {
      const O = Math.max(1, Math.round(k.durationSec * l)), ue = {
        id: `clip_rep_${k.shotIndex + 1}`,
        name: `${String(k.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${k.framing} (${k.cameraMotion})`,
        sourceRange: ae(
          D(0, n),
          D(O, n)
        ),
        timelineStart: D(u, n),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${k.shotIndex + 1}.mov`,
          kind: "generated",
          mimeType: "video/quicktime"
        },
        activeTakeId: null,
        takes: [],
        nodeGraphId: c,
        markers: [],
        subtitleCues: [],
        beatMarkers: [],
        enabled: !0,
        metadata: {
          framing: k.framing,
          cameraMotion: k.cameraMotion,
          visualSummary: k.visualSummary,
          cutOnBeat: k.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += O, ue;
    }), N = Math.max(
      l,
      u > 0 ? u : Math.round(t.durationSec * l)
    ), K = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * l)
    ), $ = [];
    let q = 0;
    for (let k = 0; k < N; k += K)
      $.push({
        id: `beat_rep_${q + 1}`,
        time: D(k, n),
        strength: q % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(q / 4),
        beatIndex: q % 4,
        isDownbeat: q % 4 === 0
      }), q += 1;
    let Y = 0;
    const ce = t.shots.map((k) => {
      const O = Math.max(1, Math.round(k.durationSec * l)), ve = {
        id: `cue_rep_${k.shotIndex + 1}`,
        range: ae(
          D(Y, n),
          D(O, n)
        ),
        text: k.onScreenText ?? k.voiceoverLine ?? k.visualSummary
      };
      return Y += O, ve;
    }), de = i.tracks.map((k) => {
      if (k.id === "trk_v1" && A.length > 0)
        return { ...k, clips: A };
      if (k.kind === "audio" && k.clips.length > 0) {
        const O = k.clips[0];
        return {
          ...k,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...O,
              timelineStart: D(0, n),
              sourceRange: ae(
                D(0, n),
                D(N, n)
              ),
              beatMarkers: $
            }
          ]
        };
      }
      if (k.kind === "subtitle" && k.clips.length > 0 && ce.length > 0) {
        const O = k.clips[0];
        return {
          ...k,
          clips: [
            {
              ...O,
              timelineStart: D(0, n),
              sourceRange: ae(
                D(0, n),
                D(N, n)
              ),
              subtitleCues: ce
            }
          ]
        };
      }
      return k;
    }), fe = ho(B, W, {
      clipId: A[0]?.id
    }), M = fe.valid ? mo(fe, { tier: "builtin_baseline" }) : null, ne = this.allocateNextRevision(), T = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: ne,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: m,
      nodeGraphs: h,
      tracks: de,
      selectedClipId: A[0]?.id ?? i.selectedClipId,
      playhead: D(0, n),
      assetReferences: B,
      consistencyLocks: W,
      voiceProfiles: E,
      audioMixSpec: {
        ...U,
        ducking: {
          ...U.ducking,
          dialogueTrackIds: [...U.ducking.dialogueTrackIds],
          bgmTrackIds: [...U.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => T
    }), this.publishedRevision = ne, this.lastCompiledReferencePack = M, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: M,
      shotCount: A.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = Qe.find((T) => T.id === e.assetPackId) ?? Qe[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const T of [...t.assets, ...o.assetReferences ?? []])
      l.set(T.id, T);
    const c = /* @__PURE__ */ new Map();
    for (const T of [...t.locks, ...o.consistencyLocks ?? []])
      c.set(T.id, T);
    const d = [...l.values()], m = [...c.values()], p = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), h = go({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), _ = [
      ...(o.voiceProfiles ?? []).filter((T) => T.id !== h.id),
      h
    ], b = Xe(a, {
      sampleRateHz: 48e3
    }), C = e.lutId ?? o.luts[0]?.id ?? null, B = C !== null ? yt.find((T) => T.id === C) : void 0, F = B && !o.luts.some((T) => T.id === B.id) ? [...o.luts, B] : [...o.luts], W = C !== null && F.some((T) => T.id === C) ? o.nodeGraphs.map((T) => ({
      ...T,
      nodes: T.nodes.map(
        (k) => k.kind === "lut_3d" ? { ...k, params: { ...k.params, lutId: C } } : k
      )
    })) : o.nodeGraphs, z = o.settings.fps, E = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), U = ko(E, n, 48e3), u = fo({
      samples: U,
      sampleRateHz: 48e3,
      fps: z
    }), A = o.tracks.map((T) => {
      if (T.kind !== "audio" || T.locked || T.clips.length === 0)
        return T;
      const k = T.clips[0];
      return {
        ...T,
        clips: [
          {
            ...k,
            beatMarkers: [...u.markers]
          },
          ...T.clips.slice(1)
        ]
      };
    }), N = e.creativeBrief.trim() || o.name;
    let K = {
      ...o,
      luts: F,
      nodeGraphs: W,
      tracks: A,
      assetReferences: d,
      consistencyLocks: m,
      voiceProfiles: _,
      audioMixSpec: {
        ...b,
        ducking: {
          ...b.ducking,
          dialogueTrackIds: [...b.ducking.dialogueTrackIds],
          bgmTrackIds: [...b.ducking.bgmTrackIds]
        }
      }
    };
    const $ = K.tracks.find((T) => T.kind === "video");
    let q = 0;
    $ && !$.locked && $.clips.length > 0 && (q = vo(K, {
      trackId: $.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(z))
    }).cuts.length, K = bo(K, {
      trackId: $.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(z)),
      tier: p.tier
    }));
    const Y = K.tracks.find((T) => T.kind === "subtitle"), ce = K.tracks.find((T) => T.kind === "audio");
    if (Y && !Y.locked && Y.clips[0] && ce?.clips[0]) {
      const T = N.split(/[.!?。\n]+/).map((O) => O.trim()).filter((O) => O.length > 0), k = Xi({
        scriptLines: T.length > 0 ? T : [N],
        audioDurationSec: E,
        fps: z,
        videoTrackId: $?.id ?? "trk_v1",
        videoClipId: $?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ce.id,
        audioClipId: ce.clips[0].id
      });
      k.ok && (K = Yi(K, {
        trackId: Y.id,
        clipId: Y.clips[0].id,
        alignment: k
      }));
    }
    const de = this.allocateNextRevision(), fe = {
      ...K,
      revision: de
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${a} LUFS)`,
      apply: () => fe
    }), this.publishedRevision = de, this.lastCompiledReferencePack = p.pack;
    const M = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || n),
      snappedCuts: q,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = M, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const ne = ro(fe);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: M,
      targetLufs: a,
      voiceProfileId: h.id,
      invariantsValid: ne.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${q} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((E) => E.kind === "video"), n = o.tracks.filter((E) => E.kind === "audio"), l = n[0], c = n.find((E) => E.locked), d = n.reduce(
      (E, U) => E + U.clips.reduce((u, A) => u + A.beatMarkers.length, 0),
      0
    );
    if (i?.locked || c)
      return this.lastTimelineError = i?.locked && c ? `视频轨「${i.name}」与音频轨「${c.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${c.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: a,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!l?.clips.some((E) => E.beatMarkers.length > 0);
    let p = o, h = d, _ = a, b = 0;
    if (!m || e.redetect) {
      const E = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), U = ko(E, a, 48e3), u = fo({
        samples: U,
        sampleRateHz: 48e3,
        fps: t
      });
      h = u.markers.length, _ = Math.round(u.estimatedBpm || a), b = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((A) => {
          if (A.kind !== "audio" || A.locked || A.clips.length === 0)
            return A;
          const N = A.clips[0];
          return {
            ...A,
            clips: [
              { ...N, beatMarkers: [...u.markers] },
              ...A.clips.slice(1)
            ]
          };
        })
      };
    }
    const C = p.tracks.find((E) => E.kind === "video");
    let B = 0;
    C && !C.locked && C.clips.length > 0 && (B = vo(p, {
      trackId: C.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = bo(p, {
      trackId: C.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const F = this.allocateNextRevision(), W = {
      ...p,
      revision: F
    };
    this.history.execute({
      label: `Snap ${B} cuts to ${_} BPM beats`,
      apply: () => W
    }), this.publishedRevision = F;
    const z = {
      detectedBeats: h,
      estimatedBpm: _,
      snappedCuts: B,
      elapsedMs: b,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = z, this.lastTimelineError = null, this.emit(), z;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = Ue(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = Qe[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], l = await this.consistencyEngine.compile({
      assets: i,
      locks: n,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = l.pack.promptConstraintBlock ? `${c}
${l.pack.promptConstraintBlock}` : c, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
      id: m,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${l.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${m}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: l.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (_) => ({
        ..._,
        revision: h,
        assetReferences: i,
        consistencyLocks: n,
        tracks: _.tracks.map((b) => ({
          ...b,
          clips: b.clips.map(
            (C) => C.id !== t.id ? C : {
              ...C,
              takes: [...C.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = l.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: m,
      tier: l.tier,
      referencePack: l.pack,
      promptInjected: d
    };
  }
  // ---------------------------------------------------------------------------
  // Connector Registry & Extension Hooks (OVS-11, OVS-4, OVS-10)
  // ---------------------------------------------------------------------------
  registerConnector(e) {
    const o = this.connectorRegistry.register(e);
    return this.emit(), o;
  }
  registerAiProviderConnector(e) {
    const o = Ga(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Ha(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[So];
    if (t) {
      const a = t.diagnostics.hostStatus, i = t.diagnostics.platform, n = t.diagnostics.version, l = t.diagnostics.aerenderPath, c = t.diagnostics.remoteNodeHealthy, d = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof n == "string" ? n : null,
        aerenderPath: typeof l == "string" ? l : null,
        remoteNodeHealthy: !!c,
        activeTier: d === "ready" ? "local_aerender" : "native_motion_webgpu"
      };
    }
    return this.emit(), o;
  }
  getConnectorDiagnostics() {
    return this.connectorRegistry.getDiagnosticsSnapshot();
  }
  // ---------------------------------------------------------------------------
  // AI Multi-Model Generation (OVS-4)
  // ---------------------------------------------------------------------------
  async submitAiGenerationBatch(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((h) => h.clips.some((_) => _.id === i))?.id ?? a.tracks.find((h) => h.kind === "video")?.id, c = await new Ji({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: a.id,
      request: e,
      providers: o,
      ...n ? { targetTrackId: n } : {},
      ...i ? { targetClipId: i } : {},
      mockMode: t.mockMode,
      allowMockFallback: t.allowMockFallback ?? !0,
      timeoutMs: t.timeoutMs
    }), d = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const h of c.results) {
      const _ = `take_${h.variant.id}`;
      if (m[h.variant.id] = {
        isMock: h.isMock,
        takeId: _,
        ...h.resolution ? {
          resolution: `${h.resolution.width}x${h.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: h.fallbackUsed
      }, h.variant.status === "succeeded" && i) {
        const b = ea(h, c.batch, {
          takeId: _
        });
        d.push(
          ta({
            take: b,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${o.join(", ")})`,
      apply: (h) => ({
        ...h,
        revision: p,
        generationBatches: [c.batch, ...h.generationBatches],
        tracks: i && d.length > 0 ? h.tracks.map((_) => ({
          ..._,
          clips: _.clips.map(
            (b) => b.id !== i ? b : {
              ...b,
              takes: [...b.takes, ...d]
            }
          )
        })) : h.tracks
      })
    }), this.publishedRevision = p, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), c;
  }
  // ---------------------------------------------------------------------------
  // After Effects 4-Tier Bridge & Native Motion (OVS-10)
  // ---------------------------------------------------------------------------
  selectAeTemplate(e) {
    this.aeSelectedTemplateId !== e && (this.aeSelectedTemplateId = e, this.aeParamValues = {}, this.aePluginGuard = null, this.emit());
  }
  setAeParamValue(e, o) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [e]: o
    }, this.emit();
  }
  resolveAeRoute(e, o = {}) {
    return oa({
      template: e,
      hostDiscovery: Ka(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? qa(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        So,
        {
          operation: "render",
          template: i,
          params: t.params ?? this.aeParamValues,
          preferredMode: t.preferredMode,
          allowAiVfxFallback: t.allowAiVfxFallback,
          hasNativeFallbackMapping: t.hasNativeFallbackMapping,
          fallbackNativeTemplateId: t.fallbackNativeTemplateId,
          width: a.settings.width,
          height: a.settings.height
        },
        {
          requiredCapabilities: ["dcc:ae-bridge", "dcc:motion-graphics"],
          onProgress: (m) => {
            this.aeRenderProgress = m.progress;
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
        const m = l.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || l.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? l.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: m,
          message: l.route.reason,
          missingPlugins: [...l.route.missingPlugins],
          remediationOptions: l.route.remediationOptions.map((p) => ({
            tier: p.tier,
            action: p.action,
            label: p.label,
            description: p.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: l,
          error: l.route.reason
        };
      }
      const c = this.getAuthoritativeProject(), d = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: c.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: l.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = d.ok && d.applied ? 1 : 0, !d.ok || !d.applied ? (this.emit(), {
        ok: !1,
        output: l,
        roundTrip: d,
        error: d.ok ? "Round-trip proposal not applied" : d.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: l.provenance.compId,
        executionMode: l.provenance.executionMode,
        fidelity: l.provenance.fidelity,
        isMock: l.provenance.isMock,
        outputUri: l.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: l,
        roundTrip: d
      });
    } catch (n) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: n instanceof Error ? n.message : String(n)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = sa({
      ...e,
      project: o
    });
    if (!t.ok || !t.applied)
      return t;
    const a = this.allocateNextRevision(), i = {
      ...t.project,
      revision: a,
      tracks: t.project.tracks.map(
        (n) => n.id !== t.trackId ? n : {
          ...n,
          clips: n.clips.map(
            (l) => l.id !== t.clipId ? l : {
              ...l,
              metadata: {
                ...l.metadata ?? {},
                aeBridgeSchemaVersion: Wa
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${t.provenance.compId} onto ${t.clipId}`,
      apply: () => i
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: i
    };
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, o) {
    const t = this.getAuthoritativeProject();
    let a;
    try {
      a = o(t);
    } catch (l) {
      if (l instanceof Ae)
        return this.lastTimelineError = l.message, this.emit(), !1;
      throw l;
    }
    if (a.revision === t.revision)
      return !1;
    const i = this.allocateNextRevision(), n = {
      ...a,
      revision: i
    };
    return this.history.execute({
      label: e,
      apply: () => n
    }), this.publishedRevision = i, n.selectedClipId !== t.selectedClipId && (this.selectedClipId = n.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const o = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = o, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const o = D(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => bt(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => bt(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => bt(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Mo(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Za(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Va(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => za(t, e));
    if (o) {
      const t = Ue(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => yo(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => yo(i, e, D(a, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "video").length + 1;
    let a = `trk_v${t}`, i = t;
    for (; e.tracks.some((d) => d.id === a); )
      i += 1, a = `trk_v${i}`;
    const n = {
      id: a,
      name: `V${t} 叠加画面`,
      kind: "video",
      clips: [],
      markers: [],
      muted: !1,
      solo: !1,
      locked: !1
    };
    let l = 0;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "video" && (l = d + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${n.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(l, 0, n), {
          ...d,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), n;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let a = `trk_a${t}`, i = t;
    for (; e.tracks.some((d) => d.id === a); )
      i += 1, a = `trk_a${i}`;
    const n = {
      id: a,
      name: `A${t} 辅助音频`,
      kind: "audio",
      clips: [],
      markers: [],
      muted: !1,
      solo: !1,
      locked: !1
    };
    let l = e.tracks.length;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "audio" && (l = d + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${n.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(l, 0, n), {
          ...d,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), n;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const a = t.settings.fps, i = t.tracks.find((b) => b.id === e);
        if (!i)
          throw new Ae(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Ae(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Ae(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Ae(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let l = Math.max(0, Math.round(o.atFrame)), c = t;
        if (o.mode === "append") {
          let b = 0;
          for (const C of i.clips)
            b = Math.max(
              b,
              C.timelineStart.value + C.sourceRange.duration.value
            );
          l = b;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((C) => {
          const B = C.timelineStart.value, F = B + C.sourceRange.duration.value;
          return B < l + n && F > l;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (C) => C.id !== e ? C : {
              ...C,
              clips: C.clips.map((B) => B.timelineStart.value + B.sourceRange.duration.value > l ? {
                ...B,
                timelineStart: D(
                  B.timelineStart.value + n,
                  a
                )
              } : B)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const b of c.tracks)
          for (const C of b.clips) d.add(C.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, h = 2;
        for (; d.has(p); )
          p = `${m}_${h}`, h += 1;
        const _ = {
          id: p,
          name: o.label,
          sourceRange: ae(
            D(0, a),
            D(n, a)
          ),
          timelineStart: D(l, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: ae(
              D(0, a),
              D(n, a)
            )
          },
          activeTakeId: null,
          takes: [],
          nodeGraphId: c.nodeGraphs[0]?.id ?? null,
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          enabled: !0,
          metadata: {
            mediaAssetId: o.mediaAssetId,
            mediaDurationFrames: n
          }
        };
        return Ct(c, e, _);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => ia(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => aa(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => na(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => ra(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => la(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => ca(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = qs.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), l = n?.nodes.find(
      (d) => d.id === o && d.kind === "color_grade"
    );
    if (!n || !l || l.kind !== "color_grade")
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${o}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === o && p.kind === "color_grade" ? { ...p, params: a } : p
            )
          }
        )
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches or clears a curated MIT `gl-transitions` `transitionIn` / `transitionOut`
   * on a clip with full undo/redo history support.
   */
  setClipTransition(e, o, t) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const n = t ? Qs.parse(t) : void 0, l = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const p = { ...m };
            return o === "in" ? n ? p.transitionIn = n : delete p.transitionIn : n ? p.transitionOut = n : delete p.transitionOut, p;
          })
        }))
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, o, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const n = da.parse(o), l = ua(n), c = pa.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((h) => h.id !== e ? h : {
            ...h,
            metadata: {
              ...h.metadata ?? {},
              commercialMotion: {
                templateId: n,
                engine: "animejs-v4",
                params: c,
                updatedAt: (/* @__PURE__ */ new Date()).toISOString()
              }
            }
          })
        }))
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  clearCommercialMotionTemplate(e) {
    const t = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!t || !t.metadata?.commercialMotion) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        tracks: i.tracks.map((n) => ({
          ...n,
          clips: n.clips.map((l) => {
            if (l.id !== e) return l;
            const c = { ...l.metadata ?? {} };
            return delete c.commercialMotion, {
              ...l,
              metadata: c
            };
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a strict Zod-validated 3D Motion & Postprocessing scene (`clip.motion3D` +
   * `clip.postprocessing`) onto a clip with full undo/redo history support.
   */
  applyMotion3DScene(e, o) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const i = Xs.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (l) => ({
        ...l,
        revision: n,
        tracks: l.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: i,
            postprocessing: i.postprocessing
          })
        }))
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const t = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!t || !t.motion3D && !t.postprocessing)
      return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        tracks: i.tracks.map((n) => ({
          ...n,
          clips: n.clips.map((l) => {
            if (l.id !== e) return l;
            const c = { ...l };
            return delete c.motion3D, delete c.postprocessing, c;
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Item #809 Phase C: Attaches a strict Zod-validated declarative math/formula/architecture
   * explainer scene (`clip.mathExplainer`) onto a clip with full undo/redo history support.
   */
  applyMathExplainerScene(e, o) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const i = Ys.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (l) => ({
        ...l,
        revision: n,
        tracks: l.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: i
          })
        }))
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const t = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!t || !t.mathExplainer)
      return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        tracks: i.tracks.map((n) => ({
          ...n,
          clips: n.clips.map((l) => {
            if (l.id !== e) return l;
            const c = { ...l };
            return delete c.mathExplainer, c;
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated programmatic generator template (`Motion Canvas` MIT)
   * onto a clip's metadata for deterministic Straight-Alpha preview & FFmpeg export.
   */
  applyProgrammaticMotionTemplate(e, o, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const n = Js.parse(o), l = ha(n), c = ei.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((h) => h.id !== e ? h : {
            ...h,
            metadata: {
              ...h.metadata ?? {},
              programmaticMotion: {
                templateId: n,
                engine: "motion-canvas-core",
                params: c,
                updatedAt: (/* @__PURE__ */ new Date()).toISOString()
              }
            }
          })
        }))
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  clearProgrammaticMotionTemplate(e) {
    const t = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!t || !t.metadata?.programmaticMotion) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        tracks: i.tracks.map((n) => ({
          ...n,
          clips: n.clips.map((l) => {
            if (l.id !== e) return l;
            const c = { ...l.metadata ?? {} };
            return delete c.programmaticMotion, {
              ...l,
              metadata: c
            };
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, o, t, a) {
    const i = Math.min(
      1,
      Math.max(0, Number.isFinite(a) ? a : 1)
    ), n = this.history.current, l = n.nodeGraphs.find((p) => p.id === e), c = l?.nodes.find((p) => p.id === o && p.kind === "lut_3d");
    if (!l || !c || c.kind !== "lut_3d")
      return !1;
    const d = t !== null && !n.luts.some((p) => p.id === t) ? yt.find((p) => p.id === t) : void 0;
    if (t !== null && !n.luts.some((p) => p.id === t) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (p) => ({
        ...p,
        revision: m,
        luts: d && !p.luts.some((h) => h.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (_) => _.id === o && _.kind === "lut_3d" ? {
                ..._,
                params: { lutId: t, intensity: i }
              } : _
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const i = this.history.current.nodeGraphs.find((d) => d.id === e), n = i?.nodes.find((d) => d.id === o);
    if (!i || !n)
      return !1;
    const l = t ?? !n.enabled;
    if (l === n.enabled)
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `${l ? "Enable" : "Bypass"} pass ${o}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === o ? { ...p, enabled: l } : p
            )
          }
        )
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, o = {}) {
    return xt(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = va(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), l = xt(
      {
        ...t,
        revision: a,
        exportManifests: [...t.exportManifests, n]
      },
      e,
      {
        ...o,
        provider: this.exportProvider
      }
    );
    return this.history.execute({
      label: `Queue ${e.toUpperCase()} export plan`,
      apply: (c) => ({
        ...c,
        revision: a,
        exportManifests: [...c.exportManifests, n]
      })
    }), this.publishedRevision = a, this.lastExportPreview = l, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${l.fileName}）。` : `Validated ${e.toUpperCase()} export (${i} · ${l.fileName}).`, this.lastTimelineError = null, this.emit(), n;
  }
  planExportStub(e) {
    return this.planExport(e);
  }
  // ---------------------------------------------------------------------------
  // Phase 2.1 All-in-One Multi-Bot Collaboration, Proposals & Live Sync (OVS-20)
  // ---------------------------------------------------------------------------
  renameProject(e) {
    const o = e.trim();
    if (!o || o === this.history.current.name)
      return !1;
    const t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${o}」`,
      apply: (i) => ({
        ...i,
        name: o,
        revision: t,
        updatedAt: a
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = ti(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), l = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", c = X[l], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: l,
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      summaryZh: i.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: i.patchId
    }, m = {
      botId: i.authorBotId,
      role: l,
      displayNameZh: c.displayNameZh,
      colorHex: c.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: n,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (h) => {
        const _ = (h.pendingBotPatches ?? []).filter(
          (B) => B.patchId !== i.patchId
        ), b = (h.botPresence ?? []).filter(
          (B) => B.botId !== m.botId
        ), C = (h.botActions ?? []).slice(-49);
        return {
          ...h,
          revision: p,
          updatedAt: n,
          pendingBotPatches: [..._, i],
          botPresence: [...b, m],
          botActions: [...C, d],
          ...h.orcaConnection ? {
            orcaConnection: {
              ...h.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: n
            }
          } : {}
        };
      }
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (_) => _.patchId === e
    );
    if (!t)
      return { ok: !1, error: `未找到提案 ${e}` };
    const a = (/* @__PURE__ */ new Date()).toISOString(), i = {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: o.revision
    };
    let n;
    try {
      n = oi(o, i, {
        timestamp: a
      });
    } catch (_) {
      const b = _ instanceof Error ? _.message : String(_);
      return this.lastTimelineError = b, this.emit(), { ok: !1, error: b };
    }
    const l = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = X[l], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: l,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, m = this.allocateNextRevision(), p = n.pendingBotPatches ?? [], h = {
      ...n,
      revision: m,
      updatedAt: a,
      botPresence: (n.botPresence ?? []).map(
        (_) => _.botId === t.authorBotId ? {
          ..._,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : _
      ),
      botActions: [...(n.botActions ?? []).slice(-49), d],
      ...n.orcaConnection ? {
        orcaConnection: {
          ...n.orcaConnection,
          liveSyncPhase: p.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: a
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => h
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((i) => i.patchId === e))
      return !1;
    const t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (i) => ({
        ...i,
        revision: t,
        updatedAt: a,
        pendingBotPatches: (i.pendingBotPatches ?? []).filter(
          (n) => n.patchId !== e
        )
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (c) => c.patchId === e
    );
    if (!t) return null;
    const a = (/* @__PURE__ */ new Date()).toISOString(), i = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, n = {
      ...t,
      patchId: i,
      expectedRevision: o.revision,
      mode: "propose_only",
      ...t.gradeParams ? {
        gradeParams: {
          ...t.gradeParams,
          temperature: Math.max(
            -1,
            Math.min(1, (t.gradeParams.temperature ?? 0.25) + 0.1)
          ),
          contrast: Math.max(
            0.5,
            Math.min(1.5, (t.gradeParams.contrast ?? 1.08) + 0.04)
          )
        }
      } : {},
      summaryZh: `${t.summaryZh ?? "优化提案"}（重算精修版）`
    }, l = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        updatedAt: a,
        pendingBotPatches: [
          ...(c.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          n
        ]
      })
    }), this.publishedRevision = l, this.emit(), n;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (l) => si.parse(l)
    ), a = o ? ii.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: a ? `Bot 动态：${a.summaryZh}` : "更新多 Bot 在线指针",
      apply: (l) => ({
        ...l,
        revision: i,
        updatedAt: n,
        botPresence: t,
        ...a ? {
          botActions: [
            ...(l.botActions ?? []).slice(-49),
            a
          ]
        } : {}
      })
    }), this.publishedRevision = i, this.emit();
  }
  setOrcaConnection(e) {
    const t = this.getAuthoritativeProject().orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, a = ai.parse({
      ...t,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), i = this.allocateNextRevision();
    this.history.execute({
      label: `更新 Orca 协同状态 (${a.liveSyncPhase})`,
      apply: (n) => ({
        ...n,
        revision: i,
        orcaConnection: a
      })
    }), this.publishedRevision = i, this.emit();
  }
  setGitHubBinding(e) {
    const o = ni.parse(e), t = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${o.status})`,
      apply: (a) => ({
        ...a,
        revision: t,
        githubBinding: o
      })
    }), this.publishedRevision = t, this.emit();
  }
  /**
   * Executes the real 0-MCP local 4-Bot 15s brand promo pipeline (`<= 10s`).
   * Emits live `botPresence` and `botActions` across all 4 canonical Bot roles,
   * populates playable timeline clips + WebGPU grade + audio beat markers, and
   * queues ready-to-compare Bot proposals in the Proposal Inbox.
   */
  async runFourBotDemoPipeline(e) {
    const o = Date.now(), t = e?.templateId ?? "brand-15s-flagship", a = e?.promptZh ?? (t === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : t === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: a,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: t === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: t === "tech-unboxing-15s" ? 128 : 120
    });
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), l = i.tracks.find((b) => b.kind === "video")?.clips ?? [], c = l[1]?.id ?? l[0]?.id ?? "clip_hero", d = l[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: X["director-bot"].displayNameZh,
        colorHex: X["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${d}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: n,
        ttlMs: 8e3
      },
      {
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        displayNameZh: X["visual-grade-bot"].displayNameZh,
        colorHex: X["visual-grade-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "zone:preview",
        relativeOffset: { x: 0.62, y: 0.42 },
        actionBubbleZh: "生成电影级暖调高对比调色提案，可点分屏对比",
        progressPct: 100,
        updatedAtIso: n,
        ttlMs: 8e3
      },
      {
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        displayNameZh: X["audio-beat-bot"].displayNameZh,
        colorHex: X["audio-beat-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:A1",
        relativeOffset: { x: 0.36, y: 0.45 },
        actionBubbleZh: "已对齐 120 拍重音并优化人声背景压低",
        progressPct: 100,
        updatedAtIso: n,
        ttlMs: 8e3
      },
      {
        botId: "edit-export-bot",
        role: "edit-export-bot",
        displayNameZh: X["edit-export-bot"].displayNameZh,
        colorHex: X["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: n,
        ttlMs: 8e3
      }
    ], p = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${d}`,
        summaryZh: "完成 15s 品牌大片三段分镜编排与主镜头锁定",
        timestampIso: n
      },
      {
        id: `act_demo_vis_${Date.now() + 1}`,
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        targetAnchor: "zone:preview",
        summaryZh: "提交温暖电影质感调色提案（支持分屏对比）",
        timestampIso: n,
        proposalId: "patch_demo_visual_grade"
      },
      {
        id: `act_demo_aud_${Date.now() + 2}`,
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        targetAnchor: "track:A1",
        summaryZh: "提交副歌重拍卡点与旁白清晰度优化提案",
        timestampIso: n,
        proposalId: "patch_demo_audio_beat"
      },
      {
        id: `act_demo_edt_${Date.now() + 3}`,
        botId: "edit-export-bot",
        role: "edit-export-bot",
        targetAnchor: "track:S1",
        summaryZh: "提交品牌中文主字幕与片尾动态标版提案",
        timestampIso: n,
        proposalId: "patch_demo_subtitle_title"
      }
    ], h = this.allocateNextRevision(), _ = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: h,
        gradeParams: {
          exposure: 0.25,
          contrast: 1.18,
          saturation: 1.16,
          temperature: 0.32,
          tint: -0.05,
          lift: -0.04,
          gamma: 1.06,
          gain: 1.12,
          lutId: "lut_preset_teal_orange",
          lutStrength: 0.88
        },
        summaryZh: "电影级暖调高对比方案（提亮高光、增强肤色与质感）",
        targetAnchor: "zone:preview"
      },
      {
        patchId: "patch_demo_audio_beat",
        authorBotId: "audio-beat-bot",
        mode: "propose_only",
        expectedRevision: h,
        audioMixParams: {
          targetLufs: -14,
          duckingEnabled: !0,
          duckingAttenuationDb: -9,
          voiceSpeakingRate: 1.05
        },
        timelineEdits: [
          {
            action: "snap_to_beats",
            trackId: "V1",
            payload: { toleranceSec: 1.5 }
          }
        ],
        summaryZh: "副歌重拍精准卡点 + 背景乐人声自动避让",
        targetAnchor: "track:A1"
      },
      {
        patchId: "patch_demo_subtitle_title",
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: h,
        timelineEdits: [
          {
            action: "upsert_subtitle",
            trackId: "S1",
            payload: {
              cueId: "cue_02",
              text: "四角色多 Bot 实时协同 · 一键成片",
              startSec: 4,
              durationSec: 6
            }
          },
          {
            action: "apply_ae_template",
            trackId: "V1",
            clipId: c,
            payload: {
              templateId: "ovs_tpl_kinetic_title",
              headline: "极光旗舰 · 15秒品牌大片"
            }
          }
        ],
        summaryZh: "更新品牌主字幕并套用片尾动态标版",
        targetAnchor: "track:S1"
      }
    ];
    return this.history.execute({
      label: "4 Bot 协同生成 15s 品牌大片",
      apply: (b) => ({
        ...b,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: h,
        updatedAt: n,
        botPresence: m,
        botActions: [...(b.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: _
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: _.map((b) => b.patchId),
      activeBotRoles: [
        "director-bot",
        "visual-grade-bot",
        "audio-beat-bot",
        "edit-export-bot"
      ],
      messageZh: "4 位 Bot 已完成 15s 品牌大片编排并提交 3 条待采纳提案，可点击「分屏对比」或「采纳」。"
    };
  }
  /**
   * Routes natural-language creator instructions into real `ovs_apply_bot_patch`
   * proposals or `ovs_github_sync_action` requests.
   */
  dispatchNaturalLanguageInstruction(e) {
    const o = e.trim();
    if (!o)
      return {
        ok: !1,
        kind: "bot_patch",
        summaryZh: "请输入想要 Bot 调整的指令",
        error: "EMPTY_INSTRUCTION"
      };
    const t = o.toLowerCase();
    if (t.includes("github") || o.includes("提交") || o.includes("备份") || o.includes("分支") || t.includes("pr") || o.includes("评审") || t.includes("commit") || t.includes("push")) {
      const c = o.includes("分支") || t.includes("branch") ? "create_variant_branch" : t.includes("pr") || o.includes("评审") ? "open_review_pr" : o.includes("初始化") || o.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: c,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${c}）`
      };
    }
    const a = this.getAuthoritativeProject(), i = `patch_nl_${Date.now().toString(36)}`;
    let n;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const c = o.includes("冷") || t.includes("cool"), d = o.includes("亮") || t.includes("bright");
      n = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        gradeParams: {
          temperature: c ? -0.3 : 0.36,
          exposure: d ? 0.35 : 0.16,
          contrast: 1.15,
          saturation: 1.14,
          lutStrength: 0.85
        },
        summaryZh: `调色方案：${o}`,
        targetAnchor: "zone:preview"
      };
    } else if (o.includes("节拍") || o.includes("卡点") || o.includes("重拍") || o.includes("副歌") || o.includes("配音") || o.includes("人声") || o.includes("音频") || o.includes("背景") || t.includes("beat") || t.includes("audio") || t.includes("voice"))
      n = {
        patchId: i,
        authorBotId: "audio-beat-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        audioMixParams: {
          targetLufs: -14,
          duckingEnabled: !0,
          duckingAttenuationDb: -10,
          voiceSpeakingRate: 1.08
        },
        timelineEdits: [
          {
            action: "snap_to_beats",
            trackId: "V1",
            payload: { toleranceSec: 1.5 }
          }
        ],
        summaryZh: `节拍与混音方案：${o}`,
        targetAnchor: "track:A1"
      };
    else if (o.includes("字幕") || o.includes("标题") || o.includes("片头") || o.includes("片尾") || o.includes("模板") || t.includes("subtitle") || t.includes("caption") || t.includes("title"))
      n = {
        patchId: i,
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        timelineEdits: [
          {
            action: "upsert_subtitle",
            trackId: "S1",
            payload: {
              cueId: "cue_01",
              text: o.length > 28 ? `${o.slice(0, 28)}…` : o,
              startSec: 0,
              durationSec: 4
            }
          }
        ],
        summaryZh: `字幕与标版方案：${o}`,
        targetAnchor: "track:S1"
      };
    else {
      const c = a.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      n = {
        patchId: i,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        timelineEdits: c ? [
          {
            action: "trim_clip",
            trackId: "V1",
            clipId: c.id,
            payload: { durationSec: 3.5 }
          }
        ] : [],
        summaryZh: `镜头节奏方案：${o}`,
        targetAnchor: c ? `clip:${c.id}` : "track:V1"
      };
    }
    const l = this.proposeBotPatch({
      schemaVersion: ri,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: a.id,
      expectedRevision: a.revision,
      patch: n
    });
    return l.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: n,
      summaryZh: `已提交提案：${n.summaryZh ?? n.patchId}`
    } : {
      ok: !1,
      kind: "bot_patch",
      summaryZh: l.message,
      error: l.code
    };
  }
  /**
   * Begins an active human pointer transaction (clip drag, trim, ruler scrub).
   * Incoming external Live Sync updates are buffered while active so the
   * timeline DOM is never reflowed under the user's cursor.
   */
  beginHumanTimelineTransaction() {
    this.humanTimelineDragging || (this.humanTimelineDragging = !0, this.emit());
  }
  /**
   * Ends an active human pointer transaction and safely flushes any queued
   * external Live Sync updates while preserving the user's just-committed tracks.
   */
  endHumanTimelineTransaction() {
    if (!this.humanTimelineDragging) return 0;
    this.humanTimelineDragging = !1;
    const e = this.bufferedExternalSyncQueue;
    if (this.bufferedExternalSyncQueue = [], e.length === 0)
      return this.emit(), 0;
    const o = e[e.length - 1];
    try {
      this.mergeExternalProjectDocumentInternal(o, {
        preserveLocalTracks: !0
      });
    } catch (t) {
      console.error("[WorkbenchStore] failed to flush buffered external sync:", t), this.emit();
    }
    return e.length;
  }
  /**
   * Merges an external `.ovs.json` update (e.g. from Orca Bots Live Sync) while
   * preserving non-conflicting concurrent local edits to distinct entity IDs.
   * Buffers automatically during active human timeline drag/trim transactions.
   */
  mergeExternalProjectDocument(e) {
    const o = Ke.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(o);
      return;
    }
    this.mergeExternalProjectDocumentInternal(o, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, o) {
    const t = this.getAuthoritativeProject(), a = /* @__PURE__ */ new Map();
    for (const h of t.pendingBotPatches ?? [])
      a.set(h.patchId, h);
    for (const h of e.pendingBotPatches ?? [])
      a.set(h.patchId, h);
    const i = /* @__PURE__ */ new Map();
    for (const h of t.botPresence ?? [])
      i.set(h.botId, h);
    for (const h of e.botPresence ?? [])
      i.set(h.botId, h);
    const n = /* @__PURE__ */ new Map();
    for (const h of t.botActions ?? [])
      n.set(h.id, h);
    for (const h of e.botActions ?? [])
      n.set(h.id, h);
    const l = new Map(
      (t.pendingTimelineProposals ?? []).map((h) => [h.proposalId, h])
    );
    for (const h of e.pendingTimelineProposals ?? [])
      l.set(h.proposalId, h);
    const c = new Map(
      (t.pendingNeedsMeCards ?? []).map((h) => [h.decisionId, h])
    );
    for (const h of e.pendingNeedsMeCards ?? [])
      c.set(h.decisionId, h);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((h) => {
      const _ = t.tracks.find((B) => B.id === h.id);
      if (!_) return h;
      const b = new Set(h.clips.map((B) => B.id)), C = _.clips.filter(
        (B) => !b.has(B.id)
      );
      return C.length === 0 ? h : {
        ...h,
        clips: [...h.clips, ...C]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, p = Ke.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: m,
      tracks: d,
      botPresence: Array.from(i.values()),
      botActions: Array.from(n.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
      pendingTimelineProposals: Array.from(l.values()),
      pendingNeedsMeCards: Array.from(c.values()),
      ...e.orcaConnection ?? t.orcaConnection ? {
        orcaConnection: {
          ...t.orcaConnection ?? {},
          ...e.orcaConnection ?? {},
          lastSyncAtIso: (/* @__PURE__ */ new Date()).toISOString()
        }
      } : {},
      ...e.githubBinding ?? t.githubBinding ? {
        githubBinding: e.githubBinding ?? t.githubBinding
      } : {}
    });
    this.history.execute({
      label: `Live Sync 合并外部修订 #${m}`,
      apply: () => p
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return li(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = ci(o, e);
    return t.ok && (this.history.execute({
      label: `收到时间线提案：${t.proposal.actionBubbleZh}`,
      apply: () => ({
        ...t.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), t;
  }
  applyTimelineEditProposal(e, o = "human-workbench") {
    const t = this.getAuthoritativeProject(), a = typeof o == "string" ? { actor: o, needsMeApproved: !1 } : {
      actor: o.actor ?? "human-workbench",
      needsMeApproved: o.needsMeApproved ?? !1,
      approvedDecisionId: o.approvedDecisionId
    }, i = di(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: a.actor,
      needsMeApproved: a.needsMeApproved,
      ...a.approvedDecisionId !== void 0 ? { approvedDecisionId: a.approvedDecisionId } : {}
    });
    if (!i.ok)
      return this.lastTimelineError = i.messageZh, this.emit(), i;
    const n = this.allocateNextRevision(), l = {
      ...i.project,
      revision: n
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => l
    }), this.publishedRevision = n, l.selectedClipId !== t.selectedClipId && (this.selectedClipId = l.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...i,
      appliedRevision: n,
      project: l
    };
  }
  rejectTimelineEditProposal(e) {
    const t = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (i) => i.proposalId === e
    );
    if (!t) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        pendingTimelineProposals: (i.pendingTimelineProposals ?? []).filter(
          (n) => n.proposalId !== e
        ),
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
          (n) => n.decisionId !== t.needsMeDecisionId && n.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = a, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e) {
    const o = ui.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: o === "ask_before_generating" ? "切换为生成前先询问（默认）" : "切换为全自动连续执行",
      apply: (i) => ({
        ...i,
        revision: t,
        updatedAt: a,
        permissionMode: o
      })
    }), this.publishedRevision = t, this.emit();
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((t) => t.entryId === e.entryId)) return;
    const o = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (t) => ({
        ...t,
        revision: o,
        updatedAt: e.createdAtIso,
        costLedger: [...t.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, lo(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = pi.parse({
      ...o.budgetGuard ?? hi,
      ...e,
      autoFallbackToAskOnCap: !0
    }), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${t.runCostCapUsd.toFixed(2)} / $${t.projectCostCapUsd.toFixed(2)} / $${t.cycleCostCapUsd.toFixed(2)})`,
      apply: (n) => ({
        ...n,
        revision: a,
        updatedAt: i,
        budgetGuard: t
      })
    }), this.publishedRevision = a, this.emit(), t;
  }
  updateModelPoolConfig(e) {
    const o = this.getAuthoritativeProject(), t = mi.parse({
      ...o.modelPoolConfig ?? Pt,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${t.enabledModelIds.length} 个云端模型）`,
      apply: (n) => ({
        ...n,
        revision: a,
        updatedAt: i,
        modelPoolConfig: t
      })
    }), this.publishedRevision = a, this.emit(), t;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Pt;
    return [
      {
        shotId: "shot_01_title",
        shotTitle: "01 片头动态大标题字卡",
        prompt: "Kinetic typography title card reveal with clean sans-serif"
      },
      {
        shotId: "shot_02_infographic",
        shotTitle: "02 产品核心参数数据动效",
        prompt: "Infographic data motion bar chart comparing 15 bar pressure"
      },
      {
        shotId: "shot_03_hero",
        shotTitle: "03 主角意式咖啡萃取实拍主镜",
        prompt: "Photoreal studio macro espresso crema extraction product hero orbit",
        requiresImageToVideo: !0
      },
      {
        shotId: "shot_04_endcard",
        shotTitle: "04 品牌 Logo 定版与片尾落版",
        prompt: "Brand endcard logo lockup CTA screen"
      }
    ].map(
      (i) => gi({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = fi.parse({
      ...o.autoApprovePolicy ?? vi,
      ...e
    }), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: t.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (n) => ({
        ...n,
        revision: a,
        updatedAt: i,
        autoApprovePolicy: t
      })
    }), this.publishedRevision = a, this.emit(), t;
  }
  planExecution(e) {
    const o = this.getAuthoritativeProject(), t = bi(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), l = Ke.parse({
        ...o,
        revision: i,
        updatedAt: n,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (c) => c.decisionId !== a.decisionId && c.planId !== t.proposal.planId
          ),
          a
        ]
      });
      return this.activeExecutionPlan = {
        ...t.proposal,
        baseRevision: i
      }, this.history.execute({
        label: `生成前成本预算评估 (${t.proposal.planId})`,
        apply: () => l
      }), this.publishedRevision = i, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const o = this.getAuthoritativeProject(), t = co(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (h) => ({
            ...h,
            revision: p,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(h.pendingNeedsMeCards ?? []).filter(
                (_) => _.planId !== e.plan.planId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = p;
      }
      return this.emit(), t;
    }
    if (t.cancelled) {
      this.activeExecutionPlan = null;
      const p = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (h) => ({
          ...h,
          revision: p,
          updatedAt: a,
          pendingNeedsMeCards: (h.pendingNeedsMeCards ?? []).filter(
            (_) => _.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = p, this.emit(), t;
    }
    const i = this.allocateNextRevision(), n = {
      ...o,
      revision: i,
      updatedAt: a,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (p) => p.planId !== e.plan.planId
      )
    }, l = {
      ...t.approvedPlan,
      baseRevision: i
    }, c = co(n, {
      plan: l,
      action: "approve_plan",
      timestampIso: a
    }), d = c.ok && !c.cancelled ? c.approvedPlan : l, m = c.ok && !c.cancelled ? c.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => n
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: d,
      approvalToken: m
    };
  }
  async executeActivePlanDemo(e = {}) {
    return this.executeActivePlan(async (o) => e.simulateFailureStepId && o.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
      ok: !0,
      actualCostUsd: o.estimatedCostUsd,
      outputUri: `ovs://generated/${o.stepId}_${o.inputFingerprintSha256.slice(0, 8)}.mov`
    });
  }
  async executeActivePlanWithFal(e) {
    const o = this.executionRequests, t = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (i) => {
      if (i.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const n = t.get(i.stepId) ?? e(i, o.find((d) => d.stepId === i.stepId));
      t.set(i.stepId, n);
      const { result: l, ledger: c } = await n;
      return c && a.set(i.stepId, c), l;
    }, a);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await yi(a, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return i;
    const n = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const p of a.stepFingerprintCache ?? [])
      c.set(p.fingerprintSha256, p);
    for (const p of i.newCacheEntries)
      c.set(p.fingerprintSha256, p);
    const d = (a.pendingNeedsMeCards ?? []).filter(
      (p) => p.planId !== t.planId
    ), m = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (p) => ({
        ...p,
        revision: n,
        updatedAt: l,
        permissionMode: i.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...i.newLedgerEntries.map((h) => o?.get(h.stepId) ?? h)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            lo(p.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = n, i.ok && (this.activeExecutionPlan = null), this.emit(), i;
  }
  /**
   * Deterministic interactive demo: seeds Clips #1/#2/#4 + audio in SHA-256
   * fingerprint cache (`CACHED $0.00`), then plans partial rerun where only
   * edited Clip #3 Hero Shot (`$0.38`) + Local Grade (`$0.00`) run.
   */
  runDemoCostApprovalScenario() {
    const e = this.getAuthoritativeProject(), o = (/* @__PURE__ */ new Date()).toISOString(), t = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: ft({
          normalizedPrompt: "Macro studio dolly reveal of anodized aluminum chassis",
          assetLockIds: ["lock_brand_chassis"],
          seedAnchor: 4201,
          clipDurationSec: 4
        }),
        providerId: "veo",
        outputUri: "ovs://media/hook-macro-reveal.mov",
        assetLockIds: ["lock_brand_chassis"],
        seedAnchor: 4201,
        savedBaselineCostUsd: 0.45,
        cachedAtIso: o
      },
      {
        stepId: "step_clip_02",
        targetClipIds: ["clip_hero"],
        fingerprintSha256: ft({
          normalizedPrompt: "Smooth 180-degree studio orbit, crisp specular highlights",
          assetLockIds: ["lock_brand_chassis"],
          seedAnchor: 8821,
          clipDurationSec: 6
        }),
        providerId: "kling",
        outputUri: "ovs://media/hero-orbit-kling.mov",
        assetLockIds: ["lock_brand_chassis"],
        seedAnchor: 8821,
        savedBaselineCostUsd: 0.32,
        cachedAtIso: o
      },
      {
        stepId: "step_audio_bgm",
        targetClipIds: ["clip_bgm_01"],
        fingerprintSha256: ft({
          normalizedPrompt: "Upbeat commercial 120BPM bed + voice ducking",
          assetLockIds: [],
          seedAnchor: null,
          clipDurationSec: 15
        }),
        providerId: "ovs.local.zero-cost",
        outputUri: "ovs://media/bgm-120bpm.wav",
        assetLockIds: [],
        seedAnchor: null,
        savedBaselineCostUsd: 0.25,
        cachedAtIso: o
      }
    ], a = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (i) => ({
        ...i,
        revision: a,
        updatedAt: o,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: t
      })
    }), this.publishedRevision = a, this.planExecution({
      planId: "plan_hero_partial_rerun",
      projectPath: e.orcaConnection?.boundProjectPath ?? "brand-promo.ovs.json",
      permissionMode: "ask_before_generating",
      pausedNodeId: "step_clip_03_hero",
      steps: [
        {
          stepId: "step_clip_01",
          kind: "hero_shot",
          labelZh: "镜头 #1 开场特写（未改动 · 复用缓存）",
          targetClipIds: ["clip_hook"],
          prompt: "Macro studio dolly reveal of anodized aluminum chassis",
          assetLockIds: ["lock_brand_chassis"],
          seedAnchor: 4201,
          clipDurationSec: 4,
          externalProviderId: "veo",
          externalUnitPriceUsd: 0.45
        },
        {
          stepId: "step_clip_02",
          kind: "hero_shot",
          labelZh: "镜头 #2 环绕主镜（未改动 · 复用缓存）",
          targetClipIds: ["clip_hero"],
          prompt: "Smooth 180-degree studio orbit, crisp specular highlights",
          assetLockIds: ["lock_brand_chassis"],
          seedAnchor: 8821,
          clipDurationSec: 6,
          externalProviderId: "kling",
          externalUnitPriceUsd: 0.32
        },
        {
          stepId: "step_audio_bgm",
          kind: "audio_mix",
          labelZh: "全局音频与配音混音（未改动 · 复用缓存）",
          targetClipIds: ["clip_bgm_01"],
          prompt: "Upbeat commercial 120BPM bed + voice ducking",
          assetLockIds: [],
          clipDurationSec: 15
        },
        {
          stepId: "step_clip_03_hero",
          kind: "hero_shot",
          labelZh: "镜头 #3 片尾光效精修（已改提示词 · 需重算）",
          targetClipIds: ["clip_cta"],
          prompt: "Golden hour metallic logo lockup reveal with volumetric flare",
          assetLockIds: ["lock_brand_chassis"],
          seedAnchor: 9903,
          clipDurationSec: 5,
          externalProviderId: "kling-pro-hero",
          externalUnitPriceUsd: 0.38
        },
        {
          stepId: "step_local_grade",
          kind: "color_grade",
          labelZh: "本地风格调色与卡点合成（本地零成本）",
          targetClipIds: ["clip_cta"],
          prompt: "warm cinema finish",
          clipDurationSec: 5,
          baselinePaidCostUsd: 0.18
        }
      ]
    });
  }
  /**
   * Deterministic interactive demo: switches to Auto mode with $1.50 cap,
   * completes Step 1 ($0.85, logged to Cost Ledger + cached), then triggers
   * `402 BUDGET_CAP_EXCEEDED` on Step 2 ($0.90) and auto-falls back to Ask mode.
   */
  async runDemoBudgetCapCircuitBreakerScenario() {
    this.updateBudgetGuard({
      runCostCapUsd: 1.5,
      projectCostCapUsd: 5,
      cycleCostCapUsd: Math.max(
        this.getAuthoritativeProject().budgetGuard?.cycleCostCapUsd ?? 20,
        20
      ),
      maxRetriesPerStep: 2,
      autoFallbackToAskOnCap: !0
    }), this.setExecutionPermissionMode("generate_without_asking");
    const e = this.planExecution({
      planId: "plan_auto_cap_demo",
      projectPath: "brand-promo.ovs.json",
      permissionMode: "generate_without_asking",
      budgetGuard: {
        runCostCapUsd: 2,
        projectCostCapUsd: 5,
        cycleCostCapUsd: 20,
        maxRetriesPerStep: 2,
        autoFallbackToAskOnCap: !0
      },
      steps: [
        {
          stepId: "step_auto_hero_1",
          kind: "hero_shot",
          labelZh: "主镜精修 A（已完成并缓存）",
          targetClipIds: ["clip_hook"],
          prompt: "Hero shot A auto batch",
          assetLockIds: ["lock_brand_chassis"],
          seedAnchor: 5101,
          clipDurationSec: 4,
          externalProviderId: "kling-pro-hero",
          externalUnitPriceUsd: 0.85
        },
        {
          stepId: "step_auto_hero_2",
          kind: "hero_shot",
          labelZh: "主镜精修 B（触发 $1.50 单次熔断）",
          targetClipIds: ["clip_hero"],
          prompt: "Hero shot B auto batch",
          assetLockIds: ["lock_brand_chassis"],
          seedAnchor: 5102,
          clipDurationSec: 6,
          externalProviderId: "veo-pro-hero",
          externalUnitPriceUsd: 0.9
        }
      ]
    });
    return this.activeExecutionPlan = e.proposal, await this.executeActivePlanDemo();
  }
  triggerMultiBotConflict(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = (t.conflictSessions ?? []).find(
      (p) => p.status === "open" || p.status === "escalated_manual"
    ), i = a && e.length === 1 ? ki(t, a, e[0], o) : Ii(t, e, o), n = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...i.session,
      baseRevision: n,
      sourcePatches: i.session.sourcePatches.map((p) => ({
        ...p,
        expectedRevision: n
      })),
      candidates: i.session.candidates.map((p) => ({
        ...p,
        patchPayload: {
          ...p.patchPayload,
          expectedRevision: n
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (p) => p.conflictId !== c.conflictId
      ),
      c
    ], m = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (p) => p.conflictId !== c.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (p) => ({
        ...p,
        revision: n,
        updatedAt: l,
        conflictSessions: d,
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = n, this.emit(), {
      ...i,
      session: c
    };
  }
  /**
   * Deterministic interactive demo: 2 Bots (`visual-grade-bot` + `audio-beat-bot`)
   * concurrently edit `clip_hero` on disjoint paramGroups -> synthesizes
   * `hybrid_merged` candidate (`<= 300ms`), scores 4 axes, and opens NeedsMe card.
   */
  runDemoMultiBotConflictScenario() {
    const e = this.getAuthoritativeProject(), o = e.tracks.find((i) => i.kind === "video")?.clips[1]?.id ?? e.tracks.find((i) => i.kind === "video")?.clips[0]?.id ?? "clip_hero", t = {
      patchId: "patch_conflict_visual_grade",
      authorBotId: "visual-grade-bot",
      mode: "propose_only",
      expectedRevision: e.revision,
      gradeParams: {
        exposure: 0.24,
        contrast: 1.18,
        saturation: 1.16,
        temperature: 0.34,
        lutId: "lut_preset_teal_orange",
        lutStrength: 0.88
      },
      summaryZh: "视觉调色 Bot：电影暖调高反差增强",
      targetAnchor: `clip:${o}`
    }, a = {
      patchId: "patch_conflict_audio_beat",
      authorBotId: "audio-beat-bot",
      mode: "propose_only",
      expectedRevision: e.revision,
      audioMixParams: {
        targetLufs: -14,
        duckingEnabled: !0,
        duckingAttenuationDb: -9,
        voiceSpeakingRate: 1.05
      },
      timelineEdits: [
        {
          action: "snap_to_beats",
          trackId: "V1",
          clipId: o,
          payload: { toleranceSec: 1.2 }
        }
      ],
      summaryZh: "音频节拍 Bot：副歌重拍精准卡点与人声压低背景乐",
      targetAnchor: `clip:${o}`
    };
    return this.triggerMultiBotConflict([t, a], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const o = this.getAuthoritativeProject(), t = Pi(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: c,
            updatedAt: d,
            conflictSessions: (m.conflictSessions ?? []).map(
              (p) => p.conflictId === e.conflictId && p.status !== "resolved" ? {
                ...p,
                baseRevision: c,
                sourcePatches: p.sourcePatches.map((h) => ({
                  ...h,
                  expectedRevision: c
                })),
                candidates: p.candidates.map((h) => ({
                  ...h,
                  patchPayload: {
                    ...h.patchPayload,
                    expectedRevision: c
                  }
                }))
              } : p
            ),
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (p) => p.conflictId !== e.conflictId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = c, this.emit();
      }
      return t;
    }
    const a = this.allocateNextRevision(), i = a === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === t.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: a }) : c
    ), n = {
      ...t.project,
      revision: a,
      conflictAuditLog: i
    }, l = i?.[i.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => n
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: l,
      project: n
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = Si(o, e);
    if (!t.ok)
      return t;
    const a = this.allocateNextRevision(), i = {
      ...t.project,
      revision: a
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => i
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: i
    };
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((i) => i.decisionId === e))
      return;
    const t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (i) => ({
        ...i,
        revision: t,
        updatedAt: a,
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
          (n) => n.decisionId !== e
        )
      })
    }), this.publishedRevision = t, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const o = this.getAuthoritativeProject();
    return o.collaborationRoom ? o.collaborationRoom : St(
      e.length > 0 ? e : Ne(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? St(
      Ne(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...a,
      roomMode: o?.roomMode ?? a.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : a.linkedBotIds,
      defaultResponderBotId: e
    }, n = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `切换默认负责人 (${e ?? "未指定"})`,
      apply: (c) => ({
        ...c,
        revision: n,
        updatedAt: l,
        defaultResponderBotId: e,
        linkedBotIds: i.linkedBotIds,
        collaborationRoom: i
      })
    }), this.publishedRevision = n, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = o.filter(
      (h) => h.origin === "orca_real_bot" && h.linkState === "linked_ready"
    ), n = i.length > 0 ? "orca_linked_group" : "local_builtin_studio", l = i.map((h) => h.botId);
    let c = a?.defaultResponderBotId ?? t.defaultResponderBotId ?? null;
    n === "orca_linked_group" ? (!c || !o.some((h) => h.botId === c)) && (c = i.find((h) => h.isDefaultLead)?.botId ?? i[0]?.botId ?? null) : (!c || !Ne().some((h) => h.botId === c)) && (c = "director-bot");
    const d = {
      roomMode: n,
      defaultResponderBotId: c,
      linkedBotIds: l,
      messages: a?.messages ?? []
    }, m = this.allocateNextRevision(), p = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (h) => ({
        ...h,
        revision: m,
        updatedAt: p,
        linkedBotIds: l,
        defaultResponderBotId: c,
        collaborationRoom: d
      })
    }), this.publishedRevision = m, this.emit(), d;
  }
  appendCollaborationMessages(e, o = []) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const t = e.map((c) => vt.parse(c)), a = this.getCollaborationRoom(o), i = {
      ...a,
      messages: [...a.messages, ...t]
    }, n = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "追加协作消息",
      apply: (c) => ({
        ...c,
        revision: n,
        updatedAt: l,
        collaborationRoom: i
      })
    }), this.publishedRevision = n, this.emit(), i;
  }
  updateCollaborationMessageTurnState(e, o) {
    const a = this.getAuthoritativeProject().collaborationRoom;
    if (!a) return;
    let i = !1;
    const n = a.messages.map((d) => d.messageId !== e || !d.turnTrace ? d : (i = !0, {
      ...d,
      turnTrace: {
        ...d.turnTrace,
        state: o,
        toolCalls: d.turnTrace.toolCalls.map(
          (m) => o === "interrupted" && m.status === "running" ? { ...m, status: "interrupted" } : m
        )
      }
    }));
    if (!i) return;
    const l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `更新协作轮次状态 (${o})`,
      apply: (d) => ({
        ...d,
        revision: l,
        updatedAt: c,
        collaborationRoom: {
          ...a,
          messages: n
        }
      })
    }), this.publishedRevision = l, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ne(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = this.getCollaborationRoom(t), i = xi(a, t, {
      content: e.content,
      explicitMentions: e.explicitMentions,
      attachments: e.attachments
    });
    if (!i.ok)
      return {
        ok: !1,
        statusCode: i.statusCode,
        code: i.code,
        messageZh: i.messageZh
      };
    const n = (/* @__PURE__ */ new Date()).toISOString(), l = e.sourceCarrier ?? "desktop-standalone", c = `msg_u_${uo(`${a.messages.length}:${e.content}:${n}`).slice(0, 10)}`, d = vt.parse({
      messageId: c,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      mentions: [...i.mentions],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: l,
      createdAtIso: n
    }), m = i.routedToBotIds[0], h = t.find((u) => u.botId === m)?.displayName ?? "分镜导演", _ = Date.now();
    let b, C = "", B = "ovs.timeline.inspect", F = "已完成当前工程时间线与参数检查";
    if (i.slashCommand === "/plan") {
      const u = this.runDemoCostApprovalScenario();
      B = "ovs_plan_execution", F = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}`, C = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else if (i.slashCommand === "/route-models") {
      const u = this.previewShotModelRouting(!0), A = u.filter(
        (N) => N.chosenChannel === "local_motion_graphic_ae"
      ).length;
      B = "ovs_select_shot_model", F = `${A} 镜走本地动效 $0.00，${u.length - A} 镜走已选云端模型`, C = `智能镜头选模完成：${A} 个文字/包装镜头直走本地动效 $0.00，${u.length - A} 个实拍主镜匹配已勾选云端模型。`;
    } else {
      const u = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), A = i.slashCommand === "/grade" ? u || "把画面调暖一点" : i.slashCommand === "/beat-snap" ? u || "副歌重拍再卡紧一点" : u || "优化当前片段节奏与画面表现", N = this.dispatchNaturalLanguageInstruction(A);
      b = N.patch?.patchId, B = N.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", F = N.summaryZh, C = N.summaryZh;
    }
    const W = Math.max(4, Date.now() - _), z = `msg_b_${uo(`${c}:${m}:${n}`).slice(0, 10)}`, E = (e.attachments?.length ?? 0) + i.extractedFilePaths.length, U = vt.parse({
      messageId: z,
      senderType: "bot",
      senderId: m,
      senderName: h,
      content: i.isOfflineBuiltin ? `本地预览：${C}` : C,
      mentions: [],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: l,
      ...b ? { linkedProposalId: b } : {},
      turnTrace: {
        turnId: `turn_${z}`,
        state: "done",
        thinkingSummary: i.routingKind === "explicit_mention" ? `已按 @点名路由至「${h}」（默认负责人保持不变）${E > 0 ? `，读取 ${E} 个附加素材` : ""}。` : i.isOfflineBuiltin ? `由「${h}」生成本地预览供你确认${E > 0 ? `，已关联 ${E} 个本地文件` : ""}。` : `已路由至默认负责人「${h}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${z}`,
            toolName: B,
            argsPreview: JSON.stringify({
              routing: i.routingKind,
              attachments: E,
              slashCommand: i.slashCommand ?? null
            }),
            durationMs: W,
            status: "succeeded",
            outputSummary: F
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([d, U], t), {
      ok: !0,
      statusCode: 200,
      userMessage: d,
      replyMessage: U,
      routedToBotIds: i.routedToBotIds,
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      summaryZh: C,
      ...b ? { linkedPatchId: b } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return ba(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return ya(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.allocateNextRevision(), o = this.history.undo();
    return o ? (this.publishedRevision = e, this.syncSelectionAfterHistoryRestore(o), this.lastTimelineError = null, this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.allocateNextRevision(), o = this.history.redo();
    return o ? (this.publishedRevision = e, this.syncSelectionAfterHistoryRestore(o), this.lastTimelineError = null, this.emit(), !0) : !1;
  }
}
async function tn(y) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = y;
  let l = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (!l && a?.bindAndWatchProjectFile && (l = await n(), !l))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!a?.runGitHubAction)
    return t.setGitHubBinding({
      status: "auth_required",
      authGuidanceText: "请在终端运行 gh auth login 完成本机 GitHub 登录，工作台不会采集任何明文 Token。",
      managedByBot: !0
    }), {
      invokedIpc: !1,
      cancelled: !1,
      statusMessage: "请先在桌面端通过 gh auth login 登录 GitHub CLI。"
    };
  if (!l)
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  try {
    const c = o?.repoFullName?.trim(), d = await a.runGitHubAction({
      action: e,
      projectFilePath: l,
      ...c ? { repoFullName: c } : {},
      ...o?.branchName ? { branchName: o.branchName } : {},
      ...o?.commitMessage ? { commitMessage: o.commitMessage } : {},
      ...o?.prTitle ? { prTitle: o.prTitle } : {}
    });
    if (t.setGitHubBinding(d.binding), d.ok) {
      const m = [];
      return d.repoUrl && m.push(d.repoUrl), d.commitSha && m.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && m.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((h) => d.message.includes(h)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Ye(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Ye(c)
    };
  }
}
const It = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Ri,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Co({
  store: y,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: l = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: h = "import-group",
  initialProvisioningMode: _ = "safe_bridge_guided",
  initialExistingGroups: b,
  initialPluginProposalsPopoverOpen: C = !1,
  initialOrcaHostProbe: B = null,
  initialDiscoveredBots: F = null,
  initialRoomMessages: W,
  initialTheme: z = "dark",
  botClockNowMs: E
} = {}) {
  const U = P.useMemo(
    () => Ci(o),
    [o]
  ), u = P.useMemo(
    () => y ?? new en(),
    [y]
  ), A = P.useRef(null), [N, K] = P.useState(
    () => u.getSnapshot()
  ), [$, q] = P.useState(t), [Y, ce] = P.useState(z), [de, fe] = P.useState(
    n
  ), M = ka(A, {
    leftHubActive: U.embedBotChat,
    rightDrawerOpen: de
  }), [ne, T] = P.useState(
    l
  ), [k, O] = P.useState(
    c
  ), [ve, ue] = P.useState(!1), [Ge, we] = P.useState(
    C
  ), [Je, Mt] = P.useState(
    m
  ), [No, J] = P.useState(null), [wo, re] = P.useState("info"), [$o, be] = P.useState(null), [et, Bt] = P.useState(
    p
  ), [Do, Oo] = P.useState(h), [pe, tt] = P.useState(_), [Et, At] = P.useState(() => b ?? []), [Lo, Nt] = P.useState(!1), [jo, Ce] = P.useState(!1), [Fo, He] = P.useState(null), [Uo, ee] = P.useState(null), [Go, le] = P.useState("info"), [Ho, ot] = P.useState(!1), [Zo, st] = P.useState(!1), [Vo, te] = P.useState(null), [wt, it] = P.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [zo, Wo] = P.useState(
    null
  );
  P.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && Wo(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Ko, qo] = P.useState(null), [Qo, Xo] = P.useState({}), [Yo, Jo] = P.useState([]), [V, Ze] = P.useState(
    () => F && F.length > 0 ? F : Ne(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [es, $t] = P.useState(
    void 0
  ), [at, Dt] = P.useState(
    a
  ), [$e, Ve] = P.useState(
    i
  ), [ts, os] = P.useState(null), [ss, is] = P.useState("otio"), [Ot, as] = P.useState(!1), [oe, se] = P.useState(
    d
  ), [ns, rs] = P.useState(50), [ye, ie] = P.useState(null), [De, ke] = P.useState(null), [nt, rt] = P.useState(!1), [lt, Lt] = P.useState(!1), [jt, Ft] = P.useState(!1), [ls, Ut] = P.useState({}), [Gt, cs] = P.useState(), Re = P.useRef(!1);
  P.useEffect(() => {
    if ($e) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && Lt(r);
    }).catch(() => {
      s && Lt(!1);
    }), () => {
      s = !1;
    };
  }, [e, $e]);
  const [ds, Ht] = P.useState(!1), [us, w] = P.useState(null), [ps, G] = P.useState(null), [Oe, Ie] = P.useState(
    B
  ), [Zt, he] = P.useState(!1), [Z, _e] = P.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [hs, ms] = P.useState(null), [gs, ze] = P.useState(null), [fs, We] = P.useState(!1), [vs, Pe] = P.useState(
    null
  );
  P.useEffect(() => (K(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    K(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && _e((g) => g === r ? g : r);
  })), [u]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((f) => {
      u.mergeExternalProjectDocument(f);
    }), g = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && _e(f.filePath), f.project ? (u.mergeExternalProjectDocument(f.project), ze(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`)) : f.error && u.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      });
    }), v = e.onThemeChange((f) => {
      ce(f);
    });
    return e.discoverStudioBots && !F ? (he(!0), e.discoverStudioBots({ activeProjectPath: Z }).then((f) => {
      if (!s) return;
      const I = Array.isArray(f?.discoveredBots) ? f.discoveredBots : [];
      Ie(f), Ze(I), $t(f?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!f?.runtimeReachable,
        connectedBotNames: I.filter((x) => x.origin === "orca_real_bot" && x.linkState === "linked_ready").map((x) => x.botId)
      }), u.syncDiscoveredStudioBots(I);
    }).catch(() => {
      s && Ie(It);
    }).finally(() => {
      s && he(!1);
    })) : e.probeOrcaHost && !B && (he(!0), e.probeOrcaHost().then((f) => {
      s && (Ie(f), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }));
    }).catch(() => {
      s && Ie(It);
    }).finally(() => {
      s && he(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      s && (ms(f), f.boundProjectPath && _e(f.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), g?.(), v();
    };
  }, [e, u, B]), P.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const g = r.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), P.useEffect(() => {
    if (typeof window > "u" || M.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', g = (x) => {
      if (!x || typeof HTMLElement > "u" || !(x instanceof HTMLElement)) return !1;
      const j = x.tagName;
      return j === "INPUT" || j === "TEXTAREA" || j === "SELECT" || x.isContentEditable ? !0 : !!x.closest?.('[contenteditable="true"]');
    }, v = (x) => {
      if (!x || typeof Element > "u" || !(x instanceof Element)) return !1;
      if (x.closest?.(s))
        return !0;
      try {
        if (x.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, f = () => {
      if (typeof document > "u") return !1;
      const x = A.current ? [A.current, document] : [document];
      for (const j of x) {
        if (j.querySelector(r))
          return !0;
        try {
          if (j.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, I = (x) => {
      x.key === "Escape" && (x.defaultPrevented || at || $e || Je || et || ne || k || ve || Ge || g(x.target) || v(x.target) || typeof document < "u" && (g(document.activeElement) || v(document.activeElement)) || f() || (x.preventDefault(), M.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", I, !1), () => window.removeEventListener("keydown", I, !1);
  }, [
    M.expandedZone,
    M.restoreExpandedZone,
    at,
    $e,
    Je,
    et,
    ne,
    k,
    ve,
    Ge
  ]), P.useEffect(() => {
    if (!nt) return;
    const s = N.project.settings.fps, r = Ia(N.project, 15), g = setInterval(() => {
      const v = u.getSnapshot().project.playhead.value, f = v + 2 >= r ? 0 : v + 2;
      u.scrubPlayhead(D(f, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(g);
  }, [nt, N.project.settings.fps, u]);
  const { project: R } = N, me = Ue(R), Vt = me?.id === Gt?.clipId ? me?.takes.find((s) => s.id === Gt?.takeId) : void 0, bs = me && Vt ? { ...me, mediaRef: Vt.mediaRef } : me, zt = R.nodeGraphs.find((s) => s.id === me?.nodeGraphId) ?? R.nodeGraphs[0] ?? null, Le = R.pendingBotPatches ?? [], ys = async () => {
    if (!(jt || !e?.importMediaFiles)) {
      Ft(!0);
      try {
        const s = await e.importMediaFiles();
        if (!s.length || u.getSnapshot().project.id !== R.id) return;
        if (u.importMediaFiles(s)) {
          Ut((g) => ({ ...g, ...Object.fromEntries(s.map((v) => [v.filePath, v.playbackUrl])) }));
          const r = Ue(u.getSnapshot().project);
          r && u.scrubPlayhead(r.timelineStart), w(`已导入 ${s.length} 个素材。`);
        }
      } catch (s) {
        G(s instanceof Error ? s.message : "无法导入素材。");
      } finally {
        Ft(!1);
      }
    }
  }, Wt = (s, r) => {
    const g = s.takeCandidates ?? [];
    u.addFalTakeCandidates(g, r), Ut((v) => ({
      ...v,
      ...Object.fromEntries(g.flatMap((f) => {
        const I = s.playbackUrls?.[f.id];
        return I ? [[f.mediaRef.uri, I]] : [];
      }))
    }));
  }, ks = async (s) => {
    if (!lt || !e?.falRunQueue || Re.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Re.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && u.getSnapshot().project.id === s.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), Wt(r, s.durationSec ?? 5)), r;
    } finally {
      Re.current = !1;
    }
  }, Is = async () => {
    if (Re.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((x) => x.enabledByUser && !x.cacheHit && x.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !lt || !r) {
      const x = await u.executeActivePlanDemo();
      x && w(`离线演示 · ${x.messageZh}`);
      return;
    }
    const g = R.modelPoolConfig ?? Pt, v = Ni(g.customFalEndpoints).filter((x) => x.modality === "video" && g.enabledModelIds.includes(x.modelId));
    Re.current = !0;
    const f = [];
    let I = "";
    try {
      w("正在生成真实候选镜头…");
      const x = await u.executeActivePlanWithFal(async (j, S) => {
        const L = v.find((gt) => gt.modelId === j.providerId) ?? v.find((gt) => gt.category === "text-to-video");
        if (!L)
          return I = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: I } };
        const Ee = Math.min(45, Math.max(2, S?.clipDurationSec ?? 5)), xe = S?.params, ge = await e.falRunQueue({
          projectId: R.id,
          clipId: j.targetClipIds[0] ?? "new-shot",
          prompt: S?.prompt || j.labelZh,
          endpointIds: [L.modelId],
          durationSec: Ee,
          resolution: "480p",
          confirmedMaxCostUsd: j.estimatedCostUsd,
          startImageUrl: typeof xe?.startImageUrl == "string" ? xe.startImageUrl : void 0,
          videoUrl: typeof xe?.videoUrl == "string" ? xe.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return ge.ok ? f.push({ result: ge, durationSec: Ee }) : I = ge.messageZh, {
          ledger: ge.ledgerEntry,
          result: {
            ok: ge.ok,
            actualCostUsd: ge.settledCostUsd,
            outputUri: ge.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: ge.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== R.id) return;
      for (const j of f) Wt(j.result, j.durationSec);
      w(I || x?.messageZh || "生成任务未完成。");
    } catch (x) {
      G(x instanceof Error ? x.message : "无法执行生成计划。");
    } finally {
      Re.current = !1;
    }
  }, Se = R.pendingNeedsMeCards ?? [], Kt = R.conflictSessions ?? [], qt = R.conflictAuditLog ?? [], je = R.botPresence ?? [], Ps = R.botActions ?? [], [Ss, Qt] = P.useState(
    () => E ?? Date.now()
  ), ct = E ?? Ss;
  P.useEffect(() => {
    if (E !== void 0 || je.length === 0) return;
    Qt(Date.now());
    const s = setInterval(() => {
      Qt(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [E, je]);
  const xs = je.filter(
    (s) => Pa(s, ct)
  ).length, dt = De?.patch ?? (ye ? Le.find((s) => s.patchId === ye) : Le.find((s) => !!s.gradeParams)) ?? null;
  P.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Se)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Se]);
  const Xt = P.useMemo(() => {
    const s = R.collaborationRoom ?? St(
      V,
      W ?? [],
      R.defaultResponderBotId
    );
    return s.messages.length === 0 && W && W.length > 0 ? { ...s, messages: [...W] } : s;
  }, [
    R.collaborationRoom,
    R.defaultResponderBotId,
    V,
    W
  ]), Te = Xt.defaultResponderBotId ?? R.defaultResponderBotId ?? V.find((s) => s.isDefaultLead)?.botId ?? V[0]?.botId ?? null, Cs = V.find((s) => s.botId === Te) ?? null, Q = P.useMemo(
    () => V.filter(
      (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready"
    ),
    [V]
  ), Rs = P.useMemo(
    () => _i({
      roomMode: Q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Oe?.runtimeReachable,
      linkedBotCount: Q.length
    }),
    [Q.length, Oe?.runtimeReachable]
  );
  P.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: Z,
      activeProjectRevision: R.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Te,
      linkedStudioBots: Q.map((s) => s.botId),
      permissionMode: R.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Se.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    Z,
    R.revision,
    o,
    Te,
    Q,
    R.permissionMode,
    Se
  ]);
  const Me = () => {
    if (e?.discoverStudioBots) {
      he(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: Z
      }).then((s) => {
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Ie(s), Ze(r), $t(s?.probeDurationMs), u.syncDiscoveredStudioBots(r), J(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        he(!1);
      });
      return;
    }
    ht();
  }, _s = (s, r, g) => {
    const f = V.find((I) => I.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: f,
        projectPath: Z,
        action: r,
        attachVideoStudioMcp: g
      }).then((I) => {
        be(null), re(I.ok ? "success" : "error"), J(I.messageZh), I.ok && Me();
      });
      return;
    }
    Ze(
      (I) => I.map((x) => {
        if (x.botId !== s) return x;
        const j = r === "bind", S = j && (x.signals.hasVideoStudioMcp || !!g);
        return {
          ...x,
          linkState: j ? S ? "linked_ready" : "needs_mcp_setup" : x.signals.hasVideoStudioMcp || x.signals.installedOvsSkills.length > 0 || x.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...x.signals,
            hasVideoStudioMcp: S,
            explicitProjectBinding: j
          }
        };
      })
    ), be(null), re("success"), J(
      r === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, Yt = () => {
    const s = V.filter(
      (I) => I.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((I) => I.linkState !== "unrelated_hidden"), g = s.filter((I) => I.linkState === "unrelated_hidden"), v = (I) => ({
      botId: I.botId,
      displayName: I.displayName,
      agent: I.agent,
      specialtySummary: I.specialtySummary,
      hasVideoStudioMcp: I.signals.hasVideoStudioMcp,
      installedOvsSkills: [...I.signals.installedOvsSkills],
      soulCapabilityTag: I.signals.soulCapabilityTag,
      paused: I.paused,
      linkState: I.linkState,
      ...I.hostLabel !== void 0 ? { hostLabel: I.hostLabel } : {},
      ...I.isRemoteHost !== void 0 ? { isRemoteHost: I.isRemoteHost } : {},
      ...I.server !== void 0 ? { server: I.server } : {}
    }), f = [];
    return r.length > 0 && f.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: pe,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(v)
    }), g.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: pe,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(v)
    }), f;
  }, Jt = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Nt(!0), te(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(pe),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        tt(s), At(
          r.length > 0 ? r : Yt()
        );
      }).catch((s) => {
        te(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Nt(!1);
      });
      return;
    }
    b || At(Yt());
  }, ut = (s) => {
    Oo(s), te(null), ee(null), Bt(!0), Jt();
  }, Ts = (s) => {
    if (te(null), e?.importOrcaGroupToProject) {
      Ce(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: Z
      }).then((S) => {
        He(S), it(S.groupName), le("success"), ee(
          S.messageZh ?? `已成功接入并绑定团队「${S.groupName}」。`
        ), S.defaultResponderBotId && u.setDefaultResponderBotId(S.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: S.linkedBotIds
        }), Me();
      }).catch((S) => {
        te(
          S instanceof Error ? S.message : "接入团队失败"
        );
      }).finally(() => {
        Ce(!1);
      });
      return;
    }
    const r = Et.find((S) => S.groupId === s.groupId), g = [
      ...r?.members ?? [],
      ...V.filter((S) => S.origin === "orca_real_bot").map((S) => ({
        botId: S.botId,
        displayName: S.displayName,
        agent: S.agent,
        specialtySummary: S.specialtySummary,
        hasVideoStudioMcp: S.signals.hasVideoStudioMcp,
        installedOvsSkills: [...S.signals.installedOvsSkills],
        soulCapabilityTag: S.signals.soulCapabilityTag,
        paused: S.paused,
        linkState: S.linkState,
        ...S.hostLabel !== void 0 ? { hostLabel: S.hostLabel } : {},
        ...S.isRemoteHost !== void 0 ? { isRemoteHost: S.isRemoteHost } : {},
        ...S.server !== void 0 ? { server: S.server } : {}
      }))
    ], v = new Map(g.map((S) => [S.botId, S])), f = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((S) => v.get(S)).filter((S) => !!S) : r?.members ?? [];
    if (f.length === 0) {
      te("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const I = f.find((S) => S.botId === s.defaultResponderBotId) ?? f[0], x = s.groupName ?? r?.name ?? "Orca 协作群", j = f.map((S) => S.displayName);
    it(x), I && u.setDefaultResponderBotId(I.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((S) => S.botId)
    }), He({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: pe,
      groupName: x,
      linkedBotIds: f.map((S) => S.botId),
      defaultResponderBotId: I?.botId ?? null,
      memberStatuses: f.map((S, L) => ({
        roleKey: `group-member-${L + 1}`,
        requestedName: S.displayName,
        displayName: S.displayName,
        botId: S.botId,
        state: S.hasVideoStudioMcp || s.attachMissingMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: S.botId === I?.botId,
        hasVideoStudioMcp: S.hasVideoStudioMcp || !!s.attachMissingMcp
      })),
      ...pe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: po(
          x,
          j,
          Z
        )
      } : {},
      messageZh: `已接入团队「${x}」（共 ${f.length} 位成员：${j.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    }), le("success"), ee(
      `已接入团队「${x}」（共 ${f.length} 位成员：${j.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    );
  }, eo = async (s) => {
    He(s), tt(s.modeUsed), it(s.groupName);
    const r = s.memberStatuses.filter(
      (I) => I.state === "ready_linked"
    ).length, g = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || g) {
      ot(!1), le("success"), ee(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Me();
      return;
    }
    const v = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (v ? await Be(v) : !1) ? (ot(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (le("info"), ee(
      s.targetHintZh ?? s.messageZh ?? qe
    )) : (le("warning"), ee(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (le("info"), ee(
      s.targetHintZh ?? s.messageZh ?? qe
    ))) : (ot(!0), le("warning"), ee(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Me();
  }, Ms = (s) => {
    if (te(null), e?.provisionTeamFromTemplate) {
      Ce(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: Z
      }).then((L) => eo(L)).catch((L) => {
        te(
          L instanceof Error ? L.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ce(!1);
      });
      return;
    }
    const r = Bi(s.templateId);
    if (!r) return;
    const g = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((L) => s.selectedRoleKeys.includes(L.roleKey)) : r.members, v = s.groupName?.trim() || r.defaultGroupName, f = g.map((L, Ee) => {
      const xe = s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName;
      return {
        roleKey: L.roleKey,
        requestedName: xe,
        displayName: xe,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : Ee === 0,
        hasVideoStudioMcp: !1
      };
    }), I = g.map((L, Ee) => ({
      name: s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName,
      purpose: L.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : Ee === 0
    })), x = Ei({
      groupName: v,
      members: I,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), j = I.map(
      (L) => Ai({
        name: L.name,
        purpose: L.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), S = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: x,
      targetHintZh: qe,
      offerCommands: j,
      modeUsed: pe,
      groupName: v,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...pe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: po(
          v,
          f.map((L) => L.displayName),
          Z
        )
      } : {},
      messageZh: qe
    };
    eo(S);
  }, Bs = (s) => {
    if (te(null), e?.refreshTemplateProvisioningStatus) {
      Ce(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: Z
      }).then((r) => {
        He(r), tt(r.modeUsed);
        const g = r.memberStatuses.filter(
          (v) => v.state === "ready_linked"
        ).length;
        le(g > 0 ? "success" : "info"), ee(
          r.messageZh ?? `已刷新：当前已就绪 ${g} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Me();
      }).catch((r) => {
        te(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ce(!1);
      });
      return;
    }
    le("info"), ee(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Es = (s, r) => {
    const g = async (v) => {
      if (!v.ok) {
        be(v.botPromptText || null), re("error"), J(v.messageZh);
        return;
      }
      if (v.cardPoppedInOrca === !0) {
        st(!1), be(null), re("success"), J(v.messageZh);
        return;
      }
      if (be(v.botPromptText), !await Be(v.botPromptText)) {
        st(!0), re("warning"), J(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (st(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        re("warning"), J(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      re("info"), J(v.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((v) => g(v)).catch((v) => {
        be(null), re("error"), J(
          v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const v = Ti({ name: s, purpose: r }), f = Mi(s);
      g({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: v,
        targetHintZh: f,
        messageZh: f
      });
    } catch (v) {
      be(null), re("error"), J(
        v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, to = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: Q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Q.map((g) => g.botId)
    }), Ze(
      (g) => g.map((v) => ({ ...v, isDefaultLead: v.botId === s }))
    );
    const r = V.find((g) => g.botId === s);
    w(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, pt = async () => {
    let s = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        s = (await e.continueInOrca({
          projectPath: Z ?? R.orcaConnection?.boundProjectPath ?? null
        })).messageZh;
      else if (e?.openOrcaApp) {
        const r = await e.openOrcaApp();
        s = r.ok ? "已打开 Orca 桌面端。" : r.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (r) {
      s = `无法打开 Orca：${r instanceof Error ? r.message : String(r)}`;
    }
    return qo(s), s;
  }, As = async (s) => {
    if (G(null), s.content.trim().startsWith("/handoff-orca")) {
      await pt();
      return;
    }
    if (Q.length > 0) {
      const g = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: g,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], V);
      let v;
      try {
        const f = await e?.sendRoomMessage?.({ ...s, sourceCarrier: o, requireOrca: !0 });
        v = f?.ok && f.messageId ? { messageId: f.messageId } : { error: f?.error ?? f?.messageZh ?? "当前工作台无法发送 Orca 派单。" };
      } catch (f) {
        v = { error: f instanceof Error ? f.message : String(f) };
      }
      Xo((f) => ({ ...f, [g]: v }));
      return;
    }
    const r = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Ne(Te)
    );
    if (!r.ok) {
      G(r.messageZh);
      return;
    }
    w(r.summaryZh), r.linkedPatchId && ie(r.linkedPatchId);
  }, ht = () => {
    if (!e?.probeOrcaHost) {
      Ie(It);
      return;
    }
    he(!0), e.probeOrcaHost().then((s) => {
      Ie(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      he(!1);
    });
  }, Ns = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && ht();
    });
  }, mt = async () => {
    const s = Z ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (_e(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), ze(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((g) => {
        u.setGitHubBinding(g);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, ws = async () => {
    We(!0), Pe(null);
    try {
      const s = await mt();
      if (!s)
        return Pe(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return Pe(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Pe(Ye(s)), null;
    } finally {
      We(!1);
    }
  }, $s = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), _e(s.filePath), ze(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, Ds = () => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, Z).then((s) => {
      s.ok && s.filePath && (_e(s.filePath), ze(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, Os = (s) => {
    Ht(!0), G(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), v = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: X["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: g
      };
      u.appendCollaborationMessages([v], V), w(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && ie(r.patchIds[0]);
    }).finally(() => {
      Ht(!1);
    });
  }, oo = (s, r) => {
    We(!0), Pe(null), tn({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: Z,
      bindProject: mt
    }).then((g) => {
      Pe(g.statusMessage);
    }).catch((g) => {
      Pe(Ye(g));
    }).finally(() => {
      We(!1);
    });
  }, Ls = (s) => {
    G(null);
    const r = u.dispatchNaturalLanguageInstruction(s);
    if (!r.ok) {
      G(r.summaryZh);
      return;
    }
    w(r.summaryZh), r.kind === "github_action" && r.githubAction ? (T(!1), ue(!1), O(!0), oo(r.githubAction, {
      commitMessage: s
    })) : r.patch && ie(r.patch.patchId);
  }, so = (s) => {
    G(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      G(r.error ?? "采纳提案失败");
      return;
    }
    ye === s && ie(null), w("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Fe = (s, r, g) => {
    if (G(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const v = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, f = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: v
      });
      f.ok ? (ke(null), w(
        `已采纳冲突方案（${f.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : G(f.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const v = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (v) {
        if (r.actionType === "cancel")
          u.rejectTimelineEditProposal(v), w("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const I = u.applyTimelineEditProposal(v, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          I.ok ? w("已应用时间线提案，可随时按 Cmd+Z 撤销。") : G(I.messageZh);
        } else {
          const I = u.applyTimelineEditProposal(v, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          I.ok ? w("已应用时间线提案，可随时按 Cmd+Z 撤销。") : G(I.messageZh);
        }
        return;
      }
      const f = u.getSnapshot().activeExecutionPlan;
      if (f && (!s.planId || f.planId === s.planId)) {
        const I = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, x = u.approveExecutionPlan({
          plan: f,
          action: r.actionType,
          ...g ? { stepOverrides: g } : {},
          ...I !== void 0 ? { raisedRunCostCapUsd: I } : {}
        });
        if (!x.ok) {
          G(x.messageZh);
          return;
        }
        if (x.cancelled) {
          w(x.messageZh);
          return;
        }
        Is();
        return;
      }
      if (r.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), w("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), w("已按你的选择处理待决策项。");
    }
  }, io = (s, r) => {
    const g = r.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const f = s.options.find((I) => I.actionType === "downgrade_local");
      if (f) {
        Fe(s, f);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const f = s.options.find((I) => I.actionType === "cancel");
      if (f) {
        Fe(s, f);
        return;
      }
    }
    const v = s.options.find((f) => f.recommended) ?? s.options[0];
    v && (Fe(s, v), w(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, ao = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      G(r.messageZh);
      return;
    }
    G(null), w(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, js = async (s, r) => {
    let g = r?.overlayAssets;
    if (s === "local-render" && !g && e?.captureOverlayAssets) {
      const f = u.getSnapshot().project, I = u.exportProvider.createDefaultLocalRenderSpec(f, r?.localRender);
      g = await e.captureOverlayAssets(f, I, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(s, { ...r, overlayAssets: g });
    const v = u.getSnapshot().lastExportPreview;
    if (e && v) {
      const f = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${v.fileName}.txt` : v.fileName,
        mimeType: v.mimeType,
        ...f ? { bytes: f.encode(v.content) } : {}
      });
    }
  }, Be = async (s) => {
    if (e?.copyToClipboard)
      try {
        if (await e.copyToClipboard(s) === !0) return !0;
      } catch {
      }
    try {
      if (typeof navigator < "u" && navigator.clipboard && typeof navigator.clipboard.writeText == "function")
        return await navigator.clipboard.writeText(s), !0;
    } catch {
    }
    if (typeof document < "u" && document.body && typeof document.createElement == "function" && typeof document.execCommand == "function") {
      const r = document.createElement("textarea");
      r.value = s, r.setAttribute("readonly", ""), r.style.position = "fixed", r.style.top = "-9999px", r.style.left = "-9999px", r.style.opacity = "0", document.body.appendChild(r);
      try {
        if (r.focus(), r.select(), r.setSelectionRange(0, s.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        r.parentNode && r.parentNode.removeChild(r);
      }
    }
    return !1;
  };
  return /* @__PURE__ */ H.jsxs(
    "div",
    {
      ref: A,
      className: `workbench-root aio-workbench-root ${U.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: M.layoutStyle,
      "data-theme": Y,
      "data-locale": $,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(U.embedBotChat),
      "data-resizing": String(M.isResizing),
      "data-expanded-zone": M.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ H.jsx(
          Sa,
          {
            projectName: R.name,
            locale: $,
            carrierMode: o,
            linkedGroupLabel: wt ?? (Q.length > 0 ? `Orca 协作群 · ${Q.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Cs?.displayName ?? null,
            splitCompareOpen: oe,
            pluginProposalsOpen: Ge,
            orcaConnection: R.orcaConnection,
            orcaHostProbe: Oe,
            activeBotCount: xs,
            pendingProposalCount: Le.length,
            pendingNeedsMeCount: Se.length,
            githubBinding: R.githubBinding,
            orcaPopoverOpen: ne,
            githubPopoverOpen: k,
            systemPopoverOpen: ve,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              ue(!1), we(!1), T((s) => !s);
            },
            onToggleGitHubPopover: () => {
              ue(!1), we(!1), O((s) => !s);
            },
            onToggleSplitCompare: () => se((s) => !s),
            onTogglePluginProposals: () => {
              ue(!1), we((s) => !s);
            },
            onOpenExportModal: () => {
              is("otio"), Dt(!0);
            },
            onToggleLocale: () => q((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              T(!1), O(!1), we(!1), ue((s) => !s);
            }
          }
        ),
        !U.embedBotChat && /* @__PURE__ */ H.jsx(
          xa,
          {
            open: Ge,
            locale: $,
            pendingPatches: Le,
            pendingNeedsMeCards: Se,
            activeExecutionPlan: N.activeExecutionPlan,
            conflictSessions: Kt,
            autoApprovePolicy: R.autoApprovePolicy,
            conflictAuditLog: qt,
            rolledBackAuditIds: R.rolledBackAuditIds ?? [],
            activeComparePatchId: oe ? dt?.patchId ?? null : null,
            activeCompareCandidateId: oe ? De?.candidateId ?? null : null,
            onClose: () => we(!1),
            onAcceptPatch: so,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), ye === s && ie(null);
            },
            onToggleComparePatch: (s) => {
              ke(null), oe && ye === s ? se(!1) : (ie(s), se(!0));
            },
            onSelectNeedsMeOption: Fe,
            onFreeformNeedsMeReply: io,
            onToggleSplitCompareCandidate: (s, r) => {
              oe && De?.candidateId === s ? (se(!1), ke(null)) : (ie(null), ke({ candidateId: s, patch: r }), se(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: ao
          }
        ),
        /* @__PURE__ */ H.jsx(
          Ca,
          {
            open: ne,
            locale: $,
            projectName: R.name,
            orcaHostProbe: Oe,
            orcaConnection: R.orcaConnection,
            discoveredBots: V,
            boundProjectPath: Z,
            probing: Zt,
            onClose: () => T(!1),
            onRecheckHost: ht,
            onOpenOrcaApp: pt,
            onImportTeam: () => {
              T(!1), ut("import-group");
            },
            onBindAndWatchProject: mt,
            onCopyText: Be
          }
        ),
        /* @__PURE__ */ H.jsx(
          Ra,
          {
            open: k,
            locale: $,
            githubBinding: R.githubBinding,
            boundProjectPath: Z,
            busy: fs,
            statusMessage: vs,
            onClose: () => O(!1),
            onBindProject: e?.bindAndWatchProjectFile ? ws : void 0,
            onRunAction: oo
          }
        ),
        /* @__PURE__ */ H.jsx(
          _a,
          {
            open: ve,
            locale: $,
            revision: R.revision,
            invariantsValid: N.invariants.valid,
            boundProjectPath: Z,
            diagnostics: hs,
            statusNote: gs,
            onClose: () => ue(!1),
            onOpenProjectFile: e?.openProjectFile ? $s : void 0,
            onSaveProjectFile: e?.saveProjectFile ? Ds : void 0,
            onOpenModelSettings: () => Ve(!0)
          }
        ),
        /* @__PURE__ */ H.jsxs(
          "div",
          {
            className: `aio-main-stage ${U.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              U.embedBotChat && /* @__PURE__ */ H.jsx(
                Ta,
                {
                  locale: $,
                  demoBusy: ds,
                  demoStatusMessage: us,
                  pendingPatches: Le,
                  takeProposals: N.botProposals,
                  activeComparePatchId: oe ? dt?.patchId ?? null : null,
                  activeCompareCandidateId: oe ? De?.candidateId ?? null : null,
                  guardrailMessage: ps,
                  permissionMode: R.permissionMode,
                  budgetGuard: R.budgetGuard,
                  costLedger: R.costLedger,
                  activeExecutionPlan: N.activeExecutionPlan,
                  pendingNeedsMeCards: Se,
                  conflictSessions: Kt,
                  autoApprovePolicy: R.autoApprovePolicy,
                  conflictAuditLog: qt,
                  rolledBackAuditIds: R.rolledBackAuditIds,
                  roomTitle: wt,
                  roomMode: Q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Oe?.runtimeReachable,
                  discoveredBots: V,
                  defaultResponderBotId: Te,
                  roomMessages: Xt.messages,
                  harnessManifest: Rs,
                  continueInOrcaNote: Ko,
                  orcaDispatchFeedback: Qo,
                  queuedFollowUps: Yo,
                  onSetDefaultResponderBotId: to,
                  onOpenManageBotsDrawer: () => Mt(!0),
                  onOpenImportOrcaGroupWizard: () => ut("import-group"),
                  onOpenCreateTeamTemplateWizard: () => ut("create-template"),
                  onContinueInOrca: pt,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: As,
                  onInterruptTurn: (s) => {
                    u.updateCollaborationMessageTurnState(s, "interrupted"), w("已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Jo((r) => [...r, s]), w(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Os,
                  onSendInstruction: Ls,
                  onAcceptPatch: so,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), ye === s && ie(null);
                  },
                  onToggleComparePatch: (s) => {
                    ke(null), oe && ye === s ? se(!1) : (ie(s), se(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), w(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const g = R.budgetGuard?.cycleCostCapUsd ?? 20, v = Math.max(g, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: v
                    }), w(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${v.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    G(null);
                    const s = u.runDemoCostApprovalScenario();
                    w(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    G(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    w(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    G(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && w(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Fe,
                  onFreeformNeedsMeReply: io,
                  onToggleSplitCompareCandidate: (s, r) => {
                    oe && De?.candidateId === s ? (se(!1), ke(null)) : (ie(null), ke({ candidateId: s, patch: r }), se(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: ao,
                  shotRoutingPreview: ts,
                  onOpenModelSettings: () => Ve(!0),
                  onTriggerShotRoutingPreview: () => {
                    G(null);
                    const s = u.previewShotModelRouting(!0);
                    os(s);
                    const r = s.filter(
                      (v) => v.chosenChannel === "local_motion_graphic_ae"
                    ).length, g = s.reduce(
                      (v, f) => v + f.estimatedCostUsd,
                      0
                    );
                    w(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${g.toFixed(2)}）。${s.some((v) => v.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              U.embedBotChat && M.expandedZone === "none" && /* @__PURE__ */ H.jsx(
                kt,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: $ === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: M.leftHubWidth,
                  min: M.bounds.leftMin,
                  max: M.bounds.leftMax,
                  onResizeStart: () => M.setIsResizing(!0),
                  onResize: M.setLeftHubWidth,
                  onResizeEnd: () => M.setIsResizing(!1),
                  onReset: M.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ H.jsx(
                Ma,
                {
                  locale: $,
                  project: R,
                  activeClip: bs,
                  activeGraph: zt,
                  playbackUrls: ls,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: Z,
                  luts: R.luts,
                  playhead: R.playhead,
                  isPlaying: nt,
                  canUndo: N.canUndo,
                  canRedo: N.canRedo,
                  cursorsHidden: Ot,
                  splitCompareOpen: oe,
                  splitPositionPct: ns,
                  comparePatch: dt,
                  isExpanded: M.expandedZone === "preview",
                  onToggleExpand: M.toggleExpandPreview,
                  onTogglePlay: () => rt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => as((s) => !s),
                  onToggleSplitCompare: () => se((s) => !s),
                  onChangeSplitPosition: rs
                }
              ),
              de && M.expandedZone === "none" && /* @__PURE__ */ H.jsx(
                kt,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: $ === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: M.rightDrawerWidth,
                  min: M.bounds.rightMin,
                  max: M.bounds.rightMax,
                  onResizeStart: () => M.setIsResizing(!0),
                  onResize: M.setRightDrawerWidth,
                  onResizeEnd: () => M.setIsResizing(!1),
                  onReset: M.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ H.jsx(
                Ba,
                {
                  generationCard: /* @__PURE__ */ H.jsx(
                    Ea,
                    {
                      project: R,
                      clip: me,
                      queueAvailable: !!e?.falRunQueue,
                      ready: lt,
                      quote: e?.falQuote,
                      run: ks,
                      adopt: (s) => {
                        const r = u.adoptFalTake(s);
                        return r && rt(!1), r;
                      },
                      audition: (s, r) => {
                        rt(!1), cs({ clipId: s, takeId: r }), u.selectClip(s);
                        const g = Ue(u.getSnapshot().project);
                        g && u.scrubPlayhead(g.timelineStart);
                      },
                      openSettings: () => Ve(!0)
                    }
                  ),
                  locale: $,
                  open: de,
                  project: R,
                  activeClip: me,
                  activeGraph: zt,
                  luts: R.luts,
                  onToggleOpen: () => fe((s) => !s),
                  onUpdateColorGrade: (s, r, g) => u.updateColorGrade(s, r, g),
                  onUpdateLut3d: (s, r, g, v) => u.updateLut3d(s, r, g, v),
                  onUpdateAudioMix: (s, r, g) => {
                    const v = R.tracks.filter((f) => f.kind === "audio").map((f) => f.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: g,
                        bgmTrackIds: v
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    u.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, g) => {
                    u.setClipTransition(s, r, g);
                  },
                  onApplyCommercialMotion: (s, r, g) => {
                    u.applyCommercialMotionTemplate(s, r, g);
                  },
                  onClearCommercialMotion: (s) => {
                    u.clearCommercialMotionTemplate(s);
                  },
                  onApplyMotion3D: (s, r) => {
                    u.applyMotion3DScene(s, r);
                  },
                  onClearMotion3D: (s) => {
                    u.clearMotion3DScene(s);
                  },
                  onApplyProgrammaticMotion: (s, r, g) => {
                    u.applyProgrammaticMotionTemplate(s, r, g);
                  },
                  onClearProgrammaticMotion: (s) => {
                    u.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: zo,
                  onApplyMathExplainer: (s, r) => {
                    u.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    u.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, g) => {
                    u.upsertSubtitleCue(s, r, g);
                  }
                }
              )
            ]
          }
        ),
        M.expandedZone === "none" && /* @__PURE__ */ H.jsx(
          kt,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: $ === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: M.timelineHeight,
            min: M.bounds.timelineMin,
            max: M.bounds.timelineMax,
            onResizeStart: () => M.setIsResizing(!0),
            onResize: M.setTimelineHeight,
            onResizeEnd: () => M.setIsResizing(!1),
            onReset: M.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ H.jsx(
          Aa,
          {
            onImportMedia: e?.importMediaFiles ? () => void ys() : void 0,
            importingMedia: jt,
            locale: $,
            project: R,
            tracks: R.tracks,
            playhead: R.playhead,
            selectedClipId: R.selectedClipId ?? null,
            botPresence: je,
            botActions: Ps,
            canUndo: N.canUndo,
            canRedo: N.canRedo,
            lastTimelineError: N.lastTimelineError,
            nowMs: ct,
            trackDensity: M.trackDensity,
            onChangeTrackDensity: M.setTrackDensity,
            isExpanded: M.expandedZone === "timeline",
            onToggleExpand: M.toggleExpandTimeline,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => u.splitClipAtFrame(s, r),
            onMoveClip: (s, r, g) => u.moveClip(s, r, g),
            onTrimClip: (s, r, g) => u.trimClip(s, r, g),
            onRippleDeleteClip: (s) => u.rippleDeleteClip(s),
            onCloseTrackGaps: (s) => u.closeTrackGaps(s),
            onSnapCutsToBeats: () => {
              u.snapCutsToBeats({ redetect: !0 });
            },
            onToggleTrackSolo: (s) => u.toggleTrackSolo(s),
            onToggleTrackMute: (s) => u.toggleTrackMute(s),
            onToggleTrackLock: (s) => u.toggleTrackLock(s),
            onAddVideoTrack: () => {
              u.addVideoTrack();
            },
            onAddAudioTrack: () => {
              u.addAudioTrack();
            },
            onInsertMediaClip: (s, r) => {
              u.insertMediaClip(s, r);
            },
            onUpsertSubtitleCue: (s, r, g) => {
              u.upsertSubtitleCue(s, r, g);
            },
            onUndo: () => u.undo(),
            onRedo: () => u.redo(),
            onBeginTimelineTransaction: () => u.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              u.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ H.jsx(
          Na,
          {
            presence: je,
            containerRef: A,
            hidden: Ot,
            nowMs: ct
          }
        ),
        /* @__PURE__ */ H.jsx(
          wa,
          {
            hostAdapter: e,
            project: R,
            open: at,
            initialFormat: ss,
            manifests: R.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => Dt(!1),
            onPlanExport: js
          }
        ),
        /* @__PURE__ */ H.jsx(
          $a,
          {
            open: $e,
            locale: $,
            modelPoolConfig: R.modelPoolConfig,
            budgetGuard: R.budgetGuard,
            costLedger: R.costLedger,
            cycleSpentUsd: R.cycleSpentUsd,
            onClose: () => Ve(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              w(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              w(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Be,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        U.embedBotChat && /* @__PURE__ */ H.jsx(
          Da,
          {
            open: Je,
            locale: $,
            discoveredBots: V,
            defaultResponderBotId: Te,
            probeDurationMs: es,
            refreshing: Zt,
            statusMessage: No,
            statusTone: wo,
            handoffPromptText: $o,
            autoExpandPrompt: Zo,
            onClose: () => Mt(!1),
            onRefresh: Me,
            onAuthorizeBot: _s,
            onSetDefaultLead: to,
            onProposeNewBot: Es,
            onCopyPrompt: Be
          }
        ),
        U.embedBotChat && /* @__PURE__ */ H.jsx(
          Oa,
          {
            open: et,
            initialTab: Do,
            locale: $,
            provisioningMode: pe,
            existingGroups: Et,
            discoveredBots: V,
            loadingGroups: Lo,
            busy: jo,
            provisioningResult: Fo,
            statusMessage: Uo,
            statusTone: Go,
            errorMessage: Vo,
            autoExpandPrompt: Ho,
            onClose: () => Bt(!1),
            onRefreshGroups: Jt,
            onImportGroup: Ts,
            onProvisionTemplate: Ms,
            onRefreshTemplateStatus: Bs,
            onCopyGuidedSetup: Be,
            onOpenOrcaApp: Ns
          }
        )
      ]
    }
  );
}
const rn = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "5aaa1ef24f3c4d240f9bede0fcf4a3fe22d3bcd8",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: wi
});
function ln(y, e) {
  const o = Fs.createRoot(y);
  return o.render(no.createElement(Co, e)), {
    rerender(t) {
      o.render(no.createElement(Co, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  un as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  pn as ActiveStudioSessionPointerSchema,
  hn as BANNED_TEAM_JARGON_TOKENS,
  X as BOT_ROLE_DEFAULTS,
  mn as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  ii as BotActionEventSchema,
  gn as BotDrivenParameterPatchSchema,
  si as BotPresenceStateSchema,
  fn as CLIP_TRANSITION_PRESET_IDS,
  Jn as COMMERCIAL_MOTION_TEMPLATES,
  er as COMMERCIAL_MOTION_TEMPLATE_IDS,
  vn as ClipTransitionPresetIdSchema,
  Qs as ClipTransitionSchema,
  bn as CollaborationRoomStateSchema,
  pa as CommercialMotionBaseParamsSchema,
  da as CommercialMotionTemplateIdSchema,
  yn as DEFAULT_FAL_MODEL_CATALOG,
  Pt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  kn as DEFAULT_POSTPROCESSING_STACK,
  ni as GitHubBindingStateSchema,
  In as GitHubBotActionRequestSchema,
  Pn as MATH_EXPLAINER_TEMPLATES,
  Sn as MATH_EXPLAINER_TEMPLATE_IDS,
  xn as MIT_GL_TRANSITION_MANIFEST,
  tr as MOTION_3D_PRESETS,
  Cn as MOTION_3D_PRESET_IDS,
  Ys as MathExplainerSceneSchema,
  Rn as Motion3DPresetIdSchema,
  Xs as Motion3DSceneSchema,
  Na as MultiBotCursorLayer,
  _n as NeedsMeDecisionCardSchema,
  Ri as ORCA_PLUGIN_INSTALL_COMMAND,
  wi as OVS_CORE_SCHEMA_VERSION,
  Tn as OrcaBotServerInfoSchema,
  Mn as OrcaHostProbeResultSchema,
  Bn as OrcaHostProbeResultV2Schema,
  En as PRESET_VIDEO_TEAM_TEMPLATES,
  or as PROGRAMMATIC_MOTION_TEMPLATES,
  An as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Nn as PluginSidebarCockpitStateSchema,
  wn as PostprocessingStackSchema,
  ei as ProgrammaticMotionParamsSchema,
  $n as ProgrammaticMotionSceneSchema,
  Js as ProgrammaticMotionTemplateIdSchema,
  Ke as ProjectDocumentSchema,
  Dn as ProposeNewStudioBotResultSchema,
  On as StudioBotCapabilityRecordSchema,
  Ln as StudioCarrierModeSchema,
  jn as StudioHostCapabilitiesSchema,
  qe as TEAM_CREATION_HANDOFF_HINT_ZH,
  Fn as TeamProvisioningError,
  Un as TeamProvisioningResultSchema,
  rn as VENDOR_PROVENANCE,
  Co as WorkbenchApp,
  en as WorkbenchStore,
  oi as applyConfirmedBotPatchToProject,
  di as applyTimelineEditProposalInProject,
  Gn as assertSafeCliBotRef,
  po as buildGuidedGroupSetupPayload,
  Hn as buildMultiBotCollabPrompt,
  Ai as buildSanitizedOfferCommand,
  Ti as buildSingleBotCreationPromptZh,
  Mi as buildSingleBotCreationTargetHintZh,
  Ei as buildTeamCreationBotPromptZh,
  Zn as classifyStudioBotLinkState,
  Ne as createBuiltinLocalPerspectiveBots,
  St as createDefaultCollaborationRoomState,
  _i as createDefaultHarnessManifest,
  Vn as createDefaultPostprocessingStack,
  Zs as createInitialProject,
  D as createRationalTime,
  Ci as createStudioHostCapabilities,
  ae as createTimeRange,
  ti as fromBridgeV1ApplyBotPatch,
  zn as fromBridgeV1GitHubSyncAction,
  Wn as getMitTransitionManifestEntry,
  sr as getMotion3DPreset,
  ha as getProgrammaticMotionTemplate,
  li as inspectTimelineForProject,
  Pa as isBotPresenceActive,
  ir as listCommercialMotionTemplates,
  Kn as listMitTransitionPresets,
  ar as listMotion3DPresets,
  nr as listProgrammaticMotionTemplates,
  ln as mountWorkbenchUi,
  ci as proposeTimelineEditInProject,
  lr as resolveActiveClipTransitionAtPlayhead,
  cr as resolveClipCommercialMotion,
  xi as routeRoomMessage,
  qn as sanitizeSafeCliBotRef,
  Qn as searchOfflineFalModels,
  gi as selectModelForShot,
  Xn as toBridgeV1Snapshot,
  ro as validateProjectInvariants
};
