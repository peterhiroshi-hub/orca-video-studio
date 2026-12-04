/* Bundled offline from IcestoneTech/video-studio-core@5f052caeb5a9e3919c7d02f8705109caceea3f6b (@ovs/workbench-ui) */
import { r as k, j as U, c as is, R as Ot } from "./react-vendor.js";
import { ag as as, ah as ns, l as je, v as Lt, i as rs, j as cs, ai as ls, aj as ds, f as D, e as Se, ak as us, al as ps, X as K, a4 as hs, am as ms, an as gs, ao as fs, ap as vs, a as bs, aq as ks, ar as Ps, as as Is, at as ys, ae as Ss, a3 as xs, au as Cs, a9 as jt, av as Rs, aw as _s, $ as Ts, ax as Ms, ay as Ft, az as Bs, a0 as As, aA as et, aB as Es, aC as Ns, aD as ws, aE as $s, aF as at, a1 as Ee, aG as tt, aH as Ds, aI as Gt, aJ as Os, a6 as Ls, a2 as js, aK as Fs, aL as Gs, aM as Us, aN as Hs, aO as Zs, aP as Ut, aQ as Fe, O as Vs } from "./core-schema.js";
import { aR as ma, aS as ga, aT as fa, aU as va, aV as ba, aW as ka, ab as Pa, aX as Ia, aY as ya, aZ as Sa, a_ as xa, a$ as Ca, af as Ra, b0 as _a, b1 as Ta, b2 as Ma, b3 as Ba, b4 as Aa, b5 as Ea, b6 as Na, b7 as wa, a7 as $a, b8 as Da, b9 as Oa, ba as La, M as ja } from "./core-schema.js";
import { D as zs, a as Ws, b as Ks, v as qs, d as Qs, f as Xs, s as Js, C as Ys, h as ei, A as ti, B as oi, i as si, j as ii, k as ai, l as oo, m as ni, n as Ht, o as Zt, q as ri, t as Ue, u as Vt, w as zt, x as Wt, y as Kt, z as ci, E as li, F as di, G as ui, H as pi, I as hi, J as mi, T as Ae, K as ot, L as gi, M as qt, O as fi, P as vi, Q as bi, R as ki, S as Pi, U as Ii, V as yi } from "./ovs-engines.js";
import { r as Si, p as xi, b as nt, I as Ci, W as so, B as st, D as Ge, s as Qt, f as io, c as Ri, a as _i, e as Ti, d as Mi, i as Bi, A as Ai, P as Ei, O as Ni, G as wi, S as $i, g as Di, h as Oi, j as Li, k as ji, M as Fi, E as Gi, l as Ui, m as Hi, T as Zi, n as He } from "./workbench-components.js";
const Xt = "ovs.webgpu-compositor", Jt = "ovs.export-interop", Yt = zs.id, rt = {
  serializeProjectToOtio: Js,
  validateOtioDocument: Xs,
  exportProjectToFcpxml: Qs,
  validateFcpxmlDocument: qs,
  createDefaultLocalRenderSpec: Ks,
  planFfmpegRender: Ws
}, Vi = [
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
function eo(R) {
  const e = R.list(), o = e.filter(
    (l) => l.kind === "mcp-external" || l.tier === "external_enhanced"
  ), t = e.filter(
    (l) => l.tier === "builtin_baseline" && !l.isMock
  ), a = Vi.filter(
    (l) => e.some(
      (m) => !m.isMock && m.capabilities.includes(l)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", d = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : ai;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: d,
    coveredCapabilities: a
  };
}
function zi() {
  return {
    manifest: {
      id: Xt,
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
      const R = Date.now(), e = await xi(), o = Math.max(0, Date.now() - R);
      return {
        connectorId: Xt,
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
      return Si(R);
    }
  };
}
function Wi(R = rt) {
  return {
    manifest: {
      id: Jt,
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
        connectorId: Jt,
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
      return nt(e.project, e.format, {
        ...e.options,
        provider: R
      });
    }
  };
}
function Ki(R = {}, e = {}) {
  const o = e.exportProvider ?? rt, t = new Ys(R);
  return t.register(zi()), t.register(Wi(o)), ei(t, e.aiProviders), t.register(new ti(e.aeBridge)), t.register(new oi()), t.register(new si()), t.register(ii()), t;
}
function qi(R, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new oo(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return R.register(e);
}
function Qi(R, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new oo(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return R.register(e);
}
const Xi = "ovs.ae.v1";
function Ji(R) {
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
function Yi(R, e) {
  const o = so.find(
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
function ea(R, e) {
  const o = {};
  for (const t of R.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function ta(R) {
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
function oa(R) {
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
function sa(R) {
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
class ia {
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
  aeHostDiagnostics = Ci;
  aeSelectedTemplateId = so[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = ns(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new as(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? rt, this.connectorRegistry = o.connectorRegistry ?? Ki(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new ni({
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
    return eo(this.connectorRegistry);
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
      invariants: Lt(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: eo(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: ea(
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
      audioQc: ta(e),
      syncQc: oa(e),
      botProposals: sa(e),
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
    const t = rs.parse(e), a = cs.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== a.id),
      a
    ], d = Ht(n, c, {
      clipId: i.selectedClipId ?? void 0
    }), l = d.valid ? Zt(d, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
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
    const o = ri(e), a = [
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
    const t = ls.parse(e), a = ds.parse(o), i = this.getAuthoritativeProject(), n = t.fps, c = Math.max(1, Math.round(n)), d = i.nodeGraphs[0]?.id ?? null, l = st.find(
      (f) => f.id === t.recommendedLutId
    ), m = l && !i.luts.some((f) => f.id === l.id) ? [...i.luts, l] : [...i.luts], p = m.some(
      (f) => f.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, h = i.nodeGraphs.map((f) => ({
      ...f,
      nodes: f.nodes.map(
        (w) => w.kind === "lut_3d" ? { ...w, params: { ...w.params, lutId: p } } : w
      )
    })), y = Ge[0], P = /* @__PURE__ */ new Map();
    for (const f of [...y.assets, ...i.assetReferences ?? []])
      P.set(f.id, f);
    const x = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && P.set(x, {
      id: x,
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
    for (const f of a.targetAssetIds)
      P.has(f) || P.set(f, {
        id: f,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${f})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${f}.png`],
        framingAnchor: "product_hero"
      });
    const T = [...P.values()], $ = /* @__PURE__ */ new Map();
    for (const f of i.consistencyLocks ?? [])
      $.set(f.id, f);
    for (const f of a.targetAssetIds) {
      const w = `lock_brand_${f}`;
      $.set(w, {
        id: w,
        assetId: f,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && $.set(`lock_${x}`, {
      id: `lock_${x}`,
      assetId: x,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const H = [...$.values()], G = Vt({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), M = [
      ...(i.voiceProfiles ?? []).filter((f) => f.id !== G.id),
      G
    ], O = Ue(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const A = t.shots.map((f) => {
      const w = Math.max(1, Math.round(f.durationSec * c)), Ne = {
        id: `clip_rep_${f.shotIndex + 1}`,
        name: `${String(f.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${f.framing} (${f.cameraMotion})`,
        sourceRange: Se(
          D(0, n),
          D(w, n)
        ),
        timelineStart: D(u, n),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${f.shotIndex + 1}.mov`,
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
          framing: f.framing,
          cameraMotion: f.cameraMotion,
          visualSummary: f.visualSummary,
          cutOnBeat: f.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += w, Ne;
    }), B = Math.max(
      c,
      u > 0 ? u : Math.round(t.durationSec * c)
    ), Z = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), N = [];
    let z = 0;
    for (let f = 0; f < B; f += Z)
      N.push({
        id: `beat_rep_${z + 1}`,
        time: D(f, n),
        strength: z % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(z / 4),
        beatIndex: z % 4,
        isDownbeat: z % 4 === 0
      }), z += 1;
    let q = 0;
    const ae = t.shots.map((f) => {
      const w = Math.max(1, Math.round(f.durationSec * c)), te = {
        id: `cue_rep_${f.shotIndex + 1}`,
        range: Se(
          D(q, n),
          D(w, n)
        ),
        text: f.onScreenText ?? f.voiceoverLine ?? f.visualSummary
      };
      return q += w, te;
    }), be = i.tracks.map((f) => {
      if (f.id === "trk_v1" && A.length > 0)
        return { ...f, clips: A };
      if (f.kind === "audio" && f.clips.length > 0) {
        const w = f.clips[0];
        return {
          ...f,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...w,
              timelineStart: D(0, n),
              sourceRange: Se(
                D(0, n),
                D(B, n)
              ),
              beatMarkers: N
            }
          ]
        };
      }
      if (f.kind === "subtitle" && f.clips.length > 0 && ae.length > 0) {
        const w = f.clips[0];
        return {
          ...f,
          clips: [
            {
              ...w,
              timelineStart: D(0, n),
              sourceRange: Se(
                D(0, n),
                D(B, n)
              ),
              subtitleCues: ae
            }
          ]
        };
      }
      return f;
    }), ue = Ht(T, H, {
      clipId: A[0]?.id
    }), ne = ue.valid ? Zt(ue, { tier: "builtin_baseline" }) : null, ee = this.allocateNextRevision(), _ = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: ee,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: m,
      nodeGraphs: h,
      tracks: be,
      selectedClipId: A[0]?.id ?? i.selectedClipId,
      playhead: D(0, n),
      assetReferences: T,
      consistencyLocks: H,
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
      apply: () => _
    }), this.publishedRevision = ee, this.lastCompiledReferencePack = ne, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ne,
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
    }), h = Vt({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), y = [
      ...(o.voiceProfiles ?? []).filter((_) => _.id !== h.id),
      h
    ], P = Ue(a, {
      sampleRateHz: 48e3
    }), x = e.lutId ?? o.luts[0]?.id ?? null, T = x !== null ? st.find((_) => _.id === x) : void 0, $ = T && !o.luts.some((_) => _.id === T.id) ? [...o.luts, T] : [...o.luts], H = x !== null && $.some((_) => _.id === x) ? o.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (f) => f.kind === "lut_3d" ? { ...f, params: { ...f.params, lutId: x } } : f
      )
    })) : o.nodeGraphs, G = o.settings.fps, M = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), O = Qt(M, n, 48e3), u = zt({
      samples: O,
      sampleRateHz: 48e3,
      fps: G
    }), A = o.tracks.map((_) => {
      if (_.kind !== "audio" || _.locked || _.clips.length === 0)
        return _;
      const f = _.clips[0];
      return {
        ..._,
        clips: [
          {
            ...f,
            beatMarkers: [...u.markers]
          },
          ..._.clips.slice(1)
        ]
      };
    }), B = e.creativeBrief.trim() || o.name;
    let Z = {
      ...o,
      luts: $,
      nodeGraphs: H,
      tracks: A,
      assetReferences: l,
      consistencyLocks: m,
      voiceProfiles: y,
      audioMixSpec: {
        ...P,
        ducking: {
          ...P.ducking,
          dialogueTrackIds: [...P.ducking.dialogueTrackIds],
          bgmTrackIds: [...P.ducking.bgmTrackIds]
        }
      }
    };
    const N = Z.tracks.find((_) => _.kind === "video");
    let z = 0;
    N && !N.locked && N.clips.length > 0 && (z = Wt(Z, {
      trackId: N.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(G))
    }).cuts.length, Z = Kt(Z, {
      trackId: N.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(G)),
      tier: p.tier
    }));
    const q = Z.tracks.find((_) => _.kind === "subtitle"), ae = Z.tracks.find((_) => _.kind === "audio");
    if (q && !q.locked && q.clips[0] && ae?.clips[0]) {
      const _ = B.split(/[.!?。\n]+/).map((w) => w.trim()).filter((w) => w.length > 0), f = ci({
        scriptLines: _.length > 0 ? _ : [B],
        audioDurationSec: M,
        fps: G,
        videoTrackId: N?.id ?? "trk_v1",
        videoClipId: N?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ae.id,
        audioClipId: ae.clips[0].id
      });
      f.ok && (Z = li(Z, {
        trackId: q.id,
        clipId: q.clips[0].id,
        alignment: f
      }));
    }
    const be = this.allocateNextRevision(), ue = {
      ...Z,
      revision: be
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${a} LUFS)`,
      apply: () => ue
    }), this.publishedRevision = be, this.lastCompiledReferencePack = p.pack;
    const ne = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || n),
      snappedCuts: z,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = ne, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const ee = Lt(ue);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: ne,
      targetLufs: a,
      voiceProfileId: h.id,
      invariantsValid: ee.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${z} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((M) => M.kind === "video"), n = o.tracks.filter((M) => M.kind === "audio"), c = n[0], d = n.find((M) => M.locked), l = n.reduce(
      (M, O) => M + O.clips.reduce((u, A) => u + A.beatMarkers.length, 0),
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
    const m = !!c?.clips.some((M) => M.beatMarkers.length > 0);
    let p = o, h = l, y = a, P = 0;
    if (!m || e.redetect) {
      const M = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), O = Qt(M, a, 48e3), u = zt({
        samples: O,
        sampleRateHz: 48e3,
        fps: t
      });
      h = u.markers.length, y = Math.round(u.estimatedBpm || a), P = Number(u.elapsedMs.toFixed(2)), p = {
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
    const x = p.tracks.find((M) => M.kind === "video");
    let T = 0;
    x && !x.locked && x.clips.length > 0 && (T = Wt(p, {
      trackId: x.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Kt(p, {
      trackId: x.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const $ = this.allocateNextRevision(), H = {
      ...p,
      revision: $
    };
    this.history.execute({
      label: `Snap ${T} cuts to ${y} BPM beats`,
      apply: () => H
    }), this.publishedRevision = $;
    const G = {
      detectedBeats: h,
      estimatedBpm: y,
      snappedCuts: T,
      elapsedMs: P,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = G, this.lastTimelineError = null, this.emit(), G;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = io(o);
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
      apply: (y) => ({
        ...y,
        revision: h,
        assetReferences: i,
        consistencyLocks: n,
        tracks: y.tracks.map((P) => ({
          ...P,
          clips: P.clips.map(
            (x) => x.id !== t.id ? x : {
              ...x,
              takes: [...x.takes, p]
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
    const o = qi(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Qi(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[Yt];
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((h) => h.clips.some((y) => y.id === i))?.id ?? a.tracks.find((h) => h.kind === "video")?.id, d = await new di({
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
      const y = `take_${h.variant.id}`;
      if (m[h.variant.id] = {
        isMock: h.isMock,
        takeId: y,
        ...h.resolution ? {
          resolution: `${h.resolution.width}x${h.resolution.height}`
        } : {},
        durationSeconds: d.batch.durationSeconds,
        fallbackUsed: h.fallbackUsed
      }, h.variant.status === "succeeded" && i) {
        const P = ui(h, d.batch, {
          takeId: y
        });
        l.push(
          pi({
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
        tracks: i && l.length > 0 ? h.tracks.map((y) => ({
          ...y,
          clips: y.clips.map(
            (P) => P.id !== i ? P : {
              ...P,
              takes: [...P.takes, ...l]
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
    return hi({
      template: e,
      hostDiscovery: Ji(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? Yi(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Yt,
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
    const o = this.getAuthoritativeProject(), t = mi({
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
                aeBridgeSchemaVersion: Xi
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
      if (c instanceof Ae)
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
    const o = D(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => ot(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => ot(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => ot(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => gi(t, e, o)
    );
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => qt(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => qt(i, e, D(a, t))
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
        const a = t.settings.fps, i = t.tracks.find((P) => P.id === e);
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
        let c = Math.max(0, Math.round(o.atFrame)), d = t;
        if (o.mode === "append") {
          let P = 0;
          for (const x of i.clips)
            P = Math.max(
              P,
              x.timelineStart.value + x.sourceRange.duration.value
            );
          c = P;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((x) => {
          const T = x.timelineStart.value, $ = T + x.sourceRange.duration.value;
          return T < c + n && $ > c;
        }) && (d = {
          ...t,
          tracks: t.tracks.map(
            (x) => x.id !== e ? x : {
              ...x,
              clips: x.clips.map((T) => T.timelineStart.value + T.sourceRange.duration.value > c ? {
                ...T,
                timelineStart: D(
                  T.timelineStart.value + n,
                  a
                )
              } : T)
            }
          )
        });
        const l = /* @__PURE__ */ new Set();
        for (const P of d.tracks)
          for (const x of P.clips) l.add(x.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, h = 2;
        for (; l.has(p); )
          p = `${m}_${h}`, h += 1;
        const y = {
          id: p,
          name: o.label,
          sourceRange: Se(
            D(0, a),
            D(n, a)
          ),
          timelineStart: D(c, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: Se(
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
        return fi(d, e, y);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => vi(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => bi(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => ki(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Pi(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => Ii(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => yi(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = us.parse(t), n = this.history.current.nodeGraphs.find((l) => l.id === e), c = n?.nodes.find(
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
    const l = t !== null && !n.luts.some((p) => p.id === t) ? st.find((p) => p.id === t) : void 0;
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
              (y) => y.id === o && y.kind === "lut_3d" ? {
                ...y,
                params: { lutId: t, intensity: i }
              } : y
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
    return nt(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = Ri(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = nt(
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
    const o = this.getAuthoritativeProject(), t = ps(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", d = K[c], l = {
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
        const y = (h.pendingBotPatches ?? []).filter(
          (T) => T.patchId !== i.patchId
        ), P = (h.botPresence ?? []).filter(
          (T) => T.botId !== m.botId
        ), x = (h.botActions ?? []).slice(-49);
        return {
          ...h,
          revision: p,
          updatedAt: n,
          pendingBotPatches: [...y, i],
          botPresence: [...P, m],
          botActions: [...x, l],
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
      (y) => y.patchId === e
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
      n = hs(o, i, {
        timestamp: a
      });
    } catch (y) {
      const P = y instanceof Error ? y.message : String(y);
      return this.lastTimelineError = P, this.emit(), { ok: !1, error: P };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", d = K[c], l = {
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
        (y) => y.botId === t.authorBotId ? {
          ...y,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : y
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
      (c) => ms.parse(c)
    ), a = o ? gs.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, a = fs.parse({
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
    const o = vs.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((P) => P.kind === "video")?.clips ?? [], d = c[1]?.id ?? c[0]?.id ?? "clip_hero", l = c[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: K["director-bot"].displayNameZh,
        colorHex: K["director-bot"].colorHex,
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
        displayNameZh: K["visual-grade-bot"].displayNameZh,
        colorHex: K["visual-grade-bot"].colorHex,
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
        displayNameZh: K["audio-beat-bot"].displayNameZh,
        colorHex: K["audio-beat-bot"].colorHex,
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
        displayNameZh: K["edit-export-bot"].displayNameZh,
        colorHex: K["edit-export-bot"].colorHex,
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
    ], h = this.allocateNextRevision(), y = [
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
        updatedAt: n,
        botPresence: m,
        botActions: [...(P.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: y
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: y.map((P) => P.patchId),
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
      schemaVersion: bs,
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
      const y = t.tracks.find((T) => T.id === h.id);
      if (!y) return h;
      const P = new Set(h.clips.map((T) => T.id)), x = y.clips.filter(
        (T) => !P.has(T.id)
      );
      return x.length === 0 ? h : {
        ...h,
        clips: [...h.clips, ...x]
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
    return ks(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Ps(o, e);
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
    }, i = Is(t, {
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
    const o = ys.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    const o = this.getAuthoritativeProject(), t = Ss.parse({
      ...o.budgetGuard ?? xs,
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
    const o = this.getAuthoritativeProject(), t = Cs.parse({
      ...o.modelPoolConfig ?? jt,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? jt;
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
      (i) => Rs({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = _s.parse({
      ...o.autoApprovePolicy ?? Ts,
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
    const o = this.getAuthoritativeProject(), t = Ms(o, e);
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
    const o = this.getAuthoritativeProject(), t = Ft(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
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
                (y) => y.planId !== e.plan.planId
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
            (y) => y.planId !== e.plan.planId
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
    }, d = Ft(n, {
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
    const o = this.activeExecutionPlan, t = this.getAuthoritativeProject(), a = await Bs(t, o, {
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
            As(m.costLedger)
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
        fingerprintSha256: et({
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
        fingerprintSha256: et({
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
        fingerprintSha256: et({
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
    ), i = a && e.length === 1 ? Es(t, a, e[0], o) : Ns(t, e, o), n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = {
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
    const o = this.getAuthoritativeProject(), t = ws(o, e);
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
    const o = this.getAuthoritativeProject(), t = $s(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : at(
      e.length > 0 ? e : Ee(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? at(
      Ee(t.defaultResponderBotId),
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
    i === "orca_linked_group" ? (!c || !e.some((p) => p.botId === c)) && (c = a.find((p) => p.isDefaultLead)?.botId ?? a[0]?.botId ?? null) : (!c || !Ee().some((p) => p.botId === c)) && (c = "director-bot");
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
    const t = e.map((d) => tt.parse(d)), a = this.getCollaborationRoom(o), i = {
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
    const t = o.length > 0 ? o : Ee(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = this.getCollaborationRoom(t), i = Ds(a, t, {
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
    const n = (/* @__PURE__ */ new Date()).toISOString(), c = e.sourceCarrier ?? "desktop-standalone", d = `msg_u_${Gt(`${a.messages.length}:${e.content}:${n}`).slice(0, 10)}`, l = tt.parse({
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
    }), m = i.routedToBotIds[0], h = t.find((u) => u.botId === m)?.displayName ?? "分镜导演", y = Date.now();
    let P, x = "", T = "ovs.timeline.inspect", $ = "已完成当前工程时间线与参数检查";
    if (i.slashCommand === "/plan") {
      const u = this.runDemoCostApprovalScenario();
      T = "ovs_plan_execution", $ = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}`, x = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${u.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else if (i.slashCommand === "/route-models") {
      const u = this.previewShotModelRouting(!0), A = u.filter(
        (B) => B.chosenChannel === "local_motion_graphic_ae"
      ).length;
      T = "ovs_select_shot_model", $ = `${A} 镜走本地动效 $0.00，${u.length - A} 镜走已选云端模型`, x = `智能镜头选模完成：${A} 个文字/包装镜头直走本地动效 $0.00，${u.length - A} 个实拍主镜匹配已勾选云端模型。`;
    } else {
      const u = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), A = i.slashCommand === "/grade" ? u || "把画面调暖一点" : i.slashCommand === "/beat-snap" ? u || "副歌重拍再卡紧一点" : u || "优化当前片段节奏与画面表现", B = this.dispatchNaturalLanguageInstruction(A);
      P = B.patch?.patchId, T = B.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", $ = B.summaryZh, x = B.summaryZh;
    }
    const H = Math.max(4, Date.now() - y), G = `msg_b_${Gt(`${d}:${m}:${n}`).slice(0, 10)}`, M = (e.attachments?.length ?? 0) + i.extractedFilePaths.length, O = tt.parse({
      messageId: G,
      senderType: "bot",
      senderId: m,
      senderName: h,
      content: x,
      mentions: [],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: c,
      ...P ? { linkedProposalId: P } : {},
      turnTrace: {
        turnId: `turn_${G}`,
        state: "done",
        thinkingSummary: i.routingKind === "explicit_mention" ? `已按 @点名路由至「${h}」（默认负责人保持不变）${M > 0 ? `，读取 ${M} 个附加素材` : ""}。` : i.isOfflineBuiltin ? `当前为内置本地视角（0-MCP 离线模式），由「${h}」生成提案供你确认${M > 0 ? `，已关联 ${M} 个本地文件` : ""}。` : `已路由至默认负责人「${h}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${G}`,
            toolName: T,
            argsPreview: JSON.stringify({
              routing: i.routingKind,
              attachments: M,
              slashCommand: i.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: $
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([l, O], t), {
      ok: !0,
      statusCode: 200,
      userMessage: l,
      replyMessage: O,
      routedToBotIds: i.routedToBotIds,
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      summaryZh: x,
      ...P ? { linkedPatchId: P } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return _i(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ti(e, this.getAuthoritativeProject());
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
async function aa(R) {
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
const it = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Ls,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function to({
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
  initialProvisioningMode: y = "safe_bridge_guided",
  initialExistingGroups: P,
  initialPluginProposalsPopoverOpen: x = !1,
  initialOrcaHostProbe: T = null,
  initialDiscoveredBots: $ = null,
  initialRoomMessages: H,
  initialTheme: G = "dark",
  botClockNowMs: M
} = {}) {
  const O = k.useMemo(
    () => Os(o),
    [o]
  ), u = k.useMemo(
    () => R ?? new ia(),
    [R]
  ), A = k.useRef(null), [B, Z] = k.useState(
    () => u.getSnapshot()
  ), [N, z] = k.useState(t), [q, ae] = k.useState(G), [be, ue] = k.useState(
    n
  ), [ne, ee] = k.useState(
    c
  ), [_, f] = k.useState(
    d
  ), [w, te] = k.useState(!1), [Ne, xe] = k.useState(
    x
  ), [ao, ct] = k.useState(
    m
  ), [no, oe] = k.useState(null), [ro, re] = k.useState("info"), [co, pe] = k.useState(null), [lo, lt] = k.useState(
    p
  ), [uo, po] = k.useState(h), [ce, Ze] = k.useState(y), [dt, ut] = k.useState(() => P ?? []), [ho, pt] = k.useState(!1), [mo, ke] = k.useState(!1), [go, we] = k.useState(null), [fo, se] = k.useState(null), [vo, le] = k.useState("info"), [bo, ie] = k.useState(null), [ht, Ve] = k.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [ko, mt] = k.useState(null), [Po, Io] = k.useState([]), [V, $e] = k.useState(
    () => $ && $.length > 0 ? $ : Ee(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [yo, gt] = k.useState(
    void 0
  ), [So, ft] = k.useState(
    a
  ), [xo, ze] = k.useState(
    i
  ), [Co, Ro] = k.useState(null), [_o, To] = k.useState("otio"), [vt, Mo] = k.useState(!1), [Q, X] = k.useState(
    l
  ), [Bo, Ao] = k.useState(50), [he, J] = k.useState(null), [Ce, me] = k.useState(null), [We, Eo] = k.useState(!1), [No, bt] = k.useState(!1), [wo, E] = k.useState(null), [$o, j] = k.useState(null), [Pe, ge] = k.useState(
    T
  ), [kt, de] = k.useState(!1), [F, Ie] = k.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Do, Oo] = k.useState(null), [Lo, De] = k.useState(null), [jo, Oe] = k.useState(!1), [Fo, fe] = k.useState(
    null
  );
  k.useEffect(() => (Z(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    Z(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && Ie((g) => g === r ? g : r);
  })), [u]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((v) => {
      u.mergeExternalProjectDocument(v);
    }), g = e.subscribeProjectFileChanges?.((v) => {
      v.filePath && Ie(v.filePath), v.project ? (u.mergeExternalProjectDocument(v.project), De(`已同步外部更新：${v.filePath.split(/[/\\]/).pop()}`)) : v.error && u.setOrcaConnection({
        liveSyncPhase: v.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: v.error
      });
    }), b = e.onThemeChange((v) => {
      ae(v);
    });
    return e.discoverStudioBots && !$ ? (de(!0), e.discoverStudioBots({ activeProjectPath: F }).then((v) => {
      s && (ge(v), $e(v.discoveredBots), gt(v.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: v.runtimeReachable,
        connectedBotNames: v.discoveredBots.filter((I) => I.origin === "orca_real_bot" && I.linkState === "linked_ready").map((I) => I.botId)
      }), u.syncDiscoveredStudioBots(v.discoveredBots));
    }).catch(() => {
      s && ge(it);
    }).finally(() => {
      s && de(!1);
    })) : e.probeOrcaHost && !T && (de(!0), e.probeOrcaHost().then((v) => {
      s && (ge(v), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: v.runtimeReachable
      }));
    }).catch(() => {
      s && ge(it);
    }).finally(() => {
      s && de(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((v) => {
      s && (Oo(v), v.boundProjectPath && Ie(v.boundProjectPath));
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
    if (!We) return;
    const s = B.project.settings.fps, r = Mi(B.project, 15), g = setInterval(() => {
      const b = u.getSnapshot().project.playhead.value, v = b + 2 >= r ? 0 : b + 2;
      u.scrubPlayhead(D(v, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(g);
  }, [We, B.project.settings.fps, u]);
  const { project: S } = B, Ke = io(S), Pt = S.nodeGraphs.find((s) => s.id === Ke?.nodeGraphId) ?? S.nodeGraphs[0] ?? null, Re = S.pendingBotPatches ?? [], ve = S.pendingNeedsMeCards ?? [], It = S.conflictSessions ?? [], yt = S.conflictAuditLog ?? [], ye = S.botPresence ?? [], Go = S.botActions ?? [], [Uo, St] = k.useState(
    () => M ?? Date.now()
  ), qe = M ?? Uo;
  k.useEffect(() => {
    if (M !== void 0 || ye.length === 0) return;
    St(Date.now());
    const s = setInterval(() => {
      St(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [M, ye]);
  const Ho = ye.filter(
    (s) => Bi(s, qe)
  ).length, Qe = Ce?.patch ?? (he ? Re.find((s) => s.patchId === he) : Re.find((s) => !!s.gradeParams)) ?? null;
  k.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of ve)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, ve]);
  const xt = k.useMemo(() => {
    const s = S.collaborationRoom ?? at(
      V,
      H ?? [],
      S.defaultResponderBotId
    );
    return s.messages.length === 0 && H && H.length > 0 ? { ...s, messages: [...H] } : s;
  }, [
    S.collaborationRoom,
    S.defaultResponderBotId,
    V,
    H
  ]), _e = xt.defaultResponderBotId ?? S.defaultResponderBotId ?? V.find((s) => s.isDefaultLead)?.botId ?? V[0]?.botId ?? null, Zo = V.find((s) => s.botId === _e) ?? null, W = k.useMemo(
    () => V.filter(
      (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready"
    ),
    [V]
  ), Vo = k.useMemo(
    () => js({
      roomMode: W.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Pe?.runtimeReachable,
      linkedBotCount: W.length
    }),
    [W.length, Pe?.runtimeReachable]
  );
  k.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: F,
      activeProjectRevision: S.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: _e,
      linkedStudioBots: W.map((s) => s.botId),
      permissionMode: S.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: ve.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    F,
    S.revision,
    o,
    _e,
    W,
    S.permissionMode,
    ve
  ]);
  const Te = () => {
    if (e?.discoverStudioBots) {
      de(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: F
      }).then((s) => {
        ge(s), $e(s.discoveredBots), gt(s.probeDurationMs), u.syncDiscoveredStudioBots(s.discoveredBots), oe(
          `已完成三信号探测（${Math.round(s.probeDurationMs)}ms）：已绑定 ${s.linkedCount}，可加入 ${s.capableUnboundCount}，无关已折叠 ${s.unrelatedHiddenCount}。`
        );
      }).finally(() => {
        de(!1);
      });
      return;
    }
    Xe();
  }, zo = (s, r, g) => {
    const v = V.find((I) => I.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: v,
        projectPath: F,
        action: r,
        attachVideoStudioMcp: g
      }).then((I) => {
        pe(null), re(I.ok ? "success" : "error"), oe(I.messageZh), I.ok && Te();
      });
      return;
    }
    $e(
      (I) => I.map((C) => {
        if (C.botId !== s) return C;
        const Y = r === "bind", Le = Y && (C.signals.hasVideoStudioMcp || !!g);
        return {
          ...C,
          linkState: Y ? Le ? "linked_ready" : "needs_mcp_setup" : C.signals.hasVideoStudioMcp || C.signals.installedOvsSkills.length > 0 || C.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...C.signals,
            hasVideoStudioMcp: Le,
            explicitProjectBinding: Y
          }
        };
      })
    ), pe(null), re("success"), oe(
      r === "bind" ? `已将「${v}」加入当前工程协作绑定。` : `已将「${v}」移出当前工程协作绑定。`
    );
  }, Ct = () => {
    const s = V.filter(
      (I) => I.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((I) => I.linkState !== "unrelated_hidden"), g = s.filter((I) => I.linkState === "unrelated_hidden"), b = (I) => ({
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
    }), v = [];
    return r.length > 0 && v.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      sourceMode: ce,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(b)
    }), g.length > 0 && v.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      sourceMode: ce,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(b)
    }), v;
  }, Rt = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      pt(!0), ie(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ce),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        Ze(s), ut(
          r.length > 0 ? r : Ct()
        );
      }).catch((s) => {
        ie(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        pt(!1);
      });
      return;
    }
    P || ut(Ct());
  }, _t = (s) => {
    po(s), ie(null), se(null), lt(!0), Rt();
  }, Wo = (s) => {
    if (ie(null), e?.importOrcaGroupToProject) {
      ke(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: F
      }).then((C) => {
        we(C), Ve(C.groupName), le("success"), se(
          C.messageZh ?? `已成功接入并绑定团队「${C.groupName}」。`
        ), C.defaultResponderBotId && u.setDefaultResponderBotId(C.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: C.linkedBotIds
        }), Te();
      }).catch((C) => {
        ie(
          C instanceof Error ? C.message : "接入团队失败"
        );
      }).finally(() => {
        ke(!1);
      });
      return;
    }
    const r = dt.find((C) => C.groupId === s.groupId), g = r?.members ?? [], b = g.find((C) => C.botId === s.defaultResponderBotId) ?? g[0], v = s.groupName ?? r?.name ?? "Orca 协作群", I = g.map((C) => C.displayName);
    Ve(v), b && u.setDefaultResponderBotId(b.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: g.map((C) => C.botId)
    }), we({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ce,
      groupName: v,
      linkedBotIds: g.map((C) => C.botId),
      defaultResponderBotId: b?.botId ?? null,
      memberStatuses: g.map((C, Y) => ({
        roleKey: `group-member-${Y + 1}`,
        requestedName: C.displayName,
        displayName: C.displayName,
        botId: C.botId,
        state: C.hasVideoStudioMcp || s.attachMissingMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: C.botId === b?.botId,
        hasVideoStudioMcp: C.hasVideoStudioMcp || !!s.attachMissingMcp
      })),
      ...ce === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ut(
          v,
          I,
          F
        )
      } : {},
      messageZh: `已接入团队「${v}」（共 ${g.length} 位成员：${I.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    }), le("success"), se(
      `已接入团队「${v}」（共 ${g.length} 位成员：${I.join("、")}），默认负责人已设为「${b?.displayName ?? "默认负责人"}」。`
    );
  }, Tt = async (s) => {
    we(s), Ze(s.modeUsed), Ve(s.groupName);
    const r = s.memberStatuses.filter(
      (b) => b.state === "ready_linked"
    ).length, g = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    s.botPromptText && !g && await Be(s.botPromptText), s.cardPoppedInOrca === !0 || g ? (le("success"), se(
      s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
    )) : e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (le("info"), se(
      s.targetHintZh ?? s.messageZh ?? Fe
    )) : (le("warning"), se(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (le("info"), se(
      s.targetHintZh ?? s.messageZh ?? Fe
    )), s.linkedBotIds.length > 0 && Te();
  }, Ko = (s) => {
    if (ie(null), e?.provisionTeamFromTemplate) {
      ke(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: F
      }).then((L) => Tt(L)).catch((L) => {
        ie(
          L instanceof Error ? L.message : "生成建队指令失败"
        );
      }).finally(() => {
        ke(!1);
      });
      return;
    }
    const r = Us(s.templateId);
    if (!r) return;
    const g = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((L) => s.selectedRoleKeys.includes(L.roleKey)) : r.members, b = s.groupName?.trim() || r.defaultGroupName, v = g.map((L, Ye) => {
      const Dt = s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName;
      return {
        roleKey: L.roleKey,
        requestedName: Dt,
        displayName: Dt,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : Ye === 0,
        hasVideoStudioMcp: !1
      };
    }), I = g.map((L, Ye) => ({
      name: s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName,
      purpose: L.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : Ye === 0
    })), C = Hs({
      groupName: b,
      members: I,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), Y = I.map(
      (L) => Zs({
        name: L.name,
        purpose: L.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), Le = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: C,
      targetHintZh: Fe,
      offerCommands: Y,
      modeUsed: ce,
      groupName: b,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: v,
      ...ce === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ut(
          b,
          v.map((L) => L.displayName),
          F
        )
      } : {},
      messageZh: Fe
    };
    Tt(Le);
  }, qo = (s) => {
    if (ie(null), e?.refreshTemplateProvisioningStatus) {
      ke(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: F
      }).then((r) => {
        we(r), Ze(r.modeUsed);
        const g = r.memberStatuses.filter(
          (b) => b.state === "ready_linked"
        ).length;
        le(g > 0 ? "success" : "info"), se(
          r.messageZh ?? `已刷新：当前已就绪 ${g} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Te();
      }).catch((r) => {
        ie(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        ke(!1);
      });
      return;
    }
    le("info"), se(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Qo = (s, r) => {
    const g = async (b) => {
      if (!b.ok) {
        pe(b.botPromptText || null), re("error"), oe(b.messageZh);
        return;
      }
      if (b.cardPoppedInOrca === !0) {
        pe(null), re("success"), oe(b.messageZh);
        return;
      }
      if (pe(b.botPromptText), await Be(b.botPromptText), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        re("warning"), oe(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      re("info"), oe(b.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((b) => g(b)).catch((b) => {
        pe(null), re("error"), oe(
          b instanceof Error ? b.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const b = Fs({ name: s, purpose: r }), v = Gs(s);
      g({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: b,
        targetHintZh: v,
        messageZh: v
      });
    } catch (b) {
      pe(null), re("error"), oe(
        b instanceof Error ? b.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Mt = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: W.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: W.map((g) => g.botId)
    }), $e(
      (g) => g.map((b) => ({ ...b, isDefaultLead: b.botId === s }))
    );
    const r = V.find((g) => g.botId === s);
    E(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Bt = () => {
    if (e?.continueInOrca) {
      e.continueInOrca({ projectPath: F }).then((s) => {
        mt(s.messageZh);
      });
      return;
    }
    mt(
      "未检测到本机 Orca 桌面端。安装 Orca 并配置视频协同插件后即可一键续接原生多 Bot 群聊。"
    );
  }, Xo = (s) => {
    if (j(null), s.content.trim().startsWith("/handoff-orca")) {
      Bt();
      return;
    }
    const r = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      V
    );
    if (!r.ok) {
      j(r.messageZh);
      return;
    }
    E(r.summaryZh), r.linkedPatchId && J(r.linkedPatchId), e?.sendRoomMessage && W.length > 0 && Pe?.runtimeReachable && e.sendRoomMessage({
      content: s.content,
      attachments: s.attachments,
      sourceCarrier: o
    }).catch(() => {
    });
  }, Xe = () => {
    if (!e?.probeOrcaHost) {
      ge(it);
      return;
    }
    de(!0), e.probeOrcaHost().then((s) => {
      ge(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      de(!1);
    });
  }, At = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Xe();
    });
  }, Je = async () => {
    const s = F ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (Ie(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), De(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((g) => {
        u.setGitHubBinding(g);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, Jo = async () => {
    Oe(!0), fe(null);
    try {
      const s = await Je();
      if (!s)
        return fe(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return fe(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return fe(He(s)), null;
    } finally {
      Oe(!1);
    }
  }, Yo = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), Ie(s.filePath), De(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, es = () => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, F).then((s) => {
      s.ok && s.filePath && (Ie(s.filePath), De(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, ts = (s) => {
    bt(!0), j(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), b = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: K["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: g
      };
      u.appendCollaborationMessages([b], V), E(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && J(r.patchIds[0]);
    }).finally(() => {
      bt(!1);
    });
  }, Et = (s, r) => {
    Oe(!0), fe(null), aa({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: F,
      bindProject: Je
    }).then((g) => {
      fe(g.statusMessage);
    }).catch((g) => {
      fe(He(g));
    }).finally(() => {
      Oe(!1);
    });
  }, os = (s) => {
    j(null);
    const r = u.dispatchNaturalLanguageInstruction(s);
    if (!r.ok) {
      j(r.summaryZh);
      return;
    }
    E(r.summaryZh), r.kind === "github_action" && r.githubAction ? (ee(!1), te(!1), f(!0), Et(r.githubAction, {
      commitMessage: s
    })) : r.patch && J(r.patch.patchId);
  }, Nt = (s) => {
    j(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      j(r.error ?? "采纳提案失败");
      return;
    }
    he === s && J(null), E("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Me = (s, r, g) => {
    if (j(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const b = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, v = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: b
      });
      v.ok ? (me(null), E(
        `已采纳冲突方案（${v.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : j(v.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const b = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (b) {
        if (r.actionType === "cancel")
          u.rejectTimelineEditProposal(b), E("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const I = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          I.ok ? E("已应用时间线提案，可随时按 Cmd+Z 撤销。") : j(I.messageZh);
        } else {
          const I = u.applyTimelineEditProposal(b, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          I.ok ? E("已应用时间线提案，可随时按 Cmd+Z 撤销。") : j(I.messageZh);
        }
        return;
      }
      const v = u.getSnapshot().activeExecutionPlan;
      if (v && (!s.planId || v.planId === s.planId)) {
        const I = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, C = u.approveExecutionPlan({
          plan: v,
          action: r.actionType,
          ...g ? { stepOverrides: g } : {},
          ...I !== void 0 ? { raisedRunCostCapUsd: I } : {}
        });
        if (!C.ok) {
          j(C.messageZh);
          return;
        }
        if (C.cancelled) {
          E(C.messageZh);
          return;
        }
        u.executeActivePlanDemo().then((Y) => {
          Y && E(Y.messageZh);
        });
        return;
      }
      if (r.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), E("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), E("已按你的选择处理待决策项。");
    }
  }, wt = (s, r) => {
    const g = r.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const v = s.options.find((I) => I.actionType === "downgrade_local");
      if (v) {
        Me(s, v);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const v = s.options.find((I) => I.actionType === "cancel");
      if (v) {
        Me(s, v);
        return;
      }
    }
    const b = s.options.find((v) => v.recommended) ?? s.options[0];
    b && (Me(s, b), E(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, $t = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      j(r.messageZh);
      return;
    }
    j(null), E(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, ss = (s) => {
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
  }, Be = async (s) => {
    if (e?.copyToClipboard)
      return await e.copyToClipboard(s);
    try {
      if (typeof navigator < "u" && navigator.clipboard?.writeText)
        return await navigator.clipboard.writeText(s), !0;
    } catch {
    }
    return !1;
  };
  return /* @__PURE__ */ U.jsxs(
    "div",
    {
      ref: A,
      className: `workbench-root aio-workbench-root ${O.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      "data-theme": q,
      "data-locale": N,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(O.embedBotChat),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ U.jsx(
          Ai,
          {
            projectName: S.name,
            locale: N,
            carrierMode: o,
            linkedGroupLabel: ht ?? (W.length > 0 ? `Orca 协作群 · ${W.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Zo?.displayName ?? null,
            splitCompareOpen: Q,
            pluginProposalsOpen: Ne,
            orcaConnection: S.orcaConnection,
            orcaHostProbe: Pe,
            activeBotCount: Ho,
            pendingProposalCount: Re.length,
            pendingNeedsMeCount: ve.length,
            githubBinding: S.githubBinding,
            orcaPopoverOpen: ne,
            githubPopoverOpen: _,
            systemPopoverOpen: w,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              te(!1), xe(!1), ee((s) => !s);
            },
            onToggleGitHubPopover: () => {
              te(!1), xe(!1), f((s) => !s);
            },
            onToggleSplitCompare: () => X((s) => !s),
            onTogglePluginProposals: () => {
              te(!1), xe((s) => !s);
            },
            onOpenExportModal: () => {
              To("otio"), ft(!0);
            },
            onToggleLocale: () => z((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              ee(!1), f(!1), xe(!1), te((s) => !s);
            }
          }
        ),
        !O.embedBotChat && /* @__PURE__ */ U.jsx(
          Ei,
          {
            open: Ne,
            locale: N,
            pendingPatches: Re,
            pendingNeedsMeCards: ve,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: It,
            autoApprovePolicy: S.autoApprovePolicy,
            conflictAuditLog: yt,
            rolledBackAuditIds: S.rolledBackAuditIds ?? [],
            activeComparePatchId: Q ? Qe?.patchId ?? null : null,
            activeCompareCandidateId: Q ? Ce?.candidateId ?? null : null,
            onClose: () => xe(!1),
            onAcceptPatch: Nt,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), he === s && J(null);
            },
            onToggleComparePatch: (s) => {
              me(null), Q && he === s ? X(!1) : (J(s), X(!0));
            },
            onSelectNeedsMeOption: Me,
            onFreeformNeedsMeReply: wt,
            onToggleSplitCompareCandidate: (s, r) => {
              Q && Ce?.candidateId === s ? (X(!1), me(null)) : (J(null), me({ candidateId: s, patch: r }), X(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: $t
          }
        ),
        /* @__PURE__ */ U.jsx(
          Ni,
          {
            open: ne,
            locale: N,
            projectName: S.name,
            orcaHostProbe: Pe,
            orcaConnection: S.orcaConnection,
            botPresence: ye,
            boundProjectPath: F,
            probing: kt,
            onClose: () => ee(!1),
            onRecheckHost: Xe,
            onOpenOrcaApp: At,
            onBindAndWatchProject: Je,
            onCopyText: Be
          }
        ),
        /* @__PURE__ */ U.jsx(
          wi,
          {
            open: _,
            locale: N,
            githubBinding: S.githubBinding,
            boundProjectPath: F,
            busy: jo,
            statusMessage: Fo,
            onClose: () => f(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Jo : void 0,
            onRunAction: Et
          }
        ),
        /* @__PURE__ */ U.jsx(
          $i,
          {
            open: w,
            locale: N,
            revision: S.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: F,
            diagnostics: Do,
            statusNote: Lo,
            onClose: () => te(!1),
            onOpenProjectFile: e?.openProjectFile ? Yo : void 0,
            onSaveProjectFile: e?.saveProjectFile ? es : void 0,
            onOpenModelSettings: () => ze(!0)
          }
        ),
        /* @__PURE__ */ U.jsxs(
          "div",
          {
            className: `aio-main-stage ${O.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              O.embedBotChat && /* @__PURE__ */ U.jsx(
                Di,
                {
                  locale: N,
                  demoBusy: No,
                  demoStatusMessage: wo,
                  pendingPatches: Re,
                  takeProposals: B.botProposals,
                  activeComparePatchId: Q ? Qe?.patchId ?? null : null,
                  activeCompareCandidateId: Q ? Ce?.candidateId ?? null : null,
                  guardrailMessage: $o,
                  permissionMode: S.permissionMode,
                  budgetGuard: S.budgetGuard,
                  costLedger: S.costLedger,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: ve,
                  conflictSessions: It,
                  autoApprovePolicy: S.autoApprovePolicy,
                  conflictAuditLog: yt,
                  rolledBackAuditIds: S.rolledBackAuditIds,
                  roomTitle: ht,
                  roomMode: W.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Pe?.runtimeReachable,
                  discoveredBots: V,
                  defaultResponderBotId: _e,
                  roomMessages: xt.messages,
                  harnessManifest: Vo,
                  continueInOrcaNote: ko,
                  queuedFollowUps: Po,
                  onSetDefaultResponderBotId: Mt,
                  onOpenManageBotsDrawer: () => ct(!0),
                  onOpenImportOrcaGroupWizard: () => _t("import-group"),
                  onOpenCreateTeamTemplateWizard: () => _t("create-template"),
                  onContinueInOrca: Bt,
                  onSendRoomMessage: Xo,
                  onInterruptTurn: (s) => {
                    u.updateCollaborationMessageTurnState(s, "interrupted"), E("已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Io((r) => [...r, s]), E(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: ts,
                  onSendInstruction: os,
                  onAcceptPatch: Nt,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), he === s && J(null);
                  },
                  onToggleComparePatch: (s) => {
                    me(null), Q && he === s ? X(!1) : (J(s), X(!0));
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
                    const g = S.budgetGuard?.cycleCostCapUsd ?? 20, b = Math.max(g, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: b
                    }), E(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${b.toFixed(2)}。`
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
                  onSelectNeedsMeOption: Me,
                  onFreeformNeedsMeReply: wt,
                  onToggleSplitCompareCandidate: (s, r) => {
                    Q && Ce?.candidateId === s ? (X(!1), me(null)) : (J(null), me({ candidateId: s, patch: r }), X(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: $t,
                  shotRoutingPreview: Co,
                  onOpenModelSettings: () => ze(!0),
                  onTriggerShotRoutingPreview: () => {
                    j(null);
                    const s = u.previewShotModelRouting(!0);
                    Ro(s);
                    const r = s.filter(
                      (b) => b.chosenChannel === "local_motion_graphic_ae"
                    ).length, g = s.reduce(
                      (b, v) => b + v.estimatedCostUsd,
                      0
                    );
                    E(
                      `智能选模完成：${r} 个包装/文字镜头直走本地动效 $0.00，仅 ${s.length - r} 个实拍主镜调用已勾选 fal 模型（预估 $${g.toFixed(2)}）。`
                    );
                  }
                }
              ),
              /* @__PURE__ */ U.jsx(
                Oi,
                {
                  locale: N,
                  project: S,
                  activeClip: Ke,
                  activeGraph: Pt,
                  luts: S.luts,
                  playhead: S.playhead,
                  isPlaying: We,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: vt,
                  splitCompareOpen: Q,
                  splitPositionPct: Bo,
                  comparePatch: Qe,
                  onTogglePlay: () => Eo((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => Mo((s) => !s),
                  onToggleSplitCompare: () => X((s) => !s),
                  onChangeSplitPosition: Ao
                }
              ),
              /* @__PURE__ */ U.jsx(
                Li,
                {
                  locale: N,
                  open: be,
                  project: S,
                  activeClip: Ke,
                  activeGraph: Pt,
                  luts: S.luts,
                  onToggleOpen: () => ue((s) => !s),
                  onUpdateColorGrade: (s, r, g) => u.updateColorGrade(s, r, g),
                  onUpdateLut3d: (s, r, g, b) => u.updateLut3d(s, r, g, b),
                  onUpdateAudioMix: (s, r, g) => {
                    const b = S.tracks.filter((v) => v.kind === "audio").map((v) => v.id);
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
        /* @__PURE__ */ U.jsx(
          ji,
          {
            locale: N,
            project: S,
            tracks: S.tracks,
            playhead: S.playhead,
            selectedClipId: S.selectedClipId ?? null,
            botPresence: ye,
            botActions: Go,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: qe,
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
        /* @__PURE__ */ U.jsx(
          Fi,
          {
            presence: ye,
            containerRef: A,
            hidden: vt,
            nowMs: qe
          }
        ),
        /* @__PURE__ */ U.jsx(
          Gi,
          {
            project: S,
            open: So,
            initialFormat: _o,
            manifests: S.exportManifests,
            provider: u.exportProvider,
            onClose: () => ft(!1),
            onPlanExport: ss
          }
        ),
        /* @__PURE__ */ U.jsx(
          Ui,
          {
            open: xo,
            locale: N,
            modelPoolConfig: S.modelPoolConfig,
            budgetGuard: S.budgetGuard,
            costLedger: S.costLedger,
            cycleSpentUsd: S.cycleSpentUsd,
            onClose: () => ze(!1),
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
        O.embedBotChat && /* @__PURE__ */ U.jsx(
          Hi,
          {
            open: ao,
            locale: N,
            discoveredBots: V,
            defaultResponderBotId: _e,
            probeDurationMs: yo,
            refreshing: kt,
            statusMessage: no,
            statusTone: ro,
            handoffPromptText: co,
            onClose: () => ct(!1),
            onRefresh: Te,
            onAuthorizeBot: zo,
            onSetDefaultLead: Mt,
            onProposeNewBot: Qo,
            onCopyPrompt: (s) => {
              Be(s);
            }
          }
        ),
        O.embedBotChat && /* @__PURE__ */ U.jsx(
          Zi,
          {
            open: lo,
            initialTab: uo,
            locale: N,
            provisioningMode: ce,
            existingGroups: dt,
            loadingGroups: ho,
            busy: mo,
            provisioningResult: go,
            statusMessage: fo,
            statusTone: vo,
            errorMessage: bo,
            onClose: () => lt(!1),
            onRefreshGroups: Rt,
            onImportGroup: Wo,
            onProvisionTemplate: Ko,
            onRefreshTemplateStatus: qo,
            onCopyGuidedSetup: (s) => {
              Be(s);
            },
            onOpenOrcaApp: At
          }
        )
      ]
    }
  );
}
const da = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "5f052caeb5a9e3919c7d02f8705109caceea3f6b",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Vs
});
function ua(R, e) {
  const o = is.createRoot(R);
  return o.render(Ot.createElement(to, e)), {
    rerender(t) {
      o.render(Ot.createElement(to, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  ma as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  ga as ActiveStudioSessionPointerSchema,
  fa as BANNED_TEAM_JARGON_TOKENS,
  K as BOT_ROLE_DEFAULTS,
  va as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  gs as BotActionEventSchema,
  ba as BotDrivenParameterPatchSchema,
  ms as BotPresenceStateSchema,
  ka as CollaborationRoomStateSchema,
  Pa as DEFAULT_FAL_MODEL_CATALOG,
  jt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  vs as GitHubBindingStateSchema,
  Ia as GitHubBotActionRequestSchema,
  Fi as MultiBotCursorLayer,
  ya as NeedsMeDecisionCardSchema,
  Ls as ORCA_PLUGIN_INSTALL_COMMAND,
  Vs as OVS_CORE_SCHEMA_VERSION,
  Sa as OrcaBotServerInfoSchema,
  xa as OrcaHostProbeResultSchema,
  Ca as OrcaHostProbeResultV2Schema,
  Ra as PRESET_VIDEO_TEAM_TEMPLATES,
  _a as PluginSidebarCockpitStateSchema,
  je as ProjectDocumentSchema,
  Ta as ProposeNewStudioBotResultSchema,
  Ma as StudioBotCapabilityRecordSchema,
  Ba as StudioCarrierModeSchema,
  Aa as StudioHostCapabilitiesSchema,
  Fe as TEAM_CREATION_HANDOFF_HINT_ZH,
  Ea as TeamProvisioningError,
  Na as TeamProvisioningResultSchema,
  da as VENDOR_PROVENANCE,
  to as WorkbenchApp,
  ia as WorkbenchStore,
  hs as applyConfirmedBotPatchToProject,
  Is as applyTimelineEditProposalInProject,
  wa as assertSafeCliBotRef,
  Ut as buildGuidedGroupSetupPayload,
  $a as buildMultiBotCollabPrompt,
  Zs as buildSanitizedOfferCommand,
  Fs as buildSingleBotCreationPromptZh,
  Gs as buildSingleBotCreationTargetHintZh,
  Hs as buildTeamCreationBotPromptZh,
  Da as classifyStudioBotLinkState,
  Ee as createBuiltinLocalPerspectiveBots,
  at as createDefaultCollaborationRoomState,
  js as createDefaultHarnessManifest,
  ns as createInitialProject,
  D as createRationalTime,
  Os as createStudioHostCapabilities,
  Se as createTimeRange,
  ps as fromBridgeV1ApplyBotPatch,
  Oa as fromBridgeV1GitHubSyncAction,
  ks as inspectTimelineForProject,
  Bi as isBotPresenceActive,
  ua as mountWorkbenchUi,
  Ps as proposeTimelineEditInProject,
  Ds as routeRoomMessage,
  La as sanitizeSafeCliBotRef,
  Rs as selectModelForShot,
  ja as toBridgeV1Snapshot,
  Lt as validateProjectInvariants
};
