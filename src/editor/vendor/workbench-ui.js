/* Bundled offline from IcestoneTech/video-studio-core@31881ddd37237b5f14423121ccd0c5c4f3a49dc5 (@ovs/workbench-ui) */
import { r as k, j as G, c as ds, R as Vt } from "./react-vendor.js";
import { ag as us, ah as ps, l as Fe, v as zt, i as hs, j as ms, ai as gs, aj as fs, f as j, e as Ce, ak as vs, al as bs, X as Q, a4 as ks, am as ys, an as Is, ao as Ps, ap as Ss, a as xs, aq as Rs, ar as Cs, as as _s, at as Ts, ae as Ms, a3 as Bs, au as As, a9 as Wt, av as Es, aw as ws, $ as Ns, ax as $s, ay as Kt, az as Ds, a0 as Os, aA as rt, aB as Ls, aC as js, aD as Fs, aE as Gs, aF as ht, a1 as Ne, aG as lt, aH as Hs, aI as qt, aJ as Us, a6 as Zs, a2 as Vs, aK as zs, aL as Ws, aM as Ks, aN as qs, aO as Qs, aP as Qt, aQ as Ge, O as Xs } from "./core-schema.js";
import { aR as Ia, aS as Pa, aT as Sa, aU as xa, aV as Ra, aW as Ca, ab as _a, aX as Ta, aY as Ma, aZ as Ba, a_ as Aa, a$ as Ea, af as wa, b0 as Na, b1 as $a, b2 as Da, b3 as Oa, b4 as La, b5 as ja, b6 as Fa, b7 as Ga, a7 as Ha, b8 as Ua, b9 as Za, ba as Va, M as za } from "./core-schema.js";
import { D as Js, a as Ys, b as ei, v as ti, d as oi, f as si, s as ii, C as ai, h as ni, A as ri, B as li, i as ci, j as di, k as ui, l as uo, m as pi, n as Xt, o as Jt, q as hi, t as Ue, u as Yt, w as eo, x as to, y as oo, z as mi, E as gi, F as fi, G as vi, H as bi, I as ki, J as yi, T as we, K as ct, L as Ii, M as so, O as Pi, P as Si, Q as xi, R as Ri, S as Ci, U as _i, V as Ti } from "./ovs-engines.js";
import { r as Mi, p as Bi, b as mt, I as Ai, W as po, B as dt, D as He, s as io, f as ho, c as Ei, a as wi, e as Ni, u as $i, d as Di, i as Oi, A as Li, P as ji, O as Fi, G as Gi, S as Hi, g as Ui, h as ut, j as Zi, k as Vi, l as zi, M as Wi, E as Ki, m as qi, n as Qi, T as Xi, o as Ze } from "./workbench-components.js";
const ao = "ovs.webgpu-compositor", no = "ovs.export-interop", ro = Js.id, gt = {
  serializeProjectToOtio: ii,
  validateOtioDocument: si,
  exportProjectToFcpxml: oi,
  validateFcpxmlDocument: ti,
  createDefaultLocalRenderSpec: ei,
  planFfmpegRender: Ys
}, Ji = [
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
function lo(T) {
  const e = T.list(), o = e.filter(
    (c) => c.kind === "mcp-external" || c.tier === "external_enhanced"
  ), t = e.filter(
    (c) => c.tier === "builtin_baseline" && !c.isMock
  ), a = Ji.filter(
    (c) => e.some(
      (m) => !m.isMock && m.capabilities.includes(c)
    )
  ), i = o.length, r = i > 0 ? "external_enhanced" : "builtin_ready", l = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", d = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : ui;
  return {
    mode: r,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: l,
    notice: d,
    coveredCapabilities: a
  };
}
function Yi() {
  return {
    manifest: {
      id: ao,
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
      const T = Date.now(), e = await Bi(), o = Math.max(0, Date.now() - T);
      return {
        connectorId: ao,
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
    async invoke(T) {
      return Mi(T);
    }
  };
}
function ea(T = gt) {
  return {
    manifest: {
      id: no,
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
        connectorId: no,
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
      return mt(e.project, e.format, {
        ...e.options,
        provider: T
      });
    }
  };
}
function ta(T = {}, e = {}) {
  const o = e.exportProvider ?? gt, t = new ai(T);
  return t.register(Yi()), t.register(ea(o)), ni(t, e.aiProviders), t.register(new ri(e.aeBridge)), t.register(new li()), t.register(new ci()), t.register(di()), t;
}
function oa(T, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new uo(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return T.register(e);
}
function sa(T, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new uo(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return T.register(e);
}
const ia = "ovs.ae.v1";
function aa(T) {
  return {
    status: T.status,
    platform: T.platform,
    aerenderPath: T.aerenderPath,
    version: T.version,
    installedPlugins: [...T.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function na(T, e) {
  const o = po.find(
    (t) => t.id === T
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
function ra(T, e) {
  const o = {};
  for (const t of T.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function la(T) {
  const e = T.audioMixSpec ?? Ue(-14), o = T.voiceProfiles?.[0] ?? null;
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
function ca(T) {
  const e = T.settings.fps, o = T.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = T.avSyncAnchors ?? [], i = a.filter((d) => d.kind === "beat_cut"), r = T.tracks.filter((d) => d.kind === "subtitle").flatMap((d) => d.clips.flatMap((c) => c.subtitleCues)), l = a.reduce((d, c) => {
    const m = c.provenance?.measuredDriftMs ?? 0;
    return m > d ? m : d;
  }, 0);
  return {
    fps: e,
    sampleRateHz: o,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(l.toFixed(2)),
    withinOneFrame: l <= t,
    beatLockedCutCount: i.length,
    alignedCueCount: r.length
  };
}
function da(T) {
  const e = [];
  for (const o of T.tracks)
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
class ua {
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
  aeHostDiagnostics = Ai;
  aeSelectedTemplateId = po[0]?.id ?? "ovs_tpl_kinetic_title";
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
  bufferedExternalSyncQueue = [];
  selectedClipId;
  playhead;
  listeners = /* @__PURE__ */ new Set();
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(e = ps(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new us(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? gt, this.connectorRegistry = o.connectorRegistry ?? ta(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new pi({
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
    return lo(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = Fe.parse(e), t = o.revision > this.publishedRevision ? o.revision : this.allocateNextRevision(), a = {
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
      invariants: zt(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: lo(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: ra(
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
      audioQc: la(e),
      syncQc: ca(e),
      botProposals: da(e),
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
    const t = hs.parse(e), a = ms.parse(o), i = this.getAuthoritativeProject(), r = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], l = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== a.id),
      a
    ], d = Xt(r, l, {
      clipId: i.selectedClipId ?? void 0
    }), c = d.valid ? Jt(d, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (p) => ({
        ...p,
        revision: m,
        assetReferences: r,
        consistencyLocks: l
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = c, this.lastTimelineError = null, this.emit(), { ok: d.valid, referencePack: c };
  }
  upsertVoiceProfile(e) {
    const o = hi(e), a = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((r) => r.id !== o.id),
      o
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${o.displayName}`,
      apply: (r) => ({
        ...r,
        revision: i,
        voiceProfiles: a
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), o;
  }
  updateAudioMixSpec(e = -14, o = {}) {
    const t = Ue(e, o), a = this.allocateNextRevision();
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
    const t = gs.parse(e), a = fs.parse(o), i = this.getAuthoritativeProject(), r = t.fps, l = Math.max(1, Math.round(r)), d = i.nodeGraphs[0]?.id ?? null, c = dt.find(
      (v) => v.id === t.recommendedLutId
    ), m = c && !i.luts.some((v) => v.id === c.id) ? [...i.luts, c] : [...i.luts], p = m.some(
      (v) => v.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, h = i.nodeGraphs.map((v) => ({
      ...v,
      nodes: v.nodes.map(
        (w) => w.kind === "lut_3d" ? { ...w, params: { ...w.params, lutId: p } } : w
      )
    })), x = He[0], P = /* @__PURE__ */ new Map();
    for (const v of [...x.assets, ...i.assetReferences ?? []])
      P.set(v.id, v);
    const C = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && P.set(C, {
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
    for (const v of a.targetAssetIds)
      P.has(v) || P.set(v, {
        id: v,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${v})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${v}.png`],
        framingAnchor: "product_hero"
      });
    const M = [...P.values()], D = /* @__PURE__ */ new Map();
    for (const v of i.consistencyLocks ?? [])
      D.set(v.id, v);
    for (const v of a.targetAssetIds) {
      const w = `lock_brand_${v}`;
      D.set(w, {
        id: w,
        assetId: v,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && D.set(`lock_${C}`, {
      id: `lock_${C}`,
      assetId: C,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const z = [...D.values()], Z = Yt({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), B = [
      ...(i.voiceProfiles ?? []).filter((v) => v.id !== Z.id),
      Z
    ], L = Ue(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const A = t.shots.map((v) => {
      const w = Math.max(1, Math.round(v.durationSec * l)), ce = {
        id: `clip_rep_${v.shotIndex + 1}`,
        name: `${String(v.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${v.framing} (${v.cameraMotion})`,
        sourceRange: Ce(
          j(0, r),
          j(w, r)
        ),
        timelineStart: j(u, r),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${v.shotIndex + 1}.mov`,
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
          framing: v.framing,
          cameraMotion: v.cameraMotion,
          visualSummary: v.visualSummary,
          cutOnBeat: v.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += w, ce;
    }), S = Math.max(
      l,
      u > 0 ? u : Math.round(t.durationSec * l)
    ), N = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * l)
    ), W = [];
    let E = 0;
    for (let v = 0; v < S; v += N)
      W.push({
        id: `beat_rep_${E + 1}`,
        time: j(v, r),
        strength: E % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(E / 4),
        beatIndex: E % 4,
        isDownbeat: E % 4 === 0
      }), E += 1;
    let X = 0;
    const re = t.shots.map((v) => {
      const w = Math.max(1, Math.round(v.durationSec * l)), he = {
        id: `cue_rep_${v.shotIndex + 1}`,
        range: Ce(
          j(X, r),
          j(w, r)
        ),
        text: v.onScreenText ?? v.voiceoverLine ?? v.visualSummary
      };
      return X += w, he;
    }), ye = i.tracks.map((v) => {
      if (v.id === "trk_v1" && A.length > 0)
        return { ...v, clips: A };
      if (v.kind === "audio" && v.clips.length > 0) {
        const w = v.clips[0];
        return {
          ...v,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...w,
              timelineStart: j(0, r),
              sourceRange: Ce(
                j(0, r),
                j(S, r)
              ),
              beatMarkers: W
            }
          ]
        };
      }
      if (v.kind === "subtitle" && v.clips.length > 0 && re.length > 0) {
        const w = v.clips[0];
        return {
          ...v,
          clips: [
            {
              ...w,
              timelineStart: j(0, r),
              sourceRange: Ce(
                j(0, r),
                j(S, r)
              ),
              subtitleCues: re
            }
          ]
        };
      }
      return v;
    }), le = Xt(M, z, {
      clipId: A[0]?.id
    }), pe = le.valid ? Jt(le, { tier: "builtin_baseline" }) : null, ie = this.allocateNextRevision(), _ = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: ie,
      settings: {
        ...i.settings,
        fps: r
      },
      luts: m,
      nodeGraphs: h,
      tracks: ye,
      selectedClipId: A[0]?.id ?? i.selectedClipId,
      playhead: j(0, r),
      assetReferences: M,
      consistencyLocks: z,
      voiceProfiles: B,
      audioMixSpec: {
        ...L,
        ducking: {
          ...L.ducking,
          dialogueTrackIds: [...L.ducking.dialogueTrackIds],
          bgmTrackIds: [...L.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => _
    }), this.publishedRevision = ie, this.lastCompiledReferencePack = pe, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: pe,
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
    const o = this.getAuthoritativeProject(), t = He.find((_) => _.id === e.assetPackId) ?? He[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", r = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const _ of [...t.assets, ...o.assetReferences ?? []])
      l.set(_.id, _);
    const d = /* @__PURE__ */ new Map();
    for (const _ of [...t.locks, ...o.consistencyLocks ?? []])
      d.set(_.id, _);
    const c = [...l.values()], m = [...d.values()], p = await this.consistencyEngine.compile({
      assets: c,
      locks: m,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), h = Yt({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), x = [
      ...(o.voiceProfiles ?? []).filter((_) => _.id !== h.id),
      h
    ], P = Ue(a, {
      sampleRateHz: 48e3
    }), C = e.lutId ?? o.luts[0]?.id ?? null, M = C !== null ? dt.find((_) => _.id === C) : void 0, D = M && !o.luts.some((_) => _.id === M.id) ? [...o.luts, M] : [...o.luts], z = C !== null && D.some((_) => _.id === C) ? o.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (v) => v.kind === "lut_3d" ? { ...v, params: { ...v.params, lutId: C } } : v
      )
    })) : o.nodeGraphs, Z = o.settings.fps, B = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), L = io(B, r, 48e3), u = eo({
      samples: L,
      sampleRateHz: 48e3,
      fps: Z
    }), A = o.tracks.map((_) => {
      if (_.kind !== "audio" || _.locked || _.clips.length === 0)
        return _;
      const v = _.clips[0];
      return {
        ..._,
        clips: [
          {
            ...v,
            beatMarkers: [...u.markers]
          },
          ..._.clips.slice(1)
        ]
      };
    }), S = e.creativeBrief.trim() || o.name;
    let N = {
      ...o,
      luts: D,
      nodeGraphs: z,
      tracks: A,
      assetReferences: c,
      consistencyLocks: m,
      voiceProfiles: x,
      audioMixSpec: {
        ...P,
        ducking: {
          ...P.ducking,
          dialogueTrackIds: [...P.ducking.dialogueTrackIds],
          bgmTrackIds: [...P.ducking.bgmTrackIds]
        }
      }
    };
    const W = N.tracks.find((_) => _.kind === "video");
    let E = 0;
    W && !W.locked && W.clips.length > 0 && (E = to(N, {
      trackId: W.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(Z))
    }).cuts.length, N = oo(N, {
      trackId: W.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(Z)),
      tier: p.tier
    }));
    const X = N.tracks.find((_) => _.kind === "subtitle"), re = N.tracks.find((_) => _.kind === "audio");
    if (X && !X.locked && X.clips[0] && re?.clips[0]) {
      const _ = S.split(/[.!?。\n]+/).map((w) => w.trim()).filter((w) => w.length > 0), v = mi({
        scriptLines: _.length > 0 ? _ : [S],
        audioDurationSec: B,
        fps: Z,
        videoTrackId: W?.id ?? "trk_v1",
        videoClipId: W?.clips[0]?.id ?? "clip_hook",
        audioTrackId: re.id,
        audioClipId: re.clips[0].id
      });
      v.ok && (N = gi(N, {
        trackId: X.id,
        clipId: X.clips[0].id,
        alignment: v
      }));
    }
    const ye = this.allocateNextRevision(), le = {
      ...N,
      revision: ye
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${a} LUFS)`,
      apply: () => le
    }), this.publishedRevision = ye, this.lastCompiledReferencePack = p.pack;
    const pe = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || r),
      snappedCuts: E,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = pe, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const ie = zt(le);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: pe,
      targetLufs: a,
      voiceProfileId: h.id,
      invariantsValid: ie.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${E} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((B) => B.kind === "video"), r = o.tracks.filter((B) => B.kind === "audio"), l = r[0], d = r.find((B) => B.locked), c = r.reduce(
      (B, L) => B + L.clips.reduce((u, A) => u + A.beatMarkers.length, 0),
      0
    );
    if (i?.locked || d)
      return this.lastTimelineError = i?.locked && d ? `视频轨「${i.name}」与音频轨「${d.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${d.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: c,
        estimatedBpm: a,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!l?.clips.some((B) => B.beatMarkers.length > 0);
    let p = o, h = c, x = a, P = 0;
    if (!m || e.redetect) {
      const B = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), L = io(B, a, 48e3), u = eo({
        samples: L,
        sampleRateHz: 48e3,
        fps: t
      });
      h = u.markers.length, x = Math.round(u.estimatedBpm || a), P = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((A) => {
          if (A.kind !== "audio" || A.locked || A.clips.length === 0)
            return A;
          const S = A.clips[0];
          return {
            ...A,
            clips: [
              { ...S, beatMarkers: [...u.markers] },
              ...A.clips.slice(1)
            ]
          };
        })
      };
    }
    const C = p.tracks.find((B) => B.kind === "video");
    let M = 0;
    C && !C.locked && C.clips.length > 0 && (M = to(p, {
      trackId: C.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = oo(p, {
      trackId: C.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const D = this.allocateNextRevision(), z = {
      ...p,
      revision: D
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${x} BPM beats`,
      apply: () => z
    }), this.publishedRevision = D;
    const Z = {
      detectedBeats: h,
      estimatedBpm: x,
      snappedCuts: M,
      elapsedMs: P,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = Z, this.lastTimelineError = null, this.emit(), Z;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = ho(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = He[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], r = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], l = await this.consistencyEngine.compile({
      assets: i,
      locks: r,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), d = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), c = l.pack.promptConstraintBlock ? `${d}
${l.pack.promptConstraintBlock}` : d, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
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
      prompt: c,
      seed: l.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (x) => ({
        ...x,
        revision: h,
        assetReferences: i,
        consistencyLocks: r,
        tracks: x.tracks.map((P) => ({
          ...P,
          clips: P.clips.map(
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
      promptInjected: c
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
    const o = oa(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = sa(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[ro];
    if (t) {
      const a = t.diagnostics.hostStatus, i = t.diagnostics.platform, r = t.diagnostics.version, l = t.diagnostics.aerenderPath, d = t.diagnostics.remoteNodeHealthy, c = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: c,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof r == "string" ? r : null,
        aerenderPath: typeof l == "string" ? l : null,
        remoteNodeHealthy: !!d,
        activeTier: c === "ready" ? "local_aerender" : "native_motion_webgpu"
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, r = t.targetTrackId ?? a.tracks.find((h) => h.clips.some((x) => x.id === i))?.id ?? a.tracks.find((h) => h.kind === "video")?.id, d = await new fi({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: a.id,
      request: e,
      providers: o,
      ...r ? { targetTrackId: r } : {},
      ...i ? { targetClipId: i } : {},
      mockMode: t.mockMode,
      allowMockFallback: t.allowMockFallback ?? !0,
      timeoutMs: t.timeoutMs
    }), c = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const h of d.results) {
      const x = `take_${h.variant.id}`;
      if (m[h.variant.id] = {
        isMock: h.isMock,
        takeId: x,
        ...h.resolution ? {
          resolution: `${h.resolution.width}x${h.resolution.height}`
        } : {},
        durationSeconds: d.batch.durationSeconds,
        fallbackUsed: h.fallbackUsed
      }, h.variant.status === "succeeded" && i) {
        const P = vi(h, d.batch, {
          takeId: x
        });
        c.push(
          bi({
            take: P,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${d.batch.id} (${o.join(", ")})`,
      apply: (h) => ({
        ...h,
        revision: p,
        generationBatches: [d.batch, ...h.generationBatches],
        tracks: i && c.length > 0 ? h.tracks.map((x) => ({
          ...x,
          clips: x.clips.map(
            (P) => P.id !== i ? P : {
              ...P,
              takes: [...P.takes, ...c]
            }
          )
        })) : h.tracks
      })
    }), this.publishedRevision = p, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), d;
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
    return ki({
      template: e,
      hostDiscovery: aa(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? na(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        ro,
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
      const d = this.getAuthoritativeProject(), c = this.commitAeRoundTrip({
        clipId: e,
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
    } catch (r) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: r instanceof Error ? r.message : String(r)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = yi({
      ...e,
      project: o
    });
    if (!t.ok || !t.applied)
      return t;
    const a = this.allocateNextRevision(), i = {
      ...t.project,
      revision: a,
      tracks: t.project.tracks.map(
        (r) => r.id !== t.trackId ? r : {
          ...r,
          clips: r.clips.map(
            (l) => l.id !== t.clipId ? l : {
              ...l,
              metadata: {
                ...l.metadata ?? {},
                aeBridgeSchemaVersion: ia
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
      if (l instanceof we)
        return this.lastTimelineError = l.message, this.emit(), !1;
      throw l;
    }
    if (a.revision === t.revision)
      return !1;
    const i = this.allocateNextRevision(), r = {
      ...a,
      revision: i
    };
    return this.history.execute({
      label: e,
      apply: () => r
    }), this.publishedRevision = i, r.selectedClipId !== t.selectedClipId && (this.selectedClipId = r.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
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
      (o) => ct(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => ct(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => ct(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Ii(t, e, o)
    );
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => so(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => so(i, e, j(a, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((c) => c.kind === "video").length + 1;
    let a = `trk_v${t}`, i = t;
    for (; e.tracks.some((c) => c.id === a); )
      i += 1, a = `trk_v${i}`;
    const r = {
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
    for (let c = 0; c < e.tracks.length; c += 1)
      e.tracks[c].kind === "video" && (l = c + 1);
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${r.name}`,
      apply: (c) => {
        const m = [...c.tracks];
        return m.splice(l, 0, r), {
          ...c,
          revision: d,
          tracks: m
        };
      }
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), r;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((c) => c.kind === "audio").length + 1;
    let a = `trk_a${t}`, i = t;
    for (; e.tracks.some((c) => c.id === a); )
      i += 1, a = `trk_a${i}`;
    const r = {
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
    for (let c = 0; c < e.tracks.length; c += 1)
      e.tracks[c].kind === "audio" && (l = c + 1);
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${r.name}`,
      apply: (c) => {
        const m = [...c.tracks];
        return m.splice(l, 0, r), {
          ...c,
          revision: d,
          tracks: m
        };
      }
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), r;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const a = t.settings.fps, i = t.tracks.find((P) => P.id === e);
        if (!i)
          throw new we(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new we(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new we(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new we(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const r = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let l = Math.max(0, Math.round(o.atFrame)), d = t;
        if (o.mode === "append") {
          let P = 0;
          for (const C of i.clips)
            P = Math.max(
              P,
              C.timelineStart.value + C.sourceRange.duration.value
            );
          l = P;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((C) => {
          const M = C.timelineStart.value, D = M + C.sourceRange.duration.value;
          return M < l + r && D > l;
        }) && (d = {
          ...t,
          tracks: t.tracks.map(
            (C) => C.id !== e ? C : {
              ...C,
              clips: C.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > l ? {
                ...M,
                timelineStart: j(
                  M.timelineStart.value + r,
                  a
                )
              } : M)
            }
          )
        });
        const c = /* @__PURE__ */ new Set();
        for (const P of d.tracks)
          for (const C of P.clips) c.add(C.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, h = 2;
        for (; c.has(p); )
          p = `${m}_${h}`, h += 1;
        const x = {
          id: p,
          name: o.label,
          sourceRange: Ce(
            j(0, a),
            j(r, a)
          ),
          timelineStart: j(l, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: Ce(
              j(0, a),
              j(r, a)
            )
          },
          activeTakeId: null,
          takes: [],
          nodeGraphId: d.nodeGraphs[0]?.id ?? null,
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          enabled: !0,
          metadata: {
            mediaAssetId: o.mediaAssetId,
            mediaDurationFrames: r
          }
        };
        return Pi(d, e, x);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => Si(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => xi(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Ri(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Ci(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => _i(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => Ti(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = vs.parse(t), r = this.history.current.nodeGraphs.find((c) => c.id === e), l = r?.nodes.find(
      (c) => c.id === o && c.kind === "color_grade"
    );
    if (!r || !l || l.kind !== "color_grade")
      return !1;
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${o}`,
      apply: (c) => ({
        ...c,
        revision: d,
        nodeGraphs: c.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === o && p.kind === "color_grade" ? { ...p, params: a } : p
            )
          }
        )
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, o, t, a) {
    const i = Math.min(
      1,
      Math.max(0, Number.isFinite(a) ? a : 1)
    ), r = this.history.current, l = r.nodeGraphs.find((p) => p.id === e), d = l?.nodes.find((p) => p.id === o && p.kind === "lut_3d");
    if (!l || !d || d.kind !== "lut_3d")
      return !1;
    const c = t !== null && !r.luts.some((p) => p.id === t) ? dt.find((p) => p.id === t) : void 0;
    if (t !== null && !r.luts.some((p) => p.id === t) && !c)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (p) => ({
        ...p,
        revision: m,
        luts: c && !p.luts.some((h) => h.id === c.id) ? [...p.luts, c] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (x) => x.id === o && x.kind === "lut_3d" ? {
                ...x,
                params: { lutId: t, intensity: i }
              } : x
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const i = this.history.current.nodeGraphs.find((c) => c.id === e), r = i?.nodes.find((c) => c.id === o);
    if (!i || !r)
      return !1;
    const l = t ?? !r.enabled;
    if (l === r.enabled)
      return !1;
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `${l ? "Enable" : "Bypass"} pass ${o}`,
      apply: (c) => ({
        ...c,
        revision: d,
        nodeGraphs: c.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === o ? { ...p, enabled: l } : p
            )
          }
        )
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, o = {}) {
    return mt(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, r = Ei(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), l = mt(
      {
        ...t,
        revision: a,
        exportManifests: [...t.exportManifests, r]
      },
      e,
      {
        ...o,
        provider: this.exportProvider
      }
    );
    return this.history.execute({
      label: `Queue ${e.toUpperCase()} export plan`,
      apply: (d) => ({
        ...d,
        revision: a,
        exportManifests: [...d.exportManifests, r]
      })
    }), this.publishedRevision = a, this.lastExportPreview = l, this.exportStatusMessage = `Validated ${e.toUpperCase()} export (${i} · ${l.fileName}).`, this.lastTimelineError = null, this.emit(), r;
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
    const o = this.getAuthoritativeProject(), t = bs(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), l = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", d = Q[l], c = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: l,
      targetAnchor: i.targetAnchor ?? d.defaultAnchor,
      summaryZh: i.summaryZh ?? `${d.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
      proposalId: i.patchId
    }, m = {
      botId: i.authorBotId,
      role: l,
      displayNameZh: d.displayNameZh,
      colorHex: d.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? d.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: r,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${c.summaryZh}`,
      apply: (h) => {
        const x = (h.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== i.patchId
        ), P = (h.botPresence ?? []).filter(
          (M) => M.botId !== m.botId
        ), C = (h.botActions ?? []).slice(-49);
        return {
          ...h,
          revision: p,
          updatedAt: r,
          pendingBotPatches: [...x, i],
          botPresence: [...P, m],
          botActions: [...C, c],
          ...h.orcaConnection ? {
            orcaConnection: {
              ...h.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: r
            }
          } : {}
        };
      }
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (x) => x.patchId === e
    );
    if (!t)
      return { ok: !1, error: `未找到提案 ${e}` };
    const a = (/* @__PURE__ */ new Date()).toISOString(), i = {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: o.revision
    };
    let r;
    try {
      r = ks(o, i, {
        timestamp: a
      });
    } catch (x) {
      const P = x instanceof Error ? x.message : String(x);
      return this.lastTimelineError = P, this.emit(), { ok: !1, error: P };
    }
    const l = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", d = Q[l], c = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: l,
      targetAnchor: t.targetAnchor ?? d.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? d.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, m = this.allocateNextRevision(), p = r.pendingBotPatches ?? [], h = {
      ...r,
      revision: m,
      updatedAt: a,
      botPresence: (r.botPresence ?? []).map(
        (x) => x.botId === t.authorBotId ? {
          ...x,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : x
      ),
      botActions: [...(r.botActions ?? []).slice(-49), c],
      ...r.orcaConnection ? {
        orcaConnection: {
          ...r.orcaConnection,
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
          (r) => r.patchId !== e
        )
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (d) => d.patchId === e
    );
    if (!t) return null;
    const a = (/* @__PURE__ */ new Date()).toISOString(), i = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, r = {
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
      apply: (d) => ({
        ...d,
        revision: l,
        updatedAt: a,
        pendingBotPatches: [
          ...(d.pendingBotPatches ?? []).filter((c) => c.patchId !== e),
          r
        ]
      })
    }), this.publishedRevision = l, this.emit(), r;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (l) => ys.parse(l)
    ), a = o ? Is.parse(o) : void 0, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: a ? `Bot 动态：${a.summaryZh}` : "更新多 Bot 在线指针",
      apply: (l) => ({
        ...l,
        revision: i,
        updatedAt: r,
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
    }, a = Ps.parse({
      ...t,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), i = this.allocateNextRevision();
    this.history.execute({
      label: `更新 Orca 协同状态 (${a.liveSyncPhase})`,
      apply: (r) => ({
        ...r,
        revision: i,
        orcaConnection: a
      })
    }), this.publishedRevision = i, this.emit();
  }
  setGitHubBinding(e) {
    const o = Ss.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), l = i.tracks.find((P) => P.kind === "video")?.clips ?? [], d = l[1]?.id ?? l[0]?.id ?? "clip_hero", c = l[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Q["director-bot"].displayNameZh,
        colorHex: Q["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${c}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      },
      {
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        displayNameZh: Q["visual-grade-bot"].displayNameZh,
        colorHex: Q["visual-grade-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "zone:preview",
        relativeOffset: { x: 0.62, y: 0.42 },
        actionBubbleZh: "生成电影级暖调高对比调色提案，可点分屏对比",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      },
      {
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        displayNameZh: Q["audio-beat-bot"].displayNameZh,
        colorHex: Q["audio-beat-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:A1",
        relativeOffset: { x: 0.36, y: 0.45 },
        actionBubbleZh: "已对齐 120 拍重音并优化人声背景压低",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      },
      {
        botId: "edit-export-bot",
        role: "edit-export-bot",
        displayNameZh: Q["edit-export-bot"].displayNameZh,
        colorHex: Q["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      }
    ], p = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${c}`,
        summaryZh: "完成 15s 品牌大片三段分镜编排与主镜头锁定",
        timestampIso: r
      },
      {
        id: `act_demo_vis_${Date.now() + 1}`,
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        targetAnchor: "zone:preview",
        summaryZh: "提交温暖电影质感调色提案（支持分屏对比）",
        timestampIso: r,
        proposalId: "patch_demo_visual_grade"
      },
      {
        id: `act_demo_aud_${Date.now() + 2}`,
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        targetAnchor: "track:A1",
        summaryZh: "提交副歌重拍卡点与旁白清晰度优化提案",
        timestampIso: r,
        proposalId: "patch_demo_audio_beat"
      },
      {
        id: `act_demo_edt_${Date.now() + 3}`,
        botId: "edit-export-bot",
        role: "edit-export-bot",
        targetAnchor: "track:S1",
        summaryZh: "提交品牌中文主字幕与片尾动态标版提案",
        timestampIso: r,
        proposalId: "patch_demo_subtitle_title"
      }
    ], h = this.allocateNextRevision(), x = [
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
            clipId: d,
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
        revision: h,
        updatedAt: r,
        botPresence: m,
        botActions: [...(P.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: x
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: x.map((P) => P.patchId),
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
      const d = o.includes("分支") || t.includes("branch") ? "create_variant_branch" : t.includes("pr") || o.includes("评审") ? "open_review_pr" : o.includes("初始化") || o.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: d,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${d}）`
      };
    }
    const a = this.getAuthoritativeProject(), i = `patch_nl_${Date.now().toString(36)}`;
    let r;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const d = o.includes("冷") || t.includes("cool"), c = o.includes("亮") || t.includes("bright");
      r = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        gradeParams: {
          temperature: d ? -0.3 : 0.36,
          exposure: c ? 0.35 : 0.16,
          contrast: 1.15,
          saturation: 1.14,
          lutStrength: 0.85
        },
        summaryZh: `调色方案：${o}`,
        targetAnchor: "zone:preview"
      };
    } else if (o.includes("节拍") || o.includes("卡点") || o.includes("重拍") || o.includes("副歌") || o.includes("配音") || o.includes("人声") || o.includes("音频") || o.includes("背景") || t.includes("beat") || t.includes("audio") || t.includes("voice"))
      r = {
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
      r = {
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
      const d = a.tracks.find((c) => c.kind === "video")?.clips[0] ?? null;
      r = {
        patchId: i,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        timelineEdits: d ? [
          {
            action: "trim_clip",
            trackId: "V1",
            clipId: d.id,
            payload: { durationSec: 3.5 }
          }
        ] : [],
        summaryZh: `镜头节奏方案：${o}`,
        targetAnchor: d ? `clip:${d.id}` : "track:V1"
      };
    }
    const l = this.proposeBotPatch({
      schemaVersion: xs,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: a.id,
      expectedRevision: a.revision,
      patch: r
    });
    return l.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: r,
      summaryZh: `已提交提案：${r.summaryZh ?? r.patchId}`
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
    const o = Fe.parse(e);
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
    const r = /* @__PURE__ */ new Map();
    for (const h of t.botActions ?? [])
      r.set(h.id, h);
    for (const h of e.botActions ?? [])
      r.set(h.id, h);
    const l = new Map(
      (t.pendingTimelineProposals ?? []).map((h) => [h.proposalId, h])
    );
    for (const h of e.pendingTimelineProposals ?? [])
      l.set(h.proposalId, h);
    const d = new Map(
      (t.pendingNeedsMeCards ?? []).map((h) => [h.decisionId, h])
    );
    for (const h of e.pendingNeedsMeCards ?? [])
      d.set(h.decisionId, h);
    const c = o.preserveLocalTracks ? t.tracks : e.tracks.map((h) => {
      const x = t.tracks.find((M) => M.id === h.id);
      if (!x) return h;
      const P = new Set(h.clips.map((M) => M.id)), C = x.clips.filter(
        (M) => !P.has(M.id)
      );
      return C.length === 0 ? h : {
        ...h,
        clips: [...h.clips, ...C]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, p = Fe.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: m,
      tracks: c,
      botPresence: Array.from(i.values()),
      botActions: Array.from(r.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
      pendingTimelineProposals: Array.from(l.values()),
      pendingNeedsMeCards: Array.from(d.values()),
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
    return Rs(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Cs(o, e);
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
    }, i = _s(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: a.actor,
      needsMeApproved: a.needsMeApproved,
      ...a.approvedDecisionId !== void 0 ? { approvedDecisionId: a.approvedDecisionId } : {}
    });
    if (!i.ok)
      return this.lastTimelineError = i.messageZh, this.emit(), i;
    const r = this.allocateNextRevision(), l = {
      ...i.project,
      revision: r
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => l
    }), this.publishedRevision = r, l.selectedClipId !== t.selectedClipId && (this.selectedClipId = l.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...i,
      appliedRevision: r,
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
          (r) => r.proposalId !== e
        ),
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
          (r) => r.decisionId !== t.needsMeDecisionId && r.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = a, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e) {
    const o = Ts.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = Ms.parse({
      ...o.budgetGuard ?? Bs,
      ...e,
      autoFallbackToAskOnCap: !0
    }), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${t.runCostCapUsd.toFixed(2)} / $${t.projectCostCapUsd.toFixed(2)} / $${t.cycleCostCapUsd.toFixed(2)})`,
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: i,
        budgetGuard: t
      })
    }), this.publishedRevision = a, this.emit(), t;
  }
  updateModelPoolConfig(e) {
    const o = this.getAuthoritativeProject(), t = As.parse({
      ...o.modelPoolConfig ?? Wt,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${t.enabledModelIds.length} 个云端模型）`,
      apply: (r) => ({
        ...r,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Wt;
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
      (i) => Es({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = ws.parse({
      ...o.autoApprovePolicy ?? Ns,
      ...e
    }), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: t.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: i,
        autoApprovePolicy: t
      })
    }), this.publishedRevision = a, this.emit(), t;
  }
  planExecution(e) {
    const o = this.getAuthoritativeProject(), t = $s(o, e);
    if (this.activeExecutionPlan = t.proposal, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), l = Fe.parse({
        ...o,
        revision: i,
        updatedAt: r,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (d) => d.decisionId !== a.decisionId && d.planId !== t.proposal.planId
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
    const o = this.getAuthoritativeProject(), t = Kt(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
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
                (x) => x.planId !== e.plan.planId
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
            (x) => x.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = p, this.emit(), t;
    }
    const i = this.allocateNextRevision(), r = {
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
    }, d = Kt(r, {
      plan: l,
      action: "approve_plan",
      timestampIso: a
    }), c = d.ok && !d.cancelled ? d.approvedPlan : l, m = d.ok && !d.cancelled ? d.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = c, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${c.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: c,
      approvalToken: m
    };
  }
  async executeActivePlanDemo(e = {}) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, t = this.getAuthoritativeProject(), a = await Ds(t, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: async (m) => e.simulateFailureStepId && m.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
        ok: !0,
        actualCostUsd: m.estimatedCostUsd,
        outputUri: `ovs://generated/${m.stepId}_${m.inputFingerprintSha256.slice(0, 8)}.mov`
      }
    }), i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const m of t.stepFingerprintCache ?? [])
      l.set(m.fingerprintSha256, m);
    for (const m of a.newCacheEntries)
      l.set(m.fingerprintSha256, m);
    const d = (t.pendingNeedsMeCards ?? []).filter(
      (m) => m.planId !== o.planId
    ), c = a.needsMeCard ? [...d, a.needsMeCard] : d;
    return this.history.execute({
      label: a.ok ? `完成生成执行（花费 $${a.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${a.haltedReasonCode ?? "PAUSED"})`,
      apply: (m) => ({
        ...m,
        revision: i,
        updatedAt: r,
        permissionMode: a.nextPermissionMode,
        costLedger: [...m.costLedger ?? [], ...a.newLedgerEntries],
        cycleSpentUsd: Number(
          (Math.max(
            m.cycleSpentUsd ?? 0,
            Os(m.costLedger)
          ) + a.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: c
      })
    }), this.publishedRevision = i, a.ok && (this.activeExecutionPlan = null), this.emit(), a;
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
        fingerprintSha256: rt({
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
        fingerprintSha256: rt({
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
        fingerprintSha256: rt({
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
    ), i = a && e.length === 1 ? Ls(t, a, e[0], o) : js(t, e, o), r = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = {
      ...i.session,
      baseRevision: r,
      sourcePatches: i.session.sourcePatches.map((p) => ({
        ...p,
        expectedRevision: r
      })),
      candidates: i.session.candidates.map((p) => ({
        ...p,
        patchPayload: {
          ...p.patchPayload,
          expectedRevision: r
        }
      }))
    }, c = [
      ...(t.conflictSessions ?? []).filter(
        (p) => p.conflictId !== d.conflictId
      ),
      d
    ], m = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (p) => p.conflictId !== d.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${d.conflictId})`,
      apply: (p) => ({
        ...p,
        revision: r,
        updatedAt: l,
        conflictSessions: c,
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = r, this.emit(), {
      ...i,
      session: d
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
    const o = this.getAuthoritativeProject(), t = Fs(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: d,
            updatedAt: c,
            conflictSessions: (m.conflictSessions ?? []).map(
              (p) => p.conflictId === e.conflictId && p.status !== "resolved" ? {
                ...p,
                baseRevision: d,
                sourcePatches: p.sourcePatches.map((h) => ({
                  ...h,
                  expectedRevision: d
                })),
                candidates: p.candidates.map((h) => ({
                  ...h,
                  patchPayload: {
                    ...h.patchPayload,
                    expectedRevision: d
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
        }), this.publishedRevision = d, this.emit();
      }
      return t;
    }
    const a = this.allocateNextRevision(), i = a === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (d) => d.auditId === t.auditRecord.auditId ? Object.freeze({ ...d, appliedRevision: a }) : d
    ), r = {
      ...t.project,
      revision: a,
      conflictAuditLog: i
    }, l = i?.[i.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => r
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: l,
      project: r
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = Gs(o, e);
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
          (r) => r.decisionId !== e
        )
      })
    }), this.publishedRevision = t, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const o = this.getAuthoritativeProject();
    return o.collaborationRoom ? o.collaborationRoom : ht(
      e.length > 0 ? e : Ne(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? ht(
      Ne(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...a,
      roomMode: o?.roomMode ?? a.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : a.linkedBotIds,
      defaultResponderBotId: e
    }, r = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `切换默认负责人 (${e ?? "未指定"})`,
      apply: (d) => ({
        ...d,
        revision: r,
        updatedAt: l,
        defaultResponderBotId: e,
        linkedBotIds: i.linkedBotIds,
        collaborationRoom: i
      })
    }), this.publishedRevision = r, this.emit(), i;
  }
  syncDiscoveredStudioBots(e) {
    const o = this.getAuthoritativeProject(), t = o.collaborationRoom, a = e.filter(
      (p) => p.origin === "orca_real_bot" && p.linkState === "linked_ready"
    ), i = a.length > 0 ? "orca_linked_group" : "local_builtin_studio", r = a.map((p) => p.botId);
    let l = t?.defaultResponderBotId ?? o.defaultResponderBotId ?? null;
    i === "orca_linked_group" ? (!l || !e.some((p) => p.botId === l)) && (l = a.find((p) => p.isDefaultLead)?.botId ?? a[0]?.botId ?? null) : (!l || !Ne().some((p) => p.botId === l)) && (l = "director-bot");
    const d = {
      roomMode: i,
      defaultResponderBotId: l,
      linkedBotIds: r,
      messages: t?.messages ?? []
    }, c = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (p) => ({
        ...p,
        revision: c,
        updatedAt: m,
        linkedBotIds: r,
        defaultResponderBotId: l,
        collaborationRoom: d
      })
    }), this.publishedRevision = c, this.emit(), d;
  }
  appendCollaborationMessages(e, o = []) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const t = e.map((d) => lt.parse(d)), a = this.getCollaborationRoom(o), i = {
      ...a,
      messages: [...a.messages, ...t]
    }, r = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "追加协作消息",
      apply: (d) => ({
        ...d,
        revision: r,
        updatedAt: l,
        collaborationRoom: i
      })
    }), this.publishedRevision = r, this.emit(), i;
  }
  updateCollaborationMessageTurnState(e, o) {
    const a = this.getAuthoritativeProject().collaborationRoom;
    if (!a) return;
    let i = !1;
    const r = a.messages.map((c) => c.messageId !== e || !c.turnTrace ? c : (i = !0, {
      ...c,
      turnTrace: {
        ...c.turnTrace,
        state: o,
        toolCalls: c.turnTrace.toolCalls.map(
          (m) => o === "interrupted" && m.status === "running" ? { ...m, status: "interrupted" } : m
        )
      }
    }));
    if (!i) return;
    const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `更新协作轮次状态 (${o})`,
      apply: (c) => ({
        ...c,
        revision: l,
        updatedAt: d,
        collaborationRoom: {
          ...a,
          messages: r
        }
      })
    }), this.publishedRevision = l, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ne(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = this.getCollaborationRoom(t), i = Hs(a, t, {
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
    const r = (/* @__PURE__ */ new Date()).toISOString(), l = e.sourceCarrier ?? "desktop-standalone", d = `msg_u_${qt(`${a.messages.length}:${e.content}:${r}`).slice(0, 10)}`, c = lt.parse({
      messageId: d,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      mentions: [...i.mentions],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: l,
      createdAtIso: r
    }), m = i.routedToBotIds[0], h = t.find((u) => u.botId === m)?.displayName ?? "分镜导演", x = Date.now();
    let P, C = "", M = "ovs.timeline.inspect", D = "已完成当前工程时间线与参数检查";
    if (i.slashCommand === "/plan") {
      const u = this.runDemoCostApprovalScenario();
      M = "ovs_plan_execution", D = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}`, C = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else if (i.slashCommand === "/route-models") {
      const u = this.previewShotModelRouting(!0), A = u.filter(
        (S) => S.chosenChannel === "local_motion_graphic_ae"
      ).length;
      M = "ovs_select_shot_model", D = `${A} 镜走本地动效 $0.00，${u.length - A} 镜走已选云端模型`, C = `智能镜头选模完成：${A} 个文字/包装镜头直走本地动效 $0.00，${u.length - A} 个实拍主镜匹配已勾选云端模型。`;
    } else {
      const u = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), A = i.slashCommand === "/grade" ? u || "把画面调暖一点" : i.slashCommand === "/beat-snap" ? u || "副歌重拍再卡紧一点" : u || "优化当前片段节奏与画面表现", S = this.dispatchNaturalLanguageInstruction(A);
      P = S.patch?.patchId, M = S.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", D = S.summaryZh, C = S.summaryZh;
    }
    const z = Math.max(4, Date.now() - x), Z = `msg_b_${qt(`${d}:${m}:${r}`).slice(0, 10)}`, B = (e.attachments?.length ?? 0) + i.extractedFilePaths.length, L = lt.parse({
      messageId: Z,
      senderType: "bot",
      senderId: m,
      senderName: h,
      content: C,
      mentions: [],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: l,
      ...P ? { linkedProposalId: P } : {},
      turnTrace: {
        turnId: `turn_${Z}`,
        state: "done",
        thinkingSummary: i.routingKind === "explicit_mention" ? `已按 @点名路由至「${h}」（默认负责人保持不变）${B > 0 ? `，读取 ${B} 个附加素材` : ""}。` : i.isOfflineBuiltin ? `当前为内置本地视角（0-MCP 离线模式），由「${h}」生成提案供你确认${B > 0 ? `，已关联 ${B} 个本地文件` : ""}。` : `已路由至默认负责人「${h}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${Z}`,
            toolName: M,
            argsPreview: JSON.stringify({
              routing: i.routingKind,
              attachments: B,
              slashCommand: i.slashCommand ?? null
            }),
            durationMs: z,
            status: "succeeded",
            outputSummary: D
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([c, L], t), {
      ok: !0,
      statusCode: 200,
      userMessage: c,
      replyMessage: L,
      routedToBotIds: i.routedToBotIds,
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      summaryZh: C,
      ...P ? { linkedPatchId: P } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return wi(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ni(e, this.getAuthoritativeProject());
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
async function pa(T) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: r } = T;
  let l = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (!l && a?.bindAndWatchProjectFile && (l = await r(), !l))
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
    const d = o?.repoFullName?.trim(), c = await a.runGitHubAction({
      action: e,
      projectFilePath: l,
      ...d ? { repoFullName: d } : {},
      ...o?.branchName ? { branchName: o.branchName } : {},
      ...o?.commitMessage ? { commitMessage: o.commitMessage } : {},
      ...o?.prTitle ? { prTitle: o.prTitle } : {}
    });
    if (t.setGitHubBinding(c.binding), c.ok) {
      const m = [];
      return c.repoUrl && m.push(c.repoUrl), c.commitSha && m.push(`提交 ${c.commitSha.slice(0, 8)}`), c.prUrl && m.push(`PR ${c.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: c.message && /[\u4e00-\u9fff]/.test(c.message) ? m.length > 0 && !m.every((h) => c.message.includes(h)) ? `${c.message}（${m.join(" · ")}）` : c.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Ze(c.message ?? "", c.errorCode)
    };
  } catch (d) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Ze(d)
    };
  }
}
const pt = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Zs,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function co({
  store: T,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: r = !1,
  initialOrcaPopoverOpen: l = !1,
  initialGitHubPopoverOpen: d = !1,
  initialSplitCompareOpen: c = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: h = "import-group",
  initialProvisioningMode: x = "safe_bridge_guided",
  initialExistingGroups: P,
  initialPluginProposalsPopoverOpen: C = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: D = null,
  initialRoomMessages: z,
  initialTheme: Z = "dark",
  botClockNowMs: B
} = {}) {
  const L = k.useMemo(
    () => Us(o),
    [o]
  ), u = k.useMemo(
    () => T ?? new ua(),
    [T]
  ), A = k.useRef(null), S = $i(A), [N, W] = k.useState(
    () => u.getSnapshot()
  ), [E, X] = k.useState(t), [re, ye] = k.useState(Z), [le, pe] = k.useState(
    r
  ), [ie, _] = k.useState(
    l
  ), [v, w] = k.useState(
    d
  ), [he, ce] = k.useState(!1), [$e, _e] = k.useState(
    C
  ), [Ve, ft] = k.useState(
    m
  ), [mo, J] = k.useState(null), [go, ae] = k.useState("info"), [fo, me] = k.useState(null), [ze, vt] = k.useState(
    p
  ), [vo, bo] = k.useState(h), [de, We] = k.useState(x), [bt, kt] = k.useState(() => P ?? []), [ko, yt] = k.useState(!1), [yo, Ie] = k.useState(!1), [Io, De] = k.useState(null), [Po, Y] = k.useState(null), [So, ne] = k.useState("info"), [xo, Ke] = k.useState(!1), [Ro, qe] = k.useState(!1), [Co, ee] = k.useState(null), [It, Qe] = k.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [_o, Pt] = k.useState(null), [To, Mo] = k.useState([]), [V, Oe] = k.useState(
    () => D && D.length > 0 ? D : Ne(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Bo, St] = k.useState(
    void 0
  ), [Xe, xt] = k.useState(
    a
  ), [Je, Ye] = k.useState(
    i
  ), [Ao, Eo] = k.useState(null), [wo, No] = k.useState("otio"), [Rt, $o] = k.useState(!1), [te, oe] = k.useState(
    c
  ), [Do, Oo] = k.useState(50), [ge, se] = k.useState(null), [Te, fe] = k.useState(null), [et, Lo] = k.useState(!1), [jo, Ct] = k.useState(!1), [Fo, $] = k.useState(null), [Go, H] = k.useState(null), [Pe, ve] = k.useState(
    M
  ), [_t, ue] = k.useState(!1), [U, Se] = k.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Ho, Uo] = k.useState(null), [Zo, Le] = k.useState(null), [Vo, je] = k.useState(!1), [zo, be] = k.useState(
    null
  );
  k.useEffect(() => (W(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    W(s);
    const n = s.project.orcaConnection?.boundProjectPath ?? null;
    n && Se((g) => g === n ? g : n);
  })), [u]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    const n = e.subscribeProjectSync((f) => {
      u.mergeExternalProjectDocument(f);
    }), g = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && Se(f.filePath), f.project ? (u.mergeExternalProjectDocument(f.project), Le(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`)) : f.error && u.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      });
    }), b = e.onThemeChange((f) => {
      ye(f);
    });
    return e.discoverStudioBots && !D ? (ue(!0), e.discoverStudioBots({ activeProjectPath: U }).then((f) => {
      s && (ve(f), Oe(f.discoveredBots), St(f.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable,
        connectedBotNames: f.discoveredBots.filter((y) => y.origin === "orca_real_bot" && y.linkState === "linked_ready").map((y) => y.botId)
      }), u.syncDiscoveredStudioBots(f.discoveredBots));
    }).catch(() => {
      s && ve(pt);
    }).finally(() => {
      s && ue(!1);
    })) : e.probeOrcaHost && !M && (ue(!0), e.probeOrcaHost().then((f) => {
      s && (ve(f), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }));
    }).catch(() => {
      s && ve(pt);
    }).finally(() => {
      s && ue(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      s && (Uo(f), f.boundProjectPath && Se(f.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, n(), g?.(), b();
    };
  }, [e, u, M]), k.useEffect(() => {
    if (typeof window > "u") return;
    const s = (n) => {
      const g = n.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.isContentEditable) || ((n.metaKey || n.ctrlKey) && n.key.toLowerCase() === "z" ? (n.preventDefault(), n.shiftKey ? u.redo() : u.undo()) : (n.metaKey || n.ctrlKey) && n.key.toLowerCase() === "y" && (n.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), k.useEffect(() => {
    if (typeof window > "u" || S.expandedZone === "none") return;
    const s = (g) => {
      if (!g || typeof HTMLElement > "u" || !(g instanceof HTMLElement)) return !1;
      const b = g.tagName;
      return b === "INPUT" || b === "TEXTAREA" || b === "SELECT" || g.isContentEditable ? !0 : !!g.closest?.('[contenteditable="true"]');
    }, n = (g) => {
      g.key === "Escape" && (Xe || Je || Ve || ze || ie || v || he || $e || typeof document < "u" && document.querySelector('[role="dialog"], [aria-modal="true"]') || s(g.target) || typeof document < "u" && s(document.activeElement) || (g.preventDefault(), S.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", n), () => window.removeEventListener("keydown", n);
  }, [
    S.expandedZone,
    S.restoreExpandedZone,
    Xe,
    Je,
    Ve,
    ze,
    ie,
    v,
    he,
    $e
  ]), k.useEffect(() => {
    if (!et) return;
    const s = N.project.settings.fps, n = Di(N.project, 15), g = setInterval(() => {
      const b = u.getSnapshot().project.playhead.value, f = b + 2 >= n ? 0 : b + 2;
      u.scrubPlayhead(j(f, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(g);
  }, [et, N.project.settings.fps, u]);
  const { project: R } = N, tt = ho(R), Tt = R.nodeGraphs.find((s) => s.id === tt?.nodeGraphId) ?? R.nodeGraphs[0] ?? null, Me = R.pendingBotPatches ?? [], ke = R.pendingNeedsMeCards ?? [], Mt = R.conflictSessions ?? [], Bt = R.conflictAuditLog ?? [], xe = R.botPresence ?? [], Wo = R.botActions ?? [], [Ko, At] = k.useState(
    () => B ?? Date.now()
  ), ot = B ?? Ko;
  k.useEffect(() => {
    if (B !== void 0 || xe.length === 0) return;
    At(Date.now());
    const s = setInterval(() => {
      At(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [B, xe]);
  const qo = xe.filter(
    (s) => Oi(s, ot)
  ).length, st = Te?.patch ?? (ge ? Me.find((s) => s.patchId === ge) : Me.find((s) => !!s.gradeParams)) ?? null;
  k.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of ke)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, ke]);
  const Et = k.useMemo(() => {
    const s = R.collaborationRoom ?? ht(
      V,
      z ?? [],
      R.defaultResponderBotId
    );
    return s.messages.length === 0 && z && z.length > 0 ? { ...s, messages: [...z] } : s;
  }, [
    R.collaborationRoom,
    R.defaultResponderBotId,
    V,
    z
  ]), Be = Et.defaultResponderBotId ?? R.defaultResponderBotId ?? V.find((s) => s.isDefaultLead)?.botId ?? V[0]?.botId ?? null, Qo = V.find((s) => s.botId === Be) ?? null, q = k.useMemo(
    () => V.filter(
      (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready"
    ),
    [V]
  ), Xo = k.useMemo(
    () => Vs({
      roomMode: q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Pe?.runtimeReachable,
      linkedBotCount: q.length
    }),
    [q.length, Pe?.runtimeReachable]
  );
  k.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: U,
      activeProjectRevision: R.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Be,
      linkedStudioBots: q.map((s) => s.botId),
      permissionMode: R.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: ke.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    U,
    R.revision,
    o,
    Be,
    q,
    R.permissionMode,
    ke
  ]);
  const Re = () => {
    if (e?.discoverStudioBots) {
      ue(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: U
      }).then((s) => {
        ve(s), Oe(s.discoveredBots), St(s.probeDurationMs), u.syncDiscoveredStudioBots(s.discoveredBots), J(
          `已完成三信号探测（${Math.round(s.probeDurationMs)}ms）：已绑定 ${s.linkedCount}，可加入 ${s.capableUnboundCount}，无关已折叠 ${s.unrelatedHiddenCount}。`
        );
      }).finally(() => {
        ue(!1);
      });
      return;
    }
    it();
  }, Jo = (s, n, g) => {
    const f = V.find((y) => y.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: f,
        projectPath: U,
        action: n,
        attachVideoStudioMcp: g
      }).then((y) => {
        me(null), ae(y.ok ? "success" : "error"), J(y.messageZh), y.ok && Re();
      });
      return;
    }
    Oe(
      (y) => y.map((F) => {
        if (F.botId !== s) return F;
        const K = n === "bind", I = K && (F.signals.hasVideoStudioMcp || !!g);
        return {
          ...F,
          linkState: K ? I ? "linked_ready" : "needs_mcp_setup" : F.signals.hasVideoStudioMcp || F.signals.installedOvsSkills.length > 0 || F.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...F.signals,
            hasVideoStudioMcp: I,
            explicitProjectBinding: K
          }
        };
      })
    ), me(null), ae("success"), J(
      n === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, wt = () => {
    const s = V.filter(
      (y) => y.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const n = s.filter((y) => y.linkState !== "unrelated_hidden"), g = s.filter((y) => y.linkState === "unrelated_hidden"), b = (y) => ({
      botId: y.botId,
      displayName: y.displayName,
      agent: y.agent,
      specialtySummary: y.specialtySummary,
      hasVideoStudioMcp: y.signals.hasVideoStudioMcp,
      installedOvsSkills: [...y.signals.installedOvsSkills],
      soulCapabilityTag: y.signals.soulCapabilityTag,
      paused: y.paused,
      linkState: y.linkState,
      ...y.hostLabel !== void 0 ? { hostLabel: y.hostLabel } : {},
      ...y.isRemoteHost !== void 0 ? { isRemoteHost: y.isRemoteHost } : {},
      ...y.server !== void 0 ? { server: y.server } : {}
    }), f = [];
    return n.length > 0 && f.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: de,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: n.map(b)
    }), g.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: de,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(b)
    }), f;
  }, Nt = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      yt(!0), ee(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(de),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, n]) => {
        We(s), kt(
          n.length > 0 ? n : wt()
        );
      }).catch((s) => {
        ee(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        yt(!1);
      });
      return;
    }
    P || kt(wt());
  }, $t = (s) => {
    bo(s), ee(null), Y(null), vt(!0), Nt();
  }, Yo = (s) => {
    if (ee(null), e?.importOrcaGroupToProject) {
      Ie(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: U
      }).then((I) => {
        De(I), Qe(I.groupName), ne("success"), Y(
          I.messageZh ?? `已成功接入并绑定团队「${I.groupName}」。`
        ), I.defaultResponderBotId && u.setDefaultResponderBotId(I.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: I.linkedBotIds
        }), Re();
      }).catch((I) => {
        ee(
          I instanceof Error ? I.message : "接入团队失败"
        );
      }).finally(() => {
        Ie(!1);
      });
      return;
    }
    const n = bt.find((I) => I.groupId === s.groupId), g = [
      ...n?.members ?? [],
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
    ], b = new Map(g.map((I) => [I.botId, I])), f = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((I) => b.get(I)).filter((I) => !!I) : n?.members ?? [];
    if (f.length === 0) {
      ee("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const y = f.find((I) => I.botId === s.defaultResponderBotId) ?? f[0], F = s.groupName ?? n?.name ?? "Orca 协作群", K = f.map((I) => I.displayName);
    Qe(F), y && u.setDefaultResponderBotId(y.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((I) => I.botId)
    }), De({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: de,
      groupName: F,
      linkedBotIds: f.map((I) => I.botId),
      defaultResponderBotId: y?.botId ?? null,
      memberStatuses: f.map((I, O) => ({
        roleKey: `group-member-${O + 1}`,
        requestedName: I.displayName,
        displayName: I.displayName,
        botId: I.botId,
        state: I.hasVideoStudioMcp || s.attachMissingMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: I.botId === y?.botId,
        hasVideoStudioMcp: I.hasVideoStudioMcp || !!s.attachMissingMcp
      })),
      ...de === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Qt(
          F,
          K,
          U
        )
      } : {},
      messageZh: `已接入团队「${F}」（共 ${f.length} 位成员：${K.join("、")}），默认负责人已设为「${y?.displayName ?? "默认负责人"}」。`
    }), ne("success"), Y(
      `已接入团队「${F}」（共 ${f.length} 位成员：${K.join("、")}），默认负责人已设为「${y?.displayName ?? "默认负责人"}」。`
    );
  }, Dt = async (s) => {
    De(s), We(s.modeUsed), Qe(s.groupName);
    const n = s.memberStatuses.filter(
      (y) => y.state === "ready_linked"
    ).length, g = s.memberStatuses.length > 0 && n === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || g) {
      Ke(!1), ne("success"), Y(
        s.messageZh ?? `团队「${s.groupName}」全部 ${n} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Re();
      return;
    }
    const b = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (b ? await Ee(b) : !1) ? (Ke(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ne("info"), Y(
      s.targetHintZh ?? s.messageZh ?? Ge
    )) : (ne("warning"), Y(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ne("info"), Y(
      s.targetHintZh ?? s.messageZh ?? Ge
    ))) : (Ke(!0), ne("warning"), Y(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Re();
  }, es = (s) => {
    if (ee(null), e?.provisionTeamFromTemplate) {
      Ie(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: U
      }).then((O) => Dt(O)).catch((O) => {
        ee(
          O instanceof Error ? O.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ie(!1);
      });
      return;
    }
    const n = Ks(s.templateId);
    if (!n) return;
    const g = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? n.members.filter((O) => s.selectedRoleKeys.includes(O.roleKey)) : n.members, b = s.groupName?.trim() || n.defaultGroupName, f = g.map((O, nt) => {
      const Zt = s.memberNameOverrides?.[O.roleKey]?.trim() || O.defaultName;
      return {
        roleKey: O.roleKey,
        requestedName: Zt,
        displayName: Zt,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? O.roleKey === s.defaultLeadRoleKey : nt === 0,
        hasVideoStudioMcp: !1
      };
    }), y = g.map((O, nt) => ({
      name: s.memberNameOverrides?.[O.roleKey]?.trim() || O.defaultName,
      purpose: O.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? O.roleKey === s.defaultLeadRoleKey : nt === 0
    })), F = qs({
      groupName: b,
      members: y,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), K = y.map(
      (O) => Qs({
        name: O.name,
        purpose: O.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), I = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: F,
      targetHintZh: Ge,
      offerCommands: K,
      modeUsed: de,
      groupName: b,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...de === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Qt(
          b,
          f.map((O) => O.displayName),
          U
        )
      } : {},
      messageZh: Ge
    };
    Dt(I);
  }, ts = (s) => {
    if (ee(null), e?.refreshTemplateProvisioningStatus) {
      Ie(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: U
      }).then((n) => {
        De(n), We(n.modeUsed);
        const g = n.memberStatuses.filter(
          (b) => b.state === "ready_linked"
        ).length;
        ne(g > 0 ? "success" : "info"), Y(
          n.messageZh ?? `已刷新：当前已就绪 ${g} / ${n.memberStatuses.length}。`
        ), n.linkedBotIds.length > 0 && Re();
      }).catch((n) => {
        ee(
          n instanceof Error ? n.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ie(!1);
      });
      return;
    }
    ne("info"), Y(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, os = (s, n) => {
    const g = async (b) => {
      if (!b.ok) {
        me(b.botPromptText || null), ae("error"), J(b.messageZh);
        return;
      }
      if (b.cardPoppedInOrca === !0) {
        qe(!1), me(null), ae("success"), J(b.messageZh);
        return;
      }
      if (me(b.botPromptText), !await Ee(b.botPromptText)) {
        qe(!0), ae("warning"), J(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (qe(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ae("warning"), J(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ae("info"), J(b.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: n }).then((b) => g(b)).catch((b) => {
        me(null), ae("error"), J(
          b instanceof Error ? b.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const b = zs({ name: s, purpose: n }), f = Ws(s);
      g({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: b,
        targetHintZh: f,
        messageZh: f
      });
    } catch (b) {
      me(null), ae("error"), J(
        b instanceof Error ? b.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Ot = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: q.map((g) => g.botId)
    }), Oe(
      (g) => g.map((b) => ({ ...b, isDefaultLead: b.botId === s }))
    );
    const n = V.find((g) => g.botId === s);
    $(
      `已将「${n?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Lt = () => {
    if (e?.continueInOrca) {
      e.continueInOrca({ projectPath: U }).then((s) => {
        Pt(s.messageZh);
      });
      return;
    }
    Pt(
      "未检测到本机 Orca 桌面端。安装 Orca 并配置视频协同插件后即可一键续接原生多 Bot 群聊。"
    );
  }, ss = (s) => {
    if (H(null), s.content.trim().startsWith("/handoff-orca")) {
      Lt();
      return;
    }
    const n = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      V
    );
    if (!n.ok) {
      H(n.messageZh);
      return;
    }
    $(n.summaryZh), n.linkedPatchId && se(n.linkedPatchId), e?.sendRoomMessage && q.length > 0 && Pe?.runtimeReachable && e.sendRoomMessage({
      content: s.content,
      attachments: s.attachments,
      sourceCarrier: o
    }).catch(() => {
    });
  }, it = () => {
    if (!e?.probeOrcaHost) {
      ve(pt);
      return;
    }
    ue(!0), e.probeOrcaHost().then((s) => {
      ve(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ue(!1);
    });
  }, jt = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && it();
    });
  }, at = async () => {
    const s = U ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const n = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return n.ok && n.filePath ? (Se(n.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: n.filePath,
        liveSyncPhase: "watching"
      }), Le(`已绑定 Live Sync：${n.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(n.filePath).then((g) => {
        u.setGitHubBinding(g);
      }).catch(() => {
      }), n.filePath) : null;
    }
    return s;
  }, is = async () => {
    je(!0), be(null);
    try {
      const s = await at();
      if (!s)
        return be(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const n = s.split(/[/\\]/).pop() ?? s;
      return be(
        `已保存到独立工程目录（${n}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return be(Ze(s)), null;
    } finally {
      je(!1);
    }
  }, as = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), Se(s.filePath), Le(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((n) => {
        u.setGitHubBinding(n);
      }));
    });
  }, ns = () => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, U).then((s) => {
      s.ok && s.filePath && (Se(s.filePath), Le(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, rs = (s) => {
    Ct(!0), H(null), u.runFourBotDemoPipeline({ templateId: s }).then((n) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), b = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Q["director-bot"].displayNameZh,
        content: n.messageZh,
        mentions: [],
        routedToBotIds: [...n.activeBotRoles],
        sourceCarrier: o,
        ...n.patchIds[0] ? { linkedProposalId: n.patchIds[0] } : {},
        createdAtIso: g
      };
      u.appendCollaborationMessages([b], V), $(
        `${n.messageZh}（耗时 ${(n.elapsedMs / 1e3).toFixed(2)}s）`
      ), n.patchIds[0] && se(n.patchIds[0]);
    }).finally(() => {
      Ct(!1);
    });
  }, Ft = (s, n) => {
    je(!0), be(null), pa({
      action: s,
      options: n,
      store: u,
      hostAdapter: e,
      boundProjectPath: U,
      bindProject: at
    }).then((g) => {
      be(g.statusMessage);
    }).catch((g) => {
      be(Ze(g));
    }).finally(() => {
      je(!1);
    });
  }, ls = (s) => {
    H(null);
    const n = u.dispatchNaturalLanguageInstruction(s);
    if (!n.ok) {
      H(n.summaryZh);
      return;
    }
    $(n.summaryZh), n.kind === "github_action" && n.githubAction ? (_(!1), ce(!1), w(!0), Ft(n.githubAction, {
      commitMessage: s
    })) : n.patch && se(n.patch.patchId);
  }, Gt = (s) => {
    H(null);
    const n = u.acceptBotPatch(s);
    if (!n.ok) {
      H(n.error ?? "采纳提案失败");
      return;
    }
    ge === s && se(null), $("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Ae = (s, n, g) => {
    if (H(null), n.actionType === "apply_conflict_candidate" && s.conflictId) {
      const b = typeof n.payload?.candidateId == "string" ? n.payload.candidateId : void 0, f = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: b
      });
      f.ok ? (fe(null), $(
        `已采纳冲突方案（${f.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : H(f.messageZh);
      return;
    }
    if (n.actionType === "approve_plan" || n.actionType === "downgrade_local" || n.actionType === "raise_cap" || n.actionType === "cancel") {
      const b = typeof n.payload?.timelineProposalId == "string" ? n.payload.timelineProposalId : null;
      if (b) {
        if (n.actionType === "cancel")
          u.rejectTimelineEditProposal(b), $("已取消本次时间线提案，原镜头保持不变。");
        else if (n.actionType === "approve_plan") {
          const y = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          y.ok ? $("已应用时间线提案，可随时按 Cmd+Z 撤销。") : H(y.messageZh);
        } else {
          const y = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          y.ok ? $("已应用时间线提案，可随时按 Cmd+Z 撤销。") : H(y.messageZh);
        }
        return;
      }
      const f = u.getSnapshot().activeExecutionPlan;
      if (f && (!s.planId || f.planId === s.planId)) {
        const y = typeof n.payload?.runCostCapUsd == "number" ? n.payload.runCostCapUsd : void 0, F = u.approveExecutionPlan({
          plan: f,
          action: n.actionType,
          ...g ? { stepOverrides: g } : {},
          ...y !== void 0 ? { raisedRunCostCapUsd: y } : {}
        });
        if (!F.ok) {
          H(F.messageZh);
          return;
        }
        if (F.cancelled) {
          $(F.messageZh);
          return;
        }
        u.executeActivePlanDemo().then((K) => {
          K && $(K.messageZh);
        });
        return;
      }
      if (n.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), $("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), $("已按你的选择处理待决策项。");
    }
  }, Ht = (s, n) => {
    const g = n.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const f = s.options.find((y) => y.actionType === "downgrade_local");
      if (f) {
        Ae(s, f);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const f = s.options.find((y) => y.actionType === "cancel");
      if (f) {
        Ae(s, f);
        return;
      }
    }
    const b = s.options.find((f) => f.recommended) ?? s.options[0];
    b && (Ae(s, b), $(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, Ut = (s) => {
    const n = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!n.ok) {
      H(n.messageZh);
      return;
    }
    H(null), $(
      `已一键撤销合并（耗时 ${n.elapsedMs}ms），原有时间线与 ${n.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, cs = (s) => {
    u.planExport(s);
    const n = u.getSnapshot().lastExportPreview;
    if (e && n) {
      const g = typeof TextEncoder < "u" ? new TextEncoder() : null;
      e.saveExportArtifact({
        suggestedName: n.fileName,
        mimeType: n.mimeType,
        ...g ? { bytes: g.encode(n.content) } : {}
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
      const n = document.createElement("textarea");
      n.value = s, n.setAttribute("readonly", ""), n.style.position = "fixed", n.style.top = "-9999px", n.style.left = "-9999px", n.style.opacity = "0", document.body.appendChild(n);
      try {
        if (n.focus(), n.select(), n.setSelectionRange(0, s.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        n.parentNode && n.parentNode.removeChild(n);
      }
    }
    return !1;
  };
  return /* @__PURE__ */ G.jsxs(
    "div",
    {
      ref: A,
      className: `workbench-root aio-workbench-root ${L.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: S.layoutStyle,
      "data-theme": re,
      "data-locale": E,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(L.embedBotChat),
      "data-resizing": String(S.isResizing),
      "data-expanded-zone": S.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ G.jsx(
          Li,
          {
            projectName: R.name,
            locale: E,
            carrierMode: o,
            linkedGroupLabel: It ?? (q.length > 0 ? `Orca 协作群 · ${q.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Qo?.displayName ?? null,
            splitCompareOpen: te,
            pluginProposalsOpen: $e,
            orcaConnection: R.orcaConnection,
            orcaHostProbe: Pe,
            activeBotCount: qo,
            pendingProposalCount: Me.length,
            pendingNeedsMeCount: ke.length,
            githubBinding: R.githubBinding,
            orcaPopoverOpen: ie,
            githubPopoverOpen: v,
            systemPopoverOpen: he,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              ce(!1), _e(!1), _((s) => !s);
            },
            onToggleGitHubPopover: () => {
              ce(!1), _e(!1), w((s) => !s);
            },
            onToggleSplitCompare: () => oe((s) => !s),
            onTogglePluginProposals: () => {
              ce(!1), _e((s) => !s);
            },
            onOpenExportModal: () => {
              No("otio"), xt(!0);
            },
            onToggleLocale: () => X((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              _(!1), w(!1), _e(!1), ce((s) => !s);
            }
          }
        ),
        !L.embedBotChat && /* @__PURE__ */ G.jsx(
          ji,
          {
            open: $e,
            locale: E,
            pendingPatches: Me,
            pendingNeedsMeCards: ke,
            activeExecutionPlan: N.activeExecutionPlan,
            conflictSessions: Mt,
            autoApprovePolicy: R.autoApprovePolicy,
            conflictAuditLog: Bt,
            rolledBackAuditIds: R.rolledBackAuditIds ?? [],
            activeComparePatchId: te ? st?.patchId ?? null : null,
            activeCompareCandidateId: te ? Te?.candidateId ?? null : null,
            onClose: () => _e(!1),
            onAcceptPatch: Gt,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), ge === s && se(null);
            },
            onToggleComparePatch: (s) => {
              fe(null), te && ge === s ? oe(!1) : (se(s), oe(!0));
            },
            onSelectNeedsMeOption: Ae,
            onFreeformNeedsMeReply: Ht,
            onToggleSplitCompareCandidate: (s, n) => {
              te && Te?.candidateId === s ? (oe(!1), fe(null)) : (se(null), fe({ candidateId: s, patch: n }), oe(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Ut
          }
        ),
        /* @__PURE__ */ G.jsx(
          Fi,
          {
            open: ie,
            locale: E,
            projectName: R.name,
            orcaHostProbe: Pe,
            orcaConnection: R.orcaConnection,
            botPresence: xe,
            boundProjectPath: U,
            probing: _t,
            onClose: () => _(!1),
            onRecheckHost: it,
            onOpenOrcaApp: jt,
            onBindAndWatchProject: at,
            onCopyText: Ee
          }
        ),
        /* @__PURE__ */ G.jsx(
          Gi,
          {
            open: v,
            locale: E,
            githubBinding: R.githubBinding,
            boundProjectPath: U,
            busy: Vo,
            statusMessage: zo,
            onClose: () => w(!1),
            onBindProject: e?.bindAndWatchProjectFile ? is : void 0,
            onRunAction: Ft
          }
        ),
        /* @__PURE__ */ G.jsx(
          Hi,
          {
            open: he,
            locale: E,
            revision: R.revision,
            invariantsValid: N.invariants.valid,
            boundProjectPath: U,
            diagnostics: Ho,
            statusNote: Zo,
            onClose: () => ce(!1),
            onOpenProjectFile: e?.openProjectFile ? as : void 0,
            onSaveProjectFile: e?.saveProjectFile ? ns : void 0,
            onOpenModelSettings: () => Ye(!0)
          }
        ),
        /* @__PURE__ */ G.jsxs(
          "div",
          {
            className: `aio-main-stage ${L.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              L.embedBotChat && /* @__PURE__ */ G.jsx(
                Ui,
                {
                  locale: E,
                  demoBusy: jo,
                  demoStatusMessage: Fo,
                  pendingPatches: Me,
                  takeProposals: N.botProposals,
                  activeComparePatchId: te ? st?.patchId ?? null : null,
                  activeCompareCandidateId: te ? Te?.candidateId ?? null : null,
                  guardrailMessage: Go,
                  permissionMode: R.permissionMode,
                  budgetGuard: R.budgetGuard,
                  costLedger: R.costLedger,
                  activeExecutionPlan: N.activeExecutionPlan,
                  pendingNeedsMeCards: ke,
                  conflictSessions: Mt,
                  autoApprovePolicy: R.autoApprovePolicy,
                  conflictAuditLog: Bt,
                  rolledBackAuditIds: R.rolledBackAuditIds,
                  roomTitle: It,
                  roomMode: q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Pe?.runtimeReachable,
                  discoveredBots: V,
                  defaultResponderBotId: Be,
                  roomMessages: Et.messages,
                  harnessManifest: Xo,
                  continueInOrcaNote: _o,
                  queuedFollowUps: To,
                  onSetDefaultResponderBotId: Ot,
                  onOpenManageBotsDrawer: () => ft(!0),
                  onOpenImportOrcaGroupWizard: () => $t("import-group"),
                  onOpenCreateTeamTemplateWizard: () => $t("create-template"),
                  onContinueInOrca: Lt,
                  onSendRoomMessage: ss,
                  onInterruptTurn: (s) => {
                    u.updateCollaborationMessageTurnState(s, "interrupted"), $("已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Mo((n) => [...n, s]), $(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: rs,
                  onSendInstruction: ls,
                  onAcceptPatch: Gt,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), ge === s && se(null);
                  },
                  onToggleComparePatch: (s) => {
                    fe(null), te && ge === s ? oe(!1) : (se(s), oe(!0));
                  },
                  onPromoteTakeProposal: (s, n) => {
                    u.promoteTake(s, n);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), $(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, n) => {
                    const g = R.budgetGuard?.cycleCostCapUsd ?? 20, b = Math.max(g, n);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: n,
                      cycleCostCapUsd: b
                    }), $(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${n.toFixed(2)} / 周期上限 $${b.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    H(null);
                    const s = u.runDemoCostApprovalScenario();
                    $(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    H(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    $(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    H(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && $(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Ae,
                  onFreeformNeedsMeReply: Ht,
                  onToggleSplitCompareCandidate: (s, n) => {
                    te && Te?.candidateId === s ? (oe(!1), fe(null)) : (se(null), fe({ candidateId: s, patch: n }), oe(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Ut,
                  shotRoutingPreview: Ao,
                  onOpenModelSettings: () => Ye(!0),
                  onTriggerShotRoutingPreview: () => {
                    H(null);
                    const s = u.previewShotModelRouting(!0);
                    Eo(s);
                    const n = s.filter(
                      (b) => b.chosenChannel === "local_motion_graphic_ae"
                    ).length, g = s.reduce(
                      (b, f) => b + f.estimatedCostUsd,
                      0
                    );
                    $(
                      `智能选模完成：${n} 个包装/文字镜头直走本地动效 $0.00，仅 ${s.length - n} 个实拍主镜调用已勾选 fal 模型（预估 $${g.toFixed(2)}）。`
                    );
                  }
                }
              ),
              L.embedBotChat && S.expandedZone === "none" && /* @__PURE__ */ G.jsx(
                ut,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: E === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: S.leftHubWidth,
                  min: S.bounds.leftMin,
                  max: S.bounds.leftMax,
                  onResizeStart: () => S.setIsResizing(!0),
                  onResize: S.setLeftHubWidth,
                  onResizeEnd: () => S.setIsResizing(!1),
                  onReset: S.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ G.jsx(
                Zi,
                {
                  locale: E,
                  project: R,
                  activeClip: tt,
                  activeGraph: Tt,
                  luts: R.luts,
                  playhead: R.playhead,
                  isPlaying: et,
                  canUndo: N.canUndo,
                  canRedo: N.canRedo,
                  cursorsHidden: Rt,
                  splitCompareOpen: te,
                  splitPositionPct: Do,
                  comparePatch: st,
                  isExpanded: S.expandedZone === "preview",
                  onToggleExpand: S.toggleExpandPreview,
                  onTogglePlay: () => Lo((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => $o((s) => !s),
                  onToggleSplitCompare: () => oe((s) => !s),
                  onChangeSplitPosition: Oo
                }
              ),
              le && S.expandedZone === "none" && /* @__PURE__ */ G.jsx(
                ut,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: E === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: S.rightDrawerWidth,
                  min: S.bounds.rightMin,
                  max: S.bounds.rightMax,
                  onResizeStart: () => S.setIsResizing(!0),
                  onResize: S.setRightDrawerWidth,
                  onResizeEnd: () => S.setIsResizing(!1),
                  onReset: S.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ G.jsx(
                Vi,
                {
                  locale: E,
                  open: le,
                  project: R,
                  activeClip: tt,
                  activeGraph: Tt,
                  luts: R.luts,
                  onToggleOpen: () => pe((s) => !s),
                  onUpdateColorGrade: (s, n, g) => u.updateColorGrade(s, n, g),
                  onUpdateLut3d: (s, n, g, b) => u.updateLut3d(s, n, g, b),
                  onUpdateAudioMix: (s, n, g) => {
                    const b = R.tracks.filter((f) => f.kind === "audio").map((f) => f.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: n,
                        attenuationDb: g,
                        bgmTrackIds: b
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, n) => {
                    u.renderAeMotionLayer(s, n);
                  },
                  onUpdateSubtitleCue: (s, n, g) => {
                    u.upsertSubtitleCue(s, n, g);
                  }
                }
              )
            ]
          }
        ),
        S.expandedZone === "none" && /* @__PURE__ */ G.jsx(
          ut,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: E === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: S.timelineHeight,
            min: S.bounds.timelineMin,
            max: S.bounds.timelineMax,
            onResizeStart: () => S.setIsResizing(!0),
            onResize: S.setTimelineHeight,
            onResizeEnd: () => S.setIsResizing(!1),
            onReset: S.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ G.jsx(
          zi,
          {
            locale: E,
            project: R,
            tracks: R.tracks,
            playhead: R.playhead,
            selectedClipId: R.selectedClipId ?? null,
            botPresence: xe,
            botActions: Wo,
            canUndo: N.canUndo,
            canRedo: N.canRedo,
            lastTimelineError: N.lastTimelineError,
            nowMs: ot,
            trackDensity: S.trackDensity,
            onChangeTrackDensity: S.setTrackDensity,
            isExpanded: S.expandedZone === "timeline",
            onToggleExpand: S.toggleExpandTimeline,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, n) => u.splitClipAtFrame(s, n),
            onMoveClip: (s, n, g) => u.moveClip(s, n, g),
            onTrimClip: (s, n, g) => u.trimClip(s, n, g),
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
            onInsertMediaClip: (s, n) => {
              u.insertMediaClip(s, n);
            },
            onUpsertSubtitleCue: (s, n, g) => {
              u.upsertSubtitleCue(s, n, g);
            },
            onUndo: () => u.undo(),
            onRedo: () => u.redo(),
            onBeginTimelineTransaction: () => u.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              u.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ G.jsx(
          Wi,
          {
            presence: xe,
            containerRef: A,
            hidden: Rt,
            nowMs: ot
          }
        ),
        /* @__PURE__ */ G.jsx(
          Ki,
          {
            project: R,
            open: Xe,
            initialFormat: wo,
            manifests: R.exportManifests,
            provider: u.exportProvider,
            onClose: () => xt(!1),
            onPlanExport: cs
          }
        ),
        /* @__PURE__ */ G.jsx(
          qi,
          {
            open: Je,
            locale: E,
            modelPoolConfig: R.modelPoolConfig,
            budgetGuard: R.budgetGuard,
            costLedger: R.costLedger,
            cycleSpentUsd: R.cycleSpentUsd,
            onClose: () => Ye(!1),
            onUpdateModelPool: (s) => {
              const n = u.updateModelPoolConfig(s);
              $(
                `已更新模型池配置：共勾选 ${n.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const n = u.updateBudgetGuard(s);
              $(
                `已保存三档额度上限：单次 $${n.runCostCapUsd.toFixed(2)} / 工程 $${n.projectCostCapUsd.toFixed(2)} / 周期 $${n.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.listVaultSecrets,
            onUpsertVaultSecret: e?.upsertVaultSecret,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        L.embedBotChat && /* @__PURE__ */ G.jsx(
          Qi,
          {
            open: Ve,
            locale: E,
            discoveredBots: V,
            defaultResponderBotId: Be,
            probeDurationMs: Bo,
            refreshing: _t,
            statusMessage: mo,
            statusTone: go,
            handoffPromptText: fo,
            autoExpandPrompt: Ro,
            onClose: () => ft(!1),
            onRefresh: Re,
            onAuthorizeBot: Jo,
            onSetDefaultLead: Ot,
            onProposeNewBot: os,
            onCopyPrompt: Ee
          }
        ),
        L.embedBotChat && /* @__PURE__ */ G.jsx(
          Xi,
          {
            open: ze,
            initialTab: vo,
            locale: E,
            provisioningMode: de,
            existingGroups: bt,
            discoveredBots: V,
            loadingGroups: ko,
            busy: yo,
            provisioningResult: Io,
            statusMessage: Po,
            statusTone: So,
            errorMessage: Co,
            autoExpandPrompt: xo,
            onClose: () => vt(!1),
            onRefreshGroups: Nt,
            onImportGroup: Yo,
            onProvisionTemplate: es,
            onRefreshTemplateStatus: ts,
            onCopyGuidedSetup: Ee,
            onOpenOrcaApp: jt
          }
        )
      ]
    }
  );
}
const va = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "31881ddd37237b5f14423121ccd0c5c4f3a49dc5",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Xs
});
function ba(T, e) {
  const o = ds.createRoot(T);
  return o.render(Vt.createElement(co, e)), {
    rerender(t) {
      o.render(Vt.createElement(co, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Ia as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Pa as ActiveStudioSessionPointerSchema,
  Sa as BANNED_TEAM_JARGON_TOKENS,
  Q as BOT_ROLE_DEFAULTS,
  xa as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Is as BotActionEventSchema,
  Ra as BotDrivenParameterPatchSchema,
  ys as BotPresenceStateSchema,
  Ca as CollaborationRoomStateSchema,
  _a as DEFAULT_FAL_MODEL_CATALOG,
  Wt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Ss as GitHubBindingStateSchema,
  Ta as GitHubBotActionRequestSchema,
  Wi as MultiBotCursorLayer,
  Ma as NeedsMeDecisionCardSchema,
  Zs as ORCA_PLUGIN_INSTALL_COMMAND,
  Xs as OVS_CORE_SCHEMA_VERSION,
  Ba as OrcaBotServerInfoSchema,
  Aa as OrcaHostProbeResultSchema,
  Ea as OrcaHostProbeResultV2Schema,
  wa as PRESET_VIDEO_TEAM_TEMPLATES,
  Na as PluginSidebarCockpitStateSchema,
  Fe as ProjectDocumentSchema,
  $a as ProposeNewStudioBotResultSchema,
  Da as StudioBotCapabilityRecordSchema,
  Oa as StudioCarrierModeSchema,
  La as StudioHostCapabilitiesSchema,
  Ge as TEAM_CREATION_HANDOFF_HINT_ZH,
  ja as TeamProvisioningError,
  Fa as TeamProvisioningResultSchema,
  va as VENDOR_PROVENANCE,
  co as WorkbenchApp,
  ua as WorkbenchStore,
  ks as applyConfirmedBotPatchToProject,
  _s as applyTimelineEditProposalInProject,
  Ga as assertSafeCliBotRef,
  Qt as buildGuidedGroupSetupPayload,
  Ha as buildMultiBotCollabPrompt,
  Qs as buildSanitizedOfferCommand,
  zs as buildSingleBotCreationPromptZh,
  Ws as buildSingleBotCreationTargetHintZh,
  qs as buildTeamCreationBotPromptZh,
  Ua as classifyStudioBotLinkState,
  Ne as createBuiltinLocalPerspectiveBots,
  ht as createDefaultCollaborationRoomState,
  Vs as createDefaultHarnessManifest,
  ps as createInitialProject,
  j as createRationalTime,
  Us as createStudioHostCapabilities,
  Ce as createTimeRange,
  bs as fromBridgeV1ApplyBotPatch,
  Za as fromBridgeV1GitHubSyncAction,
  Rs as inspectTimelineForProject,
  Oi as isBotPresenceActive,
  ba as mountWorkbenchUi,
  Cs as proposeTimelineEditInProject,
  Hs as routeRoomMessage,
  Va as sanitizeSafeCliBotRef,
  Es as selectModelForShot,
  za as toBridgeV1Snapshot,
  zt as validateProjectInvariants
};
