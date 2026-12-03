/* Bundled offline from IcestoneTech/video-studio-core@45521d541461d5b34e5fecf29535517a748455d9 (@ovs/workbench-ui) */
import { r as y, j as L, c as go, R as lt } from "./react-vendor.js";
import { af as fo, ag as vo, l as Se, v as dt, i as bo, j as ko, ah as Po, ai as Io, f as w, e as pe, aj as yo, ak as xo, X as Y, a4 as So, al as Co, am as Ro, an as _o, ao as Mo, a as To, ap as Bo, aq as Ao, ar as Eo, as as wo, ae as $o, a3 as No, at as Do, a9 as ut, au as Oo, av as jo, $ as Lo, aw as Fo, ax as pt, ay as Uo, a0 as Go, az as De, aA as Ho, aB as Zo, aC as Vo, aD as zo, aE as Ue, a1 as Pe, aF as Oe, aG as Wo, aH as ht, aI as Ko, a6 as qo, a2 as Qo, O as Xo } from "./core-schema.js";
import { aJ as ki, aK as Pi, aL as Ii, aM as yi, aN as xi, ab as Si, aO as Ci, aP as Ri, aQ as _i, aR as Mi, aS as Ti, aT as Bi, aU as Ai, aV as Ei, a7 as wi, aW as $i, aX as Ni, M as Di } from "./core-schema.js";
import { D as Jo, a as Yo, b as es, v as ts, d as os, f as ss, s as is, C as ns, h as as, A as rs, B as cs, i as ls, j as ds, k as us, l as _t, m as ps, n as mt, o as gt, q as hs, t as Re, u as ft, w as vt, x as bt, y as kt, z as ms, E as gs, F as fs, G as vs, H as bs, I as ks, J as Ps, T as ke, K as je, L as Is, M as Pt, O as ys, P as xs, Q as Ss, R as Cs, S as Rs, U as _s, V as Ms } from "./ovs-engines.js";
import { r as Ts, p as Bs, b as Ge, I as As, W as Mt, B as Le, D as Ce, s as It, f as Tt, c as Es, a as ws, e as $s, d as Ns, i as Ds, A as Os, P as js, O as Ls, G as Fs, S as Us, g as Gs, h as Hs, j as Zs, k as Vs, M as zs, E as Ws, l as Ks, m as qs, n as _e } from "./workbench-components.js";
const yt = "ovs.webgpu-compositor", xt = "ovs.export-interop", St = Jo.id, He = {
  serializeProjectToOtio: is,
  validateOtioDocument: ss,
  exportProjectToFcpxml: os,
  validateFcpxmlDocument: ts,
  createDefaultLocalRenderSpec: es,
  planFfmpegRender: Yo
}, Qs = [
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
function Ct(S) {
  const e = S.list(), o = e.filter(
    (c) => c.kind === "mcp-external" || c.tier === "external_enhanced"
  ), t = e.filter(
    (c) => c.tier === "builtin_baseline" && !c.isMock
  ), n = Qs.filter(
    (c) => e.some(
      (h) => !h.isMock && h.capabilities.includes(c)
    )
  ), i = o.length, a = i > 0 ? "external_enhanced" : "builtin_ready", r = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : us;
  return {
    mode: a,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: r,
    notice: l,
    coveredCapabilities: n
  };
}
function Xs() {
  return {
    manifest: {
      id: yt,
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
      const S = Date.now(), e = await Bs(), o = Math.max(0, Date.now() - S);
      return {
        connectorId: yt,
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
      return Ts(S);
    }
  };
}
function Js(S = He) {
  return {
    manifest: {
      id: xt,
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
        connectorId: xt,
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
      return Ge(e.project, e.format, {
        ...e.options,
        provider: S
      });
    }
  };
}
function Ys(S = {}, e = {}) {
  const o = e.exportProvider ?? He, t = new ns(S);
  return t.register(Xs()), t.register(Js(o)), as(t, e.aiProviders), t.register(new rs(e.aeBridge)), t.register(new cs()), t.register(new ls()), t.register(ds()), t;
}
function ei(S, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new _t(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return S.register(e);
}
function ti(S, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new _t(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return S.register(e);
}
const oi = "ovs.ae.v1";
function si(S) {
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
function ii(S, e) {
  const o = Mt.find(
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
function ni(S, e) {
  const o = {};
  for (const t of S.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function ai(S) {
  const e = S.audioMixSpec ?? Re(-14), o = S.voiceProfiles?.[0] ?? null;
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
function ri(S) {
  const e = S.settings.fps, o = S.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), n = S.avSyncAnchors ?? [], i = n.filter((l) => l.kind === "beat_cut"), a = S.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((c) => c.subtitleCues)), r = n.reduce((l, c) => {
    const h = c.provenance?.measuredDriftMs ?? 0;
    return h > l ? h : l;
  }, 0);
  return {
    fps: e,
    sampleRateHz: o,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(r.toFixed(2)),
    withinOneFrame: r <= t,
    beatLockedCutCount: i.length,
    alignedCueCount: a.length
  };
}
function ci(S) {
  const e = [];
  for (const o of S.tracks)
    if (o.kind === "video")
      for (const t of o.clips)
        for (const n of t.takes)
          n.status === "candidate" && e.push({
            id: `prop_${t.id}_${n.id}`,
            actor: "orca-plugin",
            clipId: t.id,
            takeId: n.id,
            label: n.label,
            summary: `Candidate take (${n.providerId}) ready for human promotion on ${t.name}`,
            status: "pending"
          });
  return e;
}
class li {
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
  aeHostDiagnostics = As;
  aeSelectedTemplateId = Mt[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = vo(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new fo(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? He, this.connectorRegistry = o.connectorRegistry ?? Ys(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new ps({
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
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((n) => n.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return Ct(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = Se.parse(e), t = o.revision > this.publishedRevision ? o.revision : this.allocateNextRevision(), n = {
      ...o,
      revision: t
    };
    this.history.execute({
      label: `Sync external project revision ${t}`,
      apply: () => n
    }), this.publishedRevision = t, this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }, this.lastTimelineError = null, this.emit();
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), o = this.history.getUndoLabels(), t = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: o[o.length - 1] ?? null,
      invariants: dt(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Ct(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: ni(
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
      audioQc: ai(e),
      syncQc: ri(e),
      botProposals: ci(e),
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
    const t = bo.parse(e), n = ko.parse(o), i = this.getAuthoritativeProject(), a = [
      ...(i.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], r = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== n.id),
      n
    ], l = mt(a, r, {
      clipId: i.selectedClipId ?? void 0
    }), c = l.valid ? gt(l, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${n.scope})`,
      apply: (u) => ({
        ...u,
        revision: h,
        assetReferences: a,
        consistencyLocks: r
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = c, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: c };
  }
  upsertVoiceProfile(e) {
    const o = hs(e), n = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((a) => a.id !== o.id),
      o
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${o.displayName}`,
      apply: (a) => ({
        ...a,
        revision: i,
        voiceProfiles: n
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), o;
  }
  updateAudioMixSpec(e = -14, o = {}) {
    const t = Re(e, o), n = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${t.targetLufs} LUFS`,
      apply: (i) => ({
        ...i,
        revision: n,
        audioMixSpec: {
          ...t,
          ducking: {
            ...t.ducking,
            dialogueTrackIds: [...t.ducking.dialogueTrackIds],
            bgmTrackIds: [...t.ducking.bgmTrackIds]
          }
        }
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit();
  }
  /**
   * Loads a validated `ReferenceVideoBreakdown` + `BrandReplicationBrief`
   * (`PRD-OVS-12 v1.3.1` §4.8.2) onto the project in a single atomic Undo/Redo
   * step: populates locked V1 shots, BPM beat markers, aligned captions,
   * brand asset locks, voice profile, recommended LUT, and `-14/-16 LUFS` mix spec.
   */
  loadReferenceVideoBreakdown(e, o) {
    const t = Po.parse(e), n = Io.parse(o), i = this.getAuthoritativeProject(), a = t.fps, r = Math.max(1, Math.round(a)), l = i.nodeGraphs[0]?.id ?? null, c = Le.find(
      (g) => g.id === t.recommendedLutId
    ), h = c && !i.luts.some((g) => g.id === c.id) ? [...i.luts, c] : [...i.luts], u = h.some(
      (g) => g.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, p = i.nodeGraphs.map((g) => ({
      ...g,
      nodes: g.nodes.map(
        (E) => E.kind === "lut_3d" ? { ...E, params: { ...E.params, lutId: u } } : E
      )
    })), k = Ce[0], b = /* @__PURE__ */ new Map();
    for (const g of [...k.assets, ...i.assetReferences ?? []])
      b.set(g.id, g);
    const I = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && b.set(I, {
      id: I,
      kind: "brand_palette",
      name: `${n.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${t.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${n.targetBrandName} brand look`,
        `${t.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...t.dominantPaletteHex]
    });
    for (const g of n.targetAssetIds)
      b.has(g) || b.set(g, {
        id: g,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${g})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${g}.png`],
        framingAnchor: "product_hero"
      });
    const R = [...b.values()], B = /* @__PURE__ */ new Map();
    for (const g of i.consistencyLocks ?? [])
      B.set(g.id, g);
    for (const g of n.targetAssetIds) {
      const E = `lock_brand_${g}`;
      B.set(E, {
        id: E,
        assetId: g,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && B.set(`lock_${I}`, {
      id: `lock_${I}`,
      assetId: I,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const m = [...B.values()], D = ft({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), _ = [
      ...(i.voiceProfiles ?? []).filter((g) => g.id !== D.id),
      D
    ], j = Re(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let x = 0;
    const T = t.shots.map((g) => {
      const E = Math.max(1, Math.round(g.durationSec * r)), Me = {
        id: `clip_rep_${g.shotIndex + 1}`,
        name: `${String(g.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${g.framing} (${g.cameraMotion})`,
        sourceRange: pe(
          w(0, a),
          w(E, a)
        ),
        timelineStart: w(x, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${g.shotIndex + 1}.mov`,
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
          framing: g.framing,
          cameraMotion: g.cameraMotion,
          visualSummary: g.visualSummary,
          cutOnBeat: g.cutOnBeat,
          breakdownId: t.id
        }
      };
      return x += E, Me;
    }), O = Math.max(
      r,
      x > 0 ? x : Math.round(t.durationSec * r)
    ), F = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * r)
    ), U = [];
    let G = 0;
    for (let g = 0; g < O; g += F)
      U.push({
        id: `beat_rep_${G + 1}`,
        time: w(g, a),
        strength: G % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(G / 4),
        beatIndex: G % 4,
        isDownbeat: G % 4 === 0
      }), G += 1;
    let Z = 0;
    const V = t.shots.map((g) => {
      const E = Math.max(1, Math.round(g.durationSec * r)), he = {
        id: `cue_rep_${g.shotIndex + 1}`,
        range: pe(
          w(Z, a),
          w(E, a)
        ),
        text: g.onScreenText ?? g.voiceoverLine ?? g.visualSummary
      };
      return Z += E, he;
    }), oe = i.tracks.map((g) => {
      if (g.id === "trk_v1" && T.length > 0)
        return { ...g, clips: T };
      if (g.kind === "audio" && g.clips.length > 0) {
        const E = g.clips[0];
        return {
          ...g,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...E,
              timelineStart: w(0, a),
              sourceRange: pe(
                w(0, a),
                w(O, a)
              ),
              beatMarkers: U
            }
          ]
        };
      }
      if (g.kind === "subtitle" && g.clips.length > 0 && V.length > 0) {
        const E = g.clips[0];
        return {
          ...g,
          clips: [
            {
              ...E,
              timelineStart: w(0, a),
              sourceRange: pe(
                w(0, a),
                w(O, a)
              ),
              subtitleCues: V
            }
          ]
        };
      }
      return g;
    }), q = mt(R, m, {
      clipId: T[0]?.id
    }), ee = q.valid ? gt(q, { tier: "builtin_baseline" }) : null, z = this.allocateNextRevision(), C = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: z,
      settings: {
        ...i.settings,
        fps: a
      },
      luts: h,
      nodeGraphs: p,
      tracks: oe,
      selectedClipId: T[0]?.id ?? i.selectedClipId,
      playhead: w(0, a),
      assetReferences: R,
      consistencyLocks: m,
      voiceProfiles: _,
      audioMixSpec: {
        ...j,
        ducking: {
          ...j.ducking,
          dialogueTrackIds: [...j.ducking.dialogueTrackIds],
          bgmTrackIds: [...j.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: n
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${n.targetBrandName})`,
      apply: () => C
    }), this.publishedRevision = z, this.lastCompiledReferencePack = ee, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ee,
      shotCount: T.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = Ce.find((C) => C.id === e.assetPackId) ?? Ce[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, r = /* @__PURE__ */ new Map();
    for (const C of [...t.assets, ...o.assetReferences ?? []])
      r.set(C.id, C);
    const l = /* @__PURE__ */ new Map();
    for (const C of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(C.id, C);
    const c = [...r.values()], h = [...l.values()], u = await this.consistencyEngine.compile({
      assets: c,
      locks: h,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), p = ft({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), k = [
      ...(o.voiceProfiles ?? []).filter((C) => C.id !== p.id),
      p
    ], b = Re(n, {
      sampleRateHz: 48e3
    }), I = e.lutId ?? o.luts[0]?.id ?? null, R = I !== null ? Le.find((C) => C.id === I) : void 0, B = R && !o.luts.some((C) => C.id === R.id) ? [...o.luts, R] : [...o.luts], m = I !== null && B.some((C) => C.id === I) ? o.nodeGraphs.map((C) => ({
      ...C,
      nodes: C.nodes.map(
        (g) => g.kind === "lut_3d" ? { ...g, params: { ...g.params, lutId: I } } : g
      )
    })) : o.nodeGraphs, D = o.settings.fps, _ = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), j = It(_, a, 48e3), x = vt({
      samples: j,
      sampleRateHz: 48e3,
      fps: D
    }), T = o.tracks.map((C) => {
      if (C.kind !== "audio" || C.locked || C.clips.length === 0)
        return C;
      const g = C.clips[0];
      return {
        ...C,
        clips: [
          {
            ...g,
            beatMarkers: [...x.markers]
          },
          ...C.clips.slice(1)
        ]
      };
    }), O = e.creativeBrief.trim() || o.name;
    let F = {
      ...o,
      luts: B,
      nodeGraphs: m,
      tracks: T,
      assetReferences: c,
      consistencyLocks: h,
      voiceProfiles: k,
      audioMixSpec: {
        ...b,
        ducking: {
          ...b.ducking,
          dialogueTrackIds: [...b.ducking.dialogueTrackIds],
          bgmTrackIds: [...b.ducking.bgmTrackIds]
        }
      }
    };
    const U = F.tracks.find((C) => C.kind === "video");
    let G = 0;
    U && !U.locked && U.clips.length > 0 && (G = bt(F, {
      trackId: U.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(D))
    }).cuts.length, F = kt(F, {
      trackId: U.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(D)),
      tier: u.tier
    }));
    const Z = F.tracks.find((C) => C.kind === "subtitle"), V = F.tracks.find((C) => C.kind === "audio");
    if (Z && !Z.locked && Z.clips[0] && V?.clips[0]) {
      const C = O.split(/[.!?。\n]+/).map((E) => E.trim()).filter((E) => E.length > 0), g = ms({
        scriptLines: C.length > 0 ? C : [O],
        audioDurationSec: _,
        fps: D,
        videoTrackId: U?.id ?? "trk_v1",
        videoClipId: U?.clips[0]?.id ?? "clip_hook",
        audioTrackId: V.id,
        audioClipId: V.clips[0].id
      });
      g.ok && (F = gs(F, {
        trackId: Z.id,
        clipId: Z.clips[0].id,
        alignment: g
      }));
    }
    const oe = this.allocateNextRevision(), q = {
      ...F,
      revision: oe
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${n} LUFS)`,
      apply: () => q
    }), this.publishedRevision = oe, this.lastCompiledReferencePack = u.pack;
    const ee = {
      detectedBeats: x.markers.length,
      estimatedBpm: Math.round(x.estimatedBpm || a),
      snappedCuts: G,
      elapsedMs: Number(x.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = ee, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const z = dt(q);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: ee,
      targetLufs: n,
      voiceProfileId: p.id,
      invariantsValid: z.valid,
      message: `Rough-cut ready via ${u.tier} (${x.markers.length} beats, ${G} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((_) => _.kind === "video"), a = o.tracks.filter((_) => _.kind === "audio"), r = a[0], l = a.find((_) => _.locked), c = a.reduce(
      (_, j) => _ + j.clips.reduce((x, T) => x + T.beatMarkers.length, 0),
      0
    );
    if (i?.locked || l)
      return this.lastTimelineError = i?.locked && l ? `视频轨「${i.name}」与音频轨「${l.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${l.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: c,
        estimatedBpm: n,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const h = !!r?.clips.some((_) => _.beatMarkers.length > 0);
    let u = o, p = c, k = n, b = 0;
    if (!h || e.redetect) {
      const _ = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), j = It(_, n, 48e3), x = vt({
        samples: j,
        sampleRateHz: 48e3,
        fps: t
      });
      p = x.markers.length, k = Math.round(x.estimatedBpm || n), b = Number(x.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map((T) => {
          if (T.kind !== "audio" || T.locked || T.clips.length === 0)
            return T;
          const O = T.clips[0];
          return {
            ...T,
            clips: [
              { ...O, beatMarkers: [...x.markers] },
              ...T.clips.slice(1)
            ]
          };
        })
      };
    }
    const I = u.tracks.find((_) => _.kind === "video");
    let R = 0;
    I && !I.locked && I.clips.length > 0 && (R = bt(u, {
      trackId: I.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = kt(u, {
      trackId: I.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), m = {
      ...u,
      revision: B
    };
    this.history.execute({
      label: `Snap ${R} cuts to ${k} BPM beats`,
      apply: () => m
    }), this.publishedRevision = B;
    const D = {
      detectedBeats: p,
      estimatedBpm: k,
      snappedCuts: R,
      elapsedMs: b,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = D, this.lastTimelineError = null, this.emit(), D;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = Tt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = Ce[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], r = await this.consistencyEngine.compile({
      assets: i,
      locks: a,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), l = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), c = r.pack.promptConstraintBlock ? `${l}
${r.pack.promptConstraintBlock}` : l, h = `take_locked_${t.id}_${this.publishedRevision + 1}`, u = {
      id: h,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${r.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${h}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: c,
      seed: r.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (k) => ({
        ...k,
        revision: p,
        assetReferences: i,
        consistencyLocks: a,
        tracks: k.tracks.map((b) => ({
          ...b,
          clips: b.clips.map(
            (I) => I.id !== t.id ? I : {
              ...I,
              takes: [...I.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = p, this.lastCompiledReferencePack = r.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: h,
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
    const o = ei(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = ti(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[St];
    if (t) {
      const n = t.diagnostics.hostStatus, i = t.diagnostics.platform, a = t.diagnostics.version, r = t.diagnostics.aerenderPath, l = t.diagnostics.remoteNodeHealthy, c = n === "ready" || n === "not_installed" || n === "binary_not_executable" || n === "unsupported_platform" ? n : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: c,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof a == "string" ? a : null,
        aerenderPath: typeof r == "string" ? r : null,
        remoteNodeHealthy: !!l,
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, a = t.targetTrackId ?? n.tracks.find((p) => p.clips.some((k) => k.id === i))?.id ?? n.tracks.find((p) => p.kind === "video")?.id, l = await new fs({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: n.id,
      request: e,
      providers: o,
      ...a ? { targetTrackId: a } : {},
      ...i ? { targetClipId: i } : {},
      mockMode: t.mockMode,
      allowMockFallback: t.allowMockFallback ?? !0,
      timeoutMs: t.timeoutMs
    }), c = [], h = {
      ...this.aiVariantTelemetry
    };
    for (const p of l.results) {
      const k = `take_${p.variant.id}`;
      if (h[p.variant.id] = {
        isMock: p.isMock,
        takeId: k,
        ...p.resolution ? {
          resolution: `${p.resolution.width}x${p.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: p.fallbackUsed
      }, p.variant.status === "succeeded" && i) {
        const b = vs(p, l.batch, {
          takeId: k
        });
        c.push(
          bs({
            take: b,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (p) => ({
        ...p,
        revision: u,
        generationBatches: [l.batch, ...p.generationBatches],
        tracks: i && c.length > 0 ? p.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (b) => b.id !== i ? b : {
              ...b,
              takes: [...b.takes, ...c]
            }
          )
        })) : p.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), l;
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
    return ks({
      template: e,
      hostDiscovery: si(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? ii(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const r = (await this.connectorRegistry.invokeWithPolicy(
        St,
        {
          operation: "render",
          template: i,
          params: t.params ?? this.aeParamValues,
          preferredMode: t.preferredMode,
          allowAiVfxFallback: t.allowAiVfxFallback,
          hasNativeFallbackMapping: t.hasNativeFallbackMapping,
          fallbackNativeTemplateId: t.fallbackNativeTemplateId,
          width: n.settings.width,
          height: n.settings.height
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
        status: r.hostDiscovery.status,
        platform: r.hostDiscovery.platform,
        version: r.hostDiscovery.version,
        aerenderPath: r.hostDiscovery.aerenderPath,
        installedPlugins: [...r.hostDiscovery.installedPlugins],
        activeTier: r.route.selectedMode ?? (r.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !r.executed || !r.provenance) {
        const h = r.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || r.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? r.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: h,
          message: r.route.reason,
          missingPlugins: [...r.route.missingPlugins],
          remediationOptions: r.route.remediationOptions.map((u) => ({
            tier: u.tier,
            action: u.action,
            label: u.label,
            description: u.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: r,
          error: r.route.reason
        };
      }
      const l = this.getAuthoritativeProject(), c = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: l.revision,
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
    } catch (a) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = Ps({
      ...e,
      project: o
    });
    if (!t.ok || !t.applied)
      return t;
    const n = this.allocateNextRevision(), i = {
      ...t.project,
      revision: n,
      tracks: t.project.tracks.map(
        (a) => a.id !== t.trackId ? a : {
          ...a,
          clips: a.clips.map(
            (r) => r.id !== t.clipId ? r : {
              ...r,
              metadata: {
                ...r.metadata ?? {},
                aeBridgeSchemaVersion: oi
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${t.provenance.compId} onto ${t.clipId}`,
      apply: () => i
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: i
    };
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, o) {
    const t = this.getAuthoritativeProject();
    let n;
    try {
      n = o(t);
    } catch (r) {
      if (r instanceof ke)
        return this.lastTimelineError = r.message, this.emit(), !1;
      throw r;
    }
    if (n.revision === t.revision)
      return !1;
    const i = this.allocateNextRevision(), a = {
      ...n,
      revision: i
    };
    return this.history.execute({
      label: e,
      apply: () => a
    }), this.publishedRevision = i, a.selectedClipId !== t.selectedClipId && (this.selectedClipId = a.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const o = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = o, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const o = w(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => je(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => je(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => je(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Is(t, e, o)
    );
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Pt(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => Pt(i, e, w(n, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((c) => c.kind === "video").length + 1;
    let n = `trk_v${t}`, i = t;
    for (; e.tracks.some((c) => c.id === n); )
      i += 1, n = `trk_v${i}`;
    const a = {
      id: n,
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
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${a.name}`,
      apply: (c) => {
        const h = [...c.tracks];
        return h.splice(r, 0, a), {
          ...c,
          revision: l,
          tracks: h
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((c) => c.kind === "audio").length + 1;
    let n = `trk_a${t}`, i = t;
    for (; e.tracks.some((c) => c.id === n); )
      i += 1, n = `trk_a${i}`;
    const a = {
      id: n,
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
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${a.name}`,
      apply: (c) => {
        const h = [...c.tracks];
        return h.splice(r, 0, a), {
          ...c,
          revision: l,
          tracks: h
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const n = t.settings.fps, i = t.tracks.find((b) => b.id === e);
        if (!i)
          throw new ke(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new ke(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new ke(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new ke(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * n)),
          Math.round(o.durationFrames)
        );
        let r = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let b = 0;
          for (const I of i.clips)
            b = Math.max(
              b,
              I.timelineStart.value + I.sourceRange.duration.value
            );
          r = b;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((I) => {
          const R = I.timelineStart.value, B = R + I.sourceRange.duration.value;
          return R < r + a && B > r;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (I) => I.id !== e ? I : {
              ...I,
              clips: I.clips.map((R) => R.timelineStart.value + R.sourceRange.duration.value > r ? {
                ...R,
                timelineStart: w(
                  R.timelineStart.value + a,
                  n
                )
              } : R)
            }
          )
        });
        const c = /* @__PURE__ */ new Set();
        for (const b of l.tracks)
          for (const I of b.clips) c.add(I.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = h, p = 2;
        for (; c.has(u); )
          u = `${h}_${p}`, p += 1;
        const k = {
          id: u,
          name: o.label,
          sourceRange: pe(
            w(0, n),
            w(a, n)
          ),
          timelineStart: w(r, n),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: pe(
              w(0, n),
              w(a, n)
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
            mediaDurationFrames: a
          }
        };
        return ys(l, e, k);
      }
    );
  }
  moveClip(e, o, t, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => xs(i, e, o, t, n)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (n) => Ss(n, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Cs(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Rs(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (n) => _s(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => Ms(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = yo.parse(t), a = this.history.current.nodeGraphs.find((c) => c.id === e), r = a?.nodes.find(
      (c) => c.id === o && c.kind === "color_grade"
    );
    if (!a || !r || r.kind !== "color_grade")
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${o}`,
      apply: (c) => ({
        ...c,
        revision: l,
        nodeGraphs: c.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (u) => u.id === o && u.kind === "color_grade" ? { ...u, params: n } : u
            )
          }
        )
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, o, t, n) {
    const i = Math.min(
      1,
      Math.max(0, Number.isFinite(n) ? n : 1)
    ), a = this.history.current, r = a.nodeGraphs.find((u) => u.id === e), l = r?.nodes.find((u) => u.id === o && u.kind === "lut_3d");
    if (!r || !l || l.kind !== "lut_3d")
      return !1;
    const c = t !== null && !a.luts.some((u) => u.id === t) ? Le.find((u) => u.id === t) : void 0;
    if (t !== null && !a.luts.some((u) => u.id === t) && !c)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: h,
        luts: c && !u.luts.some((p) => p.id === c.id) ? [...u.luts, c] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (p) => p.id !== e ? p : {
            ...p,
            nodes: p.nodes.map(
              (k) => k.id === o && k.kind === "lut_3d" ? {
                ...k,
                params: { lutId: t, intensity: i }
              } : k
            )
          }
        )
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const i = this.history.current.nodeGraphs.find((c) => c.id === e), a = i?.nodes.find((c) => c.id === o);
    if (!i || !a)
      return !1;
    const r = t ?? !a.enabled;
    if (r === a.enabled)
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `${r ? "Enable" : "Bypass"} pass ${o}`,
      apply: (c) => ({
        ...c,
        revision: l,
        nodeGraphs: c.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (u) => u.id === o ? { ...u, enabled: r } : u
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
    return Ge(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, a = Es(
      { ...t, revision: n },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), r = Ge(
      {
        ...t,
        revision: n,
        exportManifests: [...t.exportManifests, a]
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
        revision: n,
        exportManifests: [...l.exportManifests, a]
      })
    }), this.publishedRevision = n, this.lastExportPreview = r, this.exportStatusMessage = `Validated ${e.toUpperCase()} export (${i} · ${r.fileName}).`, this.lastTimelineError = null, this.emit(), a;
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
    const t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${o}」`,
      apply: (i) => ({
        ...i,
        name: o,
        revision: t,
        updatedAt: n
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = xo(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), r = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = Y[r], c = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: r,
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      summaryZh: i.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
      proposalId: i.patchId
    }, h = {
      botId: i.authorBotId,
      role: r,
      displayNameZh: l.displayNameZh,
      colorHex: l.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: a,
      ttlMs: 8e3
    }, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${c.summaryZh}`,
      apply: (p) => {
        const k = (p.pendingBotPatches ?? []).filter(
          (R) => R.patchId !== i.patchId
        ), b = (p.botPresence ?? []).filter(
          (R) => R.botId !== h.botId
        ), I = (p.botActions ?? []).slice(-49);
        return {
          ...p,
          revision: u,
          updatedAt: a,
          pendingBotPatches: [...k, i],
          botPresence: [...b, h],
          botActions: [...I, c],
          ...p.orcaConnection ? {
            orcaConnection: {
              ...p.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: a
            }
          } : {}
        };
      }
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (k) => k.patchId === e
    );
    if (!t)
      return { ok: !1, error: `未找到提案 ${e}` };
    const n = (/* @__PURE__ */ new Date()).toISOString(), i = {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: o.revision
    };
    let a;
    try {
      a = So(o, i, {
        timestamp: n
      });
    } catch (k) {
      const b = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = b, this.emit(), { ok: !1, error: b };
    }
    const r = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = Y[r], c = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: r,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: n,
      proposalId: e
    }, h = this.allocateNextRevision(), u = a.pendingBotPatches ?? [], p = {
      ...a,
      revision: h,
      updatedAt: n,
      botPresence: (a.botPresence ?? []).map(
        (k) => k.botId === t.authorBotId ? {
          ...k,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: n
        } : k
      ),
      botActions: [...(a.botActions ?? []).slice(-49), c],
      ...a.orcaConnection ? {
        orcaConnection: {
          ...a.orcaConnection,
          liveSyncPhase: u.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: n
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
    const t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (i) => ({
        ...i,
        revision: t,
        updatedAt: n,
        pendingBotPatches: (i.pendingBotPatches ?? []).filter(
          (a) => a.patchId !== e
        )
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (l) => l.patchId === e
    );
    if (!t) return null;
    const n = (/* @__PURE__ */ new Date()).toISOString(), i = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, a = {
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
      apply: (l) => ({
        ...l,
        revision: r,
        updatedAt: n,
        pendingBotPatches: [
          ...(l.pendingBotPatches ?? []).filter((c) => c.patchId !== e),
          a
        ]
      })
    }), this.publishedRevision = r, this.emit(), a;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (r) => Co.parse(r)
    ), n = o ? Ro.parse(o) : void 0, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: n ? `Bot 动态：${n.summaryZh}` : "更新多 Bot 在线指针",
      apply: (r) => ({
        ...r,
        revision: i,
        updatedAt: a,
        botPresence: t,
        ...n ? {
          botActions: [
            ...(r.botActions ?? []).slice(-49),
            n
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
    }, n = _o.parse({
      ...t,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), i = this.allocateNextRevision();
    this.history.execute({
      label: `更新 Orca 协同状态 (${n.liveSyncPhase})`,
      apply: (a) => ({
        ...a,
        revision: i,
        orcaConnection: n
      })
    }), this.publishedRevision = i, this.emit();
  }
  setGitHubBinding(e) {
    const o = Mo.parse(e), t = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${o.status})`,
      apply: (n) => ({
        ...n,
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
    const o = Date.now(), t = e?.templateId ?? "brand-15s-flagship", n = e?.promptZh ?? (t === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : t === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: n,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: t === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: t === "tech-unboxing-15s" ? 128 : 120
    });
    const i = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), r = i.tracks.find((b) => b.kind === "video")?.clips ?? [], l = r[1]?.id ?? r[0]?.id ?? "clip_hero", c = r[0]?.id ?? "clip_hook", h = [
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
        updatedAtIso: a,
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
        updatedAtIso: a,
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
        updatedAtIso: a,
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
        updatedAtIso: a,
        ttlMs: 8e3
      }
    ], u = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${c}`,
        summaryZh: "完成 15s 品牌大片三段分镜编排与主镜头锁定",
        timestampIso: a
      },
      {
        id: `act_demo_vis_${Date.now() + 1}`,
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        targetAnchor: "zone:preview",
        summaryZh: "提交温暖电影质感调色提案（支持分屏对比）",
        timestampIso: a,
        proposalId: "patch_demo_visual_grade"
      },
      {
        id: `act_demo_aud_${Date.now() + 2}`,
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        targetAnchor: "track:A1",
        summaryZh: "提交副歌重拍卡点与旁白清晰度优化提案",
        timestampIso: a,
        proposalId: "patch_demo_audio_beat"
      },
      {
        id: `act_demo_edt_${Date.now() + 3}`,
        botId: "edit-export-bot",
        role: "edit-export-bot",
        targetAnchor: "track:S1",
        summaryZh: "提交品牌中文主字幕与片尾动态标版提案",
        timestampIso: a,
        proposalId: "patch_demo_subtitle_title"
      }
    ], p = this.allocateNextRevision(), k = [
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
      apply: (b) => ({
        ...b,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: p,
        updatedAt: a,
        botPresence: h,
        botActions: [...(b.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: k
      })
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: k.map((b) => b.patchId),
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
    const n = this.getAuthoritativeProject(), i = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const l = o.includes("冷") || t.includes("cool"), c = o.includes("亮") || t.includes("bright");
      a = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        gradeParams: {
          temperature: l ? -0.3 : 0.36,
          exposure: c ? 0.35 : 0.16,
          contrast: 1.15,
          saturation: 1.14,
          lutStrength: 0.85
        },
        summaryZh: `调色方案：${o}`,
        targetAnchor: "zone:preview"
      };
    } else if (o.includes("节拍") || o.includes("卡点") || o.includes("重拍") || o.includes("副歌") || o.includes("配音") || o.includes("人声") || o.includes("音频") || o.includes("背景") || t.includes("beat") || t.includes("audio") || t.includes("voice"))
      a = {
        patchId: i,
        authorBotId: "audio-beat-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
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
      a = {
        patchId: i,
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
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
      const l = n.tracks.find((c) => c.kind === "video")?.clips[0] ?? null;
      a = {
        patchId: i,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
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
    const r = this.proposeBotPatch({
      schemaVersion: To,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: n.id,
      expectedRevision: n.revision,
      patch: a
    });
    return r.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: a,
      summaryZh: `已提交提案：${a.summaryZh ?? a.patchId}`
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
    const o = Se.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(o);
      return;
    }
    this.mergeExternalProjectDocumentInternal(o, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, o) {
    const t = this.getAuthoritativeProject(), n = /* @__PURE__ */ new Map();
    for (const p of t.pendingBotPatches ?? [])
      n.set(p.patchId, p);
    for (const p of e.pendingBotPatches ?? [])
      n.set(p.patchId, p);
    const i = /* @__PURE__ */ new Map();
    for (const p of t.botPresence ?? [])
      i.set(p.botId, p);
    for (const p of e.botPresence ?? [])
      i.set(p.botId, p);
    const a = /* @__PURE__ */ new Map();
    for (const p of t.botActions ?? [])
      a.set(p.id, p);
    for (const p of e.botActions ?? [])
      a.set(p.id, p);
    const r = new Map(
      (t.pendingTimelineProposals ?? []).map((p) => [p.proposalId, p])
    );
    for (const p of e.pendingTimelineProposals ?? [])
      r.set(p.proposalId, p);
    const l = new Map(
      (t.pendingNeedsMeCards ?? []).map((p) => [p.decisionId, p])
    );
    for (const p of e.pendingNeedsMeCards ?? [])
      l.set(p.decisionId, p);
    const c = o.preserveLocalTracks ? t.tracks : e.tracks.map((p) => {
      const k = t.tracks.find((R) => R.id === p.id);
      if (!k) return p;
      const b = new Set(p.clips.map((R) => R.id)), I = k.clips.filter(
        (R) => !b.has(R.id)
      );
      return I.length === 0 ? p : {
        ...p,
        clips: [...p.clips, ...I]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, u = Se.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: h,
      tracks: c,
      botPresence: Array.from(i.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(n.values()),
      pendingTimelineProposals: Array.from(r.values()),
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
      label: `Live Sync 合并外部修订 #${h}`,
      apply: () => u
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Bo(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Ao(o, e);
    return t.ok && (this.history.execute({
      label: `收到时间线提案：${t.proposal.actionBubbleZh}`,
      apply: () => ({
        ...t.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), t;
  }
  applyTimelineEditProposal(e, o = "human-workbench") {
    const t = this.getAuthoritativeProject(), n = typeof o == "string" ? { actor: o, needsMeApproved: !1 } : {
      actor: o.actor ?? "human-workbench",
      needsMeApproved: o.needsMeApproved ?? !1,
      approvedDecisionId: o.approvedDecisionId
    }, i = Eo(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: n.actor,
      needsMeApproved: n.needsMeApproved,
      ...n.approvedDecisionId !== void 0 ? { approvedDecisionId: n.approvedDecisionId } : {}
    });
    if (!i.ok)
      return this.lastTimelineError = i.messageZh, this.emit(), i;
    const a = this.allocateNextRevision(), r = {
      ...i.project,
      revision: a
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => r
    }), this.publishedRevision = a, r.selectedClipId !== t.selectedClipId && (this.selectedClipId = r.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...i,
      appliedRevision: a,
      project: r
    };
  }
  rejectTimelineEditProposal(e) {
    const t = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (i) => i.proposalId === e
    );
    if (!t) return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        pendingTimelineProposals: (i.pendingTimelineProposals ?? []).filter(
          (a) => a.proposalId !== e
        ),
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== t.needsMeDecisionId && a.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = n, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e) {
    const o = wo.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: o === "ask_before_generating" ? "切换为生成前先询问（默认）" : "切换为全自动连续执行",
      apply: (i) => ({
        ...i,
        revision: t,
        updatedAt: n,
        permissionMode: o
      })
    }), this.publishedRevision = t, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = $o.parse({
      ...o.budgetGuard ?? No,
      ...e,
      autoFallbackToAskOnCap: !0
    }), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${t.runCostCapUsd.toFixed(2)} / $${t.projectCostCapUsd.toFixed(2)} / $${t.cycleCostCapUsd.toFixed(2)})`,
      apply: (a) => ({
        ...a,
        revision: n,
        updatedAt: i,
        budgetGuard: t
      })
    }), this.publishedRevision = n, this.emit(), t;
  }
  updateModelPoolConfig(e) {
    const o = this.getAuthoritativeProject(), t = Do.parse({
      ...o.modelPoolConfig ?? ut,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${t.enabledModelIds.length} 个云端模型）`,
      apply: (a) => ({
        ...a,
        revision: n,
        updatedAt: i,
        modelPoolConfig: t
      })
    }), this.publishedRevision = n, this.emit(), t;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const t = this.getAuthoritativeProject().modelPoolConfig ?? ut;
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
      (i) => Oo({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = jo.parse({
      ...o.autoApprovePolicy ?? Lo,
      ...e
    }), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: t.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (a) => ({
        ...a,
        revision: n,
        updatedAt: i,
        autoApprovePolicy: t
      })
    }), this.publishedRevision = n, this.emit(), t;
  }
  planExecution(e) {
    const o = this.getAuthoritativeProject(), t = Fo(o, e);
    if (this.activeExecutionPlan = t.proposal, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), r = Se.parse({
        ...o,
        revision: i,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (l) => l.decisionId !== n.decisionId && l.planId !== t.proposal.planId
          ),
          n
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
    const o = this.getAuthoritativeProject(), t = pt(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (p) => ({
            ...p,
            revision: u,
            updatedAt: n,
            pendingNeedsMeCards: [
              ...(p.pendingNeedsMeCards ?? []).filter(
                (k) => k.planId !== e.plan.planId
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
        apply: (p) => ({
          ...p,
          revision: u,
          updatedAt: n,
          pendingNeedsMeCards: (p.pendingNeedsMeCards ?? []).filter(
            (k) => k.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = u, this.emit(), t;
    }
    const i = this.allocateNextRevision(), a = {
      ...o,
      revision: i,
      updatedAt: n,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (u) => u.planId !== e.plan.planId
      )
    }, r = {
      ...t.approvedPlan,
      baseRevision: i
    }, l = pt(a, {
      plan: r,
      action: "approve_plan",
      timestampIso: n
    }), c = l.ok && !l.cancelled ? l.approvedPlan : r, h = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = c, this.lastApprovalToken = h, this.history.execute({
      label: `确认执行计划 ($${c.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: c,
      approvalToken: h
    };
  }
  async executeActivePlanDemo(e = {}) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, t = this.getAuthoritativeProject(), n = await Uo(t, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: async (h) => e.simulateFailureStepId && h.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
        ok: !0,
        actualCostUsd: h.estimatedCostUsd,
        outputUri: `ovs://generated/${h.stepId}_${h.inputFingerprintSha256.slice(0, 8)}.mov`
      }
    }), i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), r = /* @__PURE__ */ new Map();
    for (const h of t.stepFingerprintCache ?? [])
      r.set(h.fingerprintSha256, h);
    for (const h of n.newCacheEntries)
      r.set(h.fingerprintSha256, h);
    const l = (t.pendingNeedsMeCards ?? []).filter(
      (h) => h.planId !== o.planId
    ), c = n.needsMeCard ? [...l, n.needsMeCard] : l;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (h) => ({
        ...h,
        revision: i,
        updatedAt: a,
        permissionMode: n.nextPermissionMode,
        costLedger: [...h.costLedger ?? [], ...n.newLedgerEntries],
        cycleSpentUsd: Number(
          (Math.max(
            h.cycleSpentUsd ?? 0,
            Go(h.costLedger)
          ) + n.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(r.values()),
        pendingNeedsMeCards: c
      })
    }), this.publishedRevision = i, n.ok && (this.activeExecutionPlan = null), this.emit(), n;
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
        fingerprintSha256: De({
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
        fingerprintSha256: De({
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
        fingerprintSha256: De({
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
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (i) => ({
        ...i,
        revision: n,
        updatedAt: o,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: t
      })
    }), this.publishedRevision = n, this.planExecution({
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
    const t = this.getAuthoritativeProject(), n = (t.conflictSessions ?? []).find(
      (u) => u.status === "open" || u.status === "escalated_manual"
    ), i = n && e.length === 1 ? Ho(t, n, e[0], o) : Zo(t, e, o), a = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...i.session,
      baseRevision: a,
      sourcePatches: i.session.sourcePatches.map((u) => ({
        ...u,
        expectedRevision: a
      })),
      candidates: i.session.candidates.map((u) => ({
        ...u,
        patchPayload: {
          ...u.patchPayload,
          expectedRevision: a
        }
      }))
    }, c = [
      ...(t.conflictSessions ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      l
    ], h = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${l.conflictId})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: r,
        conflictSessions: c,
        pendingNeedsMeCards: h
      })
    }), this.publishedRevision = a, this.emit(), {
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
    }, n = {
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
    return this.triggerMultiBotConflict([t, n], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const o = this.getAuthoritativeProject(), t = Vo(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (h) => ({
            ...h,
            revision: l,
            updatedAt: c,
            conflictSessions: (h.conflictSessions ?? []).map(
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: l,
                sourcePatches: u.sourcePatches.map((p) => ({
                  ...p,
                  expectedRevision: l
                })),
                candidates: u.candidates.map((p) => ({
                  ...p,
                  patchPayload: {
                    ...p.patchPayload,
                    expectedRevision: l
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
        }), this.publishedRevision = l, this.emit();
      }
      return t;
    }
    const n = this.allocateNextRevision(), i = n === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (l) => l.auditId === t.auditRecord.auditId ? Object.freeze({ ...l, appliedRevision: n }) : l
    ), a = {
      ...t.project,
      revision: n,
      conflictAuditLog: i
    }, r = i?.[i.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => a
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: r,
      project: a
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = zo(o, e);
    if (!t.ok)
      return t;
    const n = this.allocateNextRevision(), i = {
      ...t.project,
      revision: n
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => i
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: i
    };
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((i) => i.decisionId === e))
      return;
    const t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (i) => ({
        ...i,
        revision: t,
        updatedAt: n,
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== e
        )
      })
    }), this.publishedRevision = t, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const o = this.getAuthoritativeProject();
    return o.collaborationRoom ? o.collaborationRoom : Ue(
      e.length > 0 ? e : Pe(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? Ue(
      Pe(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...n,
      roomMode: o?.roomMode ?? n.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : n.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `切换默认负责人 (${e ?? "未指定"})`,
      apply: (l) => ({
        ...l,
        revision: a,
        updatedAt: r,
        defaultResponderBotId: e,
        linkedBotIds: i.linkedBotIds,
        collaborationRoom: i
      })
    }), this.publishedRevision = a, this.emit(), i;
  }
  syncDiscoveredStudioBots(e) {
    const o = this.getAuthoritativeProject(), t = o.collaborationRoom, n = e.filter(
      (u) => u.origin === "orca_real_bot" && u.linkState === "linked_ready"
    ), i = n.length > 0 ? "orca_linked_group" : "local_builtin_studio", a = n.map((u) => u.botId);
    let r = t?.defaultResponderBotId ?? o.defaultResponderBotId ?? null;
    i === "orca_linked_group" ? (!r || !e.some((u) => u.botId === r)) && (r = n.find((u) => u.isDefaultLead)?.botId ?? n[0]?.botId ?? null) : (!r || !Pe().some((u) => u.botId === r)) && (r = "director-bot");
    const l = {
      roomMode: i,
      defaultResponderBotId: r,
      linkedBotIds: a,
      messages: t?.messages ?? []
    }, c = this.allocateNextRevision(), h = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (u) => ({
        ...u,
        revision: c,
        updatedAt: h,
        linkedBotIds: a,
        defaultResponderBotId: r,
        collaborationRoom: l
      })
    }), this.publishedRevision = c, this.emit(), l;
  }
  appendCollaborationMessages(e, o = []) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const t = e.map((l) => Oe.parse(l)), n = this.getCollaborationRoom(o), i = {
      ...n,
      messages: [...n.messages, ...t]
    }, a = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "追加协作消息",
      apply: (l) => ({
        ...l,
        revision: a,
        updatedAt: r,
        collaborationRoom: i
      })
    }), this.publishedRevision = a, this.emit(), i;
  }
  updateCollaborationMessageTurnState(e, o) {
    const n = this.getAuthoritativeProject().collaborationRoom;
    if (!n) return;
    let i = !1;
    const a = n.messages.map((c) => c.messageId !== e || !c.turnTrace ? c : (i = !0, {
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
    const r = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `更新协作轮次状态 (${o})`,
      apply: (c) => ({
        ...c,
        revision: r,
        updatedAt: l,
        collaborationRoom: {
          ...n,
          messages: a
        }
      })
    }), this.publishedRevision = r, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Pe(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = this.getCollaborationRoom(t), i = Wo(n, t, {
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
    const a = (/* @__PURE__ */ new Date()).toISOString(), r = e.sourceCarrier ?? "desktop-standalone", l = `msg_u_${ht(`${n.messages.length}:${e.content}:${a}`).slice(0, 10)}`, c = Oe.parse({
      messageId: l,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      mentions: [...i.mentions],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: r,
      createdAtIso: a
    }), h = i.routedToBotIds[0], p = t.find((x) => x.botId === h)?.displayName ?? "分镜导演", k = Date.now();
    let b, I = "", R = "ovs.timeline.inspect", B = "已完成当前工程时间线与参数检查";
    if (i.slashCommand === "/plan") {
      const x = this.runDemoCostApprovalScenario();
      R = "ovs_plan_execution", B = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${x.proposal.totalEstimatedCostUsd.toFixed(2)}`, I = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${x.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else if (i.slashCommand === "/route-models") {
      const x = this.previewShotModelRouting(!0), T = x.filter(
        (O) => O.chosenChannel === "local_motion_graphic_ae"
      ).length;
      R = "ovs_select_shot_model", B = `${T} 镜走本地动效 $0.00，${x.length - T} 镜走已选云端模型`, I = `智能镜头选模完成：${T} 个文字/包装镜头直走本地动效 $0.00，${x.length - T} 个实拍主镜匹配已勾选云端模型。`;
    } else {
      const x = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), T = i.slashCommand === "/grade" ? x || "把画面调暖一点" : i.slashCommand === "/beat-snap" ? x || "副歌重拍再卡紧一点" : x || "优化当前片段节奏与画面表现", O = this.dispatchNaturalLanguageInstruction(T);
      b = O.patch?.patchId, R = O.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", B = O.summaryZh, I = O.summaryZh;
    }
    const m = Math.max(4, Date.now() - k), D = `msg_b_${ht(`${l}:${h}:${a}`).slice(0, 10)}`, _ = (e.attachments?.length ?? 0) + i.extractedFilePaths.length, j = Oe.parse({
      messageId: D,
      senderType: "bot",
      senderId: h,
      senderName: p,
      content: I,
      mentions: [],
      routedToBotIds: [...i.routedToBotIds],
      sourceCarrier: r,
      ...b ? { linkedProposalId: b } : {},
      turnTrace: {
        turnId: `turn_${D}`,
        state: "done",
        thinkingSummary: i.routingKind === "explicit_mention" ? `已按 @点名路由至「${p}」（默认负责人保持不变）${_ > 0 ? `，读取 ${_} 个附加素材` : ""}。` : i.isOfflineBuiltin ? `当前为内置本地视角（0-MCP 离线模式），由「${p}」生成提案供你确认${_ > 0 ? `，已关联 ${_} 个本地文件` : ""}。` : `已路由至默认负责人「${p}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${D}`,
            toolName: R,
            argsPreview: JSON.stringify({
              routing: i.routingKind,
              attachments: _,
              slashCommand: i.slashCommand ?? null
            }),
            durationMs: m,
            status: "succeeded",
            outputSummary: B
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([c, j], t), {
      ok: !0,
      statusCode: 200,
      userMessage: c,
      replyMessage: j,
      routedToBotIds: i.routedToBotIds,
      ...i.slashCommand ? { slashCommand: i.slashCommand } : {},
      summaryZh: I,
      ...b ? { linkedPatchId: b } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return ws(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return $s(e, this.getAuthoritativeProject());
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
async function di(S) {
  const { action: e, options: o, store: t, hostAdapter: n, boundProjectPath: i, bindProject: a } = S;
  let r = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (!r && n?.bindAndWatchProjectFile && (r = await a(), !r))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!n?.runGitHubAction)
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
    const l = o?.repoFullName?.trim(), c = await n.runGitHubAction({
      action: e,
      projectFilePath: r,
      ...l ? { repoFullName: l } : {},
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
      statusMessage: _e(c.message ?? "", c.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: _e(l)
    };
  }
}
const Fe = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: qo,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Rt({
  store: S,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: n = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: r = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: c = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialPluginProposalsPopoverOpen: u = !1,
  initialOrcaHostProbe: p = null,
  initialDiscoveredBots: k = null,
  initialRoomMessages: b,
  initialTheme: I = "dark",
  botClockNowMs: R
} = {}) {
  const B = y.useMemo(
    () => Ko(o),
    [o]
  ), m = y.useMemo(
    () => S ?? new li(),
    [S]
  ), D = y.useRef(null), [_, j] = y.useState(
    () => m.getSnapshot()
  ), [x, T] = y.useState(t), [O, F] = y.useState(I), [U, G] = y.useState(
    a
  ), [Z, V] = y.useState(
    r
  ), [oe, q] = y.useState(
    l
  ), [ee, z] = y.useState(!1), [C, g] = y.useState(
    u
  ), [E, he] = y.useState(
    h
  ), [Me, me] = y.useState(null), [Bt, Ze] = y.useState(null), [At, Et] = y.useState([]), [W, Ie] = y.useState(
    () => k && k.length > 0 ? k : Pe(
      m.getSnapshot().project.defaultResponderBotId
    )
  ), [wt, Ve] = y.useState(
    void 0
  ), [$t, ze] = y.useState(
    n
  ), [Nt, Te] = y.useState(
    i
  ), [Dt, Ot] = y.useState(null), [jt, Lt] = y.useState("otio"), [We, Ft] = y.useState(!1), [Q, X] = y.useState(
    c
  ), [Ut, Gt] = y.useState(50), [se, J] = y.useState(null), [ge, ie] = y.useState(null), [Be, Ht] = y.useState(!1), [Zt, Ke] = y.useState(!1), [Vt, A] = y.useState(null), [zt, N] = y.useState(null), [le, ne] = y.useState(
    p
  ), [qe, te] = y.useState(!1), [H, de] = y.useState(
    () => m.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Wt, Kt] = y.useState(null), [qt, ye] = y.useState(null), [Qt, xe] = y.useState(!1), [Xt, ae] = y.useState(
    null
  );
  y.useEffect(() => (j(m.getSnapshot()), m.subscribe(() => {
    const s = m.getSnapshot();
    j(s);
    const d = s.project.orcaConnection?.boundProjectPath ?? null;
    d && de((f) => f === d ? f : d);
  })), [m]), y.useEffect(() => {
    if (!e) return;
    let s = !0;
    const d = e.subscribeProjectSync((v) => {
      m.mergeExternalProjectDocument(v);
    }), f = e.subscribeProjectFileChanges?.((v) => {
      v.filePath && de(v.filePath), v.project ? (m.mergeExternalProjectDocument(v.project), ye(`已同步外部更新：${v.filePath.split(/[/\\]/).pop()}`)) : v.error && m.setOrcaConnection({
        liveSyncPhase: v.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: v.error
      });
    }), M = e.onThemeChange((v) => {
      F(v);
    });
    return e.discoverStudioBots && !k ? (te(!0), e.discoverStudioBots({ activeProjectPath: H }).then((v) => {
      s && (ne(v), Ie(v.discoveredBots), Ve(v.probeDurationMs), m.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: v.runtimeReachable,
        connectedBotNames: v.discoveredBots.filter(($) => $.origin === "orca_real_bot" && $.linkState === "linked_ready").map(($) => $.botId)
      }), m.syncDiscoveredStudioBots(v.discoveredBots));
    }).catch(() => {
      s && ne(Fe);
    }).finally(() => {
      s && te(!1);
    })) : e.probeOrcaHost && !p && (te(!0), e.probeOrcaHost().then((v) => {
      s && (ne(v), m.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: v.runtimeReachable
      }));
    }).catch(() => {
      s && ne(Fe);
    }).finally(() => {
      s && te(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((v) => {
      s && (Kt(v), v.boundProjectPath && de(v.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, d(), f?.(), M();
    };
  }, [e, m, p]), y.useEffect(() => {
    if (typeof window > "u") return;
    const s = (d) => {
      const f = d.target;
      f && (f.tagName === "INPUT" || f.tagName === "TEXTAREA" || f.isContentEditable) || ((d.metaKey || d.ctrlKey) && d.key.toLowerCase() === "z" ? (d.preventDefault(), d.shiftKey ? m.redo() : m.undo()) : (d.metaKey || d.ctrlKey) && d.key.toLowerCase() === "y" && (d.preventDefault(), m.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [m]), y.useEffect(() => {
    if (!Be) return;
    const s = _.project.settings.fps, d = Ns(_.project, 15), f = setInterval(() => {
      const M = m.getSnapshot().project.playhead.value, v = M + 2 >= d ? 0 : M + 2;
      m.scrubPlayhead(w(v, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(f);
  }, [Be, _.project.settings.fps, m]);
  const { project: P } = _, Ae = Tt(P), Qe = P.nodeGraphs.find((s) => s.id === Ae?.nodeGraphId) ?? P.nodeGraphs[0] ?? null, fe = P.pendingBotPatches ?? [], re = P.pendingNeedsMeCards ?? [], Xe = P.conflictSessions ?? [], Je = P.conflictAuditLog ?? [], ue = P.botPresence ?? [], Jt = P.botActions ?? [], [Yt, Ye] = y.useState(
    () => R ?? Date.now()
  ), Ee = R ?? Yt;
  y.useEffect(() => {
    if (R !== void 0 || ue.length === 0) return;
    Ye(Date.now());
    const s = setInterval(() => {
      Ye(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [R, ue]);
  const eo = ue.filter(
    (s) => Ds(s, Ee)
  ).length, we = ge?.patch ?? (se ? fe.find((s) => s.patchId === se) : fe.find((s) => !!s.gradeParams)) ?? null;
  y.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of re)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, re]);
  const et = y.useMemo(() => {
    const s = P.collaborationRoom ?? Ue(
      W,
      b ?? [],
      P.defaultResponderBotId
    );
    return s.messages.length === 0 && b && b.length > 0 ? { ...s, messages: [...b] } : s;
  }, [
    P.collaborationRoom,
    P.defaultResponderBotId,
    W,
    b
  ]), ve = et.defaultResponderBotId ?? P.defaultResponderBotId ?? W.find((s) => s.isDefaultLead)?.botId ?? W[0]?.botId ?? null, to = W.find((s) => s.botId === ve) ?? null, K = y.useMemo(
    () => W.filter(
      (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready"
    ),
    [W]
  ), oo = y.useMemo(
    () => Qo({
      roomMode: K.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!le?.runtimeReachable,
      linkedBotCount: K.length
    }),
    [K.length, le?.runtimeReachable]
  );
  y.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: H,
      activeProjectRevision: P.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: ve,
      linkedStudioBots: K.map((s) => s.botId),
      permissionMode: P.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: re.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    H,
    P.revision,
    o,
    ve,
    K,
    P.permissionMode,
    re
  ]);
  const tt = () => {
    if (e?.discoverStudioBots) {
      te(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: H
      }).then((s) => {
        ne(s), Ie(s.discoveredBots), Ve(s.probeDurationMs), m.syncDiscoveredStudioBots(s.discoveredBots), me(
          `已完成三信号探测（${Math.round(s.probeDurationMs)}ms）：已绑定 ${s.linkedCount}，可加入 ${s.capableUnboundCount}，无关已折叠 ${s.unrelatedHiddenCount}。`
        );
      }).finally(() => {
        te(!1);
      });
      return;
    }
    $e();
  }, so = (s, d, f) => {
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        projectPath: H,
        action: d,
        attachVideoStudioMcp: f
      }).then((M) => {
        me(M.messageZh), M.ok && tt();
      });
      return;
    }
    Ie(
      (M) => M.map((v) => {
        if (v.botId !== s) return v;
        const $ = d === "bind", ce = $ && (v.signals.hasVideoStudioMcp || !!f);
        return {
          ...v,
          linkState: $ ? ce ? "linked_ready" : "needs_mcp_setup" : v.signals.hasVideoStudioMcp || v.signals.installedOvsSkills.length > 0 || v.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...v.signals,
            hasVideoStudioMcp: ce,
            explicitProjectBinding: $
          }
        };
      })
    ), me(
      d === "bind" ? `已将「${s}」加入当前工程协作绑定。` : `已将「${s}」移出当前工程协作绑定。`
    );
  }, io = (s, d) => {
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: d }).then((f) => {
        me(f.messageZh);
      });
      return;
    }
    me(
      `已生成 Orca 原生确认提议（orca bot create --offer --name "${s}"），不会静默写入 ~/.orca/bots/。`
    );
  }, ot = (s) => {
    m.setDefaultResponderBotId(s, {
      roomMode: K.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: K.map((f) => f.botId)
    }), Ie(
      (f) => f.map((M) => ({ ...M, isDefaultLead: M.botId === s }))
    );
    const d = W.find((f) => f.botId === s);
    A(
      `已将「${d?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, st = () => {
    if (e?.continueInOrca) {
      e.continueInOrca({ projectPath: H }).then((s) => {
        Ze(s.messageZh);
      });
      return;
    }
    Ze(
      "未检测到本机 Orca 桌面端。安装 Orca 并配置视频协同插件后即可一键续接原生多 Bot 群聊。"
    );
  }, no = (s) => {
    if (N(null), s.content.trim().startsWith("/handoff-orca")) {
      st();
      return;
    }
    const d = m.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      W
    );
    if (!d.ok) {
      N(d.messageZh);
      return;
    }
    A(d.summaryZh), d.linkedPatchId && J(d.linkedPatchId), e?.sendRoomMessage && K.length > 0 && le?.runtimeReachable && e.sendRoomMessage({
      content: s.content,
      attachments: s.attachments,
      sourceCarrier: o
    }).catch(() => {
    });
  }, $e = () => {
    if (!e?.probeOrcaHost) {
      ne(Fe);
      return;
    }
    te(!0), e.probeOrcaHost().then((s) => {
      ne(s), m.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      te(!1);
    });
  }, ao = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && $e();
    });
  }, Ne = async () => {
    const s = H ?? m.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const d = await e.bindAndWatchProjectFile(
        m.getSnapshot().project,
        s
      );
      return d.ok && d.filePath ? (de(d.filePath), m.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: d.filePath,
        liveSyncPhase: "watching"
      }), ye(`已绑定 Live Sync：${d.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(d.filePath).then((f) => {
        m.setGitHubBinding(f);
      }).catch(() => {
      }), d.filePath) : null;
    }
    return s;
  }, ro = async () => {
    xe(!0), ae(null);
    try {
      const s = await Ne();
      if (!s)
        return ae(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const d = s.split(/[/\\]/).pop() ?? s;
      return ae(
        `已保存到独立工程目录（${d}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return ae(_e(s)), null;
    } finally {
      xe(!1);
    }
  }, co = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (m.applyExternalProjectDocument(s.project), de(s.filePath), ye(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((d) => {
        m.setGitHubBinding(d);
      }));
    });
  }, lo = () => {
    e?.saveProjectFile && e.saveProjectFile(m.getSnapshot().project, H).then((s) => {
      s.ok && s.filePath && (de(s.filePath), ye(`已保存：${s.filePath.split(/[/\\]/).pop()}`));
    });
  }, uo = (s) => {
    Ke(!0), N(null), m.runFourBotDemoPipeline({ templateId: s }).then((d) => {
      A(
        `${d.messageZh}（耗时 ${(d.elapsedMs / 1e3).toFixed(2)}s）`
      ), d.patchIds[0] && J(d.patchIds[0]);
    }).finally(() => {
      Ke(!1);
    });
  }, it = (s, d) => {
    xe(!0), ae(null), di({
      action: s,
      options: d,
      store: m,
      hostAdapter: e,
      boundProjectPath: H,
      bindProject: Ne
    }).then((f) => {
      ae(f.statusMessage);
    }).catch((f) => {
      ae(_e(f));
    }).finally(() => {
      xe(!1);
    });
  }, po = (s) => {
    N(null);
    const d = m.dispatchNaturalLanguageInstruction(s);
    if (!d.ok) {
      N(d.summaryZh);
      return;
    }
    A(d.summaryZh), d.kind === "github_action" && d.githubAction ? (V(!1), z(!1), q(!0), it(d.githubAction, {
      commitMessage: s
    })) : d.patch && J(d.patch.patchId);
  }, nt = (s) => {
    N(null);
    const d = m.acceptBotPatch(s);
    if (!d.ok) {
      N(d.error ?? "采纳提案失败");
      return;
    }
    se === s && J(null), A("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, be = (s, d, f) => {
    if (N(null), d.actionType === "apply_conflict_candidate" && s.conflictId) {
      const M = typeof d.payload?.candidateId == "string" ? d.payload.candidateId : void 0, v = m.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: m.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: M
      });
      v.ok ? (ie(null), A(
        `已采纳冲突方案（${v.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : N(v.messageZh);
      return;
    }
    if (d.actionType === "approve_plan" || d.actionType === "downgrade_local" || d.actionType === "raise_cap" || d.actionType === "cancel") {
      const M = typeof d.payload?.timelineProposalId == "string" ? d.payload.timelineProposalId : null;
      if (M) {
        if (d.actionType === "cancel")
          m.rejectTimelineEditProposal(M), A("已取消本次时间线提案，原镜头保持不变。");
        else if (d.actionType === "approve_plan") {
          const $ = m.applyTimelineEditProposal(M, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          $.ok ? A("已应用时间线提案，可随时按 Cmd+Z 撤销。") : N($.messageZh);
        } else {
          const $ = m.applyTimelineEditProposal(M, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          $.ok ? A("已应用时间线提案，可随时按 Cmd+Z 撤销。") : N($.messageZh);
        }
        return;
      }
      const v = m.getSnapshot().activeExecutionPlan;
      if (v && (!s.planId || v.planId === s.planId)) {
        const $ = typeof d.payload?.runCostCapUsd == "number" ? d.payload.runCostCapUsd : void 0, ce = m.approveExecutionPlan({
          plan: v,
          action: d.actionType,
          ...f ? { stepOverrides: f } : {},
          ...$ !== void 0 ? { raisedRunCostCapUsd: $ } : {}
        });
        if (!ce.ok) {
          N(ce.messageZh);
          return;
        }
        if (ce.cancelled) {
          A(ce.messageZh);
          return;
        }
        m.executeActivePlanDemo().then((ct) => {
          ct && A(ct.messageZh);
        });
        return;
      }
      if (d.payload?.redoBots) {
        m.dismissNeedsMeCard(s.decisionId), A("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      m.dismissNeedsMeCard(s.decisionId), A("已按你的选择处理待决策项。");
    }
  }, at = (s, d) => {
    const f = d.trim();
    if (!f) return;
    if (f.includes("本地") || f.includes("免费") || f.includes("0")) {
      const v = s.options.find(($) => $.actionType === "downgrade_local");
      if (v) {
        be(s, v);
        return;
      }
    }
    if (f.includes("取消") || f.includes("停止") || f.includes("保留")) {
      const v = s.options.find(($) => $.actionType === "cancel");
      if (v) {
        be(s, v);
        return;
      }
    }
    const M = s.options.find((v) => v.recommended) ?? s.options[0];
    M && (be(s, M), A(`已收到自由回复「${f}」，按推荐路径继续执行。`));
  }, rt = (s) => {
    const d = m.rollbackConflictResolution({
      auditId: s,
      expectedRevision: m.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!d.ok) {
      N(d.messageZh);
      return;
    }
    N(null), A(
      `已一键撤销合并（耗时 ${d.elapsedMs}ms），原有时间线与 ${d.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, ho = (s) => {
    m.planExport(s);
    const d = m.getSnapshot().lastExportPreview;
    if (e && d) {
      const f = typeof TextEncoder < "u" ? new TextEncoder() : null;
      e.saveExportArtifact({
        suggestedName: d.fileName,
        mimeType: d.mimeType,
        ...f ? { bytes: f.encode(d.content) } : {}
      });
    }
  }, mo = async (s) => {
    if (e?.copyToClipboard)
      return await e.copyToClipboard(s);
    try {
      if (typeof navigator < "u" && navigator.clipboard?.writeText)
        return await navigator.clipboard.writeText(s), !0;
    } catch {
    }
    return !1;
  };
  return /* @__PURE__ */ L.jsxs(
    "div",
    {
      ref: D,
      className: `workbench-root aio-workbench-root ${B.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      "data-theme": O,
      "data-locale": x,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(B.embedBotChat),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ L.jsx(
          Os,
          {
            projectName: P.name,
            locale: x,
            carrierMode: o,
            linkedGroupLabel: K.length > 0 ? `Orca 协作群 · ${K.length} 位 Bot` : "Orca 原生协作群",
            defaultResponderName: to?.displayName ?? null,
            splitCompareOpen: Q,
            pluginProposalsOpen: C,
            orcaConnection: P.orcaConnection,
            orcaHostProbe: le,
            activeBotCount: eo,
            pendingProposalCount: fe.length,
            pendingNeedsMeCount: re.length,
            githubBinding: P.githubBinding,
            orcaPopoverOpen: Z,
            githubPopoverOpen: oe,
            systemPopoverOpen: ee,
            onRenameProject: (s) => m.renameProject(s),
            onToggleOrcaPopover: () => {
              z(!1), g(!1), V((s) => !s);
            },
            onToggleGitHubPopover: () => {
              z(!1), g(!1), q((s) => !s);
            },
            onToggleSplitCompare: () => X((s) => !s),
            onTogglePluginProposals: () => {
              z(!1), g((s) => !s);
            },
            onOpenExportModal: () => {
              Lt("otio"), ze(!0);
            },
            onToggleLocale: () => T((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              V(!1), q(!1), g(!1), z((s) => !s);
            }
          }
        ),
        !B.embedBotChat && /* @__PURE__ */ L.jsx(
          js,
          {
            open: C,
            locale: x,
            pendingPatches: fe,
            pendingNeedsMeCards: re,
            activeExecutionPlan: _.activeExecutionPlan,
            conflictSessions: Xe,
            autoApprovePolicy: P.autoApprovePolicy,
            conflictAuditLog: Je,
            rolledBackAuditIds: P.rolledBackAuditIds ?? [],
            activeComparePatchId: Q ? we?.patchId ?? null : null,
            activeCompareCandidateId: Q ? ge?.candidateId ?? null : null,
            onClose: () => g(!1),
            onAcceptPatch: nt,
            onRejectPatch: (s) => {
              m.rejectBotPatch(s), se === s && J(null);
            },
            onToggleComparePatch: (s) => {
              ie(null), Q && se === s ? X(!1) : (J(s), X(!0));
            },
            onSelectNeedsMeOption: be,
            onFreeformNeedsMeReply: at,
            onToggleSplitCompareCandidate: (s, d) => {
              Q && ge?.candidateId === s ? (X(!1), ie(null)) : (J(null), ie({ candidateId: s, patch: d }), X(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              m.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: rt
          }
        ),
        /* @__PURE__ */ L.jsx(
          Ls,
          {
            open: Z,
            locale: x,
            projectName: P.name,
            orcaHostProbe: le,
            orcaConnection: P.orcaConnection,
            botPresence: ue,
            boundProjectPath: H,
            probing: qe,
            onClose: () => V(!1),
            onRecheckHost: $e,
            onOpenOrcaApp: ao,
            onBindAndWatchProject: Ne,
            onCopyText: mo
          }
        ),
        /* @__PURE__ */ L.jsx(
          Fs,
          {
            open: oe,
            locale: x,
            githubBinding: P.githubBinding,
            boundProjectPath: H,
            busy: Qt,
            statusMessage: Xt,
            onClose: () => q(!1),
            onBindProject: e?.bindAndWatchProjectFile ? ro : void 0,
            onRunAction: it
          }
        ),
        /* @__PURE__ */ L.jsx(
          Us,
          {
            open: ee,
            locale: x,
            revision: P.revision,
            invariantsValid: _.invariants.valid,
            boundProjectPath: H,
            diagnostics: Wt,
            statusNote: qt,
            onClose: () => z(!1),
            onOpenProjectFile: e?.openProjectFile ? co : void 0,
            onSaveProjectFile: e?.saveProjectFile ? lo : void 0,
            onOpenModelSettings: () => Te(!0)
          }
        ),
        /* @__PURE__ */ L.jsxs(
          "div",
          {
            className: `aio-main-stage ${B.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              B.embedBotChat && /* @__PURE__ */ L.jsx(
                Gs,
                {
                  locale: x,
                  demoBusy: Zt,
                  demoStatusMessage: Vt,
                  pendingPatches: fe,
                  takeProposals: _.botProposals,
                  activeComparePatchId: Q ? we?.patchId ?? null : null,
                  activeCompareCandidateId: Q ? ge?.candidateId ?? null : null,
                  guardrailMessage: zt,
                  permissionMode: P.permissionMode,
                  budgetGuard: P.budgetGuard,
                  costLedger: P.costLedger,
                  activeExecutionPlan: _.activeExecutionPlan,
                  pendingNeedsMeCards: re,
                  conflictSessions: Xe,
                  autoApprovePolicy: P.autoApprovePolicy,
                  conflictAuditLog: Je,
                  rolledBackAuditIds: P.rolledBackAuditIds,
                  roomMode: K.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!le?.runtimeReachable,
                  discoveredBots: W,
                  defaultResponderBotId: ve,
                  roomMessages: et.messages,
                  harnessManifest: oo,
                  continueInOrcaNote: Bt,
                  queuedFollowUps: At,
                  onSetDefaultResponderBotId: ot,
                  onOpenManageBotsDrawer: () => he(!0),
                  onContinueInOrca: st,
                  onSendRoomMessage: no,
                  onInterruptTurn: (s) => {
                    m.updateCollaborationMessageTurnState(s, "interrupted"), A("已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Et((d) => [...d, s]), A(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: uo,
                  onSendInstruction: po,
                  onAcceptPatch: nt,
                  onRetryPatch: (s) => {
                    m.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    m.rejectBotPatch(s), se === s && J(null);
                  },
                  onToggleComparePatch: (s) => {
                    ie(null), Q && se === s ? X(!1) : (J(s), X(!0));
                  },
                  onPromoteTakeProposal: (s, d) => {
                    m.promoteTake(s, d);
                  },
                  onChangePermissionMode: (s) => {
                    m.setExecutionPermissionMode(s), A(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, d) => {
                    const f = P.budgetGuard?.cycleCostCapUsd ?? 20, M = Math.max(f, d);
                    m.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: d,
                      cycleCostCapUsd: M
                    }), A(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${d.toFixed(2)} / 周期上限 $${M.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    N(null);
                    const s = m.runDemoCostApprovalScenario();
                    A(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    N(null);
                    const s = m.runDemoMultiBotConflictScenario();
                    A(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    N(null), m.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && A(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: be,
                  onFreeformNeedsMeReply: at,
                  onToggleSplitCompareCandidate: (s, d) => {
                    Q && ge?.candidateId === s ? (X(!1), ie(null)) : (J(null), ie({ candidateId: s, patch: d }), X(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    m.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: rt,
                  shotRoutingPreview: Dt,
                  onOpenModelSettings: () => Te(!0),
                  onTriggerShotRoutingPreview: () => {
                    N(null);
                    const s = m.previewShotModelRouting(!0);
                    Ot(s);
                    const d = s.filter(
                      (M) => M.chosenChannel === "local_motion_graphic_ae"
                    ).length, f = s.reduce(
                      (M, v) => M + v.estimatedCostUsd,
                      0
                    );
                    A(
                      `智能选模完成：${d} 个包装/文字镜头直走本地动效 $0.00，仅 ${s.length - d} 个实拍主镜调用已勾选 fal 模型（预估 $${f.toFixed(2)}）。`
                    );
                  }
                }
              ),
              /* @__PURE__ */ L.jsx(
                Hs,
                {
                  locale: x,
                  project: P,
                  activeClip: Ae,
                  activeGraph: Qe,
                  luts: P.luts,
                  playhead: P.playhead,
                  isPlaying: Be,
                  canUndo: _.canUndo,
                  canRedo: _.canRedo,
                  cursorsHidden: We,
                  splitCompareOpen: Q,
                  splitPositionPct: Ut,
                  comparePatch: we,
                  onTogglePlay: () => Ht((s) => !s),
                  onUndo: () => m.undo(),
                  onRedo: () => m.redo(),
                  onToggleCursorsHidden: () => Ft((s) => !s),
                  onToggleSplitCompare: () => X((s) => !s),
                  onChangeSplitPosition: Gt
                }
              ),
              /* @__PURE__ */ L.jsx(
                Zs,
                {
                  locale: x,
                  open: U,
                  project: P,
                  activeClip: Ae,
                  activeGraph: Qe,
                  luts: P.luts,
                  onToggleOpen: () => G((s) => !s),
                  onUpdateColorGrade: (s, d, f) => m.updateColorGrade(s, d, f),
                  onUpdateLut3d: (s, d, f, M) => m.updateLut3d(s, d, f, M),
                  onUpdateAudioMix: (s, d, f) => {
                    const M = P.tracks.filter((v) => v.kind === "audio").map((v) => v.id);
                    m.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: d,
                        attenuationDb: f,
                        bgmTrackIds: M
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    m.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, d) => {
                    m.renderAeMotionLayer(s, d);
                  },
                  onUpdateSubtitleCue: (s, d, f) => {
                    m.upsertSubtitleCue(s, d, f);
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ L.jsx(
          Vs,
          {
            locale: x,
            project: P,
            tracks: P.tracks,
            playhead: P.playhead,
            selectedClipId: P.selectedClipId ?? null,
            botPresence: ue,
            botActions: Jt,
            canUndo: _.canUndo,
            canRedo: _.canRedo,
            lastTimelineError: _.lastTimelineError,
            nowMs: Ee,
            onSelectClip: (s) => m.selectClip(s),
            onScrubPlayhead: (s) => m.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => m.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, d) => m.splitClipAtFrame(s, d),
            onMoveClip: (s, d, f) => m.moveClip(s, d, f),
            onTrimClip: (s, d, f) => m.trimClip(s, d, f),
            onRippleDeleteClip: (s) => m.rippleDeleteClip(s),
            onCloseTrackGaps: (s) => m.closeTrackGaps(s),
            onSnapCutsToBeats: () => {
              m.snapCutsToBeats({ redetect: !0 });
            },
            onToggleTrackSolo: (s) => m.toggleTrackSolo(s),
            onToggleTrackMute: (s) => m.toggleTrackMute(s),
            onToggleTrackLock: (s) => m.toggleTrackLock(s),
            onAddVideoTrack: () => {
              m.addVideoTrack();
            },
            onAddAudioTrack: () => {
              m.addAudioTrack();
            },
            onInsertMediaClip: (s, d) => {
              m.insertMediaClip(s, d);
            },
            onUpsertSubtitleCue: (s, d, f) => {
              m.upsertSubtitleCue(s, d, f);
            },
            onUndo: () => m.undo(),
            onRedo: () => m.redo(),
            onBeginTimelineTransaction: () => m.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              m.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ L.jsx(
          zs,
          {
            presence: ue,
            containerRef: D,
            hidden: We,
            nowMs: Ee
          }
        ),
        /* @__PURE__ */ L.jsx(
          Ws,
          {
            project: P,
            open: $t,
            initialFormat: jt,
            manifests: P.exportManifests,
            provider: m.exportProvider,
            onClose: () => ze(!1),
            onPlanExport: ho
          }
        ),
        /* @__PURE__ */ L.jsx(
          Ks,
          {
            open: Nt,
            locale: x,
            modelPoolConfig: P.modelPoolConfig,
            budgetGuard: P.budgetGuard,
            costLedger: P.costLedger,
            cycleSpentUsd: P.cycleSpentUsd,
            onClose: () => Te(!1),
            onUpdateModelPool: (s) => {
              const d = m.updateModelPoolConfig(s);
              A(
                `已更新模型池配置：共勾选 ${d.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const d = m.updateBudgetGuard(s);
              A(
                `已保存三档额度上限：单次 $${d.runCostCapUsd.toFixed(2)} / 工程 $${d.projectCostCapUsd.toFixed(2)} / 周期 $${d.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.listVaultSecrets,
            onUpsertVaultSecret: e?.upsertVaultSecret,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        B.embedBotChat && /* @__PURE__ */ L.jsx(
          qs,
          {
            open: E,
            locale: x,
            discoveredBots: W,
            defaultResponderBotId: ve,
            probeDurationMs: wt,
            refreshing: qe,
            statusMessage: Me,
            onClose: () => he(!1),
            onRefresh: tt,
            onAuthorizeBot: so,
            onSetDefaultLead: ot,
            onProposeNewBot: io
          }
        )
      ]
    }
  );
}
const gi = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "45521d541461d5b34e5fecf29535517a748455d9",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Xo
});
function fi(S, e) {
  const o = go.createRoot(S);
  return o.render(lt.createElement(Rt, e)), {
    rerender(t) {
      o.render(lt.createElement(Rt, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  ki as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Pi as ActiveStudioSessionPointerSchema,
  Y as BOT_ROLE_DEFAULTS,
  Ii as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Ro as BotActionEventSchema,
  yi as BotDrivenParameterPatchSchema,
  Co as BotPresenceStateSchema,
  xi as CollaborationRoomStateSchema,
  Si as DEFAULT_FAL_MODEL_CATALOG,
  ut as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Mo as GitHubBindingStateSchema,
  Ci as GitHubBotActionRequestSchema,
  zs as MultiBotCursorLayer,
  Ri as NeedsMeDecisionCardSchema,
  qo as ORCA_PLUGIN_INSTALL_COMMAND,
  Xo as OVS_CORE_SCHEMA_VERSION,
  _i as OrcaHostProbeResultSchema,
  Mi as OrcaHostProbeResultV2Schema,
  Ti as PluginSidebarCockpitStateSchema,
  Se as ProjectDocumentSchema,
  Bi as StudioBotCapabilityRecordSchema,
  Ai as StudioCarrierModeSchema,
  Ei as StudioHostCapabilitiesSchema,
  gi as VENDOR_PROVENANCE,
  Rt as WorkbenchApp,
  li as WorkbenchStore,
  So as applyConfirmedBotPatchToProject,
  Eo as applyTimelineEditProposalInProject,
  wi as buildMultiBotCollabPrompt,
  $i as classifyStudioBotLinkState,
  Pe as createBuiltinLocalPerspectiveBots,
  Ue as createDefaultCollaborationRoomState,
  Qo as createDefaultHarnessManifest,
  vo as createInitialProject,
  w as createRationalTime,
  Ko as createStudioHostCapabilities,
  pe as createTimeRange,
  xo as fromBridgeV1ApplyBotPatch,
  Ni as fromBridgeV1GitHubSyncAction,
  Bo as inspectTimelineForProject,
  Ds as isBotPresenceActive,
  fi as mountWorkbenchUi,
  Ao as proposeTimelineEditInProject,
  Wo as routeRoomMessage,
  Oo as selectModelForShot,
  Di as toBridgeV1Snapshot,
  dt as validateProjectInvariants
};
