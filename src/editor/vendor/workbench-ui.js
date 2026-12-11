/* Bundled offline from IcestoneTech/video-studio-core@ccbe1aa355228cef5e305edfe389d5c769928311 (@ovs/workbench-ui) */
import { r as k, j as V, c as ti, R as xo } from "./react-vendor.js";
import { h as le, i as O, U as Lt, u as zo, aA as oi, x as si, aB as ii, createBlankStudioProject as ai, ProjectDocumentSchema as nt, v as Ro, n as ni, o as ri, aC as li, aD as ci, aE as di, aF as ui, M as pi, MathExplainerSceneSchema as mi, e as hi, d as gi, aG as fi, a5 as oe, ah as vi, aH as bi, aI as yi, aJ as ki, aK as Ii, a as Si, aL as Pi, aM as Ci, aN as xi, aO as Ri, aa as To, ay as Ti, ae as _i, aP as Mi, au as $t, aQ as Bi, aR as Ei, a9 as Ai, aS as wi, aT as _o, aU as Ni, aV as Bt, aW as $i, aX as Di, aY as Oi, aZ as Li, a_ as De, ac as Ke, a$ as rt, b0 as Wo, b1 as ji, b2 as Mo, af as Fi, b3 as Dt, b4 as Ui, ab as Bo, aj as Gi, ad as Hi, E as Eo, b5 as Zi, b6 as Vi, b7 as zi, b8 as Wi, b9 as Ki, ba as Ao, at as qi, bb as lt, O as Qi } from "./core-schema.js";
import { bc as Tn, bd as _n, be as Mn, bf as Bn, bg as En, _ as An, bh as wn, bi as Nn, ap as $n, bj as Dn, bk as On, MATH_EXPLAINER_TEMPLATES as Ln, MATH_EXPLAINER_TEMPLATE_IDS as jn, D as Fn, bl as Un, bm as Gn, bn as Hn, bo as Zn, bp as Vn, bq as zn, az as Wn, br as Kn, bs as qn, c as Qn, bt as Xn, bu as Yn, bv as Jn, bw as er, bx as tr, by as or, bz as sr, bA as ir, ak as ar, bB as nr, bC as rr, createInitialProject as lr, bD as cr, I as dr, bE as ur, bF as pr, ao as mr, a1 as hr } from "./core-schema.js";
import { D as Xi, o as Yi, q as Ji, v as ea, s as ta, t as oa, u as sa, w as ia, x as aa, A as na, B as ra, y as la, z as ca, E as da, F as Ko, G as jt, T as Oe, H as qo, I as ua, J as wo, K as No, L as pa, O as dt, Q as $o, R as Do, S as Oo, U as Lo, V as ma, X as ha, Y as ga, Z as fa, _ as va, $ as ba, a0 as ya, a1 as Et, a2 as jo, a3 as ka, a4 as Ia, a5 as Sa, a6 as Pa, a7 as Ca, a8 as xa, C as Ra, b as Ta, d as _a, m as Ma } from "./ovs-engines.js";
import { n as fr, a9 as vr, M as br, P as yr, l as kr, aa as Ir, ab as Sr, ac as Pr } from "./ovs-engines.js";
import { r as Ba, p as Ea, b as Ot, I as Aa, W as Qo, B as At, D as ct, s as Fo, f as qe, c as wa, a as Na, e as $a, u as Da, d as Oa, i as La, A as ja, P as Fa, O as Ua, G as Ga, S as Ha, g as Za, h as wt, j as Va, k as za, F as Wa, l as Ka, M as qa, E as Qa, m as Xa, n as Ya, T as Ja, o as ut } from "./workbench-components.js";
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
function Zo(I) {
  const e = I.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = en.filter(
    (d) => e.some(
      (g) => !g.isMock && g.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : da;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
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
      const I = Date.now(), e = await Ea(), o = Math.max(0, Date.now() - I);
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
    async invoke(I) {
      return Ba(I);
    }
  };
}
function on(I = Ft) {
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
        provider: I
      });
    }
  };
}
function sn(I = {}, e = {}) {
  const o = e.exportProvider ?? Ft, t = new ia(I);
  return t.register(tn()), t.register(on(o)), aa(t, e.aiProviders), t.register(new na(e.aeBridge)), t.register(new ra()), t.register(new la()), t.register(ca()), t;
}
function an(I, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Ko(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return I.register(e);
}
function nn(I, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Ko(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return I.register(e);
}
function Ut(I, e, o, t) {
  const a = I.tracks.find((n) => n.id === o && n.kind === e) ?? I.tracks.find((n) => n.kind === e);
  if (a) return { project: I, track: a };
  const i = oi.parse({ id: I.tracks.some((n) => n.id === o) ? `${o}_${I.revision}` : o, name: t, kind: e });
  return { project: { ...I, tracks: [...I.tracks, i] }, track: i };
}
function Gt(I, e) {
  return I.clips.reduce((o, t) => {
    const a = si(le(t.timelineStart, t.sourceRange.duration));
    return zo(a, o) > 0 ? a : o;
  }, O(0, e));
}
function Xo(I, e) {
  return O(Math.max(1, Math.floor(I * e + 1e-6)), e);
}
function rn(I, e) {
  let o = I;
  const t = I.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const c = n.kind === "audio", l = Ut(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${I.revision}_${i}`, g = Xo(n.durationSeconds, t), u = le(O(0, t), g);
    o = jt(l.project, l.track.id, Lt.parse({
      id: d,
      name: n.name,
      timelineStart: Gt(l.track, t),
      sourceRange: u,
      nodeGraphId: c ? void 0 : I.nodeGraphs[0]?.id,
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
function Yo(I, e, o) {
  const t = I.mediaRef.metadata?.duration;
  return Xo(I.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function ln(I, e, o) {
  const t = I.settings.fps, a = Ut(I, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return I;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((l) => l.id === n)) return I;
  const c = I.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return jt(a.project, a.track.id, Lt.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Gt(a.track, t),
    sourceRange: le(O(0, t), Yo(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: n })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function cn(I, e) {
  const o = I.tracks.find((P) => P.kind === "take-candidates"), t = o?.clips.find((P) => P.takes.some((_) => _.id === e)), a = t?.takes.find((P) => P.id === e);
  if (!t || !a || !o) return I;
  const { track: i, project: n } = Ut(I, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new Oe("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = I.settings.fps, l = i.clips.find((P) => P.id === t.metadata?.generationTargetClipId), d = Yo(a, t.sourceRange.duration.value / c, c), g = le(
    O(0, c),
    l && zo(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), u = {
    ...l ?? t,
    id: l?.id ?? `main_${a.id}`,
    name: l?.name ?? a.label,
    timelineStart: l?.timelineStart ?? Gt(i, c),
    sourceRange: g,
    nodeGraphId: l?.nodeGraphId ?? I.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...a, clipId: l?.id ?? `main_${a.id}` }]
  }, m = t.takes.filter((P) => P.id !== e), T = {
    ...n,
    selectedClipId: u.id,
    tracks: n.tracks.map((P) => P.id === i.id ? { ...P, clips: l ? P.clips.map((_) => _.id === u.id ? u : _) : [...P.clips, u] } : P.id !== o.id ? P : { ...P, clips: P.clips.flatMap((_) => _.id !== t.id ? [_] : m.length ? [{ ..._, takes: m, mediaRef: m[0].mediaRef }] : []) })
  };
  return qo(T, u.id, e);
}
const dn = "ovs.ae.v1";
function un(I) {
  return {
    status: I.status,
    platform: I.platform,
    aerenderPath: I.aerenderPath,
    version: I.version,
    installedPlugins: [...I.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function pn(I, e) {
  const o = Qo.find(
    (t) => t.id === I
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
function mn(I, e) {
  const o = {};
  for (const t of I.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function hn(I) {
  const e = I.audioMixSpec ?? dt(-14), o = I.voiceProfiles?.[0] ?? null;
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
function gn(I) {
  const e = I.settings.fps, o = I.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = I.avSyncAnchors ?? [], i = a.filter((l) => l.kind === "beat_cut"), n = I.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = a.reduce((l, d) => {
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
function fn(I) {
  const e = [];
  for (const o of I.tracks)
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
    ], c = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== a.id),
      a
    ], l = wo(n, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? No(l, { tier: "builtin_baseline" }) : null, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (u) => ({
        ...u,
        revision: g,
        assetReferences: n,
        consistencyLocks: c
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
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
    const t = li.parse(e), a = ci.parse(o), i = this.getAuthoritativeProject(), n = t.fps, c = Math.max(1, Math.round(n)), l = i.nodeGraphs[0]?.id ?? null, d = At.find(
      (S) => S.id === t.recommendedLutId
    ), g = d && !i.luts.some((S) => S.id === d.id) ? [...i.luts, d] : [...i.luts], u = g.some(
      (S) => S.id === t.recommendedLutId
    ) ? t.recommendedLutId : g[0]?.id ?? null, m = i.nodeGraphs.map((S) => ({
      ...S,
      nodes: S.nodes.map(
        (G) => G.kind === "lut_3d" ? { ...G, params: { ...G.params, lutId: u } } : G
      )
    })), T = ct[0], P = /* @__PURE__ */ new Map();
    for (const S of [...T.assets, ...i.assetReferences ?? []])
      P.set(S.id, S);
    const _ = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && P.set(_, {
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
    for (const S of a.targetAssetIds)
      P.has(S) || P.set(S, {
        id: S,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${S})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${S}.png`],
        framingAnchor: "product_hero"
      });
    const B = [...P.values()], U = /* @__PURE__ */ new Map();
    for (const S of i.consistencyLocks ?? [])
      U.set(S.id, S);
    for (const S of a.targetAssetIds) {
      const G = `lock_brand_${S}`;
      U.set(G, {
        id: G,
        assetId: S,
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
    const W = [...U.values()], Y = $o({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), N = [
      ...(i.voiceProfiles ?? []).filter((S) => S.id !== Y.id),
      Y
    ], Z = dt(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let p = 0;
    const w = t.shots.map((S) => {
      const G = Math.max(1, Math.round(S.durationSec * c)), Le = {
        id: `clip_rep_${S.shotIndex + 1}`,
        name: `${String(S.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${S.framing} (${S.cameraMotion})`,
        sourceRange: le(
          O(0, n),
          O(G, n)
        ),
        timelineStart: O(p, n),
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
      return p += G, Le;
    }), D = Math.max(
      c,
      p > 0 ? p : Math.round(t.durationSec * c)
    ), L = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), A = [];
    let Q = 0;
    for (let S = 0; S < D; S += L)
      A.push({
        id: `beat_rep_${Q + 1}`,
        time: O(S, n),
        strength: Q % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(Q / 4),
        beatIndex: Q % 4,
        isDownbeat: Q % 4 === 0
      }), Q += 1;
    let se = 0;
    const me = t.shots.map((S) => {
      const G = Math.max(1, Math.round(S.durationSec * c)), ke = {
        id: `cue_rep_${S.shotIndex + 1}`,
        range: le(
          O(se, n),
          O(G, n)
        ),
        text: S.onScreenText ?? S.voiceoverLine ?? S.visualSummary
      };
      return se += G, ke;
    }), he = i.tracks.map((S) => {
      if (S.id === "trk_v1" && w.length > 0)
        return { ...S, clips: w };
      if (S.kind === "audio" && S.clips.length > 0) {
        const G = S.clips[0];
        return {
          ...S,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...G,
              timelineStart: O(0, n),
              sourceRange: le(
                O(0, n),
                O(D, n)
              ),
              beatMarkers: A
            }
          ]
        };
      }
      return S.kind === "subtitle" && me.length > 0 ? {
        ...S,
        clips: [
          Lt.parse({
            ...S.clips[0] ?? {
              id: `clip_captions_${S.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: O(0, n),
            sourceRange: le(
              O(0, n),
              O(D, n)
            ),
            subtitleCues: me
          })
        ]
      } : S;
    }), ge = wo(B, W, {
      clipId: w[0]?.id
    }), ye = ge.valid ? No(ge, { tier: "builtin_baseline" }) : null, Me = this.allocateNextRevision(), y = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Me,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: g,
      nodeGraphs: m,
      tracks: he,
      selectedClipId: w[0]?.id ?? i.selectedClipId,
      playhead: O(0, n),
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
      apply: () => y
    }), this.publishedRevision = Me, this.playhead = y.playhead, this.selectedClipId = y.selectedClipId ?? null, this.lastCompiledReferencePack = ye, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ye,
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
    const o = this.getAuthoritativeProject(), t = ct.find((y) => y.id === e.assetPackId) ?? ct[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const y of [...t.assets, ...o.assetReferences ?? []])
      c.set(y.id, y);
    const l = /* @__PURE__ */ new Map();
    for (const y of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(y.id, y);
    const d = [...c.values()], g = [...l.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: g,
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
      ...(o.voiceProfiles ?? []).filter((y) => y.id !== m.id),
      m
    ], P = dt(a, {
      sampleRateHz: 48e3
    }), _ = e.lutId ?? o.luts[0]?.id ?? null, B = _ !== null ? At.find((y) => y.id === _) : void 0, U = B && !o.luts.some((y) => y.id === B.id) ? [...o.luts, B] : [...o.luts], W = _ !== null && U.some((y) => y.id === _) ? o.nodeGraphs.map((y) => ({
      ...y,
      nodes: y.nodes.map(
        (S) => S.kind === "lut_3d" ? { ...S, params: { ...S.params, lutId: _ } } : S
      )
    })) : o.nodeGraphs, Y = o.settings.fps, N = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), Z = Fo(N, n, 48e3), p = Do({
      samples: Z,
      sampleRateHz: 48e3,
      fps: Y
    }), w = o.tracks.map((y) => {
      if (y.kind !== "audio" || y.locked || y.clips.length === 0)
        return y;
      const S = y.clips[0];
      return {
        ...y,
        clips: [
          {
            ...S,
            beatMarkers: [...p.markers]
          },
          ...y.clips.slice(1)
        ]
      };
    }), D = e.creativeBrief.trim() || o.name;
    let L = {
      ...o,
      luts: U,
      nodeGraphs: W,
      tracks: w,
      assetReferences: d,
      consistencyLocks: g,
      voiceProfiles: T,
      audioMixSpec: {
        ...P,
        ducking: {
          ...P.ducking,
          dialogueTrackIds: [...P.ducking.dialogueTrackIds],
          bgmTrackIds: [...P.ducking.bgmTrackIds]
        }
      }
    };
    const A = L.tracks.find((y) => y.kind === "video");
    let Q = 0;
    A && !A.locked && A.clips.length > 0 && (Q = Oo(L, {
      trackId: A.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(Y))
    }).cuts.length, L = Lo(L, {
      trackId: A.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(Y)),
      tier: u.tier
    }));
    const se = L.tracks.find((y) => y.kind === "subtitle"), me = L.tracks.find((y) => y.kind === "audio");
    if (se && !se.locked && se.clips[0] && me?.clips[0]) {
      const y = D.split(/[.!?。\n]+/).map((G) => G.trim()).filter((G) => G.length > 0), S = ma({
        scriptLines: y.length > 0 ? y : [D],
        audioDurationSec: N,
        fps: Y,
        videoTrackId: A?.id ?? "trk_v1",
        videoClipId: A?.clips[0]?.id ?? "clip_hook",
        audioTrackId: me.id,
        audioClipId: me.clips[0].id
      });
      S.ok && (L = ha(L, {
        trackId: se.id,
        clipId: se.clips[0].id,
        alignment: S
      }));
    }
    const he = this.allocateNextRevision(), ge = {
      ...L,
      revision: he
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${a} LUFS)`,
      apply: () => ge
    }), this.publishedRevision = he, this.lastCompiledReferencePack = u.pack;
    const ye = {
      detectedBeats: p.markers.length,
      estimatedBpm: Math.round(p.estimatedBpm || n),
      snappedCuts: Q,
      elapsedMs: Number(p.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = ye, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Me = Ro(ge);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: ye,
      targetLufs: a,
      voiceProfileId: m.id,
      invariantsValid: Me.valid,
      message: `Rough-cut ready via ${u.tier} (${p.markers.length} beats, ${Q} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((N) => N.kind === "video"), n = o.tracks.filter((N) => N.kind === "audio"), c = n[0], l = n.find((N) => N.locked), d = n.reduce(
      (N, Z) => N + Z.clips.reduce((p, w) => p + w.beatMarkers.length, 0),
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
    const g = !!c?.clips.some((N) => N.beatMarkers.length > 0);
    let u = o, m = d, T = a, P = 0;
    if (!g || e.redetect) {
      const N = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), Z = Fo(N, a, 48e3), p = Do({
        samples: Z,
        sampleRateHz: 48e3,
        fps: t
      });
      m = p.markers.length, T = Math.round(p.estimatedBpm || a), P = Number(p.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map((w) => {
          if (w.kind !== "audio" || w.locked || w.clips.length === 0)
            return w;
          const D = w.clips[0];
          return {
            ...w,
            clips: [
              { ...D, beatMarkers: [...p.markers] },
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
    const Y = {
      detectedBeats: m,
      estimatedBpm: T,
      snappedCuts: B,
      elapsedMs: P,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = Y, this.lastTimelineError = null, this.emit(), Y;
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
    const a = ct[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], c = await this.consistencyEngine.compile({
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
${c.pack.promptConstraintBlock}` : l, g = `take_locked_${t.id}_${this.publishedRevision + 1}`, u = {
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
        tracks: T.tracks.map((P) => ({
          ...P,
          clips: P.clips.map(
            (_) => _.id !== t.id ? _ : {
              ..._,
              takes: [..._.takes, u]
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((m) => m.clips.some((T) => T.id === i))?.id ?? a.tracks.find((m) => m.kind === "video")?.id, l = await new ga({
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
        const P = fa(m, l.batch, {
          takeId: T
        });
        d.push(
          va({
            take: P,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (m) => ({
        ...m,
        revision: u,
        generationBatches: [l.batch, ...m.generationBatches],
        tracks: i && d.length > 0 ? m.tracks.map((T) => ({
          ...T,
          clips: T.clips.map(
            (P) => P.id !== i ? P : {
              ...P,
              takes: [...P.takes, ...d]
            }
          )
        })) : m.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = g, this.lastTimelineError = null, this.emit(), l;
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
      const c = (await this.connectorRegistry.invokeWithPolicy(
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
          remediationOptions: c.route.remediationOptions.map((u) => ({
            tier: u.tier,
            action: u.action,
            label: u.label,
            description: u.description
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
            (c) => c.id !== t.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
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
    } catch (c) {
      if (c instanceof Oe)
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
    const o = O(Math.max(0, e.value), e.rate);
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
    return this.runTimelineMutation("添加生成候选", (t) => ln(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => cn(t, e));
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
      (i) => jo(i, e, O(a, t))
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
        const a = t.settings.fps, i = t.tracks.find((P) => P.id === e);
        if (!i)
          throw new Oe(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Oe(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Oe(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Oe(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let P = 0;
          for (const _ of i.clips)
            P = Math.max(
              P,
              _.timelineStart.value + _.sourceRange.duration.value
            );
          c = P;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((_) => {
          const B = _.timelineStart.value, U = B + _.sourceRange.duration.value;
          return B < c + n && U > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (_) => _.id !== e ? _ : {
              ..._,
              clips: _.clips.map((B) => B.timelineStart.value + B.sourceRange.duration.value > c ? {
                ...B,
                timelineStart: O(
                  B.timelineStart.value + n,
                  a
                )
              } : B)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const P of l.tracks)
          for (const _ of P.clips) d.add(_.id);
        const g = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = g, m = 2;
        for (; d.has(u); )
          u = `${g}_${m}`, m += 1;
        const T = {
          id: u,
          name: o.label,
          sourceRange: le(
            O(0, a),
            O(n, a)
          ),
          timelineStart: O(c, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: le(
              O(0, a),
              O(n, a)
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
        return jt(l, e, T);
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
      (o) => Sa(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Pa(o, e)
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
    const a = di.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), c = n?.nodes.find(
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
              (u) => u.id === o && u.kind === "color_grade" ? { ...u, params: a } : u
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
    const n = t ? ui.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((g) => {
            if (g.id !== e) return g;
            const u = { ...g };
            return o === "in" ? n ? u.transitionIn = n : delete u.transitionIn : n ? u.transitionOut = n : delete u.transitionOut, u;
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
    const n = Ra.parse(o), c = Ta(n), l = _a.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((m) => m.id !== e ? m : {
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
    const i = pi.parse(o), n = this.allocateNextRevision();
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
    const i = mi.parse(o), n = this.allocateNextRevision();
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
    const n = hi.parse(o), c = Ma(n), l = gi.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((m) => m.id !== e ? m : {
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
    ), n = this.history.current, c = n.nodeGraphs.find((u) => u.id === e), l = c?.nodes.find((u) => u.id === o && u.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = t !== null && !n.luts.some((u) => u.id === t) ? At.find((u) => u.id === t) : void 0;
    if (t !== null && !n.luts.some((u) => u.id === t) && !d)
      return !1;
    const g = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: g,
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
              (u) => u.id === o ? { ...u, enabled: c } : u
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
    ), c = Ot(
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
    const o = this.getAuthoritativeProject(), t = fi(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = oe[c], d = {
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
    }, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (m) => {
        const T = (m.pendingBotPatches ?? []).filter(
          (B) => B.patchId !== i.patchId
        ), P = (m.botPresence ?? []).filter(
          (B) => B.botId !== g.botId
        ), _ = (m.botActions ?? []).slice(-49);
        return {
          ...m,
          revision: u,
          updatedAt: n,
          pendingBotPatches: [...T, i],
          botPresence: [...P, g],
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
      const P = T instanceof Error ? T.message : String(T);
      return this.lastTimelineError = P, this.emit(), { ok: !1, error: P };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = oe[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, g = this.allocateNextRevision(), u = n.pendingBotPatches ?? [], m = {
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
          liveSyncPhase: u.length > 0 ? "proposals_pending" : "watching",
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
      (c) => bi.parse(c)
    ), a = o ? yi.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((P) => P.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", g = [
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
      apply: (P) => ({
        ...P,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: m,
        updatedAt: n,
        botPresence: g,
        botActions: [...(P.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: T
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: T.map((P) => P.patchId),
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
      schemaVersion: Si,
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
      const T = t.tracks.find((B) => B.id === m.id);
      if (!T) return m;
      const P = new Set(m.clips.map((B) => B.id)), _ = T.clips.filter(
        (B) => !P.has(B.id)
      );
      return _.length === 0 ? m : {
        ...m,
        clips: [...m.clips, ..._]
      };
    }), g = Math.max(e.revision, this.publishedRevision) + 1, u = nt.parse({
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
      apply: () => u
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Pi(this.getAuthoritativeProject(), e);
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
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), c = nt.parse({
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
    }, c = {
      ...t.approvedPlan,
      baseRevision: i
    }, l = _o(n, {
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
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await Ni(a, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return i;
    const n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const u of a.stepFingerprintCache ?? [])
      l.set(u.fingerprintSha256, u);
    for (const u of i.newCacheEntries)
      l.set(u.fingerprintSha256, u);
    const d = (a.pendingNeedsMeCards ?? []).filter(
      (u) => u.planId !== t.planId
    ), g = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: n,
        updatedAt: c,
        permissionMode: i.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...i.newLedgerEntries.map((m) => o?.get(m.stepId) ?? m)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            To(u.costLedger)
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
    ), i = a && e.length === 1 ? $i(t, a, e[0], o) : Di(t, e, o), n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
        (u) => u.conflictId !== l.conflictId
      ),
      l
    ], g = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${l.conflictId})`,
      apply: (u) => ({
        ...u,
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
    const o = this.getAuthoritativeProject(), t = Oi(o, e);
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
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: l,
                sourcePatches: u.sourcePatches.map((m) => ({
                  ...m,
                  expectedRevision: l
                })),
                candidates: u.candidates.map((m) => ({
                  ...m,
                  patchPayload: {
                    ...m.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : u
            ),
            pendingNeedsMeCards: [
              ...(g.pendingNeedsMeCards ?? []).filter(
                (u) => u.conflictId !== e.conflictId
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
    return o.collaborationRoom ? o.collaborationRoom : De(
      e.length > 0 ? e : Ke(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? De(
      Ke(t.defaultResponderBotId),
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
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = De(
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
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const a = e.map((d) => rt.parse(d)), i = this.getCollaborationRoom(o), n = {
      ...i,
      messages: [...i.messages, ...a]
    }, c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    if (t)
      this.history.execute({
        label: "追加协作消息",
        apply: (d) => ({
          ...d,
          revision: c,
          updatedAt: l,
          collaborationRoom: n
        })
      });
    else {
      const d = this.getAuthoritativeProject().id;
      this.history.patchSnapshots((g) => {
        if (g.id !== d) return g;
        const u = g.collaborationRoom ?? De(o, [], g.defaultResponderBotId);
        return {
          ...g,
          updatedAt: l,
          revision: c,
          collaborationRoom: { ...u, messages: [...u.messages, ...a] }
        };
      });
    }
    return this.publishedRevision = c, this.emit(), n;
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
    const c = rt.parse(n), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), g = (u) => {
      const m = u.collaborationRoom;
      return u.id !== a.id || !m?.messages.some((T) => T.messageId === e) ? u : {
        ...u,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...m, messages: m.messages.map((T) => T.messageId === e ? c : T) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(g) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: g }), this.publishedRevision = l, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ke(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = Wo(e.content), i = Dt(a), n = i ? De() : this.getCollaborationRoom(t), c = !i && n.roomMode === "local_builtin_studio", l = ji(n, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), g = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${Mo(`${n.messages.length}:${e.content}:${d}`).slice(0, 10)}`, m = rt.parse({
      messageId: u,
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
      const L = c ? Fi : "消息未发送，请通过 Orca 对话连接发送。", A = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: L,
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
        summaryZh: L
      };
    }
    const T = l.routedToBotIds[0], _ = t.find((L) => L.botId === T)?.displayName ?? "分镜导演", B = Date.now();
    let U, W = "", Y = "ovs.timeline.inspect", N = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const L = this.runDemoCostApprovalScenario();
      Y = "ovs_plan_execution", N = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${L.proposal.totalEstimatedCostUsd.toFixed(2)}`, W = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${L.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const L = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), A = l.slashCommand === "/grade" ? L || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? L || "副歌重拍再卡紧一点" : L || "优化当前片段节奏与画面表现", Q = this.dispatchNaturalLanguageInstruction(A);
      U = Q.patch?.patchId, Y = Q.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", N = Q.summaryZh, W = Q.summaryZh;
    }
    const Z = Math.max(4, Date.now() - B), p = `msg_b_${Mo(`${u}:${T}:${d}`).slice(0, 10)}`, w = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, D = rt.parse({
      messageId: p,
      senderType: "bot",
      senderId: T,
      senderName: _,
      content: l.isOfflineBuiltin ? `本地预览：${W}` : W,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: g,
      ...U ? { linkedProposalId: U } : {},
      turnTrace: {
        turnId: `turn_${p}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${_}」（默认负责人保持不变）${w > 0 ? `，读取 ${w} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${_}」生成本地预览供你确认${w > 0 ? `，已关联 ${w} 个本地文件` : ""}。` : `已路由至默认负责人「${_}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${p}`,
            toolName: Y,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: w,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: Z,
            status: "succeeded",
            outputSummary: N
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
async function bn(I) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = I;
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
      statusMessage: ut(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ut(l)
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
  store: I,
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
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: m = "import-group",
  initialProvisioningMode: T = "safe_bridge_guided",
  initialExistingGroups: P,
  initialPluginProposalsPopoverOpen: _ = !1,
  initialOrcaHostProbe: B = null,
  initialDiscoveredBots: U = null,
  initialRoomMessages: W,
  initialTheme: Y = "dark",
  botClockNowMs: N
} = {}) {
  const Z = k.useMemo(
    () => Ui(o),
    [o]
  ), p = k.useMemo(
    () => I ?? new vn(),
    [I]
  ), w = k.useRef(null), [D, L] = k.useState(
    () => p.getSnapshot()
  ), [A, Q] = k.useState(t), [se, me] = k.useState(Y), [he, ge] = k.useState(
    n
  ), [ye, Me] = k.useState(0), y = Da(w, {
    leftHubActive: Z.embedBotChat,
    rightDrawerOpen: he
  }), [S, G] = k.useState(
    c
  ), [ke, Le] = k.useState(
    l
  ), [Qe, je] = k.useState(!1), [Xe, Fe] = k.useState(
    _
  ), [pt, Ht] = k.useState(
    g
  ), [Jo, ie] = k.useState(null), [es, ce] = k.useState("info"), [ts, Ie] = k.useState(null), [mt, Zt] = k.useState(
    u
  ), [os, ss] = k.useState(m), [fe, ht] = k.useState(T), [Vt, zt] = k.useState(() => P ?? []), [is, Wt] = k.useState(!1), [as, Be] = k.useState(!1), [ns, Ye] = k.useState(null), [rs, ae] = k.useState(null), [ls, de] = k.useState("info"), [cs, gt] = k.useState(!1), [ds, ft] = k.useState(!1), [us, ne] = k.useState(null), [Kt, vt] = k.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [ps, ms] = k.useState(
    null
  );
  k.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && ms(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [hs, gs] = k.useState(null), [qt, Qt] = k.useState({}), ue = k.useRef(/* @__PURE__ */ new Map()), Je = k.useRef(() => {
  }), Ue = k.useRef(null);
  k.useEffect(() => {
    Ue.current = D.project.id;
    const s = ue.current;
    return () => {
      Ue.current = null, s.clear(), ue.current = /* @__PURE__ */ new Map();
    };
  }, [D.project.id, p]);
  const [fs, vs] = k.useState([]), [K, et] = k.useState(
    () => U && U.length > 0 ? U : Ke(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [bs, Xt] = k.useState(
    void 0
  ), [bt, Yt] = k.useState(
    a
  ), [Ge, tt] = k.useState(
    i
  ), [ys, ks] = k.useState(null), [Is, Ss] = k.useState("otio"), [Jt, Ps] = k.useState(!1), [re, te] = k.useState(
    d
  ), [Cs, xs] = k.useState(50), [Se, pe] = k.useState(null), [He, Pe] = k.useState(null), [yt, ot] = k.useState(!1), [kt, eo] = k.useState(!1), [to, oo] = k.useState(!1), [Rs, It] = k.useState({}), [so, io] = k.useState(), Ee = k.useRef(!1);
  k.useEffect(() => {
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
  const [Ts, ao] = k.useState(!1), [_s, $] = k.useState(null), [Ms, z] = k.useState(null), [Ze, Ce] = k.useState(
    B
  ), [no, ve] = k.useState(!1), [q, xe] = k.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Bs, Es] = k.useState(null), [As, Ae] = k.useState(null), [ws, st] = k.useState(!1), [Ns, Re] = k.useState(
    null
  );
  k.useEffect(() => (L(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    L(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && xe((h) => h === r ? h : r);
  })), [p]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((f) => {
      p.mergeExternalProjectDocument(f);
    }), h = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && xe(f.filePath), f.project ? (p.mergeExternalProjectDocument(f.project), Ae(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`)) : f.error && p.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      });
    }), v = e.onThemeChange((f) => {
      me(f);
    });
    return e.discoverStudioBots && !U ? (ve(!0), e.discoverStudioBots({ activeProjectPath: q }).then((f) => {
      if (!s) return;
      const b = Array.isArray(f?.discoveredBots) ? f.discoveredBots : [];
      Ce(f), et(b), Xt(f?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!f?.runtimeReachable,
        connectedBotNames: b.filter(Bo).map((C) => C.botId)
      }), p.syncDiscoveredStudioBots(b);
    }).catch(() => {
      s && Ce(Nt);
    }).finally(() => {
      s && ve(!1);
    })) : e.probeOrcaHost && !B && (ve(!0), e.probeOrcaHost().then((f) => {
      s && (Ce(f), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }));
    }).catch(() => {
      s && Ce(Nt);
    }).finally(() => {
      s && ve(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      s && (Es(f), f.boundProjectPath && xe(f.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), h?.(), v();
    };
  }, [e, p, B]), k.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const h = r.target;
      h && (h.tagName === "INPUT" || h.tagName === "TEXTAREA" || h.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? p.redo() : p.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), k.useEffect(() => {
    if (typeof window > "u" || y.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', h = (C) => {
      if (!C || typeof HTMLElement > "u" || !(C instanceof HTMLElement)) return !1;
      const M = C.tagName;
      return M === "INPUT" || M === "TEXTAREA" || M === "SELECT" || C.isContentEditable ? !0 : !!C.closest?.('[contenteditable="true"]');
    }, v = (C) => {
      if (!C || typeof Element > "u" || !(C instanceof Element)) return !1;
      if (C.closest?.(s))
        return !0;
      try {
        if (C.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, f = () => {
      if (typeof document > "u") return !1;
      const C = w.current ? [w.current, document] : [document];
      for (const M of C) {
        if (M.querySelector(r))
          return !0;
        try {
          if (M.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, b = (C) => {
      C.key === "Escape" && (C.defaultPrevented || bt || Ge || pt || mt || S || ke || Qe || Xe || h(C.target) || v(C.target) || typeof document < "u" && (h(document.activeElement) || v(document.activeElement)) || f() || (C.preventDefault(), y.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", b, !1), () => window.removeEventListener("keydown", b, !1);
  }, [
    y.expandedZone,
    y.restoreExpandedZone,
    bt,
    Ge,
    pt,
    mt,
    S,
    ke,
    Qe,
    Xe
  ]), k.useEffect(() => {
    if (!yt) return;
    const s = D.project.settings.fps, r = Oa(D.project, 15), h = setInterval(() => {
      const v = p.getSnapshot().project.playhead.value, f = v + 2 >= r ? 0 : v + 2;
      p.scrubPlayhead(O(f, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(h);
  }, [yt, D.project.settings.fps, p]);
  const { project: x } = D, be = qe(x), St = be?.id === so?.clipId ? be?.takes.find((s) => s.id === so?.takeId) : void 0, $s = be && St ? { ...be, mediaRef: St.mediaRef } : be, ro = x.nodeGraphs.find((s) => s.id === be?.nodeGraphId) ?? x.nodeGraphs[0] ?? null, Ve = x.pendingBotPatches ?? [], lo = async (s) => {
    if (!(to || !e?.importMediaFiles)) {
      oo(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || p.getSnapshot().project.id !== x.id) return;
        if (p.importMediaFiles(r)) {
          It((v) => ({ ...v, ...Object.fromEntries(r.map((f) => [f.filePath, f.playbackUrl])) }));
          const h = qe(p.getSnapshot().project);
          h && p.scrubPlayhead(h.timelineStart), $(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        z(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        oo(!1);
      }
    }
  }, co = (s, r) => {
    const h = s.takeCandidates ?? [];
    p.addFalTakeCandidates(h, r), It((v) => ({
      ...v,
      ...Object.fromEntries(h.flatMap((f) => {
        const b = s.playbackUrls?.[f.id];
        return b ? [[f.mediaRef.uri, b]] : [];
      }))
    }));
  }, Ds = async (s) => {
    if (!kt || !e?.falRunQueue || Ee.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Ee.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && p.getSnapshot().project.id === s.projectId && (r.ledgerEntry && p.recordExternalGenerationCost(r.ledgerEntry), co(r, s.durationSec ?? 5)), r;
    } finally {
      Ee.current = !1;
    }
  }, Os = async () => {
    if (Ee.current) return;
    const r = p.getSnapshot().activeExecutionPlan?.steps.some((C) => C.enabledByUser && !C.cacheHit && C.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !kt || !r) {
      const C = await p.executeActivePlanDemo();
      C && $(`离线演示 · ${C.messageZh}`);
      return;
    }
    const h = x.modelPoolConfig ?? $t, v = qi(h.customFalEndpoints).filter((C) => C.modality === "video" && h.enabledModelIds.includes(C.modelId));
    Ee.current = !0;
    const f = [];
    let b = "";
    try {
      $("正在生成真实候选镜头…");
      const C = await p.executeActivePlanWithFal(async (M, R) => {
        const E = v.find((X) => X.modelId === M.providerId) ?? v.find((X) => X.category === "text-to-video");
        if (!E)
          return b = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: b } };
        const j = Math.min(45, Math.max(2, R?.clipDurationSec ?? 5)), F = R?.params, J = await e.falRunQueue({
          projectId: x.id,
          clipId: M.targetClipIds[0] ?? "new-shot",
          prompt: R?.prompt || M.labelZh,
          endpointIds: [E.modelId],
          durationSec: j,
          resolution: "480p",
          confirmedMaxCostUsd: M.estimatedCostUsd,
          startImageUrl: typeof F?.startImageUrl == "string" ? F.startImageUrl : void 0,
          videoUrl: typeof F?.videoUrl == "string" ? F.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return J.ok ? f.push({ result: J, durationSec: j }) : b = J.messageZh, {
          ledger: J.ledgerEntry,
          result: {
            ok: J.ok,
            actualCostUsd: J.settledCostUsd,
            outputUri: J.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: J.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== x.id) return;
      for (const M of f) co(M.result, M.durationSec);
      $(b || C?.messageZh || "生成任务未完成。");
    } catch (C) {
      z(C instanceof Error ? C.message : "无法执行生成计划。");
    } finally {
      Ee.current = !1;
    }
  }, Te = x.pendingNeedsMeCards ?? [], uo = x.conflictSessions ?? [], po = x.conflictAuditLog ?? [], ze = x.botPresence ?? [], Ls = x.botActions ?? [], [js, mo] = k.useState(
    () => N ?? Date.now()
  ), Pt = N ?? js;
  k.useEffect(() => {
    if (N !== void 0 || ze.length === 0) return;
    mo(Date.now());
    const s = setInterval(() => {
      mo(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [N, ze]);
  const Fs = ze.filter(
    (s) => La(s, Pt)
  ).length, Ct = He?.patch ?? (Se ? Ve.find((s) => s.patchId === Se) : Ve.find((s) => !!s.gradeParams)) ?? null;
  k.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Te)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Te]);
  const ho = k.useMemo(() => {
    const s = x.collaborationRoom ?? De(
      K,
      W ?? [],
      x.defaultResponderBotId
    );
    return s.messages.length === 0 && W && W.length > 0 ? { ...s, messages: [...W] } : s;
  }, [
    x.collaborationRoom,
    x.defaultResponderBotId,
    K,
    W
  ]), _e = ho.defaultResponderBotId ?? x.defaultResponderBotId ?? K.find((s) => s.isDefaultLead)?.botId ?? K[0]?.botId ?? null, Us = K.find((s) => s.botId === _e) ?? null, ee = k.useMemo(
    () => K.filter(Bo),
    [K]
  );
  k.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = ue.current;
    let h = !1, v = !1, f, b = 1 / 0;
    const C = (E, j) => {
      const { turnTag: F, botName: J } = E.target, X = j.status === "working";
      j.status === "done" ? r.delete(`msg_orca_${F}`) : X || (E.blocked = !0);
      const H = j.activitySteps, $e = H?.map((at) => at.kind === "tool" && at.state === "running").lastIndexOf(!0) ?? -1, it = j.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : $e >= 0 ? `正在运行：${H?.[$e]?.label}（第 ${$e + 1} 步）` : `正在思考下一步…${H?.length ? `（已记录 ${H.length} 步）` : ""}`;
      p.updateCollaborationMessageTurnState(`msg_orca_${F}`, X ? "working" : j.status === "done" ? "done" : "blocked", {
        recordHistory: !1,
        content: X ? j.interimText : j.status === "done" ? j.replyText || `「${J}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : `无法获取「${J}」的回复：${j.error ?? "Orca 对话未完成。"}`,
        trace: {
          ...H ? { activitySteps: H } : {},
          thinkingSummary: X ? it : void 0,
          agentStatusDetail: j.agentStatusDetail ?? (X ? "thinking" : j.status),
          completedAtMs: X ? void 0 : Date.now()
        },
        toolCalls: X && !H && !j.toolCalls.length ? void 0 : j.toolCalls.map(({ name: at, state: Mt }, ei) => ({
          callId: `${F}_${ei}`,
          toolName: at,
          argsPreview: "",
          outputSummary: Mt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Mt) ? "failed" : /done|success|complete|finish/i.test(Mt) ? "succeeded" : X ? "running" : "interrupted"
        }))
      });
    }, M = (E) => {
      if (h || v || ![...r.values()].some((F) => !F.blocked)) return;
      const j = Date.now() + E;
      j >= b || (clearTimeout(f), b = j, f = setTimeout(() => {
        b = 1 / 0, R();
      }, E));
    }, R = async () => {
      if (!(v || h)) {
        v = !0;
        try {
          const E = [...r.values()].filter((F) => F.blocked ? !1 : Date.now() < F.expiresAt ? !0 : (C(F, { ...F.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }), !1)), j = (F) => r.has(`msg_orca_${F.turnTag}`);
          for (let F = 0; F < E.length && !h; F += 5) {
            const J = E.slice(F, F + 5).filter(({ target: H }) => j(H));
            if (!J.length) continue;
            const X = await s.call(e, { targets: J.map(({ target: H }) => H) }).catch((H) => ({
              ok: !1,
              error: H instanceof Error ? H.message : String(H)
            }));
            if (h || Ue.current !== x.id) return;
            for (const H of J) {
              if (!j(H.target)) continue;
              const $e = X.ok ? X.replies.find((it) => it.requestId === H.target.requestId && it.botId === H.target.botId) : void 0;
              $e ? (H.failures = 0, C(H, $e)) : ++H.failures >= 3 && C(H, {
                ...H.target,
                status: "failed",
                toolCalls: [],
                error: X.ok ? "Orca 未返回对应回执。" : X.error
              });
            }
          }
        } finally {
          v = !1, M(1e3);
        }
      }
    };
    return Je.current = M, M(500), () => {
      h = !0, clearTimeout(f), Je.current = () => {
      };
    };
  }, [e, x.id, p]);
  const Gs = k.useMemo(
    () => Hi({
      roomMode: ee.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ze?.runtimeReachable,
      linkedBotCount: ee.length
    }),
    [ee.length, Ze?.runtimeReachable]
  );
  k.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: q,
      activeProjectRevision: x.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: _e,
      linkedStudioBots: ee.map((s) => s.botId),
      permissionMode: x.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Te.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    q,
    x.revision,
    o,
    _e,
    ee,
    x.permissionMode,
    Te
  ]);
  const we = () => {
    if (e?.discoverStudioBots) {
      ve(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: q
      }).then((s) => {
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Ce(s), et(r), Xt(s?.probeDurationMs), p.syncDiscoveredStudioBots(r), ie(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ve(!1);
      });
      return;
    }
    Tt();
  }, Hs = (s, r, h) => {
    const f = K.find((b) => b.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: f,
        projectPath: q,
        action: r,
        attachVideoStudioMcp: h
      }).then((b) => {
        Ie(null), ce(b.ok ? "success" : "error"), ie(b.messageZh), b.ok && we();
      });
      return;
    }
    et(
      (b) => b.map((C) => {
        if (C.botId !== s) return C;
        const M = r === "bind", R = M && (C.signals.hasVideoStudioMcp || !!h);
        return {
          ...C,
          linkState: M ? R ? "linked_ready" : "needs_mcp_setup" : C.signals.hasVideoStudioMcp || C.signals.installedOvsSkills.length > 0 || C.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...C.signals,
            hasVideoStudioMcp: R,
            explicitProjectBinding: M
          }
        };
      })
    ), Ie(null), ce("success"), ie(
      r === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, go = () => {
    const s = K.filter(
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
      sourceMode: fe,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(v)
    }), h.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: fe,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: h.map(v)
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
    P || zt(go());
  }, xt = (s) => {
    ss(s), ne(null), ae(null), Zt(!0), fo();
  }, Zs = (s) => {
    if (ne(null), e?.importOrcaGroupToProject) {
      Be(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: q
      }).then((R) => {
        Ye(R), vt(R.groupName), de("success"), ae(
          R.messageZh ?? `已成功接入并绑定团队「${R.groupName}」。`
        ), R.defaultResponderBotId && p.setDefaultResponderBotId(R.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: R.linkedBotIds
        }), we();
      }).catch((R) => {
        ne(
          R instanceof Error ? R.message : "接入团队失败"
        );
      }).finally(() => {
        Be(!1);
      });
      return;
    }
    const r = Vt.find((R) => R.groupId === s.groupId), h = [
      ...r?.members ?? [],
      ...K.filter((R) => R.origin === "orca_real_bot").map((R) => ({
        botId: R.botId,
        displayName: R.displayName,
        agent: R.agent,
        specialtySummary: R.specialtySummary,
        hasVideoStudioMcp: R.signals.hasVideoStudioMcp,
        installedOvsSkills: [...R.signals.installedOvsSkills],
        soulCapabilityTag: R.signals.soulCapabilityTag,
        paused: R.paused,
        linkState: R.linkState,
        ...R.hostLabel !== void 0 ? { hostLabel: R.hostLabel } : {},
        ...R.isRemoteHost !== void 0 ? { isRemoteHost: R.isRemoteHost } : {},
        ...R.server !== void 0 ? { server: R.server } : {}
      }))
    ], v = new Map(h.map((R) => [R.botId, R])), f = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((R) => v.get(R)).filter((R) => !!R) : r?.members ?? [];
    if (f.length === 0) {
      ne("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const b = f.find((R) => R.botId === s.defaultResponderBotId) ?? f[0], C = s.groupName ?? r?.name ?? "Orca 协作群", M = f.map((R) => R.displayName);
    vt(C), b && p.setDefaultResponderBotId(b.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((R) => R.botId)
    }), Ye({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: fe,
      groupName: C,
      linkedBotIds: f.map((R) => R.botId),
      defaultResponderBotId: b?.botId ?? null,
      memberStatuses: f.map((R, E) => ({
        roleKey: `group-member-${E + 1}`,
        requestedName: R.displayName,
        displayName: R.displayName,
        botId: R.botId,
        state: R.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: R.botId === b?.botId,
        hasVideoStudioMcp: R.hasVideoStudioMcp
      })),
      ...fe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ao(
          C,
          M,
          q
        )
      } : {},
      messageZh: `已接入团队「${C}」（共 ${f.length} 位成员：${M.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    }), de("success"), ae(
      `已接入团队「${C}」（共 ${f.length} 位成员：${M.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    );
  }, vo = async (s) => {
    Ye(s), ht(s.modeUsed), vt(s.groupName);
    const r = s.linkedBotIds.length, h = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || h) {
      gt(!1), de("success"), ae(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && we();
      return;
    }
    const v = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (v ? await Ne(v) : !1) ? (gt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (de("info"), ae(
      s.targetHintZh ?? s.messageZh ?? lt
    )) : (de("warning"), ae(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (de("info"), ae(
      s.targetHintZh ?? s.messageZh ?? lt
    ))) : (gt(!0), de("warning"), ae(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && we();
  }, Vs = (s) => {
    if (ne(null), e?.provisionTeamFromTemplate) {
      Be(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: q
      }).then((E) => vo(E)).catch((E) => {
        ne(
          E instanceof Error ? E.message : "生成建队指令失败"
        );
      }).finally(() => {
        Be(!1);
      });
      return;
    }
    const r = zi(s.templateId);
    if (!r) return;
    const h = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((E) => s.selectedRoleKeys.includes(E.roleKey)) : r.members, v = s.groupName?.trim() || r.defaultGroupName, f = h.map((E, j) => {
      const F = s.memberNameOverrides?.[E.roleKey]?.trim() || E.defaultName;
      return {
        roleKey: E.roleKey,
        requestedName: F,
        displayName: F,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? E.roleKey === s.defaultLeadRoleKey : j === 0,
        hasVideoStudioMcp: !1
      };
    }), b = h.map((E, j) => ({
      name: s.memberNameOverrides?.[E.roleKey]?.trim() || E.defaultName,
      purpose: E.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? E.roleKey === s.defaultLeadRoleKey : j === 0
    })), C = Wi({
      groupName: v,
      members: b,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), M = b.map(
      (E) => Ki({
        name: E.name,
        purpose: E.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), R = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: C,
      targetHintZh: lt,
      offerCommands: M,
      modeUsed: fe,
      groupName: v,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...fe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ao(
          v,
          f.map((E) => E.displayName),
          q
        )
      } : {},
      messageZh: lt
    };
    vo(R);
  }, zs = (s) => {
    if (ne(null), e?.refreshTemplateProvisioningStatus) {
      Be(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: q
      }).then((r) => {
        Ye(r), ht(r.modeUsed);
        const h = r.memberStatuses.filter(
          (v) => v.state === "ready_linked"
        ).length;
        de(h > 0 ? "success" : "info"), ae(
          r.messageZh ?? `已刷新：当前已就绪 ${h} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && we();
      }).catch((r) => {
        ne(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Be(!1);
      });
      return;
    }
    de("info"), ae(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Ws = (s, r) => {
    const h = async (v) => {
      if (!v.ok) {
        Ie(v.botPromptText || null), ce("error"), ie(v.messageZh);
        return;
      }
      if (v.cardPoppedInOrca === !0) {
        ft(!1), Ie(null), ce("success"), ie(v.messageZh);
        return;
      }
      if (Ie(v.botPromptText), !await Ne(v.botPromptText)) {
        ft(!0), ce("warning"), ie(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (ft(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ce("warning"), ie(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ce("info"), ie(v.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((v) => h(v)).catch((v) => {
        Ie(null), ce("error"), ie(
          v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const v = Zi({ name: s, purpose: r }), f = Vi(s);
      h({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: v,
        targetHintZh: f,
        messageZh: f
      });
    } catch (v) {
      Ie(null), ce("error"), ie(
        v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, bo = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: ee.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: ee.map((h) => h.botId)
    }), et(
      (h) => h.map((v) => ({ ...v, isDefaultLead: v.botId === s }))
    );
    const r = K.find((h) => h.botId === s);
    $(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Rt = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: q ?? x.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const h = await e.openOrcaApp();
        r = h.ok ? "已打开 Orca 桌面端。" : h.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (h) {
      r = `无法打开 Orca：${h instanceof Error ? h.message : String(h)}`;
    }
    return gs(r), r;
  }, yo = async (s, r) => {
    Qt(({ [s]: v, ...f }) => f);
    let h;
    try {
      const v = x.tracks.flatMap((C) => C.clips), f = ue.current, b = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: x.name.slice(0, 256),
          width: x.settings.width,
          height: x.settings.height,
          fps: x.settings.fps,
          clipCount: v.length,
          durationSec: v.reduce((C, M) => Math.max(
            C,
            Eo(M.timelineStart) + Eo(M.sourceRange.duration)
          ), 0),
          defaultResponderBotId: _e ?? void 0
        }
      });
      if (Ue.current !== x.id || ue.current !== f) return;
      if (b?.dispatchedTargets?.length) {
        const C = Date.now() + 6e5;
        for (const M of b.dispatchedTargets)
          ue.current.set(`msg_orca_${M.turnTag}`, { target: M, expiresAt: C, failures: 0, blocked: !1 });
        p.appendCollaborationMessages(b.dispatchedTargets.map((M) => ({
          messageId: `msg_orca_${M.turnTag}`,
          senderType: "bot",
          senderId: M.botId,
          senderName: M.botName,
          content: `已发送给「${M.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [M.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: M.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: M.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: M.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), K, !1), Je.current(500);
      }
      b?.failedTargets?.length ? h = { error: b.error || b.messageZh, botIds: b.failedTargets.map(({ botId: C }) => C) } : !b?.ok || !b.messageId ? h = { error: b?.error ?? b?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : b.dispatchedTargets?.length || (h = { messageId: b.messageId });
    } catch (v) {
      h = { error: v instanceof Error ? v.message : String(v), botIds: r.explicitMentions };
    }
    if (h && Ue.current === x.id) {
      const v = h;
      Qt((f) => ({ ...f, [s]: v }));
    }
  }, ko = async (s) => {
    z(null);
    const r = Wo(s.content);
    if (r === "/handoff-orca") {
      await Rt();
      return;
    }
    if (!Dt(r) && ee.length > 0) {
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
    const h = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Ke(_e)
    );
    if (!h.ok) {
      z(h.messageZh);
      return;
    }
    Dt(r) && $(h.summaryZh), h.linkedPatchId && pe(h.linkedPatchId);
  }, Tt = () => {
    if (!e?.probeOrcaHost) {
      Ce(Nt);
      return;
    }
    ve(!0), e.probeOrcaHost().then((s) => {
      Ce(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ve(!1);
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
      return r.ok && r.filePath ? (xe(r.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), Ae(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((h) => {
        p.setGitHubBinding(h);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, qs = async () => {
    st(!0), Re(null);
    try {
      const s = await _t();
      if (!s)
        return Re(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return Re(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Re(ut(s)), null;
    } finally {
      st(!1);
    }
  }, Io = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), xe(s.filePath), Ae(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        p.setGitHubBinding(r);
      }));
    });
  }, Qs = () => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, q).then((s) => {
      s.ok && s.filePath && (xe(s.filePath), Ae(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, Xs = (s) => {
    ao(!0), z(null), p.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const h = (/* @__PURE__ */ new Date()).toISOString(), v = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: oe["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: h
      };
      p.appendCollaborationMessages([v], K), $(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && pe(r.patchIds[0]);
    }).finally(() => {
      ao(!1);
    });
  }, Ys = (s, r) => {
    st(!0), Re(null), bn({
      action: s,
      options: r,
      store: p,
      hostAdapter: e,
      boundProjectPath: q,
      bindProject: _t
    }).then((h) => {
      Re(h.statusMessage);
    }).catch((h) => {
      Re(ut(h));
    }).finally(() => {
      st(!1);
    });
  }, So = (s) => {
    z(null);
    const r = p.acceptBotPatch(s);
    if (!r.ok) {
      z(r.error ?? "采纳提案失败");
      return;
    }
    Se === s && pe(null), $("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, We = (s, r, h) => {
    if (z(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const v = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, f = p.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: p.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: v
      });
      f.ok ? (Pe(null), $(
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
        const b = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, C = p.approveExecutionPlan({
          plan: f,
          action: r.actionType,
          ...h ? { stepOverrides: h } : {},
          ...b !== void 0 ? { raisedRunCostCapUsd: b } : {}
        });
        if (!C.ok) {
          z(C.messageZh);
          return;
        }
        if (C.cancelled) {
          $(C.messageZh);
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
  }, Po = (s, r) => {
    const h = r.trim();
    if (!h) return;
    if (h.includes("本地") || h.includes("免费") || h.includes("0")) {
      const f = s.options.find((b) => b.actionType === "downgrade_local");
      if (f) {
        We(s, f);
        return;
      }
    }
    if (h.includes("取消") || h.includes("停止") || h.includes("保留")) {
      const f = s.options.find((b) => b.actionType === "cancel");
      if (f) {
        We(s, f);
        return;
      }
    }
    const v = s.options.find((f) => f.recommended) ?? s.options[0];
    v && (We(s, v), $(`已收到自由回复「${h}」，按推荐路径继续执行。`));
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
    let h = r?.overlayAssets;
    if (s === "local-render" && !h && e?.captureOverlayAssets) {
      const f = p.getSnapshot().project, b = p.exportProvider.createDefaultLocalRenderSpec(f, r?.localRender);
      h = await e.captureOverlayAssets(f, b, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...r, overlayAssets: h });
    const v = p.getSnapshot().lastExportPreview;
    if (e && v) {
      const f = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${v.fileName}.txt` : v.fileName,
        mimeType: v.mimeType,
        ...f ? { bytes: f.encode(v.content) } : {}
      });
    }
  }, Ne = async (s) => {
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
      style: y.layoutStyle,
      "data-theme": se,
      "data-locale": A,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(Z.embedBotChat),
      "data-resizing": String(y.isResizing),
      "data-expanded-zone": y.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ V.jsx(
          ja,
          {
            projectName: x.name,
            locale: A,
            carrierMode: o,
            linkedGroupLabel: Kt ?? (ee.length > 0 ? `Orca 协作群 · ${ee.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Us?.displayName ?? null,
            splitCompareOpen: re,
            pluginProposalsOpen: Xe,
            orcaConnection: x.orcaConnection,
            orcaHostProbe: Ze,
            activeBotCount: Fs,
            pendingProposalCount: Ve.length,
            pendingNeedsMeCount: Te.length,
            githubBinding: x.githubBinding,
            orcaPopoverOpen: S,
            githubPopoverOpen: ke,
            systemPopoverOpen: Qe,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              je(!1), Fe(!1), G((s) => !s);
            },
            onToggleGitHubPopover: () => {
              je(!1), Fe(!1), Le((s) => !s);
            },
            onToggleSplitCompare: () => te((s) => !s),
            onTogglePluginProposals: () => {
              je(!1), Fe((s) => !s);
            },
            onOpenExportModal: () => {
              Ss("otio"), Yt(!0);
            },
            onToggleLocale: () => Q((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              G(!1), Le(!1), Fe(!1), je((s) => !s);
            }
          }
        ),
        !Z.embedBotChat && /* @__PURE__ */ V.jsx(
          Fa,
          {
            open: Xe,
            locale: A,
            pendingPatches: Ve,
            pendingNeedsMeCards: Te,
            activeExecutionPlan: D.activeExecutionPlan,
            conflictSessions: uo,
            autoApprovePolicy: x.autoApprovePolicy,
            conflictAuditLog: po,
            rolledBackAuditIds: x.rolledBackAuditIds ?? [],
            activeComparePatchId: re ? Ct?.patchId ?? null : null,
            activeCompareCandidateId: re ? He?.candidateId ?? null : null,
            onClose: () => Fe(!1),
            onAcceptPatch: So,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), Se === s && pe(null);
            },
            onToggleComparePatch: (s) => {
              Pe(null), re && Se === s ? te(!1) : (pe(s), te(!0));
            },
            onSelectNeedsMeOption: We,
            onFreeformNeedsMeReply: Po,
            onToggleSplitCompareCandidate: (s, r) => {
              re && He?.candidateId === s ? (te(!1), Pe(null)) : (pe(null), Pe({ candidateId: s, patch: r }), te(!0));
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
            open: S,
            locale: A,
            projectName: x.name,
            orcaHostProbe: Ze,
            orcaConnection: x.orcaConnection,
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
            onCopyText: Ne
          }
        ),
        /* @__PURE__ */ V.jsx(
          Ga,
          {
            open: ke,
            locale: A,
            githubBinding: x.githubBinding,
            boundProjectPath: q,
            busy: ws,
            statusMessage: Ns,
            onClose: () => Le(!1),
            onBindProject: e?.bindAndWatchProjectFile ? qs : void 0,
            onRunAction: Ys
          }
        ),
        /* @__PURE__ */ V.jsx(
          Ha,
          {
            open: Qe,
            locale: A,
            revision: x.revision,
            invariantsValid: D.invariants.valid,
            boundProjectPath: q,
            diagnostics: Bs,
            statusNote: As,
            onClose: () => je(!1),
            onOpenProjectFile: e?.openProjectFile ? Io : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                ot(!1), io(void 0), It({}), te(!1), $(null), z(null), xe(null), Ae("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                Ae(s instanceof Error ? s.message : String(s));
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
                  locale: A,
                  demoBusy: Ts,
                  demoStatusMessage: _s,
                  pendingPatches: Ve,
                  takeProposals: D.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: re ? Ct?.patchId ?? null : null,
                  activeCompareCandidateId: re ? He?.candidateId ?? null : null,
                  guardrailMessage: Ms,
                  permissionMode: x.permissionMode,
                  budgetGuard: x.budgetGuard,
                  costLedger: x.costLedger,
                  activeExecutionPlan: D.activeExecutionPlan,
                  pendingNeedsMeCards: Te,
                  conflictSessions: uo,
                  autoApprovePolicy: x.autoApprovePolicy,
                  conflictAuditLog: po,
                  rolledBackAuditIds: x.rolledBackAuditIds,
                  roomTitle: Kt,
                  roomMode: ee.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ze?.runtimeReachable,
                  discoveredBots: K,
                  defaultResponderBotId: _e,
                  roomMessages: ho.messages,
                  harnessManifest: Gs,
                  continueInOrcaNote: hs,
                  orcaDispatchFeedback: qt,
                  queuedFollowUps: fs,
                  nativeFollowUp: ee.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: bo,
                  onOpenManageBotsDrawer: () => Ht(!0),
                  onOpenImportOrcaGroupWizard: () => xt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => xt("create-template"),
                  onContinueInOrca: Rt,
                  canRetryOrcaReply: (s) => !!ue.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = ue.current.get(s);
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
                    const r = ue.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), $(r ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    vs((r) => [...r, s]), $(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Xs,
                  onSendInstruction: (s) => void ko({ content: s }),
                  onAcceptPatch: So,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), Se === s && pe(null);
                  },
                  onToggleComparePatch: (s) => {
                    Pe(null), re && Se === s ? te(!1) : (pe(s), te(!0));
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
                    const h = x.budgetGuard?.cycleCostCapUsd ?? 20, v = Math.max(h, r);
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
                  onFreeformNeedsMeReply: Po,
                  onToggleSplitCompareCandidate: (s, r) => {
                    re && He?.candidateId === s ? (te(!1), Pe(null)) : (pe(null), Pe({ candidateId: s, patch: r }), te(!0));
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
                    ).length, h = s.reduce(
                      (v, f) => v + f.estimatedCostUsd,
                      0
                    );
                    $(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${h.toFixed(2)}）。${s.some((v) => v.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              Z.embedBotChat && y.expandedZone === "none" && /* @__PURE__ */ V.jsx(
                wt,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: A === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: y.leftHubWidth,
                  min: y.bounds.leftMin,
                  max: y.bounds.leftMax,
                  onResizeStart: () => y.setIsResizing(!0),
                  onResize: y.setLeftHubWidth,
                  onResizeEnd: () => y.setIsResizing(!1),
                  onReset: y.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ V.jsx(
                Va,
                {
                  locale: A,
                  project: x,
                  activeClip: $s,
                  auditioning: !!St,
                  activeGraph: ro,
                  playbackUrls: Rs,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: q,
                  luts: x.luts,
                  playhead: x.playhead,
                  isPlaying: yt,
                  canUndo: D.canUndo,
                  canRedo: D.canRedo,
                  cursorsHidden: Jt,
                  splitCompareOpen: re,
                  splitPositionPct: Cs,
                  comparePatch: Ct,
                  isExpanded: y.expandedZone === "preview",
                  onToggleExpand: y.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void lo(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Io : void 0,
                  onGenerateFirstShot: () => {
                    y.restoreExpandedZone(), ge(!0), Me((s) => s + 1);
                  },
                  onTogglePlay: () => ot((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Ps((s) => !s),
                  onToggleSplitCompare: () => te((s) => !s),
                  onChangeSplitPosition: xs
                }
              ),
              he && y.expandedZone === "none" && /* @__PURE__ */ V.jsx(
                wt,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: A === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: y.rightDrawerWidth,
                  min: y.bounds.rightMin,
                  max: y.bounds.rightMax,
                  onResizeStart: () => y.setIsResizing(!0),
                  onResize: y.setRightDrawerWidth,
                  onResizeEnd: () => y.setIsResizing(!1),
                  onReset: y.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ V.jsx(
                za,
                {
                  generationCard: /* @__PURE__ */ V.jsx(
                    Wa,
                    {
                      project: x,
                      clip: be,
                      focusPrompt: ye,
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
                        const h = qe(p.getSnapshot().project);
                        h && p.scrubPlayhead(h.timelineStart);
                      },
                      openSettings: () => tt(!0)
                    }
                  ),
                  locale: A,
                  connectedMemberCount: ee.filter((s) => !s.paused).length,
                  open: he,
                  project: x,
                  activeClip: be,
                  activeGraph: ro,
                  luts: x.luts,
                  onToggleOpen: () => ge((s) => !s),
                  onUpdateColorGrade: (s, r, h) => p.updateColorGrade(s, r, h),
                  onUpdateLut3d: (s, r, h, v) => p.updateLut3d(s, r, h, v),
                  onUpdateAudioMix: (s, r, h) => {
                    const v = x.tracks.filter((f) => f.kind === "audio").map((f) => f.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: h,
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
                  onSetClipTransition: (s, r, h) => {
                    p.setClipTransition(s, r, h);
                  },
                  onApplyCommercialMotion: (s, r, h) => {
                    p.applyCommercialMotionTemplate(s, r, h);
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
                  onApplyProgrammaticMotion: (s, r, h) => {
                    p.applyProgrammaticMotionTemplate(s, r, h);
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
                  onUpdateSubtitleCue: (s, r, h) => {
                    p.upsertSubtitleCue(s, r, h);
                  }
                }
              )
            ]
          }
        ),
        y.expandedZone === "none" && /* @__PURE__ */ V.jsx(
          wt,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: A === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: y.timelineHeight,
            min: y.bounds.timelineMin,
            max: y.bounds.timelineMax,
            onResizeStart: () => y.setIsResizing(!0),
            onResize: y.setTimelineHeight,
            onResizeEnd: () => y.setIsResizing(!1),
            onReset: y.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ V.jsx(
          Ka,
          {
            onImportMedia: e?.importMediaFiles ? () => void lo() : void 0,
            importingMedia: to,
            locale: A,
            project: x,
            tracks: x.tracks,
            playhead: x.playhead,
            selectedClipId: x.selectedClipId ?? null,
            botPresence: ze,
            botActions: Ls,
            canUndo: D.canUndo,
            canRedo: D.canRedo,
            lastTimelineError: D.lastTimelineError,
            nowMs: Pt,
            trackDensity: y.trackDensity,
            onChangeTrackDensity: y.setTrackDensity,
            isExpanded: y.expandedZone === "timeline",
            onToggleExpand: y.toggleExpandTimeline,
            onSelectClip: (s) => p.selectClip(s),
            onScrubPlayhead: (s) => p.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => p.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => p.splitClipAtFrame(s, r),
            onMoveClip: (s, r, h) => p.moveClip(s, r, h),
            onTrimClip: (s, r, h) => p.trimClip(s, r, h),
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
            onUpsertSubtitleCue: (s, r, h) => {
              p.upsertSubtitleCue(s, r, h);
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
            nowMs: Pt
          }
        ),
        /* @__PURE__ */ V.jsx(
          Qa,
          {
            hostAdapter: e,
            project: x,
            open: bt,
            initialFormat: Is,
            manifests: x.exportManifests,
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
            locale: A,
            modelPoolConfig: x.modelPoolConfig,
            budgetGuard: x.budgetGuard,
            costLedger: x.costLedger,
            cycleSpentUsd: x.cycleSpentUsd,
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
            onCopyText: Ne,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        Z.embedBotChat && /* @__PURE__ */ V.jsx(
          Ya,
          {
            open: pt,
            locale: A,
            discoveredBots: K,
            defaultResponderBotId: _e,
            probeDurationMs: bs,
            refreshing: no,
            statusMessage: Jo,
            statusTone: es,
            handoffPromptText: ts,
            autoExpandPrompt: ds,
            onClose: () => Ht(!1),
            onRefresh: we,
            onAuthorizeBot: Hs,
            onSetDefaultLead: bo,
            onProposeNewBot: Ws,
            onCopyPrompt: Ne
          }
        ),
        Z.embedBotChat && /* @__PURE__ */ V.jsx(
          Ja,
          {
            open: mt,
            initialTab: os,
            locale: A,
            provisioningMode: fe,
            existingGroups: Vt,
            discoveredBots: K,
            loadingGroups: is,
            busy: as,
            provisioningResult: ns,
            statusMessage: rs,
            statusTone: ls,
            errorMessage: us,
            autoExpandPrompt: cs,
            onClose: () => Zt(!1),
            onRefreshGroups: fo,
            onImportGroup: Zs,
            onProvisionTemplate: Vs,
            onRefreshTemplateStatus: zs,
            onCopyGuidedSetup: Ne,
            onOpenOrcaApp: Ks
          }
        )
      ]
    }
  );
}
const Pn = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "ccbe1aa355228cef5e305edfe389d5c769928311",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Qi
});
function Cn(I, e) {
  const o = ti.createRoot(I);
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
  lt as TEAM_CREATION_HANDOFF_HINT_ZH,
  or as TeamProvisioningError,
  sr as TeamProvisioningResultSchema,
  Pn as VENDOR_PROVENANCE,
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
  De as createDefaultCollaborationRoomState,
  Hi as createDefaultHarnessManifest,
  rr as createDefaultPostprocessingStack,
  lr as createInitialProject,
  O as createRationalTime,
  Ui as createStudioHostCapabilities,
  le as createTimeRange,
  fi as fromBridgeV1ApplyBotPatch,
  cr as fromBridgeV1GitHubSyncAction,
  dr as getMitTransitionManifestEntry,
  kr as getMotion3DPreset,
  Ma as getProgrammaticMotionTemplate,
  Pi as inspectTimelineForProject,
  La as isBotPresenceActive,
  Ir as listCommercialMotionTemplates,
  ur as listMitTransitionPresets,
  Sr as listMotion3DPresets,
  Pr as listProgrammaticMotionTemplates,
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
