/* Bundled offline from IcestoneTech/video-studio-core@16547e678617f38c7b9ff531d0d36f767df27715 (@ovs/workbench-ui) */
import { r as k, j as H, c as hs, R as Vt } from "./react-vendor.js";
import { ay as ms, az as gs, w as Fe, v as zt, p as fs, q as vs, aA as bs, aB as ys, k as F, j as Ce, aC as ks, aD as Ps, M as Ss, f as Is, e as xs, d as Rs, aE as Cs, a8 as X, ah as _s, aF as Ts, aG as Ms, aH as Bs, aI as Es, a as As, aJ as Ns, aK as ws, aL as $s, aM as Ds, ad as Wt, aw as Os, ag as Ls, aN as js, as as Kt, aO as Fs, aP as Gs, ac as Hs, aQ as Us, aR as qt, aS as Zs, aT as rt, aU as Vs, aV as zs, aW as Ws, aX as Ks, aY as ht, ae as we, aZ as lt, a_ as qs, a$ as Qt, b0 as Qs, aj as Xs, af as Ys, b1 as Js, b2 as ei, b3 as ti, b4 as oi, b5 as si, b6 as Xt, b7 as Ge, O as ii } from "./core-schema.js";
import { b8 as Aa, b9 as Na, ba as wa, bb as $a, bc as Da, a1 as Oa, bd as La, be as ja, ap as Fa, bf as Ga, bg as Ha, bh as Ua, J as Za, bi as Va, bj as za, bk as Wa, bl as Ka, bm as qa, bn as Qa, ax as Xa, bo as Ya, bp as Ja, c as en, bq as tn, br as on, bs as sn, bt as an, bu as nn, bv as rn, bw as ln, bx as cn, ak as dn, by as un, bz as pn, bA as hn, N as mn, bB as gn, bC as fn, ao as vn, a4 as bn } from "./core-schema.js";
import { D as ai, s as ni, t as ri, v as li, u as ci, w as di, x as ui, y as pi, z as hi, A as mi, B as gi, E as fi, F as vi, G as bi, H as po, I as yi, J as Yt, K as Jt, L as ki, O as Ue, Q as eo, R as to, S as oo, T as so, U as Pi, V as Si, X as Ii, Y as xi, Z as Ri, _ as Ci, $ as _i, a0 as Ne, a1 as ct, a2 as Ti, a3 as io, a4 as Mi, a5 as Bi, a6 as Ei, a7 as Ai, a8 as Ni, a9 as wi, aa as $i, C as Di, b as Oi, d as Li, n as ji } from "./ovs-engines.js";
import { o as kn, ab as Pn, q as Sn, M as In, P as xn, l as Rn, ac as Cn, ad as _n, ae as Tn } from "./ovs-engines.js";
import { r as Fi, p as Gi, b as mt, I as Hi, W as ho, B as dt, D as He, s as ao, f as mo, c as Ui, a as Zi, e as Vi, u as zi, d as Wi, i as Ki, A as qi, P as Qi, O as Xi, G as Yi, S as Ji, g as ea, h as ut, j as ta, k as oa, l as sa, M as ia, E as aa, m as na, n as ra, T as la, o as Ze } from "./workbench-components.js";
import { q as Bn, t as En } from "./workbench-components.js";
const no = "ovs.webgpu-compositor", ro = "ovs.export-interop", lo = ai.id, gt = {
  serializeProjectToOtio: ui,
  validateOtioDocument: di,
  exportProjectToFcpxml: ci,
  validateFcpxmlDocument: li,
  createDefaultLocalRenderSpec: ri,
  planFfmpegRender: ni
}, ca = [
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
function co(M) {
  const e = M.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = ca.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", l = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : bi;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: l,
    notice: c,
    coveredCapabilities: a
  };
}
function da() {
  return {
    manifest: {
      id: no,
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
      const M = Date.now(), e = await Gi(), o = Math.max(0, Date.now() - M);
      return {
        connectorId: no,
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
    async invoke(M) {
      return Fi(M);
    }
  };
}
function ua(M = gt) {
  return {
    manifest: {
      id: ro,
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
        connectorId: ro,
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
        provider: M
      });
    }
  };
}
function pa(M = {}, e = {}) {
  const o = e.exportProvider ?? gt, t = new pi(M);
  return t.register(da()), t.register(ua(o)), hi(t, e.aiProviders), t.register(new mi(e.aeBridge)), t.register(new gi()), t.register(new fi()), t.register(vi()), t;
}
function ha(M, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new po(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return M.register(e);
}
function ma(M, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new po(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return M.register(e);
}
const ga = "ovs.ae.v1";
function fa(M) {
  return {
    status: M.status,
    platform: M.platform,
    aerenderPath: M.aerenderPath,
    version: M.version,
    installedPlugins: [...M.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function va(M, e) {
  const o = ho.find(
    (t) => t.id === M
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
function ba(M, e) {
  const o = {};
  for (const t of M.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function ya(M) {
  const e = M.audioMixSpec ?? Ue(-14), o = M.voiceProfiles?.[0] ?? null;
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
function ka(M) {
  const e = M.settings.fps, o = M.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = M.avSyncAnchors ?? [], i = a.filter((c) => c.kind === "beat_cut"), n = M.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), l = a.reduce((c, d) => {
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
function Pa(M) {
  const e = [];
  for (const o of M.tracks)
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
class Sa {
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
  aeHostDiagnostics = Hi;
  aeSelectedTemplateId = ho[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = gs(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new ms(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? gt, this.connectorRegistry = o.connectorRegistry ?? pa(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new yi({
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
    return co(this.connectorRegistry);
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
      progressiveEngineStatus: co(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: ba(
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
      audioQc: ya(e),
      syncQc: ka(e),
      botProposals: Pa(e),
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
    const t = fs.parse(e), a = vs.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((m) => m.id !== t.id),
      t
    ], l = [
      ...(i.consistencyLocks ?? []).filter((m) => m.id !== a.id),
      a
    ], c = Yt(n, l, {
      clipId: i.selectedClipId ?? void 0
    }), d = c.valid ? Jt(c, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (m) => ({
        ...m,
        revision: h,
        assetReferences: n,
        consistencyLocks: l
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = ki(e), a = [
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
    const t = bs.parse(e), a = ys.parse(o), i = this.getAuthoritativeProject(), n = t.fps, l = Math.max(1, Math.round(n)), c = i.nodeGraphs[0]?.id ?? null, d = dt.find(
      (v) => v.id === t.recommendedLutId
    ), h = d && !i.luts.some((v) => v.id === d.id) ? [...i.luts, d] : [...i.luts], m = h.some(
      (v) => v.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, p = i.nodeGraphs.map((v) => ({
      ...v,
      nodes: v.nodes.map(
        ($) => $.kind === "lut_3d" ? { ...$, params: { ...$.params, lutId: m } } : $
      )
    })), I = He[0], S = /* @__PURE__ */ new Map();
    for (const v of [...I.assets, ...i.assetReferences ?? []])
      S.set(v.id, v);
    const R = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && S.set(R, {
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
      S.has(v) || S.set(v, {
        id: v,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${v})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${v}.png`],
        framingAnchor: "product_hero"
      });
    const B = [...S.values()], O = /* @__PURE__ */ new Map();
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
    const W = [...O.values()], V = eo({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), E = [
      ...(i.voiceProfiles ?? []).filter((v) => v.id !== V.id),
      V
    ], L = Ue(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const A = t.shots.map((v) => {
      const $ = Math.max(1, Math.round(v.durationSec * l)), de = {
        id: `clip_rep_${v.shotIndex + 1}`,
        name: `${String(v.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${v.framing} (${v.cameraMotion})`,
        sourceRange: Ce(
          F(0, n),
          F($, n)
        ),
        timelineStart: F(u, n),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${v.shotIndex + 1}.mov`,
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
          framing: v.framing,
          cameraMotion: v.cameraMotion,
          visualSummary: v.visualSummary,
          cutOnBeat: v.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += $, de;
    }), N = Math.max(
      l,
      u > 0 ? u : Math.round(t.durationSec * l)
    ), K = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * l)
    ), w = [];
    let q = 0;
    for (let v = 0; v < N; v += K)
      w.push({
        id: `beat_rep_${q + 1}`,
        time: F(v, n),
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
          F(Y, n),
          F($, n)
        ),
        text: v.onScreenText ?? v.voiceoverLine ?? v.visualSummary
      };
      return Y += $, me;
    }), ce = i.tracks.map((v) => {
      if (v.id === "trk_v1" && A.length > 0)
        return { ...v, clips: A };
      if (v.kind === "audio" && v.clips.length > 0) {
        const $ = v.clips[0];
        return {
          ...v,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...$,
              timelineStart: F(0, n),
              sourceRange: Ce(
                F(0, n),
                F(N, n)
              ),
              beatMarkers: w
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
              timelineStart: F(0, n),
              sourceRange: Ce(
                F(0, n),
                F(N, n)
              ),
              subtitleCues: le
            }
          ]
        };
      }
      return v;
    }), he = Yt(B, W, {
      clipId: A[0]?.id
    }), _ = he.valid ? Jt(he, { tier: "builtin_baseline" }) : null, ae = this.allocateNextRevision(), T = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: ae,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: h,
      nodeGraphs: p,
      tracks: ce,
      selectedClipId: A[0]?.id ?? i.selectedClipId,
      playhead: F(0, n),
      assetReferences: B,
      consistencyLocks: W,
      voiceProfiles: E,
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
    const o = this.getAuthoritativeProject(), t = He.find((T) => T.id === e.assetPackId) ?? He[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const T of [...t.assets, ...o.assetReferences ?? []])
      l.set(T.id, T);
    const c = /* @__PURE__ */ new Map();
    for (const T of [...t.locks, ...o.consistencyLocks ?? []])
      c.set(T.id, T);
    const d = [...l.values()], h = [...c.values()], m = await this.consistencyEngine.compile({
      assets: d,
      locks: h,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), p = eo({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), I = [
      ...(o.voiceProfiles ?? []).filter((T) => T.id !== p.id),
      p
    ], S = Ue(a, {
      sampleRateHz: 48e3
    }), R = e.lutId ?? o.luts[0]?.id ?? null, B = R !== null ? dt.find((T) => T.id === R) : void 0, O = B && !o.luts.some((T) => T.id === B.id) ? [...o.luts, B] : [...o.luts], W = R !== null && O.some((T) => T.id === R) ? o.nodeGraphs.map((T) => ({
      ...T,
      nodes: T.nodes.map(
        (v) => v.kind === "lut_3d" ? { ...v, params: { ...v.params, lutId: R } } : v
      )
    })) : o.nodeGraphs, V = o.settings.fps, E = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), L = ao(E, n, 48e3), u = to({
      samples: L,
      sampleRateHz: 48e3,
      fps: V
    }), A = o.tracks.map((T) => {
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
    }), N = e.creativeBrief.trim() || o.name;
    let K = {
      ...o,
      luts: O,
      nodeGraphs: W,
      tracks: A,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: I,
      audioMixSpec: {
        ...S,
        ducking: {
          ...S.ducking,
          dialogueTrackIds: [...S.ducking.dialogueTrackIds],
          bgmTrackIds: [...S.ducking.bgmTrackIds]
        }
      }
    };
    const w = K.tracks.find((T) => T.kind === "video");
    let q = 0;
    w && !w.locked && w.clips.length > 0 && (q = oo(K, {
      trackId: w.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(V))
    }).cuts.length, K = so(K, {
      trackId: w.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(V)),
      tier: m.tier
    }));
    const Y = K.tracks.find((T) => T.kind === "subtitle"), le = K.tracks.find((T) => T.kind === "audio");
    if (Y && !Y.locked && Y.clips[0] && le?.clips[0]) {
      const T = N.split(/[.!?。\n]+/).map(($) => $.trim()).filter(($) => $.length > 0), v = Pi({
        scriptLines: T.length > 0 ? T : [N],
        audioDurationSec: E,
        fps: V,
        videoTrackId: w?.id ?? "trk_v1",
        videoClipId: w?.clips[0]?.id ?? "clip_hook",
        audioTrackId: le.id,
        audioClipId: le.clips[0].id
      });
      v.ok && (K = Si(K, {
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
      estimatedBpm: Math.round(u.estimatedBpm || n),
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
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((E) => E.kind === "video"), n = o.tracks.filter((E) => E.kind === "audio"), l = n[0], c = n.find((E) => E.locked), d = n.reduce(
      (E, L) => E + L.clips.reduce((u, A) => u + A.beatMarkers.length, 0),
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
    const h = !!l?.clips.some((E) => E.beatMarkers.length > 0);
    let m = o, p = d, I = a, S = 0;
    if (!h || e.redetect) {
      const E = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), L = ao(E, a, 48e3), u = to({
        samples: L,
        sampleRateHz: 48e3,
        fps: t
      });
      p = u.markers.length, I = Math.round(u.estimatedBpm || a), S = Number(u.elapsedMs.toFixed(2)), m = {
        ...m,
        tracks: m.tracks.map((A) => {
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
    const R = m.tracks.find((E) => E.kind === "video");
    let B = 0;
    R && !R.locked && R.clips.length > 0 && (B = oo(m, {
      trackId: R.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, m = so(m, {
      trackId: R.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const O = this.allocateNextRevision(), W = {
      ...m,
      revision: O
    };
    this.history.execute({
      label: `Snap ${B} cuts to ${I} BPM beats`,
      apply: () => W
    }), this.publishedRevision = O;
    const V = {
      detectedBeats: p,
      estimatedBpm: I,
      snappedCuts: B,
      elapsedMs: S,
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
    const o = this.getAuthoritativeProject(), t = mo(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = He[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], l = await this.consistencyEngine.compile({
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
${l.pack.promptConstraintBlock}` : c, h = `take_locked_${t.id}_${this.publishedRevision + 1}`, m = {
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
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (I) => ({
        ...I,
        revision: p,
        assetReferences: i,
        consistencyLocks: n,
        tracks: I.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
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
    const o = ha(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = ma(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[lo];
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((p) => p.clips.some((I) => I.id === i))?.id ?? a.tracks.find((p) => p.kind === "video")?.id, c = await new Ii({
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
    for (const p of c.results) {
      const I = `take_${p.variant.id}`;
      if (h[p.variant.id] = {
        isMock: p.isMock,
        takeId: I,
        ...p.resolution ? {
          resolution: `${p.resolution.width}x${p.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: p.fallbackUsed
      }, p.variant.status === "succeeded" && i) {
        const S = xi(p, c.batch, {
          takeId: I
        });
        d.push(
          Ri({
            take: S,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${o.join(", ")})`,
      apply: (p) => ({
        ...p,
        revision: m,
        generationBatches: [c.batch, ...p.generationBatches],
        tracks: i && d.length > 0 ? p.tracks.map((I) => ({
          ...I,
          clips: I.clips.map(
            (S) => S.id !== i ? S : {
              ...S,
              takes: [...S.takes, ...d]
            }
          )
        })) : p.tracks
      })
    }), this.publishedRevision = m, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), c;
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
    return Ci({
      template: e,
      hostDiscovery: fa(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? va(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        lo,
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
    const o = this.getAuthoritativeProject(), t = _i({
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
                aeBridgeSchemaVersion: ga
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
      if (l instanceof Ne)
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
      (t) => Ti(t, e, o)
    );
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => io(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => io(i, e, F(a, t))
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
        const a = t.settings.fps, i = t.tracks.find((S) => S.id === e);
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
        let l = Math.max(0, Math.round(o.atFrame)), c = t;
        if (o.mode === "append") {
          let S = 0;
          for (const R of i.clips)
            S = Math.max(
              S,
              R.timelineStart.value + R.sourceRange.duration.value
            );
          l = S;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((R) => {
          const B = R.timelineStart.value, O = B + R.sourceRange.duration.value;
          return B < l + n && O > l;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (R) => R.id !== e ? R : {
              ...R,
              clips: R.clips.map((B) => B.timelineStart.value + B.sourceRange.duration.value > l ? {
                ...B,
                timelineStart: F(
                  B.timelineStart.value + n,
                  a
                )
              } : B)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const S of c.tracks)
          for (const R of S.clips) d.add(R.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let m = h, p = 2;
        for (; d.has(m); )
          m = `${h}_${p}`, p += 1;
        const I = {
          id: m,
          name: o.label,
          sourceRange: Ce(
            F(0, a),
            F(n, a)
          ),
          timelineStart: F(l, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: Ce(
              F(0, a),
              F(n, a)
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
        return Mi(c, e, I);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => Bi(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => Ei(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Ai(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Ni(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => wi(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => $i(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = ks.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), l = n?.nodes.find(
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
              (m) => m.id === o && m.kind === "color_grade" ? { ...m, params: a } : m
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
    const n = t ? Ps.parse(t) : void 0, l = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => {
            if (h.id !== e) return h;
            const m = { ...h };
            return o === "in" ? n ? m.transitionIn = n : delete m.transitionIn : n ? m.transitionOut = n : delete m.transitionOut, m;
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
    const n = Di.parse(o), l = Oi(n), c = Li.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((m) => ({
          ...m,
          clips: m.clips.map((p) => p.id !== e ? p : {
            ...p,
            metadata: {
              ...p.metadata ?? {},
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
    const i = Ss.parse(o), n = this.allocateNextRevision();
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
    const i = Is.parse(o), n = this.allocateNextRevision();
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
    const n = xs.parse(o), l = ji(n), c = Rs.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((m) => ({
          ...m,
          clips: m.clips.map((p) => p.id !== e ? p : {
            ...p,
            metadata: {
              ...p.metadata ?? {},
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
    ), n = this.history.current, l = n.nodeGraphs.find((m) => m.id === e), c = l?.nodes.find((m) => m.id === o && m.kind === "lut_3d");
    if (!l || !c || c.kind !== "lut_3d")
      return !1;
    const d = t !== null && !n.luts.some((m) => m.id === t) ? dt.find((m) => m.id === t) : void 0;
    if (t !== null && !n.luts.some((m) => m.id === t) && !d)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (m) => ({
        ...m,
        revision: h,
        luts: d && !m.luts.some((p) => p.id === d.id) ? [...m.luts, d] : m.luts,
        nodeGraphs: m.nodeGraphs.map(
          (p) => p.id !== e ? p : {
            ...p,
            nodes: p.nodes.map(
              (I) => I.id === o && I.kind === "lut_3d" ? {
                ...I,
                params: { lutId: t, intensity: i }
              } : I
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
              (m) => m.id === o ? { ...m, enabled: l } : m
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
    return mt(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = Ui(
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
    }), this.publishedRevision = a, this.lastExportPreview = l, this.exportStatusMessage = `Validated ${e.toUpperCase()} export (${i} · ${l.fileName}).`, this.lastTimelineError = null, this.emit(), n;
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
    const o = this.getAuthoritativeProject(), t = Cs(o, e);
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
    }, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (p) => {
        const I = (p.pendingBotPatches ?? []).filter(
          (B) => B.patchId !== i.patchId
        ), S = (p.botPresence ?? []).filter(
          (B) => B.botId !== h.botId
        ), R = (p.botActions ?? []).slice(-49);
        return {
          ...p,
          revision: m,
          updatedAt: n,
          pendingBotPatches: [...I, i],
          botPresence: [...S, h],
          botActions: [...R, d],
          ...p.orcaConnection ? {
            orcaConnection: {
              ...p.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: n
            }
          } : {}
        };
      }
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (I) => I.patchId === e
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
      n = _s(o, i, {
        timestamp: a
      });
    } catch (I) {
      const S = I instanceof Error ? I.message : String(I);
      return this.lastTimelineError = S, this.emit(), { ok: !1, error: S };
    }
    const l = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = X[l], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: l,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, h = this.allocateNextRevision(), m = n.pendingBotPatches ?? [], p = {
      ...n,
      revision: h,
      updatedAt: a,
      botPresence: (n.botPresence ?? []).map(
        (I) => I.botId === t.authorBotId ? {
          ...I,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : I
      ),
      botActions: [...(n.botActions ?? []).slice(-49), d],
      ...n.orcaConnection ? {
        orcaConnection: {
          ...n.orcaConnection,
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
      (l) => Ts.parse(l)
    ), a = o ? Ms.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, a = Bs.parse({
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
    const o = Es.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), l = i.tracks.find((S) => S.kind === "video")?.clips ?? [], c = l[1]?.id ?? l[0]?.id ?? "clip_hero", d = l[0]?.id ?? "clip_hook", h = [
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
    ], m = [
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
    ], p = this.allocateNextRevision(), I = [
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
      apply: (S) => ({
        ...S,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: p,
        updatedAt: n,
        botPresence: h,
        botActions: [...(S.botActions ?? []).slice(-46), ...m],
        pendingBotPatches: I
      })
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: I.map((S) => S.patchId),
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
      schemaVersion: As,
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
    const n = /* @__PURE__ */ new Map();
    for (const p of t.botActions ?? [])
      n.set(p.id, p);
    for (const p of e.botActions ?? [])
      n.set(p.id, p);
    const l = new Map(
      (t.pendingTimelineProposals ?? []).map((p) => [p.proposalId, p])
    );
    for (const p of e.pendingTimelineProposals ?? [])
      l.set(p.proposalId, p);
    const c = new Map(
      (t.pendingNeedsMeCards ?? []).map((p) => [p.decisionId, p])
    );
    for (const p of e.pendingNeedsMeCards ?? [])
      c.set(p.decisionId, p);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((p) => {
      const I = t.tracks.find((B) => B.id === p.id);
      if (!I) return p;
      const S = new Set(p.clips.map((B) => B.id)), R = I.clips.filter(
        (B) => !S.has(B.id)
      );
      return R.length === 0 ? p : {
        ...p,
        clips: [...p.clips, ...R]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, m = Fe.parse({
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
      apply: () => m
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Ns(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = ws(o, e);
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
    }, i = $s(t, {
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
    const o = Ds.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    const o = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (t) => ({
        ...t,
        revision: o,
        updatedAt: e.createdAtIso,
        costLedger: [...t.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Wt(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = Os.parse({
      ...o.budgetGuard ?? Ls,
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
    const o = this.getAuthoritativeProject(), t = js.parse({
      ...o.modelPoolConfig ?? Kt,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Kt;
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
      (i) => Fs({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = Gs.parse({
      ...o.autoApprovePolicy ?? Hs,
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
    const o = this.getAuthoritativeProject(), t = Us(o, e);
    if (this.activeExecutionPlan = t.proposal, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), l = Fe.parse({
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
    const o = this.getAuthoritativeProject(), t = qt(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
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
                (I) => I.planId !== e.plan.planId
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
            (I) => I.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = m, this.emit(), t;
    }
    const i = this.allocateNextRevision(), n = {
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
    }, c = qt(n, {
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
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, t = this.getAuthoritativeProject(), a = await Zs(t, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: async (h) => e.simulateFailureStepId && h.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
        ok: !0,
        actualCostUsd: h.estimatedCostUsd,
        outputUri: `ovs://generated/${h.stepId}_${h.inputFingerprintSha256.slice(0, 8)}.mov`
      }
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const h of t.stepFingerprintCache ?? [])
      l.set(h.fingerprintSha256, h);
    for (const h of a.newCacheEntries)
      l.set(h.fingerprintSha256, h);
    const c = (t.pendingNeedsMeCards ?? []).filter(
      (h) => h.planId !== o.planId
    ), d = a.needsMeCard ? [...c, a.needsMeCard] : c;
    return this.history.execute({
      label: a.ok ? `完成生成执行（花费 $${a.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${a.haltedReasonCode ?? "PAUSED"})`,
      apply: (h) => ({
        ...h,
        revision: i,
        updatedAt: n,
        permissionMode: a.nextPermissionMode,
        costLedger: [...h.costLedger ?? [], ...a.newLedgerEntries],
        cycleSpentUsd: Number(
          (Math.max(
            h.cycleSpentUsd ?? 0,
            Wt(h.costLedger)
          ) + a.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: d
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
    ), i = a && e.length === 1 ? Vs(t, a, e[0], o) : zs(t, e, o), n = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...i.session,
      baseRevision: n,
      sourcePatches: i.session.sourcePatches.map((m) => ({
        ...m,
        expectedRevision: n
      })),
      candidates: i.session.candidates.map((m) => ({
        ...m,
        patchPayload: {
          ...m.patchPayload,
          expectedRevision: n
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (m) => m.conflictId !== c.conflictId
      ),
      c
    ], h = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (m) => m.conflictId !== c.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (m) => ({
        ...m,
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
    const o = this.getAuthoritativeProject(), t = Ws(o, e);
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
              (m) => m.conflictId === e.conflictId && m.status !== "resolved" ? {
                ...m,
                baseRevision: c,
                sourcePatches: m.sourcePatches.map((p) => ({
                  ...p,
                  expectedRevision: c
                })),
                candidates: m.candidates.map((p) => ({
                  ...p,
                  patchPayload: {
                    ...p.patchPayload,
                    expectedRevision: c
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
    const o = this.getAuthoritativeProject(), t = Ks(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : ht(
      e.length > 0 ? e : we(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? ht(
      we(t.defaultResponderBotId),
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
      (p) => p.origin === "orca_real_bot" && p.linkState === "linked_ready"
    ), n = i.length > 0 ? "orca_linked_group" : "local_builtin_studio", l = i.map((p) => p.botId);
    let c = a?.defaultResponderBotId ?? t.defaultResponderBotId ?? null;
    n === "orca_linked_group" ? (!c || !o.some((p) => p.botId === c)) && (c = i.find((p) => p.isDefaultLead)?.botId ?? i[0]?.botId ?? null) : (!c || !we().some((p) => p.botId === c)) && (c = "director-bot");
    const d = {
      roomMode: n,
      defaultResponderBotId: c,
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
        defaultResponderBotId: c,
        collaborationRoom: d
      })
    }), this.publishedRevision = h, this.emit(), d;
  }
  appendCollaborationMessages(e, o = []) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const t = e.map((c) => lt.parse(c)), a = this.getCollaborationRoom(o), i = {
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
          (h) => o === "interrupted" && h.status === "running" ? { ...h, status: "interrupted" } : h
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
    const t = o.length > 0 ? o : we(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = this.getCollaborationRoom(t), i = qs(a, t, {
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
    const n = (/* @__PURE__ */ new Date()).toISOString(), l = e.sourceCarrier ?? "desktop-standalone", c = `msg_u_${Qt(`${a.messages.length}:${e.content}:${n}`).slice(0, 10)}`, d = lt.parse({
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
    }), h = i.routedToBotIds[0], p = t.find((u) => u.botId === h)?.displayName ?? "分镜导演", I = Date.now();
    let S, R = "", B = "ovs.timeline.inspect", O = "已完成当前工程时间线与参数检查";
    if (i.slashCommand === "/plan") {
      const u = this.runDemoCostApprovalScenario();
      B = "ovs_plan_execution", O = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}`, R = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else if (i.slashCommand === "/route-models") {
      const u = this.previewShotModelRouting(!0), A = u.filter(
        (N) => N.chosenChannel === "local_motion_graphic_ae"
      ).length;
      B = "ovs_select_shot_model", O = `${A} 镜走本地动效 $0.00，${u.length - A} 镜走已选云端模型`, R = `智能镜头选模完成：${A} 个文字/包装镜头直走本地动效 $0.00，${u.length - A} 个实拍主镜匹配已勾选云端模型。`;
    } else {
      const u = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), A = i.slashCommand === "/grade" ? u || "把画面调暖一点" : i.slashCommand === "/beat-snap" ? u || "副歌重拍再卡紧一点" : u || "优化当前片段节奏与画面表现", N = this.dispatchNaturalLanguageInstruction(A);
      S = N.patch?.patchId, B = N.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", O = N.summaryZh, R = N.summaryZh;
    }
    const W = Math.max(4, Date.now() - I), V = `msg_b_${Qt(`${c}:${h}:${n}`).slice(0, 10)}`, E = (e.attachments?.length ?? 0) + i.extractedFilePaths.length, L = lt.parse({
      messageId: V,
      senderType: "bot",
      senderId: h,
      senderName: p,
      content: R,
      mentions: [],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: l,
      ...S ? { linkedProposalId: S } : {},
      turnTrace: {
        turnId: `turn_${V}`,
        state: "done",
        thinkingSummary: i.routingKind === "explicit_mention" ? `已按 @点名路由至「${p}」（默认负责人保持不变）${E > 0 ? `，读取 ${E} 个附加素材` : ""}。` : i.isOfflineBuiltin ? `当前为内置本地视角（0-MCP 离线模式），由「${p}」生成提案供你确认${E > 0 ? `，已关联 ${E} 个本地文件` : ""}。` : `已路由至默认负责人「${p}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${V}`,
            toolName: B,
            argsPreview: JSON.stringify({
              routing: i.routingKind,
              attachments: E,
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
    return this.appendCollaborationMessages([d, L], t), {
      ok: !0,
      statusCode: 200,
      userMessage: d,
      replyMessage: L,
      routedToBotIds: i.routedToBotIds,
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      summaryZh: R,
      ...S ? { linkedPatchId: S } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Zi(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Vi(e, this.getAuthoritativeProject());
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
async function Ia(M) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = M;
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
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? h.length > 0 && !h.every((p) => d.message.includes(p)) ? `${d.message}（${h.join(" · ")}）` : d.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Ze(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Ze(c)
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
  installPluginCommand: Xs,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function uo({
  store: M,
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
  initialTeamWizardOpen: m = !1,
  initialTeamWizardTab: p = "import-group",
  initialProvisioningMode: I = "safe_bridge_guided",
  initialExistingGroups: S,
  initialPluginProposalsPopoverOpen: R = !1,
  initialOrcaHostProbe: B = null,
  initialDiscoveredBots: O = null,
  initialRoomMessages: W,
  initialTheme: V = "dark",
  botClockNowMs: E
} = {}) {
  const L = k.useMemo(
    () => Qs(o),
    [o]
  ), u = k.useMemo(
    () => M ?? new Sa(),
    [M]
  ), A = k.useRef(null), [N, K] = k.useState(
    () => u.getSnapshot()
  ), [w, q] = k.useState(t), [Y, le] = k.useState(V), [ce, he] = k.useState(
    n
  ), _ = zi(A, {
    leftHubActive: L.embedBotChat,
    rightDrawerOpen: ce
  }), [ae, T] = k.useState(
    l
  ), [v, $] = k.useState(
    c
  ), [me, de] = k.useState(!1), [$e, _e] = k.useState(
    R
  ), [Ve, ft] = k.useState(
    h
  ), [go, J] = k.useState(null), [fo, ne] = k.useState("info"), [vo, ge] = k.useState(null), [ze, vt] = k.useState(
    m
  ), [bo, yo] = k.useState(p), [ue, We] = k.useState(I), [bt, yt] = k.useState(() => S ?? []), [ko, kt] = k.useState(!1), [Po, Pe] = k.useState(!1), [So, De] = k.useState(null), [Io, ee] = k.useState(null), [xo, re] = k.useState("info"), [Ro, Ke] = k.useState(!1), [Co, qe] = k.useState(!1), [_o, te] = k.useState(null), [Pt, Qe] = k.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [To, Mo] = k.useState(
    null
  );
  k.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && Mo(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Bo, St] = k.useState(null), [Eo, Ao] = k.useState([]), [z, Oe] = k.useState(
    () => O && O.length > 0 ? O : we(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [No, It] = k.useState(
    void 0
  ), [Xe, xt] = k.useState(
    a
  ), [Ye, Je] = k.useState(
    i
  ), [wo, $o] = k.useState(null), [Do, Oo] = k.useState("otio"), [Rt, Lo] = k.useState(!1), [oe, se] = k.useState(
    d
  ), [jo, Fo] = k.useState(50), [fe, ie] = k.useState(null), [Te, ve] = k.useState(null), [et, Go] = k.useState(!1), [Ho, Ct] = k.useState(!1), [Uo, D] = k.useState(null), [Zo, U] = k.useState(null), [Se, be] = k.useState(
    B
  ), [_t, pe] = k.useState(!1), [Z, Ie] = k.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Vo, zo] = k.useState(null), [Wo, Le] = k.useState(null), [Ko, je] = k.useState(!1), [qo, ye] = k.useState(
    null
  );
  k.useEffect(() => (K(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    K(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && Ie((g) => g === r ? g : r);
  })), [u]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((f) => {
      u.mergeExternalProjectDocument(f);
    }), g = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && Ie(f.filePath), f.project ? (u.mergeExternalProjectDocument(f.project), Le(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`)) : f.error && u.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      });
    }), b = e.onThemeChange((f) => {
      le(f);
    });
    return e.discoverStudioBots && !O ? (pe(!0), e.discoverStudioBots({ activeProjectPath: Z }).then((f) => {
      if (!s) return;
      const y = Array.isArray(f?.discoveredBots) ? f.discoveredBots : [];
      be(f), Oe(y), It(f?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!f?.runtimeReachable,
        connectedBotNames: y.filter((C) => C.origin === "orca_real_bot" && C.linkState === "linked_ready").map((C) => C.botId)
      }), u.syncDiscoveredStudioBots(y);
    }).catch(() => {
      s && be(pt);
    }).finally(() => {
      s && pe(!1);
    })) : e.probeOrcaHost && !B && (pe(!0), e.probeOrcaHost().then((f) => {
      s && (be(f), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }));
    }).catch(() => {
      s && be(pt);
    }).finally(() => {
      s && pe(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      s && (zo(f), f.boundProjectPath && Ie(f.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), g?.(), b();
    };
  }, [e, u, B]), k.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const g = r.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), k.useEffect(() => {
    if (typeof window > "u" || _.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', g = (C) => {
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
      const C = A.current ? [A.current, document] : [document];
      for (const G of C) {
        if (G.querySelector(r))
          return !0;
        try {
          if (G.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, y = (C) => {
      C.key === "Escape" && (C.defaultPrevented || Xe || Ye || Ve || ze || ae || v || me || $e || g(C.target) || b(C.target) || typeof document < "u" && (g(document.activeElement) || b(document.activeElement)) || f() || (C.preventDefault(), _.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", y, !1), () => window.removeEventListener("keydown", y, !1);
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
  ]), k.useEffect(() => {
    if (!et) return;
    const s = N.project.settings.fps, r = Wi(N.project, 15), g = setInterval(() => {
      const b = u.getSnapshot().project.playhead.value, f = b + 2 >= r ? 0 : b + 2;
      u.scrubPlayhead(F(f, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(g);
  }, [et, N.project.settings.fps, u]);
  const { project: x } = N, tt = mo(x), Tt = x.nodeGraphs.find((s) => s.id === tt?.nodeGraphId) ?? x.nodeGraphs[0] ?? null, Me = x.pendingBotPatches ?? [], ke = x.pendingNeedsMeCards ?? [], Mt = x.conflictSessions ?? [], Bt = x.conflictAuditLog ?? [], xe = x.botPresence ?? [], Qo = x.botActions ?? [], [Xo, Et] = k.useState(
    () => E ?? Date.now()
  ), ot = E ?? Xo;
  k.useEffect(() => {
    if (E !== void 0 || xe.length === 0) return;
    Et(Date.now());
    const s = setInterval(() => {
      Et(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [E, xe]);
  const Yo = xe.filter(
    (s) => Ki(s, ot)
  ).length, st = Te?.patch ?? (fe ? Me.find((s) => s.patchId === fe) : Me.find((s) => !!s.gradeParams)) ?? null;
  k.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of ke)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, ke]);
  const At = k.useMemo(() => {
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
  ]), Be = At.defaultResponderBotId ?? x.defaultResponderBotId ?? z.find((s) => s.isDefaultLead)?.botId ?? z[0]?.botId ?? null, Jo = z.find((s) => s.botId === Be) ?? null, Q = k.useMemo(
    () => z.filter(
      (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready"
    ),
    [z]
  ), es = k.useMemo(
    () => Ys({
      roomMode: Q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Se?.runtimeReachable,
      linkedBotCount: Q.length
    }),
    [Q.length, Se?.runtimeReachable]
  );
  k.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: Z,
      activeProjectRevision: x.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Be,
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
    Be,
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
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        be(s), Oe(r), It(s?.probeDurationMs), u.syncDiscoveredStudioBots(r), J(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        pe(!1);
      });
      return;
    }
    it();
  }, ts = (s, r, g) => {
    const f = z.find((y) => y.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: f,
        projectPath: Z,
        action: r,
        attachVideoStudioMcp: g
      }).then((y) => {
        ge(null), ne(y.ok ? "success" : "error"), J(y.messageZh), y.ok && Re();
      });
      return;
    }
    Oe(
      (y) => y.map((C) => {
        if (C.botId !== s) return C;
        const G = r === "bind", P = G && (C.signals.hasVideoStudioMcp || !!g);
        return {
          ...C,
          linkState: G ? P ? "linked_ready" : "needs_mcp_setup" : C.signals.hasVideoStudioMcp || C.signals.installedOvsSkills.length > 0 || C.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...C.signals,
            hasVideoStudioMcp: P,
            explicitProjectBinding: G
          }
        };
      })
    ), ge(null), ne("success"), J(
      r === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, Nt = () => {
    const s = z.filter(
      (y) => y.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((y) => y.linkState !== "unrelated_hidden"), g = s.filter((y) => y.linkState === "unrelated_hidden"), b = (y) => ({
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
    return r.length > 0 && f.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ue,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(b)
    }), g.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ue,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(b)
    }), f;
  }, wt = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      kt(!0), te(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ue),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        We(s), yt(
          r.length > 0 ? r : Nt()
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
    S || yt(Nt());
  }, $t = (s) => {
    yo(s), te(null), ee(null), vt(!0), wt();
  }, os = (s) => {
    if (te(null), e?.importOrcaGroupToProject) {
      Pe(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: Z
      }).then((P) => {
        De(P), Qe(P.groupName), re("success"), ee(
          P.messageZh ?? `已成功接入并绑定团队「${P.groupName}」。`
        ), P.defaultResponderBotId && u.setDefaultResponderBotId(P.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: P.linkedBotIds
        }), Re();
      }).catch((P) => {
        te(
          P instanceof Error ? P.message : "接入团队失败"
        );
      }).finally(() => {
        Pe(!1);
      });
      return;
    }
    const r = bt.find((P) => P.groupId === s.groupId), g = [
      ...r?.members ?? [],
      ...z.filter((P) => P.origin === "orca_real_bot").map((P) => ({
        botId: P.botId,
        displayName: P.displayName,
        agent: P.agent,
        specialtySummary: P.specialtySummary,
        hasVideoStudioMcp: P.signals.hasVideoStudioMcp,
        installedOvsSkills: [...P.signals.installedOvsSkills],
        soulCapabilityTag: P.signals.soulCapabilityTag,
        paused: P.paused,
        linkState: P.linkState,
        ...P.hostLabel !== void 0 ? { hostLabel: P.hostLabel } : {},
        ...P.isRemoteHost !== void 0 ? { isRemoteHost: P.isRemoteHost } : {},
        ...P.server !== void 0 ? { server: P.server } : {}
      }))
    ], b = new Map(g.map((P) => [P.botId, P])), f = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((P) => b.get(P)).filter((P) => !!P) : r?.members ?? [];
    if (f.length === 0) {
      te("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const y = f.find((P) => P.botId === s.defaultResponderBotId) ?? f[0], C = s.groupName ?? r?.name ?? "Orca 协作群", G = f.map((P) => P.displayName);
    Qe(C), y && u.setDefaultResponderBotId(y.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((P) => P.botId)
    }), De({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ue,
      groupName: C,
      linkedBotIds: f.map((P) => P.botId),
      defaultResponderBotId: y?.botId ?? null,
      memberStatuses: f.map((P, j) => ({
        roleKey: `group-member-${j + 1}`,
        requestedName: P.displayName,
        displayName: P.displayName,
        botId: P.botId,
        state: P.hasVideoStudioMcp || s.attachMissingMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: P.botId === y?.botId,
        hasVideoStudioMcp: P.hasVideoStudioMcp || !!s.attachMissingMcp
      })),
      ...ue === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Xt(
          C,
          G,
          Z
        )
      } : {},
      messageZh: `已接入团队「${C}」（共 ${f.length} 位成员：${G.join("、")}），默认负责人已设为「${y?.displayName ?? "默认负责人"}」。`
    }), re("success"), ee(
      `已接入团队「${C}」（共 ${f.length} 位成员：${G.join("、")}），默认负责人已设为「${y?.displayName ?? "默认负责人"}」。`
    );
  }, Dt = async (s) => {
    De(s), We(s.modeUsed), Qe(s.groupName);
    const r = s.memberStatuses.filter(
      (y) => y.state === "ready_linked"
    ).length, g = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || g) {
      Ke(!1), re("success"), ee(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Re();
      return;
    }
    const b = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (b ? await Ae(b) : !1) ? (Ke(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (re("info"), ee(
      s.targetHintZh ?? s.messageZh ?? Ge
    )) : (re("warning"), ee(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (re("info"), ee(
      s.targetHintZh ?? s.messageZh ?? Ge
    ))) : (Ke(!0), re("warning"), ee(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Re();
  }, ss = (s) => {
    if (te(null), e?.provisionTeamFromTemplate) {
      Pe(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: Z
      }).then((j) => Dt(j)).catch((j) => {
        te(
          j instanceof Error ? j.message : "生成建队指令失败"
        );
      }).finally(() => {
        Pe(!1);
      });
      return;
    }
    const r = ti(s.templateId);
    if (!r) return;
    const g = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((j) => s.selectedRoleKeys.includes(j.roleKey)) : r.members, b = s.groupName?.trim() || r.defaultGroupName, f = g.map((j, nt) => {
      const Zt = s.memberNameOverrides?.[j.roleKey]?.trim() || j.defaultName;
      return {
        roleKey: j.roleKey,
        requestedName: Zt,
        displayName: Zt,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? j.roleKey === s.defaultLeadRoleKey : nt === 0,
        hasVideoStudioMcp: !1
      };
    }), y = g.map((j, nt) => ({
      name: s.memberNameOverrides?.[j.roleKey]?.trim() || j.defaultName,
      purpose: j.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? j.roleKey === s.defaultLeadRoleKey : nt === 0
    })), C = oi({
      groupName: b,
      members: y,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), G = y.map(
      (j) => si({
        name: j.name,
        purpose: j.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), P = {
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
        guidedGroupSetupPayload: Xt(
          b,
          f.map((j) => j.displayName),
          Z
        )
      } : {},
      messageZh: Ge
    };
    Dt(P);
  }, is = (s) => {
    if (te(null), e?.refreshTemplateProvisioningStatus) {
      Pe(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: Z
      }).then((r) => {
        De(r), We(r.modeUsed);
        const g = r.memberStatuses.filter(
          (b) => b.state === "ready_linked"
        ).length;
        re(g > 0 ? "success" : "info"), ee(
          r.messageZh ?? `已刷新：当前已就绪 ${g} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Re();
      }).catch((r) => {
        te(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Pe(!1);
      });
      return;
    }
    re("info"), ee(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, as = (s, r) => {
    const g = async (b) => {
      if (!b.ok) {
        ge(b.botPromptText || null), ne("error"), J(b.messageZh);
        return;
      }
      if (b.cardPoppedInOrca === !0) {
        qe(!1), ge(null), ne("success"), J(b.messageZh);
        return;
      }
      if (ge(b.botPromptText), !await Ae(b.botPromptText)) {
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
      e.proposeNewStudioBot({ name: s, purpose: r }).then((b) => g(b)).catch((b) => {
        ge(null), ne("error"), J(
          b instanceof Error ? b.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const b = Js({ name: s, purpose: r }), f = ei(s);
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
    const r = z.find((g) => g.botId === s);
    D(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Lt = () => {
    if (e?.continueInOrca) {
      e.continueInOrca({ projectPath: Z }).then((s) => {
        St(s.messageZh);
      });
      return;
    }
    St(
      "未检测到本机 Orca 桌面端。安装 Orca 并配置视频协同插件后即可一键续接原生多 Bot 群聊。"
    );
  }, ns = (s) => {
    if (U(null), s.content.trim().startsWith("/handoff-orca")) {
      Lt();
      return;
    }
    const r = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      z
    );
    if (!r.ok) {
      U(r.messageZh);
      return;
    }
    D(r.summaryZh), r.linkedPatchId && ie(r.linkedPatchId), e?.sendRoomMessage && Q.length > 0 && Se?.runtimeReachable && e.sendRoomMessage({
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
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (Ie(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), Le(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((g) => {
        u.setGitHubBinding(g);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, rs = async () => {
    je(!0), ye(null);
    try {
      const s = await at();
      if (!s)
        return ye(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return ye(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return ye(Ze(s)), null;
    } finally {
      je(!1);
    }
  }, ls = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), Ie(s.filePath), Le(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, cs = () => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, Z).then((s) => {
      s.ok && s.filePath && (Ie(s.filePath), Le(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, ds = (s) => {
    Ct(!0), U(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), b = {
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
      u.appendCollaborationMessages([b], z), D(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && ie(r.patchIds[0]);
    }).finally(() => {
      Ct(!1);
    });
  }, Ft = (s, r) => {
    je(!0), ye(null), Ia({
      action: s,
      options: r,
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
  }, us = (s) => {
    U(null);
    const r = u.dispatchNaturalLanguageInstruction(s);
    if (!r.ok) {
      U(r.summaryZh);
      return;
    }
    D(r.summaryZh), r.kind === "github_action" && r.githubAction ? (T(!1), de(!1), $(!0), Ft(r.githubAction, {
      commitMessage: s
    })) : r.patch && ie(r.patch.patchId);
  }, Gt = (s) => {
    U(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      U(r.error ?? "采纳提案失败");
      return;
    }
    fe === s && ie(null), D("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Ee = (s, r, g) => {
    if (U(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const b = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, f = u.resolveConflict({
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
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const b = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (b) {
        if (r.actionType === "cancel")
          u.rejectTimelineEditProposal(b), D("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const y = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          y.ok ? D("已应用时间线提案，可随时按 Cmd+Z 撤销。") : U(y.messageZh);
        } else {
          const y = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          y.ok ? D("已应用时间线提案，可随时按 Cmd+Z 撤销。") : U(y.messageZh);
        }
        return;
      }
      const f = u.getSnapshot().activeExecutionPlan;
      if (f && (!s.planId || f.planId === s.planId)) {
        const y = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, C = u.approveExecutionPlan({
          plan: f,
          action: r.actionType,
          ...g ? { stepOverrides: g } : {},
          ...y !== void 0 ? { raisedRunCostCapUsd: y } : {}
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
      if (r.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), D("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), D("已按你的选择处理待决策项。");
    }
  }, Ht = (s, r) => {
    const g = r.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const f = s.options.find((y) => y.actionType === "downgrade_local");
      if (f) {
        Ee(s, f);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const f = s.options.find((y) => y.actionType === "cancel");
      if (f) {
        Ee(s, f);
        return;
      }
    }
    const b = s.options.find((f) => f.recommended) ?? s.options[0];
    b && (Ee(s, b), D(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, Ut = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      U(r.messageZh);
      return;
    }
    U(null), D(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, ps = (s) => {
    if (s === "local-render" && e?.captureOverlayAssets) {
      const g = u.getSnapshot().project, b = u.exportProvider.createDefaultLocalRenderSpec(g);
      e.captureOverlayAssets(g, b, { outputDir: ".work/renders" }).catch(() => ({})).then((f) => {
        u.planExport(s, {
          overlayAssets: f,
          captureOverlayAssets: e.captureOverlayAssets
        });
        const y = u.getSnapshot().lastExportPreview;
        if (y) {
          const C = typeof TextEncoder < "u" ? new TextEncoder() : null;
          e.saveExportArtifact({
            suggestedName: y.fileName,
            mimeType: y.mimeType,
            ...C ? { bytes: C.encode(y.content) } : {}
          });
        }
      });
      return;
    }
    u.planExport(s);
    const r = u.getSnapshot().lastExportPreview;
    if (e && r) {
      const g = typeof TextEncoder < "u" ? new TextEncoder() : null;
      e.saveExportArtifact({
        suggestedName: r.fileName,
        mimeType: r.mimeType,
        ...g ? { bytes: g.encode(r.content) } : {}
      });
    }
  }, Ae = async (s) => {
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
      className: `workbench-root aio-workbench-root ${L.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: _.layoutStyle,
      "data-theme": Y,
      "data-locale": w,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(L.embedBotChat),
      "data-resizing": String(_.isResizing),
      "data-expanded-zone": _.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ H.jsx(
          qi,
          {
            projectName: x.name,
            locale: w,
            carrierMode: o,
            linkedGroupLabel: Pt ?? (Q.length > 0 ? `Orca 协作群 · ${Q.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Jo?.displayName ?? null,
            splitCompareOpen: oe,
            pluginProposalsOpen: $e,
            orcaConnection: x.orcaConnection,
            orcaHostProbe: Se,
            activeBotCount: Yo,
            pendingProposalCount: Me.length,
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
              Oo("otio"), xt(!0);
            },
            onToggleLocale: () => q((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              T(!1), $(!1), _e(!1), de((s) => !s);
            }
          }
        ),
        !L.embedBotChat && /* @__PURE__ */ H.jsx(
          Qi,
          {
            open: $e,
            locale: w,
            pendingPatches: Me,
            pendingNeedsMeCards: ke,
            activeExecutionPlan: N.activeExecutionPlan,
            conflictSessions: Mt,
            autoApprovePolicy: x.autoApprovePolicy,
            conflictAuditLog: Bt,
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
            onSelectNeedsMeOption: Ee,
            onFreeformNeedsMeReply: Ht,
            onToggleSplitCompareCandidate: (s, r) => {
              oe && Te?.candidateId === s ? (se(!1), ve(null)) : (ie(null), ve({ candidateId: s, patch: r }), se(!0));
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
          Xi,
          {
            open: ae,
            locale: w,
            projectName: x.name,
            orcaHostProbe: Se,
            orcaConnection: x.orcaConnection,
            botPresence: xe,
            boundProjectPath: Z,
            probing: _t,
            onClose: () => T(!1),
            onRecheckHost: it,
            onOpenOrcaApp: jt,
            onBindAndWatchProject: at,
            onCopyText: Ae
          }
        ),
        /* @__PURE__ */ H.jsx(
          Yi,
          {
            open: v,
            locale: w,
            githubBinding: x.githubBinding,
            boundProjectPath: Z,
            busy: Ko,
            statusMessage: qo,
            onClose: () => $(!1),
            onBindProject: e?.bindAndWatchProjectFile ? rs : void 0,
            onRunAction: Ft
          }
        ),
        /* @__PURE__ */ H.jsx(
          Ji,
          {
            open: me,
            locale: w,
            revision: x.revision,
            invariantsValid: N.invariants.valid,
            boundProjectPath: Z,
            diagnostics: Vo,
            statusNote: Wo,
            onClose: () => de(!1),
            onOpenProjectFile: e?.openProjectFile ? ls : void 0,
            onSaveProjectFile: e?.saveProjectFile ? cs : void 0,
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
                ea,
                {
                  locale: w,
                  demoBusy: Ho,
                  demoStatusMessage: Uo,
                  pendingPatches: Me,
                  takeProposals: N.botProposals,
                  activeComparePatchId: oe ? st?.patchId ?? null : null,
                  activeCompareCandidateId: oe ? Te?.candidateId ?? null : null,
                  guardrailMessage: Zo,
                  permissionMode: x.permissionMode,
                  budgetGuard: x.budgetGuard,
                  costLedger: x.costLedger,
                  activeExecutionPlan: N.activeExecutionPlan,
                  pendingNeedsMeCards: ke,
                  conflictSessions: Mt,
                  autoApprovePolicy: x.autoApprovePolicy,
                  conflictAuditLog: Bt,
                  rolledBackAuditIds: x.rolledBackAuditIds,
                  roomTitle: Pt,
                  roomMode: Q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Se?.runtimeReachable,
                  discoveredBots: z,
                  defaultResponderBotId: Be,
                  roomMessages: At.messages,
                  harnessManifest: es,
                  continueInOrcaNote: Bo,
                  queuedFollowUps: Eo,
                  onSetDefaultResponderBotId: Ot,
                  onOpenManageBotsDrawer: () => ft(!0),
                  onOpenImportOrcaGroupWizard: () => $t("import-group"),
                  onOpenCreateTeamTemplateWizard: () => $t("create-template"),
                  onContinueInOrca: Lt,
                  onSendRoomMessage: ns,
                  onInterruptTurn: (s) => {
                    u.updateCollaborationMessageTurnState(s, "interrupted"), D("已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Ao((r) => [...r, s]), D(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: ds,
                  onSendInstruction: us,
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
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), D(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const g = x.budgetGuard?.cycleCostCapUsd ?? 20, b = Math.max(g, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: b
                    }), D(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${b.toFixed(2)}。`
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
                  onSelectNeedsMeOption: Ee,
                  onFreeformNeedsMeReply: Ht,
                  onToggleSplitCompareCandidate: (s, r) => {
                    oe && Te?.candidateId === s ? (se(!1), ve(null)) : (ie(null), ve({ candidateId: s, patch: r }), se(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Ut,
                  shotRoutingPreview: wo,
                  onOpenModelSettings: () => Je(!0),
                  onTriggerShotRoutingPreview: () => {
                    U(null);
                    const s = u.previewShotModelRouting(!0);
                    $o(s);
                    const r = s.filter(
                      (b) => b.chosenChannel === "local_motion_graphic_ae"
                    ).length, g = s.reduce(
                      (b, f) => b + f.estimatedCostUsd,
                      0
                    );
                    D(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${g.toFixed(2)}）。${s.some((b) => b.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              L.embedBotChat && _.expandedZone === "none" && /* @__PURE__ */ H.jsx(
                ut,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: w === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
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
                ta,
                {
                  locale: w,
                  project: x,
                  activeClip: tt,
                  activeGraph: Tt,
                  luts: x.luts,
                  playhead: x.playhead,
                  isPlaying: et,
                  canUndo: N.canUndo,
                  canRedo: N.canRedo,
                  cursorsHidden: Rt,
                  splitCompareOpen: oe,
                  splitPositionPct: jo,
                  comparePatch: st,
                  isExpanded: _.expandedZone === "preview",
                  onToggleExpand: _.toggleExpandPreview,
                  onTogglePlay: () => Go((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => Lo((s) => !s),
                  onToggleSplitCompare: () => se((s) => !s),
                  onChangeSplitPosition: Fo
                }
              ),
              ce && _.expandedZone === "none" && /* @__PURE__ */ H.jsx(
                ut,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: w === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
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
                oa,
                {
                  locale: w,
                  open: ce,
                  project: x,
                  activeClip: tt,
                  activeGraph: Tt,
                  luts: x.luts,
                  onToggleOpen: () => he((s) => !s),
                  onUpdateColorGrade: (s, r, g) => u.updateColorGrade(s, r, g),
                  onUpdateLut3d: (s, r, g, b) => u.updateLut3d(s, r, g, b),
                  onUpdateAudioMix: (s, r, g) => {
                    const b = x.tracks.filter((f) => f.kind === "audio").map((f) => f.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: g,
                        bgmTrackIds: b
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
                  manimProbe: To,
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
        _.expandedZone === "none" && /* @__PURE__ */ H.jsx(
          ut,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: w === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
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
          sa,
          {
            locale: w,
            project: x,
            tracks: x.tracks,
            playhead: x.playhead,
            selectedClipId: x.selectedClipId ?? null,
            botPresence: xe,
            botActions: Qo,
            canUndo: N.canUndo,
            canRedo: N.canRedo,
            lastTimelineError: N.lastTimelineError,
            nowMs: ot,
            trackDensity: _.trackDensity,
            onChangeTrackDensity: _.setTrackDensity,
            isExpanded: _.expandedZone === "timeline",
            onToggleExpand: _.toggleExpandTimeline,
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
          ia,
          {
            presence: xe,
            containerRef: A,
            hidden: Rt,
            nowMs: ot
          }
        ),
        /* @__PURE__ */ H.jsx(
          aa,
          {
            project: x,
            open: Xe,
            initialFormat: Do,
            manifests: x.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => xt(!1),
            onPlanExport: ps
          }
        ),
        /* @__PURE__ */ H.jsx(
          na,
          {
            open: Ye,
            locale: w,
            modelPoolConfig: x.modelPoolConfig,
            budgetGuard: x.budgetGuard,
            costLedger: x.costLedger,
            cycleSpentUsd: x.cycleSpentUsd,
            onClose: () => Je(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              D(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              D(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.listVaultSecrets,
            onSearchFalModels: e?.searchFalModels,
            onUpsertVaultSecret: e?.upsertVaultSecret,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        L.embedBotChat && /* @__PURE__ */ H.jsx(
          ra,
          {
            open: Ve,
            locale: w,
            discoveredBots: z,
            defaultResponderBotId: Be,
            probeDurationMs: No,
            refreshing: _t,
            statusMessage: go,
            statusTone: fo,
            handoffPromptText: vo,
            autoExpandPrompt: Co,
            onClose: () => ft(!1),
            onRefresh: Re,
            onAuthorizeBot: ts,
            onSetDefaultLead: Ot,
            onProposeNewBot: as,
            onCopyPrompt: Ae
          }
        ),
        L.embedBotChat && /* @__PURE__ */ H.jsx(
          la,
          {
            open: ze,
            initialTab: bo,
            locale: w,
            provisioningMode: ue,
            existingGroups: bt,
            discoveredBots: z,
            loadingGroups: ko,
            busy: Po,
            provisioningResult: So,
            statusMessage: Io,
            statusTone: xo,
            errorMessage: _o,
            autoExpandPrompt: Ro,
            onClose: () => vt(!1),
            onRefreshGroups: wt,
            onImportGroup: os,
            onProvisionTemplate: ss,
            onRefreshTemplateStatus: is,
            onCopyGuidedSetup: Ae,
            onOpenOrcaApp: jt
          }
        )
      ]
    }
  );
}
const Ta = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "16547e678617f38c7b9ff531d0d36f767df27715",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: ii
});
function Ma(M, e) {
  const o = hs.createRoot(M);
  return o.render(Vt.createElement(uo, e)), {
    rerender(t) {
      o.render(Vt.createElement(uo, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Aa as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Na as ActiveStudioSessionPointerSchema,
  wa as BANNED_TEAM_JARGON_TOKENS,
  X as BOT_ROLE_DEFAULTS,
  $a as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Ms as BotActionEventSchema,
  Da as BotDrivenParameterPatchSchema,
  Ts as BotPresenceStateSchema,
  Oa as CLIP_TRANSITION_PRESET_IDS,
  kn as COMMERCIAL_MOTION_TEMPLATES,
  Pn as COMMERCIAL_MOTION_TEMPLATE_IDS,
  La as ClipTransitionPresetIdSchema,
  Ps as ClipTransitionSchema,
  ja as CollaborationRoomStateSchema,
  Li as CommercialMotionBaseParamsSchema,
  Di as CommercialMotionTemplateIdSchema,
  Fa as DEFAULT_FAL_MODEL_CATALOG,
  Kt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Ga as DEFAULT_POSTPROCESSING_STACK,
  Es as GitHubBindingStateSchema,
  Ha as GitHubBotActionRequestSchema,
  Sn as MATH_EXPLAINER_TEMPLATES,
  Ua as MATH_EXPLAINER_TEMPLATE_IDS,
  Za as MIT_GL_TRANSITION_MANIFEST,
  In as MOTION_3D_PRESETS,
  Va as MOTION_3D_PRESET_IDS,
  Is as MathExplainerSceneSchema,
  za as Motion3DPresetIdSchema,
  Ss as Motion3DSceneSchema,
  ia as MultiBotCursorLayer,
  Wa as NeedsMeDecisionCardSchema,
  Xs as ORCA_PLUGIN_INSTALL_COMMAND,
  ii as OVS_CORE_SCHEMA_VERSION,
  Ka as OrcaBotServerInfoSchema,
  qa as OrcaHostProbeResultSchema,
  Qa as OrcaHostProbeResultV2Schema,
  Xa as PRESET_VIDEO_TEAM_TEMPLATES,
  xn as PROGRAMMATIC_MOTION_TEMPLATES,
  Ya as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Ja as PluginSidebarCockpitStateSchema,
  en as PostprocessingStackSchema,
  Rs as ProgrammaticMotionParamsSchema,
  tn as ProgrammaticMotionSceneSchema,
  xs as ProgrammaticMotionTemplateIdSchema,
  Fe as ProjectDocumentSchema,
  on as ProposeNewStudioBotResultSchema,
  sn as StudioBotCapabilityRecordSchema,
  an as StudioCarrierModeSchema,
  nn as StudioHostCapabilitiesSchema,
  Ge as TEAM_CREATION_HANDOFF_HINT_ZH,
  rn as TeamProvisioningError,
  ln as TeamProvisioningResultSchema,
  Ta as VENDOR_PROVENANCE,
  uo as WorkbenchApp,
  Sa as WorkbenchStore,
  _s as applyConfirmedBotPatchToProject,
  $s as applyTimelineEditProposalInProject,
  cn as assertSafeCliBotRef,
  Xt as buildGuidedGroupSetupPayload,
  dn as buildMultiBotCollabPrompt,
  si as buildSanitizedOfferCommand,
  Js as buildSingleBotCreationPromptZh,
  ei as buildSingleBotCreationTargetHintZh,
  oi as buildTeamCreationBotPromptZh,
  un as classifyStudioBotLinkState,
  we as createBuiltinLocalPerspectiveBots,
  ht as createDefaultCollaborationRoomState,
  Ys as createDefaultHarnessManifest,
  pn as createDefaultPostprocessingStack,
  gs as createInitialProject,
  F as createRationalTime,
  Qs as createStudioHostCapabilities,
  Ce as createTimeRange,
  Cs as fromBridgeV1ApplyBotPatch,
  hn as fromBridgeV1GitHubSyncAction,
  mn as getMitTransitionManifestEntry,
  Rn as getMotion3DPreset,
  ji as getProgrammaticMotionTemplate,
  Ns as inspectTimelineForProject,
  Ki as isBotPresenceActive,
  Cn as listCommercialMotionTemplates,
  gn as listMitTransitionPresets,
  _n as listMotion3DPresets,
  Tn as listProgrammaticMotionTemplates,
  Ma as mountWorkbenchUi,
  ws as proposeTimelineEditInProject,
  Bn as resolveActiveClipTransitionAtPlayhead,
  En as resolveClipCommercialMotion,
  qs as routeRoomMessage,
  fn as sanitizeSafeCliBotRef,
  vn as searchOfflineFalModels,
  Fs as selectModelForShot,
  bn as toBridgeV1Snapshot,
  zt as validateProjectInvariants
};
