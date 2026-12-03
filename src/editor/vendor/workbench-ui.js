/* Bundled offline from IcestoneTech/video-studio-core@eb211af5d9947ff3c0dde619d7c34da786564b94 (@ovs/workbench-ui) */
import { r as k, j as G, c as Wo, R as Tt } from "./react-vendor.js";
import { ag as Ko, ah as qo, l as we, v as Mt, i as Qo, j as Xo, ai as Yo, aj as Jo, f as D, e as be, ak as es, al as ts, X as Y, a4 as os, am as ss, an as is, ao as as, ap as ns, a as rs, aq as ls, ar as cs, as as ds, at as us, ae as ps, a3 as hs, au as ms, a9 as Bt, av as gs, aw as fs, $ as vs, ax as bs, ay as At, az as ks, a0 as ys, aA as We, aB as Is, aC as Ps, aD as Ss, aE as xs, aF as Ye, a1 as Me, aG as Ke, aH as Cs, aI as Et, aJ as Rs, a6 as _s, a2 as Ts, aK as Ms, aL as Nt, O as Bs } from "./core-schema.js";
import { aM as Ji, aN as ea, aO as ta, aP as oa, aQ as sa, ab as ia, aR as aa, aS as na, aT as ra, aU as la, af as ca, aV as da, aW as ua, aX as pa, aY as ha, aZ as ma, a_ as ga, a7 as fa, a$ as va, b0 as ba, b1 as ka, M as ya } from "./core-schema.js";
import { D as As, a as Es, b as Ns, v as $s, d as ws, f as Ds, s as Os, C as js, h as Ls, A as Fs, B as Gs, i as Us, j as Hs, k as Vs, l as Wt, m as Zs, n as $t, o as wt, q as zs, t as Oe, u as Dt, w as Ot, x as jt, y as Lt, z as Ws, E as Ks, F as qs, G as Qs, H as Xs, I as Ys, J as Js, T as Te, K as qe, L as ei, M as Ft, O as ti, P as oi, Q as si, R as ii, S as ai, U as ni, V as ri } from "./ovs-engines.js";
import { r as li, p as ci, b as Je, I as di, W as Kt, B as Qe, D as De, s as Gt, f as qt, c as ui, a as pi, e as hi, d as mi, i as gi, A as fi, P as vi, O as bi, G as ki, S as yi, g as Ii, h as Pi, j as Si, k as xi, M as Ci, E as Ri, l as _i, m as Ti, T as Mi, n as je } from "./workbench-components.js";
const Ut = "ovs.webgpu-compositor", Ht = "ovs.export-interop", Vt = As.id, et = {
  serializeProjectToOtio: Os,
  validateOtioDocument: Ds,
  exportProjectToFcpxml: ws,
  validateFcpxmlDocument: $s,
  createDefaultLocalRenderSpec: Ns,
  planFfmpegRender: Es
}, Bi = [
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
function Zt(C) {
  const e = C.list(), o = e.filter(
    (c) => c.kind === "mcp-external" || c.tier === "external_enhanced"
  ), t = e.filter(
    (c) => c.tier === "builtin_baseline" && !c.isMock
  ), a = Bi.filter(
    (c) => e.some(
      (m) => !m.isMock && m.capabilities.includes(c)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", r = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", d = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Vs;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: r,
    notice: d,
    coveredCapabilities: a
  };
}
function Ai() {
  return {
    manifest: {
      id: Ut,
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
      const C = Date.now(), e = await ci(), o = Math.max(0, Date.now() - C);
      return {
        connectorId: Ut,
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
    async invoke(C) {
      return li(C);
    }
  };
}
function Ei(C = et) {
  return {
    manifest: {
      id: Ht,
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
        connectorId: Ht,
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
      return Je(e.project, e.format, {
        ...e.options,
        provider: C
      });
    }
  };
}
function Ni(C = {}, e = {}) {
  const o = e.exportProvider ?? et, t = new js(C);
  return t.register(Ai()), t.register(Ei(o)), Ls(t, e.aiProviders), t.register(new Fs(e.aeBridge)), t.register(new Gs()), t.register(new Us()), t.register(Hs()), t;
}
function $i(C, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Wt(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return C.register(e);
}
function wi(C, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Wt(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return C.register(e);
}
const Di = "ovs.ae.v1";
function Oi(C) {
  return {
    status: C.status,
    platform: C.platform,
    aerenderPath: C.aerenderPath,
    version: C.version,
    installedPlugins: [...C.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function ji(C, e) {
  const o = Kt.find(
    (t) => t.id === C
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
function Li(C, e) {
  const o = {};
  for (const t of C.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Fi(C) {
  const e = C.audioMixSpec ?? Oe(-14), o = C.voiceProfiles?.[0] ?? null;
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
function Gi(C) {
  const e = C.settings.fps, o = C.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = C.avSyncAnchors ?? [], i = a.filter((d) => d.kind === "beat_cut"), n = C.tracks.filter((d) => d.kind === "subtitle").flatMap((d) => d.clips.flatMap((c) => c.subtitleCues)), r = a.reduce((d, c) => {
    const m = c.provenance?.measuredDriftMs ?? 0;
    return m > d ? m : d;
  }, 0);
  return {
    fps: e,
    sampleRateHz: o,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(r.toFixed(2)),
    withinOneFrame: r <= t,
    beatLockedCutCount: i.length,
    alignedCueCount: n.length
  };
}
function Ui(C) {
  const e = [];
  for (const o of C.tracks)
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
class Hi {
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
  aeHostDiagnostics = di;
  aeSelectedTemplateId = Kt[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = qo(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Ko(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? et, this.connectorRegistry = o.connectorRegistry ?? Ni(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new Zs({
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
    return Zt(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = we.parse(e), t = o.revision > this.publishedRevision ? o.revision : this.allocateNextRevision(), a = {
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
      invariants: Mt(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Zt(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Li(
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
      audioQc: Fi(e),
      syncQc: Gi(e),
      botProposals: Ui(e),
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
    const t = Qo.parse(e), a = Xo.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], r = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== a.id),
      a
    ], d = $t(n, r, {
      clipId: i.selectedClipId ?? void 0
    }), c = d.valid ? wt(d, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (p) => ({
        ...p,
        revision: m,
        assetReferences: n,
        consistencyLocks: r
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = c, this.lastTimelineError = null, this.emit(), { ok: d.valid, referencePack: c };
  }
  upsertVoiceProfile(e) {
    const o = zs(e), a = [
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
    const t = Oe(e, o), a = this.allocateNextRevision();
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
    const t = Yo.parse(e), a = Jo.parse(o), i = this.getAuthoritativeProject(), n = t.fps, r = Math.max(1, Math.round(n)), d = i.nodeGraphs[0]?.id ?? null, c = Qe.find(
      (v) => v.id === t.recommendedLutId
    ), m = c && !i.luts.some((v) => v.id === c.id) ? [...i.luts, c] : [...i.luts], p = m.some(
      (v) => v.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, h = i.nodeGraphs.map((v) => ({
      ...v,
      nodes: v.nodes.map(
        ($) => $.kind === "lut_3d" ? { ...$, params: { ...$.params, lutId: p } } : $
      )
    })), I = De[0], y = /* @__PURE__ */ new Map();
    for (const v of [...I.assets, ...i.assetReferences ?? []])
      y.set(v.id, v);
    const S = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && y.set(S, {
      id: S,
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
      y.has(v) || y.set(v, {
        id: v,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${v})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${v}.png`],
        framingAnchor: "product_hero"
      });
    const _ = [...y.values()], w = /* @__PURE__ */ new Map();
    for (const v of i.consistencyLocks ?? [])
      w.set(v.id, v);
    for (const v of a.targetAssetIds) {
      const $ = `lock_brand_${v}`;
      w.set($, {
        id: $,
        assetId: v,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && w.set(`lock_${S}`, {
      id: `lock_${S}`,
      assetId: S,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const U = [...w.values()], F = Dt({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), M = [
      ...(i.voiceProfiles ?? []).filter((v) => v.id !== F.id),
      F
    ], O = Oe(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const A = t.shots.map((v) => {
      const $ = Math.max(1, Math.round(v.durationSec * r)), Be = {
        id: `clip_rep_${v.shotIndex + 1}`,
        name: `${String(v.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${v.framing} (${v.cameraMotion})`,
        sourceRange: be(
          D(0, n),
          D($, n)
        ),
        timelineStart: D(u, n),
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
      return u += $, Be;
    }), B = Math.max(
      r,
      u > 0 ? u : Math.round(t.durationSec * r)
    ), H = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * r)
    ), N = [];
    let Z = 0;
    for (let v = 0; v < B; v += H)
      N.push({
        id: `beat_rep_${Z + 1}`,
        time: D(v, n),
        strength: Z % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(Z / 4),
        beatIndex: Z % 4,
        isDownbeat: Z % 4 === 0
      }), Z += 1;
    let W = 0;
    const oe = t.shots.map((v) => {
      const $ = Math.max(1, Math.round(v.durationSec * r)), ee = {
        id: `cue_rep_${v.shotIndex + 1}`,
        range: be(
          D(W, n),
          D($, n)
        ),
        text: v.onScreenText ?? v.voiceoverLine ?? v.visualSummary
      };
      return W += $, ee;
    }), he = i.tracks.map((v) => {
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
              timelineStart: D(0, n),
              sourceRange: be(
                D(0, n),
                D(B, n)
              ),
              beatMarkers: N
            }
          ]
        };
      }
      if (v.kind === "subtitle" && v.clips.length > 0 && oe.length > 0) {
        const $ = v.clips[0];
        return {
          ...v,
          clips: [
            {
              ...$,
              timelineStart: D(0, n),
              sourceRange: be(
                D(0, n),
                D(B, n)
              ),
              subtitleCues: oe
            }
          ]
        };
      }
      return v;
    }), ne = $t(_, U, {
      clipId: A[0]?.id
    }), se = ne.valid ? wt(ne, { tier: "builtin_baseline" }) : null, J = this.allocateNextRevision(), R = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: J,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: m,
      nodeGraphs: h,
      tracks: he,
      selectedClipId: A[0]?.id ?? i.selectedClipId,
      playhead: D(0, n),
      assetReferences: _,
      consistencyLocks: U,
      voiceProfiles: M,
      audioMixSpec: {
        ...O,
        ducking: {
          ...O.ducking,
          dialogueTrackIds: [...O.ducking.dialogueTrackIds],
          bgmTrackIds: [...O.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => R
    }), this.publishedRevision = J, this.lastCompiledReferencePack = se, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: se,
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
    const o = this.getAuthoritativeProject(), t = De.find((R) => R.id === e.assetPackId) ?? De[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, r = /* @__PURE__ */ new Map();
    for (const R of [...t.assets, ...o.assetReferences ?? []])
      r.set(R.id, R);
    const d = /* @__PURE__ */ new Map();
    for (const R of [...t.locks, ...o.consistencyLocks ?? []])
      d.set(R.id, R);
    const c = [...r.values()], m = [...d.values()], p = await this.consistencyEngine.compile({
      assets: c,
      locks: m,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), h = Dt({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), I = [
      ...(o.voiceProfiles ?? []).filter((R) => R.id !== h.id),
      h
    ], y = Oe(a, {
      sampleRateHz: 48e3
    }), S = e.lutId ?? o.luts[0]?.id ?? null, _ = S !== null ? Qe.find((R) => R.id === S) : void 0, w = _ && !o.luts.some((R) => R.id === _.id) ? [...o.luts, _] : [...o.luts], U = S !== null && w.some((R) => R.id === S) ? o.nodeGraphs.map((R) => ({
      ...R,
      nodes: R.nodes.map(
        (v) => v.kind === "lut_3d" ? { ...v, params: { ...v.params, lutId: S } } : v
      )
    })) : o.nodeGraphs, F = o.settings.fps, M = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), O = Gt(M, n, 48e3), u = Ot({
      samples: O,
      sampleRateHz: 48e3,
      fps: F
    }), A = o.tracks.map((R) => {
      if (R.kind !== "audio" || R.locked || R.clips.length === 0)
        return R;
      const v = R.clips[0];
      return {
        ...R,
        clips: [
          {
            ...v,
            beatMarkers: [...u.markers]
          },
          ...R.clips.slice(1)
        ]
      };
    }), B = e.creativeBrief.trim() || o.name;
    let H = {
      ...o,
      luts: w,
      nodeGraphs: U,
      tracks: A,
      assetReferences: c,
      consistencyLocks: m,
      voiceProfiles: I,
      audioMixSpec: {
        ...y,
        ducking: {
          ...y.ducking,
          dialogueTrackIds: [...y.ducking.dialogueTrackIds],
          bgmTrackIds: [...y.ducking.bgmTrackIds]
        }
      }
    };
    const N = H.tracks.find((R) => R.kind === "video");
    let Z = 0;
    N && !N.locked && N.clips.length > 0 && (Z = jt(H, {
      trackId: N.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(F))
    }).cuts.length, H = Lt(H, {
      trackId: N.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(F)),
      tier: p.tier
    }));
    const W = H.tracks.find((R) => R.kind === "subtitle"), oe = H.tracks.find((R) => R.kind === "audio");
    if (W && !W.locked && W.clips[0] && oe?.clips[0]) {
      const R = B.split(/[.!?。\n]+/).map(($) => $.trim()).filter(($) => $.length > 0), v = Ws({
        scriptLines: R.length > 0 ? R : [B],
        audioDurationSec: M,
        fps: F,
        videoTrackId: N?.id ?? "trk_v1",
        videoClipId: N?.clips[0]?.id ?? "clip_hook",
        audioTrackId: oe.id,
        audioClipId: oe.clips[0].id
      });
      v.ok && (H = Ks(H, {
        trackId: W.id,
        clipId: W.clips[0].id,
        alignment: v
      }));
    }
    const he = this.allocateNextRevision(), ne = {
      ...H,
      revision: he
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${a} LUFS)`,
      apply: () => ne
    }), this.publishedRevision = he, this.lastCompiledReferencePack = p.pack;
    const se = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || n),
      snappedCuts: Z,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = se, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const J = Mt(ne);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: se,
      targetLufs: a,
      voiceProfileId: h.id,
      invariantsValid: J.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${Z} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((M) => M.kind === "video"), n = o.tracks.filter((M) => M.kind === "audio"), r = n[0], d = n.find((M) => M.locked), c = n.reduce(
      (M, O) => M + O.clips.reduce((u, A) => u + A.beatMarkers.length, 0),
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
    const m = !!r?.clips.some((M) => M.beatMarkers.length > 0);
    let p = o, h = c, I = a, y = 0;
    if (!m || e.redetect) {
      const M = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), O = Gt(M, a, 48e3), u = Ot({
        samples: O,
        sampleRateHz: 48e3,
        fps: t
      });
      h = u.markers.length, I = Math.round(u.estimatedBpm || a), y = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((A) => {
          if (A.kind !== "audio" || A.locked || A.clips.length === 0)
            return A;
          const B = A.clips[0];
          return {
            ...A,
            clips: [
              { ...B, beatMarkers: [...u.markers] },
              ...A.clips.slice(1)
            ]
          };
        })
      };
    }
    const S = p.tracks.find((M) => M.kind === "video");
    let _ = 0;
    S && !S.locked && S.clips.length > 0 && (_ = jt(p, {
      trackId: S.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Lt(p, {
      trackId: S.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const w = this.allocateNextRevision(), U = {
      ...p,
      revision: w
    };
    this.history.execute({
      label: `Snap ${_} cuts to ${I} BPM beats`,
      apply: () => U
    }), this.publishedRevision = w;
    const F = {
      detectedBeats: h,
      estimatedBpm: I,
      snappedCuts: _,
      elapsedMs: y,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = F, this.lastTimelineError = null, this.emit(), F;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = qt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = De[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], r = await this.consistencyEngine.compile({
      assets: i,
      locks: n,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), d = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), c = r.pack.promptConstraintBlock ? `${d}
${r.pack.promptConstraintBlock}` : d, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
      id: m,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${r.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${m}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: c,
      seed: r.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (I) => ({
        ...I,
        revision: h,
        assetReferences: i,
        consistencyLocks: n,
        tracks: I.tracks.map((y) => ({
          ...y,
          clips: y.clips.map(
            (S) => S.id !== t.id ? S : {
              ...S,
              takes: [...S.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = r.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: m,
      tier: r.tier,
      referencePack: r.pack,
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
    const o = $i(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = wi(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[Vt];
    if (t) {
      const a = t.diagnostics.hostStatus, i = t.diagnostics.platform, n = t.diagnostics.version, r = t.diagnostics.aerenderPath, d = t.diagnostics.remoteNodeHealthy, c = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: c,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof n == "string" ? n : null,
        aerenderPath: typeof r == "string" ? r : null,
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((h) => h.clips.some((I) => I.id === i))?.id ?? a.tracks.find((h) => h.kind === "video")?.id, d = await new qs({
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
    }), c = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const h of d.results) {
      const I = `take_${h.variant.id}`;
      if (m[h.variant.id] = {
        isMock: h.isMock,
        takeId: I,
        ...h.resolution ? {
          resolution: `${h.resolution.width}x${h.resolution.height}`
        } : {},
        durationSeconds: d.batch.durationSeconds,
        fallbackUsed: h.fallbackUsed
      }, h.variant.status === "succeeded" && i) {
        const y = Qs(h, d.batch, {
          takeId: I
        });
        c.push(
          Xs({
            take: y,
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
        tracks: i && c.length > 0 ? h.tracks.map((I) => ({
          ...I,
          clips: I.clips.map(
            (y) => y.id !== i ? y : {
              ...y,
              takes: [...y.takes, ...c]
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
    return Ys({
      template: e,
      hostDiscovery: Oi(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? ji(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const r = (await this.connectorRegistry.invokeWithPolicy(
        Vt,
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
        status: r.hostDiscovery.status,
        platform: r.hostDiscovery.platform,
        version: r.hostDiscovery.version,
        aerenderPath: r.hostDiscovery.aerenderPath,
        installedPlugins: [...r.hostDiscovery.installedPlugins],
        activeTier: r.route.selectedMode ?? (r.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !r.executed || !r.provenance) {
        const m = r.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || r.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? r.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: m,
          message: r.route.reason,
          missingPlugins: [...r.route.missingPlugins],
          remediationOptions: r.route.remediationOptions.map((p) => ({
            tier: p.tier,
            action: p.action,
            label: p.label,
            description: p.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: r,
          error: r.route.reason
        };
      }
      const d = this.getAuthoritativeProject(), c = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: d.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: r.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = c.ok && c.applied ? 1 : 0, !c.ok || !c.applied ? (this.emit(), {
        ok: !1,
        output: r,
        roundTrip: c,
        error: c.ok ? "Round-trip proposal not applied" : c.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: r.provenance.compId,
        executionMode: r.provenance.executionMode,
        fidelity: r.provenance.fidelity,
        isMock: r.provenance.isMock,
        outputUri: r.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: r,
        roundTrip: c
      });
    } catch (n) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: n instanceof Error ? n.message : String(n)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = Js({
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
            (r) => r.id !== t.clipId ? r : {
              ...r,
              metadata: {
                ...r.metadata ?? {},
                aeBridgeSchemaVersion: Di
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
    } catch (r) {
      if (r instanceof Te)
        return this.lastTimelineError = r.message, this.emit(), !1;
      throw r;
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
      (o) => qe(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => qe(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => qe(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => ei(t, e, o)
    );
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Ft(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => Ft(i, e, D(a, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((c) => c.kind === "video").length + 1;
    let a = `trk_v${t}`, i = t;
    for (; e.tracks.some((c) => c.id === a); )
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
    let r = 0;
    for (let c = 0; c < e.tracks.length; c += 1)
      e.tracks[c].kind === "video" && (r = c + 1);
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${n.name}`,
      apply: (c) => {
        const m = [...c.tracks];
        return m.splice(r, 0, n), {
          ...c,
          revision: d,
          tracks: m
        };
      }
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), n;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((c) => c.kind === "audio").length + 1;
    let a = `trk_a${t}`, i = t;
    for (; e.tracks.some((c) => c.id === a); )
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
    let r = e.tracks.length;
    for (let c = 0; c < e.tracks.length; c += 1)
      e.tracks[c].kind === "audio" && (r = c + 1);
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${n.name}`,
      apply: (c) => {
        const m = [...c.tracks];
        return m.splice(r, 0, n), {
          ...c,
          revision: d,
          tracks: m
        };
      }
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), n;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const a = t.settings.fps, i = t.tracks.find((y) => y.id === e);
        if (!i)
          throw new Te(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Te(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Te(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Te(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let r = Math.max(0, Math.round(o.atFrame)), d = t;
        if (o.mode === "append") {
          let y = 0;
          for (const S of i.clips)
            y = Math.max(
              y,
              S.timelineStart.value + S.sourceRange.duration.value
            );
          r = y;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((S) => {
          const _ = S.timelineStart.value, w = _ + S.sourceRange.duration.value;
          return _ < r + n && w > r;
        }) && (d = {
          ...t,
          tracks: t.tracks.map(
            (S) => S.id !== e ? S : {
              ...S,
              clips: S.clips.map((_) => _.timelineStart.value + _.sourceRange.duration.value > r ? {
                ..._,
                timelineStart: D(
                  _.timelineStart.value + n,
                  a
                )
              } : _)
            }
          )
        });
        const c = /* @__PURE__ */ new Set();
        for (const y of d.tracks)
          for (const S of y.clips) c.add(S.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, h = 2;
        for (; c.has(p); )
          p = `${m}_${h}`, h += 1;
        const I = {
          id: p,
          name: o.label,
          sourceRange: be(
            D(0, a),
            D(n, a)
          ),
          timelineStart: D(r, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: be(
              D(0, a),
              D(n, a)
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
            mediaDurationFrames: n
          }
        };
        return ti(d, e, I);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => oi(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => si(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => ii(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => ai(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => ni(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => ri(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = es.parse(t), n = this.history.current.nodeGraphs.find((c) => c.id === e), r = n?.nodes.find(
      (c) => c.id === o && c.kind === "color_grade"
    );
    if (!n || !r || r.kind !== "color_grade")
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
    ), n = this.history.current, r = n.nodeGraphs.find((p) => p.id === e), d = r?.nodes.find((p) => p.id === o && p.kind === "lut_3d");
    if (!r || !d || d.kind !== "lut_3d")
      return !1;
    const c = t !== null && !n.luts.some((p) => p.id === t) ? Qe.find((p) => p.id === t) : void 0;
    if (t !== null && !n.luts.some((p) => p.id === t) && !c)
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
              (I) => I.id === o && I.kind === "lut_3d" ? {
                ...I,
                params: { lutId: t, intensity: i }
              } : I
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const i = this.history.current.nodeGraphs.find((c) => c.id === e), n = i?.nodes.find((c) => c.id === o);
    if (!i || !n)
      return !1;
    const r = t ?? !n.enabled;
    if (r === n.enabled)
      return !1;
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `${r ? "Enable" : "Bypass"} pass ${o}`,
      apply: (c) => ({
        ...c,
        revision: d,
        nodeGraphs: c.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === o ? { ...p, enabled: r } : p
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
    return Je(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = ui(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), r = Je(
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
      apply: (d) => ({
        ...d,
        revision: a,
        exportManifests: [...d.exportManifests, n]
      })
    }), this.publishedRevision = a, this.lastExportPreview = r, this.exportStatusMessage = `Validated ${e.toUpperCase()} export (${i} · ${r.fileName}).`, this.lastTimelineError = null, this.emit(), n;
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
    const o = this.getAuthoritativeProject(), t = ts(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), r = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", d = Y[r], c = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: r,
      targetAnchor: i.targetAnchor ?? d.defaultAnchor,
      summaryZh: i.summaryZh ?? `${d.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: i.patchId
    }, m = {
      botId: i.authorBotId,
      role: r,
      displayNameZh: d.displayNameZh,
      colorHex: d.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? d.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: n,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${c.summaryZh}`,
      apply: (h) => {
        const I = (h.pendingBotPatches ?? []).filter(
          (_) => _.patchId !== i.patchId
        ), y = (h.botPresence ?? []).filter(
          (_) => _.botId !== m.botId
        ), S = (h.botActions ?? []).slice(-49);
        return {
          ...h,
          revision: p,
          updatedAt: n,
          pendingBotPatches: [...I, i],
          botPresence: [...y, m],
          botActions: [...S, c],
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
      n = os(o, i, {
        timestamp: a
      });
    } catch (I) {
      const y = I instanceof Error ? I.message : String(I);
      return this.lastTimelineError = y, this.emit(), { ok: !1, error: y };
    }
    const r = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", d = Y[r], c = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: r,
      targetAnchor: t.targetAnchor ?? d.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? d.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, m = this.allocateNextRevision(), p = n.pendingBotPatches ?? [], h = {
      ...n,
      revision: m,
      updatedAt: a,
      botPresence: (n.botPresence ?? []).map(
        (I) => I.botId === t.authorBotId ? {
          ...I,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : I
      ),
      botActions: [...(n.botActions ?? []).slice(-49), c],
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
      (d) => d.patchId === e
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
    }, r = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (d) => ({
        ...d,
        revision: r,
        updatedAt: a,
        pendingBotPatches: [
          ...(d.pendingBotPatches ?? []).filter((c) => c.patchId !== e),
          n
        ]
      })
    }), this.publishedRevision = r, this.emit(), n;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (r) => ss.parse(r)
    ), a = o ? is.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: a ? `Bot 动态：${a.summaryZh}` : "更新多 Bot 在线指针",
      apply: (r) => ({
        ...r,
        revision: i,
        updatedAt: n,
        botPresence: t,
        ...a ? {
          botActions: [
            ...(r.botActions ?? []).slice(-49),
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
    }, a = as.parse({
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
    const o = ns.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), r = i.tracks.find((y) => y.kind === "video")?.clips ?? [], d = r[1]?.id ?? r[0]?.id ?? "clip_hero", c = r[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Y["director-bot"].displayNameZh,
        colorHex: Y["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${c}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: n,
        ttlMs: 8e3
      },
      {
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        displayNameZh: Y["visual-grade-bot"].displayNameZh,
        colorHex: Y["visual-grade-bot"].colorHex,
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
        displayNameZh: Y["audio-beat-bot"].displayNameZh,
        colorHex: Y["audio-beat-bot"].colorHex,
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
        displayNameZh: Y["edit-export-bot"].displayNameZh,
        colorHex: Y["edit-export-bot"].colorHex,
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
        targetAnchor: `clip:${c}`,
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
    ], h = this.allocateNextRevision(), I = [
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
      apply: (y) => ({
        ...y,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: h,
        updatedAt: n,
        botPresence: m,
        botActions: [...(y.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: I
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: I.map((y) => y.patchId),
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
    let n;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const d = o.includes("冷") || t.includes("cool"), c = o.includes("亮") || t.includes("bright");
      n = {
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
      const d = a.tracks.find((c) => c.kind === "video")?.clips[0] ?? null;
      n = {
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
    const r = this.proposeBotPatch({
      schemaVersion: rs,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: a.id,
      expectedRevision: a.revision,
      patch: n
    });
    return r.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: n,
      summaryZh: `已提交提案：${n.summaryZh ?? n.patchId}`
    } : {
      ok: !1,
      kind: "bot_patch",
      summaryZh: r.message,
      error: r.code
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
    const o = we.parse(e);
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
    const r = new Map(
      (t.pendingTimelineProposals ?? []).map((h) => [h.proposalId, h])
    );
    for (const h of e.pendingTimelineProposals ?? [])
      r.set(h.proposalId, h);
    const d = new Map(
      (t.pendingNeedsMeCards ?? []).map((h) => [h.decisionId, h])
    );
    for (const h of e.pendingNeedsMeCards ?? [])
      d.set(h.decisionId, h);
    const c = o.preserveLocalTracks ? t.tracks : e.tracks.map((h) => {
      const I = t.tracks.find((_) => _.id === h.id);
      if (!I) return h;
      const y = new Set(h.clips.map((_) => _.id)), S = I.clips.filter(
        (_) => !y.has(_.id)
      );
      return S.length === 0 ? h : {
        ...h,
        clips: [...h.clips, ...S]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, p = we.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: m,
      tracks: c,
      botPresence: Array.from(i.values()),
      botActions: Array.from(n.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
      pendingTimelineProposals: Array.from(r.values()),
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
    return ls(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = cs(o, e);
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
    }, i = ds(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: a.actor,
      needsMeApproved: a.needsMeApproved,
      ...a.approvedDecisionId !== void 0 ? { approvedDecisionId: a.approvedDecisionId } : {}
    });
    if (!i.ok)
      return this.lastTimelineError = i.messageZh, this.emit(), i;
    const n = this.allocateNextRevision(), r = {
      ...i.project,
      revision: n
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => r
    }), this.publishedRevision = n, r.selectedClipId !== t.selectedClipId && (this.selectedClipId = r.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...i,
      appliedRevision: n,
      project: r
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
    const o = us.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    const o = this.getAuthoritativeProject(), t = ps.parse({
      ...o.budgetGuard ?? hs,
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
    const o = this.getAuthoritativeProject(), t = ms.parse({
      ...o.modelPoolConfig ?? Bt,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Bt;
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
      (i) => gs({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = fs.parse({
      ...o.autoApprovePolicy ?? vs,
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
    const o = this.getAuthoritativeProject(), t = bs(o, e);
    if (this.activeExecutionPlan = t.proposal, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), r = we.parse({
        ...o,
        revision: i,
        updatedAt: n,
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
        apply: () => r
      }), this.publishedRevision = i, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const o = this.getAuthoritativeProject(), t = At(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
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
                (I) => I.planId !== e.plan.planId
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
            (I) => I.planId !== e.plan.planId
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
    }, r = {
      ...t.approvedPlan,
      baseRevision: i
    }, d = At(n, {
      plan: r,
      action: "approve_plan",
      timestampIso: a
    }), c = d.ok && !d.cancelled ? d.approvedPlan : r, m = d.ok && !d.cancelled ? d.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = c, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${c.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => n
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: c,
      approvalToken: m
    };
  }
  async executeActivePlanDemo(e = {}) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, t = this.getAuthoritativeProject(), a = await ks(t, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: async (m) => e.simulateFailureStepId && m.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
        ok: !0,
        actualCostUsd: m.estimatedCostUsd,
        outputUri: `ovs://generated/${m.stepId}_${m.inputFingerprintSha256.slice(0, 8)}.mov`
      }
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), r = /* @__PURE__ */ new Map();
    for (const m of t.stepFingerprintCache ?? [])
      r.set(m.fingerprintSha256, m);
    for (const m of a.newCacheEntries)
      r.set(m.fingerprintSha256, m);
    const d = (t.pendingNeedsMeCards ?? []).filter(
      (m) => m.planId !== o.planId
    ), c = a.needsMeCard ? [...d, a.needsMeCard] : d;
    return this.history.execute({
      label: a.ok ? `完成生成执行（花费 $${a.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${a.haltedReasonCode ?? "PAUSED"})`,
      apply: (m) => ({
        ...m,
        revision: i,
        updatedAt: n,
        permissionMode: a.nextPermissionMode,
        costLedger: [...m.costLedger ?? [], ...a.newLedgerEntries],
        cycleSpentUsd: Number(
          (Math.max(
            m.cycleSpentUsd ?? 0,
            ys(m.costLedger)
          ) + a.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(r.values()),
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
        fingerprintSha256: We({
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
        fingerprintSha256: We({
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
        fingerprintSha256: We({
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
    ), i = a && e.length === 1 ? Is(t, a, e[0], o) : Ps(t, e, o), n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = {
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
        revision: n,
        updatedAt: r,
        conflictSessions: c,
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = n, this.emit(), {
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
    const o = this.getAuthoritativeProject(), t = Ss(o, e);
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
    ), n = {
      ...t.project,
      revision: a,
      conflictAuditLog: i
    }, r = i?.[i.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => n
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: r,
      project: n
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = xs(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Ye(
      e.length > 0 ? e : Me(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? Ye(
      Me(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...a,
      roomMode: o?.roomMode ?? a.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : a.linkedBotIds,
      defaultResponderBotId: e
    }, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `切换默认负责人 (${e ?? "未指定"})`,
      apply: (d) => ({
        ...d,
        revision: n,
        updatedAt: r,
        defaultResponderBotId: e,
        linkedBotIds: i.linkedBotIds,
        collaborationRoom: i
      })
    }), this.publishedRevision = n, this.emit(), i;
  }
  syncDiscoveredStudioBots(e) {
    const o = this.getAuthoritativeProject(), t = o.collaborationRoom, a = e.filter(
      (p) => p.origin === "orca_real_bot" && p.linkState === "linked_ready"
    ), i = a.length > 0 ? "orca_linked_group" : "local_builtin_studio", n = a.map((p) => p.botId);
    let r = t?.defaultResponderBotId ?? o.defaultResponderBotId ?? null;
    i === "orca_linked_group" ? (!r || !e.some((p) => p.botId === r)) && (r = a.find((p) => p.isDefaultLead)?.botId ?? a[0]?.botId ?? null) : (!r || !Me().some((p) => p.botId === r)) && (r = "director-bot");
    const d = {
      roomMode: i,
      defaultResponderBotId: r,
      linkedBotIds: n,
      messages: t?.messages ?? []
    }, c = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (p) => ({
        ...p,
        revision: c,
        updatedAt: m,
        linkedBotIds: n,
        defaultResponderBotId: r,
        collaborationRoom: d
      })
    }), this.publishedRevision = c, this.emit(), d;
  }
  appendCollaborationMessages(e, o = []) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const t = e.map((d) => Ke.parse(d)), a = this.getCollaborationRoom(o), i = {
      ...a,
      messages: [...a.messages, ...t]
    }, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "追加协作消息",
      apply: (d) => ({
        ...d,
        revision: n,
        updatedAt: r,
        collaborationRoom: i
      })
    }), this.publishedRevision = n, this.emit(), i;
  }
  updateCollaborationMessageTurnState(e, o) {
    const a = this.getAuthoritativeProject().collaborationRoom;
    if (!a) return;
    let i = !1;
    const n = a.messages.map((c) => c.messageId !== e || !c.turnTrace ? c : (i = !0, {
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
    const r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `更新协作轮次状态 (${o})`,
      apply: (c) => ({
        ...c,
        revision: r,
        updatedAt: d,
        collaborationRoom: {
          ...a,
          messages: n
        }
      })
    }), this.publishedRevision = r, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Me(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = this.getCollaborationRoom(t), i = Cs(a, t, {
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
    const n = (/* @__PURE__ */ new Date()).toISOString(), r = e.sourceCarrier ?? "desktop-standalone", d = `msg_u_${Et(`${a.messages.length}:${e.content}:${n}`).slice(0, 10)}`, c = Ke.parse({
      messageId: d,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      mentions: [...i.mentions],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: r,
      createdAtIso: n
    }), m = i.routedToBotIds[0], h = t.find((u) => u.botId === m)?.displayName ?? "分镜导演", I = Date.now();
    let y, S = "", _ = "ovs.timeline.inspect", w = "已完成当前工程时间线与参数检查";
    if (i.slashCommand === "/plan") {
      const u = this.runDemoCostApprovalScenario();
      _ = "ovs_plan_execution", w = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}`, S = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else if (i.slashCommand === "/route-models") {
      const u = this.previewShotModelRouting(!0), A = u.filter(
        (B) => B.chosenChannel === "local_motion_graphic_ae"
      ).length;
      _ = "ovs_select_shot_model", w = `${A} 镜走本地动效 $0.00，${u.length - A} 镜走已选云端模型`, S = `智能镜头选模完成：${A} 个文字/包装镜头直走本地动效 $0.00，${u.length - A} 个实拍主镜匹配已勾选云端模型。`;
    } else {
      const u = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), A = i.slashCommand === "/grade" ? u || "把画面调暖一点" : i.slashCommand === "/beat-snap" ? u || "副歌重拍再卡紧一点" : u || "优化当前片段节奏与画面表现", B = this.dispatchNaturalLanguageInstruction(A);
      y = B.patch?.patchId, _ = B.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", w = B.summaryZh, S = B.summaryZh;
    }
    const U = Math.max(4, Date.now() - I), F = `msg_b_${Et(`${d}:${m}:${n}`).slice(0, 10)}`, M = (e.attachments?.length ?? 0) + i.extractedFilePaths.length, O = Ke.parse({
      messageId: F,
      senderType: "bot",
      senderId: m,
      senderName: h,
      content: S,
      mentions: [],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: r,
      ...y ? { linkedProposalId: y } : {},
      turnTrace: {
        turnId: `turn_${F}`,
        state: "done",
        thinkingSummary: i.routingKind === "explicit_mention" ? `已按 @点名路由至「${h}」（默认负责人保持不变）${M > 0 ? `，读取 ${M} 个附加素材` : ""}。` : i.isOfflineBuiltin ? `当前为内置本地视角（0-MCP 离线模式），由「${h}」生成提案供你确认${M > 0 ? `，已关联 ${M} 个本地文件` : ""}。` : `已路由至默认负责人「${h}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${F}`,
            toolName: _,
            argsPreview: JSON.stringify({
              routing: i.routingKind,
              attachments: M,
              slashCommand: i.slashCommand ?? null
            }),
            durationMs: U,
            status: "succeeded",
            outputSummary: w
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([c, O], t), {
      ok: !0,
      statusCode: 200,
      userMessage: c,
      replyMessage: O,
      routedToBotIds: i.routedToBotIds,
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      summaryZh: S,
      ...y ? { linkedPatchId: y } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return pi(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return hi(e, this.getAuthoritativeProject());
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
async function Vi(C) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = C;
  let r = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (!r && a?.bindAndWatchProjectFile && (r = await n(), !r))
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
  if (!r)
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  try {
    const d = o?.repoFullName?.trim(), c = await a.runGitHubAction({
      action: e,
      projectFilePath: r,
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
      statusMessage: je(c.message ?? "", c.errorCode)
    };
  } catch (d) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: je(d)
    };
  }
}
const Xe = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: _s,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function zt({
  store: C,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: r = !1,
  initialGitHubPopoverOpen: d = !1,
  initialSplitCompareOpen: c = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: h = "import-group",
  initialProvisioningMode: I = "safe_bridge_guided",
  initialExistingGroups: y,
  initialPluginProposalsPopoverOpen: S = !1,
  initialOrcaHostProbe: _ = null,
  initialDiscoveredBots: w = null,
  initialRoomMessages: U,
  initialTheme: F = "dark",
  botClockNowMs: M
} = {}) {
  const O = k.useMemo(
    () => Rs(o),
    [o]
  ), u = k.useMemo(
    () => C ?? new Hi(),
    [C]
  ), A = k.useRef(null), [B, H] = k.useState(
    () => u.getSnapshot()
  ), [N, Z] = k.useState(t), [W, oe] = k.useState(F), [he, ne] = k.useState(
    n
  ), [se, J] = k.useState(
    r
  ), [R, v] = k.useState(
    d
  ), [$, ee] = k.useState(!1), [Be, ke] = k.useState(
    S
  ), [Qt, tt] = k.useState(
    m
  ), [Xt, ye] = k.useState(null), [Yt, ot] = k.useState(
    p
  ), [Jt, eo] = k.useState(h), [ie, Le] = k.useState(I), [st, it] = k.useState(() => y ?? []), [to, at] = k.useState(!1), [oo, me] = k.useState(!1), [so, Ie] = k.useState(null), [io, re] = k.useState(null), [ao, te] = k.useState(null), [no, Ae] = k.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [ro, nt] = k.useState(null), [lo, co] = k.useState([]), [V, Ee] = k.useState(
    () => w && w.length > 0 ? w : Me(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [uo, rt] = k.useState(
    void 0
  ), [po, lt] = k.useState(
    a
  ), [ho, Fe] = k.useState(
    i
  ), [mo, go] = k.useState(null), [fo, vo] = k.useState("otio"), [ct, bo] = k.useState(!1), [K, q] = k.useState(
    c
  ), [ko, yo] = k.useState(50), [le, Q] = k.useState(null), [Pe, ce] = k.useState(null), [Ge, Io] = k.useState(!1), [Po, dt] = k.useState(!1), [So, E] = k.useState(null), [xo, j] = k.useState(null), [ge, de] = k.useState(
    _
  ), [ut, ae] = k.useState(!1), [L, fe] = k.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Co, Ro] = k.useState(null), [_o, Ne] = k.useState(null), [To, $e] = k.useState(!1), [Mo, ue] = k.useState(
    null
  );
  k.useEffect(() => (H(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    H(s);
    const l = s.project.orcaConnection?.boundProjectPath ?? null;
    l && fe((f) => f === l ? f : l);
  })), [u]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    const l = e.subscribeProjectSync((g) => {
      u.mergeExternalProjectDocument(g);
    }), f = e.subscribeProjectFileChanges?.((g) => {
      g.filePath && fe(g.filePath), g.project ? (u.mergeExternalProjectDocument(g.project), Ne(`已同步外部更新：${g.filePath.split(/[/\\]/).pop()}`)) : g.error && u.setOrcaConnection({
        liveSyncPhase: g.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: g.error
      });
    }), x = e.onThemeChange((g) => {
      oe(g);
    });
    return e.discoverStudioBots && !w ? (ae(!0), e.discoverStudioBots({ activeProjectPath: L }).then((g) => {
      s && (de(g), Ee(g.discoveredBots), rt(g.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: g.runtimeReachable,
        connectedBotNames: g.discoveredBots.filter((T) => T.origin === "orca_real_bot" && T.linkState === "linked_ready").map((T) => T.botId)
      }), u.syncDiscoveredStudioBots(g.discoveredBots));
    }).catch(() => {
      s && de(Xe);
    }).finally(() => {
      s && ae(!1);
    })) : e.probeOrcaHost && !_ && (ae(!0), e.probeOrcaHost().then((g) => {
      s && (de(g), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: g.runtimeReachable
      }));
    }).catch(() => {
      s && de(Xe);
    }).finally(() => {
      s && ae(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((g) => {
      s && (Ro(g), g.boundProjectPath && fe(g.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, l(), f?.(), x();
    };
  }, [e, u, _]), k.useEffect(() => {
    if (typeof window > "u") return;
    const s = (l) => {
      const f = l.target;
      f && (f.tagName === "INPUT" || f.tagName === "TEXTAREA" || f.isContentEditable) || ((l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "z" ? (l.preventDefault(), l.shiftKey ? u.redo() : u.undo()) : (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "y" && (l.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), k.useEffect(() => {
    if (!Ge) return;
    const s = B.project.settings.fps, l = mi(B.project, 15), f = setInterval(() => {
      const x = u.getSnapshot().project.playhead.value, g = x + 2 >= l ? 0 : x + 2;
      u.scrubPlayhead(D(g, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(f);
  }, [Ge, B.project.settings.fps, u]);
  const { project: P } = B, Ue = qt(P), pt = P.nodeGraphs.find((s) => s.id === Ue?.nodeGraphId) ?? P.nodeGraphs[0] ?? null, Se = P.pendingBotPatches ?? [], pe = P.pendingNeedsMeCards ?? [], ht = P.conflictSessions ?? [], mt = P.conflictAuditLog ?? [], ve = P.botPresence ?? [], Bo = P.botActions ?? [], [Ao, gt] = k.useState(
    () => M ?? Date.now()
  ), He = M ?? Ao;
  k.useEffect(() => {
    if (M !== void 0 || ve.length === 0) return;
    gt(Date.now());
    const s = setInterval(() => {
      gt(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [M, ve]);
  const Eo = ve.filter(
    (s) => gi(s, He)
  ).length, Ve = Pe?.patch ?? (le ? Se.find((s) => s.patchId === le) : Se.find((s) => !!s.gradeParams)) ?? null;
  k.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of pe)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, pe]);
  const ft = k.useMemo(() => {
    const s = P.collaborationRoom ?? Ye(
      V,
      U ?? [],
      P.defaultResponderBotId
    );
    return s.messages.length === 0 && U && U.length > 0 ? { ...s, messages: [...U] } : s;
  }, [
    P.collaborationRoom,
    P.defaultResponderBotId,
    V,
    U
  ]), xe = ft.defaultResponderBotId ?? P.defaultResponderBotId ?? V.find((s) => s.isDefaultLead)?.botId ?? V[0]?.botId ?? null, No = V.find((s) => s.botId === xe) ?? null, z = k.useMemo(
    () => V.filter(
      (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready"
    ),
    [V]
  ), $o = k.useMemo(
    () => Ts({
      roomMode: z.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!ge?.runtimeReachable,
      linkedBotCount: z.length
    }),
    [z.length, ge?.runtimeReachable]
  );
  k.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: L,
      activeProjectRevision: P.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: xe,
      linkedStudioBots: z.map((s) => s.botId),
      permissionMode: P.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: pe.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    L,
    P.revision,
    o,
    xe,
    z,
    P.permissionMode,
    pe
  ]);
  const Ce = () => {
    if (e?.discoverStudioBots) {
      ae(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: L
      }).then((s) => {
        de(s), Ee(s.discoveredBots), rt(s.probeDurationMs), u.syncDiscoveredStudioBots(s.discoveredBots), ye(
          `已完成三信号探测（${Math.round(s.probeDurationMs)}ms）：已绑定 ${s.linkedCount}，可加入 ${s.capableUnboundCount}，无关已折叠 ${s.unrelatedHiddenCount}。`
        );
      }).finally(() => {
        ae(!1);
      });
      return;
    }
    Ze();
  }, wo = (s, l, f) => {
    const g = V.find((T) => T.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: g,
        projectPath: L,
        action: l,
        attachVideoStudioMcp: f
      }).then((T) => {
        ye(T.messageZh), T.ok && Ce();
      });
      return;
    }
    Ee(
      (T) => T.map((b) => {
        if (b.botId !== s) return b;
        const X = l === "bind", _e = X && (b.signals.hasVideoStudioMcp || !!f);
        return {
          ...b,
          linkState: X ? _e ? "linked_ready" : "needs_mcp_setup" : b.signals.hasVideoStudioMcp || b.signals.installedOvsSkills.length > 0 || b.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...b.signals,
            hasVideoStudioMcp: _e,
            explicitProjectBinding: X
          }
        };
      })
    ), ye(
      l === "bind" ? `已将「${g}」加入当前工程协作绑定。` : `已将「${g}」移出当前工程协作绑定。`
    );
  }, vt = () => {
    const s = V.filter(
      (g) => g.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const l = s.filter((g) => g.linkState !== "unrelated_hidden"), f = s.filter((g) => g.linkState === "unrelated_hidden"), x = [];
    return l.length > 0 && x.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      sourceMode: ie,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: l.map((g) => ({
        botId: g.botId,
        displayName: g.displayName,
        agent: g.agent,
        specialtySummary: g.specialtySummary,
        hasVideoStudioMcp: g.signals.hasVideoStudioMcp,
        installedOvsSkills: [...g.signals.installedOvsSkills],
        soulCapabilityTag: g.signals.soulCapabilityTag,
        paused: g.paused,
        linkState: g.linkState
      }))
    }), f.length > 0 && x.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      sourceMode: ie,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: f.map((g) => ({
        botId: g.botId,
        displayName: g.displayName,
        agent: g.agent,
        specialtySummary: g.specialtySummary,
        hasVideoStudioMcp: g.signals.hasVideoStudioMcp,
        installedOvsSkills: [...g.signals.installedOvsSkills],
        soulCapabilityTag: g.signals.soulCapabilityTag,
        paused: g.paused,
        linkState: g.linkState
      }))
    }), x;
  }, bt = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      at(!0), te(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ie),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, l]) => {
        Le(s), it(
          l.length > 0 ? l : vt()
        );
      }).catch((s) => {
        te(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        at(!1);
      });
      return;
    }
    y || it(vt());
  }, kt = (s) => {
    eo(s), te(null), re(null), ot(!0), bt();
  }, Do = (s) => {
    if (te(null), e?.importOrcaGroupToProject) {
      me(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: L
      }).then((b) => {
        Ie(b), Ae(b.groupName), re(
          b.messageZh ?? `已成功引入并绑定团队「${b.groupName}」。`
        ), b.defaultResponderBotId && u.setDefaultResponderBotId(b.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: b.linkedBotIds
        }), Ce();
      }).catch((b) => {
        te(
          b instanceof Error ? b.message : "引入 Orca Group 失败"
        );
      }).finally(() => {
        me(!1);
      });
      return;
    }
    const l = st.find((b) => b.groupId === s.groupId), f = l?.members ?? [], x = f.find((b) => b.botId === s.defaultResponderBotId) ?? f[0], g = s.groupName ?? l?.name ?? "Orca 协作群", T = f.map((b) => b.displayName);
    Ae(g), x && u.setDefaultResponderBotId(x.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((b) => b.botId)
    }), Ie({
      modeUsed: ie,
      groupName: g,
      linkedBotIds: f.map((b) => b.botId),
      defaultResponderBotId: x?.botId ?? null,
      memberStatuses: f.map((b, X) => ({
        roleKey: `group-member-${X + 1}`,
        requestedName: b.displayName,
        displayName: b.displayName,
        botId: b.botId,
        state: b.hasVideoStudioMcp || s.attachMissingMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: b.botId === x?.botId,
        hasVideoStudioMcp: b.hasVideoStudioMcp || !!s.attachMissingMcp
      })),
      ...ie === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Nt(
          g,
          T,
          L
        )
      } : {},
      messageZh: `已引入团队「${g}」（共 ${f.length} 位成员：${T.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    }), re(
      `已引入团队「${g}」（共 ${f.length} 位成员：${T.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    );
  }, Oo = (s) => {
    if (te(null), e?.provisionTeamFromTemplate) {
      me(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: L
      }).then((b) => {
        Ie(b), Le(b.modeUsed), Ae(b.groupName), re(
          b.messageZh ?? `已为团队「${b.groupName}」发起 Orca 原生创建提议。`
        ), b.linkedBotIds.length > 0 && Ce();
      }).catch((b) => {
        te(
          b instanceof Error ? b.message : "从模板创建团队失败"
        );
      }).finally(() => {
        me(!1);
      });
      return;
    }
    const l = Ms(s.templateId);
    if (!l) return;
    const f = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? l.members.filter((b) => s.selectedRoleKeys.includes(b.roleKey)) : l.members, x = s.groupName?.trim() || l.defaultGroupName, g = f.map((b, X) => {
      const _e = s.memberNameOverrides?.[b.roleKey]?.trim() || b.defaultName;
      return {
        roleKey: b.roleKey,
        requestedName: _e,
        displayName: _e,
        state: "offered_pending_approval",
        isDefaultLead: s.defaultLeadRoleKey ? b.roleKey === s.defaultLeadRoleKey : X === 0,
        hasVideoStudioMcp: !1
      };
    }), T = {
      modeUsed: ie,
      groupName: x,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: g,
      ...ie === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Nt(
          x,
          g.map((b) => b.displayName),
          L
        )
      } : {},
      messageZh: `已向 Orca 发起「${x}」（共 ${g.length} 位）原生创建确认卡，等待你的点击同意（绝不静默写入 ~/.orca/bots/）。`
    };
    Ie(T), Ae(x), re(T.messageZh ?? null);
  }, jo = (s) => {
    if (te(null), e?.refreshTemplateProvisioningStatus) {
      me(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: L
      }).then((l) => {
        Ie(l), Le(l.modeUsed), re(l.messageZh ?? "已刷新审批状态。"), l.linkedBotIds.length > 0 && Ce();
      }).catch((l) => {
        te(
          l instanceof Error ? l.message : "刷新审批状态失败"
        );
      }).finally(() => {
        me(!1);
      });
      return;
    }
    re("已刷新审批状态：请确认在 Orca 桌面端同意创建卡片后再次刷新。");
  }, Lo = (s, l) => {
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: l }).then((f) => {
        ye(f.messageZh);
      });
      return;
    }
    ye(
      `已生成 Orca 原生确认提议（orca bot create --offer --name "${s}"），不会静默写入 ~/.orca/bots/。`
    );
  }, yt = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: z.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: z.map((f) => f.botId)
    }), Ee(
      (f) => f.map((x) => ({ ...x, isDefaultLead: x.botId === s }))
    );
    const l = V.find((f) => f.botId === s);
    E(
      `已将「${l?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, It = () => {
    if (e?.continueInOrca) {
      e.continueInOrca({ projectPath: L }).then((s) => {
        nt(s.messageZh);
      });
      return;
    }
    nt(
      "未检测到本机 Orca 桌面端。安装 Orca 并配置视频协同插件后即可一键续接原生多 Bot 群聊。"
    );
  }, Fo = (s) => {
    if (j(null), s.content.trim().startsWith("/handoff-orca")) {
      It();
      return;
    }
    const l = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      V
    );
    if (!l.ok) {
      j(l.messageZh);
      return;
    }
    E(l.summaryZh), l.linkedPatchId && Q(l.linkedPatchId), e?.sendRoomMessage && z.length > 0 && ge?.runtimeReachable && e.sendRoomMessage({
      content: s.content,
      attachments: s.attachments,
      sourceCarrier: o
    }).catch(() => {
    });
  }, Ze = () => {
    if (!e?.probeOrcaHost) {
      de(Xe);
      return;
    }
    ae(!0), e.probeOrcaHost().then((s) => {
      de(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ae(!1);
    });
  }, Pt = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Ze();
    });
  }, ze = async () => {
    const s = L ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const l = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return l.ok && l.filePath ? (fe(l.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: l.filePath,
        liveSyncPhase: "watching"
      }), Ne(`已绑定 Live Sync：${l.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(l.filePath).then((f) => {
        u.setGitHubBinding(f);
      }).catch(() => {
      }), l.filePath) : null;
    }
    return s;
  }, Go = async () => {
    $e(!0), ue(null);
    try {
      const s = await ze();
      if (!s)
        return ue(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const l = s.split(/[/\\]/).pop() ?? s;
      return ue(
        `已保存到独立工程目录（${l}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return ue(je(s)), null;
    } finally {
      $e(!1);
    }
  }, Uo = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), fe(s.filePath), Ne(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((l) => {
        u.setGitHubBinding(l);
      }));
    });
  }, Ho = () => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, L).then((s) => {
      s.ok && s.filePath && (fe(s.filePath), Ne(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, Vo = (s) => {
    dt(!0), j(null), u.runFourBotDemoPipeline({ templateId: s }).then((l) => {
      E(
        `${l.messageZh}（耗时 ${(l.elapsedMs / 1e3).toFixed(2)}s）`
      ), l.patchIds[0] && Q(l.patchIds[0]);
    }).finally(() => {
      dt(!1);
    });
  }, St = (s, l) => {
    $e(!0), ue(null), Vi({
      action: s,
      options: l,
      store: u,
      hostAdapter: e,
      boundProjectPath: L,
      bindProject: ze
    }).then((f) => {
      ue(f.statusMessage);
    }).catch((f) => {
      ue(je(f));
    }).finally(() => {
      $e(!1);
    });
  }, Zo = (s) => {
    j(null);
    const l = u.dispatchNaturalLanguageInstruction(s);
    if (!l.ok) {
      j(l.summaryZh);
      return;
    }
    E(l.summaryZh), l.kind === "github_action" && l.githubAction ? (J(!1), ee(!1), v(!0), St(l.githubAction, {
      commitMessage: s
    })) : l.patch && Q(l.patch.patchId);
  }, xt = (s) => {
    j(null);
    const l = u.acceptBotPatch(s);
    if (!l.ok) {
      j(l.error ?? "采纳提案失败");
      return;
    }
    le === s && Q(null), E("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Re = (s, l, f) => {
    if (j(null), l.actionType === "apply_conflict_candidate" && s.conflictId) {
      const x = typeof l.payload?.candidateId == "string" ? l.payload.candidateId : void 0, g = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: x
      });
      g.ok ? (ce(null), E(
        `已采纳冲突方案（${g.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : j(g.messageZh);
      return;
    }
    if (l.actionType === "approve_plan" || l.actionType === "downgrade_local" || l.actionType === "raise_cap" || l.actionType === "cancel") {
      const x = typeof l.payload?.timelineProposalId == "string" ? l.payload.timelineProposalId : null;
      if (x) {
        if (l.actionType === "cancel")
          u.rejectTimelineEditProposal(x), E("已取消本次时间线提案，原镜头保持不变。");
        else if (l.actionType === "approve_plan") {
          const T = u.applyTimelineEditProposal(x, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          T.ok ? E("已应用时间线提案，可随时按 Cmd+Z 撤销。") : j(T.messageZh);
        } else {
          const T = u.applyTimelineEditProposal(x, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          T.ok ? E("已应用时间线提案，可随时按 Cmd+Z 撤销。") : j(T.messageZh);
        }
        return;
      }
      const g = u.getSnapshot().activeExecutionPlan;
      if (g && (!s.planId || g.planId === s.planId)) {
        const T = typeof l.payload?.runCostCapUsd == "number" ? l.payload.runCostCapUsd : void 0, b = u.approveExecutionPlan({
          plan: g,
          action: l.actionType,
          ...f ? { stepOverrides: f } : {},
          ...T !== void 0 ? { raisedRunCostCapUsd: T } : {}
        });
        if (!b.ok) {
          j(b.messageZh);
          return;
        }
        if (b.cancelled) {
          E(b.messageZh);
          return;
        }
        u.executeActivePlanDemo().then((X) => {
          X && E(X.messageZh);
        });
        return;
      }
      if (l.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), E("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), E("已按你的选择处理待决策项。");
    }
  }, Ct = (s, l) => {
    const f = l.trim();
    if (!f) return;
    if (f.includes("本地") || f.includes("免费") || f.includes("0")) {
      const g = s.options.find((T) => T.actionType === "downgrade_local");
      if (g) {
        Re(s, g);
        return;
      }
    }
    if (f.includes("取消") || f.includes("停止") || f.includes("保留")) {
      const g = s.options.find((T) => T.actionType === "cancel");
      if (g) {
        Re(s, g);
        return;
      }
    }
    const x = s.options.find((g) => g.recommended) ?? s.options[0];
    x && (Re(s, x), E(`已收到自由回复「${f}」，按推荐路径继续执行。`));
  }, Rt = (s) => {
    const l = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!l.ok) {
      j(l.messageZh);
      return;
    }
    j(null), E(
      `已一键撤销合并（耗时 ${l.elapsedMs}ms），原有时间线与 ${l.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, zo = (s) => {
    u.planExport(s);
    const l = u.getSnapshot().lastExportPreview;
    if (e && l) {
      const f = typeof TextEncoder < "u" ? new TextEncoder() : null;
      e.saveExportArtifact({
        suggestedName: l.fileName,
        mimeType: l.mimeType,
        ...f ? { bytes: f.encode(l.content) } : {}
      });
    }
  }, _t = async (s) => {
    if (e?.copyToClipboard)
      return await e.copyToClipboard(s);
    try {
      if (typeof navigator < "u" && navigator.clipboard?.writeText)
        return await navigator.clipboard.writeText(s), !0;
    } catch {
    }
    return !1;
  };
  return /* @__PURE__ */ G.jsxs(
    "div",
    {
      ref: A,
      className: `workbench-root aio-workbench-root ${O.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      "data-theme": W,
      "data-locale": N,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(O.embedBotChat),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ G.jsx(
          fi,
          {
            projectName: P.name,
            locale: N,
            carrierMode: o,
            linkedGroupLabel: no ?? (z.length > 0 ? `Orca 协作群 · ${z.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: No?.displayName ?? null,
            splitCompareOpen: K,
            pluginProposalsOpen: Be,
            orcaConnection: P.orcaConnection,
            orcaHostProbe: ge,
            activeBotCount: Eo,
            pendingProposalCount: Se.length,
            pendingNeedsMeCount: pe.length,
            githubBinding: P.githubBinding,
            orcaPopoverOpen: se,
            githubPopoverOpen: R,
            systemPopoverOpen: $,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              ee(!1), ke(!1), J((s) => !s);
            },
            onToggleGitHubPopover: () => {
              ee(!1), ke(!1), v((s) => !s);
            },
            onToggleSplitCompare: () => q((s) => !s),
            onTogglePluginProposals: () => {
              ee(!1), ke((s) => !s);
            },
            onOpenExportModal: () => {
              vo("otio"), lt(!0);
            },
            onToggleLocale: () => Z((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              J(!1), v(!1), ke(!1), ee((s) => !s);
            }
          }
        ),
        !O.embedBotChat && /* @__PURE__ */ G.jsx(
          vi,
          {
            open: Be,
            locale: N,
            pendingPatches: Se,
            pendingNeedsMeCards: pe,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: ht,
            autoApprovePolicy: P.autoApprovePolicy,
            conflictAuditLog: mt,
            rolledBackAuditIds: P.rolledBackAuditIds ?? [],
            activeComparePatchId: K ? Ve?.patchId ?? null : null,
            activeCompareCandidateId: K ? Pe?.candidateId ?? null : null,
            onClose: () => ke(!1),
            onAcceptPatch: xt,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), le === s && Q(null);
            },
            onToggleComparePatch: (s) => {
              ce(null), K && le === s ? q(!1) : (Q(s), q(!0));
            },
            onSelectNeedsMeOption: Re,
            onFreeformNeedsMeReply: Ct,
            onToggleSplitCompareCandidate: (s, l) => {
              K && Pe?.candidateId === s ? (q(!1), ce(null)) : (Q(null), ce({ candidateId: s, patch: l }), q(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Rt
          }
        ),
        /* @__PURE__ */ G.jsx(
          bi,
          {
            open: se,
            locale: N,
            projectName: P.name,
            orcaHostProbe: ge,
            orcaConnection: P.orcaConnection,
            botPresence: ve,
            boundProjectPath: L,
            probing: ut,
            onClose: () => J(!1),
            onRecheckHost: Ze,
            onOpenOrcaApp: Pt,
            onBindAndWatchProject: ze,
            onCopyText: _t
          }
        ),
        /* @__PURE__ */ G.jsx(
          ki,
          {
            open: R,
            locale: N,
            githubBinding: P.githubBinding,
            boundProjectPath: L,
            busy: To,
            statusMessage: Mo,
            onClose: () => v(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Go : void 0,
            onRunAction: St
          }
        ),
        /* @__PURE__ */ G.jsx(
          yi,
          {
            open: $,
            locale: N,
            revision: P.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: L,
            diagnostics: Co,
            statusNote: _o,
            onClose: () => ee(!1),
            onOpenProjectFile: e?.openProjectFile ? Uo : void 0,
            onSaveProjectFile: e?.saveProjectFile ? Ho : void 0,
            onOpenModelSettings: () => Fe(!0)
          }
        ),
        /* @__PURE__ */ G.jsxs(
          "div",
          {
            className: `aio-main-stage ${O.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              O.embedBotChat && /* @__PURE__ */ G.jsx(
                Ii,
                {
                  locale: N,
                  demoBusy: Po,
                  demoStatusMessage: So,
                  pendingPatches: Se,
                  takeProposals: B.botProposals,
                  activeComparePatchId: K ? Ve?.patchId ?? null : null,
                  activeCompareCandidateId: K ? Pe?.candidateId ?? null : null,
                  guardrailMessage: xo,
                  permissionMode: P.permissionMode,
                  budgetGuard: P.budgetGuard,
                  costLedger: P.costLedger,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: pe,
                  conflictSessions: ht,
                  autoApprovePolicy: P.autoApprovePolicy,
                  conflictAuditLog: mt,
                  rolledBackAuditIds: P.rolledBackAuditIds,
                  roomMode: z.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!ge?.runtimeReachable,
                  discoveredBots: V,
                  defaultResponderBotId: xe,
                  roomMessages: ft.messages,
                  harnessManifest: $o,
                  continueInOrcaNote: ro,
                  queuedFollowUps: lo,
                  onSetDefaultResponderBotId: yt,
                  onOpenManageBotsDrawer: () => tt(!0),
                  onOpenImportOrcaGroupWizard: () => kt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => kt("create-template"),
                  onContinueInOrca: It,
                  onSendRoomMessage: Fo,
                  onInterruptTurn: (s) => {
                    u.updateCollaborationMessageTurnState(s, "interrupted"), E("已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    co((l) => [...l, s]), E(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Vo,
                  onSendInstruction: Zo,
                  onAcceptPatch: xt,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), le === s && Q(null);
                  },
                  onToggleComparePatch: (s) => {
                    ce(null), K && le === s ? q(!1) : (Q(s), q(!0));
                  },
                  onPromoteTakeProposal: (s, l) => {
                    u.promoteTake(s, l);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), E(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, l) => {
                    const f = P.budgetGuard?.cycleCostCapUsd ?? 20, x = Math.max(f, l);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: l,
                      cycleCostCapUsd: x
                    }), E(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${l.toFixed(2)} / 周期上限 $${x.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    j(null);
                    const s = u.runDemoCostApprovalScenario();
                    E(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    j(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    E(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    j(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && E(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Re,
                  onFreeformNeedsMeReply: Ct,
                  onToggleSplitCompareCandidate: (s, l) => {
                    K && Pe?.candidateId === s ? (q(!1), ce(null)) : (Q(null), ce({ candidateId: s, patch: l }), q(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Rt,
                  shotRoutingPreview: mo,
                  onOpenModelSettings: () => Fe(!0),
                  onTriggerShotRoutingPreview: () => {
                    j(null);
                    const s = u.previewShotModelRouting(!0);
                    go(s);
                    const l = s.filter(
                      (x) => x.chosenChannel === "local_motion_graphic_ae"
                    ).length, f = s.reduce(
                      (x, g) => x + g.estimatedCostUsd,
                      0
                    );
                    E(
                      `智能选模完成：${l} 个包装/文字镜头直走本地动效 $0.00，仅 ${s.length - l} 个实拍主镜调用已勾选 fal 模型（预估 $${f.toFixed(2)}）。`
                    );
                  }
                }
              ),
              /* @__PURE__ */ G.jsx(
                Pi,
                {
                  locale: N,
                  project: P,
                  activeClip: Ue,
                  activeGraph: pt,
                  luts: P.luts,
                  playhead: P.playhead,
                  isPlaying: Ge,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: ct,
                  splitCompareOpen: K,
                  splitPositionPct: ko,
                  comparePatch: Ve,
                  onTogglePlay: () => Io((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => bo((s) => !s),
                  onToggleSplitCompare: () => q((s) => !s),
                  onChangeSplitPosition: yo
                }
              ),
              /* @__PURE__ */ G.jsx(
                Si,
                {
                  locale: N,
                  open: he,
                  project: P,
                  activeClip: Ue,
                  activeGraph: pt,
                  luts: P.luts,
                  onToggleOpen: () => ne((s) => !s),
                  onUpdateColorGrade: (s, l, f) => u.updateColorGrade(s, l, f),
                  onUpdateLut3d: (s, l, f, x) => u.updateLut3d(s, l, f, x),
                  onUpdateAudioMix: (s, l, f) => {
                    const x = P.tracks.filter((g) => g.kind === "audio").map((g) => g.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: l,
                        attenuationDb: f,
                        bgmTrackIds: x
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, l) => {
                    u.renderAeMotionLayer(s, l);
                  },
                  onUpdateSubtitleCue: (s, l, f) => {
                    u.upsertSubtitleCue(s, l, f);
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ G.jsx(
          xi,
          {
            locale: N,
            project: P,
            tracks: P.tracks,
            playhead: P.playhead,
            selectedClipId: P.selectedClipId ?? null,
            botPresence: ve,
            botActions: Bo,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: He,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, l) => u.splitClipAtFrame(s, l),
            onMoveClip: (s, l, f) => u.moveClip(s, l, f),
            onTrimClip: (s, l, f) => u.trimClip(s, l, f),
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
            onInsertMediaClip: (s, l) => {
              u.insertMediaClip(s, l);
            },
            onUpsertSubtitleCue: (s, l, f) => {
              u.upsertSubtitleCue(s, l, f);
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
          Ci,
          {
            presence: ve,
            containerRef: A,
            hidden: ct,
            nowMs: He
          }
        ),
        /* @__PURE__ */ G.jsx(
          Ri,
          {
            project: P,
            open: po,
            initialFormat: fo,
            manifests: P.exportManifests,
            provider: u.exportProvider,
            onClose: () => lt(!1),
            onPlanExport: zo
          }
        ),
        /* @__PURE__ */ G.jsx(
          _i,
          {
            open: ho,
            locale: N,
            modelPoolConfig: P.modelPoolConfig,
            budgetGuard: P.budgetGuard,
            costLedger: P.costLedger,
            cycleSpentUsd: P.cycleSpentUsd,
            onClose: () => Fe(!1),
            onUpdateModelPool: (s) => {
              const l = u.updateModelPoolConfig(s);
              E(
                `已更新模型池配置：共勾选 ${l.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const l = u.updateBudgetGuard(s);
              E(
                `已保存三档额度上限：单次 $${l.runCostCapUsd.toFixed(2)} / 工程 $${l.projectCostCapUsd.toFixed(2)} / 周期 $${l.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.listVaultSecrets,
            onUpsertVaultSecret: e?.upsertVaultSecret,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        O.embedBotChat && /* @__PURE__ */ G.jsx(
          Ti,
          {
            open: Qt,
            locale: N,
            discoveredBots: V,
            defaultResponderBotId: xe,
            probeDurationMs: uo,
            refreshing: ut,
            statusMessage: Xt,
            onClose: () => tt(!1),
            onRefresh: Ce,
            onAuthorizeBot: wo,
            onSetDefaultLead: yt,
            onProposeNewBot: Lo
          }
        ),
        O.embedBotChat && /* @__PURE__ */ G.jsx(
          Mi,
          {
            open: Yt,
            initialTab: Jt,
            locale: N,
            provisioningMode: ie,
            existingGroups: st,
            loadingGroups: to,
            busy: oo,
            provisioningResult: so,
            statusMessage: io,
            errorMessage: ao,
            onClose: () => ot(!1),
            onRefreshGroups: bt,
            onImportGroup: Do,
            onProvisionTemplate: Oo,
            onRefreshTemplateStatus: jo,
            onCopyGuidedSetup: (s) => {
              _t(s);
            },
            onOpenOrcaApp: Pt
          }
        )
      ]
    }
  );
}
const qi = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "eb211af5d9947ff3c0dde619d7c34da786564b94",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Bs
});
function Qi(C, e) {
  const o = Wo.createRoot(C);
  return o.render(Tt.createElement(zt, e)), {
    rerender(t) {
      o.render(Tt.createElement(zt, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Ji as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  ea as ActiveStudioSessionPointerSchema,
  Y as BOT_ROLE_DEFAULTS,
  ta as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  is as BotActionEventSchema,
  oa as BotDrivenParameterPatchSchema,
  ss as BotPresenceStateSchema,
  sa as CollaborationRoomStateSchema,
  ia as DEFAULT_FAL_MODEL_CATALOG,
  Bt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  ns as GitHubBindingStateSchema,
  aa as GitHubBotActionRequestSchema,
  Ci as MultiBotCursorLayer,
  na as NeedsMeDecisionCardSchema,
  _s as ORCA_PLUGIN_INSTALL_COMMAND,
  Bs as OVS_CORE_SCHEMA_VERSION,
  ra as OrcaHostProbeResultSchema,
  la as OrcaHostProbeResultV2Schema,
  ca as PRESET_VIDEO_TEAM_TEMPLATES,
  da as PluginSidebarCockpitStateSchema,
  we as ProjectDocumentSchema,
  ua as StudioBotCapabilityRecordSchema,
  pa as StudioCarrierModeSchema,
  ha as StudioHostCapabilitiesSchema,
  ma as TeamProvisioningError,
  qi as VENDOR_PROVENANCE,
  zt as WorkbenchApp,
  Hi as WorkbenchStore,
  os as applyConfirmedBotPatchToProject,
  ds as applyTimelineEditProposalInProject,
  ga as assertSafeCliBotRef,
  Nt as buildGuidedGroupSetupPayload,
  fa as buildMultiBotCollabPrompt,
  va as classifyStudioBotLinkState,
  Me as createBuiltinLocalPerspectiveBots,
  Ye as createDefaultCollaborationRoomState,
  Ts as createDefaultHarnessManifest,
  qo as createInitialProject,
  D as createRationalTime,
  Rs as createStudioHostCapabilities,
  be as createTimeRange,
  ts as fromBridgeV1ApplyBotPatch,
  ba as fromBridgeV1GitHubSyncAction,
  ls as inspectTimelineForProject,
  gi as isBotPresenceActive,
  Qi as mountWorkbenchUi,
  cs as proposeTimelineEditInProject,
  Cs as routeRoomMessage,
  ka as sanitizeSafeCliBotRef,
  gs as selectModelForShot,
  ya as toBridgeV1Snapshot,
  Mt as validateProjectInvariants
};
