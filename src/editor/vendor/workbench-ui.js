/* Bundled offline from IcestoneTech/video-studio-core@acea51aaf6593b6f5fcbd84c47d690013d015ff9 (@ovs/workbench-ui) */
import { r as P, j as V, c as ti, R as xo } from "./react-vendor.js";
import { h as le, i as L, U as Lt, u as zo, aA as oi, x as si, aB as ii, createBlankStudioProject as ai, ProjectDocumentSchema as nt, v as Ro, n as ni, o as ri, aC as ci, aD as li, aE as di, aF as ui, M as pi, MathExplainerSceneSchema as mi, e as hi, d as gi, aG as fi, a5 as oe, ah as vi, aH as bi, aI as yi, aJ as ki, aK as Ii, a as Pi, aL as Si, aM as Ci, aN as xi, aO as Ri, aa as To, ay as Ti, ae as _i, aP as Mi, au as $t, aQ as Bi, aR as Ei, a9 as Ai, aS as wi, aT as _o, aU as Ni, aV as Bt, aW as $i, aX as Di, aY as Oi, aZ as Li, a_ as Oe, ac as Ke, a$ as rt, b0 as Wo, routeRoomMessage as ji, b1 as Mo, af as Fi, b2 as Dt, b3 as Ui, ab as Bo, aj as Gi, ad as Hi, E as Eo, b4 as Zi, b5 as Vi, b6 as zi, b7 as Wi, b8 as Ki, b9 as Ao, at as qi, ba as ct, O as Qi } from "./core-schema.js";
import { bb as Tn, bc as _n, bd as Mn, be as Bn, bf as En, _ as An, bg as wn, bh as Nn, ap as $n, bi as Dn, bj as On, MATH_EXPLAINER_TEMPLATES as Ln, MATH_EXPLAINER_TEMPLATE_IDS as jn, D as Fn, bk as Un, bl as Gn, bm as Hn, bn as Zn, bo as Vn, bp as zn, az as Wn, bq as Kn, br as qn, c as Qn, bs as Xn, bt as Yn, bu as Jn, bv as er, bw as tr, bx as or, by as sr, bz as ir, ak as ar, bA as nr, bB as rr, createInitialProject as cr, bC as lr, I as dr, bD as ur, bE as pr, ao as mr, a1 as hr } from "./core-schema.js";
import { D as Xi, o as Yi, q as Ji, v as ea, s as ta, t as oa, u as sa, w as ia, x as aa, A as na, B as ra, y as ca, z as la, E as da, F as Ko, G as jt, T as Le, H as qo, I as ua, J as wo, K as No, L as pa, O as dt, Q as $o, R as Do, S as Oo, U as Lo, V as ma, X as ha, Y as ga, Z as fa, _ as va, $ as ba, a0 as ya, a1 as Et, a2 as jo, a3 as ka, a4 as Ia, a5 as Pa, a6 as Sa, a7 as Ca, a8 as xa, b as Ra, g as Ta, d as _a, m as Ma } from "./ovs-engines.js";
import { n as fr, a9 as vr, M as br, P as yr, l as kr, aa as Ir, ab as Pr, ac as Sr } from "./ovs-engines.js";
import { r as Ba, p as Ea, b as Ot, I as Aa, W as Qo, B as At, D as lt, s as Fo, f as qe, c as wa, a as Na, e as $a, u as Da, d as Oa, i as La, A as ja, P as Fa, O as Ua, G as Ga, S as Ha, g as Za, h as wt, j as Va, k as za, F as Wa, l as Ka, M as qa, E as Qa, m as Xa, n as Ya, T as Ja, o as ut } from "./workbench-components.js";
import { q as xr, t as Rr } from "./workbench-components.js";
const Uo = "ovs.webgpu-compositor", Go = "ovs.export-interop", Ho = Xi.id, Ft = {
  serializeProjectToOtio: sa,
  validateOtioDocument: oa,
  exportProjectToFcpxml: ta,
  validateFcpxmlDocument: ea,
  createDefaultLocalRenderSpec: Ji,
  planFfmpegRender: Yi
}, en = [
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
function Zo(S) {
  const e = S.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = en.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", l = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : da;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: l,
    notice: c,
    coveredCapabilities: a
  };
}
function tn() {
  return {
    manifest: {
      id: Uo,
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
      const S = Date.now(), e = await Ea(), o = Math.max(0, Date.now() - S);
      return {
        connectorId: Uo,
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
    async invoke(S) {
      return Ba(S);
    }
  };
}
function on(S = Ft) {
  return {
    manifest: {
      id: Go,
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
        connectorId: Go,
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
      return Ot(e.project, e.format, {
        ...e.options,
        provider: S
      });
    }
  };
}
function sn(S = {}, e = {}) {
  const o = e.exportProvider ?? Ft, t = new ia(S);
  return t.register(tn()), t.register(on(o)), aa(t, e.aiProviders), t.register(new na(e.aeBridge)), t.register(new ra()), t.register(new ca()), t.register(la()), t;
}
function an(S, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Ko(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return S.register(e);
}
function nn(S, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Ko(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return S.register(e);
}
function Ut(S, e, o, t) {
  const a = S.tracks.find((n) => n.id === o && n.kind === e) ?? S.tracks.find((n) => n.kind === e);
  if (a) return { project: S, track: a };
  const i = oi.parse({ id: S.tracks.some((n) => n.id === o) ? `${o}_${S.revision}` : o, name: t, kind: e });
  return { project: { ...S, tracks: [...S.tracks, i] }, track: i };
}
function Gt(S, e) {
  return S.clips.reduce((o, t) => {
    const a = si(le(t.timelineStart, t.sourceRange.duration));
    return zo(a, o) > 0 ? a : o;
  }, L(0, e));
}
function Xo(S, e) {
  return L(Math.max(1, Math.floor(S * e + 1e-6)), e);
}
function rn(S, e) {
  let o = S;
  const t = S.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const l = n.kind === "audio", c = Ut(o, l ? "audio" : "video", l ? "trk_a1" : "trk_v1", l ? "A1 音频" : "V1 主轨"), d = `clip_import_${S.revision}_${i}`, h = Xo(n.durationSeconds, t), u = le(L(0, t), h);
    o = jt(c.project, c.track.id, Lt.parse({
      id: d,
      name: n.name,
      timelineStart: Gt(c.track, t),
      sourceRange: u,
      nodeGraphId: l ? void 0 : S.nodeGraphs[0]?.id,
      mediaRef: {
        uri: n.filePath,
        kind: n.kind,
        mimeType: n.mimeType,
        availableRange: u,
        metadata: { hasAudio: n.hasAudio, width: n.width, height: n.height, fps: n.fps }
      }
    })), a ??= d;
  }
  return a ? { ...o, selectedClipId: a } : o;
}
function Yo(S, e, o) {
  const t = S.mediaRef.metadata?.duration;
  return Xo(S.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function cn(S, e, o) {
  const t = S.settings.fps, a = Ut(S, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return S;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((c) => c.id === n)) return S;
  const l = S.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === i.clipId);
  return jt(a.project, a.track.id, Lt.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: l?.timelineStart ?? Gt(a.track, t),
    sourceRange: le(L(0, t), Yo(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: n })),
    metadata: { generationTargetClipId: l?.id }
  }));
}
function ln(S, e) {
  const o = S.tracks.find((x) => x.kind === "take-candidates"), t = o?.clips.find((x) => x.takes.some((_) => _.id === e)), a = t?.takes.find((x) => x.id === e);
  if (!t || !a || !o) return S;
  const { track: i, project: n } = Ut(S, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new Le("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const l = S.settings.fps, c = i.clips.find((x) => x.id === t.metadata?.generationTargetClipId), d = Yo(a, t.sourceRange.duration.value / l, l), h = le(
    L(0, l),
    c && zo(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), u = {
    ...c ?? t,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? Gt(i, l),
    sourceRange: h,
    nodeGraphId: c?.nodeGraphId ?? S.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, m = t.takes.filter((x) => x.id !== e), T = {
    ...n,
    selectedClipId: u.id,
    tracks: n.tracks.map((x) => x.id === i.id ? { ...x, clips: c ? x.clips.map((_) => _.id === u.id ? u : _) : [...x.clips, u] } : x.id !== o.id ? x : { ...x, clips: x.clips.flatMap((_) => _.id !== t.id ? [_] : m.length ? [{ ..._, takes: m, mediaRef: m[0].mediaRef }] : []) })
  };
  return qo(T, u.id, e);
}
const dn = "ovs.ae.v1";
function un(S) {
  return {
    status: S.status,
    platform: S.platform,
    aerenderPath: S.aerenderPath,
    version: S.version,
    installedPlugins: [...S.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function pn(S, e) {
  const o = Qo.find(
    (t) => t.id === S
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
function mn(S, e) {
  const o = {};
  for (const t of S.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function hn(S) {
  const e = S.audioMixSpec ?? dt(-14), o = S.voiceProfiles?.[0] ?? null;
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
function gn(S) {
  const e = S.settings.fps, o = S.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = S.avSyncAnchors ?? [], i = a.filter((c) => c.kind === "beat_cut"), n = S.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), l = a.reduce((c, d) => {
    const h = d.provenance?.measuredDriftMs ?? 0;
    return h > c ? h : c;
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
function fn(S) {
  const e = [];
  for (const o of S.tracks)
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
class vn {
  history;
  /**
   * Monotonic published revision counter. Increments strictly (+1) on every
   * mutation, undo(), and redo() so optimistic concurrency tokens
   * (`expectedRevision` / `expectedProjectRevision`) can never collide after undo.
   */
  publishedRevision;
  projectLoadEpoch = 0;
  activeStage;
  exportStatusMessage = null;
  lastExportPreview = null;
  lastTimelineError = null;
  aiVariantTelemetry = {};
  aeHostDiagnostics = Aa;
  aeSelectedTemplateId = Qo[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = ai(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new ii(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Ft, this.connectorRegistry = o.connectorRegistry ?? sn(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new ua({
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
    return Zo(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = nt.parse(e), t = o.revision > this.publishedRevision ? o.revision : this.allocateNextRevision(), a = {
      ...o,
      revision: t
    };
    this.history.execute({
      label: `Sync external project revision ${t}`,
      apply: () => a
    }), this.publishedRevision = t, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, this.projectLoadEpoch++, this.emit();
  }
  isCurrentProject(e, o) {
    return this.history.current.id === e && this.projectLoadEpoch === o;
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), o = this.history.getUndoLabels(), t = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: o[o.length - 1] ?? null,
      invariants: Ro(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Zo(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: mn(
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
      audioQc: hn(e),
      syncQc: gn(e),
      botProposals: fn(e),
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
    const t = ni.parse(e), a = ri.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], l = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== a.id),
      a
    ], c = wo(n, l, {
      clipId: i.selectedClipId ?? void 0
    }), d = c.valid ? No(c, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (u) => ({
        ...u,
        revision: h,
        assetReferences: n,
        consistencyLocks: l
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = pa(e), a = [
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
    const t = dt(e, o), a = this.allocateNextRevision();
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
    const t = ci.parse(e), a = li.parse(o), i = this.getAuthoritativeProject(), n = t.fps, l = Math.max(1, Math.round(n)), c = i.nodeGraphs[0]?.id ?? null, d = At.find(
      (C) => C.id === t.recommendedLutId
    ), h = d && !i.luts.some((C) => C.id === d.id) ? [...i.luts, d] : [...i.luts], u = h.some(
      (C) => C.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, m = i.nodeGraphs.map((C) => ({
      ...C,
      nodes: C.nodes.map(
        (G) => G.kind === "lut_3d" ? { ...G, params: { ...G.params, lutId: u } } : G
      )
    })), T = lt[0], x = /* @__PURE__ */ new Map();
    for (const C of [...T.assets, ...i.assetReferences ?? []])
      x.set(C.id, C);
    const _ = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && x.set(_, {
      id: _,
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
    for (const C of a.targetAssetIds)
      x.has(C) || x.set(C, {
        id: C,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${C})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${C}.png`],
        framingAnchor: "product_hero"
      });
    const B = [...x.values()], U = /* @__PURE__ */ new Map();
    for (const C of i.consistencyLocks ?? [])
      U.set(C.id, C);
    for (const C of a.targetAssetIds) {
      const G = `lock_brand_${C}`;
      U.set(G, {
        id: G,
        assetId: C,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && U.set(`lock_${_}`, {
      id: `lock_${_}`,
      assetId: _,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const W = [...U.values()], X = $o({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), N = [
      ...(i.voiceProfiles ?? []).filter((C) => C.id !== X.id),
      X
    ], Z = dt(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let p = 0;
    const w = t.shots.map((C) => {
      const G = Math.max(1, Math.round(C.durationSec * l)), je = {
        id: `clip_rep_${C.shotIndex + 1}`,
        name: `${String(C.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${C.framing} (${C.cameraMotion})`,
        sourceRange: le(
          L(0, n),
          L(G, n)
        ),
        timelineStart: L(p, n),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${C.shotIndex + 1}.mov`,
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
          framing: C.framing,
          cameraMotion: C.cameraMotion,
          visualSummary: C.visualSummary,
          cutOnBeat: C.cutOnBeat,
          breakdownId: t.id
        }
      };
      return p += G, je;
    }), A = Math.max(
      l,
      p > 0 ? p : Math.round(t.durationSec * l)
    ), j = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * l)
    ), E = [];
    let Q = 0;
    for (let C = 0; C < A; C += j)
      E.push({
        id: `beat_rep_${Q + 1}`,
        time: L(C, n),
        strength: Q % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(Q / 4),
        beatIndex: Q % 4,
        isDownbeat: Q % 4 === 0
      }), Q += 1;
    let se = 0;
    const me = t.shots.map((C) => {
      const G = Math.max(1, Math.round(C.durationSec * l)), Ie = {
        id: `cue_rep_${C.shotIndex + 1}`,
        range: le(
          L(se, n),
          L(G, n)
        ),
        text: C.onScreenText ?? C.voiceoverLine ?? C.visualSummary
      };
      return se += G, Ie;
    }), he = i.tracks.map((C) => {
      if (C.id === "trk_v1" && w.length > 0)
        return { ...C, clips: w };
      if (C.kind === "audio" && C.clips.length > 0) {
        const G = C.clips[0];
        return {
          ...C,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...G,
              timelineStart: L(0, n),
              sourceRange: le(
                L(0, n),
                L(A, n)
              ),
              beatMarkers: E
            }
          ]
        };
      }
      return C.kind === "subtitle" && me.length > 0 ? {
        ...C,
        clips: [
          Lt.parse({
            ...C.clips[0] ?? {
              id: `clip_captions_${C.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: L(0, n),
            sourceRange: le(
              L(0, n),
              L(A, n)
            ),
            subtitleCues: me
          })
        ]
      } : C;
    }), ge = wo(B, W, {
      clipId: w[0]?.id
    }), ke = ge.valid ? No(ge, { tier: "builtin_baseline" }) : null, Be = this.allocateNextRevision(), I = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Be,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: h,
      nodeGraphs: m,
      tracks: he,
      selectedClipId: w[0]?.id ?? i.selectedClipId,
      playhead: L(0, n),
      assetReferences: B,
      consistencyLocks: W,
      voiceProfiles: N,
      audioMixSpec: {
        ...Z,
        ducking: {
          ...Z.ducking,
          dialogueTrackIds: [...Z.ducking.dialogueTrackIds],
          bgmTrackIds: [...Z.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => I
    }), this.publishedRevision = Be, this.playhead = I.playhead, this.selectedClipId = I.selectedClipId ?? null, this.lastCompiledReferencePack = ke, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ke,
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
    const o = this.getAuthoritativeProject(), t = lt.find((I) => I.id === e.assetPackId) ?? lt[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const I of [...t.assets, ...o.assetReferences ?? []])
      l.set(I.id, I);
    const c = /* @__PURE__ */ new Map();
    for (const I of [...t.locks, ...o.consistencyLocks ?? []])
      c.set(I.id, I);
    const d = [...l.values()], h = [...c.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: h,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), m = $o({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), T = [
      ...(o.voiceProfiles ?? []).filter((I) => I.id !== m.id),
      m
    ], x = dt(a, {
      sampleRateHz: 48e3
    }), _ = e.lutId ?? o.luts[0]?.id ?? null, B = _ !== null ? At.find((I) => I.id === _) : void 0, U = B && !o.luts.some((I) => I.id === B.id) ? [...o.luts, B] : [...o.luts], W = _ !== null && U.some((I) => I.id === _) ? o.nodeGraphs.map((I) => ({
      ...I,
      nodes: I.nodes.map(
        (C) => C.kind === "lut_3d" ? { ...C, params: { ...C.params, lutId: _ } } : C
      )
    })) : o.nodeGraphs, X = o.settings.fps, N = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), Z = Fo(N, n, 48e3), p = Do({
      samples: Z,
      sampleRateHz: 48e3,
      fps: X
    }), w = o.tracks.map((I) => {
      if (I.kind !== "audio" || I.locked || I.clips.length === 0)
        return I;
      const C = I.clips[0];
      return {
        ...I,
        clips: [
          {
            ...C,
            beatMarkers: [...p.markers]
          },
          ...I.clips.slice(1)
        ]
      };
    }), A = e.creativeBrief.trim() || o.name;
    let j = {
      ...o,
      luts: U,
      nodeGraphs: W,
      tracks: w,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: T,
      audioMixSpec: {
        ...x,
        ducking: {
          ...x.ducking,
          dialogueTrackIds: [...x.ducking.dialogueTrackIds],
          bgmTrackIds: [...x.ducking.bgmTrackIds]
        }
      }
    };
    const E = j.tracks.find((I) => I.kind === "video");
    let Q = 0;
    E && !E.locked && E.clips.length > 0 && (Q = Oo(j, {
      trackId: E.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(X))
    }).cuts.length, j = Lo(j, {
      trackId: E.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(X)),
      tier: u.tier
    }));
    const se = j.tracks.find((I) => I.kind === "subtitle"), me = j.tracks.find((I) => I.kind === "audio");
    if (se && !se.locked && se.clips[0] && me?.clips[0]) {
      const I = A.split(/[.!?。\n]+/).map((G) => G.trim()).filter((G) => G.length > 0), C = ma({
        scriptLines: I.length > 0 ? I : [A],
        audioDurationSec: N,
        fps: X,
        videoTrackId: E?.id ?? "trk_v1",
        videoClipId: E?.clips[0]?.id ?? "clip_hook",
        audioTrackId: me.id,
        audioClipId: me.clips[0].id
      });
      C.ok && (j = ha(j, {
        trackId: se.id,
        clipId: se.clips[0].id,
        alignment: C
      }));
    }
    const he = this.allocateNextRevision(), ge = {
      ...j,
      revision: he
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${a} LUFS)`,
      apply: () => ge
    }), this.publishedRevision = he, this.lastCompiledReferencePack = u.pack;
    const ke = {
      detectedBeats: p.markers.length,
      estimatedBpm: Math.round(p.estimatedBpm || n),
      snappedCuts: Q,
      elapsedMs: Number(p.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = ke, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Be = Ro(ge);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: ke,
      targetLufs: a,
      voiceProfileId: m.id,
      invariantsValid: Be.valid,
      message: `Rough-cut ready via ${u.tier} (${p.markers.length} beats, ${Q} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((N) => N.kind === "video"), n = o.tracks.filter((N) => N.kind === "audio"), l = n[0], c = n.find((N) => N.locked), d = n.reduce(
      (N, Z) => N + Z.clips.reduce((p, w) => p + w.beatMarkers.length, 0),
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
    const h = !!l?.clips.some((N) => N.beatMarkers.length > 0);
    let u = o, m = d, T = a, x = 0;
    if (!h || e.redetect) {
      const N = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), Z = Fo(N, a, 48e3), p = Do({
        samples: Z,
        sampleRateHz: 48e3,
        fps: t
      });
      m = p.markers.length, T = Math.round(p.estimatedBpm || a), x = Number(p.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map((w) => {
          if (w.kind !== "audio" || w.locked || w.clips.length === 0)
            return w;
          const A = w.clips[0];
          return {
            ...w,
            clips: [
              { ...A, beatMarkers: [...p.markers] },
              ...w.clips.slice(1)
            ]
          };
        })
      };
    }
    const _ = u.tracks.find((N) => N.kind === "video");
    let B = 0;
    _ && !_.locked && _.clips.length > 0 && (B = Oo(u, {
      trackId: _.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = Lo(u, {
      trackId: _.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const U = this.allocateNextRevision(), W = {
      ...u,
      revision: U
    };
    this.history.execute({
      label: `Snap ${B} cuts to ${T} BPM beats`,
      apply: () => W
    }), this.publishedRevision = U;
    const X = {
      detectedBeats: m,
      estimatedBpm: T,
      snappedCuts: B,
      elapsedMs: x,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = X, this.lastTimelineError = null, this.emit(), X;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = qe(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = lt[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], l = await this.consistencyEngine.compile({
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
${l.pack.promptConstraintBlock}` : c, h = `take_locked_${t.id}_${this.publishedRevision + 1}`, u = {
      id: h,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${l.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${h}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: l.pack.seedAnchor ?? 4201,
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
        tracks: T.tracks.map((x) => ({
          ...x,
          clips: x.clips.map(
            (_) => _.id !== t.id ? _ : {
              ..._,
              takes: [..._.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = l.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: h,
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
    const o = an(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = nn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[Ho];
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((m) => m.clips.some((T) => T.id === i))?.id ?? a.tracks.find((m) => m.kind === "video")?.id, c = await new ga({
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
    }), d = [], h = {
      ...this.aiVariantTelemetry
    };
    for (const m of c.results) {
      const T = `take_${m.variant.id}`;
      if (h[m.variant.id] = {
        isMock: m.isMock,
        takeId: T,
        ...m.resolution ? {
          resolution: `${m.resolution.width}x${m.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: m.fallbackUsed
      }, m.variant.status === "succeeded" && i) {
        const x = fa(m, c.batch, {
          takeId: T
        });
        d.push(
          va({
            take: x,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${o.join(", ")})`,
      apply: (m) => ({
        ...m,
        revision: u,
        generationBatches: [c.batch, ...m.generationBatches],
        tracks: i && d.length > 0 ? m.tracks.map((T) => ({
          ...T,
          clips: T.clips.map(
            (x) => x.id !== i ? x : {
              ...x,
              takes: [...x.takes, ...d]
            }
          )
        })) : m.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), c;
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
    return ba({
      template: e,
      hostDiscovery: un(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? pn(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        Ho,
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
          onProgress: (h) => {
            this.aeRenderProgress = h.progress;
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
        const h = l.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || l.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? l.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: h,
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
    const o = this.getAuthoritativeProject(), t = ya({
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
                aeBridgeSchemaVersion: dn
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
      if (l instanceof Le)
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
    const o = L(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Et(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Et(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Et(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => qo(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => rn(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => cn(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => ln(t, e));
    if (o) {
      const t = qe(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => jo(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => jo(i, e, L(a, t))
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
        const h = [...d.tracks];
        return h.splice(l, 0, n), {
          ...d,
          revision: c,
          tracks: h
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
        const h = [...d.tracks];
        return h.splice(l, 0, n), {
          ...d,
          revision: c,
          tracks: h
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), n;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const a = t.settings.fps, i = t.tracks.find((x) => x.id === e);
        if (!i)
          throw new Le(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Le(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Le(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Le(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let l = Math.max(0, Math.round(o.atFrame)), c = t;
        if (o.mode === "append") {
          let x = 0;
          for (const _ of i.clips)
            x = Math.max(
              x,
              _.timelineStart.value + _.sourceRange.duration.value
            );
          l = x;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((_) => {
          const B = _.timelineStart.value, U = B + _.sourceRange.duration.value;
          return B < l + n && U > l;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (_) => _.id !== e ? _ : {
              ..._,
              clips: _.clips.map((B) => B.timelineStart.value + B.sourceRange.duration.value > l ? {
                ...B,
                timelineStart: L(
                  B.timelineStart.value + n,
                  a
                )
              } : B)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const x of c.tracks)
          for (const _ of x.clips) d.add(_.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = h, m = 2;
        for (; d.has(u); )
          u = `${h}_${m}`, m += 1;
        const T = {
          id: u,
          name: o.label,
          sourceRange: le(
            L(0, a),
            L(n, a)
          ),
          timelineStart: L(l, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: le(
              L(0, a),
              L(n, a)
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
        return jt(c, e, T);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => ka(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => Ia(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Pa(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Sa(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => Ca(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => xa(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = di.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), l = n?.nodes.find(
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
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (u) => u.id === o && u.kind === "color_grade" ? { ...u, params: a } : u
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
    const n = t ? ui.parse(t) : void 0, l = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => {
            if (h.id !== e) return h;
            const u = { ...h };
            return o === "in" ? n ? u.transitionIn = n : delete u.transitionIn : n ? u.transitionOut = n : delete u.transitionOut, u;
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
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const n = Ra.parse(o), l = Ta(n), c = _a.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((m) => m.id !== e ? m : {
            ...m,
            metadata: {
              ...m.metadata ?? {},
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
    const i = pi.parse(o), n = this.allocateNextRevision();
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
    const i = mi.parse(o), n = this.allocateNextRevision();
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
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const n = hi.parse(o), l = Ma(n), c = gi.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((m) => m.id !== e ? m : {
            ...m,
            metadata: {
              ...m.metadata ?? {},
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
    ), n = this.history.current, l = n.nodeGraphs.find((u) => u.id === e), c = l?.nodes.find((u) => u.id === o && u.kind === "lut_3d");
    if (!l || !c || c.kind !== "lut_3d")
      return !1;
    const d = t !== null && !n.luts.some((u) => u.id === t) ? At.find((u) => u.id === t) : void 0;
    if (t !== null && !n.luts.some((u) => u.id === t) && !d)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: h,
        luts: d && !u.luts.some((m) => m.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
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
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), !0;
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
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (u) => u.id === o ? { ...u, enabled: l } : u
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
    return Ot(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = wa(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), l = Ot(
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
    const o = this.getAuthoritativeProject(), t = fi(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), l = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", c = oe[l], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: l,
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      summaryZh: i.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: i.patchId
    }, h = {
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
    }, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (m) => {
        const T = (m.pendingBotPatches ?? []).filter(
          (B) => B.patchId !== i.patchId
        ), x = (m.botPresence ?? []).filter(
          (B) => B.botId !== h.botId
        ), _ = (m.botActions ?? []).slice(-49);
        return {
          ...m,
          revision: u,
          updatedAt: n,
          pendingBotPatches: [...T, i],
          botPresence: [...x, h],
          botActions: [..._, d],
          ...m.orcaConnection ? {
            orcaConnection: {
              ...m.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: n
            }
          } : {}
        };
      }
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), t;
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
      n = vi(o, i, {
        timestamp: a
      });
    } catch (T) {
      const x = T instanceof Error ? T.message : String(T);
      return this.lastTimelineError = x, this.emit(), { ok: !1, error: x };
    }
    const l = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = oe[l], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: l,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, h = this.allocateNextRevision(), u = n.pendingBotPatches ?? [], m = {
      ...n,
      revision: h,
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
          liveSyncPhase: u.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: a
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => m
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), { ok: !0 };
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
      (l) => bi.parse(l)
    ), a = o ? yi.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, a = ki.parse({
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
    const o = Ii.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), l = i.tracks.find((x) => x.kind === "video")?.clips ?? [], c = l[1]?.id ?? l[0]?.id ?? "clip_hero", d = l[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: oe["director-bot"].displayNameZh,
        colorHex: oe["director-bot"].colorHex,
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
        displayNameZh: oe["visual-grade-bot"].displayNameZh,
        colorHex: oe["visual-grade-bot"].colorHex,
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
        displayNameZh: oe["audio-beat-bot"].displayNameZh,
        colorHex: oe["audio-beat-bot"].colorHex,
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
        displayNameZh: oe["edit-export-bot"].displayNameZh,
        colorHex: oe["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: n,
        ttlMs: 8e3
      }
    ], u = [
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
      apply: (x) => ({
        ...x,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: m,
        updatedAt: n,
        botPresence: h,
        botActions: [...(x.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: T
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: T.map((x) => x.patchId),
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
      schemaVersion: Pi,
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
    const o = nt.parse(e);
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
    const l = new Map(
      (t.pendingTimelineProposals ?? []).map((m) => [m.proposalId, m])
    );
    for (const m of e.pendingTimelineProposals ?? [])
      l.set(m.proposalId, m);
    const c = new Map(
      (t.pendingNeedsMeCards ?? []).map((m) => [m.decisionId, m])
    );
    for (const m of e.pendingNeedsMeCards ?? [])
      c.set(m.decisionId, m);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((m) => {
      const T = t.tracks.find((B) => B.id === m.id);
      if (!T) return m;
      const x = new Set(m.clips.map((B) => B.id)), _ = T.clips.filter(
        (B) => !x.has(B.id)
      );
      return _.length === 0 ? m : {
        ...m,
        clips: [...m.clips, ..._]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, u = nt.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: h,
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
      label: `Live Sync 合并外部修订 #${h}`,
      apply: () => u
    }), this.publishedRevision = h, this.lastTimelineError = null, o.preserveLocalTracks || this.projectLoadEpoch++, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Si(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Ci(o, e);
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
    }, i = xi(t, {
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
    const o = Ri.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, To(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = Ti.parse({
      ...o.budgetGuard ?? _i,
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
    const o = this.getAuthoritativeProject(), t = Mi.parse({
      ...o.modelPoolConfig ?? $t,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? $t;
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
      (i) => Bi({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = Ei.parse({
      ...o.autoApprovePolicy ?? Ai,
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
    const o = this.getAuthoritativeProject(), t = wi(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), l = nt.parse({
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
    const o = this.getAuthoritativeProject(), t = _o(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: u,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (T) => T.planId !== e.plan.planId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = u;
      }
      return this.emit(), t;
    }
    if (t.cancelled) {
      this.activeExecutionPlan = null;
      const u = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (m) => ({
          ...m,
          revision: u,
          updatedAt: a,
          pendingNeedsMeCards: (m.pendingNeedsMeCards ?? []).filter(
            (T) => T.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = u, this.emit(), t;
    }
    const i = this.allocateNextRevision(), n = {
      ...o,
      revision: i,
      updatedAt: a,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (u) => u.planId !== e.plan.planId
      )
    }, l = {
      ...t.approvedPlan,
      baseRevision: i
    }, c = _o(n, {
      plan: l,
      action: "approve_plan",
      timestampIso: a
    }), d = c.ok && !c.cancelled ? c.approvedPlan : l, h = c.ok && !c.cancelled ? c.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = h, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => n
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: d,
      approvalToken: h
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
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await Ni(a, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return i;
    const n = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const u of a.stepFingerprintCache ?? [])
      c.set(u.fingerprintSha256, u);
    for (const u of i.newCacheEntries)
      c.set(u.fingerprintSha256, u);
    const d = (a.pendingNeedsMeCards ?? []).filter(
      (u) => u.planId !== t.planId
    ), h = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: n,
        updatedAt: l,
        permissionMode: i.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...i.newLedgerEntries.map((m) => o?.get(m.stepId) ?? m)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            To(u.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: h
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
        fingerprintSha256: Bt({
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
        fingerprintSha256: Bt({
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
        fingerprintSha256: Bt({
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
      (u) => u.status === "open" || u.status === "escalated_manual"
    ), i = a && e.length === 1 ? $i(t, a, e[0], o) : Di(t, e, o), n = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...i.session,
      baseRevision: n,
      sourcePatches: i.session.sourcePatches.map((u) => ({
        ...u,
        expectedRevision: n
      })),
      candidates: i.session.candidates.map((u) => ({
        ...u,
        patchPayload: {
          ...u.patchPayload,
          expectedRevision: n
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (u) => u.conflictId !== c.conflictId
      ),
      c
    ], h = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (u) => u.conflictId !== c.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (u) => ({
        ...u,
        revision: n,
        updatedAt: l,
        conflictSessions: d,
        pendingNeedsMeCards: h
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
    const o = this.getAuthoritativeProject(), t = Oi(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (h) => ({
            ...h,
            revision: c,
            updatedAt: d,
            conflictSessions: (h.conflictSessions ?? []).map(
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: c,
                sourcePatches: u.sourcePatches.map((m) => ({
                  ...m,
                  expectedRevision: c
                })),
                candidates: u.candidates.map((m) => ({
                  ...m,
                  patchPayload: {
                    ...m.patchPayload,
                    expectedRevision: c
                  }
                }))
              } : u
            ),
            pendingNeedsMeCards: [
              ...(h.pendingNeedsMeCards ?? []).filter(
                (u) => u.conflictId !== e.conflictId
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
    const o = this.getAuthoritativeProject(), t = Li(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Oe(
      e.length > 0 ? e : Ke(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? Oe(
      Ke(t.defaultResponderBotId),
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
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = Oe(
      o,
      a?.messages,
      a?.defaultResponderBotId ?? t.defaultResponderBotId
    ), { linkedBotIds: n, defaultResponderBotId: l } = i, c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (h) => ({
        ...h,
        revision: c,
        updatedAt: d,
        linkedBotIds: n,
        defaultResponderBotId: l,
        collaborationRoom: i
      })
    }), this.publishedRevision = c, this.emit(), i;
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const a = e.map((d) => rt.parse(d)), i = this.getCollaborationRoom(o), n = {
      ...i,
      messages: [...i.messages, ...a]
    }, l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    if (t)
      this.history.execute({
        label: "追加协作消息",
        apply: (d) => ({
          ...d,
          revision: l,
          updatedAt: c,
          collaborationRoom: n
        })
      });
    else {
      const d = this.getAuthoritativeProject().id;
      this.history.patchSnapshots((h) => {
        if (h.id !== d) return h;
        const u = h.collaborationRoom ?? Oe(o, [], h.defaultResponderBotId);
        return {
          ...h,
          updatedAt: c,
          revision: l,
          collaborationRoom: { ...u, messages: [...u.messages, ...a] }
        };
      });
    }
    return this.publishedRevision = l, this.emit(), n;
  }
  updateCollaborationMessageTurnState(e, o, t) {
    const a = this.getAuthoritativeProject(), i = a.collaborationRoom?.messages.find((u) => u.messageId === e);
    if (!i?.turnTrace) return;
    const n = {
      ...i,
      content: t?.content ?? i.content,
      turnTrace: {
        ...i.turnTrace,
        ...t?.trace,
        state: o,
        toolCalls: t?.toolCalls ?? i.turnTrace.toolCalls.map(
          (u) => o === "interrupted" && u.status === "running" ? { ...u, status: "interrupted" } : u
        )
      }
    };
    if (n.content === i.content && JSON.stringify(n.turnTrace) === JSON.stringify(i.turnTrace)) return;
    const l = rt.parse(n), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (u) => {
      const m = u.collaborationRoom;
      return u.id !== a.id || !m?.messages.some((T) => T.messageId === e) ? u : {
        ...u,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...m, messages: m.messages.map((T) => T.messageId === e ? l : T) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(h) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: h }), this.publishedRevision = c, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ke(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = Wo(e.content), i = Dt(a), n = i ? Oe() : this.getCollaborationRoom(t), l = !i && n.roomMode === "local_builtin_studio", c = ji(n, t, {
      content: e.content,
      explicitMentions: l ? [""] : e.explicitMentions,
      attachments: e.attachments
    });
    if (!c.ok)
      return {
        ok: !1,
        statusCode: c.statusCode,
        code: c.code,
        messageZh: c.messageZh
      };
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${Mo(`${n.messages.length}:${e.content}:${d}`).slice(0, 10)}`, m = rt.parse({
      messageId: u,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: l ? [] : [...c.routedToBotIds],
      sourceCarrier: h,
      createdAtIso: d
    });
    if (!i) {
      const j = l ? Fi : "消息未发送，请通过 Orca 对话连接发送。", E = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: j,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: h,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([m, E], t), {
        ok: !0,
        statusCode: 200,
        userMessage: m,
        replyMessage: E,
        routedToBotIds: m.routedToBotIds,
        summaryZh: j
      };
    }
    const T = c.routedToBotIds[0], _ = t.find((j) => j.botId === T)?.displayName ?? "分镜导演", B = Date.now();
    let U, W = "", X = "ovs.timeline.inspect", N = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const j = this.runDemoCostApprovalScenario();
      X = "ovs_plan_execution", N = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${j.proposal.totalEstimatedCostUsd.toFixed(2)}`, W = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${j.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const j = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), E = c.slashCommand === "/grade" ? j || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? j || "副歌重拍再卡紧一点" : j || "优化当前片段节奏与画面表现", Q = this.dispatchNaturalLanguageInstruction(E);
      U = Q.patch?.patchId, X = Q.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", N = Q.summaryZh, W = Q.summaryZh;
    }
    const Z = Math.max(4, Date.now() - B), p = `msg_b_${Mo(`${u}:${T}:${d}`).slice(0, 10)}`, w = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, A = rt.parse({
      messageId: p,
      senderType: "bot",
      senderId: T,
      senderName: _,
      content: c.isOfflineBuiltin ? `本地预览：${W}` : W,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: h,
      ...U ? { linkedProposalId: U } : {},
      turnTrace: {
        turnId: `turn_${p}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${_}」（默认负责人保持不变）${w > 0 ? `，读取 ${w} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${_}」生成本地预览供你确认${w > 0 ? `，已关联 ${w} 个本地文件` : ""}。` : `已路由至默认负责人「${_}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${p}`,
            toolName: X,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: w,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: Z,
            status: "succeeded",
            outputSummary: N
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([m, A], t), {
      ok: !0,
      statusCode: 200,
      userMessage: m,
      replyMessage: A,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: W,
      ...U ? { linkedPatchId: U } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Na(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return $a(e, this.getAuthoritativeProject());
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
async function bn(S) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = S;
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
      const h = [];
      return d.repoUrl && h.push(d.repoUrl), d.commitSha && h.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && h.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? h.length > 0 && !h.every((m) => d.message.includes(m)) ? `${d.message}（${h.join(" · ")}）` : d.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ut(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ut(c)
    };
  }
}
const Nt = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Gi,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Vo({
  store: S,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: l = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: m = "import-group",
  initialProvisioningMode: T = "safe_bridge_guided",
  initialExistingGroups: x,
  initialPluginProposalsPopoverOpen: _ = !1,
  initialOrcaHostProbe: B = null,
  initialDiscoveredBots: U = null,
  initialRoomMessages: W,
  initialTheme: X = "dark",
  botClockNowMs: N
} = {}) {
  const Z = P.useMemo(
    () => Ui(o),
    [o]
  ), p = P.useMemo(
    () => S ?? new vn(),
    [S]
  ), w = P.useRef(null), [A, j] = P.useState(
    () => p.getSnapshot()
  ), [E, Q] = P.useState(t), [se, me] = P.useState(X), [he, ge] = P.useState(
    n
  ), [ke, Be] = P.useState(0), I = Da(w, {
    leftHubActive: Z.embedBotChat,
    rightDrawerOpen: he
  }), [C, G] = P.useState(
    l
  ), [Ie, je] = P.useState(
    c
  ), [Qe, Fe] = P.useState(!1), [Xe, Ue] = P.useState(
    _
  ), [pt, Ht] = P.useState(
    h
  ), [Jo, ie] = P.useState(null), [es, de] = P.useState("info"), [ts, Pe] = P.useState(null), [mt, Zt] = P.useState(
    u
  ), [os, ss] = P.useState(m), [fe, ht] = P.useState(T), [Vt, zt] = P.useState(() => x ?? []), [is, Wt] = P.useState(!1), [as, Ee] = P.useState(!1), [ns, Ye] = P.useState(null), [rs, ae] = P.useState(null), [cs, ue] = P.useState("info"), [ls, gt] = P.useState(!1), [ds, ft] = P.useState(!1), [us, ne] = P.useState(null), [Kt, vt] = P.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [ps, ms] = P.useState(
    null
  );
  P.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && ms(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [hs, gs] = P.useState(null), [qt, Qt] = P.useState({}), ve = P.useRef(/* @__PURE__ */ new Map()), Je = P.useRef(() => {
  });
  P.useEffect(() => {
    const s = ve.current;
    return () => {
      s.clear(), ve.current = /* @__PURE__ */ new Map();
    };
  }, [A.project.id, A.projectLoadEpoch, p]);
  const [fs, vs] = P.useState([]), [K, et] = P.useState(
    () => U && U.length > 0 ? U : Ke(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [bs, Xt] = P.useState(
    void 0
  ), [bt, Yt] = P.useState(
    a
  ), [Ge, tt] = P.useState(
    i
  ), [ys, ks] = P.useState(null), [Is, Ps] = P.useState("otio"), [Jt, Ss] = P.useState(!1), [re, te] = P.useState(
    d
  ), [Cs, xs] = P.useState(50), [Se, pe] = P.useState(null), [He, Ce] = P.useState(null), [yt, ot] = P.useState(!1), [kt, eo] = P.useState(!1), [to, oo] = P.useState(!1), [Rs, It] = P.useState({}), [so, io] = P.useState(), Ae = P.useRef(!1);
  P.useEffect(() => {
    if (Ge) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && eo(r);
    }).catch(() => {
      s && eo(!1);
    }), () => {
      s = !1;
    };
  }, [e, Ge]);
  const [Ts, ao] = P.useState(!1), [_s, $] = P.useState(null), [Ms, z] = P.useState(null), [Ze, xe] = P.useState(
    B
  ), [no, be] = P.useState(!1), [q, Re] = P.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Bs, Es] = P.useState(null), [As, we] = P.useState(null), [ws, st] = P.useState(!1), [Ns, Te] = P.useState(
    null
  );
  P.useEffect(() => (j(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    j(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && Re((g) => g === r ? g : r);
  })), [p]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((f) => {
      p.mergeExternalProjectDocument(f);
    }), g = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && Re(f.filePath), f.project ? (p.mergeExternalProjectDocument(f.project), we(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`)) : f.error && p.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      });
    }), v = e.onThemeChange((f) => {
      me(f);
    });
    return e.discoverStudioBots && !U ? (be(!0), e.discoverStudioBots({ activeProjectPath: q }).then((f) => {
      if (!s) return;
      const b = Array.isArray(f?.discoveredBots) ? f.discoveredBots : [];
      xe(f), et(b), Xt(f?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!f?.runtimeReachable,
        connectedBotNames: b.filter(Bo).map((y) => y.botId)
      }), p.syncDiscoveredStudioBots(b);
    }).catch(() => {
      s && xe(Nt);
    }).finally(() => {
      s && be(!1);
    })) : e.probeOrcaHost && !B && (be(!0), e.probeOrcaHost().then((f) => {
      s && (xe(f), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }));
    }).catch(() => {
      s && xe(Nt);
    }).finally(() => {
      s && be(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      s && (Es(f), f.boundProjectPath && Re(f.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), g?.(), v();
    };
  }, [e, p, B]), P.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const g = r.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? p.redo() : p.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), P.useEffect(() => {
    if (typeof window > "u" || I.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', g = (y) => {
      if (!y || typeof HTMLElement > "u" || !(y instanceof HTMLElement)) return !1;
      const M = y.tagName;
      return M === "INPUT" || M === "TEXTAREA" || M === "SELECT" || y.isContentEditable ? !0 : !!y.closest?.('[contenteditable="true"]');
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
      for (const M of y) {
        if (M.querySelector(r))
          return !0;
        try {
          if (M.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, b = (y) => {
      y.key === "Escape" && (y.defaultPrevented || bt || Ge || pt || mt || C || Ie || Qe || Xe || g(y.target) || v(y.target) || typeof document < "u" && (g(document.activeElement) || v(document.activeElement)) || f() || (y.preventDefault(), I.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", b, !1), () => window.removeEventListener("keydown", b, !1);
  }, [
    I.expandedZone,
    I.restoreExpandedZone,
    bt,
    Ge,
    pt,
    mt,
    C,
    Ie,
    Qe,
    Xe
  ]), P.useEffect(() => {
    if (!yt) return;
    const s = A.project.settings.fps, r = Oa(A.project, 15), g = setInterval(() => {
      const v = p.getSnapshot().project.playhead.value, f = v + 2 >= r ? 0 : v + 2;
      p.scrubPlayhead(L(f, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(g);
  }, [yt, A.project.settings.fps, p]);
  const { project: R } = A, ye = qe(R), Pt = ye?.id === so?.clipId ? ye?.takes.find((s) => s.id === so?.takeId) : void 0, $s = ye && Pt ? { ...ye, mediaRef: Pt.mediaRef } : ye, ro = R.nodeGraphs.find((s) => s.id === ye?.nodeGraphId) ?? R.nodeGraphs[0] ?? null, Ve = R.pendingBotPatches ?? [], co = async (s) => {
    if (!(to || !e?.importMediaFiles)) {
      oo(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || p.getSnapshot().project.id !== R.id) return;
        if (p.importMediaFiles(r)) {
          It((v) => ({ ...v, ...Object.fromEntries(r.map((f) => [f.filePath, f.playbackUrl])) }));
          const g = qe(p.getSnapshot().project);
          g && p.scrubPlayhead(g.timelineStart), $(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        z(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        oo(!1);
      }
    }
  }, lo = (s, r) => {
    const g = s.takeCandidates ?? [];
    p.addFalTakeCandidates(g, r), It((v) => ({
      ...v,
      ...Object.fromEntries(g.flatMap((f) => {
        const b = s.playbackUrls?.[f.id];
        return b ? [[f.mediaRef.uri, b]] : [];
      }))
    }));
  }, Ds = async (s) => {
    if (!kt || !e?.falRunQueue || Ae.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Ae.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && p.getSnapshot().project.id === s.projectId && (r.ledgerEntry && p.recordExternalGenerationCost(r.ledgerEntry), lo(r, s.durationSec ?? 5)), r;
    } finally {
      Ae.current = !1;
    }
  }, Os = async () => {
    if (Ae.current) return;
    const r = p.getSnapshot().activeExecutionPlan?.steps.some((y) => y.enabledByUser && !y.cacheHit && y.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !kt || !r) {
      const y = await p.executeActivePlanDemo();
      y && $(`离线演示 · ${y.messageZh}`);
      return;
    }
    const g = R.modelPoolConfig ?? $t, v = qi(g.customFalEndpoints).filter((y) => y.modality === "video" && g.enabledModelIds.includes(y.modelId));
    Ae.current = !0;
    const f = [];
    let b = "";
    try {
      $("正在生成真实候选镜头…");
      const y = await p.executeActivePlanWithFal(async (M, k) => {
        const D = v.find((ce) => ce.modelId === M.providerId) ?? v.find((ce) => ce.category === "text-to-video");
        if (!D)
          return b = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: b } };
        const Y = Math.min(45, Math.max(2, k?.clipDurationSec ?? 5)), O = k?.params, F = await e.falRunQueue({
          projectId: R.id,
          clipId: M.targetClipIds[0] ?? "new-shot",
          prompt: k?.prompt || M.labelZh,
          endpointIds: [D.modelId],
          durationSec: Y,
          resolution: "480p",
          confirmedMaxCostUsd: M.estimatedCostUsd,
          startImageUrl: typeof O?.startImageUrl == "string" ? O.startImageUrl : void 0,
          videoUrl: typeof O?.videoUrl == "string" ? O.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return F.ok ? f.push({ result: F, durationSec: Y }) : b = F.messageZh, {
          ledger: F.ledgerEntry,
          result: {
            ok: F.ok,
            actualCostUsd: F.settledCostUsd,
            outputUri: F.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: F.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== R.id) return;
      for (const M of f) lo(M.result, M.durationSec);
      $(b || y?.messageZh || "生成任务未完成。");
    } catch (y) {
      z(y instanceof Error ? y.message : "无法执行生成计划。");
    } finally {
      Ae.current = !1;
    }
  }, _e = R.pendingNeedsMeCards ?? [], uo = R.conflictSessions ?? [], po = R.conflictAuditLog ?? [], ze = R.botPresence ?? [], Ls = R.botActions ?? [], [js, mo] = P.useState(
    () => N ?? Date.now()
  ), St = N ?? js;
  P.useEffect(() => {
    if (N !== void 0 || ze.length === 0) return;
    mo(Date.now());
    const s = setInterval(() => {
      mo(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [N, ze]);
  const Fs = ze.filter(
    (s) => La(s, St)
  ).length, Ct = He?.patch ?? (Se ? Ve.find((s) => s.patchId === Se) : Ve.find((s) => !!s.gradeParams)) ?? null;
  P.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of _e)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, _e]);
  const ho = P.useMemo(() => {
    const s = R.collaborationRoom ?? Oe(
      K,
      W ?? [],
      R.defaultResponderBotId
    );
    return s.messages.length === 0 && W && W.length > 0 ? { ...s, messages: [...W] } : s;
  }, [
    R.collaborationRoom,
    R.defaultResponderBotId,
    K,
    W
  ]), Me = ho.defaultResponderBotId ?? R.defaultResponderBotId ?? K.find((s) => s.isDefaultLead)?.botId ?? K[0]?.botId ?? null, Us = K.find((s) => s.botId === Me) ?? null, J = P.useMemo(
    () => K.filter(Bo),
    [K]
  );
  P.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = ve.current;
    let g = !1, v = !1, f, b = 1 / 0;
    const y = () => !g && p.isCurrentProject(R.id, A.projectLoadEpoch), M = (Y, O) => {
      if (!y()) return;
      const { turnTag: F, botName: ce } = Y.target, ee = O.status === "working";
      O.status === "done" ? r.delete(`msg_orca_${F}`) : ee || (Y.blocked = !0);
      const H = O.activitySteps, De = H?.map((at) => at.kind === "tool" && at.state === "running").lastIndexOf(!0) ?? -1, it = O.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : De >= 0 ? `正在运行：${H?.[De]?.label}（第 ${De + 1} 步）` : `正在思考下一步…${H?.length ? `（已记录 ${H.length} 步）` : ""}`;
      p.updateCollaborationMessageTurnState(`msg_orca_${F}`, ee ? "working" : O.status === "done" ? "done" : "blocked", {
        recordHistory: !1,
        content: ee ? O.interimText : O.status === "done" ? O.replyText || `「${ce}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : `无法获取「${ce}」的回复：${O.error ?? "Orca 对话未完成。"}`,
        trace: {
          ...H ? { activitySteps: H } : {},
          thinkingSummary: ee ? it : void 0,
          agentStatusDetail: O.agentStatusDetail ?? (ee ? "thinking" : O.status),
          completedAtMs: ee ? void 0 : Date.now()
        },
        toolCalls: ee && !H && !O.toolCalls.length ? void 0 : O.toolCalls.map(({ name: at, state: Mt }, ei) => ({
          callId: `${F}_${ei}`,
          toolName: at,
          argsPreview: "",
          outputSummary: Mt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Mt) ? "failed" : /done|success|complete|finish/i.test(Mt) ? "succeeded" : ee ? "running" : "interrupted"
        }))
      });
    }, k = (Y) => {
      if (!y() || v || ![...r.values()].some((F) => !F.blocked)) return;
      const O = Date.now() + Y;
      O >= b || (clearTimeout(f), b = O, f = setTimeout(() => {
        b = 1 / 0, D();
      }, Y));
    }, D = async () => {
      if (!(v || !y())) {
        v = !0;
        try {
          const Y = [...r.values()].filter((F) => F.blocked ? !1 : Date.now() < F.expiresAt ? !0 : (M(F, { ...F.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }), !1)), O = (F) => r.has(`msg_orca_${F.turnTag}`);
          for (let F = 0; F < Y.length && y(); F += 5) {
            const ce = Y.slice(F, F + 5).filter(({ target: H }) => O(H));
            if (!ce.length) continue;
            const ee = await s.call(e, { targets: ce.map(({ target: H }) => H) }).catch((H) => ({
              ok: !1,
              error: H instanceof Error ? H.message : String(H)
            }));
            if (!y()) return;
            for (const H of ce) {
              if (!O(H.target)) continue;
              const De = ee.ok ? ee.replies.find((it) => it.requestId === H.target.requestId && it.botId === H.target.botId) : void 0;
              De ? (H.failures = 0, M(H, De)) : ++H.failures >= 3 && M(H, {
                ...H.target,
                status: "failed",
                toolCalls: [],
                error: ee.ok ? "Orca 未返回对应回执。" : ee.error
              });
            }
          }
        } finally {
          v = !1, k(1e3);
        }
      }
    };
    return Je.current = k, k(500), () => {
      g = !0, clearTimeout(f), Je.current = () => {
      };
    };
  }, [e, R.id, A.projectLoadEpoch, p]);
  const Gs = P.useMemo(
    () => Hi({
      roomMode: J.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ze?.runtimeReachable,
      linkedBotCount: J.length
    }),
    [J.length, Ze?.runtimeReachable]
  );
  P.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: q,
      activeProjectRevision: R.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Me,
      linkedStudioBots: J.map((s) => s.botId),
      permissionMode: R.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: _e.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    q,
    R.revision,
    o,
    Me,
    J,
    R.permissionMode,
    _e
  ]);
  const Ne = () => {
    if (e?.discoverStudioBots) {
      be(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: q
      }).then((s) => {
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        xe(s), et(r), Xt(s?.probeDurationMs), p.syncDiscoveredStudioBots(r), ie(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        be(!1);
      });
      return;
    }
    Tt();
  }, Hs = (s, r, g) => {
    const f = K.find((b) => b.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: f,
        projectPath: q,
        action: r,
        attachVideoStudioMcp: g
      }).then((b) => {
        Pe(null), de(b.ok ? "success" : "error"), ie(b.messageZh), b.ok && Ne();
      });
      return;
    }
    et(
      (b) => b.map((y) => {
        if (y.botId !== s) return y;
        const M = r === "bind", k = M && (y.signals.hasVideoStudioMcp || !!g);
        return {
          ...y,
          linkState: M ? k ? "linked_ready" : "needs_mcp_setup" : y.signals.hasVideoStudioMcp || y.signals.installedOvsSkills.length > 0 || y.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...y.signals,
            hasVideoStudioMcp: k,
            explicitProjectBinding: M
          }
        };
      })
    ), Pe(null), de("success"), ie(
      r === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, go = () => {
    const s = K.filter(
      (b) => b.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((b) => b.linkState !== "unrelated_hidden"), g = s.filter((b) => b.linkState === "unrelated_hidden"), v = (b) => ({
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
      sourceMode: fe,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(v)
    }), g.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: fe,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(v)
    }), f;
  }, fo = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Wt(!0), ne(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(fe),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        ht(s), zt(
          r.length > 0 ? r : go()
        );
      }).catch((s) => {
        ne(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Wt(!1);
      });
      return;
    }
    x || zt(go());
  }, xt = (s) => {
    ss(s), ne(null), ae(null), Zt(!0), fo();
  }, Zs = (s) => {
    if (ne(null), e?.importOrcaGroupToProject) {
      Ee(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: q
      }).then((k) => {
        Ye(k), vt(k.groupName), ue("success"), ae(
          k.messageZh ?? `已成功接入并绑定团队「${k.groupName}」。`
        ), k.defaultResponderBotId && p.setDefaultResponderBotId(k.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: k.linkedBotIds
        }), Ne();
      }).catch((k) => {
        ne(
          k instanceof Error ? k.message : "接入团队失败"
        );
      }).finally(() => {
        Ee(!1);
      });
      return;
    }
    const r = Vt.find((k) => k.groupId === s.groupId), g = [
      ...r?.members ?? [],
      ...K.filter((k) => k.origin === "orca_real_bot").map((k) => ({
        botId: k.botId,
        displayName: k.displayName,
        agent: k.agent,
        specialtySummary: k.specialtySummary,
        hasVideoStudioMcp: k.signals.hasVideoStudioMcp,
        installedOvsSkills: [...k.signals.installedOvsSkills],
        soulCapabilityTag: k.signals.soulCapabilityTag,
        paused: k.paused,
        linkState: k.linkState,
        ...k.hostLabel !== void 0 ? { hostLabel: k.hostLabel } : {},
        ...k.isRemoteHost !== void 0 ? { isRemoteHost: k.isRemoteHost } : {},
        ...k.server !== void 0 ? { server: k.server } : {}
      }))
    ], v = new Map(g.map((k) => [k.botId, k])), f = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((k) => v.get(k)).filter((k) => !!k) : r?.members ?? [];
    if (f.length === 0) {
      ne("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const b = f.find((k) => k.botId === s.defaultResponderBotId) ?? f[0], y = s.groupName ?? r?.name ?? "Orca 协作群", M = f.map((k) => k.displayName);
    vt(y), b && p.setDefaultResponderBotId(b.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((k) => k.botId)
    }), Ye({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: fe,
      groupName: y,
      linkedBotIds: f.map((k) => k.botId),
      defaultResponderBotId: b?.botId ?? null,
      memberStatuses: f.map((k, D) => ({
        roleKey: `group-member-${D + 1}`,
        requestedName: k.displayName,
        displayName: k.displayName,
        botId: k.botId,
        state: k.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: k.botId === b?.botId,
        hasVideoStudioMcp: k.hasVideoStudioMcp
      })),
      ...fe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ao(
          y,
          M,
          q
        )
      } : {},
      messageZh: `已接入团队「${y}」（共 ${f.length} 位成员：${M.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    }), ue("success"), ae(
      `已接入团队「${y}」（共 ${f.length} 位成员：${M.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    );
  }, vo = async (s) => {
    Ye(s), ht(s.modeUsed), vt(s.groupName);
    const r = s.linkedBotIds.length, g = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || g) {
      gt(!1), ue("success"), ae(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Ne();
      return;
    }
    const v = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (v ? await $e(v) : !1) ? (gt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ue("info"), ae(
      s.targetHintZh ?? s.messageZh ?? ct
    )) : (ue("warning"), ae(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ue("info"), ae(
      s.targetHintZh ?? s.messageZh ?? ct
    ))) : (gt(!0), ue("warning"), ae(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Ne();
  }, Vs = (s) => {
    if (ne(null), e?.provisionTeamFromTemplate) {
      Ee(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: q
      }).then((D) => vo(D)).catch((D) => {
        ne(
          D instanceof Error ? D.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ee(!1);
      });
      return;
    }
    const r = zi(s.templateId);
    if (!r) return;
    const g = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((D) => s.selectedRoleKeys.includes(D.roleKey)) : r.members, v = s.groupName?.trim() || r.defaultGroupName, f = g.map((D, Y) => {
      const O = s.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName;
      return {
        roleKey: D.roleKey,
        requestedName: O,
        displayName: O,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? D.roleKey === s.defaultLeadRoleKey : Y === 0,
        hasVideoStudioMcp: !1
      };
    }), b = g.map((D, Y) => ({
      name: s.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName,
      purpose: D.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? D.roleKey === s.defaultLeadRoleKey : Y === 0
    })), y = Wi({
      groupName: v,
      members: b,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), M = b.map(
      (D) => Ki({
        name: D.name,
        purpose: D.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), k = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: y,
      targetHintZh: ct,
      offerCommands: M,
      modeUsed: fe,
      groupName: v,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...fe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ao(
          v,
          f.map((D) => D.displayName),
          q
        )
      } : {},
      messageZh: ct
    };
    vo(k);
  }, zs = (s) => {
    if (ne(null), e?.refreshTemplateProvisioningStatus) {
      Ee(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: q
      }).then((r) => {
        Ye(r), ht(r.modeUsed);
        const g = r.memberStatuses.filter(
          (v) => v.state === "ready_linked"
        ).length;
        ue(g > 0 ? "success" : "info"), ae(
          r.messageZh ?? `已刷新：当前已就绪 ${g} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Ne();
      }).catch((r) => {
        ne(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ee(!1);
      });
      return;
    }
    ue("info"), ae(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Ws = (s, r) => {
    const g = async (v) => {
      if (!v.ok) {
        Pe(v.botPromptText || null), de("error"), ie(v.messageZh);
        return;
      }
      if (v.cardPoppedInOrca === !0) {
        ft(!1), Pe(null), de("success"), ie(v.messageZh);
        return;
      }
      if (Pe(v.botPromptText), !await $e(v.botPromptText)) {
        ft(!0), de("warning"), ie(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (ft(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        de("warning"), ie(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      de("info"), ie(v.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((v) => g(v)).catch((v) => {
        Pe(null), de("error"), ie(
          v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const v = Zi({ name: s, purpose: r }), f = Vi(s);
      g({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: v,
        targetHintZh: f,
        messageZh: f
      });
    } catch (v) {
      Pe(null), de("error"), ie(
        v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, bo = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: J.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: J.map((g) => g.botId)
    }), et(
      (g) => g.map((v) => ({ ...v, isDefaultLead: v.botId === s }))
    );
    const r = K.find((g) => g.botId === s);
    $(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Rt = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: q ?? R.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const g = await e.openOrcaApp();
        r = g.ok ? "已打开 Orca 桌面端。" : g.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (g) {
      r = `无法打开 Orca：${g instanceof Error ? g.message : String(g)}`;
    }
    return gs(r), r;
  }, yo = async (s, r) => {
    const g = ve.current, v = () => ve.current === g && p.isCurrentProject(R.id, A.projectLoadEpoch);
    if (!v()) return;
    Qt(({ [s]: b, ...y }) => y);
    let f;
    try {
      const b = R.tracks.flatMap((M) => M.clips), y = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: R.name.slice(0, 256),
          width: R.settings.width,
          height: R.settings.height,
          fps: R.settings.fps,
          clipCount: b.length,
          durationSec: b.reduce((M, k) => Math.max(
            M,
            Eo(k.timelineStart) + Eo(k.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Me ?? void 0
        }
      });
      if (!v()) return;
      if (y?.dispatchedTargets?.length) {
        const M = Date.now() + 6e5;
        for (const k of y.dispatchedTargets)
          g.set(`msg_orca_${k.turnTag}`, { target: k, expiresAt: M, failures: 0, blocked: !1 });
        p.appendCollaborationMessages(y.dispatchedTargets.map((k) => ({
          messageId: `msg_orca_${k.turnTag}`,
          senderType: "bot",
          senderId: k.botId,
          senderName: k.botName,
          content: `已发送给「${k.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [k.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: k.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: k.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: k.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), K, !1), Je.current(500);
      }
      y?.failedTargets?.length ? f = { error: y.error || y.messageZh, botIds: y.failedTargets.map(({ botId: M }) => M) } : !y?.ok || !y.messageId ? f = { error: y?.error ?? y?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : y.dispatchedTargets?.length || (f = { messageId: y.messageId });
    } catch (b) {
      f = { error: b instanceof Error ? b.message : String(b), botIds: r.explicitMentions };
    }
    if (f && v()) {
      const b = f;
      Qt((y) => ({ ...y, [s]: b }));
    }
  }, ko = async (s) => {
    z(null);
    const r = Wo(s.content);
    if (r === "/handoff-orca") {
      await Rt();
      return;
    }
    if (!Dt(r) && J.length > 0) {
      const v = `msg_u_${crypto.randomUUID()}`;
      p.appendCollaborationMessages([{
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
      }], K, !1), await yo(v, s);
      return;
    }
    const g = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Ke(Me)
    );
    if (!g.ok) {
      z(g.messageZh);
      return;
    }
    Dt(r) && $(g.summaryZh), g.linkedPatchId && pe(g.linkedPatchId);
  }, Tt = () => {
    if (!e?.probeOrcaHost) {
      xe(Nt);
      return;
    }
    be(!0), e.probeOrcaHost().then((s) => {
      xe(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      be(!1);
    });
  }, Ks = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Tt();
    });
  }, _t = async () => {
    const s = q ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (Re(r.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), we(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((g) => {
        p.setGitHubBinding(g);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, qs = async () => {
    st(!0), Te(null);
    try {
      const s = await _t();
      if (!s)
        return Te(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return Te(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Te(ut(s)), null;
    } finally {
      st(!1);
    }
  }, Io = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), Re(s.filePath), we(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        p.setGitHubBinding(r);
      }));
    });
  }, Qs = () => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, q).then((s) => {
      s.ok && s.filePath && (Re(s.filePath), we(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, Xs = (s) => {
    ao(!0), z(null), p.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), v = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: oe["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: g
      };
      p.appendCollaborationMessages([v], K), $(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && pe(r.patchIds[0]);
    }).finally(() => {
      ao(!1);
    });
  }, Ys = (s, r) => {
    st(!0), Te(null), bn({
      action: s,
      options: r,
      store: p,
      hostAdapter: e,
      boundProjectPath: q,
      bindProject: _t
    }).then((g) => {
      Te(g.statusMessage);
    }).catch((g) => {
      Te(ut(g));
    }).finally(() => {
      st(!1);
    });
  }, Po = (s) => {
    z(null);
    const r = p.acceptBotPatch(s);
    if (!r.ok) {
      z(r.error ?? "采纳提案失败");
      return;
    }
    Se === s && pe(null), $("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, We = (s, r, g) => {
    if (z(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const v = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, f = p.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: p.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: v
      });
      f.ok ? (Ce(null), $(
        `已采纳冲突方案（${f.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : z(f.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const v = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (v) {
        if (r.actionType === "cancel")
          p.rejectTimelineEditProposal(v), $("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const b = p.applyTimelineEditProposal(v, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          b.ok ? $("已应用时间线提案，可随时按 Cmd+Z 撤销。") : z(b.messageZh);
        } else {
          const b = p.applyTimelineEditProposal(v, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          b.ok ? $("已应用时间线提案，可随时按 Cmd+Z 撤销。") : z(b.messageZh);
        }
        return;
      }
      const f = p.getSnapshot().activeExecutionPlan;
      if (f && (!s.planId || f.planId === s.planId)) {
        const b = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, y = p.approveExecutionPlan({
          plan: f,
          action: r.actionType,
          ...g ? { stepOverrides: g } : {},
          ...b !== void 0 ? { raisedRunCostCapUsd: b } : {}
        });
        if (!y.ok) {
          z(y.messageZh);
          return;
        }
        if (y.cancelled) {
          $(y.messageZh);
          return;
        }
        Os();
        return;
      }
      if (r.payload?.redoBots) {
        p.dismissNeedsMeCard(s.decisionId), $("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      p.dismissNeedsMeCard(s.decisionId), $("已按你的选择处理待决策项。");
    }
  }, So = (s, r) => {
    const g = r.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const f = s.options.find((b) => b.actionType === "downgrade_local");
      if (f) {
        We(s, f);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const f = s.options.find((b) => b.actionType === "cancel");
      if (f) {
        We(s, f);
        return;
      }
    }
    const v = s.options.find((f) => f.recommended) ?? s.options[0];
    v && (We(s, v), $(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, Co = (s) => {
    const r = p.rollbackConflictResolution({
      auditId: s,
      expectedRevision: p.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      z(r.messageZh);
      return;
    }
    z(null), $(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Js = async (s, r) => {
    let g = r?.overlayAssets;
    if (s === "local-render" && !g && e?.captureOverlayAssets) {
      const f = p.getSnapshot().project, b = p.exportProvider.createDefaultLocalRenderSpec(f, r?.localRender);
      g = await e.captureOverlayAssets(f, b, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...r, overlayAssets: g });
    const v = p.getSnapshot().lastExportPreview;
    if (e && v) {
      const f = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${v.fileName}.txt` : v.fileName,
        mimeType: v.mimeType,
        ...f ? { bytes: f.encode(v.content) } : {}
      });
    }
  }, $e = async (s) => {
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
  return /* @__PURE__ */ V.jsxs(
    "div",
    {
      ref: w,
      className: `workbench-root aio-workbench-root ${Z.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: I.layoutStyle,
      "data-theme": se,
      "data-locale": E,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(Z.embedBotChat),
      "data-resizing": String(I.isResizing),
      "data-expanded-zone": I.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ V.jsx(
          ja,
          {
            projectName: R.name,
            locale: E,
            carrierMode: o,
            linkedGroupLabel: Kt ?? (J.length > 0 ? `Orca 协作群 · ${J.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Us?.displayName ?? null,
            splitCompareOpen: re,
            pluginProposalsOpen: Xe,
            orcaConnection: R.orcaConnection,
            orcaHostProbe: Ze,
            activeBotCount: Fs,
            pendingProposalCount: Ve.length,
            pendingNeedsMeCount: _e.length,
            githubBinding: R.githubBinding,
            orcaPopoverOpen: C,
            githubPopoverOpen: Ie,
            systemPopoverOpen: Qe,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              Fe(!1), Ue(!1), G((s) => !s);
            },
            onToggleGitHubPopover: () => {
              Fe(!1), Ue(!1), je((s) => !s);
            },
            onToggleSplitCompare: () => te((s) => !s),
            onTogglePluginProposals: () => {
              Fe(!1), Ue((s) => !s);
            },
            onOpenExportModal: () => {
              Ps("otio"), Yt(!0);
            },
            onToggleLocale: () => Q((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              G(!1), je(!1), Ue(!1), Fe((s) => !s);
            }
          }
        ),
        !Z.embedBotChat && /* @__PURE__ */ V.jsx(
          Fa,
          {
            open: Xe,
            locale: E,
            pendingPatches: Ve,
            pendingNeedsMeCards: _e,
            activeExecutionPlan: A.activeExecutionPlan,
            conflictSessions: uo,
            autoApprovePolicy: R.autoApprovePolicy,
            conflictAuditLog: po,
            rolledBackAuditIds: R.rolledBackAuditIds ?? [],
            activeComparePatchId: re ? Ct?.patchId ?? null : null,
            activeCompareCandidateId: re ? He?.candidateId ?? null : null,
            onClose: () => Ue(!1),
            onAcceptPatch: Po,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), Se === s && pe(null);
            },
            onToggleComparePatch: (s) => {
              Ce(null), re && Se === s ? te(!1) : (pe(s), te(!0));
            },
            onSelectNeedsMeOption: We,
            onFreeformNeedsMeReply: So,
            onToggleSplitCompareCandidate: (s, r) => {
              re && He?.candidateId === s ? (te(!1), Ce(null)) : (pe(null), Ce({ candidateId: s, patch: r }), te(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Co
          }
        ),
        /* @__PURE__ */ V.jsx(
          Ua,
          {
            open: C,
            locale: E,
            projectName: R.name,
            orcaHostProbe: Ze,
            orcaConnection: R.orcaConnection,
            discoveredBots: K,
            boundProjectPath: q,
            probing: no,
            onClose: () => G(!1),
            onRecheckHost: Tt,
            onOpenOrcaApp: Rt,
            onImportTeam: () => {
              G(!1), xt("import-group");
            },
            onBindAndWatchProject: _t,
            onCopyText: $e
          }
        ),
        /* @__PURE__ */ V.jsx(
          Ga,
          {
            open: Ie,
            locale: E,
            githubBinding: R.githubBinding,
            boundProjectPath: q,
            busy: ws,
            statusMessage: Ns,
            onClose: () => je(!1),
            onBindProject: e?.bindAndWatchProjectFile ? qs : void 0,
            onRunAction: Ys
          }
        ),
        /* @__PURE__ */ V.jsx(
          Ha,
          {
            open: Qe,
            locale: E,
            revision: R.revision,
            invariantsValid: A.invariants.valid,
            boundProjectPath: q,
            diagnostics: Bs,
            statusNote: As,
            onClose: () => Fe(!1),
            onOpenProjectFile: e?.openProjectFile ? Io : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                ot(!1), io(void 0), It({}), te(!1), $(null), z(null), Re(null), we("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                we(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? Qs : void 0,
            onOpenModelSettings: () => tt(!0)
          }
        ),
        /* @__PURE__ */ V.jsxs(
          "div",
          {
            className: `aio-main-stage ${Z.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              Z.embedBotChat && /* @__PURE__ */ V.jsx(
                Za,
                {
                  locale: E,
                  demoBusy: Ts,
                  demoStatusMessage: _s,
                  pendingPatches: Ve,
                  takeProposals: A.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: re ? Ct?.patchId ?? null : null,
                  activeCompareCandidateId: re ? He?.candidateId ?? null : null,
                  guardrailMessage: Ms,
                  permissionMode: R.permissionMode,
                  budgetGuard: R.budgetGuard,
                  costLedger: R.costLedger,
                  activeExecutionPlan: A.activeExecutionPlan,
                  pendingNeedsMeCards: _e,
                  conflictSessions: uo,
                  autoApprovePolicy: R.autoApprovePolicy,
                  conflictAuditLog: po,
                  rolledBackAuditIds: R.rolledBackAuditIds,
                  roomTitle: Kt,
                  roomMode: J.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ze?.runtimeReachable,
                  discoveredBots: K,
                  defaultResponderBotId: Me,
                  roomMessages: ho.messages,
                  harnessManifest: Gs,
                  continueInOrcaNote: hs,
                  orcaDispatchFeedback: qt,
                  queuedFollowUps: fs,
                  nativeFollowUp: J.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: bo,
                  onOpenManageBotsDrawer: () => Ht(!0),
                  onOpenImportOrcaGroupWizard: () => xt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => xt("create-template"),
                  onContinueInOrca: Rt,
                  canRetryOrcaReply: (s) => !!ve.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = ve.current.get(s);
                    r?.blocked && (r.blocked = !1, r.failures = 0, r.expiresAt = Date.now() + 2 * 6e4, p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), Je.current(0));
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = qt[s.messageId];
                    r && "error" in r && yo(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: ko,
                  onInterruptTurn: (s) => {
                    const r = ve.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), $(r ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    vs((r) => [...r, s]), $(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Xs,
                  onSendInstruction: (s) => void ko({ content: s }),
                  onAcceptPatch: Po,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), Se === s && pe(null);
                  },
                  onToggleComparePatch: (s) => {
                    Ce(null), re && Se === s ? te(!1) : (pe(s), te(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    p.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    p.setExecutionPermissionMode(s), $(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const g = R.budgetGuard?.cycleCostCapUsd ?? 20, v = Math.max(g, r);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: v
                    }), $(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${v.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    z(null);
                    const s = p.runDemoCostApprovalScenario();
                    $(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    z(null);
                    const s = p.runDemoMultiBotConflictScenario();
                    $(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    z(null), p.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && $(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: We,
                  onFreeformNeedsMeReply: So,
                  onToggleSplitCompareCandidate: (s, r) => {
                    re && He?.candidateId === s ? (te(!1), Ce(null)) : (pe(null), Ce({ candidateId: s, patch: r }), te(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Co,
                  shotRoutingPreview: ys,
                  onOpenModelSettings: () => tt(!0),
                  onTriggerShotRoutingPreview: () => {
                    z(null);
                    const s = p.previewShotModelRouting(!0);
                    ks(s);
                    const r = s.filter(
                      (v) => v.chosenChannel === "local_motion_graphic_ae"
                    ).length, g = s.reduce(
                      (v, f) => v + f.estimatedCostUsd,
                      0
                    );
                    $(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${g.toFixed(2)}）。${s.some((v) => v.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              Z.embedBotChat && I.expandedZone === "none" && /* @__PURE__ */ V.jsx(
                wt,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: E === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: I.leftHubWidth,
                  min: I.bounds.leftMin,
                  max: I.bounds.leftMax,
                  onResizeStart: () => I.setIsResizing(!0),
                  onResize: I.setLeftHubWidth,
                  onResizeEnd: () => I.setIsResizing(!1),
                  onReset: I.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ V.jsx(
                Va,
                {
                  locale: E,
                  embedBotChat: Z.embedBotChat,
                  project: R,
                  activeClip: $s,
                  auditioning: !!Pt,
                  activeGraph: ro,
                  playbackUrls: Rs,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: q,
                  luts: R.luts,
                  playhead: R.playhead,
                  isPlaying: yt,
                  canUndo: A.canUndo,
                  canRedo: A.canRedo,
                  cursorsHidden: Jt,
                  splitCompareOpen: re,
                  splitPositionPct: Cs,
                  comparePatch: Ct,
                  isExpanded: I.expandedZone === "preview",
                  onToggleExpand: I.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void co(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Io : void 0,
                  onGenerateFirstShot: () => {
                    I.restoreExpandedZone(), ge(!0), Be((s) => s + 1);
                  },
                  onTogglePlay: () => ot((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Ss((s) => !s),
                  onToggleSplitCompare: () => te((s) => !s),
                  onChangeSplitPosition: xs
                }
              ),
              he && I.expandedZone === "none" && /* @__PURE__ */ V.jsx(
                wt,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: E === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: I.rightDrawerWidth,
                  min: I.bounds.rightMin,
                  max: I.bounds.rightMax,
                  onResizeStart: () => I.setIsResizing(!0),
                  onResize: I.setRightDrawerWidth,
                  onResizeEnd: () => I.setIsResizing(!1),
                  onReset: I.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ V.jsx(
                za,
                {
                  generationCard: /* @__PURE__ */ V.jsx(
                    Wa,
                    {
                      project: R,
                      clip: ye,
                      focusPrompt: ke,
                      queueAvailable: !!e?.falRunQueue,
                      ready: kt,
                      quote: e?.falQuote,
                      run: Ds,
                      adopt: (s) => {
                        const r = p.adoptFalTake(s);
                        return r && ot(!1), r;
                      },
                      audition: (s, r) => {
                        ot(!1), io({ clipId: s, takeId: r }), p.selectClip(s);
                        const g = qe(p.getSnapshot().project);
                        g && p.scrubPlayhead(g.timelineStart);
                      },
                      openSettings: () => tt(!0)
                    }
                  ),
                  locale: E,
                  connectedMemberCount: J.filter((s) => !s.paused).length,
                  open: he,
                  project: R,
                  activeClip: ye,
                  activeGraph: ro,
                  luts: R.luts,
                  onToggleOpen: () => ge((s) => !s),
                  onUpdateColorGrade: (s, r, g) => p.updateColorGrade(s, r, g),
                  onUpdateLut3d: (s, r, g, v) => p.updateLut3d(s, r, g, v),
                  onUpdateAudioMix: (s, r, g) => {
                    const v = R.tracks.filter((f) => f.kind === "audio").map((f) => f.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: g,
                        bgmTrackIds: v
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    p.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    p.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, g) => {
                    p.setClipTransition(s, r, g);
                  },
                  onApplyCommercialMotion: (s, r, g) => {
                    p.applyCommercialMotionTemplate(s, r, g);
                  },
                  onClearCommercialMotion: (s) => {
                    p.clearCommercialMotionTemplate(s);
                  },
                  onApplyMotion3D: (s, r) => {
                    p.applyMotion3DScene(s, r);
                  },
                  onClearMotion3D: (s) => {
                    p.clearMotion3DScene(s);
                  },
                  onApplyProgrammaticMotion: (s, r, g) => {
                    p.applyProgrammaticMotionTemplate(s, r, g);
                  },
                  onClearProgrammaticMotion: (s) => {
                    p.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: ps,
                  onApplyMathExplainer: (s, r) => {
                    p.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    p.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, g) => {
                    p.upsertSubtitleCue(s, r, g);
                  }
                }
              )
            ]
          }
        ),
        I.expandedZone === "none" && /* @__PURE__ */ V.jsx(
          wt,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: E === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: I.timelineHeight,
            min: I.bounds.timelineMin,
            max: I.bounds.timelineMax,
            onResizeStart: () => I.setIsResizing(!0),
            onResize: I.setTimelineHeight,
            onResizeEnd: () => I.setIsResizing(!1),
            onReset: I.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ V.jsx(
          Ka,
          {
            onImportMedia: e?.importMediaFiles ? () => void co() : void 0,
            importingMedia: to,
            locale: E,
            project: R,
            tracks: R.tracks,
            playhead: R.playhead,
            selectedClipId: R.selectedClipId ?? null,
            botPresence: ze,
            botActions: Ls,
            canUndo: A.canUndo,
            canRedo: A.canRedo,
            lastTimelineError: A.lastTimelineError,
            nowMs: St,
            trackDensity: I.trackDensity,
            onChangeTrackDensity: I.setTrackDensity,
            isExpanded: I.expandedZone === "timeline",
            onToggleExpand: I.toggleExpandTimeline,
            onSelectClip: (s) => p.selectClip(s),
            onScrubPlayhead: (s) => p.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => p.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => p.splitClipAtFrame(s, r),
            onMoveClip: (s, r, g) => p.moveClip(s, r, g),
            onTrimClip: (s, r, g) => p.trimClip(s, r, g),
            onRippleDeleteClip: (s) => p.rippleDeleteClip(s),
            onCloseTrackGaps: (s) => p.closeTrackGaps(s),
            onSnapCutsToBeats: () => {
              p.snapCutsToBeats({ redetect: !0 });
            },
            onToggleTrackSolo: (s) => p.toggleTrackSolo(s),
            onToggleTrackMute: (s) => p.toggleTrackMute(s),
            onToggleTrackLock: (s) => p.toggleTrackLock(s),
            onAddVideoTrack: () => {
              p.addVideoTrack();
            },
            onAddAudioTrack: () => {
              p.addAudioTrack();
            },
            onInsertMediaClip: (s, r) => {
              p.insertMediaClip(s, r);
            },
            onUpsertSubtitleCue: (s, r, g) => {
              p.upsertSubtitleCue(s, r, g);
            },
            onUndo: () => p.undo(),
            onRedo: () => p.redo(),
            onBeginTimelineTransaction: () => p.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              p.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ V.jsx(
          qa,
          {
            presence: ze,
            containerRef: w,
            hidden: Jt,
            nowMs: St
          }
        ),
        /* @__PURE__ */ V.jsx(
          Qa,
          {
            hostAdapter: e,
            project: R,
            open: bt,
            initialFormat: Is,
            manifests: R.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => Yt(!1),
            onPlanExport: Js
          }
        ),
        /* @__PURE__ */ V.jsx(
          Xa,
          {
            open: Ge,
            locale: E,
            modelPoolConfig: R.modelPoolConfig,
            budgetGuard: R.budgetGuard,
            costLedger: R.costLedger,
            cycleSpentUsd: R.cycleSpentUsd,
            onClose: () => tt(!1),
            onUpdateModelPool: (s) => {
              const r = p.updateModelPoolConfig(s);
              $(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = p.updateBudgetGuard(s);
              $(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: $e,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        Z.embedBotChat && /* @__PURE__ */ V.jsx(
          Ya,
          {
            open: pt,
            locale: E,
            discoveredBots: K,
            defaultResponderBotId: Me,
            probeDurationMs: bs,
            refreshing: no,
            statusMessage: Jo,
            statusTone: es,
            handoffPromptText: ts,
            autoExpandPrompt: ds,
            onClose: () => Ht(!1),
            onRefresh: Ne,
            onAuthorizeBot: Hs,
            onSetDefaultLead: bo,
            onProposeNewBot: Ws,
            onCopyPrompt: $e
          }
        ),
        Z.embedBotChat && /* @__PURE__ */ V.jsx(
          Ja,
          {
            open: mt,
            initialTab: os,
            locale: E,
            provisioningMode: fe,
            existingGroups: Vt,
            discoveredBots: K,
            loadingGroups: is,
            busy: as,
            provisioningResult: ns,
            statusMessage: rs,
            statusTone: cs,
            errorMessage: us,
            autoExpandPrompt: ls,
            onClose: () => Zt(!1),
            onRefreshGroups: fo,
            onImportGroup: Zs,
            onProvisionTemplate: Vs,
            onRefreshTemplateStatus: zs,
            onCopyGuidedSetup: $e,
            onOpenOrcaApp: Ks
          }
        )
      ]
    }
  );
}
const Sn = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "acea51aaf6593b6f5fcbd84c47d690013d015ff9",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Qi
});
function Cn(S, e) {
  const o = ti.createRoot(S);
  return o.render(xo.createElement(Vo, e)), {
    rerender(t) {
      o.render(xo.createElement(Vo, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Tn as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  _n as ActiveStudioSessionPointerSchema,
  Mn as BANNED_TEAM_JARGON_TOKENS,
  oe as BOT_ROLE_DEFAULTS,
  Bn as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  yi as BotActionEventSchema,
  En as BotDrivenParameterPatchSchema,
  bi as BotPresenceStateSchema,
  An as CLIP_TRANSITION_PRESET_IDS,
  fr as COMMERCIAL_MOTION_TEMPLATES,
  vr as COMMERCIAL_MOTION_TEMPLATE_IDS,
  wn as ClipTransitionPresetIdSchema,
  ui as ClipTransitionSchema,
  Nn as CollaborationRoomStateSchema,
  _a as CommercialMotionBaseParamsSchema,
  Ra as CommercialMotionTemplateIdSchema,
  $n as DEFAULT_FAL_MODEL_CATALOG,
  $t as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Dn as DEFAULT_POSTPROCESSING_STACK,
  Ii as GitHubBindingStateSchema,
  On as GitHubBotActionRequestSchema,
  Ln as MATH_EXPLAINER_TEMPLATES,
  jn as MATH_EXPLAINER_TEMPLATE_IDS,
  Fn as MIT_GL_TRANSITION_MANIFEST,
  br as MOTION_3D_PRESETS,
  Un as MOTION_3D_PRESET_IDS,
  mi as MathExplainerSceneSchema,
  Gn as Motion3DPresetIdSchema,
  pi as Motion3DSceneSchema,
  qa as MultiBotCursorLayer,
  Hn as NeedsMeDecisionCardSchema,
  Gi as ORCA_PLUGIN_INSTALL_COMMAND,
  Qi as OVS_CORE_SCHEMA_VERSION,
  Zn as OrcaBotServerInfoSchema,
  Vn as OrcaHostProbeResultSchema,
  zn as OrcaHostProbeResultV2Schema,
  Wn as PRESET_VIDEO_TEAM_TEMPLATES,
  yr as PROGRAMMATIC_MOTION_TEMPLATES,
  Kn as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  qn as PluginSidebarCockpitStateSchema,
  Qn as PostprocessingStackSchema,
  gi as ProgrammaticMotionParamsSchema,
  Xn as ProgrammaticMotionSceneSchema,
  hi as ProgrammaticMotionTemplateIdSchema,
  nt as ProjectDocumentSchema,
  Yn as ProposeNewStudioBotResultSchema,
  Jn as StudioBotCapabilityRecordSchema,
  er as StudioCarrierModeSchema,
  tr as StudioHostCapabilitiesSchema,
  ct as TEAM_CREATION_HANDOFF_HINT_ZH,
  or as TeamProvisioningError,
  sr as TeamProvisioningResultSchema,
  Sn as VENDOR_PROVENANCE,
  Vo as WorkbenchApp,
  vn as WorkbenchStore,
  vi as applyConfirmedBotPatchToProject,
  xi as applyTimelineEditProposalInProject,
  ir as assertSafeCliBotRef,
  Ao as buildGuidedGroupSetupPayload,
  ar as buildMultiBotCollabPrompt,
  Ki as buildSanitizedOfferCommand,
  Zi as buildSingleBotCreationPromptZh,
  Vi as buildSingleBotCreationTargetHintZh,
  Wi as buildTeamCreationBotPromptZh,
  nr as classifyStudioBotLinkState,
  Ke as createBuiltinLocalPerspectiveBots,
  Oe as createDefaultCollaborationRoomState,
  Hi as createDefaultHarnessManifest,
  rr as createDefaultPostprocessingStack,
  cr as createInitialProject,
  L as createRationalTime,
  Ui as createStudioHostCapabilities,
  le as createTimeRange,
  fi as fromBridgeV1ApplyBotPatch,
  lr as fromBridgeV1GitHubSyncAction,
  dr as getMitTransitionManifestEntry,
  kr as getMotion3DPreset,
  Ma as getProgrammaticMotionTemplate,
  Si as inspectTimelineForProject,
  La as isBotPresenceActive,
  Ir as listCommercialMotionTemplates,
  ur as listMitTransitionPresets,
  Pr as listMotion3DPresets,
  Sr as listProgrammaticMotionTemplates,
  Cn as mountWorkbenchUi,
  Ci as proposeTimelineEditInProject,
  xr as resolveActiveClipTransitionAtPlayhead,
  Rr as resolveClipCommercialMotion,
  ji as routeRoomMessage,
  pr as sanitizeSafeCliBotRef,
  mr as searchOfflineFalModels,
  Bi as selectModelForShot,
  hr as toBridgeV1Snapshot,
  Ro as validateProjectInvariants
};
