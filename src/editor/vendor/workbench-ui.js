/* Bundled offline from IcestoneTech/video-studio-core@02c735f12e2fef7bd7280213caf3ef1df0bed824 (@ovs/workbench-ui) */
import { r as P, j as pe, c as sa, R as sn } from "./react-vendor.js";
import { aG as ss, D as ls, createTimeRange as xe, ClipSchema as Mt, S as na, B as _t, aH as ia, M as Mn, createRationalTime as oe, aI as _n, aJ as An, v as Ye, aK as et, o as Bn, t as aa, aL as ra, createBlankStudioProject as ca, ProjectDocumentSchema as Tt, AssetReferenceSchema as Vo, l as la, aM as da, aN as ua, aO as pa, MathExplainerSceneSchema as ha, e as ma, d as ga, aP as fa, _ as Ne, af as va, aQ as ya, aR as ba, aS as Ia, aT as Sa, a as Ca, aU as ka, aV as Pa, aW as Ta, aX as Ra, a7 as nn, aE as xa, ab as Ma, aY as _a, ah as ns, aZ as Aa, a_ as Ba, a4 as Ea, a$ as wa, b0 as an, b1 as Na, b2 as Ko, b3 as Oa, b4 as Da, b5 as $a, b6 as La, b7 as ja, a9 as ht, parseOvsActionsFromReply as ro, orcaHistoryFingerprint as co, b8 as ut, b9 as zo, ba as Fa, bb as is, routeRoomMessage as Ua, ac as Ga, bc as go, bd as Ha, a8 as rn, ar as Za, aa as Va, be as Ka, bf as za, bg as Wa, bh as qa, bi as Qa, bj as cn, ai as Ja, extractRawMentionHandles as Xa, bk as lo, O as Ya } from "./core-schema.js";
import { bl as Gc, bm as Hc, bn as Zc, BUILTIN_DIRECTOR_SKILL_IDS as Vc, bo as Kc, bp as zc, BuiltinDirectorSkillIdSchema as Wc, X as qc, bq as Qc, br as Jc, ax as Xc, bs as Yc, DIRECTOR_SKILLS_CATALOG as el, DIRECTOR_SKILLS_UPSTREAM_SOURCE as tl, DirectorSkillCatalogEntrySchema as ol, DirectorSkillUpstreamSourceSchema as sl, bt as nl, MATH_EXPLAINER_TEMPLATES as il, MATH_EXPLAINER_TEMPLATE_IDS as al, x as rl, bu as cl, bv as ll, bw as dl, bx as ul, aF as pl, by as hl, bz as ml, c as gl, bA as fl, bB as vl, bC as yl, bD as bl, bE as Il, bF as Sl, bG as Cl, bH as kl, as as Pl, bI as Tl, bJ as Rl, createInitialProject as xl, bK as Ml, getDirectorSkillById as _l, getDirectorSkillsForRole as Al, E as Bl, isBuiltinDirectorSkillId as El, bL as wl, matchExplicitDirectorSkillIdInText as Nl, bM as Ol, aw as Dl, am as $l } from "./core-schema.js";
import { I as er, W as En, D as uo, d as ln, e as tr, f as or, P as sr, O as nr, G as ir, S as ar, g as rr, E as cr, h as lr, i as dr, T as ur, j as pr, k as bo, l as hr } from "./workbench-modals.js";
import { A as jl } from "./workbench-modals.js";
import { D as mr, q as gr, s as fr, v as vr, t as yr, u as br, w as Ir, x as Sr, y as Cr, A as kr, B as Pr, z as Tr, E as Rr, F as xr, G as wn, H as zt, I as as, J as Nn, K as fo, m as Mr, d as On, f as Dn, g as $n, T as xt, L as Ln, O as _r, Q as dn, R as un, S as Ar, U as vo, V as pn, X as hn, Y as mn, Z as gn, _ as Br, $ as Er, a0 as wr, a1 as Nr, a2 as Or, a3 as Dr, a4 as $r, a5 as Wo, a6 as Lr, a7 as jr, a8 as Fr, a9 as Ur, n as Gr } from "./ovs-engines.js";
import { o as Ul, aa as Gl, M as Hl, P as Zl, ab as Vl, ac as Kl, ad as zl } from "./ovs-engines.js";
import { r as Hr, p as Zr, b as rs, g as Vr, B as Kr, d as qo, c as Qo, f as Zt, e as zr, h as Wr, i as qr, m as Qr, j as Jr, A as Xr, k as Yr, l as Jo, P as ec, F as tc, n as oc, M as sc } from "./workbench-components.js";
import { o as ql, V as Ql, q as Jl, s as Xl } from "./workbench-components.js";
const fn = "ovs.webgpu-compositor", vn = "ovs.export-interop", yn = mr.id, ds = {
  serializeProjectToOtio: Ir,
  validateOtioDocument: br,
  exportProjectToFcpxml: yr,
  validateFcpxmlDocument: vr,
  createDefaultLocalRenderSpec: fr,
  planFfmpegRender: gr
}, nc = [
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
function bn(h) {
  const e = h.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = nc.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), n = o.length, a = n > 0 ? "external_enhanced" : "builtin_ready", c = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : xr;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: i
  };
}
function ic() {
  return {
    manifest: {
      id: fn,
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
      const h = Date.now(), e = await Zr(), o = Math.max(0, Date.now() - h);
      return {
        connectorId: fn,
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
    async invoke(h) {
      return Hr(h);
    }
  };
}
function ac(h = ds) {
  return {
    manifest: {
      id: vn,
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
        connectorId: vn,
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
      return rs(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function rc(h = {}, e = {}) {
  const o = e.exportProvider ?? ds, t = new Sr(h);
  return t.register(ic()), t.register(ac(o)), Cr(t, e.aiProviders), t.register(new kr(e.aeBridge)), t.register(new Pr()), t.register(new Tr()), t.register(Rr()), t;
}
function cc(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new wn(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function lc(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new wn(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function yo(h, e) {
  return JSON.stringify([h, e]);
}
function Vt(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function In(h, e, o) {
  const t = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const c of h) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: m, title: u } = c, g = (T) => JSON.stringify([
      T.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? m : void 0,
      u
    ]), v = g(c.filePath);
    if (a.has(v)) continue;
    const C = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in C) {
      n.push(C.error);
      continue;
    }
    const y = g("pending" in C ? C.pending.filePath : C.filePath);
    a.has(y) || ("pending" in C ? i.push(C.pending) : t.push({ ...c, filePath: C.filePath })), a.add(v), a.add(y);
  }
  return { ready: t, pending: i, warnings: n };
}
class dc {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((n) => {
      const a = n.turnTrace?.actionExecution;
      return a && (Vt(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of o.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, t.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function uc(h, e) {
  const o = [], t = [];
  for (const i of h) {
    if (i.type === "propose_ai_generation") continue;
    if (i.type !== "import_local_media") {
      o.push({ action: i });
      continue;
    }
    const n = await e?.(i.filePath).catch(() => {
    });
    n?.ok ? o.push({ action: i, media: n.media }) : t.push(n?.error ?? "无法导入本机素材。");
  }
  return { edits: o, warnings: t };
}
function Ut(h, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function Sn(h, e, o) {
  return An.parse({ id: o, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function jn(h, e) {
  const o = (c) => ls(c, e), t = (c, l) => {
    const d = Math.round((_t(c) + _t(l)) * e);
    return oe(Math.max(l.value > 0 ? 1 : 0, d - o(c).value), e);
  }, i = (c) => ({
    startTime: o(c.startTime),
    duration: t(c.startTime, c.duration)
  }), n = (c) => ({
    ...c,
    time: o(c.time),
    duration: c.duration && t(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: o(c.beat.time) }
  }), a = (c) => ({
    ...c,
    availableRange: c.availableRange && i(c.availableRange)
  });
  return {
    ...h,
    playhead: o(h.playhead),
    tracks: h.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(n),
      clips: c.clips.map((l) => ({
        ...l,
        timelineStart: o(l.timelineStart),
        sourceRange: {
          startTime: o(l.sourceRange.startTime),
          duration: t(l.timelineStart, l.sourceRange.duration)
        },
        mediaRef: a(l.mediaRef),
        takes: l.takes.map((d) => ({ ...d, mediaRef: a(d.mediaRef) })),
        markers: l.markers.map(n),
        subtitleCues: l.subtitleCues.map((d) => ({ ...d, range: i(d.range) })),
        beatMarkers: l.beatMarkers.map((d) => ({ ...d, time: o(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function Cn(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Fn(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function pc(h, e) {
  const o = (e ?? "").trim().toLowerCase();
  if (h === "video") {
    if (o === "trk_v1" || o === "v1") return "V1 主画面";
    if (o === "trk_v2" || o === "v2") return "V2 动效/HUD";
    const t = /^(?:trk_v|v)([1-9]\d*)$/.exec(o);
    return t ? `V${t[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (h === "audio") {
    if (o === "trk_a1" || o === "a1") return "A1 配乐 BGM";
    if (o === "trk_a2" || o === "a2") return "A2 音效 SFX";
    const t = /^(?:trk_a|a)([1-9]\d*)$/.exec(o);
    return t ? `A${t[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (h === "subtitle") {
    if (!e || o === "trk_s1" || o === "s1") return "S1 字幕";
    const t = /^(?:trk_s|s)([1-9]\d*)$/.exec(o);
    return t ? `S${t[1]} 字幕` : e;
  }
  return e ?? h;
}
function Un(h, e, o, t = !1) {
  const i = o ? h.tracks.find((n) => n.id === o) : h.tracks.find((n) => n.kind === e);
  if (o) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = Fn(o);
    if (n !== void 0) {
      if (n !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${n} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!t)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return i;
}
function hc(h, e) {
  try {
    if (Un(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function mc(h, { action: e, media: o }, t) {
  const i = h.settings.fps, n = (y) => oe(y, i), a = (y) => Math.round(_t(y) * i), c = (y, T, w = 0) => y ?? (T === void 0 ? w : Math.round(T * i)), l = (y, T, w = !1) => {
    const _ = Un(h, y, T, w);
    if (_) return { track: _, project: h };
    const N = T ?? (y === "subtitle" ? "trk_s1" : y === "audio" ? "trk_a1" : y === "video" ? "trk_v1" : `${t}_track`), D = _n.parse({ kind: y, id: N, name: pc(y, N) });
    return { track: D, project: { ...h, tracks: [...h.tracks, D] } };
  };
  if (e.type === "set_project_meta") {
    const { title: y, width: T = h.settings.width, height: w = h.settings.height, fps: _ = i } = e, N = _ === i ? h : jn(h, _);
    return { project: { ...N, name: y ?? h.name, settings: { ...N.settings, width: T, height: w, fps: _ } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const y = e.type === "add_shot_clip" ? e : void 0, T = y?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), w = y?.trackKind ?? (T && y ? h.tracks.find((p) => p.id === T)?.kind ?? Fn(T) : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), _ = l(w, T, !!y?.trackKind);
    if (_.track.locked) throw new Error("轨道已锁定。");
    const N = o ? Math.floor(o.durationSeconds * i + 1e-6) : c(y?.durationFrames, y?.durationSec, 3 * i), D = xe(n(0), n(Math.max(1, Math.round(N))));
    if (e.type === "import_local_media" && o) {
      const p = {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: D,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      };
      if (e.replaceTrack) {
        const W = Mt.parse({
          id: t,
          name: e.title ?? o.name ?? "素材",
          timelineStart: n(c(e.startFrame, e.startSec, 0)),
          sourceRange: D,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: p
        }), E = Ut(_.project, _.track, []);
        return { project: zt(E, _.track.id, W), primary: W };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const W = Cn(o.filePath), E = _.track.clips.find(
          (L) => Cn(L.mediaRef.uri) === W
        );
        if (E) {
          const L = {
            ...E,
            name: e.title ?? o.name ?? E.name,
            sourceRange: D,
            mediaRef: { ...E.mediaRef, ...p }
          };
          return {
            project: Ut(
              _.project,
              _.track,
              _.track.clips.map((F) => F.id === E.id ? L : F)
            ),
            primary: L,
            warning: `目标轨道 ${_.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${o.filePath}`
          };
        }
      }
    }
    const V = _.track.clips.reduce((p, W) => Math.max(p, a(W.timelineStart) + a(W.sourceRange.duration)), 0), j = Mt.parse({
      id: t,
      name: e.title ?? y?.label ?? o?.name ?? "分镜",
      timelineStart: n(c(e.startFrame, e.startSec, V)),
      sourceRange: D,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: D,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: y ? { storyboard: !0, label: y.label, notes: y.notes, prompt: y.prompt, colorTag: y.colorTag } : void 0,
      transitionIn: y?.transitionIn ? Sn(y.transitionIn, Math.min(0.5, N / i), `${t}_in`) : void 0
    });
    return { project: zt(_.project, _.track.id, j), primary: j };
  }
  if (e.type === "upsert_subtitle") {
    const y = l("subtitle");
    let T = e.subtitleId ?? `${t}_cue`, w = e.subtitleId ? y.track.clips.find((L) => L.subtitleCues.some((F) => F.id === T)) : void 0, _ = w?.subtitleCues.find((L) => L.id === T);
    const N = c(e.startFrame, e.startSec, a(_ ? _.range.startTime : h.playhead)), D = c(e.endFrame, e.endSec, _ ? N + a(_.range.duration) : N + Math.round(2 * i));
    if (D <= N) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), F = D - N;
      for (const ae of y.track.clips) {
        const le = ae.subtitleCues.find(
          (he) => he.text.trim() === L && a(he.range.startTime) === N && a(he.range.duration) === F
        );
        if (le) {
          w = ae, _ = le, T = le.id;
          break;
        }
      }
    }
    const V = na.parse({ id: T, text: e.text, range: xe(n(N), n(D - N)), style: e.style ?? _?.style }), j = w ?? y.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0), p = j ?? Mt.parse({
      id: t,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: xe(n(0), n(D)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), W = p.subtitleCues.some((L) => L.id === T) ? p.subtitleCues.map((L) => L.id === T ? V : L) : [...p.subtitleCues, V], E = {
      ...p,
      subtitleCues: W,
      sourceRange: { ...p.sourceRange, duration: n(Math.max(D, a(p.sourceRange.duration))) }
    };
    return { project: Ut(y.project, y.track, j ? y.track.clips.map((L) => L.id === p.id ? E : L) : [...y.track.clips, E]), primary: { ...E, timelineStart: n(N) } };
  }
  if (e.type === "update_color_grade") {
    const y = h.nodeGraphs.find((A) => A.nodes.some((k) => k.kind === "color_grade"));
    if (!y) throw new Error("未找到调色节点。");
    const T = Vr(h.luts), w = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, _ = w && T.find((A) => A.id === w || A.title === w), N = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, D = (A) => typeof A == "number" && Number.isFinite(A) ? A : void 0, V = (A, k, Q) => Math.max(k, Math.min(Q, A)), j = D(e.exposure), p = D(e.contrast), W = D(e.saturation), E = D(e.temperature), L = D(e.warmth), F = j !== void 0 || p !== void 0 || W !== void 0 || E !== void 0 || L !== void 0, ae = !!(e.lutPreset && !_ && N === void 0);
    if (ae && !F) {
      const A = T.map((k) => k.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${A}。`);
    }
    let le = E;
    le === void 0 && L !== void 0 && (le = Math.abs(L) <= 1 ? L * 100 : L);
    const he = le === void 0 ? N : V(le, -100, 100), X = y.nodes.map((A) => {
      if (A.kind === "lut_3d" && _) return { ...A, params: { ...A.params, lutId: _.id } };
      if (A.kind !== "color_grade") return A;
      const k = j !== void 0 ? V(j, -6, 6) : A.params.exposure, Q = p !== void 0 ? V(p, 0, 3) : A.params.contrast, be = W !== void 0 ? V(W, 0, 3) : A.params.saturation, Ie = he ?? A.params.temperature;
      return { ...A, params: { ...A.params, exposure: k, contrast: Q, saturation: be, temperature: Ie } };
    }), ke = _ && X.some((A) => A.kind === "lut_3d") && !h.luts.some((A) => A.id === _.id), Re = ae ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: ke ? [...h.luts, _] : h.luts,
        nodeGraphs: h.nodeGraphs.map((A) => A.id === y.id ? { ...y, nodes: X } : A)
      },
      ...Re ? { warning: Re } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), g = h.tracks.find((y) => d ? y.id === d : u ? y.clips.some((T) => T.id === u) : y.kind === "video"), v = u ? g?.clips.find((y) => y.id === u) : g?.clips[m ?? -1];
  if (!g || !v) throw new Error("未找到目标片段。");
  if (g.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Ut(h, g, g.clips.filter((y) => y.id !== v.id)) };
  if (e.type === "split_clip") {
    const y = n(c(e.atFrame, e.atSec, a(h.playhead))), T = as(h, v.id, y), w = T.tracks.find((_) => _.id === g.id)?.clips.find((_) => a(_.timelineStart) === y.value);
    return { project: T, primary: w };
  }
  if (e.type === "move_clip") {
    const y = n(c(e.startFrame, e.startSec, a(v.timelineStart)));
    return { project: Nn(h, v.id, e.targetTrackId ?? g.id, y), primary: { ...v, timelineStart: y } };
  }
  if (e.type === "trim_clip") {
    const y = a(v.sourceRange.startTime), T = e.inFrame ?? y, w = y + a(v.sourceRange.duration), _ = e.outFrame ?? c(e.durationFrames, e.durationSec, w - T) + T;
    if (_ <= T) throw new Error("修剪后的片段必须大于零帧。");
    let N = h;
    return _ > w && (N = fo(N, v.id, "out", n(_ - w))), T !== y && (N = fo(N, v.id, "in", n(T - y))), _ < w && (N = fo(N, v.id, "out", n(_ - w))), { project: N, primary: N.tracks.find((D) => D.id === g.id)?.clips.find((D) => D.id === v.id) };
  }
  let C;
  if (e.type === "set_transition") {
    const y = Math.min(30, _t(v.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    C = { ...v, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Sn(e.transitionType ?? e.typeName ?? "fade", y, t) };
  } else if (e.type === "apply_motion_3d") {
    const y = ia.parse(e.preset), T = Mn.parse({ ...Mr(y).defaultScene, ...e.params, presetId: y });
    C = { ...v, motion3D: T, postprocessing: T.postprocessing };
  } else {
    const y = On.parse(e.preset), T = Dn.parse({ ...$n(y).defaultParams, ...e.params });
    C = { ...v, metadata: { ...v.metadata, commercialMotion: { templateId: y, params: T, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Ut(h, g, g.clips.map((y) => y.id === v.id ? C : y)), primary: C };
}
function kn(h, e, o) {
  let t = h, i;
  const n = [], a = [];
  let c = 0;
  e.forEach((g, v) => {
    try {
      const C = mc(t, g, `chat_${ss(o).slice(0, 14)}_${v}`);
      if (C.warning && n.push(C.warning), C.project === t) return;
      t = C.project, i ??= C.primary, i && i.timelineStart.rate !== t.settings.fps && (i = { ...i, timelineStart: ls(i.timelineStart, t.settings.fps) }), a.push(g.action.type);
    } catch (C) {
      c += 1, n.push(`${g.action.type}：${C instanceof Error ? C.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && t.tracks.some((g) => g.clips.some((v) => v.id === i?.id)) ? t = { ...t, selectedClipId: i.id, playhead: i.timelineStart } : t.selectedClipId && !t.tracks.some((g) => g.clips.some((v) => v.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const l = a.filter((g) => g === "add_shot_clip").length, d = a.filter((g) => g === "upsert_subtitle").length, m = a.includes("update_color_grade"), u = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", m ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, skippedCount: c, warnings: n, summaryZh: `已同步时间轴：${u || `${a.length} 项编辑`}` };
}
const Kt = (h) => h !== null && typeof h == "object" && !Array.isArray(h), Ht = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), Xo = (h) => Kt(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function gc(h, e) {
  const o = ({ revision: t, updatedAt: i, ...n }) => n;
  return !Ht(o(h), o(e));
}
function Yo(h) {
  const e = /* @__PURE__ */ new Map();
  for (const o of h) {
    const t = Kt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function cs(h, e, o, t) {
  if (Ht(e, h) || Ht(e, o)) return o;
  if (Ht(o, h)) return e;
  if (t && Xo(h) && Xo(e) && Xo(o) && (h.rate !== e.rate || h.rate !== o.rate))
    return Ht(ls(h, o.rate), o) ? e : o;
  if (Kt(e) && Kt(o) && (h === void 0 || Kt(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, cs(h?.[n], e[n], o[n], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (h === void 0 || Array.isArray(h))) {
    const i = Yo(h ?? []), n = Yo(e), a = Yo(o);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((l) => cs(i.get(l), n.get(l), a.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function po(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Gn(h, e, o, t = !1) {
  const i = e.collaborationRoom, n = o.collaborationRoom, a = h.collaborationRoom ?? (t ? void 0 : i), c = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !i?.messages.length) return h;
  const l = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const u = d.get(m.messageId), g = m.turnTrace?.actionExecution, v = u?.turnTrace?.actionExecution;
    g && (!v || !t || v.status === "proposed" && g.status !== "proposed" || v.status === "applied" && g.status === "undone") || !u && (t || m.turnTrace) || po(m) && !po(u) && (!t || !v) ? l.set(m.messageId, m) : u && po(u) && !po(m) && l.set(m.messageId, u);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? et(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function Hn(h, e) {
  const o = Gn(e, h, e, !0);
  return Ye(o).valid ? o : e;
}
function fc(h, e, o) {
  const t = h.settings.fps !== e.settings.fps || h.settings.fps !== o.settings.fps;
  try {
    const i = Gn(cs(h, e, o, t), e, o), n = t ? jn(i, i.settings.fps) : i;
    if (Ye(n).valid) return n;
  } catch {
  }
  return Hn(e, o);
}
function us(h, e, o, t) {
  const i = h.tracks.find((a) => a.id === o && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = _n.parse({ id: h.tracks.some((a) => a.id === o) ? `${o}_${h.revision}` : o, name: t, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function ps(h, e) {
  return h.clips.reduce((o, t) => {
    const i = aa(xe(t.timelineStart, t.sourceRange.duration));
    return Bn(i, o) > 0 ? i : o;
  }, oe(0, e));
}
function Zn(h, e) {
  return oe(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function vc(h, e) {
  let o = h;
  const t = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const c = a.kind === "audio", l = us(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, m = Zn(a.durationSeconds, t), u = xe(oe(0, t), m);
    o = zt(l.project, l.track.id, Mt.parse({
      id: d,
      name: a.name,
      timelineStart: ps(l.track, t),
      sourceRange: u,
      nodeGraphId: c ? void 0 : h.nodeGraphs[0]?.id,
      mediaRef: {
        uri: a.filePath,
        kind: a.kind,
        mimeType: a.mimeType,
        availableRange: u,
        metadata: { hasAudio: a.hasAudio, width: a.width, height: a.height, fps: a.fps }
      }
    })), i ??= d;
  }
  return i ? { ...o, selectedClipId: i } : o;
}
function Vn(h, e, o) {
  const t = h.mediaRef.metadata?.duration;
  return Zn(h.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function yc(h, e, o) {
  const t = h.settings.fps, i = us(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((l) => l.id === a)) return h;
  const c = h.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === n.clipId);
  return zt(i.project, i.track.id, Mt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? ps(i.track, t),
    sourceRange: xe(oe(0, t), Vn(n, o, t)),
    mediaRef: n.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function bc(h, e) {
  const o = h.tracks.find((C) => C.kind === "take-candidates"), t = o?.clips.find((C) => C.takes.some((y) => y.id === e)), i = t?.takes.find((C) => C.id === e);
  if (!t || !i || !o) return h;
  const { track: n, project: a } = us(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || o.locked)
    throw new xt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = h.settings.fps, l = n.clips.find((C) => C.id === t.metadata?.generationTargetClipId), d = Vn(i, t.sourceRange.duration.value / c, c), m = xe(
    oe(0, c),
    l && Bn(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), u = {
    ...l ?? t,
    id: l?.id ?? `main_${i.id}`,
    name: l?.name ?? i.label,
    timelineStart: l?.timelineStart ?? ps(n, c),
    sourceRange: m,
    nodeGraphId: l?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...i, clipId: l?.id ?? `main_${i.id}` }]
  }, g = t.takes.filter((C) => C.id !== e), v = {
    ...a,
    selectedClipId: u.id,
    tracks: a.tracks.map((C) => C.id === n.id ? { ...C, clips: l ? C.clips.map((y) => y.id === u.id ? u : y) : [...C.clips, u] } : C.id !== o.id ? C : { ...C, clips: C.clips.flatMap((y) => y.id !== t.id ? [y] : g.length ? [{ ...y, takes: g, mediaRef: g[0].mediaRef }] : []) })
  };
  return Ln(v, u.id, e);
}
const Ic = "ovs.ae.v1";
function Sc(h) {
  return {
    status: h.status,
    platform: h.platform,
    aerenderPath: h.aerenderPath,
    version: h.version,
    installedPlugins: [...h.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function Cc(h, e) {
  const o = En.find(
    (t) => t.id === h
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
function kc(h, e) {
  const o = {};
  for (const t of h.connectors) {
    if (t.kind !== "ai-provider") continue;
    const n = e.get(t.id)?.manifest?.providerId;
    n && (o[n] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Pc(h) {
  const e = h.audioMixSpec ?? vo(-14), o = h.voiceProfiles?.[0] ?? null;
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
function Tc(h) {
  const e = h.settings.fps, o = h.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), i = h.avSyncAnchors ?? [], n = i.filter((l) => l.kind === "beat_cut"), a = h.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = i.reduce((l, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > l ? m : l;
  }, 0);
  return {
    fps: e,
    sampleRateHz: o,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(c.toFixed(2)),
    withinOneFrame: c <= t,
    beatLockedCutCount: n.length,
    alignedCueCount: a.length
  };
}
function Rc(h) {
  const e = [];
  for (const o of h.tracks)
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
const Gt = 2500, xc = 3e4, Mc = "bot-group-member-";
function Pn(h) {
  return h.toLowerCase().startsWith(Mc);
}
function ho(h) {
  if (!h?.length) return;
  const e = (o) => {
    if (Array.isArray(o)) return o.map(e);
    if (o && typeof o == "object") {
      const t = Object.entries(o).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(t.map(([i, n]) => [i, e(n)]));
    }
    return o;
  };
  return JSON.stringify(e(h));
}
function Xe(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function ze(h) {
  return !Xe(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function es(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function Rt(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function ts(h, e, o) {
  return !h || !e || h === e ? !0 : Pn(h) || Pn(e);
}
function pt(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? yo(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class _c {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new dc();
  convergedMessageTargets = /* @__PURE__ */ new Map();
  convergedBatchAliases = /* @__PURE__ */ new Map();
  pairedTerminalHistoryIds = /* @__PURE__ */ new Map();
  messageActionPayloads = /* @__PURE__ */ new Map();
  history;
  /**
   * Monotonic published revision counter. Increments strictly (+1) on every
   * mutation, undo(), and redo() so optimistic concurrency tokens
   * (`expectedRevision` / `expectedProjectRevision`) can never collide after undo.
   */
  publishedRevision;
  projectLoadEpoch = 0;
  liveProjectBaseline;
  projectChatEpoch = 0;
  teamLiveStatus = [];
  discoveredBots = [];
  activeStage;
  exportStatusMessage = null;
  lastExportPreview = null;
  lastTimelineError = null;
  aiVariantTelemetry = {};
  aeHostDiagnostics = er;
  aeSelectedTemplateId = En[0]?.id ?? "ovs_tpl_kinetic_title";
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
  cachedAuthProject = null;
  projectDocVersion = 0;
  cachedAuthVersion = -1;
  cachedAuthRev = -1;
  cachedAuthClipId = null;
  cachedAuthPlayhead = null;
  listeners = /* @__PURE__ */ new Set();
  choreographer;
  disposed = !1;
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(e = ca(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new ra(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? ds, this.connectorRegistry = o.connectorRegistry ?? rc(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new _r({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Kr(() => this.emit(!0));
  }
  cancelChoreography() {
    this.disposed || this.choreographer.cancelChoreography(!0);
  }
  setCursorsPaused(e) {
    this.disposed || this.choreographer.setPaused(e);
  }
  dispose() {
    this.disposed = !0, this.choreographer.dispose(), this.listeners.clear();
  }
  syncChoreographerLiveState(e = this.getAuthoritativeProject(), o = this.discoveredBots) {
    this.choreographer.syncLiveState(
      {
        teamLiveStatus: this.teamLiveStatus,
        roomMessages: e.collaborationRoom?.messages ?? [],
        discoveredBots: o
      },
      !1
    );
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
    return this.disposed ? () => {
    } : (this.listeners.add(e), () => {
      this.listeners.delete(e);
    });
  }
  emit(e = !1) {
    if (!this.disposed) {
      e || (this.projectDocVersion += 1);
      for (const o of this.listeners)
        try {
          o();
        } catch (t) {
          console.error("[WorkbenchStore] listener error", t);
        }
    }
  }
  getAuthoritativeProject() {
    if (this.cachedAuthProject !== null && this.cachedAuthVersion === this.projectDocVersion && this.cachedAuthRev === this.publishedRevision && this.cachedAuthClipId === this.selectedClipId && this.cachedAuthPlayhead === this.playhead)
      return this.cachedAuthProject;
    const e = {
      ...this.history.current,
      revision: this.publishedRevision,
      selectedClipId: this.selectedClipId,
      playhead: { ...this.playhead }
    };
    return this.cachedAuthProject = e, this.cachedAuthVersion = this.projectDocVersion, this.cachedAuthRev = this.publishedRevision, this.cachedAuthClipId = this.selectedClipId, this.cachedAuthPlayhead = this.playhead, e;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return bn(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = Tt.parse(e), i = t.id !== this.history.current.id, n = o && !i;
    this.liveProjectBaseline = t, i ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : n || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(t, n, !n);
  }
  replaceProjectDocument(e, o, t = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const n = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), a = {
      ...e,
      revision: n
    };
    this.history.execute({
      label: `Sync external project revision ${n}`,
      apply: () => a
    }), this.publishedRevision = n, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, t && this.projectLoadEpoch++, o || this.projectChatEpoch++, this.syncChoreographerLiveState(a), this.emit();
  }
  applyLiveProjectDocument(e) {
    const o = this.getAuthoritativeProject();
    if (e.id !== o.id) return;
    const t = Tt.safeParse(e);
    if (!t.success || !Ye(t.data).valid) return;
    const i = t.data, n = fc(this.liveProjectBaseline, o, i), a = Ye(n).valid ? n : Hn(o, i);
    this.liveProjectBaseline = i;
    const c = qo(o, a);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return gc(e, this.liveProjectBaseline);
  }
  confirmLiveProjectSave(e, o) {
    this.isCurrentProject(e.id, o) && (this.liveProjectBaseline = e);
  }
  isCurrentProject(e, o) {
    return this.history.current.id === e && this.projectLoadEpoch === o;
  }
  isCurrentChatSession(e, o) {
    return this.history.current.id === e && this.projectChatEpoch === o;
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), o = this.history.getUndoLabels(), t = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: o[o.length - 1] ?? null,
      invariants: Ye(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: bn(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: kc(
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
      audioQc: Pc(e),
      syncQc: Tc(e),
      botProposals: Rc(e),
      activeExecutionPlan: this.activeExecutionPlan,
      lastApprovalToken: this.lastApprovalToken,
      pendingNeedsMeCards: e.pendingNeedsMeCards ?? [],
      isHumanTimelineDragging: this.humanTimelineDragging,
      bufferedExternalSyncCount: this.bufferedExternalSyncQueue.length,
      ephemeralBotPresence: this.choreographer.getPresence(),
      choreoEnteringTargets: this.choreographer.getEnteringTargets()
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Consistency, Audio, AV-Sync & Brand Replication (OVS-13/14/15/19)
  // ---------------------------------------------------------------------------
  upsertAssetReference(e, o = {}) {
    const t = Vo.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let a = n.findIndex((d) => d.id === t.id);
    a < 0 && o.matchByContentSha256 && t.contentSha256 && (a = n.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const c = a < 0 ? [...n, t] : n.map(
      (d, m) => m !== a ? d : o.replaceExisting ? t : Vo.parse({
        ...d,
        ...t,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...t.referenceUris])),
        canonicalTraitTokens: t.canonicalTraitTokens.length > 0 ? t.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || t.metadata ? { ...d.metadata ?? {}, ...t.metadata ?? {} } : void 0
      })
    );
    if (a >= 0 && JSON.stringify(n[a]) === JSON.stringify(c[a]))
      return n[a];
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${t.name}`,
      apply: (d) => ({
        ...d,
        revision: l,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: c
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a < 0 ? t : c[a];
  }
  upsertAssetReferenceAndLock(e, o) {
    const t = Vo.parse(e), i = la.parse(o), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], c = [
      ...(n.consistencyLocks ?? []).filter((u) => u.id !== i.id),
      i
    ], l = dn(a, c, {
      clipId: n.selectedClipId ?? void 0
    }), d = l.valid ? un(l, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${i.scope})`,
      apply: (u) => ({
        ...u,
        revision: m,
        assetReferences: a,
        consistencyLocks: c
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Ar(e), i = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((a) => a.id !== o.id),
      o
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${o.displayName}`,
      apply: (a) => ({
        ...a,
        revision: n,
        voiceProfiles: i
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), o;
  }
  updateAudioMixSpec(e = -14, o = {}) {
    const t = vo(e, o), i = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${t.targetLufs} LUFS`,
      apply: (n) => ({
        ...n,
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
    const t = da.parse(e), i = ua.parse(o), n = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), l = n.nodeGraphs[0]?.id ?? null, d = Qo.find(
      (k) => k.id === t.recommendedLutId
    ), m = d && !n.luts.some((k) => k.id === d.id) ? [...n.luts, d] : [...n.luts], u = m.some(
      (k) => k.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, g = n.nodeGraphs.map((k) => ({
      ...k,
      nodes: k.nodes.map(
        (Q) => Q.kind === "lut_3d" ? { ...Q, params: { ...Q.params, lutId: u } } : Q
      )
    })), v = uo[0], C = /* @__PURE__ */ new Map();
    for (const k of [...v.assets, ...n.assetReferences ?? []])
      C.set(k.id, k);
    const y = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && C.set(y, {
      id: y,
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
    for (const k of i.targetAssetIds)
      C.has(k) || C.set(k, {
        id: k,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${k})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${k}.png`],
        framingAnchor: "product_hero"
      });
    const T = [...C.values()], w = /* @__PURE__ */ new Map();
    for (const k of n.consistencyLocks ?? [])
      w.set(k.id, k);
    for (const k of i.targetAssetIds) {
      const Q = `lock_brand_${k}`;
      w.set(Q, {
        id: Q,
        assetId: k,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && w.set(`lock_${y}`, {
      id: `lock_${y}`,
      assetId: y,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const _ = [...w.values()], N = pn({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), D = [
      ...(n.voiceProfiles ?? []).filter((k) => k.id !== N.id),
      N
    ], V = vo(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let j = 0;
    const p = t.shots.map((k) => {
      const Q = Math.max(1, Math.round(k.durationSec * c)), Ie = {
        id: `clip_rep_${k.shotIndex + 1}`,
        name: `${String(k.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${k.framing} (${k.cameraMotion})`,
        sourceRange: xe(
          oe(0, a),
          oe(Q, a)
        ),
        timelineStart: oe(j, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${k.shotIndex + 1}.mov`,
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
          framing: k.framing,
          cameraMotion: k.cameraMotion,
          visualSummary: k.visualSummary,
          cutOnBeat: k.cutOnBeat,
          breakdownId: t.id
        }
      };
      return j += Q, Ie;
    }), W = Math.max(
      c,
      j > 0 ? j : Math.round(t.durationSec * c)
    ), E = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), L = [];
    let F = 0;
    for (let k = 0; k < W; k += E)
      L.push({
        id: `beat_rep_${F + 1}`,
        time: oe(k, a),
        strength: F % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(F / 4),
        beatIndex: F % 4,
        isDownbeat: F % 4 === 0
      }), F += 1;
    let ae = 0;
    const le = t.shots.map((k) => {
      const Q = Math.max(1, Math.round(k.durationSec * c)), be = {
        id: `cue_rep_${k.shotIndex + 1}`,
        range: xe(
          oe(ae, a),
          oe(Q, a)
        ),
        text: k.onScreenText ?? k.voiceoverLine ?? k.visualSummary
      };
      return ae += Q, be;
    }), he = n.tracks.map((k) => {
      if (k.id === "trk_v1" && p.length > 0)
        return { ...k, clips: p };
      if (k.kind === "audio" && k.clips.length > 0) {
        const Q = k.clips[0];
        return {
          ...k,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...Q,
              timelineStart: oe(0, a),
              sourceRange: xe(
                oe(0, a),
                oe(W, a)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return k.kind === "subtitle" && le.length > 0 ? {
        ...k,
        clips: [
          Mt.parse({
            ...k.clips[0] ?? {
              id: `clip_captions_${k.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: oe(0, a),
            sourceRange: xe(
              oe(0, a),
              oe(W, a)
            ),
            subtitleCues: le
          })
        ]
      } : k;
    }), X = dn(T, _, {
      clipId: p[0]?.id
    }), ke = X.valid ? un(X, { tier: "builtin_baseline" }) : null, Re = this.allocateNextRevision(), A = {
      ...n,
      name: `${i.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Re,
      settings: {
        ...n.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: g,
      tracks: he,
      selectedClipId: p[0]?.id ?? n.selectedClipId,
      playhead: oe(0, a),
      assetReferences: T,
      consistencyLocks: _,
      voiceProfiles: D,
      audioMixSpec: {
        ...V,
        ducking: {
          ...V.ducking,
          dialogueTrackIds: [...V.ducking.dialogueTrackIds],
          bgmTrackIds: [...V.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => A
    }), this.publishedRevision = Re, this.playhead = A.playhead, this.selectedClipId = A.selectedClipId ?? null, this.lastCompiledReferencePack = ke, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ke,
      shotCount: p.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = uo.find((A) => A.id === e.assetPackId) ?? uo[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const A of [...t.assets, ...o.assetReferences ?? []])
      c.set(A.id, A);
    const l = /* @__PURE__ */ new Map();
    for (const A of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(A.id, A);
    const d = [...c.values()], m = [...l.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), g = pn({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), v = [
      ...(o.voiceProfiles ?? []).filter((A) => A.id !== g.id),
      g
    ], C = vo(i, {
      sampleRateHz: 48e3
    }), y = e.lutId ?? o.luts[0]?.id ?? null, T = y !== null ? Qo.find((A) => A.id === y) : void 0, w = T && !o.luts.some((A) => A.id === T.id) ? [...o.luts, T] : [...o.luts], _ = y !== null && w.some((A) => A.id === y) ? o.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (k) => k.kind === "lut_3d" ? { ...k, params: { ...k.params, lutId: y } } : k
      )
    })) : o.nodeGraphs, N = o.settings.fps, D = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), V = ln(D, a, 48e3), j = hn({
      samples: V,
      sampleRateHz: 48e3,
      fps: N
    }), p = o.tracks.map((A) => {
      if (A.kind !== "audio" || A.locked || A.clips.length === 0)
        return A;
      const k = A.clips[0];
      return {
        ...A,
        clips: [
          {
            ...k,
            beatMarkers: [...j.markers]
          },
          ...A.clips.slice(1)
        ]
      };
    }), W = e.creativeBrief.trim() || o.name;
    let E = {
      ...o,
      luts: w,
      nodeGraphs: _,
      tracks: p,
      assetReferences: d,
      consistencyLocks: m,
      voiceProfiles: v,
      audioMixSpec: {
        ...C,
        ducking: {
          ...C.ducking,
          dialogueTrackIds: [...C.ducking.dialogueTrackIds],
          bgmTrackIds: [...C.ducking.bgmTrackIds]
        }
      }
    };
    const L = E.tracks.find((A) => A.kind === "video");
    let F = 0;
    L && !L.locked && L.clips.length > 0 && (F = mn(E, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(N))
    }).cuts.length, E = gn(E, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(N)),
      tier: u.tier
    }));
    const ae = E.tracks.find((A) => A.kind === "subtitle"), le = E.tracks.find((A) => A.kind === "audio");
    if (ae && !ae.locked && ae.clips[0] && le?.clips[0]) {
      const A = W.split(/[.!?。\n]+/).map((Q) => Q.trim()).filter((Q) => Q.length > 0), k = Br({
        scriptLines: A.length > 0 ? A : [W],
        audioDurationSec: D,
        fps: N,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: le.id,
        audioClipId: le.clips[0].id
      });
      k.ok && (E = Er(E, {
        trackId: ae.id,
        clipId: ae.clips[0].id,
        alignment: k
      }));
    }
    const he = this.allocateNextRevision(), X = {
      ...E,
      revision: he
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${i} LUFS)`,
      apply: () => X
    }), this.publishedRevision = he, this.lastCompiledReferencePack = u.pack;
    const ke = {
      detectedBeats: j.markers.length,
      estimatedBpm: Math.round(j.estimatedBpm || a),
      snappedCuts: F,
      elapsedMs: Number(j.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = ke, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Re = Ye(X);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: ke,
      targetLufs: i,
      voiceProfileId: g.id,
      invariantsValid: Re.valid,
      message: `Rough-cut ready via ${u.tier} (${j.markers.length} beats, ${F} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, i = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, n = o.tracks.find((D) => D.kind === "video"), a = o.tracks.filter((D) => D.kind === "audio"), c = a[0], l = a.find((D) => D.locked), d = a.reduce(
      (D, V) => D + V.clips.reduce((j, p) => j + p.beatMarkers.length, 0),
      0
    );
    if (n?.locked || l)
      return this.lastTimelineError = n?.locked && l ? `视频轨「${n.name}」与音频轨「${l.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : n?.locked ? `目标视频轨「${n.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${l.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: i,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!c?.clips.some((D) => D.beatMarkers.length > 0);
    let u = o, g = d, v = i, C = 0;
    if (!m || e.redetect) {
      const D = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), V = ln(D, i, 48e3), j = hn({
        samples: V,
        sampleRateHz: 48e3,
        fps: t
      });
      g = j.markers.length, v = Math.round(j.estimatedBpm || i), C = Number(j.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map((p) => {
          if (p.kind !== "audio" || p.locked || p.clips.length === 0)
            return p;
          const W = p.clips[0];
          return {
            ...p,
            clips: [
              { ...W, beatMarkers: [...j.markers] },
              ...p.clips.slice(1)
            ]
          };
        })
      };
    }
    const y = u.tracks.find((D) => D.kind === "video");
    let T = 0;
    y && !y.locked && y.clips.length > 0 && (T = mn(u, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = gn(u, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const w = this.allocateNextRevision(), _ = {
      ...u,
      revision: w
    };
    this.history.execute({
      label: `Snap ${T} cuts to ${v} BPM beats`,
      apply: () => _
    }), this.publishedRevision = w;
    const N = {
      detectedBeats: g,
      estimatedBpm: v,
      snappedCuts: T,
      elapsedMs: C,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = N, this.lastTimelineError = null, this.emit(), N;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = Zt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = uo[0], n = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...i.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...i.locks], c = await this.consistencyEngine.compile({
      assets: n,
      locks: a,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), l = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = c.pack.promptConstraintBlock ? `${l}
${c.pack.promptConstraintBlock}` : l, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, u = {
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
      prompt: d,
      seed: c.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (v) => ({
        ...v,
        revision: g,
        assetReferences: n,
        consistencyLocks: a,
        tracks: v.tracks.map((C) => ({
          ...C,
          clips: C.clips.map(
            (y) => y.id !== t.id ? y : {
              ...y,
              takes: [...y.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: m,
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
    const o = cc(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = lc(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[yn];
    if (t) {
      const i = t.diagnostics.hostStatus, n = t.diagnostics.platform, a = t.diagnostics.version, c = t.diagnostics.aerenderPath, l = t.diagnostics.remoteNodeHealthy, d = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof n == "string" ? n : this.aeHostDiagnostics.platform,
        version: typeof a == "string" ? a : null,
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
    const i = this.getAuthoritativeProject(), n = t.targetClipId !== void 0 ? t.targetClipId : i.selectedClipId ?? null, a = t.targetTrackId ?? i.tracks.find((g) => g.clips.some((v) => v.id === n))?.id ?? i.tracks.find((g) => g.kind === "video")?.id, l = await new wr({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: i.id,
      request: e,
      providers: o,
      ...a ? { targetTrackId: a } : {},
      ...n ? { targetClipId: n } : {},
      mockMode: t.mockMode,
      allowMockFallback: t.allowMockFallback ?? !0,
      timeoutMs: t.timeoutMs
    }), d = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const g of l.results) {
      const v = `take_${g.variant.id}`;
      if (m[g.variant.id] = {
        isMock: g.isMock,
        takeId: v,
        ...g.resolution ? {
          resolution: `${g.resolution.width}x${g.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: g.fallbackUsed
      }, g.variant.status === "succeeded" && n) {
        const C = Nr(g, l.batch, {
          takeId: v
        });
        d.push(
          Or({
            take: C,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (g) => ({
        ...g,
        revision: u,
        generationBatches: [l.batch, ...g.generationBatches],
        tracks: n && d.length > 0 ? g.tracks.map((v) => ({
          ...v,
          clips: v.clips.map(
            (C) => C.id !== n ? C : {
              ...C,
              takes: [...C.takes, ...d]
            }
          )
        })) : g.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), l;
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
    return Dr({
      template: e,
      hostDiscovery: Sc(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const i = this.getAuthoritativeProject(), n = typeof o == "string" ? Cc(o, i) : o;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        yn,
        {
          operation: "render",
          template: n,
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
    } catch (a) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = $r({
      ...e,
      project: o
    });
    if (!t.ok || !t.applied)
      return t;
    const i = this.allocateNextRevision(), n = {
      ...t.project,
      revision: i,
      tracks: t.project.tracks.map(
        (a) => a.id !== t.trackId ? a : {
          ...a,
          clips: a.clips.map(
            (c) => c.id !== t.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: Ic
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${t.provenance.compId} onto ${t.clipId}`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: n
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
      if (c instanceof xt)
        return this.lastTimelineError = c.message, this.emit(), !1;
      throw c;
    }
    if (i.revision === t.revision)
      return !1;
    const n = this.allocateNextRevision(), a = {
      ...i,
      revision: n
    };
    return this.history.execute({
      label: e,
      apply: () => a
    }), this.publishedRevision = n, a.selectedClipId !== t.selectedClipId && (this.selectedClipId = a.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const o = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = o, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const o = oe(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Wo(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Wo(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Wo(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Ln(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => vc(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => yc(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => bc(t, e));
    if (o) {
      const t = Zt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => as(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, i = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => as(n, e, oe(i, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "video").length + 1;
    let i = `trk_v${t}`, n = t;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_v${n}`;
    const a = {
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
      label: `Add video track ${a.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(c, 0, a), {
          ...d,
          revision: l,
          tracks: m
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let i = `trk_a${t}`, n = t;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_a${n}`;
    const a = {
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
      label: `Add audio track ${a.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(c, 0, a), {
          ...d,
          revision: l,
          tracks: m
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const i = t.settings.fps, n = t.tracks.find((C) => C.id === e);
        if (!n)
          throw new xt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new xt(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && o.kind !== "audio")
          throw new xt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && o.kind === "audio")
          throw new xt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let C = 0;
          for (const y of n.clips)
            C = Math.max(
              C,
              y.timelineStart.value + y.sourceRange.duration.value
            );
          c = C;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((y) => {
          const T = y.timelineStart.value, w = T + y.sourceRange.duration.value;
          return T < c + a && w > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (y) => y.id !== e ? y : {
              ...y,
              clips: y.clips.map((T) => T.timelineStart.value + T.sourceRange.duration.value > c ? {
                ...T,
                timelineStart: oe(
                  T.timelineStart.value + a,
                  i
                )
              } : T)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const C of l.tracks)
          for (const y of C.clips) d.add(y.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = m, g = 2;
        for (; d.has(u); )
          u = `${m}_${g}`, g += 1;
        const v = {
          id: u,
          name: o.label,
          sourceRange: xe(
            oe(0, i),
            oe(a, i)
          ),
          timelineStart: oe(c, i),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: xe(
              oe(0, i),
              oe(a, i)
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
        return zt(l, e, v);
      }
    );
  }
  moveClip(e, o, t, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (n) => Nn(n, e, o, t, i)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (i) => fo(i, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Lr(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => jr(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (i) => Fr(i, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (i) => Ur(i, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const i = pa.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
      (d) => d.id === o && d.kind === "color_grade"
    );
    if (!a || !c || c.kind !== "color_grade")
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${o}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (u) => u.id === o && u.kind === "color_grade" ? { ...u, params: i } : u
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
    const a = t ? An.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${o} transition (${a.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const u = { ...m };
            return o === "in" ? a ? u.transitionIn = a : delete u.transitionIn : a ? u.transitionOut = a : delete u.transitionOut, u;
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
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = On.parse(o), c = $n(a), l = Dn.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((g) => g.id !== e ? g : {
            ...g,
            metadata: {
              ...g.metadata ?? {},
              commercialMotion: {
                templateId: a,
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
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.metadata?.commercialMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((c) => {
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
    const n = Mn.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${n.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: n,
            postprocessing: n.postprocessing
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.motion3D && !t.postprocessing)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((c) => {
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
    const n = ha.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${n.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: n
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.mathExplainer)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((c) => {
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
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = ma.parse(o), c = Gr(a), l = ga.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((g) => g.id !== e ? g : {
            ...g,
            metadata: {
              ...g.metadata ?? {},
              programmaticMotion: {
                templateId: a,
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
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.metadata?.programmaticMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((c) => {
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
    const n = Math.min(
      1,
      Math.max(0, Number.isFinite(i) ? i : 1)
    ), a = this.history.current, c = a.nodeGraphs.find((u) => u.id === e), l = c?.nodes.find((u) => u.id === o && u.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = t !== null && !a.luts.some((u) => u.id === t) ? Qo.find((u) => u.id === t) : void 0;
    if (t !== null && !a.luts.some((u) => u.id === t) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: m,
        luts: d && !u.luts.some((g) => g.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (v) => v.id === o && v.kind === "lut_3d" ? {
                ...v,
                params: { lutId: t, intensity: n }
              } : v
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const n = this.history.current.nodeGraphs.find((d) => d.id === e), a = n?.nodes.find((d) => d.id === o);
    if (!n || !a)
      return !1;
    const c = t ?? !a.enabled;
    if (c === a.enabled)
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${o}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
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
    return rs(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${t.exportManifests.length + 1}`, a = zr(
      { ...t, revision: i },
      e,
      {
        ...o,
        id: n,
        provider: this.exportProvider
      }
    ), c = rs(
      {
        ...t,
        revision: i,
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
        revision: i,
        exportManifests: [...l.exportManifests, a]
      })
    }), this.publishedRevision = i, this.lastExportPreview = c, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${c.fileName}）。` : `Validated ${e.toUpperCase()} export (${n} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), a;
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
      apply: (n) => ({
        ...n,
        name: o,
        revision: t,
        updatedAt: i
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = fa(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const n = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", l = Ne[c], d = {
      id: `act_${n.patchId}_${Date.now()}`,
      botId: n.authorBotId,
      role: c,
      targetAnchor: n.targetAnchor ?? l.defaultAnchor,
      summaryZh: n.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
      proposalId: n.patchId
    }, m = {
      botId: n.authorBotId,
      role: c,
      displayNameZh: l.displayNameZh,
      colorHex: l.colorHex,
      status: "waiting_approval",
      targetAnchor: n.targetAnchor ?? l.defaultAnchor,
      actionBubbleZh: n.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: a,
      ttlMs: 8e3
    }, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (g) => {
        const v = (g.pendingBotPatches ?? []).filter(
          (T) => T.patchId !== n.patchId
        ), C = (g.botPresence ?? []).filter(
          (T) => T.botId !== m.botId
        ), y = (g.botActions ?? []).slice(-49);
        return {
          ...g,
          revision: u,
          updatedAt: a,
          pendingBotPatches: [...v, n],
          botPresence: [...C, m],
          botActions: [...y, d],
          ...g.orcaConnection ? {
            orcaConnection: {
              ...g.orcaConnection,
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
      (v) => v.patchId === e
    );
    if (!t)
      return { ok: !1, error: `未找到提案 ${e}` };
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: o.revision
    };
    let a;
    try {
      a = va(o, n, {
        timestamp: i
      });
    } catch (v) {
      const C = v instanceof Error ? v.message : String(v);
      return this.lastTimelineError = C, this.emit(), { ok: !1, error: C };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = Ne[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), u = a.pendingBotPatches ?? [], g = {
      ...a,
      revision: m,
      updatedAt: i,
      botPresence: (a.botPresence ?? []).map(
        (v) => v.botId === t.authorBotId ? {
          ...v,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: i
        } : v
      ),
      botActions: [...(a.botActions ?? []).slice(-49), d],
      ...a.orcaConnection ? {
        orcaConnection: {
          ...a.orcaConnection,
          liveSyncPhase: u.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: i
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => g
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((n) => n.patchId === e))
      return !1;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: t,
        updatedAt: i,
        pendingBotPatches: (n.pendingBotPatches ?? []).filter(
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
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, a = {
      ...t,
      patchId: n,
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
          a
        ]
      })
    }), this.publishedRevision = c, this.emit(), a;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (c) => ya.parse(c)
    ), i = o ? ba.parse(o) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: n,
        updatedAt: a,
        botPresence: t,
        ...i ? {
          botActions: [
            ...(c.botActions ?? []).slice(-49),
            i
          ]
        } : {}
      })
    }), this.publishedRevision = n, this.emit();
  }
  setOrcaConnection(e, o = !0) {
    const t = this.getAuthoritativeProject(), i = t.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = Ia.parse({
      ...i,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), c = (l) => l.id === t.id ? { ...l, revision: a, orcaConnection: {
      ...n,
      ...l.orcaConnection,
      ...e,
      lastSyncAtIso: n.lastSyncAtIso
    } } : l;
    o ? this.history.execute({ label: `更新 Orca 协同状态 (${n.liveSyncPhase})`, apply: c }) : this.history.patchSnapshots(c), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const o = Sa.parse(e), t = this.allocateNextRevision();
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
    const n = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = n.tracks.find((C) => C.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Ne["director-bot"].displayNameZh,
        colorHex: Ne["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${d}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: a,
        ttlMs: 8e3
      },
      {
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        displayNameZh: Ne["visual-grade-bot"].displayNameZh,
        colorHex: Ne["visual-grade-bot"].colorHex,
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
        displayNameZh: Ne["audio-beat-bot"].displayNameZh,
        colorHex: Ne["audio-beat-bot"].colorHex,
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
        displayNameZh: Ne["edit-export-bot"].displayNameZh,
        colorHex: Ne["edit-export-bot"].colorHex,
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
        targetAnchor: `clip:${d}`,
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
    ], g = this.allocateNextRevision(), v = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: g,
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
        expectedRevision: g,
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
        expectedRevision: g,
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
        revision: g,
        updatedAt: a,
        botPresence: m,
        botActions: [...(C.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: v
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: v.map((C) => C.patchId),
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
    const i = this.getAuthoritativeProject(), n = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const l = o.includes("冷") || t.includes("cool"), d = o.includes("亮") || t.includes("bright");
      a = {
        patchId: n,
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
      a = {
        patchId: n,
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
      a = {
        patchId: n,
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
      a = {
        patchId: n,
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
      schemaVersion: Ca,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: i.id,
      expectedRevision: i.revision,
      patch: a
    });
    return c.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: a,
      summaryZh: `已提交提案：${a.summaryZh ?? a.patchId}`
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
    const o = Tt.parse(e);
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
    for (const v of t.pendingBotPatches ?? [])
      i.set(v.patchId, v);
    for (const v of e.pendingBotPatches ?? [])
      i.set(v.patchId, v);
    const n = /* @__PURE__ */ new Map();
    for (const v of t.botPresence ?? [])
      n.set(v.botId, v);
    for (const v of e.botPresence ?? [])
      n.set(v.botId, v);
    const a = /* @__PURE__ */ new Map();
    for (const v of t.botActions ?? [])
      a.set(v.id, v);
    for (const v of e.botActions ?? [])
      a.set(v.id, v);
    const c = new Map(
      (t.pendingTimelineProposals ?? []).map((v) => [v.proposalId, v])
    );
    for (const v of e.pendingTimelineProposals ?? [])
      c.set(v.proposalId, v);
    const l = new Map(
      (t.pendingNeedsMeCards ?? []).map((v) => [v.decisionId, v])
    );
    for (const v of e.pendingNeedsMeCards ?? [])
      l.set(v.decisionId, v);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((v) => {
      const C = t.tracks.find((w) => w.id === v.id);
      if (!C) return v;
      const y = new Set(v.clips.map((w) => w.id)), T = C.clips.filter(
        (w) => !y.has(w.id)
      );
      return T.length === 0 ? v : {
        ...v,
        clips: [...v.clips, ...T]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, u = Tt.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: m,
      tracks: d,
      botPresence: Array.from(n.values()),
      botActions: Array.from(a.values()).slice(-50),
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
      label: `Live Sync 合并外部修订 #${m}`,
      apply: () => u
    }), this.publishedRevision = m, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = u, this.projectLoadEpoch++, this.projectChatEpoch++);
    const g = qo(t, u);
    g && this.choreographer.startChoreography(g, void 0, !1), this.syncChoreographerLiveState(u), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return ka(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Pa(o, e);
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
    }, n = Ta(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: i.actor,
      needsMeApproved: i.needsMeApproved,
      ...i.approvedDecisionId !== void 0 ? { approvedDecisionId: i.approvedDecisionId } : {}
    });
    if (!n.ok)
      return this.lastTimelineError = n.messageZh, this.emit(), n;
    const a = this.allocateNextRevision(), c = {
      ...n.project,
      revision: a
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = a, c.selectedClipId !== t.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...n,
      appliedRevision: a,
      project: c
    };
  }
  rejectTimelineEditProposal(e) {
    const t = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (n) => n.proposalId === e
    );
    if (!t) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        pendingTimelineProposals: (n.pendingTimelineProposals ?? []).filter(
          (a) => a.proposalId !== e
        ),
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== t.needsMeDecisionId && a.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = i, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e) {
    const o = Ra.parse(e), t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[o],
      apply: (n) => ({
        ...n,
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, nn(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = xa.parse({
      ...o.budgetGuard ?? Ma,
      ...e,
      autoFallbackToAskOnCap: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${t.runCostCapUsd.toFixed(2)} / $${t.projectCostCapUsd.toFixed(2)} / $${t.cycleCostCapUsd.toFixed(2)})`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        budgetGuard: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  updateModelPoolConfig(e) {
    const o = this.getAuthoritativeProject(), t = _a.parse({
      ...o.modelPoolConfig ?? ns,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${t.enabledModelIds.length} 个云端模型）`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? ns;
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
      (n) => Aa({
        ...n,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = Ba.parse({
      ...o.autoApprovePolicy ?? Ea,
      ...e
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: t.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        autoApprovePolicy: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  planExecution(e) {
    const o = this.getAuthoritativeProject(), t = wa(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const i = t.needsMeCard, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = Tt.parse({
        ...o,
        revision: n,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (l) => l.decisionId !== i.decisionId && l.planId !== t.proposal.planId
          ),
          i
        ]
      });
      return this.activeExecutionPlan = {
        ...t.proposal,
        baseRevision: n
      }, this.history.execute({
        label: `生成前成本预算评估 (${t.proposal.planId})`,
        apply: () => c
      }), this.publishedRevision = n, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const o = this.getAuthoritativeProject(), t = an(o, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (g) => ({
            ...g,
            revision: u,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(g.pendingNeedsMeCards ?? []).filter(
                (v) => v.planId !== e.plan.planId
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
        apply: (g) => ({
          ...g,
          revision: u,
          updatedAt: i,
          pendingNeedsMeCards: (g.pendingNeedsMeCards ?? []).filter(
            (v) => v.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = u, this.emit(), t;
    }
    const n = this.allocateNextRevision(), a = {
      ...o,
      revision: n,
      updatedAt: i,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (u) => u.planId !== e.plan.planId
      )
    }, c = {
      ...t.approvedPlan,
      baseRevision: n
    }, l = an(a, {
      plan: c,
      action: "approve_plan",
      timestampIso: i
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, m = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = n, this.emit(), {
      ...t,
      approvedPlan: d,
      approvalToken: m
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
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const a = t.get(n.stepId) ?? e(n, o.find((d) => d.stepId === n.stepId));
      t.set(n.stepId, a);
      const { result: c, ledger: l } = await a;
      return l && i.set(n.stepId, l), c;
    }, i);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await Na(i, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== i.id) return n;
    const a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const u of i.stepFingerprintCache ?? [])
      l.set(u.fingerprintSha256, u);
    for (const u of n.newCacheEntries)
      l.set(u.fingerprintSha256, u);
    const d = (i.pendingNeedsMeCards ?? []).filter(
      (u) => u.planId !== t.planId
    ), m = n.needsMeCard ? [...d, n.needsMeCard] : d;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: c,
        permissionMode: n.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...n.newLedgerEntries.map((g) => o?.get(g.stepId) ?? g)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            nn(u.costLedger)
          ) + n.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = a, n.ok && (this.activeExecutionPlan = null), this.emit(), n;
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
        fingerprintSha256: Ko({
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
        fingerprintSha256: Ko({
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
        fingerprintSha256: Ko({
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
      apply: (n) => ({
        ...n,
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
      (u) => u.status === "open" || u.status === "escalated_manual"
    ), n = i && e.length === 1 ? Oa(t, i, e[0], o) : Da(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...n.session,
      baseRevision: a,
      sourcePatches: n.session.sourcePatches.map((u) => ({
        ...u,
        expectedRevision: a
      })),
      candidates: n.session.candidates.map((u) => ({
        ...u,
        patchPayload: {
          ...u.patchPayload,
          expectedRevision: a
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      l
    ], m = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      n.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${l.conflictId})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: c,
        conflictSessions: d,
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = a, this.emit(), {
      ...n,
      session: l
    };
  }
  /**
   * Deterministic interactive demo: 2 Bots (`visual-grade-bot` + `audio-beat-bot`)
   * concurrently edit `clip_hero` on disjoint paramGroups -> synthesizes
   * `hybrid_merged` candidate (`<= 300ms`), scores 4 axes, and opens NeedsMe card.
   */
  runDemoMultiBotConflictScenario() {
    const e = this.getAuthoritativeProject(), o = e.tracks.find((n) => n.kind === "video")?.clips[1]?.id ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero", t = {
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
    const o = this.getAuthoritativeProject(), t = $a(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: l,
            updatedAt: d,
            conflictSessions: (m.conflictSessions ?? []).map(
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: l,
                sourcePatches: u.sourcePatches.map((g) => ({
                  ...g,
                  expectedRevision: l
                })),
                candidates: u.candidates.map((g) => ({
                  ...g,
                  patchPayload: {
                    ...g.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : u
            ),
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (u) => u.conflictId !== e.conflictId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = l, this.emit();
      }
      return t;
    }
    const i = this.allocateNextRevision(), n = i === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (l) => l.auditId === t.auditRecord.auditId ? Object.freeze({ ...l, appliedRevision: i }) : l
    ), a = {
      ...t.project,
      revision: i,
      conflictAuditLog: n
    }, c = n?.[n.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => a
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: c,
      project: a
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = La(o, e);
    if (!t.ok)
      return t;
    const i = this.allocateNextRevision(), n = {
      ...t.project,
      revision: i
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: n
    };
  }
  upsertPendingNeedsMeCard(e) {
    const o = ja.parse(e), t = this.getAuthoritativeProject(), i = t.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === o.decisionId), a = n >= 0 ? i.map((m, u) => u === n ? o : m) : [...i, o], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
    this.history.patchSnapshots((m) => m.id !== d ? m : {
      ...m,
      revision: c,
      updatedAt: l,
      pendingNeedsMeCards: a
    }), this.publishedRevision = c, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const o = this.getAuthoritativeProject();
    if (!(o.pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString(), n = o.id;
    this.history.patchSnapshots((a) => a.id !== n ? a : {
      ...a,
      revision: t,
      updatedAt: i,
      pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
        (c) => c.decisionId !== e
      )
    }), this.publishedRevision = t, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((n) => n.decisionId === e))
      return;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (n) => ({
        ...n,
        revision: t,
        updatedAt: i,
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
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
    return o.collaborationRoom ? o.collaborationRoom : et(
      e.length > 0 ? e : ht(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom ?? et(
      ht(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), n = {
      ...i,
      roomMode: o?.roomMode ?? i.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((l) => l.id === t.id ? {
      ...l,
      revision: a,
      updatedAt: c,
      defaultResponderBotId: e,
      linkedBotIds: n.linkedBotIds,
      collaborationRoom: {
        ...n,
        messages: l.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: l.collaborationRoom?.executedActionBatchKeys
      }
    } : l), this.publishedRevision = a, this.emit(), n;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [];
    this.discoveredBots = o;
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom, n = { ...et(
      o,
      i?.messages,
      i?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: c } = n, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === t.id ? {
      ...m,
      revision: l,
      updatedAt: d,
      linkedBotIds: a,
      defaultResponderBotId: c,
      collaborationRoom: {
        ...n,
        messages: m.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: m.collaborationRoom?.executedActionBatchKeys
      }
    } : m), this.publishedRevision = l, this.emit(), n;
  }
  markTerminalHistoryPaired(e, o) {
    let t = this.pairedTerminalHistoryIds.get(e);
    t || (t = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, t)), t.add(o);
  }
  isTerminalHistoryMessagePaired(e, o) {
    return this.pairedTerminalHistoryIds.get(e)?.has(o) ?? !1;
  }
  recordMessageActionPayload(e, o, t) {
    if (!t) return;
    let i = this.messageActionPayloads.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, i)), i.set(o, t);
  }
  getMessageActionPayload(e, o, t) {
    const i = t?.get(o.messageId);
    if (i) return i;
    const n = this.messageActionPayloads.get(e)?.get(o.messageId);
    if (n) return n;
    const a = ho(o.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (o.senderType === "bot")
      return ho(ro(o.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, o, t, i = !1) {
    if (!ze(t) || t.senderType !== "bot")
      return;
    const n = t.turnTrace?.startedAtMs ?? (Date.parse(t.createdAtIso) || 0), a = Rt(t), c = t.turnTrace?.turnId, l = this.pairedTerminalHistoryIds.get(e), d = i ? co(
      t.senderType,
      t.senderId,
      ro(t.content).displayText || t.content
    ) : void 0, m = o.filter((u) => {
      if (u.messageId === t.messageId || l?.has(u.messageId) || u.senderType !== "bot" || u.senderId !== t.senderId || Xe(u) || ze(u) || !es(u)) return !1;
      const g = u.turnTrace?.turnId;
      if (!!(g && !g.startsWith("side_") && !g.startsWith("msg_orca_history_"))) {
        if (g !== c) return !1;
      } else if (!ts(a, Rt(u)) || i && d && co(
        u.senderType,
        u.senderId,
        ro(u.content).displayText || u.content
      ) !== d)
        return !1;
      return (Date.parse(u.createdAtIso) || 0) >= n - Gt;
    });
    if (m.length !== 0)
      return m.find((u) => (Date.parse(u.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const i = e.map((u) => ut.parse(u)), n = this.getCollaborationRoom(o), a = this.getAuthoritativeProject().id, c = [];
    for (const u of i) {
      if (ze(u) && u.turnTrace?.state === "working") {
        const g = this.findMatchingTerminalHistoryForOptimistic(
          a,
          [...n.messages, ...c],
          u
        );
        if (g) {
          this.markTerminalHistoryPaired(a, g.messageId), this.recordConvergedLinks(a, [{
            fromId: u.messageId,
            fromTurnId: u.turnTrace?.turnId,
            toId: g.messageId,
            toTurnId: g.turnTrace?.turnId,
            fromBatchKey: pt(u),
            toBatchKey: pt(g)
          }]);
          continue;
        }
      }
      c.push(u);
    }
    if (c.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), o), this.emit(), this.getCollaborationRoom(o);
    const l = {
      ...n,
      messages: [...n.messages, ...c]
    }, d = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return t ? this.history.execute({
      label: "追加协作消息",
      apply: (u) => ({
        ...u,
        revision: d,
        updatedAt: m,
        collaborationRoom: l
      })
    }) : this.history.patchSnapshots((u) => {
      if (u.id !== a) return u;
      const g = u.collaborationRoom ?? et(o, [], u.defaultResponderBotId);
      return {
        ...u,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...g, messages: [...g.messages, ...c] }
      };
    }), this.publishedRevision = d, this.syncChoreographerLiveState(this.getAuthoritativeProject(), o), this.emit(), l;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, o) {
    const t = this.getAuthoritativeProject().collaborationRoom;
    if (!t) return;
    const i = t.messages.find((l) => l.messageId === e);
    if (i) return i;
    const n = this.getAuthoritativeProject().id, a = this.convergedMessageTargets.get(n);
    if (!a) return;
    let c = a.get(e) ?? (o ? a.get(`turn:${o}`) : void 0);
    for (let l = 0; l < 4 && c; l += 1) {
      const d = t.messages.find((m) => m.messageId === c);
      if (d) return d;
      c = a.get(c);
    }
  }
  recordConvergedLinks(e, o) {
    if (o.length === 0) return;
    let t = this.convergedMessageTargets.get(e);
    t || (t = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, t));
    let i = this.convergedBatchAliases.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, i));
    const n = (a, c) => {
      if (!a || !c || a === c) return;
      let l = i.get(a);
      l || (l = /* @__PURE__ */ new Set(), i.set(a, l)), l.add(c);
      let d = i.get(c);
      d || (d = /* @__PURE__ */ new Set(), i.set(c, d)), d.add(a);
    };
    for (const a of o)
      t.set(a.fromId, a.toId), a.fromTurnId && !a.fromTurnId.startsWith("side_") && !a.fromTurnId.startsWith("msg_orca_history_") && t.set(`turn:${a.fromTurnId}`, a.toId), n(a.fromBatchKey, a.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...o) {
    const t = /* @__PURE__ */ new Set(), i = [];
    for (const a of o)
      a && !t.has(a) && (t.add(a), i.push(a));
    const n = this.convergedBatchAliases.get(e);
    for (; i.length > 0; ) {
      const a = i.shift(), c = n?.get(a);
      if (c)
        for (const l of c)
          t.has(l) || (t.add(l), i.push(l));
    }
    return [...t];
  }
  isConvergedBatchSettled(e, o, t) {
    if (o.some((a) => this.chatBatchReceipts.get(e.id, a) === "settled"))
      return !0;
    const i = t?.turnTrace?.actionExecution?.status;
    if (i === "applied" || i === "skipped" || i === "undone")
      return !0;
    const n = e.collaborationRoom?.executedActionBatchKeys;
    return !!(n?.length && i !== "proposed" && o.some((a) => n.includes(a)));
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    for (const f of e) {
      f.turnTrace?.turnId && t.set(f.messageId, f.turnTrace.turnId);
      const O = f.senderType === "bot" ? "assistant" : f.senderType, $ = O === "assistant" ? zo(O, f.content) : null, U = f.turnTrace?.actionExecution?.pendingActions?.length ? f.turnTrace.actionExecution.pendingActions : $?.actions, q = ho(U);
      q && i.set(f.messageId, q);
    }
    const n = e.flatMap(({ turnTrace: f, ...O }) => {
      const $ = O.senderType === "bot" ? "assistant" : O.senderType, U = O.orcaChatId ?? f?.orcaChatId, q = U ? { orcaChatId: U } : {}, ee = {
        ...U ? { orcaChatId: U } : {},
        ...f?.orcaChatEnvironment ? { orcaChatEnvironment: f.orcaChatEnvironment } : {}
      };
      if (!!(O.readOnlySideChat || f?.turnId?.startsWith("side_"))) {
        const H = zo($, O.content)?.content?.trim();
        if (!H) return [];
        const re = f ? {
          turnId: f.turnId,
          state: f.state,
          toolCalls: f.toolCalls,
          ...ee
        } : void 0;
        return [ut.parse({
          ...O,
          ...q,
          readOnlySideChat: !0,
          content: H,
          ...re ? { turnTrace: re } : {}
        })];
      }
      if ($ === "assistant" && o?.proposeActions) {
        const me = zo($, O.content), H = f?.actionExecution?.pendingActions ?? me?.actions ?? [], re = f?.actionExecution?.warnings ?? me?.warnings ?? [];
        if (me && (H.length || re.length)) {
          const De = {
            batchKey: yo(O.messageId, O.messageId),
            appliedCount: 0,
            skippedCount: re.length,
            proposalCount: H.length,
            summaryZh: H.length ? "待确认提案" : "未应用时间轴动作",
            status: H.length ? "proposed" : "skipped",
            warnings: re,
            pendingActions: H
          };
          return [ut.parse({
            ...O,
            ...q,
            roomMessageId: me.roomMessageId ?? O.roomMessageId,
            content: me.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: f?.turnId ?? O.messageId,
              state: f?.state ?? "done",
              toolCalls: f?.toolCalls ?? [],
              ...ee,
              actionExecution: De
            }
          })];
        }
      }
      const de = Fa($, O.content);
      if (!de) return [];
      const ne = !!(f && (U || f.state === "working"));
      return [ut.parse({
        ...O,
        ...q,
        ...de,
        ...ne ? { turnTrace: { ...f, ...ee } } : {}
      })];
    });
    if (n.length === 0) return;
    const a = this.getAuthoritativeProject(), c = a.id, l = this.projectLoadEpoch, d = this.getCollaborationRoom(), m = (f) => {
      const O = this.getMessageActionPayload(c, f, i);
      return co(
        f.senderType,
        f.senderId,
        O ? JSON.stringify([f.content, O]) : f.content
      );
    }, u = ({ senderType: f, senderId: O, content: $ }) => co(f, O, $), g = ({ senderType: f, senderId: O, roomMessageId: $ }) => $ && `${f}:${O}:${$.toLowerCase()}`, v = new Map(n.map((f) => [f.messageId, f])), C = new Map(d.messages.map((f) => [f.messageId, f])), y = d.messages.filter((f) => f.turnTrace?.state !== "working"), T = new Set(y.map(g)), w = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map(), V = (f, O, $) => {
      const U = f.get(O);
      U ? U.push($) : f.set(O, [$]);
    };
    for (const f of y) {
      const O = m(f), $ = u(f);
      if (V(w, O, f), V(_, $, f), !f.roomMessageId || f.readOnlySideChat) {
        const U = !!(f.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(c, f, i));
        U || V(N, O, f), (f.readOnlySideChat || !U) && V(D, $, f);
      }
    }
    const j = (f, O) => {
      if (O.senderType !== "bot" || !O.content.trim() || O.senderId !== f.senderId) return !1;
      const $ = Rt(f), U = Rt(O), q = f.turnTrace?.startedAtMs ?? (Date.parse(f.createdAtIso) || 0), ee = Date.parse(O.createdAtIso) || 0, te = Xe(O), de = es(O);
      if (ze(f)) {
        if (!de || te && (!$ || U !== $)) return !1;
        const me = O.messageId.startsWith("vg_bot_") ? O.messageId.slice(7) : void 0, H = O.turnTrace?.turnId ?? t.get(O.messageId) ?? me;
        return H && !H.startsWith("side_") && !H.startsWith("msg_orca_history_") ? H === f.turnTrace?.turnId : ts($, U) && q <= ee + Gt;
      }
      if (te) {
        if (!de && O.turnTrace?.state !== "working") return !1;
        const me = !!(O.turnTrace?.turnId && O.turnTrace.turnId === f.turnTrace?.turnId);
        return ($ && U ? $ === U : !$ && !U || me) && q <= ee + Gt;
      }
      return de ? (!!($ && U) && $ === U || u(O) === u(f)) && q <= ee + Gt : !1;
    }, p = /* @__PURE__ */ new Set(), W = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Set(), ae = [], le = [];
    for (const f of n) {
      const O = C.get(f.messageId);
      if (O && O.turnTrace?.state !== "working") {
        L.add(f.messageId);
        continue;
      }
      const $ = g(f);
      if ($ && T.has($)) {
        L.add(f.messageId);
        continue;
      }
      const U = Date.parse(f.createdAtIso) || 0, q = m(f), ee = u(f), te = this.getMessageActionPayload(c, f, i), de = $ ? [
        ...N.get(q) ?? [],
        ...te ? [] : D.get(ee) ?? []
      ] : [
        ...w.get(q) ?? [],
        ...f.readOnlySideChat ? _.get(ee) ?? [] : []
      ];
      if (de.length > 0) {
        const H = d.messages.find((re) => {
          if (re.senderType !== "bot" || re.turnTrace?.state !== "working" || v.has(re.messageId) || F.has(re.messageId) || !ze(re) && !Xe(re) || !j(re, f)) return !1;
          const We = re.turnTrace.startedAtMs ?? (Date.parse(re.createdAtIso) || 0);
          return U < We ? !1 : de.every((De) => {
            const tt = De.turnTrace?.completedAtMs ?? (Date.parse(De.createdAtIso) || 0);
            return tt < We && U > tt || this.isTerminalHistoryMessagePaired(c, De.messageId);
          });
        });
        if (!H) {
          L.add(f.messageId);
          continue;
        }
        F.add(H.messageId);
      }
      if (!es(f) || Xe(f)) continue;
      const ne = Rt(f), me = y.find((H) => {
        if (H.senderType !== "bot" || H.senderId !== f.senderId || Xe(H) || H.turnTrace?.state !== "done" || !ze(H) || H.roomMessageId && f.roomMessageId && H.roomMessageId.toLowerCase() !== f.roomMessageId.toLowerCase() || this.getMessageActionPayload(c, H, i) !== te) return !1;
        const We = Rt(H), De = H.turnTrace.startedAtMs ?? (Date.parse(H.createdAtIso) || 0), tt = H.turnTrace.completedAtMs ?? (Date.parse(H.createdAtIso) || De);
        return u(H) !== ee || !ts(We, ne) || De > U + Gt || U > tt + xc ? !1 : !d.messages.some((Me) => {
          if (Me.senderType !== "bot" || Me.turnTrace?.state !== "working" || v.has(Me.messageId) || !ze(Me) && !Xe(Me)) return !1;
          const At = Me.turnTrace.startedAtMs ?? (Date.parse(Me.createdAtIso) || 0);
          return At > tt && U >= At && j(Me, f);
        });
      });
      if (me) {
        E.add(f.messageId), L.add(f.messageId), this.markTerminalHistoryPaired(c, f.messageId);
        const H = pt(me), re = pt(f);
        le.push({
          fromId: f.messageId,
          fromTurnId: f.turnTrace?.turnId,
          toId: me.messageId,
          toTurnId: me.turnTrace?.turnId,
          fromBatchKey: re,
          toBatchKey: H
        }), this.isConvergedBatchSettled(a, [H], me) && ae.push(re);
      }
    }
    const he = /* @__PURE__ */ new Set();
    for (const f of d.messages) {
      if (f.senderType !== "bot" || f.turnTrace?.state !== "working" || v.has(f.messageId)) continue;
      const O = ze(f);
      if (!Xe(f) && !O) continue;
      const $ = f.turnTrace.startedAtMs ?? (Date.parse(f.createdAtIso) || 0), U = n.filter((ee) => {
        if (L.has(ee.messageId)) return !1;
        if (O) {
          const te = ee.turnTrace?.turnId ?? t.get(ee.messageId);
          if (!!!(te && !te.startsWith("side_") && !te.startsWith("msg_orca_history_")) && he.has(ee.messageId))
            return !1;
        }
        return j(f, ee);
      }), q = U.find((ee) => (Date.parse(ee.createdAtIso) || 0) >= $) ?? U[0];
      q && (p.add(f.messageId), W.add(q.messageId), this.markTerminalHistoryPaired(c, q.messageId), O && he.add(q.messageId), le.push({
        fromId: f.messageId,
        fromTurnId: f.turnTrace?.turnId,
        toId: q.messageId,
        toTurnId: q.turnTrace?.turnId,
        fromBatchKey: pt(f),
        toBatchKey: pt(q)
      }));
    }
    this.recordConvergedLinks(c, le);
    const X = p.size > 0 ? d.messages.filter((f) => !p.has(f.messageId)) : d.messages, ke = new Map(X.map((f) => [f.messageId, f])), Re = new Set(X.map(({ messageId: f }) => f)), A = new Set(X.map(g)), k = new Set(X.map(m)), Q = new Set(X.map(u)), be = new Set(
      X.flatMap((f) => {
        if (f.roomMessageId && !f.readOnlySideChat) return [];
        if (!!(f.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(c, f, i)) && !f.readOnlySideChat) return [];
        const $ = [m(f)];
        return f.readOnlySideChat && $.push(u(f)), $;
      })
    ), Ie = /* @__PURE__ */ new Map(), Ce = n.filter((f) => {
      if (E.has(f.messageId)) return !1;
      const O = ke.get(f.messageId);
      if (O)
        return (O.turnTrace?.state !== f.turnTrace?.state || O.content !== f.content || O.orcaChatId !== f.orcaChatId) && Ie.set(f.messageId, f), !1;
      const $ = g(f), U = m(f), q = u(f), ee = !!this.getMessageActionPayload(c, f, i), te = W.has(f.messageId);
      return Re.has(f.messageId) || $ && A.has($) || !te && ($ ? be.has(U) || !ee && be.has(q) : k.has(U) || f.readOnlySideChat && Q.has(q)) ? !1 : (Re.add(f.messageId), A.add($), k.add(U), Q.add(q), (!$ || f.readOnlySideChat) && (be.add(U), f.readOnlySideChat && be.add(q)), !0);
    });
    for (const f of [...Ce, ...Ie.values()])
      this.recordMessageActionPayload(
        c,
        f.messageId,
        this.getMessageActionPayload(c, f, i)
      );
    if (Ce.length || Ie.size > 0 || p.size > 0 || ae.length > 0) {
      const f = this.allocateNextRevision(), O = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots(($) => {
        if ($.id !== c) return $;
        const U = $.collaborationRoom ?? et(
          ht($.defaultResponderBotId),
          [],
          $.defaultResponderBotId
        ), q = p.size > 0 ? U.messages.filter((ne) => !p.has(ne.messageId)) : U.messages, te = [...Ie.size > 0 ? q.map((ne) => Ie.get(ne.messageId) ?? ne) : q, ...Ce].map((ne) => ({
          message: ne,
          timestamp: Date.parse(ne.createdAtIso) || 0
        }));
        te.sort((ne, me) => ne.timestamp - me.timestamp);
        const de = ae.length > 0 ? [.../* @__PURE__ */ new Set([...U.executedActionBatchKeys ?? [], ...ae])] : U.executedActionBatchKeys;
        return {
          ...$,
          revision: f,
          updatedAt: O,
          collaborationRoom: {
            ...U,
            ...de ? { executedActionBatchKeys: de } : {},
            messages: te.map(({ message: ne }) => ne)
          }
        };
      }), ae.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = f, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const Oe = () => this.isCurrentProject(c, l) && (o.isCurrent?.() ?? !0);
    for (const { messageId: f, turnTrace: O, readOnlySideChat: $ } of n) {
      if (!Oe()) break;
      if ($ || O?.turnId?.startsWith("side_") || !O?.actionExecution?.pendingActions?.some(({ type: de }) => de === "import_local_media")) continue;
      const U = this.getCollaborationRoom(), q = U.messages.find((de) => de.messageId === f);
      if (!q) continue;
      const ee = q.turnTrace?.actionExecution;
      if (!ee?.pendingActions?.some(({ type: de }) => de === "import_local_media") || U.executedActionBatchKeys?.includes(ee.batchKey)) continue;
      const te = !!o.importMedia && (o.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        q,
        ee,
        ee.pendingActions,
        te ? o.importMedia : void 0,
        o.prepareMedia,
        !te,
        Oe
      );
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && ze(e) && !i.collaborationRoom?.messages.some((V) => V.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const a = !!(n && n.messageId !== e.messageId), c = yo(e.turnTrace.turnId, e.messageId), l = n ? pt(n) : void 0;
    this.recordConvergedLinks(i.id, a && n ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: n.messageId,
      toTurnId: n.turnTrace?.turnId,
      fromBatchKey: c,
      toBatchKey: l
    }] : []);
    const d = this.collectConvergedBatchKeys(i.id, c, l);
    if (this.isConvergedBatchSettled(i, d, n)) return !0;
    const { displayText: m, actions: u, warnings: g } = ro(e.content), v = ho(u);
    if (!u.length && !g.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const C = a && l ? l : c, y = i.permissionMode === "plan_only", T = y ? u : u.filter((V) => V.type === "propose_ai_generation"), w = {
      batchKey: C,
      appliedCount: 0,
      skippedCount: g.length,
      proposalCount: T.length,
      summaryZh: T.length ? "待确认提案" : "未应用时间轴动作",
      status: T.length ? "proposed" : "skipped",
      warnings: g,
      pendingActions: T
    }, _ = a && n ? n : e, N = _.turnTrace ?? e.turnTrace, D = {
      ..._,
      content: m || (a ? _.content : "已收到时间轴动作。"),
      turnTrace: {
        ...N,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : N.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: w
      }
    };
    return this.recordMessageActionPayload(i.id, D.messageId, v), a && this.recordMessageActionPayload(i.id, e.messageId, v), !y || t ? this.applyChatActions(D, w, u, o, t, y) : (this.commitChatActions(i, D, w), !0);
  }
  async adoptChatActions(e, o, t) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((c) => c.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && Vt(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, o, t);
  }
  async applySinglePendingMedia(e, o, t, i, n, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((X) => X.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((X) => X.requestId === o);
    if (!d || !m || !u) return { succeeded: !1 };
    const { filePath: g, targetTrack: v, startFrame: C, startSec: y, title: T, replaceTrack: w, parentDir: _ } = u, N = {
      type: "import_local_media",
      filePath: g,
      targetTrack: v,
      startFrame: C,
      startSec: y,
      title: T,
      ...w !== void 0 ? { replaceTrack: w } : {}
    }, D = async (X, ke) => {
      const A = this.getAuthoritativeProject().collaborationRoom?.messages.find(($) => $.messageId === e) ?? d, k = A.turnTrace?.actionExecution ?? m, Q = ke ? await In([N], n, k.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const be = this.getAuthoritativeProject(), Ie = be.collaborationRoom?.messages.find(($) => $.messageId === e) ?? A, Ce = Ie.turnTrace?.actionExecution ?? k, Oe = Q ? (Ce.pendingMediaAuthorizations ?? []).filter(($) => $.requestId !== o).concat(Q.pending) : Ce.pendingMediaAuthorizations, f = [...Ce.pendingActions ?? [], ...Q?.ready ?? []], O = f.length + (Oe?.length ?? 0);
      return this.commitChatActions(be, Ie, {
        ...Ce,
        pendingMediaAuthorizations: Oe,
        pendingActions: f,
        proposalCount: O,
        status: Ce.appliedCount > 0 ? "applied" : O ? "proposed" : "skipped",
        skippedCount: Ce.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Ce.warnings ?? [], X, ...Q?.warnings ?? []])]
      }), { succeeded: !1 };
    }, V = hc(l, u);
    if (V) return await D(V);
    const j = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!j.ok) return await D(j.error, j.refresh);
    const p = this.getAuthoritativeProject(), W = p.collaborationRoom?.messages.find((X) => X.messageId === e) ?? d, E = W.turnTrace?.actionExecution ?? m, L = kn(p, [{ action: N, media: j.media }], o), F = Ye(L.project);
    if (!L.appliedCount || !F.valid)
      return await D(L.warnings[0] ?? F.issues[0]?.message ?? "无法插入目标轨道。");
    const ae = (E.pendingMediaAuthorizations ?? []).filter((X) => X.requestId !== o), le = (E.pendingActions?.length ?? 0) + ae.length;
    let he;
    return this.commitChatActions(L.project, W, {
      ...E,
      pendingMediaAuthorizations: ae,
      proposalCount: le,
      appliedCount: E.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const X = i({ requestId: o, authorizeDirectory: t });
      return X.ok ? !0 : (he = X, !1);
    }), he ? await D(he.error, he.refresh) : { succeeded: !0, parentDir: _ };
  }
  async confirmChatMedia(e, o, t, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((C) => C.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((C) => C.requestId === o);
    if (!i || !a || !d || !m || !u) return;
    const g = JSON.stringify([c.id, m.batchKey]);
    if (this.chatBatchesInFlight.has(g)) return;
    this.chatBatchesInFlight.add(g);
    const v = () => this.isCurrentChatSession(c.id, l);
    try {
      const C = await this.applySinglePendingMedia(e, o, t, i, n, a, v);
      if (!C.succeeded || !t || !C.parentDir || !v()) return;
      const y = this.getAuthoritativeProject().collaborationRoom?.messages.find((N) => N.messageId === e)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], T = (N) => {
        const D = N.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return D.length > 1 ? D.replace(/\/+$/, "") : D;
      }, w = T(C.parentDir), _ = y.filter((N) => N.requestId !== o && T(N.parentDir) === w).map((N) => N.requestId);
      for (const N of _) {
        if (!v()) break;
        await this.applySinglePendingMedia(e, N, !1, i, n, a, v);
      }
    } finally {
      this.chatBatchesInFlight.delete(g);
    }
  }
  async confirmAllChatMedia(e, o, t, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((y) => y.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const u = (m.pendingMediaAuthorizations?.length ?? 0) > 0, g = Vt(m);
    if (!u && !g || u && (!t || !n)) return;
    const v = JSON.stringify([c.id, m.batchKey]);
    if (this.chatBatchesInFlight.has(v)) return;
    this.chatBatchesInFlight.add(v);
    const C = () => this.isCurrentChatSession(c.id, l);
    try {
      const y = (m.pendingMediaAuthorizations ?? []).map((_) => _.requestId);
      for (const _ of y) {
        if (!C()) break;
        await this.applySinglePendingMedia(e, _, o, t, i, n, C);
      }
      if (!C()) return;
      const T = this.getAuthoritativeProject().collaborationRoom?.messages.find((_) => _.messageId === e), w = T?.turnTrace?.actionExecution;
      T && w && w.pendingActions && Vt(w) && await this.applyChatActionsUnlocked(T, w, w.pendingActions, a, i, !1, C);
    } finally {
      this.chatBatchesInFlight.delete(v);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const o = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return o !== void 0 && this.canUndoChatActions(o) && this.undo();
  }
  async applyChatActions(e, o, t, i, n, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = JSON.stringify([l.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(d)) return !1;
    this.chatBatchesInFlight.add(d);
    try {
      return await this.applyChatActionsUnlocked(e, o, t, i, n, a, c);
    } finally {
      this.chatBatchesInFlight.delete(d);
    }
  }
  async applyChatActionsUnlocked(e, o, t, i, n, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: u, warnings: g } = await In(t, n, o.batchKey);
    if (!c()) return !1;
    const { edits: v, warnings: C } = a ? { edits: [], warnings: [] } : await uc(m, i);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const y = this.getAuthoritativeProject(), T = y.collaborationRoom?.messages.find((W) => W.messageId === e.messageId), w = T ? {
      ...T,
      ...e,
      turnTrace: e.turnTrace ? {
        ...T.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: T.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : T.turnTrace
    } : e, _ = T?.turnTrace?.actionExecution ?? o, N = kn(y, v, _.batchKey), D = a ? m : m.filter((W) => W.type === "propose_ai_generation"), V = [..._.pendingMediaAuthorizations ?? [], ...u], j = D.length + V.length, p = _.appliedCount + N.appliedCount;
    return this.commitChatActions(N.project, w, {
      ..._,
      appliedCount: p,
      proposalCount: j,
      pendingActions: D,
      pendingMediaAuthorizations: V,
      skippedCount: _.skippedCount + g.length + C.length + N.skippedCount,
      warnings: [..._.warnings ?? [], ...g, ...C, ...N.warnings],
      summaryZh: N.appliedCount ? N.summaryZh : p ? _.summaryZh : j ? "待确认提案" : "未应用时间轴动作",
      status: p ? "applied" : j ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, o, t, i) {
    const n = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const C = Ye(e);
      C.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...C.issues.map(({ code: y, message: T }) => `${y}: ${T}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = this.collectConvergedBatchKeys(
      e.id,
      t.batchKey,
      yo(o.turnTrace?.turnId ?? o.messageId, o.messageId)
    ), m = (C, y) => {
      if (C.id !== e.id) return C;
      const T = C.collaborationRoom ?? { ...a, messages: [] }, w = { ...o, turnTrace: { ...o.turnTrace, actionExecution: y } };
      return {
        ...C,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...T,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...T.executedActionBatchKeys ?? [], ...d])],
          messages: T.messages.some((_) => _.messageId === o.messageId) ? T.messages.map((_) => _.messageId === o.messageId ? w : _) : [...T.messages, w]
        }
      };
    }, u = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, g = m(n, u), v = Tt.parse(m(e, t));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(v), this.history.patchSnapshots((C) => m(C, u)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => v }, g), this.publishedRevision = c, this.selectedClipId = v.selectedClipId ?? null, this.playhead = { ...v.playhead }, t.status === "applied") {
        const C = qo(n, v);
        C && this.choreographer.startChoreography(
          C,
          {
            botId: o.senderId,
            displayName: o.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(v), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, o, t) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((u) => u.messageId === e);
    if (!n?.turnTrace) return;
    const a = {
      ...n,
      content: t?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...t?.trace,
        state: o,
        toolCalls: t?.toolCalls ?? n.turnTrace.toolCalls.map(
          (u) => o === "interrupted" && u.status === "running" ? { ...u, status: "interrupted" } : u
        )
      }
    };
    if (a.content === n.content && JSON.stringify(a.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const c = ut.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (u) => {
      const g = u.collaborationRoom;
      return u.id !== i.id || !g?.messages.some((v) => v.messageId === e) ? u : {
        ...u,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...g, messages: g.messages.map((v) => v.messageId === e ? c : v) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: m }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : ht(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = is(e.content), n = go(i), a = n ? et() : this.getCollaborationRoom(t), c = !n && a.roomMode === "local_builtin_studio", l = Ua(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${ss(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, g = ut.parse({
      messageId: u,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      mentions: [...l.mentions],
      routedToBotIds: c ? [] : [...l.routedToBotIds],
      sourceCarrier: m,
      createdAtIso: d
    });
    if (!n) {
      const E = c ? Ga : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: E,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([g, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: g,
        replyMessage: L,
        routedToBotIds: g.routedToBotIds,
        summaryZh: E
      };
    }
    const v = l.routedToBotIds[0], y = t.find((E) => E.botId === v)?.displayName ?? "分镜导演", T = Date.now();
    let w, _ = "", N = "ovs.timeline.inspect", D = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const E = this.runDemoCostApprovalScenario();
      N = "ovs_plan_execution", D = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${E.proposal.totalEstimatedCostUsd.toFixed(2)}`, _ = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${E.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const E = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = l.slashCommand === "/grade" ? E || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? E || "副歌重拍再卡紧一点" : E || "优化当前片段节奏与画面表现", F = this.dispatchNaturalLanguageInstruction(L);
      w = F.patch?.patchId, N = F.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", D = F.summaryZh, _ = F.summaryZh;
    }
    const V = Math.max(4, Date.now() - T), j = `msg_b_${ss(`${u}:${v}:${d}`).slice(0, 10)}`, p = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, W = ut.parse({
      messageId: j,
      senderType: "bot",
      senderId: v,
      senderName: y,
      content: l.isOfflineBuiltin ? `本地预览：${_}` : _,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: m,
      ...w ? { linkedProposalId: w } : {},
      turnTrace: {
        turnId: `turn_${j}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${y}」（默认负责人保持不变）${p > 0 ? `，读取 ${p} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${y}」生成本地预览供你确认${p > 0 ? `，已关联 ${p} 个本地文件` : ""}。` : `已路由至默认负责人「${y}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${j}`,
            toolName: N,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: p,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: V,
            status: "succeeded",
            outputSummary: D
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([g, W], t), {
      ok: !0,
      statusCode: 200,
      userMessage: g,
      replyMessage: W,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: _,
      ...w ? { linkedPatchId: w } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return tr(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return or(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextUndoId?.startsWith("chat:"), i = this.history.undo();
    return i ? (this.publishedRevision = o, t ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextRedoId?.startsWith("chat:"), i = this.history.redo();
    return i ? (this.publishedRevision = o, t ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function Tn(h, e) {
  let o = !0, t = !1, i;
  const n = async () => {
    if (!(!o || t || document.hidden)) {
      window.clearTimeout(i), t = !0;
      try {
        await h(() => o);
      } catch {
      } finally {
        t = !1, o && (i = window.setTimeout(n, e));
      }
    }
  };
  return n(), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
    o = !1, window.clearTimeout(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
  };
}
async function Rn(h, e, o) {
  const t = e?.turnTrace?.actionExecution;
  e && t && Vt(t) && h.getSnapshot().project.permissionMode !== "plan_only" && await h.adoptChatActions(
    e.messageId,
    o?.importActionLocalMedia,
    o?.prepareChatMedia
  );
}
async function Ac(h) {
  const { action: e, options: o, store: t, hostAdapter: i, boundProjectPath: n, bindProject: a } = h;
  let c = n ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && i?.bindAndWatchProjectFile && (c = await a(), !c))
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
      const m = [];
      return d.repoUrl && m.push(d.repoUrl), d.commitSha && m.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && m.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((g) => d.message.includes(g)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: bo(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: bo(l)
    };
  }
}
const mo = 10 * 6e4, Bc = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, os = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Za,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function xn({
  store: h,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: i = !1,
  initialModelSettingsOpen: n = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: g = "import-group",
  initialProvisioningMode: v = "safe_bridge_guided",
  initialExistingGroups: C,
  initialPluginProposalsPopoverOpen: y = !1,
  initialOrcaHostProbe: T = null,
  initialDiscoveredBots: w = null,
  initialRoomMessages: _,
  initialVirtualGroupRelayStatus: N = null,
  initialTheme: D = "dark",
  botClockNowMs: V
} = {}) {
  const j = P.useMemo(
    () => Ha(o),
    [o]
  ), p = P.useMemo(
    () => h ?? new _c(),
    [h]
  ), W = P.useRef(null), [E, L] = P.useState(
    () => p.getSnapshot()
  ), [F, ae] = P.useState(t), [le, he] = P.useState(D), [X, ke] = P.useState(
    a
  ), [Re, A] = P.useState(0), k = Wr(W, {
    leftHubActive: j.embedBotChat,
    rightDrawerOpen: X
  }), [Q, be] = P.useState(
    c
  ), [Ie, Ce] = P.useState(
    l
  ), [Oe, f] = P.useState(!1), [O, $] = P.useState(
    y
  ), [U, q] = P.useState(
    m
  ), [ee, te] = P.useState(null), [de, ne] = P.useState("info"), [me, H] = P.useState(null), [re, We] = P.useState(
    u
  ), [De, tt] = P.useState(g), [Ue, Me] = P.useState(v), [At, hs] = P.useState(() => C ?? []), [Kn, ms] = P.useState(!1), [zn, mt] = P.useState(!1), [Io, Wn] = P.useState(null), Bt = P.useRef(0), Ge = P.useRef(/* @__PURE__ */ new Set()), [gs, Wt] = P.useState(
    () => /* @__PURE__ */ new Set()
  ), So = e?.onProviderNeedsMeCard;
  P.useEffect(() => {
    if (!So) return;
    const s = So((r) => {
      p.upsertPendingNeedsMeCard(r);
    });
    return () => {
      s?.();
    };
  }, [So, p]);
  const qn = P.useCallback(
    (s) => {
      p.upsertPendingNeedsMeCard(s);
    },
    [p]
  ), Qn = P.useCallback(
    (s) => {
      p.removePendingNeedsMeCard(s);
    },
    [p]
  ), qt = (s) => {
    Bt.current++, Wn(s);
  }, [Jn, $e] = P.useState(null), [Xn, He] = P.useState("info"), [Yn, Co] = P.useState(!1), [ei, ko] = P.useState(!1), [ti, Le] = P.useState(null), [fs, Po] = P.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [vs, ys] = P.useState(), gt = P.useRef(), [oi, si] = P.useState(
    null
  );
  P.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && si(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [ni, ii] = P.useState(null), [To, bs] = P.useState({}), [ai, ri] = P.useState([]), [Ae, ci] = P.useState("local"), [Ro, xo] = P.useState([]), [li, Is] = P.useState(!1), [Mo, Qt] = P.useState([]), [di, Ss] = P.useState(!1), [Ze, _o] = P.useState(null), [ot, ft] = P.useState(null), [Et, vt] = P.useState(null), [ui, yt] = P.useState(!1), [pi, Jt] = P.useState([]), [hi, Xt] = P.useState({}), [mi, Cs] = P.useState(!1), [Yt, gi] = P.useState(!1), [fi, Ao] = P.useState(!1), [vi, ks] = P.useState("soul"), [yi, Ps] = P.useState(null), [Bo, eo] = P.useState(N), je = P.useRef(0), Ts = P.useRef(null), Be = P.useRef(/* @__PURE__ */ new Map()), to = P.useRef(() => {
  });
  P.useEffect(() => {
    const s = Ts.current;
    s !== null && (s.projectId !== E.project.id || s.epoch !== E.projectChatEpoch || s.store !== p) && (je.current += 1, eo(null)), Ts.current = {
      projectId: E.project.id,
      epoch: E.projectChatEpoch,
      store: p
    };
    const r = Be.current;
    return () => {
      r.clear(), Be.current = /* @__PURE__ */ new Map();
    };
  }, [E.project.id, E.projectChatEpoch, p]);
  const [bi, Ii] = P.useState([]), [ue, oo] = P.useState(
    () => w && w.length > 0 ? w : ht(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [Si, Rs] = P.useState(
    void 0
  ), [Eo, wo] = P.useState(
    i
  ), [wt, so] = P.useState(
    n
  ), [Ci, ki] = P.useState(null), [Pi, xs] = P.useState("otio"), [bt, Ti] = P.useState(!1), [Fe, Ee] = P.useState(
    d
  ), [Ri, xi] = P.useState(50), [st, Ve] = P.useState(null), [Nt, nt] = P.useState(null), [No, no] = P.useState(!1), [Oo, Ms] = P.useState(!1), [_s, As] = P.useState(!1), [Mi, Do] = P.useState({}), [Bs, Es] = P.useState(), It = P.useRef(!1);
  P.useEffect(() => {
    if (wt) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && Ms(r);
    }).catch(() => {
      s && Ms(!1);
    }), () => {
      s = !1;
    };
  }, [e, wt]);
  const [_i, ws] = P.useState(!1), [Ai, J] = P.useState(null), [Bi, ce] = P.useState(null), [we, it] = P.useState(
    T
  ), [Ns, qe] = P.useState(!1), [ge, at] = P.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Ei, wi] = P.useState(null), [Ni, St] = P.useState(null), [Oi, io] = P.useState(!1), [Di, rt] = P.useState(
    null
  );
  P.useEffect(() => (L(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    L(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && at((b) => b === r ? b : r);
  })), [p]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((I) => {
      p.mergeExternalProjectDocument(I);
    }), b = e.subscribeProjectFileChanges?.((I) => {
      I.filePath && at(I.filePath), I.project ? (I.liveSession ? p.applyLiveProjectDocument(I.project) : p.mergeExternalProjectDocument(I.project), St(`已同步外部更新：${I.filePath.split(/[/\\]/).pop()}`)) : I.error && p.setOrcaConnection({
        liveSyncPhase: I.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: I.error
      }, !1);
    }), S = e.onThemeChange((I) => {
      he(I);
    });
    return e.discoverStudioBots && !w ? (qe(!0), e.discoverStudioBots({ activeProjectPath: ge }).then((I) => {
      if (!s) return;
      gt.current = I.groupBindingSignature;
      const R = Array.isArray(I?.discoveredBots) ? I.discoveredBots : [];
      it(I), oo(R), Rs(I?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!I?.runtimeReachable,
        connectedBotNames: R.filter(rn).map((x) => x.botId)
      }, !1), p.syncDiscoveredStudioBots(R);
    }).catch(() => {
      s && it(os);
    }).finally(() => {
      s && qe(!1);
    })) : e.probeOrcaHost && !T && (qe(!0), e.probeOrcaHost().then((I) => {
      s && (it(I), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: I.runtimeReachable
      }, !1));
    }).catch(() => {
      s && it(os);
    }).finally(() => {
      s && qe(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((I) => {
      s && (wi(I), I.boundProjectPath && at(I.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), b?.(), S();
    };
  }, [e, p, T]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && we?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && ri(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && we?.runtimeReachable ? (Is(!0), e.listInstalledAgentEngines({ environmentId: Ae }).then((r) => {
      !s || !Array.isArray(r) || (xo(r), r.length > 0 && _o(
        (b) => b && r.some((S) => S.agentId === b) ? b : r.find((S) => S.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && xo([]);
    }).finally(() => {
      s && Is(!1);
    })) : we?.runtimeReachable || (xo([]), Qt([])), () => {
      s = !1;
    };
  }, [e, we?.runtimeReachable, Ae]), P.useEffect(() => {
    if (!e?.listAgentEngineModels || !we?.runtimeReachable || !Ze) {
      Qt([]);
      return;
    }
    let s = !0;
    return Ss(!0), e.listAgentEngineModels({
      environmentId: Ae,
      agentId: Ze
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      Qt(r);
      const b = r.find((S) => S.modelId === ot) ?? r.find((S) => S.isDefault) ?? r[0];
      b ? (ft(b.modelId), vt(
        (S) => S && b.efforts.includes(S) ? S : b.defaultEffort ?? b.efforts[0] ?? null
      )) : (ft(null), vt(null));
    }).catch(() => {
      s && Qt([]);
    }).finally(() => {
      s && Ss(!1);
    }), () => {
      s = !1;
    };
  }, [e, we?.runtimeReachable, Ae, Ze]), P.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const b = r.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? p.redo() : p.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), P.useEffect(() => {
    if (typeof window > "u" || k.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', b = (x) => {
      if (!x || typeof HTMLElement > "u" || !(x instanceof HTMLElement)) return !1;
      const G = x.tagName;
      return G === "INPUT" || G === "TEXTAREA" || G === "SELECT" || x.isContentEditable ? !0 : !!x.closest?.('[contenteditable="true"]');
    }, S = (x) => {
      if (!x || typeof Element > "u" || !(x instanceof Element)) return !1;
      if (x.closest?.(s))
        return !0;
      try {
        if (x.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, I = () => {
      if (typeof document > "u") return !1;
      const x = W.current ? [W.current, document] : [document];
      for (const G of x) {
        if (G.querySelector(r))
          return !0;
        try {
          if (G.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, R = (x) => {
      x.key === "Escape" && (x.defaultPrevented || Eo || wt || U || re || Q || Ie || Oe || O || b(x.target) || S(x.target) || typeof document < "u" && (b(document.activeElement) || S(document.activeElement)) || I() || (x.preventDefault(), k.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", R, !1), () => window.removeEventListener("keydown", R, !1);
  }, [
    k.expandedZone,
    k.restoreExpandedZone,
    Eo,
    wt,
    U,
    re,
    Q,
    Ie,
    Oe,
    O
  ]), P.useEffect(() => {
    if (!No) return;
    const s = E.project.settings.fps, r = qr(E.project, 15), b = setInterval(() => {
      const S = p.getSnapshot().project.playhead.value, I = S + 2 >= r ? 0 : S + 2;
      p.scrubPlayhead(oe(I, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(b);
  }, [No, E.project.settings.fps, p]);
  const { project: B } = E, Qe = Zt(B), $o = Qe?.id === Bs?.clipId ? Qe?.takes.find((s) => s.id === Bs?.takeId) : void 0, $i = Qe && $o ? { ...Qe, mediaRef: $o.mediaRef } : Qe, Os = B.nodeGraphs.find((s) => s.id === Qe?.nodeGraphId) ?? B.nodeGraphs[0] ?? null, Ot = B.pendingBotPatches ?? [], Ds = async (s) => {
    if (!(_s || !e?.importMediaFiles)) {
      As(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || p.getSnapshot().project.id !== B.id) return;
        if (p.importMediaFiles(r)) {
          Do((S) => ({ ...S, ...Object.fromEntries(r.map((I) => [I.filePath, I.playbackUrl])) }));
          const b = Zt(p.getSnapshot().project);
          b && p.scrubPlayhead(b.timelineStart), J(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        ce(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        As(!1);
      }
    }
  }, $s = (s, r) => {
    const b = s.takeCandidates ?? [];
    p.addFalTakeCandidates(b, r), Do((S) => ({
      ...S,
      ...Object.fromEntries(b.flatMap((I) => {
        const R = s.playbackUrls?.[I.id];
        return R ? [[I.mediaRef.uri, R]] : [];
      }))
    }));
  }, Li = async (s) => {
    if (!Oo || !e?.falRunQueue || It.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    It.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && p.getSnapshot().project.id === s.projectId && (r.ledgerEntry && p.recordExternalGenerationCost(r.ledgerEntry), $s(r, s.durationSec ?? 5)), r;
    } finally {
      It.current = !1;
    }
  }, ji = async () => {
    if (It.current) return;
    const r = p.getSnapshot().activeExecutionPlan?.steps.some((x) => x.enabledByUser && !x.cacheHit && x.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Oo || !r) {
      const x = await p.executeActivePlanDemo();
      x && J(`离线演示 · ${x.messageZh}`);
      return;
    }
    const b = B.modelPoolConfig ?? ns, S = Ja(b.customFalEndpoints).filter((x) => x.modality === "video" && b.enabledModelIds.includes(x.modelId));
    It.current = !0;
    const I = [];
    let R = "";
    try {
      J("正在生成真实候选镜头…");
      const x = await p.executeActivePlanWithFal(async (G, M) => {
        const K = S.find((se) => se.modelId === G.providerId) ?? S.find((se) => se.category === "text-to-video");
        if (!K)
          return R = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: R } };
        const Y = Math.min(45, Math.max(2, M?.clipDurationSec ?? 5)), z = M?.params, Z = await e.falRunQueue({
          projectId: B.id,
          clipId: G.targetClipIds[0] ?? "new-shot",
          prompt: M?.prompt || G.labelZh,
          endpointIds: [K.modelId],
          durationSec: Y,
          resolution: "480p",
          confirmedMaxCostUsd: G.estimatedCostUsd,
          startImageUrl: typeof z?.startImageUrl == "string" ? z.startImageUrl : void 0,
          videoUrl: typeof z?.videoUrl == "string" ? z.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return Z.ok ? I.push({ result: Z, durationSec: Y }) : R = Z.messageZh, {
          ledger: Z.ledgerEntry,
          result: {
            ok: Z.ok,
            actualCostUsd: Z.settledCostUsd,
            outputUri: Z.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: Z.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== B.id) return;
      for (const G of I) $s(G.result, G.durationSec);
      J(R || x?.messageZh || "生成任务未完成。");
    } catch (x) {
      ce(x instanceof Error ? x.message : "无法执行生成计划。");
    } finally {
      It.current = !1;
    }
  }, ct = B.pendingNeedsMeCards ?? [], Ls = B.conflictSessions ?? [], js = B.conflictAuditLog ?? [], Dt = P.useMemo(
    () => Qr(
      B.botPresence,
      E.ephemeralBotPresence
    ),
    [B.botPresence, E.ephemeralBotPresence]
  ), Fi = B.botActions ?? [];
  P.useEffect(() => (p.setCursorsPaused(bt), () => {
    p.setCursorsPaused(!0);
  }), [p, bt]);
  const [Ui, Fs] = P.useState(
    () => V ?? Date.now()
  ), Lo = V ?? Ui;
  P.useEffect(() => {
    if (V !== void 0 || bt || Dt.length === 0) return;
    Fs(Date.now());
    const s = setInterval(() => {
      Fs(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [V, bt, Dt]);
  const Gi = Dt.filter(
    (s) => Jr(s, Lo)
  ).length, jo = Nt?.patch ?? (st ? Ot.find((s) => s.patchId === st) : Ot.find((s) => !!s.gradeParams)) ?? null;
  P.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of ct)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, ct]);
  const Fo = P.useMemo(() => {
    const s = B.collaborationRoom ?? et(
      ue,
      _ ?? [],
      B.defaultResponderBotId
    );
    return s.messages.length === 0 && _ && _.length > 0 ? { ...s, messages: [..._] } : s;
  }, [
    B.collaborationRoom,
    B.defaultResponderBotId,
    ue,
    _
  ]), Pe = Fo.defaultResponderBotId ?? B.defaultResponderBotId ?? ue.find((s) => s.isDefaultLead)?.botId ?? ue[0]?.botId ?? null, Hi = ue.find((s) => s.botId === Pe) ?? null, ye = P.useMemo(
    () => ue.filter(rn),
    [ue]
  ), Ke = Pe ?? ye[0]?.botId ?? null, Ct = Ke ? hi[Ke] ?? null : null;
  P.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = B.id;
    return ys(void 0), Tn(async (b) => {
      const S = p.getSnapshot().projectLoadEpoch, I = gt.current, R = Bt.current, x = await s({ projectId: r }), G = () => b() && p.isCurrentProject(r, S) && R === Bt.current;
      if (G() && !x.stale && !x.error && I === gt.current) {
        gt.current = x.bindingSignature, ys(x.groupTitle);
        const M = Be.current, K = /* @__PURE__ */ new Map();
        for (const [z, Z] of M)
          p.getCollaborationRoom().messages.some((se) => se.messageId === z && se.turnTrace?.state === "working") && K.set(z, Z);
        if (await p.mergeOrcaGroupHistory(x.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => G() && x.bindingSignature === gt.current
        }), !G()) return;
        const Y = p.getCollaborationRoom().messages;
        for (const [z, Z] of K)
          if (!Y.some((se) => se.messageId === z && se.turnTrace?.state === "working")) {
            const se = p.findConvergedCollaborationMessage(z, Z.target.turnTag) ?? Y.find((ve) => ve.messageId === z);
            if (await Rn(p, se, e), !G()) return;
            M.delete(z);
          }
      }
    }, 3e3);
  }, [e, p, B.id, E.projectChatEpoch, Io]);
  const Us = ye.length > 0;
  P.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Us))
      return Tn(async (r) => {
        const b = p.getSnapshot().projectLoadEpoch, S = Bt.current, I = await s({ projectId: B.id });
        r() && !I.stale && S === Bt.current && p.isCurrentProject(B.id, b) && p.setTeamLiveStatus(I.members);
      }, 2e3);
  }, [e, p, B.id, E.projectChatEpoch, Us, Io]), P.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = Be.current;
    let b = !1, S = !1, I, R = 1 / 0;
    const x = () => !b && p.isCurrentChatSession(B.id, E.projectChatEpoch), G = async (Y, z, Z = !1, se) => {
      if (!x() || se !== void 0 && je.current !== se)
        return;
      const { turnTag: ve, botName: fe } = Y.target, ie = z.status === "working";
      if (z.interimText?.trim() && (Y.interimText = z.interimText), z.status === "failed") {
        if (!Z && !Bc.test(z.error ?? "") && ++Y.failures < 3) return;
        Y.blocked = !0;
      } else
        Y.failures = 0, ie && (Y.expiresAt = Math.min(Y.maxWallClockAt, Date.now() + mo));
      const _e = z.activitySteps?.length ? z.activitySteps : void 0, Se = _e?.map((Te) => Te.kind === "tool" && Te.state === "running").lastIndexOf(!0) ?? -1, Ft = z.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Se >= 0 ? `正在运行：${_e?.[Se]?.label}（第 ${Se + 1} 步）` : `正在思考下一步…${_e?.length ? `（已记录 ${_e.length} 步）` : ""}`, Je = `msg_orca_${ve}`, ao = {
        recordHistory: !1,
        content: ie ? Y.interimText : z.status === "done" ? z.replyText || `「${fe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [Y.interimText, `无法获取「${fe}」的回复：${z.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ..._e ? { activitySteps: _e } : {},
          thinkingSummary: ie ? Ft : void 0,
          agentStatusDetail: z.agentStatusDetail ?? (ie ? "thinking" : z.status),
          completedAtMs: ie ? void 0 : Date.now()
        },
        toolCalls: z.toolCalls.length ? z.toolCalls.map(({ name: Te, state: lt }, dt) => ({
          callId: `${ve}_${dt}`,
          toolName: Te,
          argsPreview: "",
          outputSummary: lt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(lt) ? "failed" : /done|success|complete|finish/i.test(lt) ? "succeeded" : ie ? "running" : "interrupted"
        })) : void 0
      };
      if (z.status === "done") {
        const Te = p.getCollaborationRoom().messages.find((oa) => oa.messageId === Je), lt = Te ? void 0 : p.findConvergedCollaborationMessage(Je, ve), dt = Te ?? lt, ta = lt && !z.replyText?.trim() ? lt.content : ao.content ?? dt?.content, on = dt?.turnTrace ?? { turnId: ve, state: "done", toolCalls: [] };
        (!dt || !!Te && !Te?.turnTrace || await p.receiveChatActionReply({
          ...dt,
          messageId: Je,
          content: ta ?? dt.content,
          turnTrace: {
            ...on,
            ...ao.trace,
            turnId: ve,
            state: "done",
            toolCalls: ao.toolCalls ?? on.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && x() && (se === void 0 || je.current === se) && r.delete(Je);
      } else if (p.getCollaborationRoom().messages.some((Te) => Te.messageId === Je))
        p.updateCollaborationMessageTurnState(Je, ie ? "working" : "blocked", ao);
      else {
        const Te = p.findConvergedCollaborationMessage(Je, ve);
        Te && Te.turnTrace?.state !== "working" && r.delete(Je);
      }
    }, M = (Y) => {
      if (!x() || S || ![...r.values()].some((Z) => !Z.blocked)) return;
      const z = Date.now() + Y;
      z >= R || (clearTimeout(I), R = z, I = setTimeout(() => {
        R = 1 / 0, K();
      }, Y));
    }, K = async () => {
      if (!(S || !x())) {
        S = !0;
        try {
          const Y = [...r.values()].filter((Z) => Z.blocked ? !1 : Date.now() < Z.expiresAt ? !0 : (G(Z, { ...Z.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), z = (Z) => r.has(`msg_orca_${Z.turnTag}`);
          for (let Z = 0; Z < Y.length && x(); Z += 5) {
            const se = Y.slice(Z, Z + 5).filter(({ target: ie }) => z(ie));
            if (!se.length) continue;
            const ve = je.current, fe = await s.call(e, { targets: se.map(({ target: ie }) => ie) }).catch((ie) => ({
              ok: !1,
              error: ie instanceof Error ? ie.message : String(ie)
            }));
            if (!x() || je.current !== ve) return;
            for (const ie of se) {
              if (!z(ie.target) || je.current !== ve) continue;
              const _e = fe.ok ? fe.replies.find((Se) => Se.requestId === ie.target.requestId && Se.botId === ie.target.botId) : void 0;
              await G(
                ie,
                _e ?? {
                  ...ie.target,
                  status: "failed",
                  toolCalls: [],
                  error: fe.ok ? "Orca 未返回对应回执。" : fe.error
                },
                !fe.ok && "stale" in fe && fe.stale,
                ve
              );
            }
            if (fe.ok && x() && je.current === ve && (fe.relayStatus && eo(fe.relayStatus), fe.relayedTargets?.length)) {
              const ie = Date.now(), _e = [];
              for (const Se of fe.relayedTargets) {
                const Ft = `msg_orca_${Se.turnTag}`;
                r.has(Ft) || (r.set(Ft, {
                  target: Se,
                  expiresAt: ie + mo,
                  maxWallClockAt: ie + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), _e.push({
                  messageId: Ft,
                  senderType: "bot",
                  senderId: Se.botId,
                  senderName: Se.botName,
                  content: `已接力发送给「${Se.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [Se.botId],
                  sourceCarrier: o,
                  turnTrace: {
                    turnId: Se.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: Se.chatId,
                    startedAtMs: ie,
                    ...Se.environment ? { orcaChatEnvironment: Se.environment } : {}
                  },
                  createdAtIso: new Date(ie).toISOString()
                }));
              }
              _e.length > 0 && (p.appendCollaborationMessages(_e, ue, !1), M(500));
            }
          }
        } finally {
          S = !1, M(1e3);
        }
      }
    };
    return to.current = M, M(500), () => {
      b = !0, clearTimeout(I), to.current = () => {
      };
    };
  }, [e, B.id, E.projectChatEpoch, p]);
  const Zi = P.useMemo(
    () => Va({
      roomMode: ye.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!we?.runtimeReachable,
      linkedBotCount: ye.length
    }),
    [ye.length, we?.runtimeReachable]
  );
  P.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ge,
      activeProjectRevision: B.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Pe,
      linkedStudioBots: ye.map((s) => s.botId),
      permissionMode: B.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: ct.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ge,
    B.revision,
    o,
    Pe,
    ye,
    B.permissionMode,
    ct
  ]);
  const kt = () => {
    if (e?.discoverStudioBots) {
      qe(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ge
      }).then((s) => {
        gt.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        it(s), oo(r), Rs(s?.probeDurationMs), p.syncDiscoveredStudioBots(r), te(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        qe(!1);
      });
      return;
    }
    Ho();
  }, Vi = (s, r, b) => {
    const I = ue.find((R) => R.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: I,
        projectPath: ge,
        action: r,
        attachVideoStudioMcp: b
      }).then((R) => {
        H(null), ne(R.ok ? "success" : "error"), te(R.messageZh), R.ok && kt();
      });
      return;
    }
    oo(
      (R) => R.map((x) => {
        if (x.botId !== s) return x;
        const G = r === "bind", M = G && (x.signals.hasVideoStudioMcp || !!b);
        return {
          ...x,
          linkState: G ? M ? "linked_ready" : "needs_mcp_setup" : x.signals.hasVideoStudioMcp || x.signals.installedOvsSkills.length > 0 || x.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...x.signals,
            hasVideoStudioMcp: M,
            explicitProjectBinding: G
          }
        };
      })
    ), H(null), ne("success"), te(
      r === "bind" ? `已将「${I}」加入当前工程协作绑定。` : `已将「${I}」移出当前工程协作绑定。`
    );
  }, Gs = () => {
    const s = ue.filter(
      (R) => R.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((R) => R.linkState !== "unrelated_hidden"), b = s.filter((R) => R.linkState === "unrelated_hidden"), S = (R) => ({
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
    }), I = [];
    return r.length > 0 && I.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Ue,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(S)
    }), b.length > 0 && I.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Ue,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(S)
    }), I;
  }, Hs = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      ms(!0), Le(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Ue),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        Me(s), hs(
          r.length > 0 ? r : Gs()
        );
      }).catch((s) => {
        Le(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        ms(!1);
      });
      return;
    }
    C || hs(Gs());
  }, Uo = (s) => {
    tt(s), Le(null), $e(null), We(!0), Hs();
  }, Ki = (s) => {
    if (Le(null), e?.importOrcaGroupToProject) {
      mt(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: ge
      }).then((M) => {
        qt(M), Po(M.groupName), He("success"), $e(
          M.messageZh ?? `已成功接入并绑定团队「${M.groupName}」。`
        ), M.defaultResponderBotId && p.setDefaultResponderBotId(M.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: M.linkedBotIds
        }), kt();
      }).catch((M) => {
        Le(
          M instanceof Error ? M.message : "接入团队失败"
        );
      }).finally(() => {
        mt(!1);
      });
      return;
    }
    const r = At.find((M) => M.groupId === s.groupId), b = [
      ...r?.members ?? [],
      ...ue.filter((M) => M.origin === "orca_real_bot").map((M) => ({
        botId: M.botId,
        displayName: M.displayName,
        agent: M.agent,
        specialtySummary: M.specialtySummary,
        hasVideoStudioMcp: M.signals.hasVideoStudioMcp,
        installedOvsSkills: [...M.signals.installedOvsSkills],
        soulCapabilityTag: M.signals.soulCapabilityTag,
        paused: M.paused,
        linkState: M.linkState,
        ...M.hostLabel !== void 0 ? { hostLabel: M.hostLabel } : {},
        ...M.isRemoteHost !== void 0 ? { isRemoteHost: M.isRemoteHost } : {},
        ...M.server !== void 0 ? { server: M.server } : {}
      }))
    ], S = new Map(b.map((M) => [M.botId, M])), I = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((M) => S.get(M)).filter((M) => !!M) : r?.members ?? [];
    if (I.length === 0) {
      Le("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const R = I.find((M) => M.botId === s.defaultResponderBotId) ?? I[0], x = s.groupName ?? r?.name ?? "Orca 协作群", G = I.map((M) => M.displayName);
    Po(x), R && p.setDefaultResponderBotId(R.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: I.map((M) => M.botId)
    }), qt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Ue,
      groupName: x,
      linkedBotIds: I.map((M) => M.botId),
      defaultResponderBotId: R?.botId ?? null,
      memberStatuses: I.map((M, K) => ({
        roleKey: `group-member-${K + 1}`,
        requestedName: M.displayName,
        displayName: M.displayName,
        botId: M.botId,
        state: M.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: M.botId === R?.botId,
        hasVideoStudioMcp: M.hasVideoStudioMcp
      })),
      ...Ue === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: cn(
          x,
          G,
          ge
        )
      } : {},
      messageZh: `已接入团队「${x}」（共 ${I.length} 位成员：${G.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    }), He("success"), $e(
      `已接入团队「${x}」（共 ${I.length} 位成员：${G.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    );
  }, Zs = async (s) => {
    qt(s), Me(s.modeUsed), Po(s.groupName);
    const r = s.linkedBotIds.length, b = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || b) {
      Co(!1), He("success"), $e(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && kt();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await Pt(S) : !1) ? (Co(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (He("info"), $e(
      s.targetHintZh ?? s.messageZh ?? lo
    )) : (He("warning"), $e(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (He("info"), $e(
      s.targetHintZh ?? s.messageZh ?? lo
    ))) : (Co(!0), He("warning"), $e(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && kt();
  }, zi = (s) => {
    if (Le(null), e?.provisionTeamFromTemplate) {
      mt(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: ge
      }).then((K) => Zs(K)).catch((K) => {
        Le(
          K instanceof Error ? K.message : "生成建队指令失败"
        );
      }).finally(() => {
        mt(!1);
      });
      return;
    }
    const r = Wa(s.templateId);
    if (!r) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((K) => s.selectedRoleKeys.includes(K.roleKey)) : r.members, S = s.groupName?.trim() || r.defaultGroupName, I = b.map((K, Y) => {
      const z = s.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName;
      return {
        roleKey: K.roleKey,
        requestedName: z,
        displayName: z,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? K.roleKey === s.defaultLeadRoleKey : Y === 0,
        hasVideoStudioMcp: !1
      };
    }), R = b.map((K, Y) => ({
      name: s.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName,
      purpose: K.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? K.roleKey === s.defaultLeadRoleKey : Y === 0
    })), x = qa({
      groupName: S,
      members: R,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), G = R.map(
      (K) => Qa({
        name: K.name,
        purpose: K.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), M = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: x,
      targetHintZh: lo,
      offerCommands: G,
      modeUsed: Ue,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: I,
      ...Ue === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: cn(
          S,
          I.map((K) => K.displayName),
          ge
        )
      } : {},
      messageZh: lo
    };
    Zs(M);
  }, Wi = (s) => {
    if (Le(null), e?.refreshTemplateProvisioningStatus) {
      mt(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: ge
      }).then((r) => {
        qt(r), Me(r.modeUsed);
        const b = r.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        He(b > 0 ? "success" : "info"), $e(
          r.messageZh ?? `已刷新：当前已就绪 ${b} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && kt();
      }).catch((r) => {
        Le(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        mt(!1);
      });
      return;
    }
    He("info"), $e(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, qi = (s, r) => {
    const b = async (S) => {
      if (!S.ok) {
        H(S.botPromptText || null), ne("error"), te(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        ko(!1), H(null), ne("success"), te(S.messageZh);
        return;
      }
      if (H(S.botPromptText), !await Pt(S.botPromptText)) {
        ko(!0), ne("warning"), te(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (ko(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ne("warning"), te(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ne("info"), te(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((S) => b(S)).catch((S) => {
        H(null), ne("error"), te(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = Ka({ name: s, purpose: r }), I = za(s);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: I,
        messageZh: I
      });
    } catch (S) {
      H(null), ne("error"), te(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Vs = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: ye.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: ye.map((b) => b.botId)
    }), oo(
      (b) => b.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const r = ue.find((b) => b.botId === s);
    J(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Go = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: ge ?? B.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        r = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      r = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return ii(r), r;
  }, Ks = (s, r) => {
    if (!Yt || is(s) || r && r.length > 0) return !1;
    const b = [
      ...ue,
      ...ht(Pe)
    ].flatMap(
      (S) => [S.botId, S.displayName, S.displayName.replace(/\s+/g, ""), S.alias, S.mentionHandle].filter((I) => !!I).map((I) => I.trim().replace(/^@/, "").toLowerCase())
    );
    return Xa(s, b).length === 0;
  }, zs = F === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", $t = async (s, r) => {
    if (Ks(r.content, r.explicitMentions)) {
      ce(zs);
      return;
    }
    const b = Be.current, S = () => Be.current === b && p.isCurrentChatSession(B.id, E.projectChatEpoch);
    if (!S()) return;
    bs(({ [s]: R, ...x }) => x);
    let I;
    try {
      const R = Date.now(), x = B.tracks.flatMap((K) => K.clips), G = r.rotateOnModelChange ?? ui, M = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        ...Ae && !r.environmentId ? { environmentId: Ae } : {},
        ...Ct && !G && !r.preferredSessionId && Ke ? {
          preferredSessionId: Ct,
          preferredSessionBotId: Ke
        } : {},
        ...Ze && !r.agentId ? { agentId: Ze } : {},
        ...ot && !r.modelId ? { modelId: ot } : {},
        ...Et && !r.effort ? { effort: Et } : {},
        ...G ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: B.name.slice(0, 256),
          width: B.settings.width,
          height: B.settings.height,
          fps: B.settings.fps,
          clipCount: x.length,
          durationSec: x.reduce((K, Y) => Math.max(
            K,
            _t(Y.timelineStart) + _t(Y.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Yt ? void 0 : Pe ?? void 0,
          liveProject: B
        }
      });
      if (!S()) return;
      if (G && M?.ok && yt(!1), M?.dispatchedTargets?.length) {
        const K = Date.now();
        Xt((Z) => {
          const se = { ...Z };
          for (const ve of M.dispatchedTargets)
            ve.botId && ve.chatId && (se[ve.botId] = ve.chatId);
          return se;
        }), p.appendCollaborationMessages(M.dispatchedTargets.map((Z) => ({
          messageId: `msg_orca_${Z.turnTag}`,
          senderType: "bot",
          senderId: Z.botId,
          senderName: Z.botName,
          content: `已发送给「${Z.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [Z.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: Z.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: Z.chatId,
            startedAtMs: R,
            orcaChatEnvironment: Z.environment
          },
          createdAtIso: new Date(R).toISOString()
        })), ue, !1);
        const Y = p.getCollaborationRoom().messages;
        let z = !1;
        for (const Z of M.dispatchedTargets) {
          const se = `msg_orca_${Z.turnTag}`;
          if (Y.some(
            (fe) => fe.messageId === se && fe.turnTrace?.state === "working"
          ))
            b.set(se, {
              target: Z,
              expiresAt: K + mo,
              maxWallClockAt: K + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), z = !0;
          else {
            const fe = p.findConvergedCollaborationMessage(se, Z.turnTag);
            if (await Rn(p, fe, e), !S()) return;
          }
        }
        z && to.current(500);
      }
      M?.failedTargets?.length ? I = {
        error: M.error || M.messageZh,
        errorCode: M.errorCode,
        recoverableActions: M.recoverableActions,
        botIds: M.failedTargets.map(({ botId: K }) => K)
      } : !M?.ok || !M.messageId ? I = {
        error: M?.error ?? M?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: M?.errorCode,
        recoverableActions: M?.recoverableActions
      } : M.dispatchedTargets?.length || (I = { messageId: M.messageId });
    } catch (R) {
      I = { error: R instanceof Error ? R.message : String(R), botIds: r.explicitMentions };
    }
    if (I && S()) {
      const R = I;
      bs((x) => ({ ...x, [s]: R }));
    }
  }, Qi = async () => {
    je.current += 1;
    const s = je.current;
    for (const [r] of Be.current)
      p.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (Be.current.clear(), eo(
      (r) => r ? {
        ...r,
        cancelled: !0,
        queuedTargets: [],
        activeRelays: [],
        stoppedReason: "user_stopped",
        updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
      } : null
    ), e?.stopTeamCollaboration) {
      const r = await e.stopTeamCollaboration({
        projectId: B.id,
        ...Bo?.activeChainId ? { rootUserMessageId: Bo.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && je.current === s && p.isCurrentChatSession(B.id, E.projectChatEpoch) && eo(r.relayStatus);
    }
    J("已停止团队协作，后续接力已取消。");
  }, Ws = P.useRef(/* @__PURE__ */ new Set()), qs = B.name && B.name.trim() && B.name.trim() !== "未命名工程" ? B.name.trim().toLowerCase().slice(0, 48) : "commercial-video", Lt = async (s) => {
    ce(null);
    const r = is(s.content);
    if (r === "/handoff-orca") {
      await Go();
      return;
    }
    if (Ks(s.content)) {
      ce(zs);
      return;
    }
    const b = `${B.id}:${E.projectChatEpoch}`, S = B.tracks.every((G) => G.clips.length === 0), I = Fo.messages.length > 0;
    let R = s.content;
    if (!go(r) && S && !I && !Ws.current.has(b) && (Ws.current.add(b), e?.manageAestheticSim))
      try {
        const G = await e.manageAestheticSim({
          action: "query",
          scopeTag: qs,
          limit: 5
        });
        if (!p.isCurrentChatSession(B.id, E.projectChatEpoch))
          return;
        if (G.ok && G.rules.length > 0) {
          const M = hr(G.rules);
          M && !R.includes("[OVS-Aesthetic-SIM]") && (R = `${M}

${R}`);
        }
      } catch {
      }
    if (!go(r) && ye.length > 0) {
      const G = `msg_u_${crypto.randomUUID()}`;
      p.appendCollaborationMessages([{
        messageId: G,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], ue, !1), await $t(G, { ...s, content: R });
      return;
    }
    const x = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      ht(Pe)
    );
    if (!x.ok) {
      ce(x.messageZh);
      return;
    }
    go(r) && J(x.summaryZh), x.linkedPatchId && Ve(x.linkedPatchId);
  }, Ho = () => {
    if (!e?.probeOrcaHost) {
      it(os);
      return;
    }
    qe(!0), e.probeOrcaHost().then((s) => {
      it(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      qe(!1);
    });
  }, Qs = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Ho();
    });
  }, Zo = async () => {
    const s = ge ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (at(r.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), St(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((b) => {
        p.setGitHubBinding(b);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, Ji = async () => {
    io(!0), rt(null);
    try {
      const s = await Zo();
      if (!s)
        return rt(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return rt(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return rt(bo(s)), null;
    } finally {
      io(!1);
    }
  }, Js = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), at(s.filePath), St(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        p.setGitHubBinding(r);
      }));
    });
  }, Xs = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, ge, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== ge && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), at(r.filePath), St(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, Xi = (s) => {
    ws(!0), ce(null), p.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const b = (/* @__PURE__ */ new Date()).toISOString(), S = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Ne["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: b
      };
      p.appendCollaborationMessages([S], ue), J(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && Ve(r.patchIds[0]);
    }).finally(() => {
      ws(!1);
    });
  }, Yi = (s, r) => {
    io(!0), rt(null), Ac({
      action: s,
      options: r,
      store: p,
      hostAdapter: e,
      boundProjectPath: ge,
      bindProject: Zo
    }).then((b) => {
      rt(b.statusMessage);
    }).catch((b) => {
      rt(bo(b));
    }).finally(() => {
      io(!1);
    });
  }, Ys = (s) => {
    ce(null);
    const r = p.acceptBotPatch(s);
    if (!r.ok) {
      ce(r.error ?? "采纳提案失败");
      return;
    }
    st === s && Ve(null), J("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, jt = async (s, r, b) => {
    if (!Ge.current.has(s.decisionId)) {
      if (ce(null), s.providerBudgetRequest) {
        const S = s.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const I = e?.rejectUniversalProviderBudget;
          Ge.current.add(s.decisionId), Wt(new Set(Ge.current));
          try {
            I && await Promise.resolve(I({ decisionId: s.decisionId })).catch(
              () => {
              }
            );
          } finally {
            Ge.current.delete(s.decisionId), Wt(new Set(Ge.current)), p.removePendingNeedsMeCard(s.decisionId), J(
              F === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const I = r.payload?.maxBudgetCeilingUsd, R = typeof I == "number" && Number.isFinite(I) && I > 0 ? I : S.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ce(
              F === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          Ge.current.add(s.decisionId), Wt(new Set(Ge.current));
          try {
            const x = await e.approveUniversalProviderBudget({
              projectId: S.projectId,
              providerId: S.providerId,
              modelId: S.modelId,
              inputSha256: S.inputSha256,
              maxBudgetCeilingUsd: R,
              decisionId: s.decisionId
            });
            if (!x.ok) {
              ce(x.messageZh);
              return;
            }
            p.removePendingNeedsMeCard(s.decisionId), J(
              F === "zh-CN" ? `已授权 ${S.modelId} 单次上限 $${x.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${S.modelId} up to $${x.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const G = ye.find((K) => K.botId === Pe) ?? ye[0], M = Yt && G ? `@${G.displayName} ` : "";
            Lt({
              content: `${M}已批准 ${S.modelId} 单次预算上限 $${x.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${x.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (x) {
            ce(
              x instanceof Error ? x.message : F === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            Ge.current.delete(s.decisionId), Wt(new Set(Ge.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && s.conflictId) {
        const S = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, I = p.resolveConflict({
          conflictId: s.conflictId,
          executionMode: "manual_apply",
          expectedRevision: p.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: S
        });
        I.ok ? (nt(null), J(
          `已采纳冲突方案（${I.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ce(I.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const S = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (S) {
          if (r.actionType === "cancel")
            p.rejectTimelineEditProposal(S), J("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            const R = p.applyTimelineEditProposal(S, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: s.decisionId
            });
            R.ok ? J("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(R.messageZh);
          } else {
            const R = p.applyTimelineEditProposal(S, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            R.ok ? J("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(R.messageZh);
          }
          return;
        }
        const I = p.getSnapshot().activeExecutionPlan;
        if (I && (!s.planId || I.planId === s.planId)) {
          const R = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, x = p.approveExecutionPlan({
            plan: I,
            action: r.actionType,
            ...b ? { stepOverrides: b } : {},
            ...R !== void 0 ? { raisedRunCostCapUsd: R } : {}
          });
          if (!x.ok) {
            ce(x.messageZh);
            return;
          }
          if (x.cancelled) {
            J(x.messageZh);
            return;
          }
          ji();
          return;
        }
        if (r.payload?.redoBots) {
          p.dismissNeedsMeCard(s.decisionId), J("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        p.dismissNeedsMeCard(s.decisionId), J("已按你的选择处理待决策项。");
      }
    }
  }, en = (s, r) => {
    const b = r.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const I = s.options.find((R) => R.actionType === "downgrade_local");
      if (I) {
        jt(s, I);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const I = s.options.find((R) => R.actionType === "cancel");
      if (I) {
        jt(s, I);
        return;
      }
    }
    const S = s.options.find((I) => I.recommended) ?? s.options[0];
    S && (jt(s, S), J(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, tn = (s) => {
    const r = p.rollbackConflictResolution({
      auditId: s,
      expectedRevision: p.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      ce(r.messageZh);
      return;
    }
    ce(null), J(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, ea = async (s, r) => {
    let b = r?.overlayAssets;
    if (s === "local-render" && !b && e?.captureOverlayAssets) {
      const I = p.getSnapshot().project, R = p.exportProvider.createDefaultLocalRenderSpec(I, r?.localRender);
      b = await e.captureOverlayAssets(I, R, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...r, overlayAssets: b });
    const S = p.getSnapshot().lastExportPreview;
    if (e && S) {
      const I = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${S.fileName}.txt` : S.fileName,
        mimeType: S.mimeType,
        ...I ? { bytes: I.encode(S.content) } : {}
      });
    }
  }, Pt = async (s) => {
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
  return /* @__PURE__ */ pe.jsxs(
    "div",
    {
      ref: W,
      className: `workbench-root aio-workbench-root ${j.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: k.layoutStyle,
      "data-theme": le,
      "data-locale": F,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(j.embedBotChat),
      "data-resizing": String(k.isResizing),
      "data-expanded-zone": k.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ pe.jsx(
          Xr,
          {
            projectName: B.name,
            locale: F,
            carrierMode: o,
            linkedGroupLabel: fs ?? (ye.length > 0 ? `Orca 协作群 · ${ye.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Hi?.displayName ?? null,
            splitCompareOpen: Fe,
            pluginProposalsOpen: O,
            orcaConnection: B.orcaConnection,
            orcaHostProbe: we,
            activeBotCount: Gi,
            pendingProposalCount: Ot.length,
            pendingNeedsMeCount: ct.length,
            githubBinding: B.githubBinding,
            orcaPopoverOpen: Q,
            githubPopoverOpen: Ie,
            systemPopoverOpen: Oe,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              f(!1), $(!1), be((s) => !s);
            },
            onToggleGitHubPopover: () => {
              f(!1), $(!1), Ce((s) => !s);
            },
            onToggleSplitCompare: () => Ee((s) => !s),
            onTogglePluginProposals: () => {
              f(!1), $((s) => !s);
            },
            onOpenExportModal: () => {
              xs("otio"), wo(!0);
            },
            onToggleLocale: () => ae((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              be(!1), Ce(!1), $(!1), f((s) => !s);
            }
          }
        ),
        !j.embedBotChat && /* @__PURE__ */ pe.jsx(
          sr,
          {
            open: O,
            locale: F,
            pendingPatches: Ot,
            pendingNeedsMeCards: ct,
            activeExecutionPlan: E.activeExecutionPlan,
            conflictSessions: Ls,
            autoApprovePolicy: B.autoApprovePolicy,
            conflictAuditLog: js,
            rolledBackAuditIds: B.rolledBackAuditIds ?? [],
            activeComparePatchId: Fe ? jo?.patchId ?? null : null,
            activeCompareCandidateId: Fe ? Nt?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: gs,
            onClose: () => $(!1),
            onAcceptPatch: Ys,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), st === s && Ve(null);
            },
            onToggleComparePatch: (s) => {
              nt(null), Fe && st === s ? Ee(!1) : (Ve(s), Ee(!0));
            },
            onSelectNeedsMeOption: jt,
            onFreeformNeedsMeReply: en,
            onToggleSplitCompareCandidate: (s, r) => {
              Fe && Nt?.candidateId === s ? (Ee(!1), nt(null)) : (Ve(null), nt({ candidateId: s, patch: r }), Ee(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: tn
          }
        ),
        /* @__PURE__ */ pe.jsx(
          nr,
          {
            open: Q,
            locale: F,
            projectName: B.name,
            orcaHostProbe: we,
            orcaConnection: B.orcaConnection,
            orcaGroupTitle: vs,
            discoveredBots: ue,
            boundProjectPath: ge,
            probing: Ns,
            onClose: () => be(!1),
            onRecheckHost: Ho,
            onOpenOrcaApp: Go,
            onImportTeam: () => {
              be(!1), Uo("import-group");
            },
            onBindAndWatchProject: Zo,
            onCopyText: Pt
          }
        ),
        /* @__PURE__ */ pe.jsx(
          ir,
          {
            open: Ie,
            locale: F,
            githubBinding: B.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ge) ? null : ge,
            busy: Oi,
            statusMessage: Di,
            onClose: () => Ce(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Ji : void 0,
            onRunAction: Yi
          }
        ),
        /* @__PURE__ */ pe.jsx(
          ar,
          {
            open: Oe,
            locale: F,
            revision: B.revision,
            invariantsValid: E.invariants.valid,
            boundProjectPath: ge,
            diagnostics: Ei,
            statusNote: Ni,
            onClose: () => f(!1),
            onOpenProjectFile: e?.openProjectFile ? Js : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                no(!1), Es(void 0), Do({}), Ee(!1), J(null), ce(null), at(s.orcaConnection?.boundProjectPath ?? null), St("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                St(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Xs() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Xs(!0) : void 0,
            onOpenModelSettings: () => so(!0)
          }
        ),
        /* @__PURE__ */ pe.jsxs(
          "div",
          {
            className: `aio-main-stage ${j.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              j.embedBotChat && /* @__PURE__ */ pe.jsx(
                Yr,
                {
                  canUndoChatActions: (s) => p.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    p.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    p.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, r, b) => {
                    p.confirmChatMedia(
                      s,
                      r,
                      b,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  onConfirmAllChatMedia: (s, r) => {
                    p.confirmAllChatMedia(
                      s,
                      r,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia,
                      e?.importActionLocalMedia
                    );
                  },
                  teamLiveStatus: E.teamLiveStatus,
                  locale: F,
                  demoBusy: _i,
                  demoStatusMessage: Ai,
                  pendingPatches: Ot,
                  takeProposals: E.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: Fe ? jo?.patchId ?? null : null,
                  activeCompareCandidateId: Fe ? Nt?.candidateId ?? null : null,
                  guardrailMessage: Bi,
                  permissionMode: B.permissionMode,
                  budgetGuard: B.budgetGuard,
                  costLedger: B.costLedger,
                  activeExecutionPlan: E.activeExecutionPlan,
                  pendingNeedsMeCards: ct,
                  conflictSessions: Ls,
                  autoApprovePolicy: B.autoApprovePolicy,
                  conflictAuditLog: js,
                  rolledBackAuditIds: B.rolledBackAuditIds,
                  roomTitle: fs,
                  orcaGroupTitle: vs,
                  roomMode: ye.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!we?.runtimeReachable,
                  discoveredBots: ue,
                  defaultResponderBotId: Pe,
                  roomMessages: Fo.messages,
                  harnessManifest: Zi,
                  continueInOrcaNote: ni,
                  orcaDispatchFeedback: To,
                  projectName: B.name,
                  environments: ai,
                  activeEnvironmentId: Ae,
                  onSelectEnvironment: (s) => {
                    ci(s), ft(null), vt(null);
                  },
                  installedEngines: Ro,
                  loadingEngines: li,
                  engineModels: Mo,
                  loadingModels: di,
                  selectedAgentId: Ze,
                  selectedModelId: ot,
                  selectedEffort: Et,
                  onSelectEngine: (s) => {
                    _o(s), ft(null), vt(null), Ct && yt(!0);
                  },
                  onSelectModel: (s, r) => {
                    ft(s), r && vt(r), Ct && yt(!0);
                  },
                  onSelectEffort: (s) => {
                    vt(s), Ct && yt(!0);
                  },
                  memberSessions: pi,
                  activeSessionId: Ct,
                  loadingSessions: mi,
                  onOpenSessionsPopover: () => {
                    const s = Pe ?? ye[0]?.botId;
                    !s || !e?.listMemberSessions || (Cs(!0), e.listMemberSessions({ environmentId: Ae, memberId: s }).then((r) => Jt(r)).catch(() => Jt([])).finally(() => Cs(!1)));
                  },
                  onSelectSession: (s) => {
                    Ke && Xt((r) => ({
                      ...r,
                      [Ke]: s
                    })), yt(!1);
                  },
                  onCreateNewSession: () => {
                    const s = Ke;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: Ae,
                      memberId: s,
                      ...Ze ? { agentId: Ze } : {},
                      ...ot ? { modelId: ot } : {},
                      ...Et ? { effort: Et } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (Xt((b) => ({
                        ...b,
                        [s]: r.session.sessionId
                      })), Jt((b) => [r.session, ...b]), yt(!1), J(`已为成员开启新对话：${r.session.title}`)) : ce(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: Ae,
                      sessionId: s,
                      title: r
                    }).then((b) => {
                      b.ok && Jt(
                        (S) => S.map((I) => I.sessionId === s ? { ...I, title: b.title } : I)
                      );
                    });
                  },
                  mentionOnlyMode: Yt,
                  onToggleMentionOnlyMode: (s) => gi(s),
                  onSteerNowMessage: (s) => {
                    Lt({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return J(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const b = To[s.messageId], S = b && "error" in b ? b.botIds : void 0;
                    if (r.kind === "cold_launch")
                      Xt((I) => {
                        const R = { ...I };
                        for (const x of S ?? (Ke ? [Ke] : []))
                          delete R[x];
                        return R;
                      }), $t(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const I = Mo.find((x) => x.modelId !== ot) ?? Mo[0], R = Ro.find((x) => x.agentId !== Ze) ?? Ro[0];
                      I && ft(I.modelId), R && _o(R.agentId), $t(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        agentId: r.agentId ?? R?.agentId,
                        modelId: r.modelId ?? I?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      $t(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    Ps(s ?? Pe ?? null), ks(r ?? "soul"), Ao(!0);
                  },
                  queuedFollowUps: bi,
                  nativeFollowUp: ye.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Vs,
                  onOpenManageBotsDrawer: () => q(!0),
                  onOpenImportOrcaGroupWizard: () => Uo("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Uo("create-template"),
                  onContinueInOrca: Go,
                  canRetryOrcaReply: (s) => !!Be.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = Be.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const b = Date.now();
                    r.expiresAt = b + mo, r.maxWallClockAt = Math.max(r.maxWallClockAt, b + 30 * 6e4), p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), to.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = To[s.messageId];
                    r && "error" in r && $t(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Lt,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: gs,
                  onUpsertNeedsMeCard: qn,
                  onDismissNeedsMeCard: Qn,
                  onInterruptTurn: (s) => {
                    const r = Be.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), J(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Ii((r) => [...r, s]), J(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Xi,
                  onSendInstruction: (s) => void Lt({ content: s }),
                  defaultAestheticScopeTag: qs,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? async ({ videoPath: s, contactSheetPngPath: r }) => !s || !e.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
                    videoPath: s,
                    ...r ? { outputPngPath: r } : {},
                    includePreviewDataUrl: !0
                  })).previewDataUrl : void 0,
                  onSubmitTasteCorrection: async (s) => {
                    let r;
                    return e?.manageAestheticSim && (r = await e.manageAestheticSim({
                      action: "adopt",
                      rules: [
                        {
                          ruleId: `sim_taste_${Date.now()}`,
                          scopeTag: s.scopeTag,
                          problemClass: "creator_taste_feedback",
                          hypothesisZh: `创作者品味纠偏：${s.directive}`,
                          actionableDirectiveZh: s.directive,
                          beforeScore: s.report.totalScore,
                          afterScore: Math.min(
                            100,
                            Math.max(85, Math.round((s.report.totalScore + 6) * 100) / 100)
                          )
                        }
                      ]
                    }), !r.ok) || await Lt({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), r;
                  },
                  onDirectExportFromAesthetic: () => {
                    xs("local-render"), wo(!0);
                  },
                  onAcceptPatch: Ys,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), st === s && Ve(null);
                  },
                  onToggleComparePatch: (s) => {
                    nt(null), Fe && st === s ? Ee(!1) : (Ve(s), Ee(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    p.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    p.setExecutionPermissionMode(s), J({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const b = B.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(b, r);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: S
                    }), J(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${S.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    ce(null);
                    const s = p.runDemoCostApprovalScenario();
                    J(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    ce(null);
                    const s = p.runDemoMultiBotConflictScenario();
                    J(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    ce(null), p.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && J(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: jt,
                  onFreeformNeedsMeReply: en,
                  onToggleSplitCompareCandidate: (s, r) => {
                    Fe && Nt?.candidateId === s ? (Ee(!1), nt(null)) : (Ve(null), nt({ candidateId: s, patch: r }), Ee(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: tn,
                  shotRoutingPreview: Ci,
                  onOpenModelSettings: () => so(!0),
                  virtualGroupRelayStatus: Bo,
                  onStopTeamCollaboration: () => {
                    Qi();
                  },
                  onTriggerShotRoutingPreview: () => {
                    ce(null);
                    const s = p.previewShotModelRouting(!0);
                    ki(s);
                    const r = s.filter(
                      (S) => S.chosenChannel === "local_motion_graphic_ae"
                    ).length, b = s.reduce(
                      (S, I) => S + I.estimatedCostUsd,
                      0
                    );
                    J(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${s.some((S) => S.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              j.embedBotChat && k.expandedZone === "none" && /* @__PURE__ */ pe.jsx(
                Jo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: F === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: k.leftHubWidth,
                  min: k.bounds.leftMin,
                  max: k.bounds.leftMax,
                  onResizeStart: () => k.setIsResizing(!0),
                  onResize: k.setLeftHubWidth,
                  onResizeEnd: () => k.setIsResizing(!1),
                  onReset: k.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ pe.jsx(
                ec,
                {
                  locale: F,
                  embedBotChat: j.embedBotChat,
                  project: B,
                  activeClip: $i,
                  auditioning: !!$o,
                  activeGraph: Os,
                  playbackUrls: Mi,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ge,
                  luts: B.luts,
                  playhead: B.playhead,
                  isPlaying: No,
                  canUndo: E.canUndo,
                  canRedo: E.canRedo,
                  cursorsHidden: bt,
                  splitCompareOpen: Fe,
                  splitPositionPct: Ri,
                  comparePatch: jo,
                  isExpanded: k.expandedZone === "preview",
                  onToggleExpand: k.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Ds(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Js : void 0,
                  onGenerateFirstShot: () => {
                    k.restoreExpandedZone(), ke(!0), A((s) => s + 1);
                  },
                  onTogglePlay: () => no((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Ti((s) => !s),
                  onToggleSplitCompare: () => Ee((s) => !s),
                  onChangeSplitPosition: xi
                }
              ),
              X && k.expandedZone === "none" && /* @__PURE__ */ pe.jsx(
                Jo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: F === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: k.rightDrawerWidth,
                  min: k.bounds.rightMin,
                  max: k.bounds.rightMax,
                  onResizeStart: () => k.setIsResizing(!0),
                  onResize: k.setRightDrawerWidth,
                  onResizeEnd: () => k.setIsResizing(!1),
                  onReset: k.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ pe.jsx(
                rr,
                {
                  generationCard: /* @__PURE__ */ pe.jsx(
                    tc,
                    {
                      project: B,
                      clip: Qe,
                      focusPrompt: Re,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Oo,
                      quote: e?.falQuote,
                      run: Li,
                      adopt: (s) => {
                        const r = p.adoptFalTake(s);
                        return r && no(!1), r;
                      },
                      audition: (s, r) => {
                        no(!1), Es({ clipId: s, takeId: r }), p.selectClip(s);
                        const b = Zt(p.getSnapshot().project);
                        b && p.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => so(!0)
                    }
                  ),
                  locale: F,
                  connectedMemberCount: ye.filter((s) => !s.paused).length,
                  open: X,
                  project: B,
                  activeClip: Qe,
                  activeGraph: Os,
                  luts: B.luts,
                  onToggleOpen: () => ke((s) => !s),
                  onUpdateColorGrade: (s, r, b) => p.updateColorGrade(s, r, b),
                  onUpdateLut3d: (s, r, b, S) => p.updateLut3d(s, r, b, S),
                  onUpdateAudioMix: (s, r, b) => {
                    const S = B.tracks.filter((I) => I.kind === "audio").map((I) => I.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: b,
                        bgmTrackIds: S
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    p.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    p.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, b) => {
                    p.setClipTransition(s, r, b);
                  },
                  onApplyCommercialMotion: (s, r, b) => {
                    p.applyCommercialMotionTemplate(s, r, b);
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
                  onApplyProgrammaticMotion: (s, r, b) => {
                    p.applyProgrammaticMotionTemplate(s, r, b);
                  },
                  onClearProgrammaticMotion: (s) => {
                    p.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: oi,
                  onApplyMathExplainer: (s, r) => {
                    p.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    p.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, b) => {
                    p.upsertSubtitleCue(s, r, b);
                  }
                }
              )
            ]
          }
        ),
        k.expandedZone === "none" && /* @__PURE__ */ pe.jsx(
          Jo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: F === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: k.timelineHeight,
            min: k.bounds.timelineMin,
            max: k.bounds.timelineMax,
            onResizeStart: () => k.setIsResizing(!0),
            onResize: k.setTimelineHeight,
            onResizeEnd: () => k.setIsResizing(!1),
            onReset: k.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ pe.jsx(
          oc,
          {
            onImportMedia: e?.importMediaFiles ? () => void Ds() : void 0,
            importingMedia: _s,
            locale: F,
            project: B,
            tracks: B.tracks,
            playhead: B.playhead,
            selectedClipId: B.selectedClipId ?? null,
            botPresence: Dt,
            botActions: Fi,
            choreoEnteringTargets: E.choreoEnteringTargets,
            canUndo: E.canUndo,
            canRedo: E.canRedo,
            lastTimelineError: E.lastTimelineError,
            nowMs: Lo,
            trackDensity: k.trackDensity,
            onChangeTrackDensity: k.setTrackDensity,
            isExpanded: k.expandedZone === "timeline",
            onToggleExpand: k.toggleExpandTimeline,
            onSelectClip: (s) => p.selectClip(s),
            onScrubPlayhead: (s) => p.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => p.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => p.splitClipAtFrame(s, r),
            onMoveClip: (s, r, b) => p.moveClip(s, r, b),
            onTrimClip: (s, r, b) => p.trimClip(s, r, b),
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
            onUpsertSubtitleCue: (s, r, b) => {
              p.upsertSubtitleCue(s, r, b);
            },
            onUndo: () => p.undo(),
            onRedo: () => p.redo(),
            onBeginTimelineTransaction: () => p.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              p.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ pe.jsx(
          sc,
          {
            presence: Dt,
            containerRef: W,
            hidden: bt,
            nowMs: Lo
          }
        ),
        /* @__PURE__ */ pe.jsx(
          cr,
          {
            hostAdapter: e,
            project: B,
            open: Eo,
            initialFormat: Pi,
            manifests: B.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => wo(!1),
            onPlanExport: ea
          }
        ),
        /* @__PURE__ */ pe.jsx(
          lr,
          {
            open: wt,
            locale: F,
            modelPoolConfig: B.modelPoolConfig,
            budgetGuard: B.budgetGuard,
            costLedger: B.costLedger,
            cycleSpentUsd: B.cycleSpentUsd,
            onClose: () => so(!1),
            onUpdateModelPool: (s) => {
              const r = p.updateModelPoolConfig(s);
              J(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = p.updateBudgetGuard(s);
              J(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Pt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Qs : void 0
          }
        ),
        j.embedBotChat && /* @__PURE__ */ pe.jsx(
          dr,
          {
            open: U,
            locale: F,
            discoveredBots: ue,
            defaultResponderBotId: Pe,
            probeDurationMs: Si,
            refreshing: Ns,
            statusMessage: ee,
            statusTone: de,
            handoffPromptText: me,
            autoExpandPrompt: ei,
            onClose: () => q(!1),
            onRefresh: kt,
            onAuthorizeBot: Vi,
            onSetDefaultLead: Vs,
            onProposeNewBot: qi,
            onCopyPrompt: Pt,
            onOpenRoleSoulEditor: (s, r) => {
              q(!1), Ps(s ?? Pe ?? null), ks(r ?? "soul"), Ao(!0);
            }
          }
        ),
        j.embedBotChat && /* @__PURE__ */ pe.jsx(
          ur,
          {
            open: fi,
            locale: F,
            initialTab: vi,
            bots: ue.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: yi ?? Pe,
            environmentId: Ae,
            onClose: () => Ao(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        j.embedBotChat && /* @__PURE__ */ pe.jsx(
          pr,
          {
            open: re,
            initialTab: De,
            locale: F,
            provisioningMode: Ue,
            existingGroups: At,
            discoveredBots: ue,
            loadingGroups: Kn,
            busy: zn,
            provisioningResult: Io,
            statusMessage: Jn,
            statusTone: Xn,
            errorMessage: ti,
            autoExpandPrompt: Yn,
            onClose: () => We(!1),
            onRefreshGroups: Hs,
            onImportGroup: Ki,
            onProvisionTemplate: zi,
            onRefreshTemplateStatus: Wi,
            onCopyGuidedSetup: Pt,
            onOpenOrcaApp: Qs
          }
        )
      ]
    }
  );
}
const Lc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "02c735f12e2fef7bd7280213caf3ef1df0bed824",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Ya
});
function jc(h, e) {
  const o = sa.createRoot(h);
  return o.render(sn.createElement(xn, e)), {
    rerender(t) {
      o.render(sn.createElement(xn, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Gc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Hc as ActiveStudioSessionPointerSchema,
  ql as AestheticScoreBadge,
  jl as AestheticTasteFeedbackPopover,
  Zc as BANNED_TEAM_JARGON_TOKENS,
  Ne as BOT_ROLE_DEFAULTS,
  Vc as BUILTIN_DIRECTOR_SKILL_IDS,
  Kc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  ba as BotActionEventSchema,
  zc as BotDrivenParameterPatchSchema,
  ya as BotPresenceStateSchema,
  Wc as BuiltinDirectorSkillIdSchema,
  qc as CLIP_TRANSITION_PRESET_IDS,
  Ul as COMMERCIAL_MOTION_TEMPLATES,
  Gl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Qc as ClipTransitionPresetIdSchema,
  An as ClipTransitionSchema,
  Jc as CollaborationRoomStateSchema,
  Dn as CommercialMotionBaseParamsSchema,
  On as CommercialMotionTemplateIdSchema,
  Xc as DEFAULT_FAL_MODEL_CATALOG,
  ns as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Yc as DEFAULT_POSTPROCESSING_STACK,
  el as DIRECTOR_SKILLS_CATALOG,
  tl as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  ol as DirectorSkillCatalogEntrySchema,
  sl as DirectorSkillUpstreamSourceSchema,
  Sa as GitHubBindingStateSchema,
  nl as GitHubBotActionRequestSchema,
  il as MATH_EXPLAINER_TEMPLATES,
  al as MATH_EXPLAINER_TEMPLATE_IDS,
  rl as MIT_GL_TRANSITION_MANIFEST,
  Hl as MOTION_3D_PRESETS,
  cl as MOTION_3D_PRESET_IDS,
  ha as MathExplainerSceneSchema,
  ia as Motion3DPresetIdSchema,
  Mn as Motion3DSceneSchema,
  sc as MultiBotCursorLayer,
  ja as NeedsMeDecisionCardSchema,
  Za as ORCA_PLUGIN_INSTALL_COMMAND,
  Ya as OVS_CORE_SCHEMA_VERSION,
  ll as OrcaBotServerInfoSchema,
  dl as OrcaHostProbeResultSchema,
  ul as OrcaHostProbeResultV2Schema,
  pl as PRESET_VIDEO_TEAM_TEMPLATES,
  Zl as PROGRAMMATIC_MOTION_TEMPLATES,
  hl as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  ml as PluginSidebarCockpitStateSchema,
  gl as PostprocessingStackSchema,
  ga as ProgrammaticMotionParamsSchema,
  fl as ProgrammaticMotionSceneSchema,
  ma as ProgrammaticMotionTemplateIdSchema,
  Tt as ProjectDocumentSchema,
  vl as ProposeNewStudioBotResultSchema,
  yl as StudioBotCapabilityRecordSchema,
  bl as StudioCarrierModeSchema,
  Il as StudioHostCapabilitiesSchema,
  lo as TEAM_CREATION_HANDOFF_HINT_ZH,
  Sl as TeamProvisioningError,
  Cl as TeamProvisioningResultSchema,
  Lc as VENDOR_PROVENANCE,
  Ql as VisualTreatmentCard,
  xn as WorkbenchApp,
  _c as WorkbenchStore,
  va as applyConfirmedBotPatchToProject,
  Ta as applyTimelineEditProposalInProject,
  kl as assertSafeCliBotRef,
  cn as buildGuidedGroupSetupPayload,
  Pl as buildMultiBotCollabPrompt,
  Qa as buildSanitizedOfferCommand,
  Ka as buildSingleBotCreationPromptZh,
  za as buildSingleBotCreationTargetHintZh,
  qa as buildTeamCreationBotPromptZh,
  Tl as classifyStudioBotLinkState,
  ht as createBuiltinLocalPerspectiveBots,
  et as createDefaultCollaborationRoomState,
  Va as createDefaultHarnessManifest,
  Rl as createDefaultPostprocessingStack,
  xl as createInitialProject,
  oe as createRationalTime,
  Ha as createStudioHostCapabilities,
  xe as createTimeRange,
  fa as fromBridgeV1ApplyBotPatch,
  Ml as fromBridgeV1GitHubSyncAction,
  _l as getDirectorSkillById,
  Al as getDirectorSkillsForRole,
  Bl as getMitTransitionManifestEntry,
  Mr as getMotion3DPreset,
  Gr as getProgrammaticMotionTemplate,
  ka as inspectTimelineForProject,
  Jr as isBotPresenceActive,
  El as isBuiltinDirectorSkillId,
  Vl as listCommercialMotionTemplates,
  wl as listMitTransitionPresets,
  Kl as listMotion3DPresets,
  zl as listProgrammaticMotionTemplates,
  Nl as matchExplicitDirectorSkillIdInText,
  jc as mountWorkbenchUi,
  Pa as proposeTimelineEditInProject,
  Jl as resolveActiveClipTransitionAtPlayhead,
  Xl as resolveClipCommercialMotion,
  Ua as routeRoomMessage,
  Ol as sanitizeSafeCliBotRef,
  Dl as searchOfflineFalModels,
  Aa as selectModelForShot,
  $l as toBridgeV1Snapshot,
  Ye as validateProjectInvariants
};
