/* Bundled offline from IcestoneTech/video-studio-core@9c98864a1f4e934e8644192dacfddc24d6d5630d (@ovs/workbench-ui) */
import { r as y, j as H, c as ds, R as Vt } from "./react-vendor.js";
import { ag as us, ah as ps, l as Fe, v as zt, i as hs, j as ms, ai as gs, aj as fs, f as F, e as Ce, ak as vs, al as bs, X, a4 as ys, am as ks, an as Is, ao as Ps, ap as Ss, a as xs, aq as Rs, ar as Cs, as as _s, at as Ts, ae as Bs, a3 as Ms, au as As, a9 as Wt, av as Es, aw as ws, $ as Ns, ax as $s, ay as Kt, az as Ds, a0 as Os, aA as rt, aB as Ls, aC as js, aD as Fs, aE as Gs, aF as ht, a1 as Ne, aG as lt, aH as Hs, aI as qt, aJ as Us, a6 as Zs, a2 as Vs, aK as zs, aL as Ws, aM as Ks, aN as qs, aO as Qs, aP as Qt, aQ as Ge, O as Xs } from "./core-schema.js";
import { aR as Ia, aS as Pa, aT as Sa, aU as xa, aV as Ra, aW as Ca, ab as _a, aX as Ta, aY as Ba, aZ as Ma, a_ as Aa, a$ as Ea, af as wa, b0 as Na, b1 as $a, b2 as Da, b3 as Oa, b4 as La, b5 as ja, b6 as Fa, b7 as Ga, a7 as Ha, b8 as Ua, b9 as Za, ba as Va, M as za } from "./core-schema.js";
import { D as Ys, a as Js, b as ei, v as ti, d as oi, f as si, s as ii, C as ai, h as ni, A as ri, B as li, i as ci, j as di, k as ui, l as uo, m as pi, n as Xt, o as Yt, q as hi, t as Ue, u as Jt, w as eo, x as to, y as oo, z as mi, E as gi, F as fi, G as vi, H as bi, I as yi, J as ki, T as we, K as ct, L as Ii, M as so, O as Pi, P as Si, Q as xi, R as Ri, S as Ci, U as _i, V as Ti } from "./ovs-engines.js";
import { r as Bi, p as Mi, b as mt, I as Ai, W as po, B as dt, D as He, s as io, f as ho, c as Ei, a as wi, e as Ni, u as $i, d as Di, i as Oi, A as Li, P as ji, O as Fi, G as Gi, S as Hi, g as Ui, h as ut, j as Zi, k as Vi, l as zi, M as Wi, E as Ki, m as qi, n as Qi, T as Xi, o as Ze } from "./workbench-components.js";
const ao = "ovs.webgpu-compositor", no = "ovs.export-interop", ro = Ys.id, gt = {
  serializeProjectToOtio: ii,
  validateOtioDocument: si,
  exportProjectToFcpxml: oi,
  validateFcpxmlDocument: ti,
  createDefaultLocalRenderSpec: ei,
  planFfmpegRender: Js
}, Yi = [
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
function lo(B) {
  const e = B.list(), o = e.filter(
    (c) => c.kind === "mcp-external" || c.tier === "external_enhanced"
  ), t = e.filter(
    (c) => c.tier === "builtin_baseline" && !c.isMock
  ), a = Yi.filter(
    (c) => e.some(
      (h) => !h.isMock && h.capabilities.includes(c)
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
function Ji() {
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
      const B = Date.now(), e = await Mi(), o = Math.max(0, Date.now() - B);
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
    async invoke(B) {
      return Bi(B);
    }
  };
}
function ea(B = gt) {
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
        provider: B
      });
    }
  };
}
function ta(B = {}, e = {}) {
  const o = e.exportProvider ?? gt, t = new ai(B);
  return t.register(Ji()), t.register(ea(o)), ni(t, e.aiProviders), t.register(new ri(e.aeBridge)), t.register(new li()), t.register(new ci()), t.register(di()), t;
}
function oa(B, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new uo(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return B.register(e);
}
function sa(B, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new uo(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return B.register(e);
}
const ia = "ovs.ae.v1";
function aa(B) {
  return {
    status: B.status,
    platform: B.platform,
    aerenderPath: B.aerenderPath,
    version: B.version,
    installedPlugins: [...B.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function na(B, e) {
  const o = po.find(
    (t) => t.id === B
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
function ra(B, e) {
  const o = {};
  for (const t of B.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function la(B) {
  const e = B.audioMixSpec ?? Ue(-14), o = B.voiceProfiles?.[0] ?? null;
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
function ca(B) {
  const e = B.settings.fps, o = B.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = B.avSyncAnchors ?? [], i = a.filter((d) => d.kind === "beat_cut"), r = B.tracks.filter((d) => d.kind === "subtitle").flatMap((d) => d.clips.flatMap((c) => c.subtitleCues)), l = a.reduce((d, c) => {
    const h = c.provenance?.measuredDriftMs ?? 0;
    return h > d ? h : d;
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
function da(B) {
  const e = [];
  for (const o of B.tracks)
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
      ...(i.assetReferences ?? []).filter((m) => m.id !== t.id),
      t
    ], l = [
      ...(i.consistencyLocks ?? []).filter((m) => m.id !== a.id),
      a
    ], d = Xt(r, l, {
      clipId: i.selectedClipId ?? void 0
    }), c = d.valid ? Yt(d, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (m) => ({
        ...m,
        revision: h,
        assetReferences: r,
        consistencyLocks: l
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = c, this.lastTimelineError = null, this.emit(), { ok: d.valid, referencePack: c };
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
    ), h = c && !i.luts.some((v) => v.id === c.id) ? [...i.luts, c] : [...i.luts], m = h.some(
      (v) => v.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, p = i.nodeGraphs.map((v) => ({
      ...v,
      nodes: v.nodes.map(
        ($) => $.kind === "lut_3d" ? { ...$, params: { ...$.params, lutId: m } } : $
      )
    })), S = He[0], P = /* @__PURE__ */ new Map();
    for (const v of [...S.assets, ...i.assetReferences ?? []])
      P.set(v.id, v);
    const R = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && P.set(R, {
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
    const M = [...P.values()], O = /* @__PURE__ */ new Map();
    for (const v of i.consistencyLocks ?? [])
      O.set(v.id, v);
    for (const v of a.targetAssetIds) {
      const $ = `lock_brand_${v}`;
      O.set($, {
        id: $,
        assetId: v,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && O.set(`lock_${R}`, {
      id: `lock_${R}`,
      assetId: R,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const W = [...O.values()], V = Jt({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), A = [
      ...(i.voiceProfiles ?? []).filter((v) => v.id !== V.id),
      V
    ], L = Ue(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const E = t.shots.map((v) => {
      const $ = Math.max(1, Math.round(v.durationSec * l)), de = {
        id: `clip_rep_${v.shotIndex + 1}`,
        name: `${String(v.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${v.framing} (${v.cameraMotion})`,
        sourceRange: Ce(
          F(0, r),
          F($, r)
        ),
        timelineStart: F(u, r),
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
      return u += $, de;
    }), w = Math.max(
      l,
      u > 0 ? u : Math.round(t.durationSec * l)
    ), K = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * l)
    ), N = [];
    let q = 0;
    for (let v = 0; v < w; v += K)
      N.push({
        id: `beat_rep_${q + 1}`,
        time: F(v, r),
        strength: q % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(q / 4),
        beatIndex: q % 4,
        isDownbeat: q % 4 === 0
      }), q += 1;
    let Y = 0;
    const le = t.shots.map((v) => {
      const $ = Math.max(1, Math.round(v.durationSec * l)), me = {
        id: `cue_rep_${v.shotIndex + 1}`,
        range: Ce(
          F(Y, r),
          F($, r)
        ),
        text: v.onScreenText ?? v.voiceoverLine ?? v.visualSummary
      };
      return Y += $, me;
    }), ce = i.tracks.map((v) => {
      if (v.id === "trk_v1" && E.length > 0)
        return { ...v, clips: E };
      if (v.kind === "audio" && v.clips.length > 0) {
        const $ = v.clips[0];
        return {
          ...v,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...$,
              timelineStart: F(0, r),
              sourceRange: Ce(
                F(0, r),
                F(w, r)
              ),
              beatMarkers: N
            }
          ]
        };
      }
      if (v.kind === "subtitle" && v.clips.length > 0 && le.length > 0) {
        const $ = v.clips[0];
        return {
          ...v,
          clips: [
            {
              ...$,
              timelineStart: F(0, r),
              sourceRange: Ce(
                F(0, r),
                F(w, r)
              ),
              subtitleCues: le
            }
          ]
        };
      }
      return v;
    }), he = Xt(M, W, {
      clipId: E[0]?.id
    }), _ = he.valid ? Yt(he, { tier: "builtin_baseline" }) : null, ae = this.allocateNextRevision(), T = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: ae,
      settings: {
        ...i.settings,
        fps: r
      },
      luts: h,
      nodeGraphs: p,
      tracks: ce,
      selectedClipId: E[0]?.id ?? i.selectedClipId,
      playhead: F(0, r),
      assetReferences: M,
      consistencyLocks: W,
      voiceProfiles: A,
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
      apply: () => T
    }), this.publishedRevision = ae, this.lastCompiledReferencePack = _, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: _,
      shotCount: E.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = He.find((T) => T.id === e.assetPackId) ?? He[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", r = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const T of [...t.assets, ...o.assetReferences ?? []])
      l.set(T.id, T);
    const d = /* @__PURE__ */ new Map();
    for (const T of [...t.locks, ...o.consistencyLocks ?? []])
      d.set(T.id, T);
    const c = [...l.values()], h = [...d.values()], m = await this.consistencyEngine.compile({
      assets: c,
      locks: h,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), p = Jt({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), S = [
      ...(o.voiceProfiles ?? []).filter((T) => T.id !== p.id),
      p
    ], P = Ue(a, {
      sampleRateHz: 48e3
    }), R = e.lutId ?? o.luts[0]?.id ?? null, M = R !== null ? dt.find((T) => T.id === R) : void 0, O = M && !o.luts.some((T) => T.id === M.id) ? [...o.luts, M] : [...o.luts], W = R !== null && O.some((T) => T.id === R) ? o.nodeGraphs.map((T) => ({
      ...T,
      nodes: T.nodes.map(
        (v) => v.kind === "lut_3d" ? { ...v, params: { ...v.params, lutId: R } } : v
      )
    })) : o.nodeGraphs, V = o.settings.fps, A = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), L = io(A, r, 48e3), u = eo({
      samples: L,
      sampleRateHz: 48e3,
      fps: V
    }), E = o.tracks.map((T) => {
      if (T.kind !== "audio" || T.locked || T.clips.length === 0)
        return T;
      const v = T.clips[0];
      return {
        ...T,
        clips: [
          {
            ...v,
            beatMarkers: [...u.markers]
          },
          ...T.clips.slice(1)
        ]
      };
    }), w = e.creativeBrief.trim() || o.name;
    let K = {
      ...o,
      luts: O,
      nodeGraphs: W,
      tracks: E,
      assetReferences: c,
      consistencyLocks: h,
      voiceProfiles: S,
      audioMixSpec: {
        ...P,
        ducking: {
          ...P.ducking,
          dialogueTrackIds: [...P.ducking.dialogueTrackIds],
          bgmTrackIds: [...P.ducking.bgmTrackIds]
        }
      }
    };
    const N = K.tracks.find((T) => T.kind === "video");
    let q = 0;
    N && !N.locked && N.clips.length > 0 && (q = to(K, {
      trackId: N.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(V))
    }).cuts.length, K = oo(K, {
      trackId: N.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(V)),
      tier: m.tier
    }));
    const Y = K.tracks.find((T) => T.kind === "subtitle"), le = K.tracks.find((T) => T.kind === "audio");
    if (Y && !Y.locked && Y.clips[0] && le?.clips[0]) {
      const T = w.split(/[.!?。\n]+/).map(($) => $.trim()).filter(($) => $.length > 0), v = mi({
        scriptLines: T.length > 0 ? T : [w],
        audioDurationSec: A,
        fps: V,
        videoTrackId: N?.id ?? "trk_v1",
        videoClipId: N?.clips[0]?.id ?? "clip_hook",
        audioTrackId: le.id,
        audioClipId: le.clips[0].id
      });
      v.ok && (K = gi(K, {
        trackId: Y.id,
        clipId: Y.clips[0].id,
        alignment: v
      }));
    }
    const ce = this.allocateNextRevision(), he = {
      ...K,
      revision: ce
    };
    this.history.execute({
      label: `One-Click rough-cut (${m.tier}, ${a} LUFS)`,
      apply: () => he
    }), this.publishedRevision = ce, this.lastCompiledReferencePack = m.pack;
    const _ = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || r),
      snappedCuts: q,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: m.tier
    };
    this.lastBeatSnapReport = _, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const ae = zt(he);
    return {
      ok: !0,
      tier: m.tier,
      referencePack: m.pack,
      beatReport: _,
      targetLufs: a,
      voiceProfileId: p.id,
      invariantsValid: ae.valid,
      message: `Rough-cut ready via ${m.tier} (${u.markers.length} beats, ${q} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((A) => A.kind === "video"), r = o.tracks.filter((A) => A.kind === "audio"), l = r[0], d = r.find((A) => A.locked), c = r.reduce(
      (A, L) => A + L.clips.reduce((u, E) => u + E.beatMarkers.length, 0),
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
    const h = !!l?.clips.some((A) => A.beatMarkers.length > 0);
    let m = o, p = c, S = a, P = 0;
    if (!h || e.redetect) {
      const A = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), L = io(A, a, 48e3), u = eo({
        samples: L,
        sampleRateHz: 48e3,
        fps: t
      });
      p = u.markers.length, S = Math.round(u.estimatedBpm || a), P = Number(u.elapsedMs.toFixed(2)), m = {
        ...m,
        tracks: m.tracks.map((E) => {
          if (E.kind !== "audio" || E.locked || E.clips.length === 0)
            return E;
          const w = E.clips[0];
          return {
            ...E,
            clips: [
              { ...w, beatMarkers: [...u.markers] },
              ...E.clips.slice(1)
            ]
          };
        })
      };
    }
    const R = m.tracks.find((A) => A.kind === "video");
    let M = 0;
    R && !R.locked && R.clips.length > 0 && (M = to(m, {
      trackId: R.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, m = oo(m, {
      trackId: R.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const O = this.allocateNextRevision(), W = {
      ...m,
      revision: O
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${S} BPM beats`,
      apply: () => W
    }), this.publishedRevision = O;
    const V = {
      detectedBeats: p,
      estimatedBpm: S,
      snappedCuts: M,
      elapsedMs: P,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = V, this.lastTimelineError = null, this.emit(), V;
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
${l.pack.promptConstraintBlock}` : d, h = `take_locked_${t.id}_${this.publishedRevision + 1}`, m = {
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
      prompt: c,
      seed: l.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (S) => ({
        ...S,
        revision: p,
        assetReferences: i,
        consistencyLocks: r,
        tracks: S.tracks.map((P) => ({
          ...P,
          clips: P.clips.map(
            (R) => R.id !== t.id ? R : {
              ...R,
              takes: [...R.takes, m]
            }
          )
        }))
      })
    }), this.publishedRevision = p, this.lastCompiledReferencePack = l.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: h,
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, r = t.targetTrackId ?? a.tracks.find((p) => p.clips.some((S) => S.id === i))?.id ?? a.tracks.find((p) => p.kind === "video")?.id, d = await new fi({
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
    }), c = [], h = {
      ...this.aiVariantTelemetry
    };
    for (const p of d.results) {
      const S = `take_${p.variant.id}`;
      if (h[p.variant.id] = {
        isMock: p.isMock,
        takeId: S,
        ...p.resolution ? {
          resolution: `${p.resolution.width}x${p.resolution.height}`
        } : {},
        durationSeconds: d.batch.durationSeconds,
        fallbackUsed: p.fallbackUsed
      }, p.variant.status === "succeeded" && i) {
        const P = vi(p, d.batch, {
          takeId: S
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
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${d.batch.id} (${o.join(", ")})`,
      apply: (p) => ({
        ...p,
        revision: m,
        generationBatches: [d.batch, ...p.generationBatches],
        tracks: i && c.length > 0 ? p.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (P) => P.id !== i ? P : {
              ...P,
              takes: [...P.takes, ...c]
            }
          )
        })) : p.tracks
      })
    }), this.publishedRevision = m, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), d;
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
    return yi({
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
          remediationOptions: l.route.remediationOptions.map((m) => ({
            tier: m.tier,
            action: m.action,
            label: m.label,
            description: m.description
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
    const o = this.getAuthoritativeProject(), t = ki({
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
    const o = F(Math.max(0, e.value), e.rate);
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
      (i) => so(i, e, F(a, t))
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
        const h = [...c.tracks];
        return h.splice(l, 0, r), {
          ...c,
          revision: d,
          tracks: h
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
        const h = [...c.tracks];
        return h.splice(l, 0, r), {
          ...c,
          revision: d,
          tracks: h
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
          for (const R of i.clips)
            P = Math.max(
              P,
              R.timelineStart.value + R.sourceRange.duration.value
            );
          l = P;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((R) => {
          const M = R.timelineStart.value, O = M + R.sourceRange.duration.value;
          return M < l + r && O > l;
        }) && (d = {
          ...t,
          tracks: t.tracks.map(
            (R) => R.id !== e ? R : {
              ...R,
              clips: R.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > l ? {
                ...M,
                timelineStart: F(
                  M.timelineStart.value + r,
                  a
                )
              } : M)
            }
          )
        });
        const c = /* @__PURE__ */ new Set();
        for (const P of d.tracks)
          for (const R of P.clips) c.add(R.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let m = h, p = 2;
        for (; c.has(m); )
          m = `${h}_${p}`, p += 1;
        const S = {
          id: m,
          name: o.label,
          sourceRange: Ce(
            F(0, a),
            F(r, a)
          ),
          timelineStart: F(l, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: Ce(
              F(0, a),
              F(r, a)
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
        return Pi(d, e, S);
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
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (m) => m.id === o && m.kind === "color_grade" ? { ...m, params: a } : m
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
    ), r = this.history.current, l = r.nodeGraphs.find((m) => m.id === e), d = l?.nodes.find((m) => m.id === o && m.kind === "lut_3d");
    if (!l || !d || d.kind !== "lut_3d")
      return !1;
    const c = t !== null && !r.luts.some((m) => m.id === t) ? dt.find((m) => m.id === t) : void 0;
    if (t !== null && !r.luts.some((m) => m.id === t) && !c)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (m) => ({
        ...m,
        revision: h,
        luts: c && !m.luts.some((p) => p.id === c.id) ? [...m.luts, c] : m.luts,
        nodeGraphs: m.nodeGraphs.map(
          (p) => p.id !== e ? p : {
            ...p,
            nodes: p.nodes.map(
              (S) => S.id === o && S.kind === "lut_3d" ? {
                ...S,
                params: { lutId: t, intensity: i }
              } : S
            )
          }
        )
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), !0;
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
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (m) => m.id === o ? { ...m, enabled: l } : m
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
    const i = t.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), l = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", d = X[l], c = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: l,
      targetAnchor: i.targetAnchor ?? d.defaultAnchor,
      summaryZh: i.summaryZh ?? `${d.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
      proposalId: i.patchId
    }, h = {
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
    }, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${c.summaryZh}`,
      apply: (p) => {
        const S = (p.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== i.patchId
        ), P = (p.botPresence ?? []).filter(
          (M) => M.botId !== h.botId
        ), R = (p.botActions ?? []).slice(-49);
        return {
          ...p,
          revision: m,
          updatedAt: r,
          pendingBotPatches: [...S, i],
          botPresence: [...P, h],
          botActions: [...R, c],
          ...p.orcaConnection ? {
            orcaConnection: {
              ...p.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: r
            }
          } : {}
        };
      }
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (S) => S.patchId === e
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
      r = ys(o, i, {
        timestamp: a
      });
    } catch (S) {
      const P = S instanceof Error ? S.message : String(S);
      return this.lastTimelineError = P, this.emit(), { ok: !1, error: P };
    }
    const l = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", d = X[l], c = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: l,
      targetAnchor: t.targetAnchor ?? d.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? d.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, h = this.allocateNextRevision(), m = r.pendingBotPatches ?? [], p = {
      ...r,
      revision: h,
      updatedAt: a,
      botPresence: (r.botPresence ?? []).map(
        (S) => S.botId === t.authorBotId ? {
          ...S,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : S
      ),
      botActions: [...(r.botActions ?? []).slice(-49), c],
      ...r.orcaConnection ? {
        orcaConnection: {
          ...r.orcaConnection,
          liveSyncPhase: m.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: a
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => p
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
      (l) => ks.parse(l)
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
    const i = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), l = i.tracks.find((P) => P.kind === "video")?.clips ?? [], d = l[1]?.id ?? l[0]?.id ?? "clip_hero", c = l[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: X["director-bot"].displayNameZh,
        colorHex: X["director-bot"].colorHex,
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
        displayNameZh: X["visual-grade-bot"].displayNameZh,
        colorHex: X["visual-grade-bot"].colorHex,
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
        displayNameZh: X["audio-beat-bot"].displayNameZh,
        colorHex: X["audio-beat-bot"].colorHex,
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
        displayNameZh: X["edit-export-bot"].displayNameZh,
        colorHex: X["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      }
    ], m = [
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
    ], p = this.allocateNextRevision(), S = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: p,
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
        expectedRevision: p,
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
        expectedRevision: p,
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
        revision: p,
        updatedAt: r,
        botPresence: h,
        botActions: [...(P.botActions ?? []).slice(-46), ...m],
        pendingBotPatches: S
      })
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: S.map((P) => P.patchId),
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
    for (const p of t.pendingBotPatches ?? [])
      a.set(p.patchId, p);
    for (const p of e.pendingBotPatches ?? [])
      a.set(p.patchId, p);
    const i = /* @__PURE__ */ new Map();
    for (const p of t.botPresence ?? [])
      i.set(p.botId, p);
    for (const p of e.botPresence ?? [])
      i.set(p.botId, p);
    const r = /* @__PURE__ */ new Map();
    for (const p of t.botActions ?? [])
      r.set(p.id, p);
    for (const p of e.botActions ?? [])
      r.set(p.id, p);
    const l = new Map(
      (t.pendingTimelineProposals ?? []).map((p) => [p.proposalId, p])
    );
    for (const p of e.pendingTimelineProposals ?? [])
      l.set(p.proposalId, p);
    const d = new Map(
      (t.pendingNeedsMeCards ?? []).map((p) => [p.decisionId, p])
    );
    for (const p of e.pendingNeedsMeCards ?? [])
      d.set(p.decisionId, p);
    const c = o.preserveLocalTracks ? t.tracks : e.tracks.map((p) => {
      const S = t.tracks.find((M) => M.id === p.id);
      if (!S) return p;
      const P = new Set(p.clips.map((M) => M.id)), R = S.clips.filter(
        (M) => !P.has(M.id)
      );
      return R.length === 0 ? p : {
        ...p,
        clips: [...p.clips, ...R]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, m = Fe.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: h,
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
      label: `Live Sync 合并外部修订 #${h}`,
      apply: () => m
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit();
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
    const o = this.getAuthoritativeProject(), t = Bs.parse({
      ...o.budgetGuard ?? Ms,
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
        const m = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (p) => ({
            ...p,
            revision: m,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(p.pendingNeedsMeCards ?? []).filter(
                (S) => S.planId !== e.plan.planId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = m;
      }
      return this.emit(), t;
    }
    if (t.cancelled) {
      this.activeExecutionPlan = null;
      const m = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (p) => ({
          ...p,
          revision: m,
          updatedAt: a,
          pendingNeedsMeCards: (p.pendingNeedsMeCards ?? []).filter(
            (S) => S.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = m, this.emit(), t;
    }
    const i = this.allocateNextRevision(), r = {
      ...o,
      revision: i,
      updatedAt: a,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (m) => m.planId !== e.plan.planId
      )
    }, l = {
      ...t.approvedPlan,
      baseRevision: i
    }, d = Kt(r, {
      plan: l,
      action: "approve_plan",
      timestampIso: a
    }), c = d.ok && !d.cancelled ? d.approvedPlan : l, h = d.ok && !d.cancelled ? d.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = c, this.lastApprovalToken = h, this.history.execute({
      label: `确认执行计划 ($${c.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: c,
      approvalToken: h
    };
  }
  async executeActivePlanDemo(e = {}) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, t = this.getAuthoritativeProject(), a = await Ds(t, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: async (h) => e.simulateFailureStepId && h.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
        ok: !0,
        actualCostUsd: h.estimatedCostUsd,
        outputUri: `ovs://generated/${h.stepId}_${h.inputFingerprintSha256.slice(0, 8)}.mov`
      }
    }), i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const h of t.stepFingerprintCache ?? [])
      l.set(h.fingerprintSha256, h);
    for (const h of a.newCacheEntries)
      l.set(h.fingerprintSha256, h);
    const d = (t.pendingNeedsMeCards ?? []).filter(
      (h) => h.planId !== o.planId
    ), c = a.needsMeCard ? [...d, a.needsMeCard] : d;
    return this.history.execute({
      label: a.ok ? `完成生成执行（花费 $${a.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${a.haltedReasonCode ?? "PAUSED"})`,
      apply: (h) => ({
        ...h,
        revision: i,
        updatedAt: r,
        permissionMode: a.nextPermissionMode,
        costLedger: [...h.costLedger ?? [], ...a.newLedgerEntries],
        cycleSpentUsd: Number(
          (Math.max(
            h.cycleSpentUsd ?? 0,
            Os(h.costLedger)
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
      (m) => m.status === "open" || m.status === "escalated_manual"
    ), i = a && e.length === 1 ? Ls(t, a, e[0], o) : js(t, e, o), r = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = {
      ...i.session,
      baseRevision: r,
      sourcePatches: i.session.sourcePatches.map((m) => ({
        ...m,
        expectedRevision: r
      })),
      candidates: i.session.candidates.map((m) => ({
        ...m,
        patchPayload: {
          ...m.patchPayload,
          expectedRevision: r
        }
      }))
    }, c = [
      ...(t.conflictSessions ?? []).filter(
        (m) => m.conflictId !== d.conflictId
      ),
      d
    ], h = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (m) => m.conflictId !== d.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${d.conflictId})`,
      apply: (m) => ({
        ...m,
        revision: r,
        updatedAt: l,
        conflictSessions: c,
        pendingNeedsMeCards: h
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
          apply: (h) => ({
            ...h,
            revision: d,
            updatedAt: c,
            conflictSessions: (h.conflictSessions ?? []).map(
              (m) => m.conflictId === e.conflictId && m.status !== "resolved" ? {
                ...m,
                baseRevision: d,
                sourcePatches: m.sourcePatches.map((p) => ({
                  ...p,
                  expectedRevision: d
                })),
                candidates: m.candidates.map((p) => ({
                  ...p,
                  patchPayload: {
                    ...p.patchPayload,
                    expectedRevision: d
                  }
                }))
              } : m
            ),
            pendingNeedsMeCards: [
              ...(h.pendingNeedsMeCards ?? []).filter(
                (m) => m.conflictId !== e.conflictId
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
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = o.filter(
      (p) => p.origin === "orca_real_bot" && p.linkState === "linked_ready"
    ), r = i.length > 0 ? "orca_linked_group" : "local_builtin_studio", l = i.map((p) => p.botId);
    let d = a?.defaultResponderBotId ?? t.defaultResponderBotId ?? null;
    r === "orca_linked_group" ? (!d || !o.some((p) => p.botId === d)) && (d = i.find((p) => p.isDefaultLead)?.botId ?? i[0]?.botId ?? null) : (!d || !Ne().some((p) => p.botId === d)) && (d = "director-bot");
    const c = {
      roomMode: r,
      defaultResponderBotId: d,
      linkedBotIds: l,
      messages: a?.messages ?? []
    }, h = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (p) => ({
        ...p,
        revision: h,
        updatedAt: m,
        linkedBotIds: l,
        defaultResponderBotId: d,
        collaborationRoom: c
      })
    }), this.publishedRevision = h, this.emit(), c;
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
          (h) => o === "interrupted" && h.status === "running" ? { ...h, status: "interrupted" } : h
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
    }), h = i.routedToBotIds[0], p = t.find((u) => u.botId === h)?.displayName ?? "分镜导演", S = Date.now();
    let P, R = "", M = "ovs.timeline.inspect", O = "已完成当前工程时间线与参数检查";
    if (i.slashCommand === "/plan") {
      const u = this.runDemoCostApprovalScenario();
      M = "ovs_plan_execution", O = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}`, R = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else if (i.slashCommand === "/route-models") {
      const u = this.previewShotModelRouting(!0), E = u.filter(
        (w) => w.chosenChannel === "local_motion_graphic_ae"
      ).length;
      M = "ovs_select_shot_model", O = `${E} 镜走本地动效 $0.00，${u.length - E} 镜走已选云端模型`, R = `智能镜头选模完成：${E} 个文字/包装镜头直走本地动效 $0.00，${u.length - E} 个实拍主镜匹配已勾选云端模型。`;
    } else {
      const u = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), E = i.slashCommand === "/grade" ? u || "把画面调暖一点" : i.slashCommand === "/beat-snap" ? u || "副歌重拍再卡紧一点" : u || "优化当前片段节奏与画面表现", w = this.dispatchNaturalLanguageInstruction(E);
      P = w.patch?.patchId, M = w.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", O = w.summaryZh, R = w.summaryZh;
    }
    const W = Math.max(4, Date.now() - S), V = `msg_b_${qt(`${d}:${h}:${r}`).slice(0, 10)}`, A = (e.attachments?.length ?? 0) + i.extractedFilePaths.length, L = lt.parse({
      messageId: V,
      senderType: "bot",
      senderId: h,
      senderName: p,
      content: R,
      mentions: [],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: l,
      ...P ? { linkedProposalId: P } : {},
      turnTrace: {
        turnId: `turn_${V}`,
        state: "done",
        thinkingSummary: i.routingKind === "explicit_mention" ? `已按 @点名路由至「${p}」（默认负责人保持不变）${A > 0 ? `，读取 ${A} 个附加素材` : ""}。` : i.isOfflineBuiltin ? `当前为内置本地视角（0-MCP 离线模式），由「${p}」生成提案供你确认${A > 0 ? `，已关联 ${A} 个本地文件` : ""}。` : `已路由至默认负责人「${p}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${V}`,
            toolName: M,
            argsPreview: JSON.stringify({
              routing: i.routingKind,
              attachments: A,
              slashCommand: i.slashCommand ?? null
            }),
            durationMs: W,
            status: "succeeded",
            outputSummary: O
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
      summaryZh: R,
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
async function pa(B) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: r } = B;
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
      const h = [];
      return c.repoUrl && h.push(c.repoUrl), c.commitSha && h.push(`提交 ${c.commitSha.slice(0, 8)}`), c.prUrl && h.push(`PR ${c.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: c.message && /[\u4e00-\u9fff]/.test(c.message) ? h.length > 0 && !h.every((p) => c.message.includes(p)) ? `${c.message}（${h.join(" · ")}）` : c.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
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
  store: B,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: r = !1,
  initialOrcaPopoverOpen: l = !1,
  initialGitHubPopoverOpen: d = !1,
  initialSplitCompareOpen: c = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialTeamWizardOpen: m = !1,
  initialTeamWizardTab: p = "import-group",
  initialProvisioningMode: S = "safe_bridge_guided",
  initialExistingGroups: P,
  initialPluginProposalsPopoverOpen: R = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: O = null,
  initialRoomMessages: W,
  initialTheme: V = "dark",
  botClockNowMs: A
} = {}) {
  const L = y.useMemo(
    () => Us(o),
    [o]
  ), u = y.useMemo(
    () => B ?? new ua(),
    [B]
  ), E = y.useRef(null), [w, K] = y.useState(
    () => u.getSnapshot()
  ), [N, q] = y.useState(t), [Y, le] = y.useState(V), [ce, he] = y.useState(
    r
  ), _ = $i(E, {
    leftHubActive: L.embedBotChat,
    rightDrawerOpen: ce
  }), [ae, T] = y.useState(
    l
  ), [v, $] = y.useState(
    d
  ), [me, de] = y.useState(!1), [$e, _e] = y.useState(
    R
  ), [Ve, ft] = y.useState(
    h
  ), [mo, J] = y.useState(null), [go, ne] = y.useState("info"), [fo, ge] = y.useState(null), [ze, vt] = y.useState(
    m
  ), [vo, bo] = y.useState(p), [ue, We] = y.useState(S), [bt, yt] = y.useState(() => P ?? []), [yo, kt] = y.useState(!1), [ko, Ie] = y.useState(!1), [Io, De] = y.useState(null), [Po, ee] = y.useState(null), [So, re] = y.useState("info"), [xo, Ke] = y.useState(!1), [Ro, qe] = y.useState(!1), [Co, te] = y.useState(null), [It, Qe] = y.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [_o, Pt] = y.useState(null), [To, Bo] = y.useState([]), [z, Oe] = y.useState(
    () => O && O.length > 0 ? O : Ne(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Mo, St] = y.useState(
    void 0
  ), [Xe, xt] = y.useState(
    a
  ), [Ye, Je] = y.useState(
    i
  ), [Ao, Eo] = y.useState(null), [wo, No] = y.useState("otio"), [Rt, $o] = y.useState(!1), [oe, se] = y.useState(
    c
  ), [Do, Oo] = y.useState(50), [fe, ie] = y.useState(null), [Te, ve] = y.useState(null), [et, Lo] = y.useState(!1), [jo, Ct] = y.useState(!1), [Fo, D] = y.useState(null), [Go, U] = y.useState(null), [Pe, be] = y.useState(
    M
  ), [_t, pe] = y.useState(!1), [Z, Se] = y.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Ho, Uo] = y.useState(null), [Zo, Le] = y.useState(null), [Vo, je] = y.useState(!1), [zo, ye] = y.useState(
    null
  );
  y.useEffect(() => (K(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    K(s);
    const n = s.project.orcaConnection?.boundProjectPath ?? null;
    n && Se((g) => g === n ? g : n);
  })), [u]), y.useEffect(() => {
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
      le(f);
    });
    return e.discoverStudioBots && !O ? (pe(!0), e.discoverStudioBots({ activeProjectPath: Z }).then((f) => {
      if (!s) return;
      const k = Array.isArray(f?.discoveredBots) ? f.discoveredBots : [];
      be(f), Oe(k), St(f?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!f?.runtimeReachable,
        connectedBotNames: k.filter((C) => C.origin === "orca_real_bot" && C.linkState === "linked_ready").map((C) => C.botId)
      }), u.syncDiscoveredStudioBots(k);
    }).catch(() => {
      s && be(pt);
    }).finally(() => {
      s && pe(!1);
    })) : e.probeOrcaHost && !M && (pe(!0), e.probeOrcaHost().then((f) => {
      s && (be(f), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }));
    }).catch(() => {
      s && be(pt);
    }).finally(() => {
      s && pe(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      s && (Uo(f), f.boundProjectPath && Se(f.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, n(), g?.(), b();
    };
  }, [e, u, M]), y.useEffect(() => {
    if (typeof window > "u") return;
    const s = (n) => {
      const g = n.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.isContentEditable) || ((n.metaKey || n.ctrlKey) && n.key.toLowerCase() === "z" ? (n.preventDefault(), n.shiftKey ? u.redo() : u.undo()) : (n.metaKey || n.ctrlKey) && n.key.toLowerCase() === "y" && (n.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), y.useEffect(() => {
    if (typeof window > "u" || _.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', n = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', g = (C) => {
      if (!C || typeof HTMLElement > "u" || !(C instanceof HTMLElement)) return !1;
      const G = C.tagName;
      return G === "INPUT" || G === "TEXTAREA" || G === "SELECT" || C.isContentEditable ? !0 : !!C.closest?.('[contenteditable="true"]');
    }, b = (C) => {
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
      const C = E.current ? [E.current, document] : [document];
      for (const G of C) {
        if (G.querySelector(n))
          return !0;
        try {
          if (G.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, k = (C) => {
      C.key === "Escape" && (C.defaultPrevented || Xe || Ye || Ve || ze || ae || v || me || $e || g(C.target) || b(C.target) || typeof document < "u" && (g(document.activeElement) || b(document.activeElement)) || f() || (C.preventDefault(), _.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", k, !1), () => window.removeEventListener("keydown", k, !1);
  }, [
    _.expandedZone,
    _.restoreExpandedZone,
    Xe,
    Ye,
    Ve,
    ze,
    ae,
    v,
    me,
    $e
  ]), y.useEffect(() => {
    if (!et) return;
    const s = w.project.settings.fps, n = Di(w.project, 15), g = setInterval(() => {
      const b = u.getSnapshot().project.playhead.value, f = b + 2 >= n ? 0 : b + 2;
      u.scrubPlayhead(F(f, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(g);
  }, [et, w.project.settings.fps, u]);
  const { project: x } = w, tt = ho(x), Tt = x.nodeGraphs.find((s) => s.id === tt?.nodeGraphId) ?? x.nodeGraphs[0] ?? null, Be = x.pendingBotPatches ?? [], ke = x.pendingNeedsMeCards ?? [], Bt = x.conflictSessions ?? [], Mt = x.conflictAuditLog ?? [], xe = x.botPresence ?? [], Wo = x.botActions ?? [], [Ko, At] = y.useState(
    () => A ?? Date.now()
  ), ot = A ?? Ko;
  y.useEffect(() => {
    if (A !== void 0 || xe.length === 0) return;
    At(Date.now());
    const s = setInterval(() => {
      At(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [A, xe]);
  const qo = xe.filter(
    (s) => Oi(s, ot)
  ).length, st = Te?.patch ?? (fe ? Be.find((s) => s.patchId === fe) : Be.find((s) => !!s.gradeParams)) ?? null;
  y.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of ke)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, ke]);
  const Et = y.useMemo(() => {
    const s = x.collaborationRoom ?? ht(
      z,
      W ?? [],
      x.defaultResponderBotId
    );
    return s.messages.length === 0 && W && W.length > 0 ? { ...s, messages: [...W] } : s;
  }, [
    x.collaborationRoom,
    x.defaultResponderBotId,
    z,
    W
  ]), Me = Et.defaultResponderBotId ?? x.defaultResponderBotId ?? z.find((s) => s.isDefaultLead)?.botId ?? z[0]?.botId ?? null, Qo = z.find((s) => s.botId === Me) ?? null, Q = y.useMemo(
    () => z.filter(
      (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready"
    ),
    [z]
  ), Xo = y.useMemo(
    () => Vs({
      roomMode: Q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Pe?.runtimeReachable,
      linkedBotCount: Q.length
    }),
    [Q.length, Pe?.runtimeReachable]
  );
  y.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: Z,
      activeProjectRevision: x.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Me,
      linkedStudioBots: Q.map((s) => s.botId),
      permissionMode: x.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: ke.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    Z,
    x.revision,
    o,
    Me,
    Q,
    x.permissionMode,
    ke
  ]);
  const Re = () => {
    if (e?.discoverStudioBots) {
      pe(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: Z
      }).then((s) => {
        const n = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        be(s), Oe(n), St(s?.probeDurationMs), u.syncDiscoveredStudioBots(n), J(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        pe(!1);
      });
      return;
    }
    it();
  }, Yo = (s, n, g) => {
    const f = z.find((k) => k.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: f,
        projectPath: Z,
        action: n,
        attachVideoStudioMcp: g
      }).then((k) => {
        ge(null), ne(k.ok ? "success" : "error"), J(k.messageZh), k.ok && Re();
      });
      return;
    }
    Oe(
      (k) => k.map((C) => {
        if (C.botId !== s) return C;
        const G = n === "bind", I = G && (C.signals.hasVideoStudioMcp || !!g);
        return {
          ...C,
          linkState: G ? I ? "linked_ready" : "needs_mcp_setup" : C.signals.hasVideoStudioMcp || C.signals.installedOvsSkills.length > 0 || C.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...C.signals,
            hasVideoStudioMcp: I,
            explicitProjectBinding: G
          }
        };
      })
    ), ge(null), ne("success"), J(
      n === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, wt = () => {
    const s = z.filter(
      (k) => k.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const n = s.filter((k) => k.linkState !== "unrelated_hidden"), g = s.filter((k) => k.linkState === "unrelated_hidden"), b = (k) => ({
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
    }), f = [];
    return n.length > 0 && f.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ue,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: n.map(b)
    }), g.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ue,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(b)
    }), f;
  }, Nt = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      kt(!0), te(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ue),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, n]) => {
        We(s), yt(
          n.length > 0 ? n : wt()
        );
      }).catch((s) => {
        te(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        kt(!1);
      });
      return;
    }
    P || yt(wt());
  }, $t = (s) => {
    bo(s), te(null), ee(null), vt(!0), Nt();
  }, Jo = (s) => {
    if (te(null), e?.importOrcaGroupToProject) {
      Ie(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: Z
      }).then((I) => {
        De(I), Qe(I.groupName), re("success"), ee(
          I.messageZh ?? `已成功接入并绑定团队「${I.groupName}」。`
        ), I.defaultResponderBotId && u.setDefaultResponderBotId(I.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: I.linkedBotIds
        }), Re();
      }).catch((I) => {
        te(
          I instanceof Error ? I.message : "接入团队失败"
        );
      }).finally(() => {
        Ie(!1);
      });
      return;
    }
    const n = bt.find((I) => I.groupId === s.groupId), g = [
      ...n?.members ?? [],
      ...z.filter((I) => I.origin === "orca_real_bot").map((I) => ({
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
      te("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const k = f.find((I) => I.botId === s.defaultResponderBotId) ?? f[0], C = s.groupName ?? n?.name ?? "Orca 协作群", G = f.map((I) => I.displayName);
    Qe(C), k && u.setDefaultResponderBotId(k.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((I) => I.botId)
    }), De({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ue,
      groupName: C,
      linkedBotIds: f.map((I) => I.botId),
      defaultResponderBotId: k?.botId ?? null,
      memberStatuses: f.map((I, j) => ({
        roleKey: `group-member-${j + 1}`,
        requestedName: I.displayName,
        displayName: I.displayName,
        botId: I.botId,
        state: I.hasVideoStudioMcp || s.attachMissingMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: I.botId === k?.botId,
        hasVideoStudioMcp: I.hasVideoStudioMcp || !!s.attachMissingMcp
      })),
      ...ue === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Qt(
          C,
          G,
          Z
        )
      } : {},
      messageZh: `已接入团队「${C}」（共 ${f.length} 位成员：${G.join("、")}），默认负责人已设为「${k?.displayName ?? "默认负责人"}」。`
    }), re("success"), ee(
      `已接入团队「${C}」（共 ${f.length} 位成员：${G.join("、")}），默认负责人已设为「${k?.displayName ?? "默认负责人"}」。`
    );
  }, Dt = async (s) => {
    De(s), We(s.modeUsed), Qe(s.groupName);
    const n = s.memberStatuses.filter(
      (k) => k.state === "ready_linked"
    ).length, g = s.memberStatuses.length > 0 && n === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || g) {
      Ke(!1), re("success"), ee(
        s.messageZh ?? `团队「${s.groupName}」全部 ${n} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Re();
      return;
    }
    const b = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (b ? await Ee(b) : !1) ? (Ke(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (re("info"), ee(
      s.targetHintZh ?? s.messageZh ?? Ge
    )) : (re("warning"), ee(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (re("info"), ee(
      s.targetHintZh ?? s.messageZh ?? Ge
    ))) : (Ke(!0), re("warning"), ee(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Re();
  }, es = (s) => {
    if (te(null), e?.provisionTeamFromTemplate) {
      Ie(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: Z
      }).then((j) => Dt(j)).catch((j) => {
        te(
          j instanceof Error ? j.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ie(!1);
      });
      return;
    }
    const n = Ks(s.templateId);
    if (!n) return;
    const g = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? n.members.filter((j) => s.selectedRoleKeys.includes(j.roleKey)) : n.members, b = s.groupName?.trim() || n.defaultGroupName, f = g.map((j, nt) => {
      const Zt = s.memberNameOverrides?.[j.roleKey]?.trim() || j.defaultName;
      return {
        roleKey: j.roleKey,
        requestedName: Zt,
        displayName: Zt,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? j.roleKey === s.defaultLeadRoleKey : nt === 0,
        hasVideoStudioMcp: !1
      };
    }), k = g.map((j, nt) => ({
      name: s.memberNameOverrides?.[j.roleKey]?.trim() || j.defaultName,
      purpose: j.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? j.roleKey === s.defaultLeadRoleKey : nt === 0
    })), C = qs({
      groupName: b,
      members: k,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), G = k.map(
      (j) => Qs({
        name: j.name,
        purpose: j.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), I = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: C,
      targetHintZh: Ge,
      offerCommands: G,
      modeUsed: ue,
      groupName: b,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...ue === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Qt(
          b,
          f.map((j) => j.displayName),
          Z
        )
      } : {},
      messageZh: Ge
    };
    Dt(I);
  }, ts = (s) => {
    if (te(null), e?.refreshTemplateProvisioningStatus) {
      Ie(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: Z
      }).then((n) => {
        De(n), We(n.modeUsed);
        const g = n.memberStatuses.filter(
          (b) => b.state === "ready_linked"
        ).length;
        re(g > 0 ? "success" : "info"), ee(
          n.messageZh ?? `已刷新：当前已就绪 ${g} / ${n.memberStatuses.length}。`
        ), n.linkedBotIds.length > 0 && Re();
      }).catch((n) => {
        te(
          n instanceof Error ? n.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ie(!1);
      });
      return;
    }
    re("info"), ee(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, os = (s, n) => {
    const g = async (b) => {
      if (!b.ok) {
        ge(b.botPromptText || null), ne("error"), J(b.messageZh);
        return;
      }
      if (b.cardPoppedInOrca === !0) {
        qe(!1), ge(null), ne("success"), J(b.messageZh);
        return;
      }
      if (ge(b.botPromptText), !await Ee(b.botPromptText)) {
        qe(!0), ne("warning"), J(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (qe(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ne("warning"), J(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ne("info"), J(b.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: n }).then((b) => g(b)).catch((b) => {
        ge(null), ne("error"), J(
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
      ge(null), ne("error"), J(
        b instanceof Error ? b.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Ot = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: Q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Q.map((g) => g.botId)
    }), Oe(
      (g) => g.map((b) => ({ ...b, isDefaultLead: b.botId === s }))
    );
    const n = z.find((g) => g.botId === s);
    D(
      `已将「${n?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Lt = () => {
    if (e?.continueInOrca) {
      e.continueInOrca({ projectPath: Z }).then((s) => {
        Pt(s.messageZh);
      });
      return;
    }
    Pt(
      "未检测到本机 Orca 桌面端。安装 Orca 并配置视频协同插件后即可一键续接原生多 Bot 群聊。"
    );
  }, ss = (s) => {
    if (U(null), s.content.trim().startsWith("/handoff-orca")) {
      Lt();
      return;
    }
    const n = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      z
    );
    if (!n.ok) {
      U(n.messageZh);
      return;
    }
    D(n.summaryZh), n.linkedPatchId && ie(n.linkedPatchId), e?.sendRoomMessage && Q.length > 0 && Pe?.runtimeReachable && e.sendRoomMessage({
      content: s.content,
      attachments: s.attachments,
      sourceCarrier: o
    }).catch(() => {
    });
  }, it = () => {
    if (!e?.probeOrcaHost) {
      be(pt);
      return;
    }
    pe(!0), e.probeOrcaHost().then((s) => {
      be(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      pe(!1);
    });
  }, jt = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && it();
    });
  }, at = async () => {
    const s = Z ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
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
    je(!0), ye(null);
    try {
      const s = await at();
      if (!s)
        return ye(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const n = s.split(/[/\\]/).pop() ?? s;
      return ye(
        `已保存到独立工程目录（${n}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return ye(Ze(s)), null;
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
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, Z).then((s) => {
      s.ok && s.filePath && (Se(s.filePath), Le(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, rs = (s) => {
    Ct(!0), U(null), u.runFourBotDemoPipeline({ templateId: s }).then((n) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), b = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: X["director-bot"].displayNameZh,
        content: n.messageZh,
        mentions: [],
        routedToBotIds: [...n.activeBotRoles],
        sourceCarrier: o,
        ...n.patchIds[0] ? { linkedProposalId: n.patchIds[0] } : {},
        createdAtIso: g
      };
      u.appendCollaborationMessages([b], z), D(
        `${n.messageZh}（耗时 ${(n.elapsedMs / 1e3).toFixed(2)}s）`
      ), n.patchIds[0] && ie(n.patchIds[0]);
    }).finally(() => {
      Ct(!1);
    });
  }, Ft = (s, n) => {
    je(!0), ye(null), pa({
      action: s,
      options: n,
      store: u,
      hostAdapter: e,
      boundProjectPath: Z,
      bindProject: at
    }).then((g) => {
      ye(g.statusMessage);
    }).catch((g) => {
      ye(Ze(g));
    }).finally(() => {
      je(!1);
    });
  }, ls = (s) => {
    U(null);
    const n = u.dispatchNaturalLanguageInstruction(s);
    if (!n.ok) {
      U(n.summaryZh);
      return;
    }
    D(n.summaryZh), n.kind === "github_action" && n.githubAction ? (T(!1), de(!1), $(!0), Ft(n.githubAction, {
      commitMessage: s
    })) : n.patch && ie(n.patch.patchId);
  }, Gt = (s) => {
    U(null);
    const n = u.acceptBotPatch(s);
    if (!n.ok) {
      U(n.error ?? "采纳提案失败");
      return;
    }
    fe === s && ie(null), D("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Ae = (s, n, g) => {
    if (U(null), n.actionType === "apply_conflict_candidate" && s.conflictId) {
      const b = typeof n.payload?.candidateId == "string" ? n.payload.candidateId : void 0, f = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: b
      });
      f.ok ? (ve(null), D(
        `已采纳冲突方案（${f.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : U(f.messageZh);
      return;
    }
    if (n.actionType === "approve_plan" || n.actionType === "downgrade_local" || n.actionType === "raise_cap" || n.actionType === "cancel") {
      const b = typeof n.payload?.timelineProposalId == "string" ? n.payload.timelineProposalId : null;
      if (b) {
        if (n.actionType === "cancel")
          u.rejectTimelineEditProposal(b), D("已取消本次时间线提案，原镜头保持不变。");
        else if (n.actionType === "approve_plan") {
          const k = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          k.ok ? D("已应用时间线提案，可随时按 Cmd+Z 撤销。") : U(k.messageZh);
        } else {
          const k = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          k.ok ? D("已应用时间线提案，可随时按 Cmd+Z 撤销。") : U(k.messageZh);
        }
        return;
      }
      const f = u.getSnapshot().activeExecutionPlan;
      if (f && (!s.planId || f.planId === s.planId)) {
        const k = typeof n.payload?.runCostCapUsd == "number" ? n.payload.runCostCapUsd : void 0, C = u.approveExecutionPlan({
          plan: f,
          action: n.actionType,
          ...g ? { stepOverrides: g } : {},
          ...k !== void 0 ? { raisedRunCostCapUsd: k } : {}
        });
        if (!C.ok) {
          U(C.messageZh);
          return;
        }
        if (C.cancelled) {
          D(C.messageZh);
          return;
        }
        u.executeActivePlanDemo().then((G) => {
          G && D(G.messageZh);
        });
        return;
      }
      if (n.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), D("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), D("已按你的选择处理待决策项。");
    }
  }, Ht = (s, n) => {
    const g = n.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const f = s.options.find((k) => k.actionType === "downgrade_local");
      if (f) {
        Ae(s, f);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const f = s.options.find((k) => k.actionType === "cancel");
      if (f) {
        Ae(s, f);
        return;
      }
    }
    const b = s.options.find((f) => f.recommended) ?? s.options[0];
    b && (Ae(s, b), D(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, Ut = (s) => {
    const n = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!n.ok) {
      U(n.messageZh);
      return;
    }
    U(null), D(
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
  return /* @__PURE__ */ H.jsxs(
    "div",
    {
      ref: E,
      className: `workbench-root aio-workbench-root ${L.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: _.layoutStyle,
      "data-theme": Y,
      "data-locale": N,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(L.embedBotChat),
      "data-resizing": String(_.isResizing),
      "data-expanded-zone": _.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ H.jsx(
          Li,
          {
            projectName: x.name,
            locale: N,
            carrierMode: o,
            linkedGroupLabel: It ?? (Q.length > 0 ? `Orca 协作群 · ${Q.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Qo?.displayName ?? null,
            splitCompareOpen: oe,
            pluginProposalsOpen: $e,
            orcaConnection: x.orcaConnection,
            orcaHostProbe: Pe,
            activeBotCount: qo,
            pendingProposalCount: Be.length,
            pendingNeedsMeCount: ke.length,
            githubBinding: x.githubBinding,
            orcaPopoverOpen: ae,
            githubPopoverOpen: v,
            systemPopoverOpen: me,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              de(!1), _e(!1), T((s) => !s);
            },
            onToggleGitHubPopover: () => {
              de(!1), _e(!1), $((s) => !s);
            },
            onToggleSplitCompare: () => se((s) => !s),
            onTogglePluginProposals: () => {
              de(!1), _e((s) => !s);
            },
            onOpenExportModal: () => {
              No("otio"), xt(!0);
            },
            onToggleLocale: () => q((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              T(!1), $(!1), _e(!1), de((s) => !s);
            }
          }
        ),
        !L.embedBotChat && /* @__PURE__ */ H.jsx(
          ji,
          {
            open: $e,
            locale: N,
            pendingPatches: Be,
            pendingNeedsMeCards: ke,
            activeExecutionPlan: w.activeExecutionPlan,
            conflictSessions: Bt,
            autoApprovePolicy: x.autoApprovePolicy,
            conflictAuditLog: Mt,
            rolledBackAuditIds: x.rolledBackAuditIds ?? [],
            activeComparePatchId: oe ? st?.patchId ?? null : null,
            activeCompareCandidateId: oe ? Te?.candidateId ?? null : null,
            onClose: () => _e(!1),
            onAcceptPatch: Gt,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), fe === s && ie(null);
            },
            onToggleComparePatch: (s) => {
              ve(null), oe && fe === s ? se(!1) : (ie(s), se(!0));
            },
            onSelectNeedsMeOption: Ae,
            onFreeformNeedsMeReply: Ht,
            onToggleSplitCompareCandidate: (s, n) => {
              oe && Te?.candidateId === s ? (se(!1), ve(null)) : (ie(null), ve({ candidateId: s, patch: n }), se(!0));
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
        /* @__PURE__ */ H.jsx(
          Fi,
          {
            open: ae,
            locale: N,
            projectName: x.name,
            orcaHostProbe: Pe,
            orcaConnection: x.orcaConnection,
            botPresence: xe,
            boundProjectPath: Z,
            probing: _t,
            onClose: () => T(!1),
            onRecheckHost: it,
            onOpenOrcaApp: jt,
            onBindAndWatchProject: at,
            onCopyText: Ee
          }
        ),
        /* @__PURE__ */ H.jsx(
          Gi,
          {
            open: v,
            locale: N,
            githubBinding: x.githubBinding,
            boundProjectPath: Z,
            busy: Vo,
            statusMessage: zo,
            onClose: () => $(!1),
            onBindProject: e?.bindAndWatchProjectFile ? is : void 0,
            onRunAction: Ft
          }
        ),
        /* @__PURE__ */ H.jsx(
          Hi,
          {
            open: me,
            locale: N,
            revision: x.revision,
            invariantsValid: w.invariants.valid,
            boundProjectPath: Z,
            diagnostics: Ho,
            statusNote: Zo,
            onClose: () => de(!1),
            onOpenProjectFile: e?.openProjectFile ? as : void 0,
            onSaveProjectFile: e?.saveProjectFile ? ns : void 0,
            onOpenModelSettings: () => Je(!0)
          }
        ),
        /* @__PURE__ */ H.jsxs(
          "div",
          {
            className: `aio-main-stage ${L.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              L.embedBotChat && /* @__PURE__ */ H.jsx(
                Ui,
                {
                  locale: N,
                  demoBusy: jo,
                  demoStatusMessage: Fo,
                  pendingPatches: Be,
                  takeProposals: w.botProposals,
                  activeComparePatchId: oe ? st?.patchId ?? null : null,
                  activeCompareCandidateId: oe ? Te?.candidateId ?? null : null,
                  guardrailMessage: Go,
                  permissionMode: x.permissionMode,
                  budgetGuard: x.budgetGuard,
                  costLedger: x.costLedger,
                  activeExecutionPlan: w.activeExecutionPlan,
                  pendingNeedsMeCards: ke,
                  conflictSessions: Bt,
                  autoApprovePolicy: x.autoApprovePolicy,
                  conflictAuditLog: Mt,
                  rolledBackAuditIds: x.rolledBackAuditIds,
                  roomTitle: It,
                  roomMode: Q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Pe?.runtimeReachable,
                  discoveredBots: z,
                  defaultResponderBotId: Me,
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
                    u.updateCollaborationMessageTurnState(s, "interrupted"), D("已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Bo((n) => [...n, s]), D(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: rs,
                  onSendInstruction: ls,
                  onAcceptPatch: Gt,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), fe === s && ie(null);
                  },
                  onToggleComparePatch: (s) => {
                    ve(null), oe && fe === s ? se(!1) : (ie(s), se(!0));
                  },
                  onPromoteTakeProposal: (s, n) => {
                    u.promoteTake(s, n);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), D(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, n) => {
                    const g = x.budgetGuard?.cycleCostCapUsd ?? 20, b = Math.max(g, n);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: n,
                      cycleCostCapUsd: b
                    }), D(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${n.toFixed(2)} / 周期上限 $${b.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    U(null);
                    const s = u.runDemoCostApprovalScenario();
                    D(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    U(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    D(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    U(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && D(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Ae,
                  onFreeformNeedsMeReply: Ht,
                  onToggleSplitCompareCandidate: (s, n) => {
                    oe && Te?.candidateId === s ? (se(!1), ve(null)) : (ie(null), ve({ candidateId: s, patch: n }), se(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Ut,
                  shotRoutingPreview: Ao,
                  onOpenModelSettings: () => Je(!0),
                  onTriggerShotRoutingPreview: () => {
                    U(null);
                    const s = u.previewShotModelRouting(!0);
                    Eo(s);
                    const n = s.filter(
                      (b) => b.chosenChannel === "local_motion_graphic_ae"
                    ).length, g = s.reduce(
                      (b, f) => b + f.estimatedCostUsd,
                      0
                    );
                    D(
                      `智能选模完成：${n} 个包装/文字镜头直走本地动效 $0.00，仅 ${s.length - n} 个实拍主镜调用已勾选 fal 模型（预估 $${g.toFixed(2)}）。`
                    );
                  }
                }
              ),
              L.embedBotChat && _.expandedZone === "none" && /* @__PURE__ */ H.jsx(
                ut,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: N === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: _.leftHubWidth,
                  min: _.bounds.leftMin,
                  max: _.bounds.leftMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setLeftHubWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ H.jsx(
                Zi,
                {
                  locale: N,
                  project: x,
                  activeClip: tt,
                  activeGraph: Tt,
                  luts: x.luts,
                  playhead: x.playhead,
                  isPlaying: et,
                  canUndo: w.canUndo,
                  canRedo: w.canRedo,
                  cursorsHidden: Rt,
                  splitCompareOpen: oe,
                  splitPositionPct: Do,
                  comparePatch: st,
                  isExpanded: _.expandedZone === "preview",
                  onToggleExpand: _.toggleExpandPreview,
                  onTogglePlay: () => Lo((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => $o((s) => !s),
                  onToggleSplitCompare: () => se((s) => !s),
                  onChangeSplitPosition: Oo
                }
              ),
              ce && _.expandedZone === "none" && /* @__PURE__ */ H.jsx(
                ut,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: N === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: _.rightDrawerWidth,
                  min: _.bounds.rightMin,
                  max: _.bounds.rightMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setRightDrawerWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ H.jsx(
                Vi,
                {
                  locale: N,
                  open: ce,
                  project: x,
                  activeClip: tt,
                  activeGraph: Tt,
                  luts: x.luts,
                  onToggleOpen: () => he((s) => !s),
                  onUpdateColorGrade: (s, n, g) => u.updateColorGrade(s, n, g),
                  onUpdateLut3d: (s, n, g, b) => u.updateLut3d(s, n, g, b),
                  onUpdateAudioMix: (s, n, g) => {
                    const b = x.tracks.filter((f) => f.kind === "audio").map((f) => f.id);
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
        _.expandedZone === "none" && /* @__PURE__ */ H.jsx(
          ut,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: N === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: _.timelineHeight,
            min: _.bounds.timelineMin,
            max: _.bounds.timelineMax,
            onResizeStart: () => _.setIsResizing(!0),
            onResize: _.setTimelineHeight,
            onResizeEnd: () => _.setIsResizing(!1),
            onReset: _.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ H.jsx(
          zi,
          {
            locale: N,
            project: x,
            tracks: x.tracks,
            playhead: x.playhead,
            selectedClipId: x.selectedClipId ?? null,
            botPresence: xe,
            botActions: Wo,
            canUndo: w.canUndo,
            canRedo: w.canRedo,
            lastTimelineError: w.lastTimelineError,
            nowMs: ot,
            trackDensity: _.trackDensity,
            onChangeTrackDensity: _.setTrackDensity,
            isExpanded: _.expandedZone === "timeline",
            onToggleExpand: _.toggleExpandTimeline,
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
        /* @__PURE__ */ H.jsx(
          Wi,
          {
            presence: xe,
            containerRef: E,
            hidden: Rt,
            nowMs: ot
          }
        ),
        /* @__PURE__ */ H.jsx(
          Ki,
          {
            project: x,
            open: Xe,
            initialFormat: wo,
            manifests: x.exportManifests,
            provider: u.exportProvider,
            onClose: () => xt(!1),
            onPlanExport: cs
          }
        ),
        /* @__PURE__ */ H.jsx(
          qi,
          {
            open: Ye,
            locale: N,
            modelPoolConfig: x.modelPoolConfig,
            budgetGuard: x.budgetGuard,
            costLedger: x.costLedger,
            cycleSpentUsd: x.cycleSpentUsd,
            onClose: () => Je(!1),
            onUpdateModelPool: (s) => {
              const n = u.updateModelPoolConfig(s);
              D(
                `已更新模型池配置：共勾选 ${n.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const n = u.updateBudgetGuard(s);
              D(
                `已保存三档额度上限：单次 $${n.runCostCapUsd.toFixed(2)} / 工程 $${n.projectCostCapUsd.toFixed(2)} / 周期 $${n.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.listVaultSecrets,
            onUpsertVaultSecret: e?.upsertVaultSecret,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        L.embedBotChat && /* @__PURE__ */ H.jsx(
          Qi,
          {
            open: Ve,
            locale: N,
            discoveredBots: z,
            defaultResponderBotId: Me,
            probeDurationMs: Mo,
            refreshing: _t,
            statusMessage: mo,
            statusTone: go,
            handoffPromptText: fo,
            autoExpandPrompt: Ro,
            onClose: () => ft(!1),
            onRefresh: Re,
            onAuthorizeBot: Yo,
            onSetDefaultLead: Ot,
            onProposeNewBot: os,
            onCopyPrompt: Ee
          }
        ),
        L.embedBotChat && /* @__PURE__ */ H.jsx(
          Xi,
          {
            open: ze,
            initialTab: vo,
            locale: N,
            provisioningMode: ue,
            existingGroups: bt,
            discoveredBots: z,
            loadingGroups: yo,
            busy: ko,
            provisioningResult: Io,
            statusMessage: Po,
            statusTone: So,
            errorMessage: Co,
            autoExpandPrompt: xo,
            onClose: () => vt(!1),
            onRefreshGroups: Nt,
            onImportGroup: Jo,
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
  coreCommit: "9c98864a1f4e934e8644192dacfddc24d6d5630d",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Xs
});
function ba(B, e) {
  const o = ds.createRoot(B);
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
  X as BOT_ROLE_DEFAULTS,
  xa as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Is as BotActionEventSchema,
  Ra as BotDrivenParameterPatchSchema,
  ks as BotPresenceStateSchema,
  Ca as CollaborationRoomStateSchema,
  _a as DEFAULT_FAL_MODEL_CATALOG,
  Wt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Ss as GitHubBindingStateSchema,
  Ta as GitHubBotActionRequestSchema,
  Wi as MultiBotCursorLayer,
  Ba as NeedsMeDecisionCardSchema,
  Zs as ORCA_PLUGIN_INSTALL_COMMAND,
  Xs as OVS_CORE_SCHEMA_VERSION,
  Ma as OrcaBotServerInfoSchema,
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
  ys as applyConfirmedBotPatchToProject,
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
  F as createRationalTime,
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
