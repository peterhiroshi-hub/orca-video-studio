/* Bundled offline from IcestoneTech/video-studio-core@505db1f2df2362e809a532ab435d36825d5f1134 (@ovs/workbench-ui) */
import { r as k, j as H, c as Ks, R as go } from "./react-vendor.js";
import { h as re, i as L, X as Do, w as Oo, aB as qs, y as Qs, aC as Xs, aD as Ys, t as Ye, v as fo, n as Js, o as ei, aE as ti, aF as oi, aG as si, aH as ii, M as ai, MathExplainerSceneSchema as ni, e as ri, d as li, aI as ci, a6 as ee, ai as di, aJ as ui, aK as pi, aL as mi, aM as hi, a as gi, aN as fi, aO as vi, aP as bi, aQ as yi, ab as vo, az as ki, af as Ii, aR as Pi, av as xt, aS as Si, aT as Ci, aa as xi, aU as Ri, aV as bo, aW as Ti, aX as yt, aY as Mi, aZ as _i, a_ as Bi, a$ as Ei, b0 as Ge, ad as He, b1 as kt, b2 as Lo, b3 as Ai, b4 as yo, ag as Ni, b5 as Rt, b6 as wi, ac as ko, ak as $i, ae as Di, I as Io, b7 as Oi, b8 as Li, b9 as ji, ba as Fi, bb as Ui, bc as Po, au as Gi, bd as Je, O as Hi } from "./core-schema.js";
import { be as kn, bf as In, bg as Pn, bh as Sn, bi as Cn, $ as xn, bj as Rn, bk as Tn, aq as Mn, bl as _n, bm as Bn, MATH_EXPLAINER_TEMPLATES as En, MATH_EXPLAINER_TEMPLATE_IDS as An, E as Nn, bn as wn, bo as $n, bp as Dn, bq as On, br as Ln, bs as jn, aA as Fn, bt as Un, bu as Gn, c as Hn, bv as Zn, bw as Vn, bx as zn, by as Wn, bz as Kn, bA as qn, bB as Qn, bC as Xn, al as Yn, bD as Jn, bE as er, bF as tr, J as or, bG as sr, bH as ir, ap as ar, a2 as nr } from "./core-schema.js";
import { D as Zi, o as Vi, q as zi, v as Wi, s as Ki, t as qi, u as Qi, w as Xi, x as Yi, A as Ji, B as ea, y as ta, z as oa, E as sa, F as jo, G as Mt, T as Ne, H as Fo, I as ia, J as So, K as Co, L as aa, O as tt, Q as xo, R as Ro, S as To, U as Mo, V as na, X as ra, Y as la, Z as ca, _ as da, $ as ua, a0 as pa, a1 as It, a2 as _o, a3 as ma, a4 as ha, a5 as ga, a6 as fa, a7 as va, a8 as ba, C as ya, b as ka, d as Ia, m as Pa } from "./ovs-engines.js";
import { n as lr, a9 as cr, M as dr, P as ur, l as pr, aa as mr, ab as hr, ac as gr } from "./ovs-engines.js";
import { r as Sa, p as Ca, b as Tt, I as xa, W as Uo, B as Pt, D as et, s as Bo, f as Ze, c as Ra, a as Ta, e as Ma, u as _a, d as Ba, i as Ea, A as Aa, P as Na, O as wa, G as $a, S as Da, g as Oa, h as St, j as La, k as ja, F as Fa, l as Ua, M as Ga, E as Ha, m as Za, n as Va, T as za, o as ot } from "./workbench-components.js";
import { q as vr, t as br } from "./workbench-components.js";
const Eo = "ovs.webgpu-compositor", Ao = "ovs.export-interop", No = Zi.id, _t = {
  serializeProjectToOtio: Qi,
  validateOtioDocument: qi,
  exportProjectToFcpxml: Ki,
  validateFcpxmlDocument: Wi,
  createDefaultLocalRenderSpec: zi,
  planFfmpegRender: Vi
}, Wa = [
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
function wo(P) {
  const e = P.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = Wa.filter(
    (d) => e.some(
      (g) => !g.isMock && g.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : sa;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: a
  };
}
function Ka() {
  return {
    manifest: {
      id: Eo,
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
      const P = Date.now(), e = await Ca(), o = Math.max(0, Date.now() - P);
      return {
        connectorId: Eo,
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
    async invoke(P) {
      return Sa(P);
    }
  };
}
function qa(P = _t) {
  return {
    manifest: {
      id: Ao,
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
        connectorId: Ao,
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
      return Tt(e.project, e.format, {
        ...e.options,
        provider: P
      });
    }
  };
}
function Qa(P = {}, e = {}) {
  const o = e.exportProvider ?? _t, t = new Xi(P);
  return t.register(Ka()), t.register(qa(o)), Yi(t, e.aiProviders), t.register(new Ji(e.aeBridge)), t.register(new ea()), t.register(new ta()), t.register(oa()), t;
}
function Xa(P, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new jo(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return P.register(e);
}
function Ya(P, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new jo(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return P.register(e);
}
function Bt(P, e, o, t) {
  const a = P.tracks.find((n) => n.id === o && n.kind === e) ?? P.tracks.find((n) => n.kind === e);
  if (a) return { project: P, track: a };
  const i = qs.parse({ id: P.tracks.some((n) => n.id === o) ? `${o}_${P.revision}` : o, name: t, kind: e });
  return { project: { ...P, tracks: [...P.tracks, i] }, track: i };
}
function Et(P, e) {
  return P.clips.reduce((o, t) => {
    const a = Qs(re(t.timelineStart, t.sourceRange.duration));
    return Oo(a, o) > 0 ? a : o;
  }, L(0, e));
}
function Go(P, e) {
  return L(Math.max(1, Math.floor(P * e + 1e-6)), e);
}
function Ja(P, e) {
  let o = P;
  const t = P.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const c = n.kind === "audio", l = Bt(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${P.revision}_${i}`, g = Go(n.durationSeconds, t), p = re(L(0, t), g);
    o = Mt(l.project, l.track.id, Do.parse({
      id: d,
      name: n.name,
      timelineStart: Et(l.track, t),
      sourceRange: p,
      nodeGraphId: c ? void 0 : P.nodeGraphs[0]?.id,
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
function Ho(P, e, o) {
  const t = P.mediaRef.metadata?.duration;
  return Go(P.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function en(P, e, o) {
  const t = P.settings.fps, a = Bt(P, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return P;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((l) => l.id === n)) return P;
  const c = P.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return Mt(a.project, a.track.id, Do.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Et(a.track, t),
    sourceRange: re(L(0, t), Ho(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: n })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function tn(P, e) {
  const o = P.tracks.find((C) => C.kind === "take-candidates"), t = o?.clips.find((C) => C.takes.some((R) => R.id === e)), a = t?.takes.find((C) => C.id === e);
  if (!t || !a || !o) return P;
  const { track: i, project: n } = Bt(P, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new Ne("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = P.settings.fps, l = i.clips.find((C) => C.id === t.metadata?.generationTargetClipId), d = Ho(a, t.sourceRange.duration.value / c, c), g = re(
    L(0, c),
    l && Oo(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${a.id}`,
    name: l?.name ?? a.label,
    timelineStart: l?.timelineStart ?? Et(i, c),
    sourceRange: g,
    nodeGraphId: l?.nodeGraphId ?? P.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...a, clipId: l?.id ?? `main_${a.id}` }]
  }, m = t.takes.filter((C) => C.id !== e), T = {
    ...n,
    selectedClipId: p.id,
    tracks: n.tracks.map((C) => C.id === i.id ? { ...C, clips: l ? C.clips.map((R) => R.id === p.id ? p : R) : [...C.clips, p] } : C.id !== o.id ? C : { ...C, clips: C.clips.flatMap((R) => R.id !== t.id ? [R] : m.length ? [{ ...R, takes: m, mediaRef: m[0].mediaRef }] : []) })
  };
  return Fo(T, p.id, e);
}
const on = "ovs.ae.v1";
function sn(P) {
  return {
    status: P.status,
    platform: P.platform,
    aerenderPath: P.aerenderPath,
    version: P.version,
    installedPlugins: [...P.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function an(P, e) {
  const o = Uo.find(
    (t) => t.id === P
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
function nn(P, e) {
  const o = {};
  for (const t of P.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function rn(P) {
  const e = P.audioMixSpec ?? tt(-14), o = P.voiceProfiles?.[0] ?? null;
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
function ln(P) {
  const e = P.settings.fps, o = P.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = P.avSyncAnchors ?? [], i = a.filter((l) => l.kind === "beat_cut"), n = P.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = a.reduce((l, d) => {
    const g = d.provenance?.measuredDriftMs ?? 0;
    return g > l ? g : l;
  }, 0);
  return {
    fps: e,
    sampleRateHz: o,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(c.toFixed(2)),
    withinOneFrame: c <= t,
    beatLockedCutCount: i.length,
    alignedCueCount: n.length
  };
}
function cn(P) {
  const e = [];
  for (const o of P.tracks)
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
class dn {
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
  aeHostDiagnostics = xa;
  aeSelectedTemplateId = Uo[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Ys(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Xs(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? _t, this.connectorRegistry = o.connectorRegistry ?? Qa(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new ia({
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
    return wo(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = Ye.parse(e), t = o.revision > this.publishedRevision ? o.revision : this.allocateNextRevision(), a = {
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
      invariants: fo(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: wo(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: nn(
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
      audioQc: rn(e),
      syncQc: ln(e),
      botProposals: cn(e),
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
    const t = Js.parse(e), a = ei.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== a.id),
      a
    ], l = So(n, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? Co(l, { tier: "builtin_baseline" }) : null, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (p) => ({
        ...p,
        revision: g,
        assetReferences: n,
        consistencyLocks: c
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = aa(e), a = [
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
    const t = tt(e, o), a = this.allocateNextRevision();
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
    const t = ti.parse(e), a = oi.parse(o), i = this.getAuthoritativeProject(), n = t.fps, c = Math.max(1, Math.round(n)), l = i.nodeGraphs[0]?.id ?? null, d = Pt.find(
      (S) => S.id === t.recommendedLutId
    ), g = d && !i.luts.some((S) => S.id === d.id) ? [...i.luts, d] : [...i.luts], p = g.some(
      (S) => S.id === t.recommendedLutId
    ) ? t.recommendedLutId : g[0]?.id ?? null, m = i.nodeGraphs.map((S) => ({
      ...S,
      nodes: S.nodes.map(
        (F) => F.kind === "lut_3d" ? { ...F, params: { ...F.params, lutId: p } } : F
      )
    })), T = et[0], C = /* @__PURE__ */ new Map();
    for (const S of [...T.assets, ...i.assetReferences ?? []])
      C.set(S.id, S);
    const R = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && C.set(R, {
      id: R,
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
    for (const S of a.targetAssetIds)
      C.has(S) || C.set(S, {
        id: S,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${S})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${S}.png`],
        framingAnchor: "product_hero"
      });
    const E = [...C.values()], U = /* @__PURE__ */ new Map();
    for (const S of i.consistencyLocks ?? [])
      U.set(S.id, S);
    for (const S of a.targetAssetIds) {
      const F = `lock_brand_${S}`;
      U.set(F, {
        id: F,
        assetId: S,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && U.set(`lock_${R}`, {
      id: `lock_${R}`,
      assetId: R,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const Z = [...U.values()], Q = xo({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), $ = [
      ...(i.voiceProfiles ?? []).filter((S) => S.id !== Q.id),
      Q
    ], G = tt(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const w = t.shots.map((S) => {
      const F = Math.max(1, Math.round(S.durationSec * c)), ye = {
        id: `clip_rep_${S.shotIndex + 1}`,
        name: `${String(S.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${S.framing} (${S.cameraMotion})`,
        sourceRange: re(
          L(0, n),
          L(F, n)
        ),
        timelineStart: L(u, n),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${S.shotIndex + 1}.mov`,
          kind: "generated",
          mimeType: "video/quicktime"
        },
        activeTakeId: null,
        takes: [],
        nodeGraphId: l,
        markers: [],
        subtitleCues: [],
        beatMarkers: [],
        enabled: !0,
        metadata: {
          framing: S.framing,
          cameraMotion: S.cameraMotion,
          visualSummary: S.visualSummary,
          cutOnBeat: S.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += F, ye;
    }), D = Math.max(
      c,
      u > 0 ? u : Math.round(t.durationSec * c)
    ), j = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), A = [];
    let q = 0;
    for (let S = 0; S < D; S += j)
      A.push({
        id: `beat_rep_${q + 1}`,
        time: L(S, n),
        strength: q % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(q / 4),
        beatIndex: q % 4,
        isDownbeat: q % 4 === 0
      }), q += 1;
    let te = 0;
    const pe = t.shots.map((S) => {
      const F = Math.max(1, Math.round(S.durationSec * c)), be = {
        id: `cue_rep_${S.shotIndex + 1}`,
        range: re(
          L(te, n),
          L(F, n)
        ),
        text: S.onScreenText ?? S.voiceoverLine ?? S.visualSummary
      };
      return te += F, be;
    }), me = i.tracks.map((S) => {
      if (S.id === "trk_v1" && w.length > 0)
        return { ...S, clips: w };
      if (S.kind === "audio" && S.clips.length > 0) {
        const F = S.clips[0];
        return {
          ...S,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...F,
              timelineStart: L(0, n),
              sourceRange: re(
                L(0, n),
                L(D, n)
              ),
              beatMarkers: A
            }
          ]
        };
      }
      if (S.kind === "subtitle" && S.clips.length > 0 && pe.length > 0) {
        const F = S.clips[0];
        return {
          ...S,
          clips: [
            {
              ...F,
              timelineStart: L(0, n),
              sourceRange: re(
                L(0, n),
                L(D, n)
              ),
              subtitleCues: pe
            }
          ]
        };
      }
      return S;
    }), ve = So(E, Z, {
      clipId: w[0]?.id
    }), M = ve.valid ? Co(ve, { tier: "builtin_baseline" }) : null, le = this.allocateNextRevision(), _ = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: le,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: g,
      nodeGraphs: m,
      tracks: me,
      selectedClipId: w[0]?.id ?? i.selectedClipId,
      playhead: L(0, n),
      assetReferences: E,
      consistencyLocks: Z,
      voiceProfiles: $,
      audioMixSpec: {
        ...G,
        ducking: {
          ...G.ducking,
          dialogueTrackIds: [...G.ducking.dialogueTrackIds],
          bgmTrackIds: [...G.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => _
    }), this.publishedRevision = le, this.lastCompiledReferencePack = M, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: M,
      shotCount: w.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = et.find((_) => _.id === e.assetPackId) ?? et[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const _ of [...t.assets, ...o.assetReferences ?? []])
      c.set(_.id, _);
    const l = /* @__PURE__ */ new Map();
    for (const _ of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(_.id, _);
    const d = [...c.values()], g = [...l.values()], p = await this.consistencyEngine.compile({
      assets: d,
      locks: g,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), m = xo({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), T = [
      ...(o.voiceProfiles ?? []).filter((_) => _.id !== m.id),
      m
    ], C = tt(a, {
      sampleRateHz: 48e3
    }), R = e.lutId ?? o.luts[0]?.id ?? null, E = R !== null ? Pt.find((_) => _.id === R) : void 0, U = E && !o.luts.some((_) => _.id === E.id) ? [...o.luts, E] : [...o.luts], Z = R !== null && U.some((_) => _.id === R) ? o.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (S) => S.kind === "lut_3d" ? { ...S, params: { ...S.params, lutId: R } } : S
      )
    })) : o.nodeGraphs, Q = o.settings.fps, $ = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), G = Bo($, n, 48e3), u = Ro({
      samples: G,
      sampleRateHz: 48e3,
      fps: Q
    }), w = o.tracks.map((_) => {
      if (_.kind !== "audio" || _.locked || _.clips.length === 0)
        return _;
      const S = _.clips[0];
      return {
        ..._,
        clips: [
          {
            ...S,
            beatMarkers: [...u.markers]
          },
          ..._.clips.slice(1)
        ]
      };
    }), D = e.creativeBrief.trim() || o.name;
    let j = {
      ...o,
      luts: U,
      nodeGraphs: Z,
      tracks: w,
      assetReferences: d,
      consistencyLocks: g,
      voiceProfiles: T,
      audioMixSpec: {
        ...C,
        ducking: {
          ...C.ducking,
          dialogueTrackIds: [...C.ducking.dialogueTrackIds],
          bgmTrackIds: [...C.ducking.bgmTrackIds]
        }
      }
    };
    const A = j.tracks.find((_) => _.kind === "video");
    let q = 0;
    A && !A.locked && A.clips.length > 0 && (q = To(j, {
      trackId: A.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(Q))
    }).cuts.length, j = Mo(j, {
      trackId: A.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(Q)),
      tier: p.tier
    }));
    const te = j.tracks.find((_) => _.kind === "subtitle"), pe = j.tracks.find((_) => _.kind === "audio");
    if (te && !te.locked && te.clips[0] && pe?.clips[0]) {
      const _ = D.split(/[.!?。\n]+/).map((F) => F.trim()).filter((F) => F.length > 0), S = na({
        scriptLines: _.length > 0 ? _ : [D],
        audioDurationSec: $,
        fps: Q,
        videoTrackId: A?.id ?? "trk_v1",
        videoClipId: A?.clips[0]?.id ?? "clip_hook",
        audioTrackId: pe.id,
        audioClipId: pe.clips[0].id
      });
      S.ok && (j = ra(j, {
        trackId: te.id,
        clipId: te.clips[0].id,
        alignment: S
      }));
    }
    const me = this.allocateNextRevision(), ve = {
      ...j,
      revision: me
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${a} LUFS)`,
      apply: () => ve
    }), this.publishedRevision = me, this.lastCompiledReferencePack = p.pack;
    const M = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || n),
      snappedCuts: q,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = M, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const le = fo(ve);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: M,
      targetLufs: a,
      voiceProfileId: m.id,
      invariantsValid: le.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${q} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find(($) => $.kind === "video"), n = o.tracks.filter(($) => $.kind === "audio"), c = n[0], l = n.find(($) => $.locked), d = n.reduce(
      ($, G) => $ + G.clips.reduce((u, w) => u + w.beatMarkers.length, 0),
      0
    );
    if (i?.locked || l)
      return this.lastTimelineError = i?.locked && l ? `视频轨「${i.name}」与音频轨「${l.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${l.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: a,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const g = !!c?.clips.some(($) => $.beatMarkers.length > 0);
    let p = o, m = d, T = a, C = 0;
    if (!g || e.redetect) {
      const $ = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), G = Bo($, a, 48e3), u = Ro({
        samples: G,
        sampleRateHz: 48e3,
        fps: t
      });
      m = u.markers.length, T = Math.round(u.estimatedBpm || a), C = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((w) => {
          if (w.kind !== "audio" || w.locked || w.clips.length === 0)
            return w;
          const D = w.clips[0];
          return {
            ...w,
            clips: [
              { ...D, beatMarkers: [...u.markers] },
              ...w.clips.slice(1)
            ]
          };
        })
      };
    }
    const R = p.tracks.find(($) => $.kind === "video");
    let E = 0;
    R && !R.locked && R.clips.length > 0 && (E = To(p, {
      trackId: R.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Mo(p, {
      trackId: R.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const U = this.allocateNextRevision(), Z = {
      ...p,
      revision: U
    };
    this.history.execute({
      label: `Snap ${E} cuts to ${T} BPM beats`,
      apply: () => Z
    }), this.publishedRevision = U;
    const Q = {
      detectedBeats: m,
      estimatedBpm: T,
      snappedCuts: E,
      elapsedMs: C,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = Q, this.lastTimelineError = null, this.emit(), Q;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = Ze(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = et[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], c = await this.consistencyEngine.compile({
      assets: i,
      locks: n,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), l = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = c.pack.promptConstraintBlock ? `${l}
${c.pack.promptConstraintBlock}` : l, g = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
      id: g,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${g}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: c.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (T) => ({
        ...T,
        revision: m,
        assetReferences: i,
        consistencyLocks: n,
        tracks: T.tracks.map((C) => ({
          ...C,
          clips: C.clips.map(
            (R) => R.id !== t.id ? R : {
              ...R,
              takes: [...R.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: g,
      tier: c.tier,
      referencePack: c.pack,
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
    const o = Xa(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Ya(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[No];
    if (t) {
      const a = t.diagnostics.hostStatus, i = t.diagnostics.platform, n = t.diagnostics.version, c = t.diagnostics.aerenderPath, l = t.diagnostics.remoteNodeHealthy, d = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof n == "string" ? n : null,
        aerenderPath: typeof c == "string" ? c : null,
        remoteNodeHealthy: !!l,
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((m) => m.clips.some((T) => T.id === i))?.id ?? a.tracks.find((m) => m.kind === "video")?.id, l = await new la({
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
    }), d = [], g = {
      ...this.aiVariantTelemetry
    };
    for (const m of l.results) {
      const T = `take_${m.variant.id}`;
      if (g[m.variant.id] = {
        isMock: m.isMock,
        takeId: T,
        ...m.resolution ? {
          resolution: `${m.resolution.width}x${m.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: m.fallbackUsed
      }, m.variant.status === "succeeded" && i) {
        const C = ca(m, l.batch, {
          takeId: T
        });
        d.push(
          da({
            take: C,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (m) => ({
        ...m,
        revision: p,
        generationBatches: [l.batch, ...m.generationBatches],
        tracks: i && d.length > 0 ? m.tracks.map((T) => ({
          ...T,
          clips: T.clips.map(
            (C) => C.id !== i ? C : {
              ...C,
              takes: [...C.takes, ...d]
            }
          )
        })) : m.tracks
      })
    }), this.publishedRevision = p, this.aiVariantTelemetry = g, this.lastTimelineError = null, this.emit(), l;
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
    return ua({
      template: e,
      hostDiscovery: sn(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? an(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        No,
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
          onProgress: (g) => {
            this.aeRenderProgress = g.progress;
          }
        }
      )).output;
      if (this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: c.hostDiscovery.status,
        platform: c.hostDiscovery.platform,
        version: c.hostDiscovery.version,
        aerenderPath: c.hostDiscovery.aerenderPath,
        installedPlugins: [...c.hostDiscovery.installedPlugins],
        activeTier: c.route.selectedMode ?? (c.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !c.executed || !c.provenance) {
        const g = c.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || c.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? c.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: g,
          message: c.route.reason,
          missingPlugins: [...c.route.missingPlugins],
          remediationOptions: c.route.remediationOptions.map((p) => ({
            tier: p.tier,
            action: p.action,
            label: p.label,
            description: p.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: c,
          error: c.route.reason
        };
      }
      const l = this.getAuthoritativeProject(), d = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: l.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: c.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = d.ok && d.applied ? 1 : 0, !d.ok || !d.applied ? (this.emit(), {
        ok: !1,
        output: c,
        roundTrip: d,
        error: d.ok ? "Round-trip proposal not applied" : d.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: c.provenance.compId,
        executionMode: c.provenance.executionMode,
        fidelity: c.provenance.fidelity,
        isMock: c.provenance.isMock,
        outputUri: c.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: c,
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
    const o = this.getAuthoritativeProject(), t = pa({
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
            (c) => c.id !== t.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: on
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
    } catch (c) {
      if (c instanceof Ne)
        return this.lastTimelineError = c.message, this.emit(), !1;
      throw c;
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
    const o = L(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => It(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => It(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => It(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Fo(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Ja(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => en(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => tn(t, e));
    if (o) {
      const t = Ze(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => _o(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => _o(i, e, L(a, t))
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
    let c = 0;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "video" && (c = d + 1);
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${n.name}`,
      apply: (d) => {
        const g = [...d.tracks];
        return g.splice(c, 0, n), {
          ...d,
          revision: l,
          tracks: g
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), n;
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
    let c = e.tracks.length;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "audio" && (c = d + 1);
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${n.name}`,
      apply: (d) => {
        const g = [...d.tracks];
        return g.splice(c, 0, n), {
          ...d,
          revision: l,
          tracks: g
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), n;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const a = t.settings.fps, i = t.tracks.find((C) => C.id === e);
        if (!i)
          throw new Ne(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Ne(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Ne(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Ne(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let C = 0;
          for (const R of i.clips)
            C = Math.max(
              C,
              R.timelineStart.value + R.sourceRange.duration.value
            );
          c = C;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((R) => {
          const E = R.timelineStart.value, U = E + R.sourceRange.duration.value;
          return E < c + n && U > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (R) => R.id !== e ? R : {
              ...R,
              clips: R.clips.map((E) => E.timelineStart.value + E.sourceRange.duration.value > c ? {
                ...E,
                timelineStart: L(
                  E.timelineStart.value + n,
                  a
                )
              } : E)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const C of l.tracks)
          for (const R of C.clips) d.add(R.id);
        const g = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = g, m = 2;
        for (; d.has(p); )
          p = `${g}_${m}`, m += 1;
        const T = {
          id: p,
          name: o.label,
          sourceRange: re(
            L(0, a),
            L(n, a)
          ),
          timelineStart: L(c, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: re(
              L(0, a),
              L(n, a)
            )
          },
          activeTakeId: null,
          takes: [],
          nodeGraphId: l.nodeGraphs[0]?.id ?? null,
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          enabled: !0,
          metadata: {
            mediaAssetId: o.mediaAssetId,
            mediaDurationFrames: n
          }
        };
        return Mt(l, e, T);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => ma(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => ha(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => ga(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => fa(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => va(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => ba(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = si.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), c = n?.nodes.find(
      (d) => d.id === o && d.kind === "color_grade"
    );
    if (!n || !c || c.kind !== "color_grade")
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${o}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (p) => p.id === o && p.kind === "color_grade" ? { ...p, params: a } : p
            )
          }
        )
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches or clears a curated MIT `gl-transitions` `transitionIn` / `transitionOut`
   * on a clip with full undo/redo history support.
   */
  setClipTransition(e, o, t) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const n = t ? ii.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((g) => {
            if (g.id !== e) return g;
            const p = { ...g };
            return o === "in" ? n ? p.transitionIn = n : delete p.transitionIn : n ? p.transitionOut = n : delete p.transitionOut, p;
          })
        }))
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, o, t) {
    if (!this.history.current.tracks.flatMap((g) => g.clips).find((g) => g.id === e)) return !1;
    const n = ya.parse(o), c = ka(n), l = Ia.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((m) => m.id !== e ? m : {
            ...m,
            metadata: {
              ...m.metadata ?? {},
              commercialMotion: {
                templateId: n,
                engine: "animejs-v4",
                params: l,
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
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c.metadata ?? {} };
            return delete l.commercialMotion, {
              ...c,
              metadata: l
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
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const i = ai.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: n,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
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
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.motion3D, delete l.postprocessing, l;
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
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const i = ni.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: n,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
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
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.mathExplainer, l;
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
    if (!this.history.current.tracks.flatMap((g) => g.clips).find((g) => g.id === e)) return !1;
    const n = ri.parse(o), c = Pa(n), l = li.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((m) => m.id !== e ? m : {
            ...m,
            metadata: {
              ...m.metadata ?? {},
              programmaticMotion: {
                templateId: n,
                engine: "motion-canvas-core",
                params: l,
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
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c.metadata ?? {} };
            return delete l.programmaticMotion, {
              ...c,
              metadata: l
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
    ), n = this.history.current, c = n.nodeGraphs.find((p) => p.id === e), l = c?.nodes.find((p) => p.id === o && p.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = t !== null && !n.luts.some((p) => p.id === t) ? Pt.find((p) => p.id === t) : void 0;
    if (t !== null && !n.luts.some((p) => p.id === t) && !d)
      return !1;
    const g = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (p) => ({
        ...p,
        revision: g,
        luts: d && !p.luts.some((m) => m.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (T) => T.id === o && T.kind === "lut_3d" ? {
                ...T,
                params: { lutId: t, intensity: i }
              } : T
            )
          }
        )
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const i = this.history.current.nodeGraphs.find((d) => d.id === e), n = i?.nodes.find((d) => d.id === o);
    if (!i || !n)
      return !1;
    const c = t ?? !n.enabled;
    if (c === n.enabled)
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${o}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (p) => p.id === o ? { ...p, enabled: c } : p
            )
          }
        )
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, o = {}) {
    return Tt(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = Ra(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = Tt(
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
      apply: (l) => ({
        ...l,
        revision: a,
        exportManifests: [...l.exportManifests, n]
      })
    }), this.publishedRevision = a, this.lastExportPreview = c, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${c.fileName}）。` : `Validated ${e.toUpperCase()} export (${i} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), n;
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
    const o = this.getAuthoritativeProject(), t = ci(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = ee[c], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: c,
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      summaryZh: i.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: i.patchId
    }, g = {
      botId: i.authorBotId,
      role: c,
      displayNameZh: l.displayNameZh,
      colorHex: l.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: n,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (m) => {
        const T = (m.pendingBotPatches ?? []).filter(
          (E) => E.patchId !== i.patchId
        ), C = (m.botPresence ?? []).filter(
          (E) => E.botId !== g.botId
        ), R = (m.botActions ?? []).slice(-49);
        return {
          ...m,
          revision: p,
          updatedAt: n,
          pendingBotPatches: [...T, i],
          botPresence: [...C, g],
          botActions: [...R, d],
          ...m.orcaConnection ? {
            orcaConnection: {
              ...m.orcaConnection,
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
      (T) => T.patchId === e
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
      n = di(o, i, {
        timestamp: a
      });
    } catch (T) {
      const C = T instanceof Error ? T.message : String(T);
      return this.lastTimelineError = C, this.emit(), { ok: !1, error: C };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = ee[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, g = this.allocateNextRevision(), p = n.pendingBotPatches ?? [], m = {
      ...n,
      revision: g,
      updatedAt: a,
      botPresence: (n.botPresence ?? []).map(
        (T) => T.botId === t.authorBotId ? {
          ...T,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : T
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
      apply: () => m
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), { ok: !0 };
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
      (l) => l.patchId === e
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
    }, c = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        updatedAt: a,
        pendingBotPatches: [
          ...(l.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          n
        ]
      })
    }), this.publishedRevision = c, this.emit(), n;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (c) => ui.parse(c)
    ), a = o ? pi.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: a ? `Bot 动态：${a.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: i,
        updatedAt: n,
        botPresence: t,
        ...a ? {
          botActions: [
            ...(c.botActions ?? []).slice(-49),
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
    }, a = mi.parse({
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
    const o = hi.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((C) => C.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", g = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: ee["director-bot"].displayNameZh,
        colorHex: ee["director-bot"].colorHex,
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
        displayNameZh: ee["visual-grade-bot"].displayNameZh,
        colorHex: ee["visual-grade-bot"].colorHex,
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
        displayNameZh: ee["audio-beat-bot"].displayNameZh,
        colorHex: ee["audio-beat-bot"].colorHex,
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
        displayNameZh: ee["edit-export-bot"].displayNameZh,
        colorHex: ee["edit-export-bot"].colorHex,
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
    ], m = this.allocateNextRevision(), T = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: m,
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
        expectedRevision: m,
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
        expectedRevision: m,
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
            clipId: l,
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
      apply: (C) => ({
        ...C,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: m,
        updatedAt: n,
        botPresence: g,
        botActions: [...(C.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: T
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: T.map((C) => C.patchId),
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
      const l = o.includes("分支") || t.includes("branch") ? "create_variant_branch" : t.includes("pr") || o.includes("评审") ? "open_review_pr" : o.includes("初始化") || o.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: l,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${l}）`
      };
    }
    const a = this.getAuthoritativeProject(), i = `patch_nl_${Date.now().toString(36)}`;
    let n;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const l = o.includes("冷") || t.includes("cool"), d = o.includes("亮") || t.includes("bright");
      n = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        gradeParams: {
          temperature: l ? -0.3 : 0.36,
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
      const l = a.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      n = {
        patchId: i,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        timelineEdits: l ? [
          {
            action: "trim_clip",
            trackId: "V1",
            clipId: l.id,
            payload: { durationSec: 3.5 }
          }
        ] : [],
        summaryZh: `镜头节奏方案：${o}`,
        targetAnchor: l ? `clip:${l.id}` : "track:V1"
      };
    }
    const c = this.proposeBotPatch({
      schemaVersion: gi,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: a.id,
      expectedRevision: a.revision,
      patch: n
    });
    return c.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: n,
      summaryZh: `已提交提案：${n.summaryZh ?? n.patchId}`
    } : {
      ok: !1,
      kind: "bot_patch",
      summaryZh: c.message,
      error: c.code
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
    const o = Ye.parse(e);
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
    for (const m of t.pendingBotPatches ?? [])
      a.set(m.patchId, m);
    for (const m of e.pendingBotPatches ?? [])
      a.set(m.patchId, m);
    const i = /* @__PURE__ */ new Map();
    for (const m of t.botPresence ?? [])
      i.set(m.botId, m);
    for (const m of e.botPresence ?? [])
      i.set(m.botId, m);
    const n = /* @__PURE__ */ new Map();
    for (const m of t.botActions ?? [])
      n.set(m.id, m);
    for (const m of e.botActions ?? [])
      n.set(m.id, m);
    const c = new Map(
      (t.pendingTimelineProposals ?? []).map((m) => [m.proposalId, m])
    );
    for (const m of e.pendingTimelineProposals ?? [])
      c.set(m.proposalId, m);
    const l = new Map(
      (t.pendingNeedsMeCards ?? []).map((m) => [m.decisionId, m])
    );
    for (const m of e.pendingNeedsMeCards ?? [])
      l.set(m.decisionId, m);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((m) => {
      const T = t.tracks.find((E) => E.id === m.id);
      if (!T) return m;
      const C = new Set(m.clips.map((E) => E.id)), R = T.clips.filter(
        (E) => !C.has(E.id)
      );
      return R.length === 0 ? m : {
        ...m,
        clips: [...m.clips, ...R]
      };
    }), g = Math.max(e.revision, this.publishedRevision) + 1, p = Ye.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: g,
      tracks: d,
      botPresence: Array.from(i.values()),
      botActions: Array.from(n.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(l.values()),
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
      label: `Live Sync 合并外部修订 #${g}`,
      apply: () => p
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return fi(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = vi(o, e);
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
    }, i = bi(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: a.actor,
      needsMeApproved: a.needsMeApproved,
      ...a.approvedDecisionId !== void 0 ? { approvedDecisionId: a.approvedDecisionId } : {}
    });
    if (!i.ok)
      return this.lastTimelineError = i.messageZh, this.emit(), i;
    const n = this.allocateNextRevision(), c = {
      ...i.project,
      revision: n
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = n, c.selectedClipId !== t.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...i,
      appliedRevision: n,
      project: c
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
    const o = yi.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, vo(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = ki.parse({
      ...o.budgetGuard ?? Ii,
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
    const o = this.getAuthoritativeProject(), t = Pi.parse({
      ...o.modelPoolConfig ?? xt,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? xt;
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
      (i) => Si({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = Ci.parse({
      ...o.autoApprovePolicy ?? xi,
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
    const o = this.getAuthoritativeProject(), t = Ri(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), c = Ye.parse({
        ...o,
        revision: i,
        updatedAt: n,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (l) => l.decisionId !== a.decisionId && l.planId !== t.proposal.planId
          ),
          a
        ]
      });
      return this.activeExecutionPlan = {
        ...t.proposal,
        baseRevision: i
      }, this.history.execute({
        label: `生成前成本预算评估 (${t.proposal.planId})`,
        apply: () => c
      }), this.publishedRevision = i, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const o = this.getAuthoritativeProject(), t = bo(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: p,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (T) => T.planId !== e.plan.planId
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
        apply: (m) => ({
          ...m,
          revision: p,
          updatedAt: a,
          pendingNeedsMeCards: (m.pendingNeedsMeCards ?? []).filter(
            (T) => T.planId !== e.plan.planId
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
    }, c = {
      ...t.approvedPlan,
      baseRevision: i
    }, l = bo(n, {
      plan: c,
      action: "approve_plan",
      timestampIso: a
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, g = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = g, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => n
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: d,
      approvalToken: g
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
      const { result: c, ledger: l } = await n;
      return l && a.set(i.stepId, l), c;
    }, a);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await Ti(a, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return i;
    const n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const p of a.stepFingerprintCache ?? [])
      l.set(p.fingerprintSha256, p);
    for (const p of i.newCacheEntries)
      l.set(p.fingerprintSha256, p);
    const d = (a.pendingNeedsMeCards ?? []).filter(
      (p) => p.planId !== t.planId
    ), g = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (p) => ({
        ...p,
        revision: n,
        updatedAt: c,
        permissionMode: i.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...i.newLedgerEntries.map((m) => o?.get(m.stepId) ?? m)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            vo(p.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: g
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
        fingerprintSha256: yt({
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
        fingerprintSha256: yt({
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
        fingerprintSha256: yt({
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
    ), i = a && e.length === 1 ? Mi(t, a, e[0], o) : _i(t, e, o), n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
        (p) => p.conflictId !== l.conflictId
      ),
      l
    ], g = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (p) => p.conflictId !== l.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${l.conflictId})`,
      apply: (p) => ({
        ...p,
        revision: n,
        updatedAt: c,
        conflictSessions: d,
        pendingNeedsMeCards: g
      })
    }), this.publishedRevision = n, this.emit(), {
      ...i,
      session: l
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
    const o = this.getAuthoritativeProject(), t = Bi(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (g) => ({
            ...g,
            revision: l,
            updatedAt: d,
            conflictSessions: (g.conflictSessions ?? []).map(
              (p) => p.conflictId === e.conflictId && p.status !== "resolved" ? {
                ...p,
                baseRevision: l,
                sourcePatches: p.sourcePatches.map((m) => ({
                  ...m,
                  expectedRevision: l
                })),
                candidates: p.candidates.map((m) => ({
                  ...m,
                  patchPayload: {
                    ...m.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : p
            ),
            pendingNeedsMeCards: [
              ...(g.pendingNeedsMeCards ?? []).filter(
                (p) => p.conflictId !== e.conflictId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = l, this.emit();
      }
      return t;
    }
    const a = this.allocateNextRevision(), i = a === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (l) => l.auditId === t.auditRecord.auditId ? Object.freeze({ ...l, appliedRevision: a }) : l
    ), n = {
      ...t.project,
      revision: a,
      conflictAuditLog: i
    }, c = i?.[i.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => n
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: c,
      project: n
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = Ei(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Ge(
      e.length > 0 ? e : He(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? Ge(
      He(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...a,
      roomMode: o?.roomMode ?? a.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : a.linkedBotIds,
      defaultResponderBotId: e
    }, n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `切换默认负责人 (${e ?? "未指定"})`,
      apply: (l) => ({
        ...l,
        revision: n,
        updatedAt: c,
        defaultResponderBotId: e,
        linkedBotIds: i.linkedBotIds,
        collaborationRoom: i
      })
    }), this.publishedRevision = n, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = Ge(
      o,
      a?.messages,
      a?.defaultResponderBotId ?? t.defaultResponderBotId
    ), { linkedBotIds: n, defaultResponderBotId: c } = i, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (g) => ({
        ...g,
        revision: l,
        updatedAt: d,
        linkedBotIds: n,
        defaultResponderBotId: c,
        collaborationRoom: i
      })
    }), this.publishedRevision = l, this.emit(), i;
  }
  appendCollaborationMessages(e, o = []) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const t = e.map((l) => kt.parse(l)), a = this.getCollaborationRoom(o), i = {
      ...a,
      messages: [...a.messages, ...t]
    }, n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "追加协作消息",
      apply: (l) => ({
        ...l,
        revision: n,
        updatedAt: c,
        collaborationRoom: i
      })
    }), this.publishedRevision = n, this.emit(), i;
  }
  updateCollaborationMessageTurnState(e, o, t) {
    const i = this.getAuthoritativeProject().collaborationRoom;
    if (!i) return;
    let n = !1;
    const c = i.messages.map((g) => g.messageId !== e || !g.turnTrace ? g : (n = !0, {
      ...g,
      ...t ? { content: t.content } : {},
      turnTrace: {
        ...g.turnTrace,
        state: o,
        toolCalls: t?.toolCalls ?? g.turnTrace.toolCalls.map(
          (p) => o === "interrupted" && p.status === "running" ? { ...p, status: "interrupted" } : p
        )
      }
    }));
    if (!n) return;
    const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `更新协作轮次状态 (${o})`,
      apply: (g) => ({
        ...g,
        revision: l,
        updatedAt: d,
        collaborationRoom: {
          ...i,
          messages: c
        }
      })
    }), this.publishedRevision = l, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : He(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = Lo(e.content), i = Rt(a), n = i ? Ge() : this.getCollaborationRoom(t), c = !i && n.roomMode === "local_builtin_studio", l = Ai(n, t, {
      content: e.content,
      explicitMentions: c ? [""] : e.explicitMentions,
      attachments: e.attachments
    });
    if (!l.ok)
      return {
        ok: !1,
        statusCode: l.statusCode,
        code: l.code,
        messageZh: l.messageZh
      };
    const d = (/* @__PURE__ */ new Date()).toISOString(), g = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${yo(`${n.messages.length}:${e.content}:${d}`).slice(0, 10)}`, m = kt.parse({
      messageId: p,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      mentions: [...l.mentions],
      routedToBotIds: c ? [] : [...l.routedToBotIds],
      sourceCarrier: g,
      createdAtIso: d
    });
    if (!i) {
      const j = c ? Ni : "消息未发送，请通过 Orca 对话连接发送。", A = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: j,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: g,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([m, A], t), {
        ok: !0,
        statusCode: 200,
        userMessage: m,
        replyMessage: A,
        routedToBotIds: m.routedToBotIds,
        summaryZh: j
      };
    }
    const T = l.routedToBotIds[0], R = t.find((j) => j.botId === T)?.displayName ?? "分镜导演", E = Date.now();
    let U, Z = "", Q = "ovs.timeline.inspect", $ = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const j = this.runDemoCostApprovalScenario();
      Q = "ovs_plan_execution", $ = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${j.proposal.totalEstimatedCostUsd.toFixed(2)}`, Z = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${j.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const j = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), A = l.slashCommand === "/grade" ? j || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? j || "副歌重拍再卡紧一点" : j || "优化当前片段节奏与画面表现", q = this.dispatchNaturalLanguageInstruction(A);
      U = q.patch?.patchId, Q = q.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", $ = q.summaryZh, Z = q.summaryZh;
    }
    const G = Math.max(4, Date.now() - E), u = `msg_b_${yo(`${p}:${T}:${d}`).slice(0, 10)}`, w = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, D = kt.parse({
      messageId: u,
      senderType: "bot",
      senderId: T,
      senderName: R,
      content: l.isOfflineBuiltin ? `本地预览：${Z}` : Z,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: g,
      ...U ? { linkedProposalId: U } : {},
      turnTrace: {
        turnId: `turn_${u}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${R}」（默认负责人保持不变）${w > 0 ? `，读取 ${w} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${R}」生成本地预览供你确认${w > 0 ? `，已关联 ${w} 个本地文件` : ""}。` : `已路由至默认负责人「${R}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${u}`,
            toolName: Q,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: w,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: G,
            status: "succeeded",
            outputSummary: $
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([m, D], t), {
      ok: !0,
      statusCode: 200,
      userMessage: m,
      replyMessage: D,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: Z,
      ...U ? { linkedPatchId: U } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Ta(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ma(e, this.getAuthoritativeProject());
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
async function un(P) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = P;
  let c = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (!c && a?.bindAndWatchProjectFile && (c = await n(), !c))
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
  if (!c)
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  try {
    const l = o?.repoFullName?.trim(), d = await a.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...l ? { repoFullName: l } : {},
      ...o?.branchName ? { branchName: o.branchName } : {},
      ...o?.commitMessage ? { commitMessage: o.commitMessage } : {},
      ...o?.prTitle ? { prTitle: o.prTitle } : {}
    });
    if (t.setGitHubBinding(d.binding), d.ok) {
      const g = [];
      return d.repoUrl && g.push(d.repoUrl), d.commitSha && g.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && g.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? g.length > 0 && !g.every((m) => d.message.includes(m)) ? `${d.message}（${g.join(" · ")}）` : d.message : g.length > 0 ? `GitHub 版本同步成功（${g.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ot(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ot(l)
    };
  }
}
const Ct = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: $i,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function $o({
  store: P,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: g = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: m = "import-group",
  initialProvisioningMode: T = "safe_bridge_guided",
  initialExistingGroups: C,
  initialPluginProposalsPopoverOpen: R = !1,
  initialOrcaHostProbe: E = null,
  initialDiscoveredBots: U = null,
  initialRoomMessages: Z,
  initialTheme: Q = "dark",
  botClockNowMs: $
} = {}) {
  const G = k.useMemo(
    () => wi(o),
    [o]
  ), u = k.useMemo(
    () => P ?? new dn(),
    [P]
  ), w = k.useRef(null), [D, j] = k.useState(
    () => u.getSnapshot()
  ), [A, q] = k.useState(t), [te, pe] = k.useState(Q), [me, ve] = k.useState(
    n
  ), M = _a(w, {
    leftHubActive: G.embedBotChat,
    rightDrawerOpen: me
  }), [le, _] = k.useState(
    c
  ), [S, F] = k.useState(
    l
  ), [be, ye] = k.useState(!1), [Ve, we] = k.useState(
    R
  ), [st, At] = k.useState(
    g
  ), [Zo, oe] = k.useState(null), [Vo, ce] = k.useState("info"), [zo, ke] = k.useState(null), [it, Nt] = k.useState(
    p
  ), [Wo, Ko] = k.useState(m), [he, at] = k.useState(T), [wt, $t] = k.useState(() => C ?? []), [qo, Dt] = k.useState(!1), [Qo, Te] = k.useState(!1), [Xo, ze] = k.useState(null), [Yo, se] = k.useState(null), [Jo, de] = k.useState("info"), [es, nt] = k.useState(!1), [ts, rt] = k.useState(!1), [os, ie] = k.useState(null), [Ot, lt] = k.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [ss, is] = k.useState(
    null
  );
  k.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && is(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [as, ns] = k.useState(null), [Lt, jt] = k.useState({}), [Ft, Ut] = k.useState([]), We = k.useRef(() => {
  }), $e = k.useRef(null);
  k.useEffect(() => ($e.current = D.project.id, () => {
    $e.current = null;
  }), [D.project.id, u]);
  const [rs, ls] = k.useState([]), [V, Ke] = k.useState(
    () => U && U.length > 0 ? U : He(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [cs, Gt] = k.useState(
    void 0
  ), [ct, Ht] = k.useState(
    a
  ), [De, qe] = k.useState(
    i
  ), [ds, us] = k.useState(null), [ps, ms] = k.useState("otio"), [Zt, hs] = k.useState(!1), [ae, ne] = k.useState(
    d
  ), [gs, fs] = k.useState(50), [Ie, ue] = k.useState(null), [Oe, Pe] = k.useState(null), [dt, ut] = k.useState(!1), [pt, Vt] = k.useState(!1), [zt, Wt] = k.useState(!1), [vs, Kt] = k.useState({}), [qt, bs] = k.useState(), Me = k.useRef(!1);
  k.useEffect(() => {
    if (De) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && Vt(r);
    }).catch(() => {
      s && Vt(!1);
    }), () => {
      s = !1;
    };
  }, [e, De]);
  const [ys, Qt] = k.useState(!1), [ks, O] = k.useState(null), [Is, z] = k.useState(null), [Le, Se] = k.useState(
    E
  ), [Xt, ge] = k.useState(!1), [W, _e] = k.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Ps, Ss] = k.useState(null), [Cs, Qe] = k.useState(null), [xs, Xe] = k.useState(!1), [Rs, Ce] = k.useState(
    null
  );
  k.useEffect(() => (j(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    j(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && _e((h) => h === r ? h : r);
  })), [u]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((f) => {
      u.mergeExternalProjectDocument(f);
    }), h = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && _e(f.filePath), f.project ? (u.mergeExternalProjectDocument(f.project), Qe(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`)) : f.error && u.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      });
    }), v = e.onThemeChange((f) => {
      pe(f);
    });
    return e.discoverStudioBots && !U ? (ge(!0), e.discoverStudioBots({ activeProjectPath: W }).then((f) => {
      if (!s) return;
      const b = Array.isArray(f?.discoveredBots) ? f.discoveredBots : [];
      Se(f), Ke(b), Gt(f?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!f?.runtimeReachable,
        connectedBotNames: b.filter(ko).map((y) => y.botId)
      }), u.syncDiscoveredStudioBots(b);
    }).catch(() => {
      s && Se(Ct);
    }).finally(() => {
      s && ge(!1);
    })) : e.probeOrcaHost && !E && (ge(!0), e.probeOrcaHost().then((f) => {
      s && (Se(f), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }));
    }).catch(() => {
      s && Se(Ct);
    }).finally(() => {
      s && ge(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      s && (Ss(f), f.boundProjectPath && _e(f.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), h?.(), v();
    };
  }, [e, u, E]), k.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const h = r.target;
      h && (h.tagName === "INPUT" || h.tagName === "TEXTAREA" || h.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), k.useEffect(() => {
    if (typeof window > "u" || M.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', h = (y) => {
      if (!y || typeof HTMLElement > "u" || !(y instanceof HTMLElement)) return !1;
      const B = y.tagName;
      return B === "INPUT" || B === "TEXTAREA" || B === "SELECT" || y.isContentEditable ? !0 : !!y.closest?.('[contenteditable="true"]');
    }, v = (y) => {
      if (!y || typeof Element > "u" || !(y instanceof Element)) return !1;
      if (y.closest?.(s))
        return !0;
      try {
        if (y.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, f = () => {
      if (typeof document > "u") return !1;
      const y = w.current ? [w.current, document] : [document];
      for (const B of y) {
        if (B.querySelector(r))
          return !0;
        try {
          if (B.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, b = (y) => {
      y.key === "Escape" && (y.defaultPrevented || ct || De || st || it || le || S || be || Ve || h(y.target) || v(y.target) || typeof document < "u" && (h(document.activeElement) || v(document.activeElement)) || f() || (y.preventDefault(), M.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", b, !1), () => window.removeEventListener("keydown", b, !1);
  }, [
    M.expandedZone,
    M.restoreExpandedZone,
    ct,
    De,
    st,
    it,
    le,
    S,
    be,
    Ve
  ]), k.useEffect(() => {
    if (!dt) return;
    const s = D.project.settings.fps, r = Ba(D.project, 15), h = setInterval(() => {
      const v = u.getSnapshot().project.playhead.value, f = v + 2 >= r ? 0 : v + 2;
      u.scrubPlayhead(L(f, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(h);
  }, [dt, D.project.settings.fps, u]);
  const { project: x } = D, fe = Ze(x), Yt = fe?.id === qt?.clipId ? fe?.takes.find((s) => s.id === qt?.takeId) : void 0, Ts = fe && Yt ? { ...fe, mediaRef: Yt.mediaRef } : fe, Jt = x.nodeGraphs.find((s) => s.id === fe?.nodeGraphId) ?? x.nodeGraphs[0] ?? null, je = x.pendingBotPatches ?? [], Ms = async () => {
    if (!(zt || !e?.importMediaFiles)) {
      Wt(!0);
      try {
        const s = await e.importMediaFiles();
        if (!s.length || u.getSnapshot().project.id !== x.id) return;
        if (u.importMediaFiles(s)) {
          Kt((h) => ({ ...h, ...Object.fromEntries(s.map((v) => [v.filePath, v.playbackUrl])) }));
          const r = Ze(u.getSnapshot().project);
          r && u.scrubPlayhead(r.timelineStart), O(`已导入 ${s.length} 个素材。`);
        }
      } catch (s) {
        z(s instanceof Error ? s.message : "无法导入素材。");
      } finally {
        Wt(!1);
      }
    }
  }, eo = (s, r) => {
    const h = s.takeCandidates ?? [];
    u.addFalTakeCandidates(h, r), Kt((v) => ({
      ...v,
      ...Object.fromEntries(h.flatMap((f) => {
        const b = s.playbackUrls?.[f.id];
        return b ? [[f.mediaRef.uri, b]] : [];
      }))
    }));
  }, _s = async (s) => {
    if (!pt || !e?.falRunQueue || Me.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Me.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && u.getSnapshot().project.id === s.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), eo(r, s.durationSec ?? 5)), r;
    } finally {
      Me.current = !1;
    }
  }, Bs = async () => {
    if (Me.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((y) => y.enabledByUser && !y.cacheHit && y.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !pt || !r) {
      const y = await u.executeActivePlanDemo();
      y && O(`离线演示 · ${y.messageZh}`);
      return;
    }
    const h = x.modelPoolConfig ?? xt, v = Gi(h.customFalEndpoints).filter((y) => y.modality === "video" && h.enabledModelIds.includes(y.modelId));
    Me.current = !0;
    const f = [];
    let b = "";
    try {
      O("正在生成真实候选镜头…");
      const y = await u.executeActivePlanWithFal(async (B, I) => {
        const N = v.find((Ae) => Ae.modelId === B.providerId) ?? v.find((Ae) => Ae.category === "text-to-video");
        if (!N)
          return b = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: b } };
        const J = Math.min(45, Math.max(2, I?.clipDurationSec ?? 5)), K = I?.params, X = await e.falRunQueue({
          projectId: x.id,
          clipId: B.targetClipIds[0] ?? "new-shot",
          prompt: I?.prompt || B.labelZh,
          endpointIds: [N.modelId],
          durationSec: J,
          resolution: "480p",
          confirmedMaxCostUsd: B.estimatedCostUsd,
          startImageUrl: typeof K?.startImageUrl == "string" ? K.startImageUrl : void 0,
          videoUrl: typeof K?.videoUrl == "string" ? K.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return X.ok ? f.push({ result: X, durationSec: J }) : b = X.messageZh, {
          ledger: X.ledgerEntry,
          result: {
            ok: X.ok,
            actualCostUsd: X.settledCostUsd,
            outputUri: X.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: X.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== x.id) return;
      for (const B of f) eo(B.result, B.durationSec);
      O(b || y?.messageZh || "生成任务未完成。");
    } catch (y) {
      z(y instanceof Error ? y.message : "无法执行生成计划。");
    } finally {
      Me.current = !1;
    }
  }, xe = x.pendingNeedsMeCards ?? [], to = x.conflictSessions ?? [], oo = x.conflictAuditLog ?? [], Fe = x.botPresence ?? [], Es = x.botActions ?? [], [As, so] = k.useState(
    () => $ ?? Date.now()
  ), mt = $ ?? As;
  k.useEffect(() => {
    if ($ !== void 0 || Fe.length === 0) return;
    so(Date.now());
    const s = setInterval(() => {
      so(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [$, Fe]);
  const Ns = Fe.filter(
    (s) => Ea(s, mt)
  ).length, ht = Oe?.patch ?? (Ie ? je.find((s) => s.patchId === Ie) : je.find((s) => !!s.gradeParams)) ?? null;
  k.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of xe)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, xe]);
  const io = k.useMemo(() => {
    const s = x.collaborationRoom ?? Ge(
      V,
      Z ?? [],
      x.defaultResponderBotId
    );
    return s.messages.length === 0 && Z && Z.length > 0 ? { ...s, messages: [...Z] } : s;
  }, [
    x.collaborationRoom,
    x.defaultResponderBotId,
    V,
    Z
  ]), Re = io.defaultResponderBotId ?? x.defaultResponderBotId ?? V.find((s) => s.isDefaultLead)?.botId ?? V[0]?.botId ?? null, ws = V.find((s) => s.botId === Re) ?? null, Y = k.useMemo(
    () => V.filter(ko),
    [V]
  );
  k.useEffect(() => {
    const s = Ft.filter((y) => y.projectId === x.id);
    if (!s.length) return;
    let r = !1, h = !1;
    const v = (y, B) => {
      const { turnTag: I, botName: N } = y.target;
      u.updateCollaborationMessageTurnState(`msg_orca_${I}`, B.status === "done" ? "done" : "blocked", {
        content: B.status === "done" ? B.replyText || `「${N}」已完成处理（未返回文本回复，可点击「在 Orca 中打开」查看详情）` : `无法获取「${N}」的回复：${B.error ?? "Orca 对话未完成。"}`,
        toolCalls: B.toolCalls.map(({ name: J, state: K }, X) => ({
          callId: `${I}_${X}`,
          toolName: J,
          argsPreview: "",
          outputSummary: K,
          durationMs: 0,
          status: /fail|error/i.test(K) ? "failed" : /done|success|complete/i.test(K) ? "succeeded" : "interrupted"
        }))
      });
    }, f = async () => {
      if (h || r) return;
      h = !0;
      const y = /* @__PURE__ */ new Set();
      try {
        const B = s.filter((I) => Date.now() < I.expiresAt ? !0 : (v(I, { ...I.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }), y.add(I.target.turnTag), !1));
        for (let I = 0; I < B.length && !r; I += 5) {
          const N = B.slice(I, I + 5), J = await e?.pollRoomReplies?.({ targets: N.map(({ target: K }) => K) });
          if (r || $e.current !== x.id) return;
          for (const K of N) {
            const X = J?.ok ? J.replies.find((Ae) => Ae.requestId === K.target.requestId && Ae.botId === K.target.botId) : void 0;
            !X || X.status === "working" || (v(K, X), y.add(K.target.turnTag));
          }
        }
      } catch {
      } finally {
        h = !1, !r && y.size && Ut((B) => B.filter((I) => !y.has(I.target.turnTag)));
      }
    };
    We.current = () => void f();
    const b = setInterval(We.current, 2e3);
    return () => {
      r = !0, clearInterval(b), We.current = () => {
      };
    };
  }, [e, Ft, x.id, u]);
  const $s = k.useMemo(
    () => Di({
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Le?.runtimeReachable,
      linkedBotCount: Y.length
    }),
    [Y.length, Le?.runtimeReachable]
  );
  k.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: W,
      activeProjectRevision: x.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Re,
      linkedStudioBots: Y.map((s) => s.botId),
      permissionMode: x.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: xe.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    W,
    x.revision,
    o,
    Re,
    Y,
    x.permissionMode,
    xe
  ]);
  const Be = () => {
    if (e?.discoverStudioBots) {
      ge(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: W
      }).then((s) => {
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Se(s), Ke(r), Gt(s?.probeDurationMs), u.syncDiscoveredStudioBots(r), oe(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ge(!1);
      });
      return;
    }
    vt();
  }, Ds = (s, r, h) => {
    const f = V.find((b) => b.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: f,
        projectPath: W,
        action: r,
        attachVideoStudioMcp: h
      }).then((b) => {
        ke(null), ce(b.ok ? "success" : "error"), oe(b.messageZh), b.ok && Be();
      });
      return;
    }
    Ke(
      (b) => b.map((y) => {
        if (y.botId !== s) return y;
        const B = r === "bind", I = B && (y.signals.hasVideoStudioMcp || !!h);
        return {
          ...y,
          linkState: B ? I ? "linked_ready" : "needs_mcp_setup" : y.signals.hasVideoStudioMcp || y.signals.installedOvsSkills.length > 0 || y.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...y.signals,
            hasVideoStudioMcp: I,
            explicitProjectBinding: B
          }
        };
      })
    ), ke(null), ce("success"), oe(
      r === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, ao = () => {
    const s = V.filter(
      (b) => b.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((b) => b.linkState !== "unrelated_hidden"), h = s.filter((b) => b.linkState === "unrelated_hidden"), v = (b) => ({
      botId: b.botId,
      displayName: b.displayName,
      agent: b.agent,
      specialtySummary: b.specialtySummary,
      hasVideoStudioMcp: b.signals.hasVideoStudioMcp,
      installedOvsSkills: [...b.signals.installedOvsSkills],
      soulCapabilityTag: b.signals.soulCapabilityTag,
      paused: b.paused,
      linkState: b.linkState,
      ...b.hostLabel !== void 0 ? { hostLabel: b.hostLabel } : {},
      ...b.isRemoteHost !== void 0 ? { isRemoteHost: b.isRemoteHost } : {},
      ...b.server !== void 0 ? { server: b.server } : {}
    }), f = [];
    return r.length > 0 && f.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: he,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(v)
    }), h.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: he,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: h.map(v)
    }), f;
  }, no = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Dt(!0), ie(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(he),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        at(s), $t(
          r.length > 0 ? r : ao()
        );
      }).catch((s) => {
        ie(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Dt(!1);
      });
      return;
    }
    C || $t(ao());
  }, gt = (s) => {
    Ko(s), ie(null), se(null), Nt(!0), no();
  }, Os = (s) => {
    if (ie(null), e?.importOrcaGroupToProject) {
      Te(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: W
      }).then((I) => {
        ze(I), lt(I.groupName), de("success"), se(
          I.messageZh ?? `已成功接入并绑定团队「${I.groupName}」。`
        ), I.defaultResponderBotId && u.setDefaultResponderBotId(I.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: I.linkedBotIds
        }), Be();
      }).catch((I) => {
        ie(
          I instanceof Error ? I.message : "接入团队失败"
        );
      }).finally(() => {
        Te(!1);
      });
      return;
    }
    const r = wt.find((I) => I.groupId === s.groupId), h = [
      ...r?.members ?? [],
      ...V.filter((I) => I.origin === "orca_real_bot").map((I) => ({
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
      }))
    ], v = new Map(h.map((I) => [I.botId, I])), f = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((I) => v.get(I)).filter((I) => !!I) : r?.members ?? [];
    if (f.length === 0) {
      ie("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const b = f.find((I) => I.botId === s.defaultResponderBotId) ?? f[0], y = s.groupName ?? r?.name ?? "Orca 协作群", B = f.map((I) => I.displayName);
    lt(y), b && u.setDefaultResponderBotId(b.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((I) => I.botId)
    }), ze({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: he,
      groupName: y,
      linkedBotIds: f.map((I) => I.botId),
      defaultResponderBotId: b?.botId ?? null,
      memberStatuses: f.map((I, N) => ({
        roleKey: `group-member-${N + 1}`,
        requestedName: I.displayName,
        displayName: I.displayName,
        botId: I.botId,
        state: I.hasVideoStudioMcp || s.attachMissingMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: I.botId === b?.botId,
        hasVideoStudioMcp: I.hasVideoStudioMcp || !!s.attachMissingMcp
      })),
      ...he === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Po(
          y,
          B,
          W
        )
      } : {},
      messageZh: `已接入团队「${y}」（共 ${f.length} 位成员：${B.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    }), de("success"), se(
      `已接入团队「${y}」（共 ${f.length} 位成员：${B.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    );
  }, ro = async (s) => {
    ze(s), at(s.modeUsed), lt(s.groupName);
    const r = s.memberStatuses.filter(
      (b) => b.state === "ready_linked"
    ).length, h = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || h) {
      nt(!1), de("success"), se(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Be();
      return;
    }
    const v = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (v ? await Ee(v) : !1) ? (nt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (de("info"), se(
      s.targetHintZh ?? s.messageZh ?? Je
    )) : (de("warning"), se(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (de("info"), se(
      s.targetHintZh ?? s.messageZh ?? Je
    ))) : (nt(!0), de("warning"), se(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Be();
  }, Ls = (s) => {
    if (ie(null), e?.provisionTeamFromTemplate) {
      Te(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: W
      }).then((N) => ro(N)).catch((N) => {
        ie(
          N instanceof Error ? N.message : "生成建队指令失败"
        );
      }).finally(() => {
        Te(!1);
      });
      return;
    }
    const r = ji(s.templateId);
    if (!r) return;
    const h = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((N) => s.selectedRoleKeys.includes(N.roleKey)) : r.members, v = s.groupName?.trim() || r.defaultGroupName, f = h.map((N, J) => {
      const K = s.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName;
      return {
        roleKey: N.roleKey,
        requestedName: K,
        displayName: K,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? N.roleKey === s.defaultLeadRoleKey : J === 0,
        hasVideoStudioMcp: !1
      };
    }), b = h.map((N, J) => ({
      name: s.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName,
      purpose: N.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? N.roleKey === s.defaultLeadRoleKey : J === 0
    })), y = Fi({
      groupName: v,
      members: b,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), B = b.map(
      (N) => Ui({
        name: N.name,
        purpose: N.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), I = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: y,
      targetHintZh: Je,
      offerCommands: B,
      modeUsed: he,
      groupName: v,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...he === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Po(
          v,
          f.map((N) => N.displayName),
          W
        )
      } : {},
      messageZh: Je
    };
    ro(I);
  }, js = (s) => {
    if (ie(null), e?.refreshTemplateProvisioningStatus) {
      Te(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: W
      }).then((r) => {
        ze(r), at(r.modeUsed);
        const h = r.memberStatuses.filter(
          (v) => v.state === "ready_linked"
        ).length;
        de(h > 0 ? "success" : "info"), se(
          r.messageZh ?? `已刷新：当前已就绪 ${h} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Be();
      }).catch((r) => {
        ie(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Te(!1);
      });
      return;
    }
    de("info"), se(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Fs = (s, r) => {
    const h = async (v) => {
      if (!v.ok) {
        ke(v.botPromptText || null), ce("error"), oe(v.messageZh);
        return;
      }
      if (v.cardPoppedInOrca === !0) {
        rt(!1), ke(null), ce("success"), oe(v.messageZh);
        return;
      }
      if (ke(v.botPromptText), !await Ee(v.botPromptText)) {
        rt(!0), ce("warning"), oe(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (rt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ce("warning"), oe(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ce("info"), oe(v.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((v) => h(v)).catch((v) => {
        ke(null), ce("error"), oe(
          v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const v = Oi({ name: s, purpose: r }), f = Li(s);
      h({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: v,
        targetHintZh: f,
        messageZh: f
      });
    } catch (v) {
      ke(null), ce("error"), oe(
        v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, lo = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Y.map((h) => h.botId)
    }), Ke(
      (h) => h.map((v) => ({ ...v, isDefaultLead: v.botId === s }))
    );
    const r = V.find((h) => h.botId === s);
    O(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, ft = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: W ?? x.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const h = await e.openOrcaApp();
        r = h.ok ? "已打开 Orca 桌面端。" : h.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (h) {
      r = `无法打开 Orca：${h instanceof Error ? h.message : String(h)}`;
    }
    return ns(r), r;
  }, co = async (s, r) => {
    jt(({ [s]: v, ...f }) => f);
    let h;
    try {
      const v = x.tracks.flatMap((b) => b.clips), f = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: x.name.slice(0, 256),
          width: x.settings.width,
          height: x.settings.height,
          fps: x.settings.fps,
          clipCount: v.length,
          durationSec: v.reduce((b, y) => Math.max(
            b,
            Io(y.timelineStart) + Io(y.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Re ?? void 0
        }
      });
      if ($e.current !== x.id) return;
      if (f?.dispatchedTargets?.length) {
        const b = f.dispatchedTargets.map((y) => ({
          target: y,
          projectId: x.id,
          expiresAt: Date.now() + 6e5
        }));
        u.appendCollaborationMessages(b.map(({ target: y }) => ({
          messageId: `msg_orca_${y.turnTag}`,
          senderType: "bot",
          senderId: y.botId,
          senderName: y.botName,
          content: `已发送给「${y.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [y.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: y.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: y.chatId,
            orcaChatEnvironment: y.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), V), Ut((y) => [...y.filter((B) => B.projectId === x.id), ...b]);
      }
      f?.failedTargets?.length ? h = { error: f.error || f.messageZh, botIds: f.failedTargets.map(({ botId: b }) => b) } : !f?.ok || !f.messageId ? h = { error: f?.error ?? f?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : f.dispatchedTargets?.length || (h = { messageId: f.messageId });
    } catch (v) {
      h = { error: v instanceof Error ? v.message : String(v), botIds: r.explicitMentions };
    }
    if (h && $e.current === x.id) {
      const v = h;
      jt((f) => ({ ...f, [s]: v }));
    }
  }, uo = async (s) => {
    z(null);
    const r = Lo(s.content);
    if (r === "/handoff-orca") {
      await ft();
      return;
    }
    if (!Rt(r) && Y.length > 0) {
      const v = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: v,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], V), await co(v, s);
      return;
    }
    const h = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      He(Re)
    );
    if (!h.ok) {
      z(h.messageZh);
      return;
    }
    Rt(r) && O(h.summaryZh), h.linkedPatchId && ue(h.linkedPatchId);
  }, vt = () => {
    if (!e?.probeOrcaHost) {
      Se(Ct);
      return;
    }
    ge(!0), e.probeOrcaHost().then((s) => {
      Se(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ge(!1);
    });
  }, Us = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && vt();
    });
  }, bt = async () => {
    const s = W ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (_e(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), Qe(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((h) => {
        u.setGitHubBinding(h);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, Gs = async () => {
    Xe(!0), Ce(null);
    try {
      const s = await bt();
      if (!s)
        return Ce(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return Ce(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Ce(ot(s)), null;
    } finally {
      Xe(!1);
    }
  }, Hs = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), _e(s.filePath), Qe(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, Zs = () => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, W).then((s) => {
      s.ok && s.filePath && (_e(s.filePath), Qe(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, Vs = (s) => {
    Qt(!0), z(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const h = (/* @__PURE__ */ new Date()).toISOString(), v = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: ee["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: h
      };
      u.appendCollaborationMessages([v], V), O(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && ue(r.patchIds[0]);
    }).finally(() => {
      Qt(!1);
    });
  }, zs = (s, r) => {
    Xe(!0), Ce(null), un({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: W,
      bindProject: bt
    }).then((h) => {
      Ce(h.statusMessage);
    }).catch((h) => {
      Ce(ot(h));
    }).finally(() => {
      Xe(!1);
    });
  }, po = (s) => {
    z(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      z(r.error ?? "采纳提案失败");
      return;
    }
    Ie === s && ue(null), O("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Ue = (s, r, h) => {
    if (z(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const v = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, f = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: v
      });
      f.ok ? (Pe(null), O(
        `已采纳冲突方案（${f.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : z(f.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const v = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (v) {
        if (r.actionType === "cancel")
          u.rejectTimelineEditProposal(v), O("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const b = u.applyTimelineEditProposal(v, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          b.ok ? O("已应用时间线提案，可随时按 Cmd+Z 撤销。") : z(b.messageZh);
        } else {
          const b = u.applyTimelineEditProposal(v, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          b.ok ? O("已应用时间线提案，可随时按 Cmd+Z 撤销。") : z(b.messageZh);
        }
        return;
      }
      const f = u.getSnapshot().activeExecutionPlan;
      if (f && (!s.planId || f.planId === s.planId)) {
        const b = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, y = u.approveExecutionPlan({
          plan: f,
          action: r.actionType,
          ...h ? { stepOverrides: h } : {},
          ...b !== void 0 ? { raisedRunCostCapUsd: b } : {}
        });
        if (!y.ok) {
          z(y.messageZh);
          return;
        }
        if (y.cancelled) {
          O(y.messageZh);
          return;
        }
        Bs();
        return;
      }
      if (r.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), O("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), O("已按你的选择处理待决策项。");
    }
  }, mo = (s, r) => {
    const h = r.trim();
    if (!h) return;
    if (h.includes("本地") || h.includes("免费") || h.includes("0")) {
      const f = s.options.find((b) => b.actionType === "downgrade_local");
      if (f) {
        Ue(s, f);
        return;
      }
    }
    if (h.includes("取消") || h.includes("停止") || h.includes("保留")) {
      const f = s.options.find((b) => b.actionType === "cancel");
      if (f) {
        Ue(s, f);
        return;
      }
    }
    const v = s.options.find((f) => f.recommended) ?? s.options[0];
    v && (Ue(s, v), O(`已收到自由回复「${h}」，按推荐路径继续执行。`));
  }, ho = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      z(r.messageZh);
      return;
    }
    z(null), O(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Ws = async (s, r) => {
    let h = r?.overlayAssets;
    if (s === "local-render" && !h && e?.captureOverlayAssets) {
      const f = u.getSnapshot().project, b = u.exportProvider.createDefaultLocalRenderSpec(f, r?.localRender);
      h = await e.captureOverlayAssets(f, b, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(s, { ...r, overlayAssets: h });
    const v = u.getSnapshot().lastExportPreview;
    if (e && v) {
      const f = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${v.fileName}.txt` : v.fileName,
        mimeType: v.mimeType,
        ...f ? { bytes: f.encode(v.content) } : {}
      });
    }
  }, Ee = async (s) => {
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
      ref: w,
      className: `workbench-root aio-workbench-root ${G.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: M.layoutStyle,
      "data-theme": te,
      "data-locale": A,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(G.embedBotChat),
      "data-resizing": String(M.isResizing),
      "data-expanded-zone": M.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ H.jsx(
          Aa,
          {
            projectName: x.name,
            locale: A,
            carrierMode: o,
            linkedGroupLabel: Ot ?? (Y.length > 0 ? `Orca 协作群 · ${Y.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: ws?.displayName ?? null,
            splitCompareOpen: ae,
            pluginProposalsOpen: Ve,
            orcaConnection: x.orcaConnection,
            orcaHostProbe: Le,
            activeBotCount: Ns,
            pendingProposalCount: je.length,
            pendingNeedsMeCount: xe.length,
            githubBinding: x.githubBinding,
            orcaPopoverOpen: le,
            githubPopoverOpen: S,
            systemPopoverOpen: be,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              ye(!1), we(!1), _((s) => !s);
            },
            onToggleGitHubPopover: () => {
              ye(!1), we(!1), F((s) => !s);
            },
            onToggleSplitCompare: () => ne((s) => !s),
            onTogglePluginProposals: () => {
              ye(!1), we((s) => !s);
            },
            onOpenExportModal: () => {
              ms("otio"), Ht(!0);
            },
            onToggleLocale: () => q((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              _(!1), F(!1), we(!1), ye((s) => !s);
            }
          }
        ),
        !G.embedBotChat && /* @__PURE__ */ H.jsx(
          Na,
          {
            open: Ve,
            locale: A,
            pendingPatches: je,
            pendingNeedsMeCards: xe,
            activeExecutionPlan: D.activeExecutionPlan,
            conflictSessions: to,
            autoApprovePolicy: x.autoApprovePolicy,
            conflictAuditLog: oo,
            rolledBackAuditIds: x.rolledBackAuditIds ?? [],
            activeComparePatchId: ae ? ht?.patchId ?? null : null,
            activeCompareCandidateId: ae ? Oe?.candidateId ?? null : null,
            onClose: () => we(!1),
            onAcceptPatch: po,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), Ie === s && ue(null);
            },
            onToggleComparePatch: (s) => {
              Pe(null), ae && Ie === s ? ne(!1) : (ue(s), ne(!0));
            },
            onSelectNeedsMeOption: Ue,
            onFreeformNeedsMeReply: mo,
            onToggleSplitCompareCandidate: (s, r) => {
              ae && Oe?.candidateId === s ? (ne(!1), Pe(null)) : (ue(null), Pe({ candidateId: s, patch: r }), ne(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: ho
          }
        ),
        /* @__PURE__ */ H.jsx(
          wa,
          {
            open: le,
            locale: A,
            projectName: x.name,
            orcaHostProbe: Le,
            orcaConnection: x.orcaConnection,
            discoveredBots: V,
            boundProjectPath: W,
            probing: Xt,
            onClose: () => _(!1),
            onRecheckHost: vt,
            onOpenOrcaApp: ft,
            onImportTeam: () => {
              _(!1), gt("import-group");
            },
            onBindAndWatchProject: bt,
            onCopyText: Ee
          }
        ),
        /* @__PURE__ */ H.jsx(
          $a,
          {
            open: S,
            locale: A,
            githubBinding: x.githubBinding,
            boundProjectPath: W,
            busy: xs,
            statusMessage: Rs,
            onClose: () => F(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Gs : void 0,
            onRunAction: zs
          }
        ),
        /* @__PURE__ */ H.jsx(
          Da,
          {
            open: be,
            locale: A,
            revision: x.revision,
            invariantsValid: D.invariants.valid,
            boundProjectPath: W,
            diagnostics: Ps,
            statusNote: Cs,
            onClose: () => ye(!1),
            onOpenProjectFile: e?.openProjectFile ? Hs : void 0,
            onSaveProjectFile: e?.saveProjectFile ? Zs : void 0,
            onOpenModelSettings: () => qe(!0)
          }
        ),
        /* @__PURE__ */ H.jsxs(
          "div",
          {
            className: `aio-main-stage ${G.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              G.embedBotChat && /* @__PURE__ */ H.jsx(
                Oa,
                {
                  locale: A,
                  demoBusy: ys,
                  demoStatusMessage: ks,
                  pendingPatches: je,
                  takeProposals: D.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: ae ? ht?.patchId ?? null : null,
                  activeCompareCandidateId: ae ? Oe?.candidateId ?? null : null,
                  guardrailMessage: Is,
                  permissionMode: x.permissionMode,
                  budgetGuard: x.budgetGuard,
                  costLedger: x.costLedger,
                  activeExecutionPlan: D.activeExecutionPlan,
                  pendingNeedsMeCards: xe,
                  conflictSessions: to,
                  autoApprovePolicy: x.autoApprovePolicy,
                  conflictAuditLog: oo,
                  rolledBackAuditIds: x.rolledBackAuditIds,
                  roomTitle: Ot,
                  roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Le?.runtimeReachable,
                  discoveredBots: V,
                  defaultResponderBotId: Re,
                  roomMessages: io.messages,
                  harnessManifest: $s,
                  continueInOrcaNote: as,
                  orcaDispatchFeedback: Lt,
                  queuedFollowUps: rs,
                  onSetDefaultResponderBotId: lo,
                  onOpenManageBotsDrawer: () => At(!0),
                  onOpenImportOrcaGroupWizard: () => gt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => gt("create-template"),
                  onContinueInOrca: ft,
                  onRefreshOrcaReplies: () => We.current(),
                  onRetryOrcaDispatch: (s) => {
                    const r = Lt[s.messageId];
                    r && "error" in r && co(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: uo,
                  onInterruptTurn: (s) => {
                    u.updateCollaborationMessageTurnState(s, "interrupted"), O("已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    ls((r) => [...r, s]), O(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Vs,
                  onSendInstruction: (s) => void uo({ content: s }),
                  onAcceptPatch: po,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), Ie === s && ue(null);
                  },
                  onToggleComparePatch: (s) => {
                    Pe(null), ae && Ie === s ? ne(!1) : (ue(s), ne(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), O(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const h = x.budgetGuard?.cycleCostCapUsd ?? 20, v = Math.max(h, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: v
                    }), O(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${v.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    z(null);
                    const s = u.runDemoCostApprovalScenario();
                    O(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    z(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    O(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    z(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && O(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Ue,
                  onFreeformNeedsMeReply: mo,
                  onToggleSplitCompareCandidate: (s, r) => {
                    ae && Oe?.candidateId === s ? (ne(!1), Pe(null)) : (ue(null), Pe({ candidateId: s, patch: r }), ne(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: ho,
                  shotRoutingPreview: ds,
                  onOpenModelSettings: () => qe(!0),
                  onTriggerShotRoutingPreview: () => {
                    z(null);
                    const s = u.previewShotModelRouting(!0);
                    us(s);
                    const r = s.filter(
                      (v) => v.chosenChannel === "local_motion_graphic_ae"
                    ).length, h = s.reduce(
                      (v, f) => v + f.estimatedCostUsd,
                      0
                    );
                    O(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${h.toFixed(2)}）。${s.some((v) => v.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              G.embedBotChat && M.expandedZone === "none" && /* @__PURE__ */ H.jsx(
                St,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: A === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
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
                La,
                {
                  locale: A,
                  project: x,
                  activeClip: Ts,
                  activeGraph: Jt,
                  playbackUrls: vs,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: W,
                  luts: x.luts,
                  playhead: x.playhead,
                  isPlaying: dt,
                  canUndo: D.canUndo,
                  canRedo: D.canRedo,
                  cursorsHidden: Zt,
                  splitCompareOpen: ae,
                  splitPositionPct: gs,
                  comparePatch: ht,
                  isExpanded: M.expandedZone === "preview",
                  onToggleExpand: M.toggleExpandPreview,
                  onTogglePlay: () => ut((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => hs((s) => !s),
                  onToggleSplitCompare: () => ne((s) => !s),
                  onChangeSplitPosition: fs
                }
              ),
              me && M.expandedZone === "none" && /* @__PURE__ */ H.jsx(
                St,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: A === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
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
                ja,
                {
                  generationCard: /* @__PURE__ */ H.jsx(
                    Fa,
                    {
                      project: x,
                      clip: fe,
                      queueAvailable: !!e?.falRunQueue,
                      ready: pt,
                      quote: e?.falQuote,
                      run: _s,
                      adopt: (s) => {
                        const r = u.adoptFalTake(s);
                        return r && ut(!1), r;
                      },
                      audition: (s, r) => {
                        ut(!1), bs({ clipId: s, takeId: r }), u.selectClip(s);
                        const h = Ze(u.getSnapshot().project);
                        h && u.scrubPlayhead(h.timelineStart);
                      },
                      openSettings: () => qe(!0)
                    }
                  ),
                  locale: A,
                  open: me,
                  project: x,
                  activeClip: fe,
                  activeGraph: Jt,
                  luts: x.luts,
                  onToggleOpen: () => ve((s) => !s),
                  onUpdateColorGrade: (s, r, h) => u.updateColorGrade(s, r, h),
                  onUpdateLut3d: (s, r, h, v) => u.updateLut3d(s, r, h, v),
                  onUpdateAudioMix: (s, r, h) => {
                    const v = x.tracks.filter((f) => f.kind === "audio").map((f) => f.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: h,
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
                  onSetClipTransition: (s, r, h) => {
                    u.setClipTransition(s, r, h);
                  },
                  onApplyCommercialMotion: (s, r, h) => {
                    u.applyCommercialMotionTemplate(s, r, h);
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
                  onApplyProgrammaticMotion: (s, r, h) => {
                    u.applyProgrammaticMotionTemplate(s, r, h);
                  },
                  onClearProgrammaticMotion: (s) => {
                    u.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: ss,
                  onApplyMathExplainer: (s, r) => {
                    u.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    u.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, h) => {
                    u.upsertSubtitleCue(s, r, h);
                  }
                }
              )
            ]
          }
        ),
        M.expandedZone === "none" && /* @__PURE__ */ H.jsx(
          St,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: A === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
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
          Ua,
          {
            onImportMedia: e?.importMediaFiles ? () => void Ms() : void 0,
            importingMedia: zt,
            locale: A,
            project: x,
            tracks: x.tracks,
            playhead: x.playhead,
            selectedClipId: x.selectedClipId ?? null,
            botPresence: Fe,
            botActions: Es,
            canUndo: D.canUndo,
            canRedo: D.canRedo,
            lastTimelineError: D.lastTimelineError,
            nowMs: mt,
            trackDensity: M.trackDensity,
            onChangeTrackDensity: M.setTrackDensity,
            isExpanded: M.expandedZone === "timeline",
            onToggleExpand: M.toggleExpandTimeline,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => u.splitClipAtFrame(s, r),
            onMoveClip: (s, r, h) => u.moveClip(s, r, h),
            onTrimClip: (s, r, h) => u.trimClip(s, r, h),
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
            onUpsertSubtitleCue: (s, r, h) => {
              u.upsertSubtitleCue(s, r, h);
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
          Ga,
          {
            presence: Fe,
            containerRef: w,
            hidden: Zt,
            nowMs: mt
          }
        ),
        /* @__PURE__ */ H.jsx(
          Ha,
          {
            hostAdapter: e,
            project: x,
            open: ct,
            initialFormat: ps,
            manifests: x.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => Ht(!1),
            onPlanExport: Ws
          }
        ),
        /* @__PURE__ */ H.jsx(
          Za,
          {
            open: De,
            locale: A,
            modelPoolConfig: x.modelPoolConfig,
            budgetGuard: x.budgetGuard,
            costLedger: x.costLedger,
            cycleSpentUsd: x.cycleSpentUsd,
            onClose: () => qe(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              O(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              O(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Ee,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        G.embedBotChat && /* @__PURE__ */ H.jsx(
          Va,
          {
            open: st,
            locale: A,
            discoveredBots: V,
            defaultResponderBotId: Re,
            probeDurationMs: cs,
            refreshing: Xt,
            statusMessage: Zo,
            statusTone: Vo,
            handoffPromptText: zo,
            autoExpandPrompt: ts,
            onClose: () => At(!1),
            onRefresh: Be,
            onAuthorizeBot: Ds,
            onSetDefaultLead: lo,
            onProposeNewBot: Fs,
            onCopyPrompt: Ee
          }
        ),
        G.embedBotChat && /* @__PURE__ */ H.jsx(
          za,
          {
            open: it,
            initialTab: Wo,
            locale: A,
            provisioningMode: he,
            existingGroups: wt,
            discoveredBots: V,
            loadingGroups: qo,
            busy: Qo,
            provisioningResult: Xo,
            statusMessage: Yo,
            statusTone: Jo,
            errorMessage: os,
            autoExpandPrompt: es,
            onClose: () => Nt(!1),
            onRefreshGroups: no,
            onImportGroup: Os,
            onProvisionTemplate: Ls,
            onRefreshTemplateStatus: js,
            onCopyGuidedSetup: Ee,
            onOpenOrcaApp: Us
          }
        )
      ]
    }
  );
}
const fn = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "505db1f2df2362e809a532ab435d36825d5f1134",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Hi
});
function vn(P, e) {
  const o = Ks.createRoot(P);
  return o.render(go.createElement($o, e)), {
    rerender(t) {
      o.render(go.createElement($o, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  kn as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  In as ActiveStudioSessionPointerSchema,
  Pn as BANNED_TEAM_JARGON_TOKENS,
  ee as BOT_ROLE_DEFAULTS,
  Sn as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  pi as BotActionEventSchema,
  Cn as BotDrivenParameterPatchSchema,
  ui as BotPresenceStateSchema,
  xn as CLIP_TRANSITION_PRESET_IDS,
  lr as COMMERCIAL_MOTION_TEMPLATES,
  cr as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Rn as ClipTransitionPresetIdSchema,
  ii as ClipTransitionSchema,
  Tn as CollaborationRoomStateSchema,
  Ia as CommercialMotionBaseParamsSchema,
  ya as CommercialMotionTemplateIdSchema,
  Mn as DEFAULT_FAL_MODEL_CATALOG,
  xt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  _n as DEFAULT_POSTPROCESSING_STACK,
  hi as GitHubBindingStateSchema,
  Bn as GitHubBotActionRequestSchema,
  En as MATH_EXPLAINER_TEMPLATES,
  An as MATH_EXPLAINER_TEMPLATE_IDS,
  Nn as MIT_GL_TRANSITION_MANIFEST,
  dr as MOTION_3D_PRESETS,
  wn as MOTION_3D_PRESET_IDS,
  ni as MathExplainerSceneSchema,
  $n as Motion3DPresetIdSchema,
  ai as Motion3DSceneSchema,
  Ga as MultiBotCursorLayer,
  Dn as NeedsMeDecisionCardSchema,
  $i as ORCA_PLUGIN_INSTALL_COMMAND,
  Hi as OVS_CORE_SCHEMA_VERSION,
  On as OrcaBotServerInfoSchema,
  Ln as OrcaHostProbeResultSchema,
  jn as OrcaHostProbeResultV2Schema,
  Fn as PRESET_VIDEO_TEAM_TEMPLATES,
  ur as PROGRAMMATIC_MOTION_TEMPLATES,
  Un as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Gn as PluginSidebarCockpitStateSchema,
  Hn as PostprocessingStackSchema,
  li as ProgrammaticMotionParamsSchema,
  Zn as ProgrammaticMotionSceneSchema,
  ri as ProgrammaticMotionTemplateIdSchema,
  Ye as ProjectDocumentSchema,
  Vn as ProposeNewStudioBotResultSchema,
  zn as StudioBotCapabilityRecordSchema,
  Wn as StudioCarrierModeSchema,
  Kn as StudioHostCapabilitiesSchema,
  Je as TEAM_CREATION_HANDOFF_HINT_ZH,
  qn as TeamProvisioningError,
  Qn as TeamProvisioningResultSchema,
  fn as VENDOR_PROVENANCE,
  $o as WorkbenchApp,
  dn as WorkbenchStore,
  di as applyConfirmedBotPatchToProject,
  bi as applyTimelineEditProposalInProject,
  Xn as assertSafeCliBotRef,
  Po as buildGuidedGroupSetupPayload,
  Yn as buildMultiBotCollabPrompt,
  Ui as buildSanitizedOfferCommand,
  Oi as buildSingleBotCreationPromptZh,
  Li as buildSingleBotCreationTargetHintZh,
  Fi as buildTeamCreationBotPromptZh,
  Jn as classifyStudioBotLinkState,
  He as createBuiltinLocalPerspectiveBots,
  Ge as createDefaultCollaborationRoomState,
  Di as createDefaultHarnessManifest,
  er as createDefaultPostprocessingStack,
  Ys as createInitialProject,
  L as createRationalTime,
  wi as createStudioHostCapabilities,
  re as createTimeRange,
  ci as fromBridgeV1ApplyBotPatch,
  tr as fromBridgeV1GitHubSyncAction,
  or as getMitTransitionManifestEntry,
  pr as getMotion3DPreset,
  Pa as getProgrammaticMotionTemplate,
  fi as inspectTimelineForProject,
  Ea as isBotPresenceActive,
  mr as listCommercialMotionTemplates,
  sr as listMitTransitionPresets,
  hr as listMotion3DPresets,
  gr as listProgrammaticMotionTemplates,
  vn as mountWorkbenchUi,
  vi as proposeTimelineEditInProject,
  vr as resolveActiveClipTransitionAtPlayhead,
  br as resolveClipCommercialMotion,
  Ai as routeRoomMessage,
  ir as sanitizeSafeCliBotRef,
  ar as searchOfflineFalModels,
  Si as selectModelForShot,
  nr as toBridgeV1Snapshot,
  fo as validateProjectInvariants
};
