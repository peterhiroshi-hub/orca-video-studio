/* Bundled offline from IcestoneTech/video-studio-core@e1739859643e8ddbdc0895930682454496a82c3a (@ovs/workbench-ui) */
import { r as k, j as Z, c as cs, R as jt } from "./react-vendor.js";
import { ag as ls, ah as ds, l as je, v as Ft, i as us, j as ps, ai as hs, aj as ms, f as O, e as Ce, ak as gs, al as fs, X as Q, a4 as vs, am as bs, an as ks, ao as ys, ap as Ps, a as Is, aq as Ss, ar as xs, as as Cs, at as Rs, ae as _s, a3 as Ts, au as Bs, a9 as Gt, av as Ms, aw as As, $ as Es, ax as Ns, ay as Ut, az as ws, a0 as $s, aA as ot, aB as Ds, aC as Os, aD as Ls, aE as js, aF as rt, a1 as Ne, aG as st, aH as Fs, aI as Ht, aJ as Gs, a6 as Us, a2 as Hs, aK as Zs, aL as Vs, aM as zs, aN as Ws, aO as Ks, aP as Zt, aQ as Fe, O as qs } from "./core-schema.js";
import { aR as ba, aS as ka, aT as ya, aU as Pa, aV as Ia, aW as Sa, ab as xa, aX as Ca, aY as Ra, aZ as _a, a_ as Ta, a$ as Ba, af as Ma, b0 as Aa, b1 as Ea, b2 as Na, b3 as wa, b4 as $a, b5 as Da, b6 as Oa, b7 as La, a7 as ja, b8 as Fa, b9 as Ga, ba as Ua, M as Ha } from "./core-schema.js";
import { D as Qs, a as Xs, b as Js, v as Ys, d as ei, f as ti, s as oi, C as si, h as ii, A as ai, B as ni, i as ri, j as ci, k as li, l as io, m as di, n as Vt, o as zt, q as ui, t as Ue, u as Wt, w as Kt, x as qt, y as Qt, z as pi, E as hi, F as mi, G as gi, H as fi, I as vi, J as bi, T as Ee, K as it, L as ki, M as Xt, O as yi, P as Pi, Q as Ii, R as Si, S as xi, U as Ci, V as Ri } from "./ovs-engines.js";
import { r as _i, p as Ti, b as ct, I as Bi, W as ao, B as at, D as Ge, s as Jt, f as no, c as Mi, a as Ai, e as Ei, d as Ni, i as wi, A as $i, P as Di, O as Oi, G as Li, S as ji, g as Fi, h as Gi, j as Ui, k as Hi, M as Zi, E as Vi, l as zi, m as Wi, T as Ki, n as He } from "./workbench-components.js";
const Yt = "ovs.webgpu-compositor", eo = "ovs.export-interop", to = Qs.id, lt = {
  serializeProjectToOtio: oi,
  validateOtioDocument: ti,
  exportProjectToFcpxml: ei,
  validateFcpxmlDocument: Ys,
  createDefaultLocalRenderSpec: Js,
  planFfmpegRender: Xs
}, qi = [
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
function oo(R) {
  const e = R.list(), o = e.filter(
    (l) => l.kind === "mcp-external" || l.tier === "external_enhanced"
  ), t = e.filter(
    (l) => l.tier === "builtin_baseline" && !l.isMock
  ), a = qi.filter(
    (l) => e.some(
      (m) => !m.isMock && m.capabilities.includes(l)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", d = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : li;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: d,
    coveredCapabilities: a
  };
}
function Qi() {
  return {
    manifest: {
      id: Yt,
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
      const R = Date.now(), e = await Ti(), o = Math.max(0, Date.now() - R);
      return {
        connectorId: Yt,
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
    async invoke(R) {
      return _i(R);
    }
  };
}
function Xi(R = lt) {
  return {
    manifest: {
      id: eo,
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
        connectorId: eo,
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
      return ct(e.project, e.format, {
        ...e.options,
        provider: R
      });
    }
  };
}
function Ji(R = {}, e = {}) {
  const o = e.exportProvider ?? lt, t = new si(R);
  return t.register(Qi()), t.register(Xi(o)), ii(t, e.aiProviders), t.register(new ai(e.aeBridge)), t.register(new ni()), t.register(new ri()), t.register(ci()), t;
}
function Yi(R, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new io(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return R.register(e);
}
function ea(R, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new io(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return R.register(e);
}
const ta = "ovs.ae.v1";
function oa(R) {
  return {
    status: R.status,
    platform: R.platform,
    aerenderPath: R.aerenderPath,
    version: R.version,
    installedPlugins: [...R.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function sa(R, e) {
  const o = ao.find(
    (t) => t.id === R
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
function ia(R, e) {
  const o = {};
  for (const t of R.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function aa(R) {
  const e = R.audioMixSpec ?? Ue(-14), o = R.voiceProfiles?.[0] ?? null;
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
function na(R) {
  const e = R.settings.fps, o = R.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = R.avSyncAnchors ?? [], i = a.filter((d) => d.kind === "beat_cut"), n = R.tracks.filter((d) => d.kind === "subtitle").flatMap((d) => d.clips.flatMap((l) => l.subtitleCues)), c = a.reduce((d, l) => {
    const m = l.provenance?.measuredDriftMs ?? 0;
    return m > d ? m : d;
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
function ra(R) {
  const e = [];
  for (const o of R.tracks)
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
class ca {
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
  aeHostDiagnostics = Bi;
  aeSelectedTemplateId = ao[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = ds(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new ls(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? lt, this.connectorRegistry = o.connectorRegistry ?? Ji(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new di({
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
    return oo(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = je.parse(e), t = o.revision > this.publishedRevision ? o.revision : this.allocateNextRevision(), a = {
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
      invariants: Ft(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: oo(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: ia(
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
      audioQc: aa(e),
      syncQc: na(e),
      botProposals: ra(e),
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
    const t = us.parse(e), a = ps.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== a.id),
      a
    ], d = Vt(n, c, {
      clipId: i.selectedClipId ?? void 0
    }), l = d.valid ? zt(d, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (p) => ({
        ...p,
        revision: m,
        assetReferences: n,
        consistencyLocks: c
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = l, this.lastTimelineError = null, this.emit(), { ok: d.valid, referencePack: l };
  }
  upsertVoiceProfile(e) {
    const o = ui(e), a = [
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
    const t = hs.parse(e), a = ms.parse(o), i = this.getAuthoritativeProject(), n = t.fps, c = Math.max(1, Math.round(n)), d = i.nodeGraphs[0]?.id ?? null, l = at.find(
      (v) => v.id === t.recommendedLutId
    ), m = l && !i.luts.some((v) => v.id === l.id) ? [...i.luts, l] : [...i.luts], p = m.some(
      (v) => v.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, h = i.nodeGraphs.map((v) => ({
      ...v,
      nodes: v.nodes.map(
        (w) => w.kind === "lut_3d" ? { ...w, params: { ...w.params, lutId: p } } : w
      )
    })), S = Ge[0], I = /* @__PURE__ */ new Map();
    for (const v of [...S.assets, ...i.assetReferences ?? []])
      I.set(v.id, v);
    const C = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && I.set(C, {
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
      I.has(v) || I.set(v, {
        id: v,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${v})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${v}.png`],
        framingAnchor: "product_hero"
      });
    const T = [...I.values()], $ = /* @__PURE__ */ new Map();
    for (const v of i.consistencyLocks ?? [])
      $.set(v.id, v);
    for (const v of a.targetAssetIds) {
      const w = `lock_brand_${v}`;
      $.set(w, {
        id: w,
        assetId: v,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && $.set(`lock_${C}`, {
      id: `lock_${C}`,
      assetId: C,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const V = [...$.values()], U = Wt({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), B = [
      ...(i.voiceProfiles ?? []).filter((v) => v.id !== U.id),
      U
    ], L = Ue(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const A = t.shots.map((v) => {
      const w = Math.max(1, Math.round(v.durationSec * c)), we = {
        id: `clip_rep_${v.shotIndex + 1}`,
        name: `${String(v.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${v.framing} (${v.cameraMotion})`,
        sourceRange: Ce(
          O(0, n),
          O(w, n)
        ),
        timelineStart: O(u, n),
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
      return u += w, we;
    }), M = Math.max(
      c,
      u > 0 ? u : Math.round(t.durationSec * c)
    ), z = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), N = [];
    let W = 0;
    for (let v = 0; v < M; v += z)
      N.push({
        id: `beat_rep_${W + 1}`,
        time: O(v, n),
        strength: W % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(W / 4),
        beatIndex: W % 4,
        isDownbeat: W % 4 === 0
      }), W += 1;
    let X = 0;
    const ce = t.shots.map((v) => {
      const w = Math.max(1, Math.round(v.durationSec * c)), ae = {
        id: `cue_rep_${v.shotIndex + 1}`,
        range: Ce(
          O(X, n),
          O(w, n)
        ),
        text: v.onScreenText ?? v.voiceoverLine ?? v.visualSummary
      };
      return X += w, ae;
    }), ke = i.tracks.map((v) => {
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
              timelineStart: O(0, n),
              sourceRange: Ce(
                O(0, n),
                O(M, n)
              ),
              beatMarkers: N
            }
          ]
        };
      }
      if (v.kind === "subtitle" && v.clips.length > 0 && ce.length > 0) {
        const w = v.clips[0];
        return {
          ...v,
          clips: [
            {
              ...w,
              timelineStart: O(0, n),
              sourceRange: Ce(
                O(0, n),
                O(M, n)
              ),
              subtitleCues: ce
            }
          ]
        };
      }
      return v;
    }), pe = Vt(T, V, {
      clipId: A[0]?.id
    }), le = pe.valid ? zt(pe, { tier: "builtin_baseline" }) : null, ie = this.allocateNextRevision(), _ = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: ie,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: m,
      nodeGraphs: h,
      tracks: ke,
      selectedClipId: A[0]?.id ?? i.selectedClipId,
      playhead: O(0, n),
      assetReferences: T,
      consistencyLocks: V,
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
    }), this.publishedRevision = ie, this.lastCompiledReferencePack = le, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: le,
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
    const o = this.getAuthoritativeProject(), t = Ge.find((_) => _.id === e.assetPackId) ?? Ge[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const _ of [...t.assets, ...o.assetReferences ?? []])
      c.set(_.id, _);
    const d = /* @__PURE__ */ new Map();
    for (const _ of [...t.locks, ...o.consistencyLocks ?? []])
      d.set(_.id, _);
    const l = [...c.values()], m = [...d.values()], p = await this.consistencyEngine.compile({
      assets: l,
      locks: m,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), h = Wt({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), S = [
      ...(o.voiceProfiles ?? []).filter((_) => _.id !== h.id),
      h
    ], I = Ue(a, {
      sampleRateHz: 48e3
    }), C = e.lutId ?? o.luts[0]?.id ?? null, T = C !== null ? at.find((_) => _.id === C) : void 0, $ = T && !o.luts.some((_) => _.id === T.id) ? [...o.luts, T] : [...o.luts], V = C !== null && $.some((_) => _.id === C) ? o.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (v) => v.kind === "lut_3d" ? { ...v, params: { ...v.params, lutId: C } } : v
      )
    })) : o.nodeGraphs, U = o.settings.fps, B = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), L = Jt(B, n, 48e3), u = Kt({
      samples: L,
      sampleRateHz: 48e3,
      fps: U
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
    }), M = e.creativeBrief.trim() || o.name;
    let z = {
      ...o,
      luts: $,
      nodeGraphs: V,
      tracks: A,
      assetReferences: l,
      consistencyLocks: m,
      voiceProfiles: S,
      audioMixSpec: {
        ...I,
        ducking: {
          ...I.ducking,
          dialogueTrackIds: [...I.ducking.dialogueTrackIds],
          bgmTrackIds: [...I.ducking.bgmTrackIds]
        }
      }
    };
    const N = z.tracks.find((_) => _.kind === "video");
    let W = 0;
    N && !N.locked && N.clips.length > 0 && (W = qt(z, {
      trackId: N.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(U))
    }).cuts.length, z = Qt(z, {
      trackId: N.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(U)),
      tier: p.tier
    }));
    const X = z.tracks.find((_) => _.kind === "subtitle"), ce = z.tracks.find((_) => _.kind === "audio");
    if (X && !X.locked && X.clips[0] && ce?.clips[0]) {
      const _ = M.split(/[.!?。\n]+/).map((w) => w.trim()).filter((w) => w.length > 0), v = pi({
        scriptLines: _.length > 0 ? _ : [M],
        audioDurationSec: B,
        fps: U,
        videoTrackId: N?.id ?? "trk_v1",
        videoClipId: N?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ce.id,
        audioClipId: ce.clips[0].id
      });
      v.ok && (z = hi(z, {
        trackId: X.id,
        clipId: X.clips[0].id,
        alignment: v
      }));
    }
    const ke = this.allocateNextRevision(), pe = {
      ...z,
      revision: ke
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${a} LUFS)`,
      apply: () => pe
    }), this.publishedRevision = ke, this.lastCompiledReferencePack = p.pack;
    const le = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || n),
      snappedCuts: W,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = le, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const ie = Ft(pe);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: le,
      targetLufs: a,
      voiceProfileId: h.id,
      invariantsValid: ie.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${W} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((B) => B.kind === "video"), n = o.tracks.filter((B) => B.kind === "audio"), c = n[0], d = n.find((B) => B.locked), l = n.reduce(
      (B, L) => B + L.clips.reduce((u, A) => u + A.beatMarkers.length, 0),
      0
    );
    if (i?.locked || d)
      return this.lastTimelineError = i?.locked && d ? `视频轨「${i.name}」与音频轨「${d.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${d.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: l,
        estimatedBpm: a,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!c?.clips.some((B) => B.beatMarkers.length > 0);
    let p = o, h = l, S = a, I = 0;
    if (!m || e.redetect) {
      const B = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), L = Jt(B, a, 48e3), u = Kt({
        samples: L,
        sampleRateHz: 48e3,
        fps: t
      });
      h = u.markers.length, S = Math.round(u.estimatedBpm || a), I = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((A) => {
          if (A.kind !== "audio" || A.locked || A.clips.length === 0)
            return A;
          const M = A.clips[0];
          return {
            ...A,
            clips: [
              { ...M, beatMarkers: [...u.markers] },
              ...A.clips.slice(1)
            ]
          };
        })
      };
    }
    const C = p.tracks.find((B) => B.kind === "video");
    let T = 0;
    C && !C.locked && C.clips.length > 0 && (T = qt(p, {
      trackId: C.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Qt(p, {
      trackId: C.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const $ = this.allocateNextRevision(), V = {
      ...p,
      revision: $
    };
    this.history.execute({
      label: `Snap ${T} cuts to ${S} BPM beats`,
      apply: () => V
    }), this.publishedRevision = $;
    const U = {
      detectedBeats: h,
      estimatedBpm: S,
      snappedCuts: T,
      elapsedMs: I,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = U, this.lastTimelineError = null, this.emit(), U;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = no(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = Ge[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], c = await this.consistencyEngine.compile({
      assets: i,
      locks: n,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), d = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), l = c.pack.promptConstraintBlock ? `${d}
${c.pack.promptConstraintBlock}` : d, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
      id: m,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${m}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: l,
      seed: c.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (S) => ({
        ...S,
        revision: h,
        assetReferences: i,
        consistencyLocks: n,
        tracks: S.tracks.map((I) => ({
          ...I,
          clips: I.clips.map(
            (C) => C.id !== t.id ? C : {
              ...C,
              takes: [...C.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: m,
      tier: c.tier,
      referencePack: c.pack,
      promptInjected: l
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
    const o = Yi(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = ea(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[to];
    if (t) {
      const a = t.diagnostics.hostStatus, i = t.diagnostics.platform, n = t.diagnostics.version, c = t.diagnostics.aerenderPath, d = t.diagnostics.remoteNodeHealthy, l = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: l,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof n == "string" ? n : null,
        aerenderPath: typeof c == "string" ? c : null,
        remoteNodeHealthy: !!d,
        activeTier: l === "ready" ? "local_aerender" : "native_motion_webgpu"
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((h) => h.clips.some((S) => S.id === i))?.id ?? a.tracks.find((h) => h.kind === "video")?.id, d = await new mi({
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
    }), l = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const h of d.results) {
      const S = `take_${h.variant.id}`;
      if (m[h.variant.id] = {
        isMock: h.isMock,
        takeId: S,
        ...h.resolution ? {
          resolution: `${h.resolution.width}x${h.resolution.height}`
        } : {},
        durationSeconds: d.batch.durationSeconds,
        fallbackUsed: h.fallbackUsed
      }, h.variant.status === "succeeded" && i) {
        const I = gi(h, d.batch, {
          takeId: S
        });
        l.push(
          fi({
            take: I,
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
        tracks: i && l.length > 0 ? h.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (I) => I.id !== i ? I : {
              ...I,
              takes: [...I.takes, ...l]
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
    return vi({
      template: e,
      hostDiscovery: oa(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? sa(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        to,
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
        status: c.hostDiscovery.status,
        platform: c.hostDiscovery.platform,
        version: c.hostDiscovery.version,
        aerenderPath: c.hostDiscovery.aerenderPath,
        installedPlugins: [...c.hostDiscovery.installedPlugins],
        activeTier: c.route.selectedMode ?? (c.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !c.executed || !c.provenance) {
        const m = c.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || c.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? c.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: m,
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
      const d = this.getAuthoritativeProject(), l = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: d.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: c.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = l.ok && l.applied ? 1 : 0, !l.ok || !l.applied ? (this.emit(), {
        ok: !1,
        output: c,
        roundTrip: l,
        error: l.ok ? "Round-trip proposal not applied" : l.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: c.provenance.compId,
        executionMode: c.provenance.executionMode,
        fidelity: c.provenance.fidelity,
        isMock: c.provenance.isMock,
        outputUri: c.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: c,
        roundTrip: l
      });
    } catch (n) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: n instanceof Error ? n.message : String(n)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = bi({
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
                aeBridgeSchemaVersion: ta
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
      if (c instanceof Ee)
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
      (o) => it(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => it(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => it(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => ki(t, e, o)
    );
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Xt(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => Xt(i, e, O(a, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((l) => l.kind === "video").length + 1;
    let a = `trk_v${t}`, i = t;
    for (; e.tracks.some((l) => l.id === a); )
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
    for (let l = 0; l < e.tracks.length; l += 1)
      e.tracks[l].kind === "video" && (c = l + 1);
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${n.name}`,
      apply: (l) => {
        const m = [...l.tracks];
        return m.splice(c, 0, n), {
          ...l,
          revision: d,
          tracks: m
        };
      }
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), n;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((l) => l.kind === "audio").length + 1;
    let a = `trk_a${t}`, i = t;
    for (; e.tracks.some((l) => l.id === a); )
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
    for (let l = 0; l < e.tracks.length; l += 1)
      e.tracks[l].kind === "audio" && (c = l + 1);
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${n.name}`,
      apply: (l) => {
        const m = [...l.tracks];
        return m.splice(c, 0, n), {
          ...l,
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
        const a = t.settings.fps, i = t.tracks.find((I) => I.id === e);
        if (!i)
          throw new Ee(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Ee(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Ee(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Ee(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), d = t;
        if (o.mode === "append") {
          let I = 0;
          for (const C of i.clips)
            I = Math.max(
              I,
              C.timelineStart.value + C.sourceRange.duration.value
            );
          c = I;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((C) => {
          const T = C.timelineStart.value, $ = T + C.sourceRange.duration.value;
          return T < c + n && $ > c;
        }) && (d = {
          ...t,
          tracks: t.tracks.map(
            (C) => C.id !== e ? C : {
              ...C,
              clips: C.clips.map((T) => T.timelineStart.value + T.sourceRange.duration.value > c ? {
                ...T,
                timelineStart: O(
                  T.timelineStart.value + n,
                  a
                )
              } : T)
            }
          )
        });
        const l = /* @__PURE__ */ new Set();
        for (const I of d.tracks)
          for (const C of I.clips) l.add(C.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, h = 2;
        for (; l.has(p); )
          p = `${m}_${h}`, h += 1;
        const S = {
          id: p,
          name: o.label,
          sourceRange: Ce(
            O(0, a),
            O(n, a)
          ),
          timelineStart: O(c, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: Ce(
              O(0, a),
              O(n, a)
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
        return yi(d, e, S);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => Pi(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => Ii(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Si(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => xi(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => Ci(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => Ri(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = gs.parse(t), n = this.history.current.nodeGraphs.find((l) => l.id === e), c = n?.nodes.find(
      (l) => l.id === o && l.kind === "color_grade"
    );
    if (!n || !c || c.kind !== "color_grade")
      return !1;
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${o}`,
      apply: (l) => ({
        ...l,
        revision: d,
        nodeGraphs: l.nodeGraphs.map(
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
    ), n = this.history.current, c = n.nodeGraphs.find((p) => p.id === e), d = c?.nodes.find((p) => p.id === o && p.kind === "lut_3d");
    if (!c || !d || d.kind !== "lut_3d")
      return !1;
    const l = t !== null && !n.luts.some((p) => p.id === t) ? at.find((p) => p.id === t) : void 0;
    if (t !== null && !n.luts.some((p) => p.id === t) && !l)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (p) => ({
        ...p,
        revision: m,
        luts: l && !p.luts.some((h) => h.id === l.id) ? [...p.luts, l] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (S) => S.id === o && S.kind === "lut_3d" ? {
                ...S,
                params: { lutId: t, intensity: i }
              } : S
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const i = this.history.current.nodeGraphs.find((l) => l.id === e), n = i?.nodes.find((l) => l.id === o);
    if (!i || !n)
      return !1;
    const c = t ?? !n.enabled;
    if (c === n.enabled)
      return !1;
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${o}`,
      apply: (l) => ({
        ...l,
        revision: d,
        nodeGraphs: l.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === o ? { ...p, enabled: c } : p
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
    return ct(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = Mi(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = ct(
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
    }), this.publishedRevision = a, this.lastExportPreview = c, this.exportStatusMessage = `Validated ${e.toUpperCase()} export (${i} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), n;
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
    const o = this.getAuthoritativeProject(), t = fs(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", d = Q[c], l = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: c,
      targetAnchor: i.targetAnchor ?? d.defaultAnchor,
      summaryZh: i.summaryZh ?? `${d.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: i.patchId
    }, m = {
      botId: i.authorBotId,
      role: c,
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
      label: `Bot 提案：${l.summaryZh}`,
      apply: (h) => {
        const S = (h.pendingBotPatches ?? []).filter(
          (T) => T.patchId !== i.patchId
        ), I = (h.botPresence ?? []).filter(
          (T) => T.botId !== m.botId
        ), C = (h.botActions ?? []).slice(-49);
        return {
          ...h,
          revision: p,
          updatedAt: n,
          pendingBotPatches: [...S, i],
          botPresence: [...I, m],
          botActions: [...C, l],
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
      (S) => S.patchId === e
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
      n = vs(o, i, {
        timestamp: a
      });
    } catch (S) {
      const I = S instanceof Error ? S.message : String(S);
      return this.lastTimelineError = I, this.emit(), { ok: !1, error: I };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", d = Q[c], l = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? d.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? d.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, m = this.allocateNextRevision(), p = n.pendingBotPatches ?? [], h = {
      ...n,
      revision: m,
      updatedAt: a,
      botPresence: (n.botPresence ?? []).map(
        (S) => S.botId === t.authorBotId ? {
          ...S,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : S
      ),
      botActions: [...(n.botActions ?? []).slice(-49), l],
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
    }, c = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (d) => ({
        ...d,
        revision: c,
        updatedAt: a,
        pendingBotPatches: [
          ...(d.pendingBotPatches ?? []).filter((l) => l.patchId !== e),
          n
        ]
      })
    }), this.publishedRevision = c, this.emit(), n;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (c) => bs.parse(c)
    ), a = o ? ks.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, a = ys.parse({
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
    const o = Ps.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((I) => I.kind === "video")?.clips ?? [], d = c[1]?.id ?? c[0]?.id ?? "clip_hero", l = c[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Q["director-bot"].displayNameZh,
        colorHex: Q["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${l}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: n,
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
        updatedAtIso: n,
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
        updatedAtIso: n,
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
        updatedAtIso: n,
        ttlMs: 8e3
      }
    ], p = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${l}`,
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
    ], h = this.allocateNextRevision(), S = [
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
      apply: (I) => ({
        ...I,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: h,
        updatedAt: n,
        botPresence: m,
        botActions: [...(I.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: S
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: S.map((I) => I.patchId),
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
      const d = o.includes("冷") || t.includes("cool"), l = o.includes("亮") || t.includes("bright");
      n = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        gradeParams: {
          temperature: d ? -0.3 : 0.36,
          exposure: l ? 0.35 : 0.16,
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
      const d = a.tracks.find((l) => l.kind === "video")?.clips[0] ?? null;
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
    const c = this.proposeBotPatch({
      schemaVersion: Is,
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
    const o = je.parse(e);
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
    const c = new Map(
      (t.pendingTimelineProposals ?? []).map((h) => [h.proposalId, h])
    );
    for (const h of e.pendingTimelineProposals ?? [])
      c.set(h.proposalId, h);
    const d = new Map(
      (t.pendingNeedsMeCards ?? []).map((h) => [h.decisionId, h])
    );
    for (const h of e.pendingNeedsMeCards ?? [])
      d.set(h.decisionId, h);
    const l = o.preserveLocalTracks ? t.tracks : e.tracks.map((h) => {
      const S = t.tracks.find((T) => T.id === h.id);
      if (!S) return h;
      const I = new Set(h.clips.map((T) => T.id)), C = S.clips.filter(
        (T) => !I.has(T.id)
      );
      return C.length === 0 ? h : {
        ...h,
        clips: [...h.clips, ...C]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, p = je.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: m,
      tracks: l,
      botPresence: Array.from(i.values()),
      botActions: Array.from(n.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
      pendingTimelineProposals: Array.from(c.values()),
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
    return Ss(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = xs(o, e);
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
    }, i = Cs(t, {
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
    const o = Rs.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    const o = this.getAuthoritativeProject(), t = _s.parse({
      ...o.budgetGuard ?? Ts,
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
    const o = this.getAuthoritativeProject(), t = Bs.parse({
      ...o.modelPoolConfig ?? Gt,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Gt;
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
      (i) => Ms({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = As.parse({
      ...o.autoApprovePolicy ?? Es,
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
    const o = this.getAuthoritativeProject(), t = Ns(o, e);
    if (this.activeExecutionPlan = t.proposal, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), c = je.parse({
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
        apply: () => c
      }), this.publishedRevision = i, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const o = this.getAuthoritativeProject(), t = Ut(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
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
                (S) => S.planId !== e.plan.planId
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
            (S) => S.planId !== e.plan.planId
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
    }, d = Ut(n, {
      plan: c,
      action: "approve_plan",
      timestampIso: a
    }), l = d.ok && !d.cancelled ? d.approvedPlan : c, m = d.ok && !d.cancelled ? d.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = l, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${l.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => n
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: l,
      approvalToken: m
    };
  }
  async executeActivePlanDemo(e = {}) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, t = this.getAuthoritativeProject(), a = await ws(t, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: async (m) => e.simulateFailureStepId && m.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
        ok: !0,
        actualCostUsd: m.estimatedCostUsd,
        outputUri: `ovs://generated/${m.stepId}_${m.inputFingerprintSha256.slice(0, 8)}.mov`
      }
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const m of t.stepFingerprintCache ?? [])
      c.set(m.fingerprintSha256, m);
    for (const m of a.newCacheEntries)
      c.set(m.fingerprintSha256, m);
    const d = (t.pendingNeedsMeCards ?? []).filter(
      (m) => m.planId !== o.planId
    ), l = a.needsMeCard ? [...d, a.needsMeCard] : d;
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
            $s(m.costLedger)
          ) + a.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: l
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
        fingerprintSha256: ot({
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
        fingerprintSha256: ot({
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
        fingerprintSha256: ot({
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
    ), i = a && e.length === 1 ? Ds(t, a, e[0], o) : Os(t, e, o), n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = {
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
    }, l = [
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
        updatedAt: c,
        conflictSessions: l,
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
    const o = this.getAuthoritativeProject(), t = Ls(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const d = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: d,
            updatedAt: l,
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
    const o = this.getAuthoritativeProject(), t = js(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : rt(
      e.length > 0 ? e : Ne(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? rt(
      Ne(t.defaultResponderBotId),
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
      apply: (d) => ({
        ...d,
        revision: n,
        updatedAt: c,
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
    let c = t?.defaultResponderBotId ?? o.defaultResponderBotId ?? null;
    i === "orca_linked_group" ? (!c || !e.some((p) => p.botId === c)) && (c = a.find((p) => p.isDefaultLead)?.botId ?? a[0]?.botId ?? null) : (!c || !Ne().some((p) => p.botId === c)) && (c = "director-bot");
    const d = {
      roomMode: i,
      defaultResponderBotId: c,
      linkedBotIds: n,
      messages: t?.messages ?? []
    }, l = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (p) => ({
        ...p,
        revision: l,
        updatedAt: m,
        linkedBotIds: n,
        defaultResponderBotId: c,
        collaborationRoom: d
      })
    }), this.publishedRevision = l, this.emit(), d;
  }
  appendCollaborationMessages(e, o = []) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const t = e.map((d) => st.parse(d)), a = this.getCollaborationRoom(o), i = {
      ...a,
      messages: [...a.messages, ...t]
    }, n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "追加协作消息",
      apply: (d) => ({
        ...d,
        revision: n,
        updatedAt: c,
        collaborationRoom: i
      })
    }), this.publishedRevision = n, this.emit(), i;
  }
  updateCollaborationMessageTurnState(e, o) {
    const a = this.getAuthoritativeProject().collaborationRoom;
    if (!a) return;
    let i = !1;
    const n = a.messages.map((l) => l.messageId !== e || !l.turnTrace ? l : (i = !0, {
      ...l,
      turnTrace: {
        ...l.turnTrace,
        state: o,
        toolCalls: l.turnTrace.toolCalls.map(
          (m) => o === "interrupted" && m.status === "running" ? { ...m, status: "interrupted" } : m
        )
      }
    }));
    if (!i) return;
    const c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `更新协作轮次状态 (${o})`,
      apply: (l) => ({
        ...l,
        revision: c,
        updatedAt: d,
        collaborationRoom: {
          ...a,
          messages: n
        }
      })
    }), this.publishedRevision = c, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ne(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = this.getCollaborationRoom(t), i = Fs(a, t, {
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
    const n = (/* @__PURE__ */ new Date()).toISOString(), c = e.sourceCarrier ?? "desktop-standalone", d = `msg_u_${Ht(`${a.messages.length}:${e.content}:${n}`).slice(0, 10)}`, l = st.parse({
      messageId: d,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      mentions: [...i.mentions],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: c,
      createdAtIso: n
    }), m = i.routedToBotIds[0], h = t.find((u) => u.botId === m)?.displayName ?? "分镜导演", S = Date.now();
    let I, C = "", T = "ovs.timeline.inspect", $ = "已完成当前工程时间线与参数检查";
    if (i.slashCommand === "/plan") {
      const u = this.runDemoCostApprovalScenario();
      T = "ovs_plan_execution", $ = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}`, C = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else if (i.slashCommand === "/route-models") {
      const u = this.previewShotModelRouting(!0), A = u.filter(
        (M) => M.chosenChannel === "local_motion_graphic_ae"
      ).length;
      T = "ovs_select_shot_model", $ = `${A} 镜走本地动效 $0.00，${u.length - A} 镜走已选云端模型`, C = `智能镜头选模完成：${A} 个文字/包装镜头直走本地动效 $0.00，${u.length - A} 个实拍主镜匹配已勾选云端模型。`;
    } else {
      const u = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), A = i.slashCommand === "/grade" ? u || "把画面调暖一点" : i.slashCommand === "/beat-snap" ? u || "副歌重拍再卡紧一点" : u || "优化当前片段节奏与画面表现", M = this.dispatchNaturalLanguageInstruction(A);
      I = M.patch?.patchId, T = M.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", $ = M.summaryZh, C = M.summaryZh;
    }
    const V = Math.max(4, Date.now() - S), U = `msg_b_${Ht(`${d}:${m}:${n}`).slice(0, 10)}`, B = (e.attachments?.length ?? 0) + i.extractedFilePaths.length, L = st.parse({
      messageId: U,
      senderType: "bot",
      senderId: m,
      senderName: h,
      content: C,
      mentions: [],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: c,
      ...I ? { linkedProposalId: I } : {},
      turnTrace: {
        turnId: `turn_${U}`,
        state: "done",
        thinkingSummary: i.routingKind === "explicit_mention" ? `已按 @点名路由至「${h}」（默认负责人保持不变）${B > 0 ? `，读取 ${B} 个附加素材` : ""}。` : i.isOfflineBuiltin ? `当前为内置本地视角（0-MCP 离线模式），由「${h}」生成提案供你确认${B > 0 ? `，已关联 ${B} 个本地文件` : ""}。` : `已路由至默认负责人「${h}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${U}`,
            toolName: T,
            argsPreview: JSON.stringify({
              routing: i.routingKind,
              attachments: B,
              slashCommand: i.slashCommand ?? null
            }),
            durationMs: V,
            status: "succeeded",
            outputSummary: $
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([l, L], t), {
      ok: !0,
      statusCode: 200,
      userMessage: l,
      replyMessage: L,
      routedToBotIds: i.routedToBotIds,
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      summaryZh: C,
      ...I ? { linkedPatchId: I } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Ai(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ei(e, this.getAuthoritativeProject());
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
async function la(R) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = R;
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
    const d = o?.repoFullName?.trim(), l = await a.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...d ? { repoFullName: d } : {},
      ...o?.branchName ? { branchName: o.branchName } : {},
      ...o?.commitMessage ? { commitMessage: o.commitMessage } : {},
      ...o?.prTitle ? { prTitle: o.prTitle } : {}
    });
    if (t.setGitHubBinding(l.binding), l.ok) {
      const m = [];
      return l.repoUrl && m.push(l.repoUrl), l.commitSha && m.push(`提交 ${l.commitSha.slice(0, 8)}`), l.prUrl && m.push(`PR ${l.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: l.message && /[\u4e00-\u9fff]/.test(l.message) ? m.length > 0 && !m.every((h) => l.message.includes(h)) ? `${l.message}（${m.join(" · ")}）` : l.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: He(l.message ?? "", l.errorCode)
    };
  } catch (d) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: He(d)
    };
  }
}
const nt = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Us,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function so({
  store: R,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: d = !1,
  initialSplitCompareOpen: l = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: h = "import-group",
  initialProvisioningMode: S = "safe_bridge_guided",
  initialExistingGroups: I,
  initialPluginProposalsPopoverOpen: C = !1,
  initialOrcaHostProbe: T = null,
  initialDiscoveredBots: $ = null,
  initialRoomMessages: V,
  initialTheme: U = "dark",
  botClockNowMs: B
} = {}) {
  const L = k.useMemo(
    () => Gs(o),
    [o]
  ), u = k.useMemo(
    () => R ?? new ca(),
    [R]
  ), A = k.useRef(null), [M, z] = k.useState(
    () => u.getSnapshot()
  ), [N, W] = k.useState(t), [X, ce] = k.useState(U), [ke, pe] = k.useState(
    n
  ), [le, ie] = k.useState(
    c
  ), [_, v] = k.useState(
    d
  ), [w, ae] = k.useState(!1), [we, Re] = k.useState(
    C
  ), [ro, dt] = k.useState(
    m
  ), [co, J] = k.useState(null), [lo, ne] = k.useState("info"), [uo, he] = k.useState(null), [po, ut] = k.useState(
    p
  ), [ho, mo] = k.useState(h), [de, Ze] = k.useState(S), [pt, ht] = k.useState(() => I ?? []), [go, mt] = k.useState(!1), [fo, ye] = k.useState(!1), [vo, $e] = k.useState(null), [bo, Y] = k.useState(null), [ko, re] = k.useState("info"), [yo, Ve] = k.useState(!1), [Po, ze] = k.useState(!1), [Io, ee] = k.useState(null), [gt, We] = k.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [So, ft] = k.useState(null), [xo, Co] = k.useState([]), [H, De] = k.useState(
    () => $ && $.length > 0 ? $ : Ne(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Ro, vt] = k.useState(
    void 0
  ), [_o, bt] = k.useState(
    a
  ), [To, Ke] = k.useState(
    i
  ), [Bo, Mo] = k.useState(null), [Ao, Eo] = k.useState("otio"), [kt, No] = k.useState(!1), [te, oe] = k.useState(
    l
  ), [wo, $o] = k.useState(50), [me, se] = k.useState(null), [_e, ge] = k.useState(null), [qe, Do] = k.useState(!1), [Oo, yt] = k.useState(!1), [Lo, E] = k.useState(null), [jo, F] = k.useState(null), [Pe, fe] = k.useState(
    T
  ), [Pt, ue] = k.useState(!1), [G, Ie] = k.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Fo, Go] = k.useState(null), [Uo, Oe] = k.useState(null), [Ho, Le] = k.useState(!1), [Zo, ve] = k.useState(
    null
  );
  k.useEffect(() => (z(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    z(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && Ie((g) => g === r ? g : r);
  })), [u]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((f) => {
      u.mergeExternalProjectDocument(f);
    }), g = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && Ie(f.filePath), f.project ? (u.mergeExternalProjectDocument(f.project), Oe(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`)) : f.error && u.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      });
    }), b = e.onThemeChange((f) => {
      ce(f);
    });
    return e.discoverStudioBots && !$ ? (ue(!0), e.discoverStudioBots({ activeProjectPath: G }).then((f) => {
      s && (fe(f), De(f.discoveredBots), vt(f.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable,
        connectedBotNames: f.discoveredBots.filter((y) => y.origin === "orca_real_bot" && y.linkState === "linked_ready").map((y) => y.botId)
      }), u.syncDiscoveredStudioBots(f.discoveredBots));
    }).catch(() => {
      s && fe(nt);
    }).finally(() => {
      s && ue(!1);
    })) : e.probeOrcaHost && !T && (ue(!0), e.probeOrcaHost().then((f) => {
      s && (fe(f), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }));
    }).catch(() => {
      s && fe(nt);
    }).finally(() => {
      s && ue(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      s && (Go(f), f.boundProjectPath && Ie(f.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), g?.(), b();
    };
  }, [e, u, T]), k.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const g = r.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), k.useEffect(() => {
    if (!qe) return;
    const s = M.project.settings.fps, r = Ni(M.project, 15), g = setInterval(() => {
      const b = u.getSnapshot().project.playhead.value, f = b + 2 >= r ? 0 : b + 2;
      u.scrubPlayhead(O(f, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(g);
  }, [qe, M.project.settings.fps, u]);
  const { project: x } = M, Qe = no(x), It = x.nodeGraphs.find((s) => s.id === Qe?.nodeGraphId) ?? x.nodeGraphs[0] ?? null, Te = x.pendingBotPatches ?? [], be = x.pendingNeedsMeCards ?? [], St = x.conflictSessions ?? [], xt = x.conflictAuditLog ?? [], Se = x.botPresence ?? [], Vo = x.botActions ?? [], [zo, Ct] = k.useState(
    () => B ?? Date.now()
  ), Xe = B ?? zo;
  k.useEffect(() => {
    if (B !== void 0 || Se.length === 0) return;
    Ct(Date.now());
    const s = setInterval(() => {
      Ct(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [B, Se]);
  const Wo = Se.filter(
    (s) => wi(s, Xe)
  ).length, Je = _e?.patch ?? (me ? Te.find((s) => s.patchId === me) : Te.find((s) => !!s.gradeParams)) ?? null;
  k.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of be)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, be]);
  const Rt = k.useMemo(() => {
    const s = x.collaborationRoom ?? rt(
      H,
      V ?? [],
      x.defaultResponderBotId
    );
    return s.messages.length === 0 && V && V.length > 0 ? { ...s, messages: [...V] } : s;
  }, [
    x.collaborationRoom,
    x.defaultResponderBotId,
    H,
    V
  ]), Be = Rt.defaultResponderBotId ?? x.defaultResponderBotId ?? H.find((s) => s.isDefaultLead)?.botId ?? H[0]?.botId ?? null, Ko = H.find((s) => s.botId === Be) ?? null, q = k.useMemo(
    () => H.filter(
      (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready"
    ),
    [H]
  ), qo = k.useMemo(
    () => Hs({
      roomMode: q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Pe?.runtimeReachable,
      linkedBotCount: q.length
    }),
    [q.length, Pe?.runtimeReachable]
  );
  k.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: G,
      activeProjectRevision: x.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Be,
      linkedStudioBots: q.map((s) => s.botId),
      permissionMode: x.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: be.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    G,
    x.revision,
    o,
    Be,
    q,
    x.permissionMode,
    be
  ]);
  const xe = () => {
    if (e?.discoverStudioBots) {
      ue(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: G
      }).then((s) => {
        fe(s), De(s.discoveredBots), vt(s.probeDurationMs), u.syncDiscoveredStudioBots(s.discoveredBots), J(
          `已完成三信号探测（${Math.round(s.probeDurationMs)}ms）：已绑定 ${s.linkedCount}，可加入 ${s.capableUnboundCount}，无关已折叠 ${s.unrelatedHiddenCount}。`
        );
      }).finally(() => {
        ue(!1);
      });
      return;
    }
    Ye();
  }, Qo = (s, r, g) => {
    const f = H.find((y) => y.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: f,
        projectPath: G,
        action: r,
        attachVideoStudioMcp: g
      }).then((y) => {
        he(null), ne(y.ok ? "success" : "error"), J(y.messageZh), y.ok && xe();
      });
      return;
    }
    De(
      (y) => y.map((j) => {
        if (j.botId !== s) return j;
        const K = r === "bind", P = K && (j.signals.hasVideoStudioMcp || !!g);
        return {
          ...j,
          linkState: K ? P ? "linked_ready" : "needs_mcp_setup" : j.signals.hasVideoStudioMcp || j.signals.installedOvsSkills.length > 0 || j.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...j.signals,
            hasVideoStudioMcp: P,
            explicitProjectBinding: K
          }
        };
      })
    ), he(null), ne("success"), J(
      r === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, _t = () => {
    const s = H.filter(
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
      sourceMode: de,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(b)
    }), g.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: de,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(b)
    }), f;
  }, Tt = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      mt(!0), ee(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(de),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        Ze(s), ht(
          r.length > 0 ? r : _t()
        );
      }).catch((s) => {
        ee(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        mt(!1);
      });
      return;
    }
    I || ht(_t());
  }, Bt = (s) => {
    mo(s), ee(null), Y(null), ut(!0), Tt();
  }, Xo = (s) => {
    if (ee(null), e?.importOrcaGroupToProject) {
      ye(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: G
      }).then((P) => {
        $e(P), We(P.groupName), re("success"), Y(
          P.messageZh ?? `已成功接入并绑定团队「${P.groupName}」。`
        ), P.defaultResponderBotId && u.setDefaultResponderBotId(P.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: P.linkedBotIds
        }), xe();
      }).catch((P) => {
        ee(
          P instanceof Error ? P.message : "接入团队失败"
        );
      }).finally(() => {
        ye(!1);
      });
      return;
    }
    const r = pt.find((P) => P.groupId === s.groupId), g = [
      ...r?.members ?? [],
      ...H.filter((P) => P.origin === "orca_real_bot").map((P) => ({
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
      ee("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const y = f.find((P) => P.botId === s.defaultResponderBotId) ?? f[0], j = s.groupName ?? r?.name ?? "Orca 协作群", K = f.map((P) => P.displayName);
    We(j), y && u.setDefaultResponderBotId(y.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((P) => P.botId)
    }), $e({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: de,
      groupName: j,
      linkedBotIds: f.map((P) => P.botId),
      defaultResponderBotId: y?.botId ?? null,
      memberStatuses: f.map((P, D) => ({
        roleKey: `group-member-${D + 1}`,
        requestedName: P.displayName,
        displayName: P.displayName,
        botId: P.botId,
        state: P.hasVideoStudioMcp || s.attachMissingMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: P.botId === y?.botId,
        hasVideoStudioMcp: P.hasVideoStudioMcp || !!s.attachMissingMcp
      })),
      ...de === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Zt(
          j,
          K,
          G
        )
      } : {},
      messageZh: `已接入团队「${j}」（共 ${f.length} 位成员：${K.join("、")}），默认负责人已设为「${y?.displayName ?? "默认负责人"}」。`
    }), re("success"), Y(
      `已接入团队「${j}」（共 ${f.length} 位成员：${K.join("、")}），默认负责人已设为「${y?.displayName ?? "默认负责人"}」。`
    );
  }, Mt = async (s) => {
    $e(s), Ze(s.modeUsed), We(s.groupName);
    const r = s.memberStatuses.filter(
      (y) => y.state === "ready_linked"
    ).length, g = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || g) {
      Ve(!1), re("success"), Y(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && xe();
      return;
    }
    const b = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (b ? await Ae(b) : !1) ? (Ve(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (re("info"), Y(
      s.targetHintZh ?? s.messageZh ?? Fe
    )) : (re("warning"), Y(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (re("info"), Y(
      s.targetHintZh ?? s.messageZh ?? Fe
    ))) : (Ve(!0), re("warning"), Y(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && xe();
  }, Jo = (s) => {
    if (ee(null), e?.provisionTeamFromTemplate) {
      ye(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: G
      }).then((D) => Mt(D)).catch((D) => {
        ee(
          D instanceof Error ? D.message : "生成建队指令失败"
        );
      }).finally(() => {
        ye(!1);
      });
      return;
    }
    const r = zs(s.templateId);
    if (!r) return;
    const g = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((D) => s.selectedRoleKeys.includes(D.roleKey)) : r.members, b = s.groupName?.trim() || r.defaultGroupName, f = g.map((D, tt) => {
      const Lt = s.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName;
      return {
        roleKey: D.roleKey,
        requestedName: Lt,
        displayName: Lt,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? D.roleKey === s.defaultLeadRoleKey : tt === 0,
        hasVideoStudioMcp: !1
      };
    }), y = g.map((D, tt) => ({
      name: s.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName,
      purpose: D.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? D.roleKey === s.defaultLeadRoleKey : tt === 0
    })), j = Ws({
      groupName: b,
      members: y,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), K = y.map(
      (D) => Ks({
        name: D.name,
        purpose: D.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), P = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: j,
      targetHintZh: Fe,
      offerCommands: K,
      modeUsed: de,
      groupName: b,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...de === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Zt(
          b,
          f.map((D) => D.displayName),
          G
        )
      } : {},
      messageZh: Fe
    };
    Mt(P);
  }, Yo = (s) => {
    if (ee(null), e?.refreshTemplateProvisioningStatus) {
      ye(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: G
      }).then((r) => {
        $e(r), Ze(r.modeUsed);
        const g = r.memberStatuses.filter(
          (b) => b.state === "ready_linked"
        ).length;
        re(g > 0 ? "success" : "info"), Y(
          r.messageZh ?? `已刷新：当前已就绪 ${g} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && xe();
      }).catch((r) => {
        ee(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        ye(!1);
      });
      return;
    }
    re("info"), Y(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, es = (s, r) => {
    const g = async (b) => {
      if (!b.ok) {
        he(b.botPromptText || null), ne("error"), J(b.messageZh);
        return;
      }
      if (b.cardPoppedInOrca === !0) {
        ze(!1), he(null), ne("success"), J(b.messageZh);
        return;
      }
      if (he(b.botPromptText), !await Ae(b.botPromptText)) {
        ze(!0), ne("warning"), J(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (ze(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ne("warning"), J(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ne("info"), J(b.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((b) => g(b)).catch((b) => {
        he(null), ne("error"), J(
          b instanceof Error ? b.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const b = Zs({ name: s, purpose: r }), f = Vs(s);
      g({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: b,
        targetHintZh: f,
        messageZh: f
      });
    } catch (b) {
      he(null), ne("error"), J(
        b instanceof Error ? b.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, At = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: q.map((g) => g.botId)
    }), De(
      (g) => g.map((b) => ({ ...b, isDefaultLead: b.botId === s }))
    );
    const r = H.find((g) => g.botId === s);
    E(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Et = () => {
    if (e?.continueInOrca) {
      e.continueInOrca({ projectPath: G }).then((s) => {
        ft(s.messageZh);
      });
      return;
    }
    ft(
      "未检测到本机 Orca 桌面端。安装 Orca 并配置视频协同插件后即可一键续接原生多 Bot 群聊。"
    );
  }, ts = (s) => {
    if (F(null), s.content.trim().startsWith("/handoff-orca")) {
      Et();
      return;
    }
    const r = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      H
    );
    if (!r.ok) {
      F(r.messageZh);
      return;
    }
    E(r.summaryZh), r.linkedPatchId && se(r.linkedPatchId), e?.sendRoomMessage && q.length > 0 && Pe?.runtimeReachable && e.sendRoomMessage({
      content: s.content,
      attachments: s.attachments,
      sourceCarrier: o
    }).catch(() => {
    });
  }, Ye = () => {
    if (!e?.probeOrcaHost) {
      fe(nt);
      return;
    }
    ue(!0), e.probeOrcaHost().then((s) => {
      fe(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ue(!1);
    });
  }, Nt = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Ye();
    });
  }, et = async () => {
    const s = G ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (Ie(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), Oe(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((g) => {
        u.setGitHubBinding(g);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, os = async () => {
    Le(!0), ve(null);
    try {
      const s = await et();
      if (!s)
        return ve(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return ve(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return ve(He(s)), null;
    } finally {
      Le(!1);
    }
  }, ss = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), Ie(s.filePath), Oe(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, is = () => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, G).then((s) => {
      s.ok && s.filePath && (Ie(s.filePath), Oe(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, as = (s) => {
    yt(!0), F(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), b = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Q["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: g
      };
      u.appendCollaborationMessages([b], H), E(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && se(r.patchIds[0]);
    }).finally(() => {
      yt(!1);
    });
  }, wt = (s, r) => {
    Le(!0), ve(null), la({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: G,
      bindProject: et
    }).then((g) => {
      ve(g.statusMessage);
    }).catch((g) => {
      ve(He(g));
    }).finally(() => {
      Le(!1);
    });
  }, ns = (s) => {
    F(null);
    const r = u.dispatchNaturalLanguageInstruction(s);
    if (!r.ok) {
      F(r.summaryZh);
      return;
    }
    E(r.summaryZh), r.kind === "github_action" && r.githubAction ? (ie(!1), ae(!1), v(!0), wt(r.githubAction, {
      commitMessage: s
    })) : r.patch && se(r.patch.patchId);
  }, $t = (s) => {
    F(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      F(r.error ?? "采纳提案失败");
      return;
    }
    me === s && se(null), E("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Me = (s, r, g) => {
    if (F(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const b = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, f = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: b
      });
      f.ok ? (ge(null), E(
        `已采纳冲突方案（${f.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : F(f.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const b = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (b) {
        if (r.actionType === "cancel")
          u.rejectTimelineEditProposal(b), E("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const y = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          y.ok ? E("已应用时间线提案，可随时按 Cmd+Z 撤销。") : F(y.messageZh);
        } else {
          const y = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          y.ok ? E("已应用时间线提案，可随时按 Cmd+Z 撤销。") : F(y.messageZh);
        }
        return;
      }
      const f = u.getSnapshot().activeExecutionPlan;
      if (f && (!s.planId || f.planId === s.planId)) {
        const y = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, j = u.approveExecutionPlan({
          plan: f,
          action: r.actionType,
          ...g ? { stepOverrides: g } : {},
          ...y !== void 0 ? { raisedRunCostCapUsd: y } : {}
        });
        if (!j.ok) {
          F(j.messageZh);
          return;
        }
        if (j.cancelled) {
          E(j.messageZh);
          return;
        }
        u.executeActivePlanDemo().then((K) => {
          K && E(K.messageZh);
        });
        return;
      }
      if (r.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), E("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), E("已按你的选择处理待决策项。");
    }
  }, Dt = (s, r) => {
    const g = r.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const f = s.options.find((y) => y.actionType === "downgrade_local");
      if (f) {
        Me(s, f);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const f = s.options.find((y) => y.actionType === "cancel");
      if (f) {
        Me(s, f);
        return;
      }
    }
    const b = s.options.find((f) => f.recommended) ?? s.options[0];
    b && (Me(s, b), E(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, Ot = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      F(r.messageZh);
      return;
    }
    F(null), E(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, rs = (s) => {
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
  return /* @__PURE__ */ Z.jsxs(
    "div",
    {
      ref: A,
      className: `workbench-root aio-workbench-root ${L.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      "data-theme": X,
      "data-locale": N,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(L.embedBotChat),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ Z.jsx(
          $i,
          {
            projectName: x.name,
            locale: N,
            carrierMode: o,
            linkedGroupLabel: gt ?? (q.length > 0 ? `Orca 协作群 · ${q.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Ko?.displayName ?? null,
            splitCompareOpen: te,
            pluginProposalsOpen: we,
            orcaConnection: x.orcaConnection,
            orcaHostProbe: Pe,
            activeBotCount: Wo,
            pendingProposalCount: Te.length,
            pendingNeedsMeCount: be.length,
            githubBinding: x.githubBinding,
            orcaPopoverOpen: le,
            githubPopoverOpen: _,
            systemPopoverOpen: w,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              ae(!1), Re(!1), ie((s) => !s);
            },
            onToggleGitHubPopover: () => {
              ae(!1), Re(!1), v((s) => !s);
            },
            onToggleSplitCompare: () => oe((s) => !s),
            onTogglePluginProposals: () => {
              ae(!1), Re((s) => !s);
            },
            onOpenExportModal: () => {
              Eo("otio"), bt(!0);
            },
            onToggleLocale: () => W((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              ie(!1), v(!1), Re(!1), ae((s) => !s);
            }
          }
        ),
        !L.embedBotChat && /* @__PURE__ */ Z.jsx(
          Di,
          {
            open: we,
            locale: N,
            pendingPatches: Te,
            pendingNeedsMeCards: be,
            activeExecutionPlan: M.activeExecutionPlan,
            conflictSessions: St,
            autoApprovePolicy: x.autoApprovePolicy,
            conflictAuditLog: xt,
            rolledBackAuditIds: x.rolledBackAuditIds ?? [],
            activeComparePatchId: te ? Je?.patchId ?? null : null,
            activeCompareCandidateId: te ? _e?.candidateId ?? null : null,
            onClose: () => Re(!1),
            onAcceptPatch: $t,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), me === s && se(null);
            },
            onToggleComparePatch: (s) => {
              ge(null), te && me === s ? oe(!1) : (se(s), oe(!0));
            },
            onSelectNeedsMeOption: Me,
            onFreeformNeedsMeReply: Dt,
            onToggleSplitCompareCandidate: (s, r) => {
              te && _e?.candidateId === s ? (oe(!1), ge(null)) : (se(null), ge({ candidateId: s, patch: r }), oe(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Ot
          }
        ),
        /* @__PURE__ */ Z.jsx(
          Oi,
          {
            open: le,
            locale: N,
            projectName: x.name,
            orcaHostProbe: Pe,
            orcaConnection: x.orcaConnection,
            botPresence: Se,
            boundProjectPath: G,
            probing: Pt,
            onClose: () => ie(!1),
            onRecheckHost: Ye,
            onOpenOrcaApp: Nt,
            onBindAndWatchProject: et,
            onCopyText: Ae
          }
        ),
        /* @__PURE__ */ Z.jsx(
          Li,
          {
            open: _,
            locale: N,
            githubBinding: x.githubBinding,
            boundProjectPath: G,
            busy: Ho,
            statusMessage: Zo,
            onClose: () => v(!1),
            onBindProject: e?.bindAndWatchProjectFile ? os : void 0,
            onRunAction: wt
          }
        ),
        /* @__PURE__ */ Z.jsx(
          ji,
          {
            open: w,
            locale: N,
            revision: x.revision,
            invariantsValid: M.invariants.valid,
            boundProjectPath: G,
            diagnostics: Fo,
            statusNote: Uo,
            onClose: () => ae(!1),
            onOpenProjectFile: e?.openProjectFile ? ss : void 0,
            onSaveProjectFile: e?.saveProjectFile ? is : void 0,
            onOpenModelSettings: () => Ke(!0)
          }
        ),
        /* @__PURE__ */ Z.jsxs(
          "div",
          {
            className: `aio-main-stage ${L.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              L.embedBotChat && /* @__PURE__ */ Z.jsx(
                Fi,
                {
                  locale: N,
                  demoBusy: Oo,
                  demoStatusMessage: Lo,
                  pendingPatches: Te,
                  takeProposals: M.botProposals,
                  activeComparePatchId: te ? Je?.patchId ?? null : null,
                  activeCompareCandidateId: te ? _e?.candidateId ?? null : null,
                  guardrailMessage: jo,
                  permissionMode: x.permissionMode,
                  budgetGuard: x.budgetGuard,
                  costLedger: x.costLedger,
                  activeExecutionPlan: M.activeExecutionPlan,
                  pendingNeedsMeCards: be,
                  conflictSessions: St,
                  autoApprovePolicy: x.autoApprovePolicy,
                  conflictAuditLog: xt,
                  rolledBackAuditIds: x.rolledBackAuditIds,
                  roomTitle: gt,
                  roomMode: q.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Pe?.runtimeReachable,
                  discoveredBots: H,
                  defaultResponderBotId: Be,
                  roomMessages: Rt.messages,
                  harnessManifest: qo,
                  continueInOrcaNote: So,
                  queuedFollowUps: xo,
                  onSetDefaultResponderBotId: At,
                  onOpenManageBotsDrawer: () => dt(!0),
                  onOpenImportOrcaGroupWizard: () => Bt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Bt("create-template"),
                  onContinueInOrca: Et,
                  onSendRoomMessage: ts,
                  onInterruptTurn: (s) => {
                    u.updateCollaborationMessageTurnState(s, "interrupted"), E("已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Co((r) => [...r, s]), E(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: as,
                  onSendInstruction: ns,
                  onAcceptPatch: $t,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), me === s && se(null);
                  },
                  onToggleComparePatch: (s) => {
                    ge(null), te && me === s ? oe(!1) : (se(s), oe(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), E(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const g = x.budgetGuard?.cycleCostCapUsd ?? 20, b = Math.max(g, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: b
                    }), E(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${b.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    F(null);
                    const s = u.runDemoCostApprovalScenario();
                    E(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    F(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    E(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    F(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && E(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Me,
                  onFreeformNeedsMeReply: Dt,
                  onToggleSplitCompareCandidate: (s, r) => {
                    te && _e?.candidateId === s ? (oe(!1), ge(null)) : (se(null), ge({ candidateId: s, patch: r }), oe(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Ot,
                  shotRoutingPreview: Bo,
                  onOpenModelSettings: () => Ke(!0),
                  onTriggerShotRoutingPreview: () => {
                    F(null);
                    const s = u.previewShotModelRouting(!0);
                    Mo(s);
                    const r = s.filter(
                      (b) => b.chosenChannel === "local_motion_graphic_ae"
                    ).length, g = s.reduce(
                      (b, f) => b + f.estimatedCostUsd,
                      0
                    );
                    E(
                      `智能选模完成：${r} 个包装/文字镜头直走本地动效 $0.00，仅 ${s.length - r} 个实拍主镜调用已勾选 fal 模型（预估 $${g.toFixed(2)}）。`
                    );
                  }
                }
              ),
              /* @__PURE__ */ Z.jsx(
                Gi,
                {
                  locale: N,
                  project: x,
                  activeClip: Qe,
                  activeGraph: It,
                  luts: x.luts,
                  playhead: x.playhead,
                  isPlaying: qe,
                  canUndo: M.canUndo,
                  canRedo: M.canRedo,
                  cursorsHidden: kt,
                  splitCompareOpen: te,
                  splitPositionPct: wo,
                  comparePatch: Je,
                  onTogglePlay: () => Do((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => No((s) => !s),
                  onToggleSplitCompare: () => oe((s) => !s),
                  onChangeSplitPosition: $o
                }
              ),
              /* @__PURE__ */ Z.jsx(
                Ui,
                {
                  locale: N,
                  open: ke,
                  project: x,
                  activeClip: Qe,
                  activeGraph: It,
                  luts: x.luts,
                  onToggleOpen: () => pe((s) => !s),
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
                  onUpdateSubtitleCue: (s, r, g) => {
                    u.upsertSubtitleCue(s, r, g);
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ Z.jsx(
          Hi,
          {
            locale: N,
            project: x,
            tracks: x.tracks,
            playhead: x.playhead,
            selectedClipId: x.selectedClipId ?? null,
            botPresence: Se,
            botActions: Vo,
            canUndo: M.canUndo,
            canRedo: M.canRedo,
            lastTimelineError: M.lastTimelineError,
            nowMs: Xe,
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
        /* @__PURE__ */ Z.jsx(
          Zi,
          {
            presence: Se,
            containerRef: A,
            hidden: kt,
            nowMs: Xe
          }
        ),
        /* @__PURE__ */ Z.jsx(
          Vi,
          {
            project: x,
            open: _o,
            initialFormat: Ao,
            manifests: x.exportManifests,
            provider: u.exportProvider,
            onClose: () => bt(!1),
            onPlanExport: rs
          }
        ),
        /* @__PURE__ */ Z.jsx(
          zi,
          {
            open: To,
            locale: N,
            modelPoolConfig: x.modelPoolConfig,
            budgetGuard: x.budgetGuard,
            costLedger: x.costLedger,
            cycleSpentUsd: x.cycleSpentUsd,
            onClose: () => Ke(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              E(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              E(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.listVaultSecrets,
            onUpsertVaultSecret: e?.upsertVaultSecret,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        L.embedBotChat && /* @__PURE__ */ Z.jsx(
          Wi,
          {
            open: ro,
            locale: N,
            discoveredBots: H,
            defaultResponderBotId: Be,
            probeDurationMs: Ro,
            refreshing: Pt,
            statusMessage: co,
            statusTone: lo,
            handoffPromptText: uo,
            autoExpandPrompt: Po,
            onClose: () => dt(!1),
            onRefresh: xe,
            onAuthorizeBot: Qo,
            onSetDefaultLead: At,
            onProposeNewBot: es,
            onCopyPrompt: Ae
          }
        ),
        L.embedBotChat && /* @__PURE__ */ Z.jsx(
          Ki,
          {
            open: po,
            initialTab: ho,
            locale: N,
            provisioningMode: de,
            existingGroups: pt,
            discoveredBots: H,
            loadingGroups: go,
            busy: fo,
            provisioningResult: vo,
            statusMessage: bo,
            statusTone: ko,
            errorMessage: Io,
            autoExpandPrompt: yo,
            onClose: () => ut(!1),
            onRefreshGroups: Tt,
            onImportGroup: Xo,
            onProvisionTemplate: Jo,
            onRefreshTemplateStatus: Yo,
            onCopyGuidedSetup: Ae,
            onOpenOrcaApp: Nt
          }
        )
      ]
    }
  );
}
const ma = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "e1739859643e8ddbdc0895930682454496a82c3a",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: qs
});
function ga(R, e) {
  const o = cs.createRoot(R);
  return o.render(jt.createElement(so, e)), {
    rerender(t) {
      o.render(jt.createElement(so, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  ba as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  ka as ActiveStudioSessionPointerSchema,
  ya as BANNED_TEAM_JARGON_TOKENS,
  Q as BOT_ROLE_DEFAULTS,
  Pa as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  ks as BotActionEventSchema,
  Ia as BotDrivenParameterPatchSchema,
  bs as BotPresenceStateSchema,
  Sa as CollaborationRoomStateSchema,
  xa as DEFAULT_FAL_MODEL_CATALOG,
  Gt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Ps as GitHubBindingStateSchema,
  Ca as GitHubBotActionRequestSchema,
  Zi as MultiBotCursorLayer,
  Ra as NeedsMeDecisionCardSchema,
  Us as ORCA_PLUGIN_INSTALL_COMMAND,
  qs as OVS_CORE_SCHEMA_VERSION,
  _a as OrcaBotServerInfoSchema,
  Ta as OrcaHostProbeResultSchema,
  Ba as OrcaHostProbeResultV2Schema,
  Ma as PRESET_VIDEO_TEAM_TEMPLATES,
  Aa as PluginSidebarCockpitStateSchema,
  je as ProjectDocumentSchema,
  Ea as ProposeNewStudioBotResultSchema,
  Na as StudioBotCapabilityRecordSchema,
  wa as StudioCarrierModeSchema,
  $a as StudioHostCapabilitiesSchema,
  Fe as TEAM_CREATION_HANDOFF_HINT_ZH,
  Da as TeamProvisioningError,
  Oa as TeamProvisioningResultSchema,
  ma as VENDOR_PROVENANCE,
  so as WorkbenchApp,
  ca as WorkbenchStore,
  vs as applyConfirmedBotPatchToProject,
  Cs as applyTimelineEditProposalInProject,
  La as assertSafeCliBotRef,
  Zt as buildGuidedGroupSetupPayload,
  ja as buildMultiBotCollabPrompt,
  Ks as buildSanitizedOfferCommand,
  Zs as buildSingleBotCreationPromptZh,
  Vs as buildSingleBotCreationTargetHintZh,
  Ws as buildTeamCreationBotPromptZh,
  Fa as classifyStudioBotLinkState,
  Ne as createBuiltinLocalPerspectiveBots,
  rt as createDefaultCollaborationRoomState,
  Hs as createDefaultHarnessManifest,
  ds as createInitialProject,
  O as createRationalTime,
  Gs as createStudioHostCapabilities,
  Ce as createTimeRange,
  fs as fromBridgeV1ApplyBotPatch,
  Ga as fromBridgeV1GitHubSyncAction,
  Ss as inspectTimelineForProject,
  wi as isBotPresenceActive,
  ga as mountWorkbenchUi,
  xs as proposeTimelineEditInProject,
  Fs as routeRoomMessage,
  Ua as sanitizeSafeCliBotRef,
  Ms as selectModelForShot,
  Ha as toBridgeV1Snapshot,
  Ft as validateProjectInvariants
};
