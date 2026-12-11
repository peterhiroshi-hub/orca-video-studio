/* Bundled offline from IcestoneTech/video-studio-core@b2aa14edee64018bb931f238b72607952a4f939f (@ovs/workbench-ui) */
import { r as y, j as Z, c as Ks, R as go } from "./react-vendor.js";
import { h as re, i as j, X as Do, w as Oo, aB as qs, y as Qs, aC as Xs, aD as Ys, t as Je, v as fo, n as Js, o as ea, aE as ta, aF as oa, aG as sa, aH as aa, M as ia, MathExplainerSceneSchema as na, e as ra, d as la, aI as ca, a6 as ee, ai as da, aJ as ua, aK as pa, aL as ma, aM as ha, a as ga, aN as fa, aO as va, aP as ba, aQ as ya, ab as vo, az as ka, af as Ia, aR as Pa, av as xt, aS as Sa, aT as Ca, aa as Ra, aU as xa, aV as bo, aW as Ta, aX as kt, aY as _a, aZ as Ma, a_ as Ba, a$ as Ea, b0 as Ze, ad as Ve, b1 as It, b2 as Lo, b3 as Aa, b4 as yo, ag as Na, b5 as Tt, b6 as wa, ac as ko, ak as $a, ae as Da, I as Io, b7 as Oa, b8 as La, b9 as ja, ba as Fa, bb as Ua, bc as Po, au as Ga, bd as et, O as Ha } from "./core-schema.js";
import { be as kn, bf as In, bg as Pn, bh as Sn, bi as Cn, $ as Rn, bj as xn, bk as Tn, aq as _n, bl as Mn, bm as Bn, MATH_EXPLAINER_TEMPLATES as En, MATH_EXPLAINER_TEMPLATE_IDS as An, E as Nn, bn as wn, bo as $n, bp as Dn, bq as On, br as Ln, bs as jn, aA as Fn, bt as Un, bu as Gn, c as Hn, bv as Zn, bw as Vn, bx as zn, by as Wn, bz as Kn, bA as qn, bB as Qn, bC as Xn, al as Yn, bD as Jn, bE as er, bF as tr, J as or, bG as sr, bH as ar, ap as ir, a2 as nr } from "./core-schema.js";
import { D as Za, o as Va, q as za, v as Wa, s as Ka, t as qa, u as Qa, w as Xa, x as Ya, A as Ja, B as ei, y as ti, z as oi, E as si, F as jo, G as Mt, T as we, H as Fo, I as ai, J as So, K as Co, L as ii, O as ot, Q as Ro, R as xo, S as To, U as _o, V as ni, X as ri, Y as li, Z as ci, _ as di, $ as ui, a0 as pi, a1 as Pt, a2 as Mo, a3 as mi, a4 as hi, a5 as gi, a6 as fi, a7 as vi, a8 as bi, C as yi, b as ki, d as Ii, m as Pi } from "./ovs-engines.js";
import { n as lr, a9 as cr, M as dr, P as ur, l as pr, aa as mr, ab as hr, ac as gr } from "./ovs-engines.js";
import { r as Si, p as Ci, b as _t, I as Ri, W as Uo, B as St, D as tt, s as Bo, f as ze, c as xi, a as Ti, e as _i, u as Mi, d as Bi, i as Ei, A as Ai, P as Ni, O as wi, G as $i, S as Di, g as Oi, h as Ct, j as Li, k as ji, F as Fi, l as Ui, M as Gi, E as Hi, m as Zi, n as Vi, T as zi, o as st } from "./workbench-components.js";
import { q as vr, t as br } from "./workbench-components.js";
const Eo = "ovs.webgpu-compositor", Ao = "ovs.export-interop", No = Za.id, Bt = {
  serializeProjectToOtio: Qa,
  validateOtioDocument: qa,
  exportProjectToFcpxml: Ka,
  validateFcpxmlDocument: Wa,
  createDefaultLocalRenderSpec: za,
  planFfmpegRender: Va
}, Wi = [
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
function wo(I) {
  const e = I.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = Wi.filter(
    (d) => e.some(
      (g) => !g.isMock && g.capabilities.includes(d)
    )
  ), a = o.length, n = a > 0 ? "external_enhanced" : "builtin_ready", c = a > 0 ? `Engine: External Enhanced (${a} MCP${a === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = a > 0 ? `${a} headless external MCP enhancement${a === 1 ? "" : "s"} connected with built-in fallback active.` : si;
  return {
    mode: n,
    externalMcpCount: a,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: i
  };
}
function Ki() {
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
      const I = Date.now(), e = await Ci(), o = Math.max(0, Date.now() - I);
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
    async invoke(I) {
      return Si(I);
    }
  };
}
function qi(I = Bt) {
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
      return _t(e.project, e.format, {
        ...e.options,
        provider: I
      });
    }
  };
}
function Qi(I = {}, e = {}) {
  const o = e.exportProvider ?? Bt, t = new Xa(I);
  return t.register(Ki()), t.register(qi(o)), Ya(t, e.aiProviders), t.register(new Ja(e.aeBridge)), t.register(new ei()), t.register(new ti()), t.register(oi()), t;
}
function Xi(I, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new jo(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return I.register(e);
}
function Yi(I, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new jo(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return I.register(e);
}
function Et(I, e, o, t) {
  const i = I.tracks.find((n) => n.id === o && n.kind === e) ?? I.tracks.find((n) => n.kind === e);
  if (i) return { project: I, track: i };
  const a = qs.parse({ id: I.tracks.some((n) => n.id === o) ? `${o}_${I.revision}` : o, name: t, kind: e });
  return { project: { ...I, tracks: [...I.tracks, a] }, track: a };
}
function At(I, e) {
  return I.clips.reduce((o, t) => {
    const i = Qs(re(t.timelineStart, t.sourceRange.duration));
    return Oo(i, o) > 0 ? i : o;
  }, j(0, e));
}
function Go(I, e) {
  return j(Math.max(1, Math.floor(I * e + 1e-6)), e);
}
function Ji(I, e) {
  let o = I;
  const t = I.settings.fps;
  let i;
  for (const [a, n] of e.entries()) {
    const c = n.kind === "audio", l = Et(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${I.revision}_${a}`, g = Go(n.durationSeconds, t), p = re(j(0, t), g);
    o = Mt(l.project, l.track.id, Do.parse({
      id: d,
      name: n.name,
      timelineStart: At(l.track, t),
      sourceRange: p,
      nodeGraphId: c ? void 0 : I.nodeGraphs[0]?.id,
      mediaRef: {
        uri: n.filePath,
        kind: n.kind,
        mimeType: n.mimeType,
        availableRange: p,
        metadata: { hasAudio: n.hasAudio, width: n.width, height: n.height, fps: n.fps }
      }
    })), i ??= d;
  }
  return i ? { ...o, selectedClipId: i } : o;
}
function Ho(I, e, o) {
  const t = I.mediaRef.metadata?.duration;
  return Go(I.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function en(I, e, o) {
  const t = I.settings.fps, i = Et(I, "take-candidates", "trk_takes", "T1 候选"), a = e[0];
  if (!a) return I;
  const n = `clip_${a.id}`;
  if (i.track.clips.some((l) => l.id === n)) return I;
  const c = I.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === a.clipId);
  return Mt(i.project, i.track.id, Do.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? At(i.track, t),
    sourceRange: re(j(0, t), Ho(a, o, t)),
    mediaRef: a.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: n })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function tn(I, e) {
  const o = I.tracks.find((C) => C.kind === "take-candidates"), t = o?.clips.find((C) => C.takes.some((x) => x.id === e)), i = t?.takes.find((C) => C.id === e);
  if (!t || !i || !o) return I;
  const { track: a, project: n } = Et(I, "video", "trk_v1", "V1 主轨");
  if (a.locked || o.locked)
    throw new we("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = I.settings.fps, l = a.clips.find((C) => C.id === t.metadata?.generationTargetClipId), d = Ho(i, t.sourceRange.duration.value / c, c), g = re(
    j(0, c),
    l && Oo(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${i.id}`,
    name: l?.name ?? i.label,
    timelineStart: l?.timelineStart ?? At(a, c),
    sourceRange: g,
    nodeGraphId: l?.nodeGraphId ?? I.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...i, clipId: l?.id ?? `main_${i.id}` }]
  }, m = t.takes.filter((C) => C.id !== e), T = {
    ...n,
    selectedClipId: p.id,
    tracks: n.tracks.map((C) => C.id === a.id ? { ...C, clips: l ? C.clips.map((x) => x.id === p.id ? p : x) : [...C.clips, p] } : C.id !== o.id ? C : { ...C, clips: C.clips.flatMap((x) => x.id !== t.id ? [x] : m.length ? [{ ...x, takes: m, mediaRef: m[0].mediaRef }] : []) })
  };
  return Fo(T, p.id, e);
}
const on = "ovs.ae.v1";
function sn(I) {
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
function an(I, e) {
  const o = Uo.find(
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
function nn(I, e) {
  const o = {};
  for (const t of I.connectors) {
    if (t.kind !== "ai-provider") continue;
    const a = e.get(t.id)?.manifest?.providerId;
    a && (o[a] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function rn(I) {
  const e = I.audioMixSpec ?? ot(-14), o = I.voiceProfiles?.[0] ?? null;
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
function ln(I) {
  const e = I.settings.fps, o = I.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), i = I.avSyncAnchors ?? [], a = i.filter((l) => l.kind === "beat_cut"), n = I.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = i.reduce((l, d) => {
    const g = d.provenance?.measuredDriftMs ?? 0;
    return g > l ? g : l;
  }, 0);
  return {
    fps: e,
    sampleRateHz: o,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(c.toFixed(2)),
    withinOneFrame: c <= t,
    beatLockedCutCount: a.length,
    alignedCueCount: n.length
  };
}
function cn(I) {
  const e = [];
  for (const o of I.tracks)
    if (o.kind === "video")
      for (const t of o.clips)
        for (const i of t.takes)
          i.status === "candidate" && e.push({
            id: `prop_${t.id}_${i.id}`,
            actor: "orca-plugin",
            clipId: t.id,
            takeId: i.id,
            label: i.label,
            summary: `Candidate take (${i.providerId}) ready for human promotion on ${t.name}`,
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
  aeHostDiagnostics = Ri;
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
    }), this.exportProvider = o.exportProvider ?? Bt, this.connectorRegistry = o.connectorRegistry ?? Qi(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new ai({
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
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return wo(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = Je.parse(e), t = o.revision > this.publishedRevision ? o.revision : this.allocateNextRevision(), i = {
      ...o,
      revision: t
    };
    this.history.execute({
      label: `Sync external project revision ${t}`,
      apply: () => i
    }), this.publishedRevision = t, this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }, this.lastTimelineError = null, this.emit();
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
    const t = Js.parse(e), i = ea.parse(o), a = this.getAuthoritativeProject(), n = [
      ...(a.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(a.consistencyLocks ?? []).filter((p) => p.id !== i.id),
      i
    ], l = So(n, c, {
      clipId: a.selectedClipId ?? void 0
    }), d = l.valid ? Co(l, { tier: "builtin_baseline" }) : null, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${i.scope})`,
      apply: (p) => ({
        ...p,
        revision: g,
        assetReferences: n,
        consistencyLocks: c
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = ii(e), i = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((n) => n.id !== o.id),
      o
    ], a = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${o.displayName}`,
      apply: (n) => ({
        ...n,
        revision: a,
        voiceProfiles: i
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), o;
  }
  updateAudioMixSpec(e = -14, o = {}) {
    const t = ot(e, o), i = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${t.targetLufs} LUFS`,
      apply: (a) => ({
        ...a,
        revision: i,
        audioMixSpec: {
          ...t,
          ducking: {
            ...t.ducking,
            dialogueTrackIds: [...t.ducking.dialogueTrackIds],
            bgmTrackIds: [...t.ducking.bgmTrackIds]
          }
        }
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit();
  }
  /**
   * Loads a validated `ReferenceVideoBreakdown` + `BrandReplicationBrief`
   * (`PRD-OVS-12 v1.3.1` §4.8.2) onto the project in a single atomic Undo/Redo
   * step: populates locked V1 shots, BPM beat markers, aligned captions,
   * brand asset locks, voice profile, recommended LUT, and `-14/-16 LUFS` mix spec.
   */
  loadReferenceVideoBreakdown(e, o) {
    const t = ta.parse(e), i = oa.parse(o), a = this.getAuthoritativeProject(), n = t.fps, c = Math.max(1, Math.round(n)), l = a.nodeGraphs[0]?.id ?? null, d = St.find(
      (P) => P.id === t.recommendedLutId
    ), g = d && !a.luts.some((P) => P.id === d.id) ? [...a.luts, d] : [...a.luts], p = g.some(
      (P) => P.id === t.recommendedLutId
    ) ? t.recommendedLutId : g[0]?.id ?? null, m = a.nodeGraphs.map((P) => ({
      ...P,
      nodes: P.nodes.map(
        (U) => U.kind === "lut_3d" ? { ...U, params: { ...U.params, lutId: p } } : U
      )
    })), T = tt[0], C = /* @__PURE__ */ new Map();
    for (const P of [...T.assets, ...a.assetReferences ?? []])
      C.set(P.id, P);
    const x = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && C.set(x, {
      id: x,
      kind: "brand_palette",
      name: `${i.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${t.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${i.targetBrandName} brand look`,
        `${t.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...t.dominantPaletteHex]
    });
    for (const P of i.targetAssetIds)
      C.has(P) || C.set(P, {
        id: P,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${P})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${P}.png`],
        framingAnchor: "product_hero"
      });
    const E = [...C.values()], G = /* @__PURE__ */ new Map();
    for (const P of a.consistencyLocks ?? [])
      G.set(P.id, P);
    for (const P of i.targetAssetIds) {
      const U = `lock_brand_${P}`;
      G.set(U, {
        id: U,
        assetId: P,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && G.set(`lock_${x}`, {
      id: `lock_${x}`,
      assetId: x,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const V = [...G.values()], Q = Ro({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), D = [
      ...(a.voiceProfiles ?? []).filter((P) => P.id !== Q.id),
      Q
    ], H = ot(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const w = t.shots.map((P) => {
      const U = Math.max(1, Math.round(P.durationSec * c)), ke = {
        id: `clip_rep_${P.shotIndex + 1}`,
        name: `${String(P.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${P.framing} (${P.cameraMotion})`,
        sourceRange: re(
          j(0, n),
          j(U, n)
        ),
        timelineStart: j(u, n),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${P.shotIndex + 1}.mov`,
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
          framing: P.framing,
          cameraMotion: P.cameraMotion,
          visualSummary: P.visualSummary,
          cutOnBeat: P.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += U, ke;
    }), O = Math.max(
      c,
      u > 0 ? u : Math.round(t.durationSec * c)
    ), F = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), A = [];
    let q = 0;
    for (let P = 0; P < O; P += F)
      A.push({
        id: `beat_rep_${q + 1}`,
        time: j(P, n),
        strength: q % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(q / 4),
        beatIndex: q % 4,
        isDownbeat: q % 4 === 0
      }), q += 1;
    let te = 0;
    const me = t.shots.map((P) => {
      const U = Math.max(1, Math.round(P.durationSec * c)), ye = {
        id: `cue_rep_${P.shotIndex + 1}`,
        range: re(
          j(te, n),
          j(U, n)
        ),
        text: P.onScreenText ?? P.voiceoverLine ?? P.visualSummary
      };
      return te += U, ye;
    }), he = a.tracks.map((P) => {
      if (P.id === "trk_v1" && w.length > 0)
        return { ...P, clips: w };
      if (P.kind === "audio" && P.clips.length > 0) {
        const U = P.clips[0];
        return {
          ...P,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...U,
              timelineStart: j(0, n),
              sourceRange: re(
                j(0, n),
                j(O, n)
              ),
              beatMarkers: A
            }
          ]
        };
      }
      if (P.kind === "subtitle" && P.clips.length > 0 && me.length > 0) {
        const U = P.clips[0];
        return {
          ...P,
          clips: [
            {
              ...U,
              timelineStart: j(0, n),
              sourceRange: re(
                j(0, n),
                j(O, n)
              ),
              subtitleCues: me
            }
          ]
        };
      }
      return P;
    }), be = So(E, V, {
      clipId: w[0]?.id
    }), _ = be.valid ? Co(be, { tier: "builtin_baseline" }) : null, le = this.allocateNextRevision(), M = {
      ...a,
      name: `${i.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: le,
      settings: {
        ...a.settings,
        fps: n
      },
      luts: g,
      nodeGraphs: m,
      tracks: he,
      selectedClipId: w[0]?.id ?? a.selectedClipId,
      playhead: j(0, n),
      assetReferences: E,
      consistencyLocks: V,
      voiceProfiles: D,
      audioMixSpec: {
        ...H,
        ducking: {
          ...H.ducking,
          dialogueTrackIds: [...H.ducking.dialogueTrackIds],
          bgmTrackIds: [...H.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => M
    }), this.publishedRevision = le, this.lastCompiledReferencePack = _, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: _,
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
    const o = this.getAuthoritativeProject(), t = tt.find((M) => M.id === e.assetPackId) ?? tt[0], i = e.targetLufs ?? -14, a = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const M of [...t.assets, ...o.assetReferences ?? []])
      c.set(M.id, M);
    const l = /* @__PURE__ */ new Map();
    for (const M of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(M.id, M);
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
    }), m = Ro({
      id: `voice_builtin_${a.toLowerCase().replace("-", "_")}`,
      language: a,
      locked: !0
    }), T = [
      ...(o.voiceProfiles ?? []).filter((M) => M.id !== m.id),
      m
    ], C = ot(i, {
      sampleRateHz: 48e3
    }), x = e.lutId ?? o.luts[0]?.id ?? null, E = x !== null ? St.find((M) => M.id === x) : void 0, G = E && !o.luts.some((M) => M.id === E.id) ? [...o.luts, E] : [...o.luts], V = x !== null && G.some((M) => M.id === x) ? o.nodeGraphs.map((M) => ({
      ...M,
      nodes: M.nodes.map(
        (P) => P.kind === "lut_3d" ? { ...P, params: { ...P.params, lutId: x } } : P
      )
    })) : o.nodeGraphs, Q = o.settings.fps, D = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), H = Bo(D, n, 48e3), u = xo({
      samples: H,
      sampleRateHz: 48e3,
      fps: Q
    }), w = o.tracks.map((M) => {
      if (M.kind !== "audio" || M.locked || M.clips.length === 0)
        return M;
      const P = M.clips[0];
      return {
        ...M,
        clips: [
          {
            ...P,
            beatMarkers: [...u.markers]
          },
          ...M.clips.slice(1)
        ]
      };
    }), O = e.creativeBrief.trim() || o.name;
    let F = {
      ...o,
      luts: G,
      nodeGraphs: V,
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
    const A = F.tracks.find((M) => M.kind === "video");
    let q = 0;
    A && !A.locked && A.clips.length > 0 && (q = To(F, {
      trackId: A.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(Q))
    }).cuts.length, F = _o(F, {
      trackId: A.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(Q)),
      tier: p.tier
    }));
    const te = F.tracks.find((M) => M.kind === "subtitle"), me = F.tracks.find((M) => M.kind === "audio");
    if (te && !te.locked && te.clips[0] && me?.clips[0]) {
      const M = O.split(/[.!?。\n]+/).map((U) => U.trim()).filter((U) => U.length > 0), P = ni({
        scriptLines: M.length > 0 ? M : [O],
        audioDurationSec: D,
        fps: Q,
        videoTrackId: A?.id ?? "trk_v1",
        videoClipId: A?.clips[0]?.id ?? "clip_hook",
        audioTrackId: me.id,
        audioClipId: me.clips[0].id
      });
      P.ok && (F = ri(F, {
        trackId: te.id,
        clipId: te.clips[0].id,
        alignment: P
      }));
    }
    const he = this.allocateNextRevision(), be = {
      ...F,
      revision: he
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${i} LUFS)`,
      apply: () => be
    }), this.publishedRevision = he, this.lastCompiledReferencePack = p.pack;
    const _ = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || n),
      snappedCuts: q,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = _, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const le = fo(be);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: _,
      targetLufs: i,
      voiceProfileId: m.id,
      invariantsValid: le.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${q} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, i = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, a = o.tracks.find((D) => D.kind === "video"), n = o.tracks.filter((D) => D.kind === "audio"), c = n[0], l = n.find((D) => D.locked), d = n.reduce(
      (D, H) => D + H.clips.reduce((u, w) => u + w.beatMarkers.length, 0),
      0
    );
    if (a?.locked || l)
      return this.lastTimelineError = a?.locked && l ? `视频轨「${a.name}」与音频轨「${l.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : a?.locked ? `目标视频轨「${a.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${l.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: i,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const g = !!c?.clips.some((D) => D.beatMarkers.length > 0);
    let p = o, m = d, T = i, C = 0;
    if (!g || e.redetect) {
      const D = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), H = Bo(D, i, 48e3), u = xo({
        samples: H,
        sampleRateHz: 48e3,
        fps: t
      });
      m = u.markers.length, T = Math.round(u.estimatedBpm || i), C = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((w) => {
          if (w.kind !== "audio" || w.locked || w.clips.length === 0)
            return w;
          const O = w.clips[0];
          return {
            ...w,
            clips: [
              { ...O, beatMarkers: [...u.markers] },
              ...w.clips.slice(1)
            ]
          };
        })
      };
    }
    const x = p.tracks.find((D) => D.kind === "video");
    let E = 0;
    x && !x.locked && x.clips.length > 0 && (E = To(p, {
      trackId: x.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = _o(p, {
      trackId: x.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const G = this.allocateNextRevision(), V = {
      ...p,
      revision: G
    };
    this.history.execute({
      label: `Snap ${E} cuts to ${T} BPM beats`,
      apply: () => V
    }), this.publishedRevision = G;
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
    const o = this.getAuthoritativeProject(), t = ze(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = tt[0], a = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...i.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...i.locks], c = await this.consistencyEngine.compile({
      assets: a,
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
        assetReferences: a,
        consistencyLocks: n,
        tracks: T.tracks.map((C) => ({
          ...C,
          clips: C.clips.map(
            (x) => x.id !== t.id ? x : {
              ...x,
              takes: [...x.takes, p]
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
    const o = Xi(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Yi(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[No];
    if (t) {
      const i = t.diagnostics.hostStatus, a = t.diagnostics.platform, n = t.diagnostics.version, c = t.diagnostics.aerenderPath, l = t.diagnostics.remoteNodeHealthy, d = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof a == "string" ? a : this.aeHostDiagnostics.platform,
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
    const i = this.getAuthoritativeProject(), a = t.targetClipId !== void 0 ? t.targetClipId : i.selectedClipId ?? null, n = t.targetTrackId ?? i.tracks.find((m) => m.clips.some((T) => T.id === a))?.id ?? i.tracks.find((m) => m.kind === "video")?.id, l = await new li({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: i.id,
      request: e,
      providers: o,
      ...n ? { targetTrackId: n } : {},
      ...a ? { targetClipId: a } : {},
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
      }, m.variant.status === "succeeded" && a) {
        const C = ci(m, l.batch, {
          takeId: T
        });
        d.push(
          di({
            take: C,
            targetClipId: a,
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
        tracks: a && d.length > 0 ? m.tracks.map((T) => ({
          ...T,
          clips: T.clips.map(
            (C) => C.id !== a ? C : {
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
    return ui({
      template: e,
      hostDiscovery: sn(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const i = this.getAuthoritativeProject(), a = typeof o == "string" ? an(o, i) : o;
    if (!a)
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
          template: a,
          params: t.params ?? this.aeParamValues,
          preferredMode: t.preferredMode,
          allowAiVfxFallback: t.allowAiVfxFallback,
          hasNativeFallbackMapping: t.hasNativeFallbackMapping,
          fallbackNativeTemplateId: t.fallbackNativeTemplateId,
          width: i.settings.width,
          height: i.settings.height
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
    const o = this.getAuthoritativeProject(), t = pi({
      ...e,
      project: o
    });
    if (!t.ok || !t.applied)
      return t;
    const i = this.allocateNextRevision(), a = {
      ...t.project,
      revision: i,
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
      apply: () => a
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: a
    };
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, o) {
    const t = this.getAuthoritativeProject();
    let i;
    try {
      i = o(t);
    } catch (c) {
      if (c instanceof we)
        return this.lastTimelineError = c.message, this.emit(), !1;
      throw c;
    }
    if (i.revision === t.revision)
      return !1;
    const a = this.allocateNextRevision(), n = {
      ...i,
      revision: a
    };
    return this.history.execute({
      label: e,
      apply: () => n
    }), this.publishedRevision = a, n.selectedClipId !== t.selectedClipId && (this.selectedClipId = n.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const o = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = o, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const o = j(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Pt(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Pt(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Pt(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Fo(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Ji(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => en(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => tn(t, e));
    if (o) {
      const t = ze(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Mo(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, i = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (a) => Mo(a, e, j(i, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "video").length + 1;
    let i = `trk_v${t}`, a = t;
    for (; e.tracks.some((d) => d.id === i); )
      a += 1, i = `trk_v${a}`;
    const n = {
      id: i,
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
    let i = `trk_a${t}`, a = t;
    for (; e.tracks.some((d) => d.id === i); )
      a += 1, i = `trk_a${a}`;
    const n = {
      id: i,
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
        const i = t.settings.fps, a = t.tracks.find((C) => C.id === e);
        if (!a)
          throw new we(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (a.locked)
          throw new we(
            "TRACK_LOCKED",
            `Track "${a.name}" is locked`
          );
        if (a.kind === "audio" && o.kind !== "audio")
          throw new we(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (a.kind === "video" && o.kind === "audio")
          throw new we(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let C = 0;
          for (const x of a.clips)
            C = Math.max(
              C,
              x.timelineStart.value + x.sourceRange.duration.value
            );
          c = C;
        } else (a.kind === "video" || a.kind === "subtitle") && a.clips.some((x) => {
          const E = x.timelineStart.value, G = E + x.sourceRange.duration.value;
          return E < c + n && G > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (x) => x.id !== e ? x : {
              ...x,
              clips: x.clips.map((E) => E.timelineStart.value + E.sourceRange.duration.value > c ? {
                ...E,
                timelineStart: j(
                  E.timelineStart.value + n,
                  i
                )
              } : E)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const C of l.tracks)
          for (const x of C.clips) d.add(x.id);
        const g = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = g, m = 2;
        for (; d.has(p); )
          p = `${g}_${m}`, m += 1;
        const T = {
          id: p,
          name: o.label,
          sourceRange: re(
            j(0, i),
            j(n, i)
          ),
          timelineStart: j(c, i),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: re(
              j(0, i),
              j(n, i)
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
  moveClip(e, o, t, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (a) => mi(a, e, o, t, i)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (i) => hi(i, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => gi(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => fi(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (i) => vi(i, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (i) => bi(i, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const i = sa.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), c = n?.nodes.find(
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
              (p) => p.id === o && p.kind === "color_grade" ? { ...p, params: i } : p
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
    const n = t ? aa.parse(t) : void 0, c = this.allocateNextRevision();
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
    const n = yi.parse(o), c = ki(n), l = Ii.parse({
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
    const t = this.history.current.tracks.flatMap((a) => a.clips).find((a) => a.id === e);
    if (!t || !t.metadata?.commercialMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (a) => ({
        ...a,
        revision: i,
        tracks: a.tracks.map((n) => ({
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
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a strict Zod-validated 3D Motion & Postprocessing scene (`clip.motion3D` +
   * `clip.postprocessing`) onto a clip with full undo/redo history support.
   */
  applyMotion3DScene(e, o) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const a = ia.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${a.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: n,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: a,
            postprocessing: a.postprocessing
          })
        }))
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const t = this.history.current.tracks.flatMap((a) => a.clips).find((a) => a.id === e);
    if (!t || !t.motion3D && !t.postprocessing)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (a) => ({
        ...a,
        revision: i,
        tracks: a.tracks.map((n) => ({
          ...n,
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.motion3D, delete l.postprocessing, l;
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Item #809 Phase C: Attaches a strict Zod-validated declarative math/formula/architecture
   * explainer scene (`clip.mathExplainer`) onto a clip with full undo/redo history support.
   */
  applyMathExplainerScene(e, o) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const a = na.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${a.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: n,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: a
          })
        }))
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const t = this.history.current.tracks.flatMap((a) => a.clips).find((a) => a.id === e);
    if (!t || !t.mathExplainer)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (a) => ({
        ...a,
        revision: i,
        tracks: a.tracks.map((n) => ({
          ...n,
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.mathExplainer, l;
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated programmatic generator template (`Motion Canvas` MIT)
   * onto a clip's metadata for deterministic Straight-Alpha preview & FFmpeg export.
   */
  applyProgrammaticMotionTemplate(e, o, t) {
    if (!this.history.current.tracks.flatMap((g) => g.clips).find((g) => g.id === e)) return !1;
    const n = ra.parse(o), c = Pi(n), l = la.parse({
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
    const t = this.history.current.tracks.flatMap((a) => a.clips).find((a) => a.id === e);
    if (!t || !t.metadata?.programmaticMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (a) => ({
        ...a,
        revision: i,
        tracks: a.tracks.map((n) => ({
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
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, o, t, i) {
    const a = Math.min(
      1,
      Math.max(0, Number.isFinite(i) ? i : 1)
    ), n = this.history.current, c = n.nodeGraphs.find((p) => p.id === e), l = c?.nodes.find((p) => p.id === o && p.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = t !== null && !n.luts.some((p) => p.id === t) ? St.find((p) => p.id === t) : void 0;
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
                params: { lutId: t, intensity: a }
              } : T
            )
          }
        )
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const a = this.history.current.nodeGraphs.find((d) => d.id === e), n = a?.nodes.find((d) => d.id === o);
    if (!a || !n)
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
    return _t(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), i = this.allocateNextRevision(), a = `exp_${e}_${t.exportManifests.length + 1}`, n = xi(
      { ...t, revision: i },
      e,
      {
        ...o,
        id: a,
        provider: this.exportProvider
      }
    ), c = _t(
      {
        ...t,
        revision: i,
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
        revision: i,
        exportManifests: [...l.exportManifests, n]
      })
    }), this.publishedRevision = i, this.lastExportPreview = c, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${c.fileName}）。` : `Validated ${e.toUpperCase()} export (${a} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), n;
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
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${o}」`,
      apply: (a) => ({
        ...a,
        name: o,
        revision: t,
        updatedAt: i
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = ca(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const a = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), c = a.authorBotId === "director-bot" || a.authorBotId === "visual-grade-bot" || a.authorBotId === "audio-beat-bot" || a.authorBotId === "edit-export-bot" ? a.authorBotId : "director-bot", l = ee[c], d = {
      id: `act_${a.patchId}_${Date.now()}`,
      botId: a.authorBotId,
      role: c,
      targetAnchor: a.targetAnchor ?? l.defaultAnchor,
      summaryZh: a.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: a.patchId
    }, g = {
      botId: a.authorBotId,
      role: c,
      displayNameZh: l.displayNameZh,
      colorHex: l.colorHex,
      status: "waiting_approval",
      targetAnchor: a.targetAnchor ?? l.defaultAnchor,
      actionBubbleZh: a.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: n,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (m) => {
        const T = (m.pendingBotPatches ?? []).filter(
          (E) => E.patchId !== a.patchId
        ), C = (m.botPresence ?? []).filter(
          (E) => E.botId !== g.botId
        ), x = (m.botActions ?? []).slice(-49);
        return {
          ...m,
          revision: p,
          updatedAt: n,
          pendingBotPatches: [...T, a],
          botPresence: [...C, g],
          botActions: [...x, d],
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
    const i = (/* @__PURE__ */ new Date()).toISOString(), a = {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: o.revision
    };
    let n;
    try {
      n = da(o, a, {
        timestamp: i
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
      timestampIso: i,
      proposalId: e
    }, g = this.allocateNextRevision(), p = n.pendingBotPatches ?? [], m = {
      ...n,
      revision: g,
      updatedAt: i,
      botPresence: (n.botPresence ?? []).map(
        (T) => T.botId === t.authorBotId ? {
          ...T,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: i
        } : T
      ),
      botActions: [...(n.botActions ?? []).slice(-49), d],
      ...n.orcaConnection ? {
        orcaConnection: {
          ...n.orcaConnection,
          liveSyncPhase: p.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: i
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => m
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((a) => a.patchId === e))
      return !1;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (a) => ({
        ...a,
        revision: t,
        updatedAt: i,
        pendingBotPatches: (a.pendingBotPatches ?? []).filter(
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
    const i = (/* @__PURE__ */ new Date()).toISOString(), a = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, n = {
      ...t,
      patchId: a,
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
        updatedAt: i,
        pendingBotPatches: [
          ...(l.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          n
        ]
      })
    }), this.publishedRevision = c, this.emit(), n;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (c) => ua.parse(c)
    ), i = o ? pa.parse(o) : void 0, a = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: a,
        updatedAt: n,
        botPresence: t,
        ...i ? {
          botActions: [
            ...(c.botActions ?? []).slice(-49),
            i
          ]
        } : {}
      })
    }), this.publishedRevision = a, this.emit();
  }
  setOrcaConnection(e) {
    const t = this.getAuthoritativeProject().orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, i = ma.parse({
      ...t,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision();
    this.history.execute({
      label: `更新 Orca 协同状态 (${i.liveSyncPhase})`,
      apply: (n) => ({
        ...n,
        revision: a,
        orcaConnection: i
      })
    }), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const o = ha.parse(e), t = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${o.status})`,
      apply: (i) => ({
        ...i,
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
    const o = Date.now(), t = e?.templateId ?? "brand-15s-flagship", i = e?.promptZh ?? (t === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : t === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: i,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: t === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: t === "tech-unboxing-15s" ? 128 : 120
    });
    const a = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), c = a.tracks.find((C) => C.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", g = [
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
    const i = this.getAuthoritativeProject(), a = `patch_nl_${Date.now().toString(36)}`;
    let n;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const l = o.includes("冷") || t.includes("cool"), d = o.includes("亮") || t.includes("bright");
      n = {
        patchId: a,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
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
        patchId: a,
        authorBotId: "audio-beat-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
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
        patchId: a,
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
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
      const l = i.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      n = {
        patchId: a,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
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
      schemaVersion: ga,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: i.id,
      expectedRevision: i.revision,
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
    const o = Je.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(o);
      return;
    }
    this.mergeExternalProjectDocumentInternal(o, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, o) {
    const t = this.getAuthoritativeProject(), i = /* @__PURE__ */ new Map();
    for (const m of t.pendingBotPatches ?? [])
      i.set(m.patchId, m);
    for (const m of e.pendingBotPatches ?? [])
      i.set(m.patchId, m);
    const a = /* @__PURE__ */ new Map();
    for (const m of t.botPresence ?? [])
      a.set(m.botId, m);
    for (const m of e.botPresence ?? [])
      a.set(m.botId, m);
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
      const C = new Set(m.clips.map((E) => E.id)), x = T.clips.filter(
        (E) => !C.has(E.id)
      );
      return x.length === 0 ? m : {
        ...m,
        clips: [...m.clips, ...x]
      };
    }), g = Math.max(e.revision, this.publishedRevision) + 1, p = Je.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: g,
      tracks: d,
      botPresence: Array.from(a.values()),
      botActions: Array.from(n.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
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
    return fa(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = va(o, e);
    return t.ok && (this.history.execute({
      label: `收到时间线提案：${t.proposal.actionBubbleZh}`,
      apply: () => ({
        ...t.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), t;
  }
  applyTimelineEditProposal(e, o = "human-workbench") {
    const t = this.getAuthoritativeProject(), i = typeof o == "string" ? { actor: o, needsMeApproved: !1 } : {
      actor: o.actor ?? "human-workbench",
      needsMeApproved: o.needsMeApproved ?? !1,
      approvedDecisionId: o.approvedDecisionId
    }, a = ba(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: i.actor,
      needsMeApproved: i.needsMeApproved,
      ...i.approvedDecisionId !== void 0 ? { approvedDecisionId: i.approvedDecisionId } : {}
    });
    if (!a.ok)
      return this.lastTimelineError = a.messageZh, this.emit(), a;
    const n = this.allocateNextRevision(), c = {
      ...a.project,
      revision: n
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = n, c.selectedClipId !== t.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...a,
      appliedRevision: n,
      project: c
    };
  }
  rejectTimelineEditProposal(e) {
    const t = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (a) => a.proposalId === e
    );
    if (!t) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (a) => ({
        ...a,
        revision: i,
        pendingTimelineProposals: (a.pendingTimelineProposals ?? []).filter(
          (n) => n.proposalId !== e
        ),
        pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
          (n) => n.decisionId !== t.needsMeDecisionId && n.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = i, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e) {
    const o = ya.parse(e), t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: o === "ask_before_generating" ? "切换为生成前先询问（默认）" : "切换为全自动连续执行",
      apply: (a) => ({
        ...a,
        revision: t,
        updatedAt: i,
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
    const o = this.getAuthoritativeProject(), t = ka.parse({
      ...o.budgetGuard ?? Ia,
      ...e,
      autoFallbackToAskOnCap: !0
    }), i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${t.runCostCapUsd.toFixed(2)} / $${t.projectCostCapUsd.toFixed(2)} / $${t.cycleCostCapUsd.toFixed(2)})`,
      apply: (n) => ({
        ...n,
        revision: i,
        updatedAt: a,
        budgetGuard: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  updateModelPoolConfig(e) {
    const o = this.getAuthoritativeProject(), t = Pa.parse({
      ...o.modelPoolConfig ?? xt,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${t.enabledModelIds.length} 个云端模型）`,
      apply: (n) => ({
        ...n,
        revision: i,
        updatedAt: a,
        modelPoolConfig: t
      })
    }), this.publishedRevision = i, this.emit(), t;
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
      (a) => Sa({
        ...a,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = Ca.parse({
      ...o.autoApprovePolicy ?? Ra,
      ...e
    }), i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: t.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (n) => ({
        ...n,
        revision: i,
        updatedAt: a,
        autoApprovePolicy: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  planExecution(e) {
    const o = this.getAuthoritativeProject(), t = xa(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const i = t.needsMeCard, a = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), c = Je.parse({
        ...o,
        revision: a,
        updatedAt: n,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (l) => l.decisionId !== i.decisionId && l.planId !== t.proposal.planId
          ),
          i
        ]
      });
      return this.activeExecutionPlan = {
        ...t.proposal,
        baseRevision: a
      }, this.history.execute({
        label: `生成前成本预算评估 (${t.proposal.planId})`,
        apply: () => c
      }), this.publishedRevision = a, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const o = this.getAuthoritativeProject(), t = bo(o, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: p,
            updatedAt: i,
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
          updatedAt: i,
          pendingNeedsMeCards: (m.pendingNeedsMeCards ?? []).filter(
            (T) => T.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = p, this.emit(), t;
    }
    const a = this.allocateNextRevision(), n = {
      ...o,
      revision: a,
      updatedAt: i,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (p) => p.planId !== e.plan.planId
      )
    }, c = {
      ...t.approvedPlan,
      baseRevision: a
    }, l = bo(n, {
      plan: c,
      action: "approve_plan",
      timestampIso: i
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, g = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = g, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => n
    }), this.publishedRevision = a, this.emit(), {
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
    const o = this.executionRequests, t = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (a) => {
      if (a.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const n = t.get(a.stepId) ?? e(a, o.find((d) => d.stepId === a.stepId));
      t.set(a.stepId, n);
      const { result: c, ledger: l } = await n;
      return l && i.set(a.stepId, l), c;
    }, i);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, i = this.getAuthoritativeProject(), a = await Ta(i, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== i.id) return a;
    const n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const p of i.stepFingerprintCache ?? [])
      l.set(p.fingerprintSha256, p);
    for (const p of a.newCacheEntries)
      l.set(p.fingerprintSha256, p);
    const d = (i.pendingNeedsMeCards ?? []).filter(
      (p) => p.planId !== t.planId
    ), g = a.needsMeCard ? [...d, a.needsMeCard] : d;
    return this.history.execute({
      label: a.ok ? `完成生成执行（花费 $${a.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${a.haltedReasonCode ?? "PAUSED"})`,
      apply: (p) => ({
        ...p,
        revision: n,
        updatedAt: c,
        permissionMode: a.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...a.newLedgerEntries.map((m) => o?.get(m.stepId) ?? m)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            vo(p.costLedger)
          ) + a.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: g
      })
    }), this.publishedRevision = n, a.ok && (this.activeExecutionPlan = null), this.emit(), a;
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
        fingerprintSha256: kt({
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
        fingerprintSha256: kt({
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
        fingerprintSha256: kt({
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
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: o,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: t
      })
    }), this.publishedRevision = i, this.planExecution({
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
    const t = this.getAuthoritativeProject(), i = (t.conflictSessions ?? []).find(
      (p) => p.status === "open" || p.status === "escalated_manual"
    ), a = i && e.length === 1 ? _a(t, i, e[0], o) : Ma(t, e, o), n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...a.session,
      baseRevision: n,
      sourcePatches: a.session.sourcePatches.map((p) => ({
        ...p,
        expectedRevision: n
      })),
      candidates: a.session.candidates.map((p) => ({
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
      a.needsMeCard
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
      ...a,
      session: l
    };
  }
  /**
   * Deterministic interactive demo: 2 Bots (`visual-grade-bot` + `audio-beat-bot`)
   * concurrently edit `clip_hero` on disjoint paramGroups -> synthesizes
   * `hybrid_merged` candidate (`<= 300ms`), scores 4 axes, and opens NeedsMe card.
   */
  runDemoMultiBotConflictScenario() {
    const e = this.getAuthoritativeProject(), o = e.tracks.find((a) => a.kind === "video")?.clips[1]?.id ?? e.tracks.find((a) => a.kind === "video")?.clips[0]?.id ?? "clip_hero", t = {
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
    }, i = {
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
    return this.triggerMultiBotConflict([t, i], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const o = this.getAuthoritativeProject(), t = Ba(o, e);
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
    const i = this.allocateNextRevision(), a = i === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (l) => l.auditId === t.auditRecord.auditId ? Object.freeze({ ...l, appliedRevision: i }) : l
    ), n = {
      ...t.project,
      revision: i,
      conflictAuditLog: a
    }, c = a?.[a.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: c,
      project: n
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = Ea(o, e);
    if (!t.ok)
      return t;
    const i = this.allocateNextRevision(), a = {
      ...t.project,
      revision: i
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => a
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: a
    };
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (a) => ({
        ...a,
        revision: t,
        updatedAt: i,
        pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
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
    return o.collaborationRoom ? o.collaborationRoom : Ze(
      e.length > 0 ? e : Ve(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom ?? Ze(
      Ve(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), a = {
      ...i,
      roomMode: o?.roomMode ?? i.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `切换默认负责人 (${e ?? "未指定"})`,
      apply: (l) => ({
        ...l,
        revision: n,
        updatedAt: c,
        defaultResponderBotId: e,
        linkedBotIds: a.linkedBotIds,
        collaborationRoom: a
      })
    }), this.publishedRevision = n, this.emit(), a;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), i = t.collaborationRoom, a = Ze(
      o,
      i?.messages,
      i?.defaultResponderBotId ?? t.defaultResponderBotId
    ), { linkedBotIds: n, defaultResponderBotId: c } = a, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (g) => ({
        ...g,
        revision: l,
        updatedAt: d,
        linkedBotIds: n,
        defaultResponderBotId: c,
        collaborationRoom: a
      })
    }), this.publishedRevision = l, this.emit(), a;
  }
  appendCollaborationMessages(e, o = []) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const t = e.map((l) => It.parse(l)), i = this.getCollaborationRoom(o), a = {
      ...i,
      messages: [...i.messages, ...t]
    }, n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "追加协作消息",
      apply: (l) => ({
        ...l,
        revision: n,
        updatedAt: c,
        collaborationRoom: a
      })
    }), this.publishedRevision = n, this.emit(), a;
  }
  updateCollaborationMessageTurnState(e, o, t) {
    const a = this.getAuthoritativeProject().collaborationRoom;
    if (!a) return;
    let n = !1;
    const c = a.messages.map((g) => g.messageId !== e || !g.turnTrace ? g : (n = !0, {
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
          ...a,
          messages: c
        }
      })
    }), this.publishedRevision = l, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ve(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = Lo(e.content), a = Tt(i), n = a ? Ze() : this.getCollaborationRoom(t), c = !a && n.roomMode === "local_builtin_studio", l = Aa(n, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), g = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${yo(`${n.messages.length}:${e.content}:${d}`).slice(0, 10)}`, m = It.parse({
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
    if (!a) {
      const F = c ? Na : "消息未发送，请通过 Orca 对话连接发送。", A = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: F,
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
        summaryZh: F
      };
    }
    const T = l.routedToBotIds[0], x = t.find((F) => F.botId === T)?.displayName ?? "分镜导演", E = Date.now();
    let G, V = "", Q = "ovs.timeline.inspect", D = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const F = this.runDemoCostApprovalScenario();
      Q = "ovs_plan_execution", D = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${F.proposal.totalEstimatedCostUsd.toFixed(2)}`, V = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${F.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const F = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), A = l.slashCommand === "/grade" ? F || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? F || "副歌重拍再卡紧一点" : F || "优化当前片段节奏与画面表现", q = this.dispatchNaturalLanguageInstruction(A);
      G = q.patch?.patchId, Q = q.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", D = q.summaryZh, V = q.summaryZh;
    }
    const H = Math.max(4, Date.now() - E), u = `msg_b_${yo(`${p}:${T}:${d}`).slice(0, 10)}`, w = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, O = It.parse({
      messageId: u,
      senderType: "bot",
      senderId: T,
      senderName: x,
      content: l.isOfflineBuiltin ? `本地预览：${V}` : V,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: g,
      ...G ? { linkedProposalId: G } : {},
      turnTrace: {
        turnId: `turn_${u}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${x}」（默认负责人保持不变）${w > 0 ? `，读取 ${w} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${x}」生成本地预览供你确认${w > 0 ? `，已关联 ${w} 个本地文件` : ""}。` : `已路由至默认负责人「${x}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${u}`,
            toolName: Q,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: w,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: D
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([m, O], t), {
      ok: !0,
      statusCode: 200,
      userMessage: m,
      replyMessage: O,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: V,
      ...G ? { linkedPatchId: G } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Ti(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return _i(e, this.getAuthoritativeProject());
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
async function un(I) {
  const { action: e, options: o, store: t, hostAdapter: i, boundProjectPath: a, bindProject: n } = I;
  let c = a ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (!c && i?.bindAndWatchProjectFile && (c = await n(), !c))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!i?.runGitHubAction)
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
    const l = o?.repoFullName?.trim(), d = await i.runGitHubAction({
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
      statusMessage: st(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: st(l)
    };
  }
}
const Rt = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: $a,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function $o({
  store: I,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: i = !1,
  initialModelSettingsOpen: a = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: g = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: m = "import-group",
  initialProvisioningMode: T = "safe_bridge_guided",
  initialExistingGroups: C,
  initialPluginProposalsPopoverOpen: x = !1,
  initialOrcaHostProbe: E = null,
  initialDiscoveredBots: G = null,
  initialRoomMessages: V,
  initialTheme: Q = "dark",
  botClockNowMs: D
} = {}) {
  const H = y.useMemo(
    () => wa(o),
    [o]
  ), u = y.useMemo(
    () => I ?? new dn(),
    [I]
  ), w = y.useRef(null), [O, F] = y.useState(
    () => u.getSnapshot()
  ), [A, q] = y.useState(t), [te, me] = y.useState(Q), [he, be] = y.useState(
    n
  ), _ = Mi(w, {
    leftHubActive: H.embedBotChat,
    rightDrawerOpen: he
  }), [le, M] = y.useState(
    c
  ), [P, U] = y.useState(
    l
  ), [ye, ke] = y.useState(!1), [We, $e] = y.useState(
    x
  ), [at, Nt] = y.useState(
    g
  ), [Zo, oe] = y.useState(null), [Vo, ce] = y.useState("info"), [zo, Ie] = y.useState(null), [it, wt] = y.useState(
    p
  ), [Wo, Ko] = y.useState(m), [ge, nt] = y.useState(T), [$t, Dt] = y.useState(() => C ?? []), [qo, Ot] = y.useState(!1), [Qo, _e] = y.useState(!1), [Xo, Ke] = y.useState(null), [Yo, se] = y.useState(null), [Jo, de] = y.useState("info"), [es, rt] = y.useState(!1), [ts, lt] = y.useState(!1), [os, ae] = y.useState(null), [Lt, ct] = y.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [ss, as] = y.useState(
    null
  );
  y.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && as(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [is, ns] = y.useState(null), [jt, Ft] = y.useState({}), Me = y.useRef(/* @__PURE__ */ new Map()), De = y.useRef(() => {
  }), Oe = y.useRef(null);
  y.useEffect(() => {
    Oe.current = O.project.id;
    const s = Me.current;
    return () => {
      Oe.current = null, s.clear();
    };
  }, [O.project.id, u]);
  const [rs, ls] = y.useState([]), [z, qe] = y.useState(
    () => G && G.length > 0 ? G : Ve(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [cs, Ut] = y.useState(
    void 0
  ), [dt, Gt] = y.useState(
    i
  ), [Le, Qe] = y.useState(
    a
  ), [ds, us] = y.useState(null), [ps, ms] = y.useState("otio"), [Ht, hs] = y.useState(!1), [ie, ne] = y.useState(
    d
  ), [gs, fs] = y.useState(50), [Pe, ue] = y.useState(null), [je, Se] = y.useState(null), [ut, pt] = y.useState(!1), [mt, Zt] = y.useState(!1), [Vt, zt] = y.useState(!1), [vs, Wt] = y.useState({}), [Kt, bs] = y.useState(), Be = y.useRef(!1);
  y.useEffect(() => {
    if (Le) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && Zt(r);
    }).catch(() => {
      s && Zt(!1);
    }), () => {
      s = !1;
    };
  }, [e, Le]);
  const [ys, qt] = y.useState(!1), [ks, L] = y.useState(null), [Is, W] = y.useState(null), [Fe, Ce] = y.useState(
    E
  ), [Qt, fe] = y.useState(!1), [K, Ee] = y.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Ps, Ss] = y.useState(null), [Cs, Xe] = y.useState(null), [Rs, Ye] = y.useState(!1), [xs, Re] = y.useState(
    null
  );
  y.useEffect(() => (F(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    F(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && Ee((h) => h === r ? h : r);
  })), [u]), y.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((f) => {
      u.mergeExternalProjectDocument(f);
    }), h = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && Ee(f.filePath), f.project ? (u.mergeExternalProjectDocument(f.project), Xe(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`)) : f.error && u.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      });
    }), v = e.onThemeChange((f) => {
      me(f);
    });
    return e.discoverStudioBots && !G ? (fe(!0), e.discoverStudioBots({ activeProjectPath: K }).then((f) => {
      if (!s) return;
      const b = Array.isArray(f?.discoveredBots) ? f.discoveredBots : [];
      Ce(f), qe(b), Ut(f?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!f?.runtimeReachable,
        connectedBotNames: b.filter(ko).map((k) => k.botId)
      }), u.syncDiscoveredStudioBots(b);
    }).catch(() => {
      s && Ce(Rt);
    }).finally(() => {
      s && fe(!1);
    })) : e.probeOrcaHost && !E && (fe(!0), e.probeOrcaHost().then((f) => {
      s && (Ce(f), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }));
    }).catch(() => {
      s && Ce(Rt);
    }).finally(() => {
      s && fe(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      s && (Ss(f), f.boundProjectPath && Ee(f.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), h?.(), v();
    };
  }, [e, u, E]), y.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const h = r.target;
      h && (h.tagName === "INPUT" || h.tagName === "TEXTAREA" || h.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), y.useEffect(() => {
    if (typeof window > "u" || _.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', h = (k) => {
      if (!k || typeof HTMLElement > "u" || !(k instanceof HTMLElement)) return !1;
      const N = k.tagName;
      return N === "INPUT" || N === "TEXTAREA" || N === "SELECT" || k.isContentEditable ? !0 : !!k.closest?.('[contenteditable="true"]');
    }, v = (k) => {
      if (!k || typeof Element > "u" || !(k instanceof Element)) return !1;
      if (k.closest?.(s))
        return !0;
      try {
        if (k.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, f = () => {
      if (typeof document > "u") return !1;
      const k = w.current ? [w.current, document] : [document];
      for (const N of k) {
        if (N.querySelector(r))
          return !0;
        try {
          if (N.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, b = (k) => {
      k.key === "Escape" && (k.defaultPrevented || dt || Le || at || it || le || P || ye || We || h(k.target) || v(k.target) || typeof document < "u" && (h(document.activeElement) || v(document.activeElement)) || f() || (k.preventDefault(), _.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", b, !1), () => window.removeEventListener("keydown", b, !1);
  }, [
    _.expandedZone,
    _.restoreExpandedZone,
    dt,
    Le,
    at,
    it,
    le,
    P,
    ye,
    We
  ]), y.useEffect(() => {
    if (!ut) return;
    const s = O.project.settings.fps, r = Bi(O.project, 15), h = setInterval(() => {
      const v = u.getSnapshot().project.playhead.value, f = v + 2 >= r ? 0 : v + 2;
      u.scrubPlayhead(j(f, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(h);
  }, [ut, O.project.settings.fps, u]);
  const { project: R } = O, ve = ze(R), Xt = ve?.id === Kt?.clipId ? ve?.takes.find((s) => s.id === Kt?.takeId) : void 0, Ts = ve && Xt ? { ...ve, mediaRef: Xt.mediaRef } : ve, Yt = R.nodeGraphs.find((s) => s.id === ve?.nodeGraphId) ?? R.nodeGraphs[0] ?? null, Ue = R.pendingBotPatches ?? [], _s = async () => {
    if (!(Vt || !e?.importMediaFiles)) {
      zt(!0);
      try {
        const s = await e.importMediaFiles();
        if (!s.length || u.getSnapshot().project.id !== R.id) return;
        if (u.importMediaFiles(s)) {
          Wt((h) => ({ ...h, ...Object.fromEntries(s.map((v) => [v.filePath, v.playbackUrl])) }));
          const r = ze(u.getSnapshot().project);
          r && u.scrubPlayhead(r.timelineStart), L(`已导入 ${s.length} 个素材。`);
        }
      } catch (s) {
        W(s instanceof Error ? s.message : "无法导入素材。");
      } finally {
        zt(!1);
      }
    }
  }, Jt = (s, r) => {
    const h = s.takeCandidates ?? [];
    u.addFalTakeCandidates(h, r), Wt((v) => ({
      ...v,
      ...Object.fromEntries(h.flatMap((f) => {
        const b = s.playbackUrls?.[f.id];
        return b ? [[f.mediaRef.uri, b]] : [];
      }))
    }));
  }, Ms = async (s) => {
    if (!mt || !e?.falRunQueue || Be.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Be.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && u.getSnapshot().project.id === s.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), Jt(r, s.durationSec ?? 5)), r;
    } finally {
      Be.current = !1;
    }
  }, Bs = async () => {
    if (Be.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((k) => k.enabledByUser && !k.cacheHit && k.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !mt || !r) {
      const k = await u.executeActivePlanDemo();
      k && L(`离线演示 · ${k.messageZh}`);
      return;
    }
    const h = R.modelPoolConfig ?? xt, v = Ga(h.customFalEndpoints).filter((k) => k.modality === "video" && h.enabledModelIds.includes(k.modelId));
    Be.current = !0;
    const f = [];
    let b = "";
    try {
      L("正在生成真实候选镜头…");
      const k = await u.executeActivePlanWithFal(async (N, S) => {
        const B = v.find((pe) => pe.modelId === N.providerId) ?? v.find((pe) => pe.category === "text-to-video");
        if (!B)
          return b = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: b } };
        const Y = Math.min(45, Math.max(2, S?.clipDurationSec ?? 5)), X = S?.params, $ = await e.falRunQueue({
          projectId: R.id,
          clipId: N.targetClipIds[0] ?? "new-shot",
          prompt: S?.prompt || N.labelZh,
          endpointIds: [B.modelId],
          durationSec: Y,
          resolution: "480p",
          confirmedMaxCostUsd: N.estimatedCostUsd,
          startImageUrl: typeof X?.startImageUrl == "string" ? X.startImageUrl : void 0,
          videoUrl: typeof X?.videoUrl == "string" ? X.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return $.ok ? f.push({ result: $, durationSec: Y }) : b = $.messageZh, {
          ledger: $.ledgerEntry,
          result: {
            ok: $.ok,
            actualCostUsd: $.settledCostUsd,
            outputUri: $.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: $.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== R.id) return;
      for (const N of f) Jt(N.result, N.durationSec);
      L(b || k?.messageZh || "生成任务未完成。");
    } catch (k) {
      W(k instanceof Error ? k.message : "无法执行生成计划。");
    } finally {
      Be.current = !1;
    }
  }, xe = R.pendingNeedsMeCards ?? [], eo = R.conflictSessions ?? [], to = R.conflictAuditLog ?? [], Ge = R.botPresence ?? [], Es = R.botActions ?? [], [As, oo] = y.useState(
    () => D ?? Date.now()
  ), ht = D ?? As;
  y.useEffect(() => {
    if (D !== void 0 || Ge.length === 0) return;
    oo(Date.now());
    const s = setInterval(() => {
      oo(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [D, Ge]);
  const Ns = Ge.filter(
    (s) => Ei(s, ht)
  ).length, gt = je?.patch ?? (Pe ? Ue.find((s) => s.patchId === Pe) : Ue.find((s) => !!s.gradeParams)) ?? null;
  y.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of xe)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, xe]);
  const so = y.useMemo(() => {
    const s = R.collaborationRoom ?? Ze(
      z,
      V ?? [],
      R.defaultResponderBotId
    );
    return s.messages.length === 0 && V && V.length > 0 ? { ...s, messages: [...V] } : s;
  }, [
    R.collaborationRoom,
    R.defaultResponderBotId,
    z,
    V
  ]), Te = so.defaultResponderBotId ?? R.defaultResponderBotId ?? z.find((s) => s.isDefaultLead)?.botId ?? z[0]?.botId ?? null, ws = z.find((s) => s.botId === Te) ?? null, J = y.useMemo(
    () => z.filter(ko),
    [z]
  );
  y.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = Me.current;
    let h = !1, v = !1;
    const f = (N, S) => {
      const { turnTag: B, botName: Y } = N.target;
      S.status === "done" ? r.delete(`msg_orca_${B}`) : N.blocked = !0, u.updateCollaborationMessageTurnState(`msg_orca_${B}`, S.status === "done" ? "done" : "blocked", {
        content: S.status === "done" ? S.replyText || `「${Y}」已完成处理（未返回文本回复，可点击「在 Orca 中打开」查看详情）` : `无法获取「${Y}」的回复：${S.error ?? "Orca 对话未完成。"}`,
        toolCalls: S.toolCalls.map(({ name: X, state: $ }, pe) => ({
          callId: `${B}_${pe}`,
          toolName: X,
          argsPreview: "",
          outputSummary: $,
          durationMs: 0,
          status: /fail|error/i.test($) ? "failed" : /done|success|complete/i.test($) ? "succeeded" : "interrupted"
        }))
      });
    }, b = async () => {
      if (!(v || h)) {
        v = !0;
        try {
          const N = [...r.values()].filter((B) => B.blocked ? !1 : Date.now() < B.expiresAt ? !0 : (f(B, { ...B.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }), !1)), S = (B) => r.has(`msg_orca_${B.turnTag}`);
          for (let B = 0; B < N.length && !h; B += 5) {
            const Y = N.slice(B, B + 5).filter(({ target: $ }) => S($));
            if (!Y.length) continue;
            const X = await s.call(e, { targets: Y.map(({ target: $ }) => $) }).catch(($) => ({
              ok: !1,
              error: $ instanceof Error ? $.message : String($)
            }));
            if (h || Oe.current !== R.id) return;
            for (const $ of Y) {
              if (!S($.target)) continue;
              const pe = X.ok ? X.replies.find((ho) => ho.requestId === $.target.requestId && ho.botId === $.target.botId) : void 0;
              pe ? ($.failures = 0, pe.status !== "working" && f($, pe)) : ++$.failures >= 3 && f($, {
                ...$.target,
                status: "failed",
                toolCalls: [],
                error: X.ok ? "Orca 未返回对应回执。" : X.error
              });
            }
          }
        } finally {
          v = !1;
        }
      }
    };
    De.current = () => void b();
    const k = setInterval(De.current, 2e3);
    return () => {
      h = !0, clearInterval(k), De.current = () => {
      };
    };
  }, [e, R.id, u]);
  const $s = y.useMemo(
    () => Da({
      roomMode: J.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Fe?.runtimeReachable,
      linkedBotCount: J.length
    }),
    [J.length, Fe?.runtimeReachable]
  );
  y.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: K,
      activeProjectRevision: R.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Te,
      linkedStudioBots: J.map((s) => s.botId),
      permissionMode: R.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: xe.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    K,
    R.revision,
    o,
    Te,
    J,
    R.permissionMode,
    xe
  ]);
  const Ae = () => {
    if (e?.discoverStudioBots) {
      fe(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: K
      }).then((s) => {
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Ce(s), qe(r), Ut(s?.probeDurationMs), u.syncDiscoveredStudioBots(r), oe(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        fe(!1);
      });
      return;
    }
    bt();
  }, Ds = (s, r, h) => {
    const f = z.find((b) => b.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: f,
        projectPath: K,
        action: r,
        attachVideoStudioMcp: h
      }).then((b) => {
        Ie(null), ce(b.ok ? "success" : "error"), oe(b.messageZh), b.ok && Ae();
      });
      return;
    }
    qe(
      (b) => b.map((k) => {
        if (k.botId !== s) return k;
        const N = r === "bind", S = N && (k.signals.hasVideoStudioMcp || !!h);
        return {
          ...k,
          linkState: N ? S ? "linked_ready" : "needs_mcp_setup" : k.signals.hasVideoStudioMcp || k.signals.installedOvsSkills.length > 0 || k.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...k.signals,
            hasVideoStudioMcp: S,
            explicitProjectBinding: N
          }
        };
      })
    ), Ie(null), ce("success"), oe(
      r === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, ao = () => {
    const s = z.filter(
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
      sourceMode: ge,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(v)
    }), h.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ge,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: h.map(v)
    }), f;
  }, io = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Ot(!0), ae(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ge),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        nt(s), Dt(
          r.length > 0 ? r : ao()
        );
      }).catch((s) => {
        ae(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Ot(!1);
      });
      return;
    }
    C || Dt(ao());
  }, ft = (s) => {
    Ko(s), ae(null), se(null), wt(!0), io();
  }, Os = (s) => {
    if (ae(null), e?.importOrcaGroupToProject) {
      _e(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: K
      }).then((S) => {
        Ke(S), ct(S.groupName), de("success"), se(
          S.messageZh ?? `已成功接入并绑定团队「${S.groupName}」。`
        ), S.defaultResponderBotId && u.setDefaultResponderBotId(S.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: S.linkedBotIds
        }), Ae();
      }).catch((S) => {
        ae(
          S instanceof Error ? S.message : "接入团队失败"
        );
      }).finally(() => {
        _e(!1);
      });
      return;
    }
    const r = $t.find((S) => S.groupId === s.groupId), h = [
      ...r?.members ?? [],
      ...z.filter((S) => S.origin === "orca_real_bot").map((S) => ({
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
    ], v = new Map(h.map((S) => [S.botId, S])), f = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((S) => v.get(S)).filter((S) => !!S) : r?.members ?? [];
    if (f.length === 0) {
      ae("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const b = f.find((S) => S.botId === s.defaultResponderBotId) ?? f[0], k = s.groupName ?? r?.name ?? "Orca 协作群", N = f.map((S) => S.displayName);
    ct(k), b && u.setDefaultResponderBotId(b.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((S) => S.botId)
    }), Ke({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ge,
      groupName: k,
      linkedBotIds: f.map((S) => S.botId),
      defaultResponderBotId: b?.botId ?? null,
      memberStatuses: f.map((S, B) => ({
        roleKey: `group-member-${B + 1}`,
        requestedName: S.displayName,
        displayName: S.displayName,
        botId: S.botId,
        state: S.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: S.botId === b?.botId,
        hasVideoStudioMcp: S.hasVideoStudioMcp
      })),
      ...ge === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Po(
          k,
          N,
          K
        )
      } : {},
      messageZh: `已接入团队「${k}」（共 ${f.length} 位成员：${N.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    }), de("success"), se(
      `已接入团队「${k}」（共 ${f.length} 位成员：${N.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    );
  }, no = async (s) => {
    Ke(s), nt(s.modeUsed), ct(s.groupName);
    const r = s.linkedBotIds.length, h = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || h) {
      rt(!1), de("success"), se(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Ae();
      return;
    }
    const v = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (v ? await Ne(v) : !1) ? (rt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (de("info"), se(
      s.targetHintZh ?? s.messageZh ?? et
    )) : (de("warning"), se(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (de("info"), se(
      s.targetHintZh ?? s.messageZh ?? et
    ))) : (rt(!0), de("warning"), se(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Ae();
  }, Ls = (s) => {
    if (ae(null), e?.provisionTeamFromTemplate) {
      _e(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: K
      }).then((B) => no(B)).catch((B) => {
        ae(
          B instanceof Error ? B.message : "生成建队指令失败"
        );
      }).finally(() => {
        _e(!1);
      });
      return;
    }
    const r = ja(s.templateId);
    if (!r) return;
    const h = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((B) => s.selectedRoleKeys.includes(B.roleKey)) : r.members, v = s.groupName?.trim() || r.defaultGroupName, f = h.map((B, Y) => {
      const X = s.memberNameOverrides?.[B.roleKey]?.trim() || B.defaultName;
      return {
        roleKey: B.roleKey,
        requestedName: X,
        displayName: X,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? B.roleKey === s.defaultLeadRoleKey : Y === 0,
        hasVideoStudioMcp: !1
      };
    }), b = h.map((B, Y) => ({
      name: s.memberNameOverrides?.[B.roleKey]?.trim() || B.defaultName,
      purpose: B.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? B.roleKey === s.defaultLeadRoleKey : Y === 0
    })), k = Fa({
      groupName: v,
      members: b,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), N = b.map(
      (B) => Ua({
        name: B.name,
        purpose: B.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), S = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: k,
      targetHintZh: et,
      offerCommands: N,
      modeUsed: ge,
      groupName: v,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...ge === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Po(
          v,
          f.map((B) => B.displayName),
          K
        )
      } : {},
      messageZh: et
    };
    no(S);
  }, js = (s) => {
    if (ae(null), e?.refreshTemplateProvisioningStatus) {
      _e(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: K
      }).then((r) => {
        Ke(r), nt(r.modeUsed);
        const h = r.memberStatuses.filter(
          (v) => v.state === "ready_linked"
        ).length;
        de(h > 0 ? "success" : "info"), se(
          r.messageZh ?? `已刷新：当前已就绪 ${h} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Ae();
      }).catch((r) => {
        ae(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        _e(!1);
      });
      return;
    }
    de("info"), se(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Fs = (s, r) => {
    const h = async (v) => {
      if (!v.ok) {
        Ie(v.botPromptText || null), ce("error"), oe(v.messageZh);
        return;
      }
      if (v.cardPoppedInOrca === !0) {
        lt(!1), Ie(null), ce("success"), oe(v.messageZh);
        return;
      }
      if (Ie(v.botPromptText), !await Ne(v.botPromptText)) {
        lt(!0), ce("warning"), oe(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (lt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ce("warning"), oe(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ce("info"), oe(v.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((v) => h(v)).catch((v) => {
        Ie(null), ce("error"), oe(
          v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const v = Oa({ name: s, purpose: r }), f = La(s);
      h({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: v,
        targetHintZh: f,
        messageZh: f
      });
    } catch (v) {
      Ie(null), ce("error"), oe(
        v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, ro = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: J.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: J.map((h) => h.botId)
    }), qe(
      (h) => h.map((v) => ({ ...v, isDefaultLead: v.botId === s }))
    );
    const r = z.find((h) => h.botId === s);
    L(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, vt = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: K ?? R.orcaConnection?.boundProjectPath ?? null,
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
  }, lo = async (s, r) => {
    Ft(({ [s]: v, ...f }) => f);
    let h;
    try {
      const v = R.tracks.flatMap((b) => b.clips), f = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: R.name.slice(0, 256),
          width: R.settings.width,
          height: R.settings.height,
          fps: R.settings.fps,
          clipCount: v.length,
          durationSec: v.reduce((b, k) => Math.max(
            b,
            Io(k.timelineStart) + Io(k.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Te ?? void 0
        }
      });
      if (Oe.current !== R.id) return;
      if (f?.dispatchedTargets?.length) {
        const b = Date.now() + 6e5;
        for (const k of f.dispatchedTargets)
          Me.current.set(`msg_orca_${k.turnTag}`, { target: k, expiresAt: b, failures: 0, blocked: !1 });
        u.appendCollaborationMessages(f.dispatchedTargets.map((k) => ({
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
            orcaChatEnvironment: k.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), z);
      }
      f?.failedTargets?.length ? h = { error: f.error || f.messageZh, botIds: f.failedTargets.map(({ botId: b }) => b) } : !f?.ok || !f.messageId ? h = { error: f?.error ?? f?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : f.dispatchedTargets?.length || (h = { messageId: f.messageId });
    } catch (v) {
      h = { error: v instanceof Error ? v.message : String(v), botIds: r.explicitMentions };
    }
    if (h && Oe.current === R.id) {
      const v = h;
      Ft((f) => ({ ...f, [s]: v }));
    }
  }, co = async (s) => {
    W(null);
    const r = Lo(s.content);
    if (r === "/handoff-orca") {
      await vt();
      return;
    }
    if (!Tt(r) && J.length > 0) {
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
      }], z), await lo(v, s);
      return;
    }
    const h = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Ve(Te)
    );
    if (!h.ok) {
      W(h.messageZh);
      return;
    }
    Tt(r) && L(h.summaryZh), h.linkedPatchId && ue(h.linkedPatchId);
  }, bt = () => {
    if (!e?.probeOrcaHost) {
      Ce(Rt);
      return;
    }
    fe(!0), e.probeOrcaHost().then((s) => {
      Ce(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      fe(!1);
    });
  }, Us = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && bt();
    });
  }, yt = async () => {
    const s = K ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (Ee(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), Xe(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((h) => {
        u.setGitHubBinding(h);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, Gs = async () => {
    Ye(!0), Re(null);
    try {
      const s = await yt();
      if (!s)
        return Re(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return Re(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Re(st(s)), null;
    } finally {
      Ye(!1);
    }
  }, Hs = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), Ee(s.filePath), Xe(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, Zs = () => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, K).then((s) => {
      s.ok && s.filePath && (Ee(s.filePath), Xe(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, Vs = (s) => {
    qt(!0), W(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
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
      u.appendCollaborationMessages([v], z), L(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && ue(r.patchIds[0]);
    }).finally(() => {
      qt(!1);
    });
  }, zs = (s, r) => {
    Ye(!0), Re(null), un({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: K,
      bindProject: yt
    }).then((h) => {
      Re(h.statusMessage);
    }).catch((h) => {
      Re(st(h));
    }).finally(() => {
      Ye(!1);
    });
  }, uo = (s) => {
    W(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      W(r.error ?? "采纳提案失败");
      return;
    }
    Pe === s && ue(null), L("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, He = (s, r, h) => {
    if (W(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const v = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, f = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: v
      });
      f.ok ? (Se(null), L(
        `已采纳冲突方案（${f.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : W(f.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const v = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (v) {
        if (r.actionType === "cancel")
          u.rejectTimelineEditProposal(v), L("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const b = u.applyTimelineEditProposal(v, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          b.ok ? L("已应用时间线提案，可随时按 Cmd+Z 撤销。") : W(b.messageZh);
        } else {
          const b = u.applyTimelineEditProposal(v, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          b.ok ? L("已应用时间线提案，可随时按 Cmd+Z 撤销。") : W(b.messageZh);
        }
        return;
      }
      const f = u.getSnapshot().activeExecutionPlan;
      if (f && (!s.planId || f.planId === s.planId)) {
        const b = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, k = u.approveExecutionPlan({
          plan: f,
          action: r.actionType,
          ...h ? { stepOverrides: h } : {},
          ...b !== void 0 ? { raisedRunCostCapUsd: b } : {}
        });
        if (!k.ok) {
          W(k.messageZh);
          return;
        }
        if (k.cancelled) {
          L(k.messageZh);
          return;
        }
        Bs();
        return;
      }
      if (r.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), L("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), L("已按你的选择处理待决策项。");
    }
  }, po = (s, r) => {
    const h = r.trim();
    if (!h) return;
    if (h.includes("本地") || h.includes("免费") || h.includes("0")) {
      const f = s.options.find((b) => b.actionType === "downgrade_local");
      if (f) {
        He(s, f);
        return;
      }
    }
    if (h.includes("取消") || h.includes("停止") || h.includes("保留")) {
      const f = s.options.find((b) => b.actionType === "cancel");
      if (f) {
        He(s, f);
        return;
      }
    }
    const v = s.options.find((f) => f.recommended) ?? s.options[0];
    v && (He(s, v), L(`已收到自由回复「${h}」，按推荐路径继续执行。`));
  }, mo = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      W(r.messageZh);
      return;
    }
    W(null), L(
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
  return /* @__PURE__ */ Z.jsxs(
    "div",
    {
      ref: w,
      className: `workbench-root aio-workbench-root ${H.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: _.layoutStyle,
      "data-theme": te,
      "data-locale": A,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(H.embedBotChat),
      "data-resizing": String(_.isResizing),
      "data-expanded-zone": _.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ Z.jsx(
          Ai,
          {
            projectName: R.name,
            locale: A,
            carrierMode: o,
            linkedGroupLabel: Lt ?? (J.length > 0 ? `Orca 协作群 · ${J.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: ws?.displayName ?? null,
            splitCompareOpen: ie,
            pluginProposalsOpen: We,
            orcaConnection: R.orcaConnection,
            orcaHostProbe: Fe,
            activeBotCount: Ns,
            pendingProposalCount: Ue.length,
            pendingNeedsMeCount: xe.length,
            githubBinding: R.githubBinding,
            orcaPopoverOpen: le,
            githubPopoverOpen: P,
            systemPopoverOpen: ye,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              ke(!1), $e(!1), M((s) => !s);
            },
            onToggleGitHubPopover: () => {
              ke(!1), $e(!1), U((s) => !s);
            },
            onToggleSplitCompare: () => ne((s) => !s),
            onTogglePluginProposals: () => {
              ke(!1), $e((s) => !s);
            },
            onOpenExportModal: () => {
              ms("otio"), Gt(!0);
            },
            onToggleLocale: () => q((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              M(!1), U(!1), $e(!1), ke((s) => !s);
            }
          }
        ),
        !H.embedBotChat && /* @__PURE__ */ Z.jsx(
          Ni,
          {
            open: We,
            locale: A,
            pendingPatches: Ue,
            pendingNeedsMeCards: xe,
            activeExecutionPlan: O.activeExecutionPlan,
            conflictSessions: eo,
            autoApprovePolicy: R.autoApprovePolicy,
            conflictAuditLog: to,
            rolledBackAuditIds: R.rolledBackAuditIds ?? [],
            activeComparePatchId: ie ? gt?.patchId ?? null : null,
            activeCompareCandidateId: ie ? je?.candidateId ?? null : null,
            onClose: () => $e(!1),
            onAcceptPatch: uo,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), Pe === s && ue(null);
            },
            onToggleComparePatch: (s) => {
              Se(null), ie && Pe === s ? ne(!1) : (ue(s), ne(!0));
            },
            onSelectNeedsMeOption: He,
            onFreeformNeedsMeReply: po,
            onToggleSplitCompareCandidate: (s, r) => {
              ie && je?.candidateId === s ? (ne(!1), Se(null)) : (ue(null), Se({ candidateId: s, patch: r }), ne(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: mo
          }
        ),
        /* @__PURE__ */ Z.jsx(
          wi,
          {
            open: le,
            locale: A,
            projectName: R.name,
            orcaHostProbe: Fe,
            orcaConnection: R.orcaConnection,
            discoveredBots: z,
            boundProjectPath: K,
            probing: Qt,
            onClose: () => M(!1),
            onRecheckHost: bt,
            onOpenOrcaApp: vt,
            onImportTeam: () => {
              M(!1), ft("import-group");
            },
            onBindAndWatchProject: yt,
            onCopyText: Ne
          }
        ),
        /* @__PURE__ */ Z.jsx(
          $i,
          {
            open: P,
            locale: A,
            githubBinding: R.githubBinding,
            boundProjectPath: K,
            busy: Rs,
            statusMessage: xs,
            onClose: () => U(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Gs : void 0,
            onRunAction: zs
          }
        ),
        /* @__PURE__ */ Z.jsx(
          Di,
          {
            open: ye,
            locale: A,
            revision: R.revision,
            invariantsValid: O.invariants.valid,
            boundProjectPath: K,
            diagnostics: Ps,
            statusNote: Cs,
            onClose: () => ke(!1),
            onOpenProjectFile: e?.openProjectFile ? Hs : void 0,
            onSaveProjectFile: e?.saveProjectFile ? Zs : void 0,
            onOpenModelSettings: () => Qe(!0)
          }
        ),
        /* @__PURE__ */ Z.jsxs(
          "div",
          {
            className: `aio-main-stage ${H.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              H.embedBotChat && /* @__PURE__ */ Z.jsx(
                Oi,
                {
                  locale: A,
                  demoBusy: ys,
                  demoStatusMessage: ks,
                  pendingPatches: Ue,
                  takeProposals: O.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: ie ? gt?.patchId ?? null : null,
                  activeCompareCandidateId: ie ? je?.candidateId ?? null : null,
                  guardrailMessage: Is,
                  permissionMode: R.permissionMode,
                  budgetGuard: R.budgetGuard,
                  costLedger: R.costLedger,
                  activeExecutionPlan: O.activeExecutionPlan,
                  pendingNeedsMeCards: xe,
                  conflictSessions: eo,
                  autoApprovePolicy: R.autoApprovePolicy,
                  conflictAuditLog: to,
                  rolledBackAuditIds: R.rolledBackAuditIds,
                  roomTitle: Lt,
                  roomMode: J.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Fe?.runtimeReachable,
                  discoveredBots: z,
                  defaultResponderBotId: Te,
                  roomMessages: so.messages,
                  harnessManifest: $s,
                  continueInOrcaNote: is,
                  orcaDispatchFeedback: jt,
                  queuedFollowUps: rs,
                  nativeFollowUp: J.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: ro,
                  onOpenManageBotsDrawer: () => Nt(!0),
                  onOpenImportOrcaGroupWizard: () => ft("import-group"),
                  onOpenCreateTeamTemplateWizard: () => ft("create-template"),
                  onContinueInOrca: vt,
                  onRefreshOrcaReplies: () => De.current(),
                  canRetryOrcaReply: (s) => !!Me.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = Me.current.get(s);
                    r?.blocked && (r.blocked = !1, r.failures = 0, r.expiresAt = Date.now() + 2 * 6e4, u.updateCollaborationMessageTurnState(s, "working", {
                      content: `正在重新获取「${r.target.botName}」的回复…`,
                      toolCalls: []
                    }), De.current());
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = jt[s.messageId];
                    r && "error" in r && lo(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: co,
                  onInterruptTurn: (s) => {
                    const r = Me.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted"), L(r ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    ls((r) => [...r, s]), L(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Vs,
                  onSendInstruction: (s) => void co({ content: s }),
                  onAcceptPatch: uo,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), Pe === s && ue(null);
                  },
                  onToggleComparePatch: (s) => {
                    Se(null), ie && Pe === s ? ne(!1) : (ue(s), ne(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), L(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const h = R.budgetGuard?.cycleCostCapUsd ?? 20, v = Math.max(h, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: v
                    }), L(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${v.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    W(null);
                    const s = u.runDemoCostApprovalScenario();
                    L(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    W(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    L(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    W(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && L(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: He,
                  onFreeformNeedsMeReply: po,
                  onToggleSplitCompareCandidate: (s, r) => {
                    ie && je?.candidateId === s ? (ne(!1), Se(null)) : (ue(null), Se({ candidateId: s, patch: r }), ne(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: mo,
                  shotRoutingPreview: ds,
                  onOpenModelSettings: () => Qe(!0),
                  onTriggerShotRoutingPreview: () => {
                    W(null);
                    const s = u.previewShotModelRouting(!0);
                    us(s);
                    const r = s.filter(
                      (v) => v.chosenChannel === "local_motion_graphic_ae"
                    ).length, h = s.reduce(
                      (v, f) => v + f.estimatedCostUsd,
                      0
                    );
                    L(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${h.toFixed(2)}）。${s.some((v) => v.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              H.embedBotChat && _.expandedZone === "none" && /* @__PURE__ */ Z.jsx(
                Ct,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: A === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: _.leftHubWidth,
                  min: _.bounds.leftMin,
                  max: _.bounds.leftMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setLeftHubWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ Z.jsx(
                Li,
                {
                  locale: A,
                  project: R,
                  activeClip: Ts,
                  activeGraph: Yt,
                  playbackUrls: vs,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: K,
                  luts: R.luts,
                  playhead: R.playhead,
                  isPlaying: ut,
                  canUndo: O.canUndo,
                  canRedo: O.canRedo,
                  cursorsHidden: Ht,
                  splitCompareOpen: ie,
                  splitPositionPct: gs,
                  comparePatch: gt,
                  isExpanded: _.expandedZone === "preview",
                  onToggleExpand: _.toggleExpandPreview,
                  onTogglePlay: () => pt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => hs((s) => !s),
                  onToggleSplitCompare: () => ne((s) => !s),
                  onChangeSplitPosition: fs
                }
              ),
              he && _.expandedZone === "none" && /* @__PURE__ */ Z.jsx(
                Ct,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: A === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: _.rightDrawerWidth,
                  min: _.bounds.rightMin,
                  max: _.bounds.rightMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setRightDrawerWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ Z.jsx(
                ji,
                {
                  generationCard: /* @__PURE__ */ Z.jsx(
                    Fi,
                    {
                      project: R,
                      clip: ve,
                      queueAvailable: !!e?.falRunQueue,
                      ready: mt,
                      quote: e?.falQuote,
                      run: Ms,
                      adopt: (s) => {
                        const r = u.adoptFalTake(s);
                        return r && pt(!1), r;
                      },
                      audition: (s, r) => {
                        pt(!1), bs({ clipId: s, takeId: r }), u.selectClip(s);
                        const h = ze(u.getSnapshot().project);
                        h && u.scrubPlayhead(h.timelineStart);
                      },
                      openSettings: () => Qe(!0)
                    }
                  ),
                  locale: A,
                  open: he,
                  project: R,
                  activeClip: ve,
                  activeGraph: Yt,
                  luts: R.luts,
                  onToggleOpen: () => be((s) => !s),
                  onUpdateColorGrade: (s, r, h) => u.updateColorGrade(s, r, h),
                  onUpdateLut3d: (s, r, h, v) => u.updateLut3d(s, r, h, v),
                  onUpdateAudioMix: (s, r, h) => {
                    const v = R.tracks.filter((f) => f.kind === "audio").map((f) => f.id);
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
        _.expandedZone === "none" && /* @__PURE__ */ Z.jsx(
          Ct,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: A === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: _.timelineHeight,
            min: _.bounds.timelineMin,
            max: _.bounds.timelineMax,
            onResizeStart: () => _.setIsResizing(!0),
            onResize: _.setTimelineHeight,
            onResizeEnd: () => _.setIsResizing(!1),
            onReset: _.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ Z.jsx(
          Ui,
          {
            onImportMedia: e?.importMediaFiles ? () => void _s() : void 0,
            importingMedia: Vt,
            locale: A,
            project: R,
            tracks: R.tracks,
            playhead: R.playhead,
            selectedClipId: R.selectedClipId ?? null,
            botPresence: Ge,
            botActions: Es,
            canUndo: O.canUndo,
            canRedo: O.canRedo,
            lastTimelineError: O.lastTimelineError,
            nowMs: ht,
            trackDensity: _.trackDensity,
            onChangeTrackDensity: _.setTrackDensity,
            isExpanded: _.expandedZone === "timeline",
            onToggleExpand: _.toggleExpandTimeline,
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
        /* @__PURE__ */ Z.jsx(
          Gi,
          {
            presence: Ge,
            containerRef: w,
            hidden: Ht,
            nowMs: ht
          }
        ),
        /* @__PURE__ */ Z.jsx(
          Hi,
          {
            hostAdapter: e,
            project: R,
            open: dt,
            initialFormat: ps,
            manifests: R.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => Gt(!1),
            onPlanExport: Ws
          }
        ),
        /* @__PURE__ */ Z.jsx(
          Zi,
          {
            open: Le,
            locale: A,
            modelPoolConfig: R.modelPoolConfig,
            budgetGuard: R.budgetGuard,
            costLedger: R.costLedger,
            cycleSpentUsd: R.cycleSpentUsd,
            onClose: () => Qe(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              L(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              L(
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
        H.embedBotChat && /* @__PURE__ */ Z.jsx(
          Vi,
          {
            open: at,
            locale: A,
            discoveredBots: z,
            defaultResponderBotId: Te,
            probeDurationMs: cs,
            refreshing: Qt,
            statusMessage: Zo,
            statusTone: Vo,
            handoffPromptText: zo,
            autoExpandPrompt: ts,
            onClose: () => Nt(!1),
            onRefresh: Ae,
            onAuthorizeBot: Ds,
            onSetDefaultLead: ro,
            onProposeNewBot: Fs,
            onCopyPrompt: Ne
          }
        ),
        H.embedBotChat && /* @__PURE__ */ Z.jsx(
          zi,
          {
            open: it,
            initialTab: Wo,
            locale: A,
            provisioningMode: ge,
            existingGroups: $t,
            discoveredBots: z,
            loadingGroups: qo,
            busy: Qo,
            provisioningResult: Xo,
            statusMessage: Yo,
            statusTone: Jo,
            errorMessage: os,
            autoExpandPrompt: es,
            onClose: () => wt(!1),
            onRefreshGroups: io,
            onImportGroup: Os,
            onProvisionTemplate: Ls,
            onRefreshTemplateStatus: js,
            onCopyGuidedSetup: Ne,
            onOpenOrcaApp: Us
          }
        )
      ]
    }
  );
}
const fn = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "b2aa14edee64018bb931f238b72607952a4f939f",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Ha
});
function vn(I, e) {
  const o = Ks.createRoot(I);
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
  pa as BotActionEventSchema,
  Cn as BotDrivenParameterPatchSchema,
  ua as BotPresenceStateSchema,
  Rn as CLIP_TRANSITION_PRESET_IDS,
  lr as COMMERCIAL_MOTION_TEMPLATES,
  cr as COMMERCIAL_MOTION_TEMPLATE_IDS,
  xn as ClipTransitionPresetIdSchema,
  aa as ClipTransitionSchema,
  Tn as CollaborationRoomStateSchema,
  Ii as CommercialMotionBaseParamsSchema,
  yi as CommercialMotionTemplateIdSchema,
  _n as DEFAULT_FAL_MODEL_CATALOG,
  xt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Mn as DEFAULT_POSTPROCESSING_STACK,
  ha as GitHubBindingStateSchema,
  Bn as GitHubBotActionRequestSchema,
  En as MATH_EXPLAINER_TEMPLATES,
  An as MATH_EXPLAINER_TEMPLATE_IDS,
  Nn as MIT_GL_TRANSITION_MANIFEST,
  dr as MOTION_3D_PRESETS,
  wn as MOTION_3D_PRESET_IDS,
  na as MathExplainerSceneSchema,
  $n as Motion3DPresetIdSchema,
  ia as Motion3DSceneSchema,
  Gi as MultiBotCursorLayer,
  Dn as NeedsMeDecisionCardSchema,
  $a as ORCA_PLUGIN_INSTALL_COMMAND,
  Ha as OVS_CORE_SCHEMA_VERSION,
  On as OrcaBotServerInfoSchema,
  Ln as OrcaHostProbeResultSchema,
  jn as OrcaHostProbeResultV2Schema,
  Fn as PRESET_VIDEO_TEAM_TEMPLATES,
  ur as PROGRAMMATIC_MOTION_TEMPLATES,
  Un as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Gn as PluginSidebarCockpitStateSchema,
  Hn as PostprocessingStackSchema,
  la as ProgrammaticMotionParamsSchema,
  Zn as ProgrammaticMotionSceneSchema,
  ra as ProgrammaticMotionTemplateIdSchema,
  Je as ProjectDocumentSchema,
  Vn as ProposeNewStudioBotResultSchema,
  zn as StudioBotCapabilityRecordSchema,
  Wn as StudioCarrierModeSchema,
  Kn as StudioHostCapabilitiesSchema,
  et as TEAM_CREATION_HANDOFF_HINT_ZH,
  qn as TeamProvisioningError,
  Qn as TeamProvisioningResultSchema,
  fn as VENDOR_PROVENANCE,
  $o as WorkbenchApp,
  dn as WorkbenchStore,
  da as applyConfirmedBotPatchToProject,
  ba as applyTimelineEditProposalInProject,
  Xn as assertSafeCliBotRef,
  Po as buildGuidedGroupSetupPayload,
  Yn as buildMultiBotCollabPrompt,
  Ua as buildSanitizedOfferCommand,
  Oa as buildSingleBotCreationPromptZh,
  La as buildSingleBotCreationTargetHintZh,
  Fa as buildTeamCreationBotPromptZh,
  Jn as classifyStudioBotLinkState,
  Ve as createBuiltinLocalPerspectiveBots,
  Ze as createDefaultCollaborationRoomState,
  Da as createDefaultHarnessManifest,
  er as createDefaultPostprocessingStack,
  Ys as createInitialProject,
  j as createRationalTime,
  wa as createStudioHostCapabilities,
  re as createTimeRange,
  ca as fromBridgeV1ApplyBotPatch,
  tr as fromBridgeV1GitHubSyncAction,
  or as getMitTransitionManifestEntry,
  pr as getMotion3DPreset,
  Pi as getProgrammaticMotionTemplate,
  fa as inspectTimelineForProject,
  Ei as isBotPresenceActive,
  mr as listCommercialMotionTemplates,
  sr as listMitTransitionPresets,
  hr as listMotion3DPresets,
  gr as listProgrammaticMotionTemplates,
  vn as mountWorkbenchUi,
  va as proposeTimelineEditInProject,
  vr as resolveActiveClipTransitionAtPlayhead,
  br as resolveClipCommercialMotion,
  Aa as routeRoomMessage,
  ar as sanitizeSafeCliBotRef,
  ir as searchOfflineFalModels,
  Sa as selectModelForShot,
  nr as toBridgeV1Snapshot,
  fo as validateProjectInvariants
};
