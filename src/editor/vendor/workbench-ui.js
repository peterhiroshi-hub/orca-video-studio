/* Bundled offline from IcestoneTech/video-studio-core@e31f0759404ebf186d13a4421b10b9a487fc749c (@ovs/workbench-ui) */
import { r as P, j as ee, c as Hn, R as Ls } from "./react-vendor.js";
import { aG as jo, D as Zo, createTimeRange as ce, ClipSchema as ut, S as Zn, B as pt, aH as Vn, M as di, createRationalTime as z, aI as ui, aJ as pi, v as De, aK as je, o as hi, t as zn, aL as Kn, createBlankStudioProject as Wn, ProjectDocumentSchema as lt, AssetReferenceSchema as _o, l as qn, aM as Qn, aN as Jn, aO as Xn, MathExplainerSceneSchema as Yn, e as ea, d as ta, aP as oa, _ as ye, af as sa, aQ as ia, aR as na, aS as aa, aT as ra, a as ca, aU as la, aV as da, aW as ua, aX as pa, a7 as Fs, aE as ha, ab as ma, aY as ga, ah as Lo, aZ as fa, a_ as va, a4 as ba, a$ as ya, b0 as Us, b1 as Sa, b2 as Ao, b3 as Ia, b4 as Ca, b5 as ka, b6 as Pa, b7 as Ra, a9 as Je, b8 as Qe, b9 as Gs, ba as xa, parseOvsActionsFromReply as Ma, bb as Fo, routeRoomMessage as Ta, ac as _a, orcaHistoryFingerprint as Hs, bc as zt, bd as Aa, a8 as Zs, ar as Ea, aa as Ba, be as wa, bf as Na, bg as $a, bh as Oa, bi as Da, bj as Vs, ai as ja, extractRawMentionHandles as La, bk as Gt, O as Fa } from "./core-schema.js";
import { bl as xc, bm as Mc, bn as Tc, BUILTIN_DIRECTOR_SKILL_IDS as _c, bo as Ac, bp as Ec, BuiltinDirectorSkillIdSchema as Bc, X as wc, bq as Nc, br as $c, ax as Oc, bs as Dc, DIRECTOR_SKILLS_CATALOG as jc, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Lc, DirectorSkillCatalogEntrySchema as Fc, DirectorSkillUpstreamSourceSchema as Uc, bt as Gc, MATH_EXPLAINER_TEMPLATES as Hc, MATH_EXPLAINER_TEMPLATE_IDS as Zc, x as Vc, bu as zc, bv as Kc, bw as Wc, bx as qc, aF as Qc, by as Jc, bz as Xc, c as Yc, bA as el, bB as tl, bC as ol, bD as sl, bE as il, bF as nl, bG as al, bH as rl, as as cl, bI as ll, bJ as dl, createInitialProject as ul, bK as pl, getDirectorSkillById as hl, getDirectorSkillsForRole as ml, E as gl, isBuiltinDirectorSkillId as fl, bL as vl, matchExplicitDirectorSkillIdInText as bl, bM as yl, aw as Sl, am as Il } from "./core-schema.js";
import { I as Ua, W as mi, D as Ht, d as zs, e as Ga, f as Ha, P as Za, O as Va, G as za, S as Ka, g as Wa, E as qa, h as Qa, i as Ja, T as Xa, j as Ya, k as Qt, l as er } from "./workbench-modals.js";
import { A as kl } from "./workbench-modals.js";
import { D as tr, q as or, s as sr, v as ir, t as nr, u as ar, w as rr, x as cr, y as lr, A as dr, B as ur, z as pr, E as hr, F as mr, G as gi, H as Mt, I as Uo, J as fi, K as Kt, m as gr, d as vi, f as bi, g as yi, T as dt, L as Si, O as fr, Q as Ks, R as Ws, S as vr, U as Wt, V as qs, X as Qs, Y as Js, Z as Xs, _ as br, $ as yr, a0 as Sr, a1 as Ir, a2 as Cr, a3 as kr, a4 as Pr, a5 as Eo, a6 as Rr, a7 as xr, a8 as Mr, a9 as Tr, n as _r } from "./ovs-engines.js";
import { o as Rl, aa as xl, M as Ml, P as Tl, ab as _l, ac as Al, ad as El } from "./ovs-engines.js";
import { r as Ar, p as Er, b as Go, g as Br, B as wr, d as Bo, c as wo, f as Rt, e as Nr, h as $r, i as Or, m as Dr, j as jr, A as Lr, k as Fr, l as No, P as Ur, F as Gr, n as Hr, M as Zr } from "./workbench-components.js";
import { o as wl, V as Nl, q as $l, s as Ol } from "./workbench-components.js";
const Ys = "ovs.webgpu-compositor", ei = "ovs.export-interop", ti = tr.id, Vo = {
  serializeProjectToOtio: rr,
  validateOtioDocument: ar,
  exportProjectToFcpxml: nr,
  validateFcpxmlDocument: ir,
  createDefaultLocalRenderSpec: sr,
  planFfmpegRender: or
}, Vr = [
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
function oi(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = Vr.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, a = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : mr;
  return {
    mode: a,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function zr() {
  return {
    manifest: {
      id: Ys,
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
      const m = Date.now(), e = await Er(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: Ys,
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
    async invoke(m) {
      return Ar(m);
    }
  };
}
function Kr(m = Vo) {
  return {
    manifest: {
      id: ei,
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
        connectorId: ei,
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
      return Go(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function Wr(m = {}, e = {}) {
  const o = e.exportProvider ?? Vo, t = new cr(m);
  return t.register(zr()), t.register(Kr(o)), lr(t, e.aiProviders), t.register(new dr(e.aeBridge)), t.register(new ur()), t.register(new pr()), t.register(hr()), t;
}
function qr(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new gi(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Qr(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new gi(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function si(m, e) {
  return JSON.stringify([m, e]);
}
function qt(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function ii(m, e, o) {
  const t = [], n = [], i = [], a = /* @__PURE__ */ new Set();
  for (const c of m) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: h, title: p } = c, f = (_) => JSON.stringify([
      _.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? h : void 0,
      p
    ]), g = f(c.filePath);
    if (a.has(g)) continue;
    const I = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in I) {
      i.push(I.error);
      continue;
    }
    const v = f("pending" in I ? I.pending.filePath : I.filePath);
    a.has(v) || ("pending" in I ? n.push(I.pending) : t.push({ ...c, filePath: I.filePath })), a.add(g), a.add(v);
  }
  return { ready: t, pending: n, warnings: i };
}
class Jr {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const a = i.turnTrace?.actionExecution;
      return a && (qt(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      n.get(i) !== "settled" && n.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Xr(m, e) {
  const o = [], t = [];
  for (const n of m) {
    if (n.type === "propose_ai_generation") continue;
    if (n.type !== "import_local_media") {
      o.push({ action: n });
      continue;
    }
    const i = await e?.(n.filePath).catch(() => {
    });
    i?.ok ? o.push({ action: n, media: i.media }) : t.push(i?.error ?? "无法导入本机素材。");
  }
  return { edits: o, warnings: t };
}
function kt(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function ni(m, e, o) {
  return pi.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function Ii(m, e) {
  const o = (c) => Zo(c, e), t = (c, l) => {
    const d = Math.round((pt(c) + pt(l)) * e);
    return z(Math.max(l.value > 0 ? 1 : 0, d - o(c).value), e);
  }, n = (c) => ({
    startTime: o(c.startTime),
    duration: t(c.startTime, c.duration)
  }), i = (c) => ({
    ...c,
    time: o(c.time),
    duration: c.duration && t(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: o(c.beat.time) }
  }), a = (c) => ({
    ...c,
    availableRange: c.availableRange && n(c.availableRange)
  });
  return {
    ...m,
    playhead: o(m.playhead),
    tracks: m.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(i),
      clips: c.clips.map((l) => ({
        ...l,
        timelineStart: o(l.timelineStart),
        sourceRange: {
          startTime: o(l.sourceRange.startTime),
          duration: t(l.timelineStart, l.sourceRange.duration)
        },
        mediaRef: a(l.mediaRef),
        takes: l.takes.map((d) => ({ ...d, mediaRef: a(d.mediaRef) })),
        markers: l.markers.map(i),
        subtitleCues: l.subtitleCues.map((d) => ({ ...d, range: n(d.range) })),
        beatMarkers: l.beatMarkers.map((d) => ({ ...d, time: o(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function ai(m) {
  return m.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Ci(m) {
  const e = m.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function Yr(m, e) {
  const o = (e ?? "").trim().toLowerCase();
  if (m === "video") {
    if (o === "trk_v1" || o === "v1") return "V1 主画面";
    if (o === "trk_v2" || o === "v2") return "V2 动效/HUD";
    const t = /^(?:trk_v|v)([1-9]\d*)$/.exec(o);
    return t ? `V${t[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (m === "audio") {
    if (o === "trk_a1" || o === "a1") return "A1 配乐 BGM";
    if (o === "trk_a2" || o === "a2") return "A2 音效 SFX";
    const t = /^(?:trk_a|a)([1-9]\d*)$/.exec(o);
    return t ? `A${t[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (m === "subtitle") {
    if (!e || o === "trk_s1" || o === "s1") return "S1 字幕";
    const t = /^(?:trk_s|s)([1-9]\d*)$/.exec(o);
    return t ? `S${t[1]} 字幕` : e;
  }
  return e ?? m;
}
function ki(m, e, o, t = !1) {
  const n = o ? m.tracks.find((i) => i.id === o) : m.tracks.find((i) => i.kind === e);
  if (o) {
    if (n) {
      if (n.kind !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${n.kind} 轨，不能导入 ${e} 素材。`);
      return n;
    }
    const i = Ci(o);
    if (i !== void 0) {
      if (i !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${i} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!t)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return n;
}
function ec(m, e) {
  try {
    if (ki(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function tc(m, { action: e, media: o }, t) {
  const n = m.settings.fps, i = (v) => z(v, n), a = (v) => Math.round(pt(v) * n), c = (v, _, w = 0) => v ?? (_ === void 0 ? w : Math.round(_ * n)), l = (v, _, w = !1) => {
    const E = ki(m, v, _, w);
    if (E) return { track: E, project: m };
    const k = _ ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${t}_track`), T = ui.parse({ kind: v, id: k, name: Yr(v, k) });
    return { track: T, project: { ...m, tracks: [...m.tracks, T] } };
  };
  if (e.type === "set_project_meta") {
    const { title: v, width: _ = m.settings.width, height: w = m.settings.height, fps: E = n } = e, k = E === n ? m : Ii(m, E);
    return { project: { ...k, name: v ?? m.name, settings: { ...k.settings, width: _, height: w, fps: E } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const v = e.type === "add_shot_clip" ? e : void 0, _ = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), w = v?.trackKind ?? (_ && v ? m.tracks.find((u) => u.id === _)?.kind ?? Ci(_) : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), E = l(w, _, !!v?.trackKind);
    if (E.track.locked) throw new Error("轨道已锁定。");
    const k = o ? Math.floor(o.durationSeconds * n + 1e-6) : c(v?.durationFrames, v?.durationSec, 3 * n), T = ce(i(0), i(Math.max(1, Math.round(k))));
    if (e.type === "import_local_media" && o) {
      const u = {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: T,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      };
      if (e.replaceTrack) {
        const F = ut.parse({
          id: t,
          name: e.title ?? o.name ?? "素材",
          timelineStart: i(c(e.startFrame, e.startSec, 0)),
          sourceRange: T,
          nodeGraphId: m.nodeGraphs[0]?.id,
          mediaRef: u
        }), M = kt(E.project, E.track, []);
        return { project: Mt(M, E.track.id, F), primary: F };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const F = ai(o.filePath), M = E.track.clips.find(
          (L) => ai(L.mediaRef.uri) === F
        );
        if (M) {
          const L = {
            ...M,
            name: e.title ?? o.name ?? M.name,
            sourceRange: T,
            mediaRef: { ...M.mediaRef, ...u }
          };
          return {
            project: kt(
              E.project,
              E.track,
              E.track.clips.map((U) => U.id === M.id ? L : U)
            ),
            primary: L,
            warning: `目标轨道 ${E.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${o.filePath}`
          };
        }
      }
    }
    const D = E.track.clips.reduce((u, F) => Math.max(u, a(F.timelineStart) + a(F.sourceRange.duration)), 0), $ = ut.parse({
      id: t,
      name: e.title ?? v?.label ?? o?.name ?? "分镜",
      timelineStart: i(c(e.startFrame, e.startSec, D)),
      sourceRange: T,
      nodeGraphId: m.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: T,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? ni(v.transitionIn, Math.min(0.5, k / n), `${t}_in`) : void 0
    });
    return { project: Mt(E.project, E.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const v = l("subtitle"), _ = e.subtitleId ?? `${t}_cue`, w = v.track.clips.find((M) => M.subtitleCues.some((L) => L.id === _)), E = w?.subtitleCues.find((M) => M.id === _), k = c(e.startFrame, e.startSec, a(E ? E.range.startTime : m.playhead)), T = c(e.endFrame, e.endSec, E ? k + a(E.range.duration) : k + Math.round(2 * n));
    if (T <= k) throw new Error("字幕结束时间必须晚于开始时间。");
    const D = Zn.parse({ id: _, text: e.text, range: ce(i(k), i(T - k)), style: e.style ?? E?.style }), $ = w ?? v.track.clips.find((M) => M.metadata?.chatSubtitleCarrier === !0), u = $ ?? ut.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: ce(i(0), i(T)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), F = {
      ...u,
      subtitleCues: [...u.subtitleCues.filter((M) => M.id !== _), D],
      sourceRange: { ...u.sourceRange, duration: i(Math.max(T, a(u.sourceRange.duration))) }
    };
    return { project: kt(v.project, v.track, $ ? v.track.clips.map((M) => M.id === u.id ? F : M) : [...v.track.clips, F]), primary: { ...F, timelineStart: i(k) } };
  }
  if (e.type === "update_color_grade") {
    const v = m.nodeGraphs.find((N) => N.nodes.some((C) => C.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const _ = Br(m.luts), w = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, E = w && _.find((N) => N.id === w || N.title === w), k = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, T = (N) => typeof N == "number" && Number.isFinite(N) ? N : void 0, D = (N, C, H) => Math.max(C, Math.min(H, N)), $ = T(e.exposure), u = T(e.contrast), F = T(e.saturation), M = T(e.temperature), L = T(e.warmth), U = $ !== void 0 || u !== void 0 || F !== void 0 || M !== void 0 || L !== void 0, X = !!(e.lutPreset && !E && k === void 0);
    if (X && !U) {
      const N = _.map((C) => C.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${N}。`);
    }
    let Q = M;
    Q === void 0 && L !== void 0 && (Q = Math.abs(L) <= 1 ? L * 100 : L);
    const te = Q === void 0 ? k : D(Q, -100, 100), K = v.nodes.map((N) => {
      if (N.kind === "lut_3d" && E) return { ...N, params: { ...N.params, lutId: E.id } };
      if (N.kind !== "color_grade") return N;
      const C = $ !== void 0 ? D($, -6, 6) : N.params.exposure, H = u !== void 0 ? D(u, 0, 3) : N.params.contrast, le = F !== void 0 ? D(F, 0, 3) : N.params.saturation, pe = te ?? N.params.temperature;
      return { ...N, params: { ...N.params, exposure: C, contrast: H, saturation: le, temperature: pe } };
    }), ae = E && K.some((N) => N.kind === "lut_3d") && !m.luts.some((N) => N.id === E.id), Se = X ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...m,
        luts: ae ? [...m.luts, E] : m.luts,
        nodeGraphs: m.nodeGraphs.map((N) => N.id === v.id ? { ...v, nodes: K } : N)
      },
      ...Se ? { warning: Se } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), f = m.tracks.find((v) => d ? v.id === d : p ? v.clips.some((_) => _.id === p) : v.kind === "video"), g = p ? f?.clips.find((v) => v.id === p) : f?.clips[h ?? -1];
  if (!f || !g) throw new Error("未找到目标片段。");
  if (f.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: kt(m, f, f.clips.filter((v) => v.id !== g.id)) };
  if (e.type === "split_clip") {
    const v = i(c(e.atFrame, e.atSec, a(m.playhead))), _ = Uo(m, g.id, v), w = _.tracks.find((E) => E.id === f.id)?.clips.find((E) => a(E.timelineStart) === v.value);
    return { project: _, primary: w };
  }
  if (e.type === "move_clip") {
    const v = i(c(e.startFrame, e.startSec, a(g.timelineStart)));
    return { project: fi(m, g.id, e.targetTrackId ?? f.id, v), primary: { ...g, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = a(g.sourceRange.startTime), _ = e.inFrame ?? v, w = v + a(g.sourceRange.duration), E = e.outFrame ?? c(e.durationFrames, e.durationSec, w - _) + _;
    if (E <= _) throw new Error("修剪后的片段必须大于零帧。");
    let k = m;
    return E > w && (k = Kt(k, g.id, "out", i(E - w))), _ !== v && (k = Kt(k, g.id, "in", i(_ - v))), E < w && (k = Kt(k, g.id, "out", i(E - w))), { project: k, primary: k.tracks.find((T) => T.id === f.id)?.clips.find((T) => T.id === g.id) };
  }
  let I;
  if (e.type === "set_transition") {
    const v = Math.min(30, pt(g.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    I = { ...g, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ni(e.transitionType ?? e.typeName ?? "fade", v, t) };
  } else if (e.type === "apply_motion_3d") {
    const v = Vn.parse(e.preset), _ = di.parse({ ...gr(v).defaultScene, ...e.params, presetId: v });
    I = { ...g, motion3D: _, postprocessing: _.postprocessing };
  } else {
    const v = vi.parse(e.preset), _ = bi.parse({ ...yi(v).defaultParams, ...e.params });
    I = { ...g, metadata: { ...g.metadata, commercialMotion: { templateId: v, params: _, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: kt(m, f, f.clips.map((v) => v.id === g.id ? I : v)), primary: I };
}
function ri(m, e, o) {
  let t = m, n;
  const i = [], a = [];
  let c = 0;
  e.forEach((f, g) => {
    try {
      const I = tc(t, f, `chat_${jo(o).slice(0, 14)}_${g}`);
      if (I.warning && i.push(I.warning), I.project === t) return;
      t = I.project, n ??= I.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: Zo(n.timelineStart, t.settings.fps) }), a.push(f.action.type);
    } catch (I) {
      c += 1, i.push(`${f.action.type}：${I instanceof Error ? I.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((f) => f.clips.some((g) => g.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((f) => f.clips.some((g) => g.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const l = a.filter((f) => f === "add_shot_clip").length, d = a.filter((f) => f === "upsert_subtitle").length, h = a.includes("update_color_grade"), p = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", h ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, skippedCount: c, warnings: i, summaryZh: `已同步时间轴：${p || `${a.length} 项编辑`}` };
}
const xt = (m) => m !== null && typeof m == "object" && !Array.isArray(m), Pt = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), $o = (m) => xt(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function oc(m, e) {
  const o = ({ revision: t, updatedAt: n, ...i }) => i;
  return !Pt(o(m), o(e));
}
function Oo(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = xt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function Ho(m, e, o, t) {
  if (Pt(e, m) || Pt(e, o)) return o;
  if (Pt(o, m)) return e;
  if (t && $o(m) && $o(e) && $o(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return Pt(Zo(m, o.rate), o) ? e : o;
  if (xt(e) && xt(o) && (m === void 0 || xt(m))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, Ho(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const n = Oo(m ?? []), i = Oo(e), a = Oo(o);
    if (n && i && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...i.keys()])].map((l) => Ho(n.get(l), i.get(l), a.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function Zt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Pi(m, e, o, t = !1) {
  const n = e.collaborationRoom, i = o.collaborationRoom, a = m.collaborationRoom ?? (t ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !n?.messages.length) return m;
  const l = new Map(a?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of n?.messages ?? []) {
    const p = d.get(h.messageId), f = h.turnTrace?.actionExecution, g = p?.turnTrace?.actionExecution;
    f && (!g || !t || g.status === "proposed" && f.status !== "proposed" || g.status === "applied" && f.status === "undone") || !p && (t || h.turnTrace) || Zt(h) && !Zt(p) && (!t || !g) ? l.set(h.messageId, h) : p && Zt(p) && !Zt(h) && l.set(h.messageId, p);
  }
  return {
    ...m,
    collaborationRoom: {
      ...a ?? je(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function Ri(m, e) {
  const o = Pi(e, m, e, !0);
  return De(o).valid ? o : e;
}
function sc(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const n = Pi(Ho(m, e, o, t), e, o), i = t ? Ii(n, n.settings.fps) : n;
    if (De(i).valid) return i;
  } catch {
  }
  return Ri(e, o);
}
function zo(m, e, o, t) {
  const n = m.tracks.find((a) => a.id === o && a.kind === e) ?? m.tracks.find((a) => a.kind === e);
  if (n) return { project: m, track: n };
  const i = ui.parse({ id: m.tracks.some((a) => a.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function Ko(m, e) {
  return m.clips.reduce((o, t) => {
    const n = zn(ce(t.timelineStart, t.sourceRange.duration));
    return hi(n, o) > 0 ? n : o;
  }, z(0, e));
}
function xi(m, e) {
  return z(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function ic(m, e) {
  let o = m;
  const t = m.settings.fps;
  let n;
  for (const [i, a] of e.entries()) {
    const c = a.kind === "audio", l = zo(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = xi(a.durationSeconds, t), p = ce(z(0, t), h);
    o = Mt(l.project, l.track.id, ut.parse({
      id: d,
      name: a.name,
      timelineStart: Ko(l.track, t),
      sourceRange: p,
      nodeGraphId: c ? void 0 : m.nodeGraphs[0]?.id,
      mediaRef: {
        uri: a.filePath,
        kind: a.kind,
        mimeType: a.mimeType,
        availableRange: p,
        metadata: { hasAudio: a.hasAudio, width: a.width, height: a.height, fps: a.fps }
      }
    })), n ??= d;
  }
  return n ? { ...o, selectedClipId: n } : o;
}
function Mi(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return xi(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function nc(m, e, o) {
  const t = m.settings.fps, n = zo(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const a = `clip_${i.id}`;
  if (n.track.clips.some((l) => l.id === a)) return m;
  const c = m.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return Mt(n.project, n.track.id, ut.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Ko(n.track, t),
    sourceRange: ce(z(0, t), Mi(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function ac(m, e) {
  const o = m.tracks.find((I) => I.kind === "take-candidates"), t = o?.clips.find((I) => I.takes.some((v) => v.id === e)), n = t?.takes.find((I) => I.id === e);
  if (!t || !n || !o) return m;
  const { track: i, project: a } = zo(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new dt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = m.settings.fps, l = i.clips.find((I) => I.id === t.metadata?.generationTargetClipId), d = Mi(n, t.sourceRange.duration.value / c, c), h = ce(
    z(0, c),
    l && hi(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? Ko(i, c),
    sourceRange: h,
    nodeGraphId: l?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, f = t.takes.filter((I) => I.id !== e), g = {
    ...a,
    selectedClipId: p.id,
    tracks: a.tracks.map((I) => I.id === i.id ? { ...I, clips: l ? I.clips.map((v) => v.id === p.id ? p : v) : [...I.clips, p] } : I.id !== o.id ? I : { ...I, clips: I.clips.flatMap((v) => v.id !== t.id ? [v] : f.length ? [{ ...v, takes: f, mediaRef: f[0].mediaRef }] : []) })
  };
  return Si(g, p.id, e);
}
const rc = "ovs.ae.v1";
function cc(m) {
  return {
    status: m.status,
    platform: m.platform,
    aerenderPath: m.aerenderPath,
    version: m.version,
    installedPlugins: [...m.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function lc(m, e) {
  const o = mi.find(
    (t) => t.id === m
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
function dc(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function uc(m) {
  const e = m.audioMixSpec ?? Wt(-14), o = m.voiceProfiles?.[0] ?? null;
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
function pc(m) {
  const e = m.settings.fps, o = m.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), n = m.avSyncAnchors ?? [], i = n.filter((l) => l.kind === "beat_cut"), a = m.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = n.reduce((l, d) => {
    const h = d.provenance?.measuredDriftMs ?? 0;
    return h > l ? h : l;
  }, 0);
  return {
    fps: e,
    sampleRateHz: o,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(c.toFixed(2)),
    withinOneFrame: c <= t,
    beatLockedCutCount: i.length,
    alignedCueCount: a.length
  };
}
function hc(m) {
  const e = [];
  for (const o of m.tracks)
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
class mc {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Jr();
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
  aeHostDiagnostics = Ua;
  aeSelectedTemplateId = mi[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Wn(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Kn(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Vo, this.connectorRegistry = o.connectorRegistry ?? Wr(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new fr({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new wr(() => this.emit(!0));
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
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((n) => n.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return oi(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = lt.parse(e), n = t.id !== this.history.current.id, i = o && !n;
    this.liveProjectBaseline = t, n ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : i || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(t, i, !i);
  }
  replaceProjectDocument(e, o, t = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const i = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), a = {
      ...e,
      revision: i
    };
    this.history.execute({
      label: `Sync external project revision ${i}`,
      apply: () => a
    }), this.publishedRevision = i, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, t && this.projectLoadEpoch++, o || this.projectChatEpoch++, this.syncChoreographerLiveState(a), this.emit();
  }
  applyLiveProjectDocument(e) {
    const o = this.getAuthoritativeProject();
    if (e.id !== o.id) return;
    const t = lt.safeParse(e);
    if (!t.success || !De(t.data).valid) return;
    const n = t.data, i = sc(this.liveProjectBaseline, o, n), a = De(i).valid ? i : Ri(o, n);
    this.liveProjectBaseline = n;
    const c = Bo(o, a);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return oc(e, this.liveProjectBaseline);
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
      invariants: De(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: oi(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: dc(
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
      audioQc: uc(e),
      syncQc: pc(e),
      botProposals: hc(e),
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
    const t = _o.parse(e), i = this.getAuthoritativeProject().assetReferences ?? [];
    let a = i.findIndex((d) => d.id === t.id);
    a < 0 && o.matchByContentSha256 && t.contentSha256 && (a = i.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const c = a < 0 ? [...i, t] : i.map(
      (d, h) => h !== a ? d : o.replaceExisting ? t : _o.parse({
        ...d,
        ...t,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...t.referenceUris])),
        canonicalTraitTokens: t.canonicalTraitTokens.length > 0 ? t.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || t.metadata ? { ...d.metadata ?? {}, ...t.metadata ?? {} } : void 0
      })
    );
    if (a >= 0 && JSON.stringify(i[a]) === JSON.stringify(c[a]))
      return i[a];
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
    const t = _o.parse(e), n = qn.parse(o), i = this.getAuthoritativeProject(), a = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== n.id),
      n
    ], l = Ks(a, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? Ws(l, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${n.scope})`,
      apply: (p) => ({
        ...p,
        revision: h,
        assetReferences: a,
        consistencyLocks: c
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = vr(e), n = [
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
    const t = Wt(e, o), n = this.allocateNextRevision();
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
    const t = Qn.parse(e), n = Jn.parse(o), i = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), l = i.nodeGraphs[0]?.id ?? null, d = wo.find(
      (C) => C.id === t.recommendedLutId
    ), h = d && !i.luts.some((C) => C.id === d.id) ? [...i.luts, d] : [...i.luts], p = h.some(
      (C) => C.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, f = i.nodeGraphs.map((C) => ({
      ...C,
      nodes: C.nodes.map(
        (H) => H.kind === "lut_3d" ? { ...H, params: { ...H.params, lutId: p } } : H
      )
    })), g = Ht[0], I = /* @__PURE__ */ new Map();
    for (const C of [...g.assets, ...i.assetReferences ?? []])
      I.set(C.id, C);
    const v = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && I.set(v, {
      id: v,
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
    for (const C of n.targetAssetIds)
      I.has(C) || I.set(C, {
        id: C,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${C})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${C}.png`],
        framingAnchor: "product_hero"
      });
    const _ = [...I.values()], w = /* @__PURE__ */ new Map();
    for (const C of i.consistencyLocks ?? [])
      w.set(C.id, C);
    for (const C of n.targetAssetIds) {
      const H = `lock_brand_${C}`;
      w.set(H, {
        id: H,
        assetId: C,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && w.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const E = [...w.values()], k = qs({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), T = [
      ...(i.voiceProfiles ?? []).filter((C) => C.id !== k.id),
      k
    ], D = Wt(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const u = t.shots.map((C) => {
      const H = Math.max(1, Math.round(C.durationSec * c)), pe = {
        id: `clip_rep_${C.shotIndex + 1}`,
        name: `${String(C.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${C.framing} (${C.cameraMotion})`,
        sourceRange: ce(
          z(0, a),
          z(H, a)
        ),
        timelineStart: z($, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${C.shotIndex + 1}.mov`,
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
          framing: C.framing,
          cameraMotion: C.cameraMotion,
          visualSummary: C.visualSummary,
          cutOnBeat: C.cutOnBeat,
          breakdownId: t.id
        }
      };
      return $ += H, pe;
    }), F = Math.max(
      c,
      $ > 0 ? $ : Math.round(t.durationSec * c)
    ), M = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), L = [];
    let U = 0;
    for (let C = 0; C < F; C += M)
      L.push({
        id: `beat_rep_${U + 1}`,
        time: z(C, a),
        strength: U % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(U / 4),
        beatIndex: U % 4,
        isDownbeat: U % 4 === 0
      }), U += 1;
    let X = 0;
    const Q = t.shots.map((C) => {
      const H = Math.max(1, Math.round(C.durationSec * c)), le = {
        id: `cue_rep_${C.shotIndex + 1}`,
        range: ce(
          z(X, a),
          z(H, a)
        ),
        text: C.onScreenText ?? C.voiceoverLine ?? C.visualSummary
      };
      return X += H, le;
    }), te = i.tracks.map((C) => {
      if (C.id === "trk_v1" && u.length > 0)
        return { ...C, clips: u };
      if (C.kind === "audio" && C.clips.length > 0) {
        const H = C.clips[0];
        return {
          ...C,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...H,
              timelineStart: z(0, a),
              sourceRange: ce(
                z(0, a),
                z(F, a)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return C.kind === "subtitle" && Q.length > 0 ? {
        ...C,
        clips: [
          ut.parse({
            ...C.clips[0] ?? {
              id: `clip_captions_${C.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: z(0, a),
            sourceRange: ce(
              z(0, a),
              z(F, a)
            ),
            subtitleCues: Q
          })
        ]
      } : C;
    }), K = Ks(_, E, {
      clipId: u[0]?.id
    }), ae = K.valid ? Ws(K, { tier: "builtin_baseline" }) : null, Se = this.allocateNextRevision(), N = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Se,
      settings: {
        ...i.settings,
        fps: a
      },
      luts: h,
      nodeGraphs: f,
      tracks: te,
      selectedClipId: u[0]?.id ?? i.selectedClipId,
      playhead: z(0, a),
      assetReferences: _,
      consistencyLocks: E,
      voiceProfiles: T,
      audioMixSpec: {
        ...D,
        ducking: {
          ...D.ducking,
          dialogueTrackIds: [...D.ducking.dialogueTrackIds],
          bgmTrackIds: [...D.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: n
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${n.targetBrandName})`,
      apply: () => N
    }), this.publishedRevision = Se, this.playhead = N.playhead, this.selectedClipId = N.selectedClipId ?? null, this.lastCompiledReferencePack = ae, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ae,
      shotCount: u.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = Ht.find((N) => N.id === e.assetPackId) ?? Ht[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const N of [...t.assets, ...o.assetReferences ?? []])
      c.set(N.id, N);
    const l = /* @__PURE__ */ new Map();
    for (const N of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(N.id, N);
    const d = [...c.values()], h = [...l.values()], p = await this.consistencyEngine.compile({
      assets: d,
      locks: h,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), f = qs({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), g = [
      ...(o.voiceProfiles ?? []).filter((N) => N.id !== f.id),
      f
    ], I = Wt(n, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? o.luts[0]?.id ?? null, _ = v !== null ? wo.find((N) => N.id === v) : void 0, w = _ && !o.luts.some((N) => N.id === _.id) ? [...o.luts, _] : [...o.luts], E = v !== null && w.some((N) => N.id === v) ? o.nodeGraphs.map((N) => ({
      ...N,
      nodes: N.nodes.map(
        (C) => C.kind === "lut_3d" ? { ...C, params: { ...C.params, lutId: v } } : C
      )
    })) : o.nodeGraphs, k = o.settings.fps, T = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), D = zs(T, a, 48e3), $ = Qs({
      samples: D,
      sampleRateHz: 48e3,
      fps: k
    }), u = o.tracks.map((N) => {
      if (N.kind !== "audio" || N.locked || N.clips.length === 0)
        return N;
      const C = N.clips[0];
      return {
        ...N,
        clips: [
          {
            ...C,
            beatMarkers: [...$.markers]
          },
          ...N.clips.slice(1)
        ]
      };
    }), F = e.creativeBrief.trim() || o.name;
    let M = {
      ...o,
      luts: w,
      nodeGraphs: E,
      tracks: u,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: g,
      audioMixSpec: {
        ...I,
        ducking: {
          ...I.ducking,
          dialogueTrackIds: [...I.ducking.dialogueTrackIds],
          bgmTrackIds: [...I.ducking.bgmTrackIds]
        }
      }
    };
    const L = M.tracks.find((N) => N.kind === "video");
    let U = 0;
    L && !L.locked && L.clips.length > 0 && (U = Js(M, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k))
    }).cuts.length, M = Xs(M, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k)),
      tier: p.tier
    }));
    const X = M.tracks.find((N) => N.kind === "subtitle"), Q = M.tracks.find((N) => N.kind === "audio");
    if (X && !X.locked && X.clips[0] && Q?.clips[0]) {
      const N = F.split(/[.!?。\n]+/).map((H) => H.trim()).filter((H) => H.length > 0), C = br({
        scriptLines: N.length > 0 ? N : [F],
        audioDurationSec: T,
        fps: k,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: Q.id,
        audioClipId: Q.clips[0].id
      });
      C.ok && (M = yr(M, {
        trackId: X.id,
        clipId: X.clips[0].id,
        alignment: C
      }));
    }
    const te = this.allocateNextRevision(), K = {
      ...M,
      revision: te
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${n} LUFS)`,
      apply: () => K
    }), this.publishedRevision = te, this.lastCompiledReferencePack = p.pack;
    const ae = {
      detectedBeats: $.markers.length,
      estimatedBpm: Math.round($.estimatedBpm || a),
      snappedCuts: U,
      elapsedMs: Number($.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = ae, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Se = De(K);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: ae,
      targetLufs: n,
      voiceProfileId: f.id,
      invariantsValid: Se.valid,
      message: `Rough-cut ready via ${p.tier} (${$.markers.length} beats, ${U} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((T) => T.kind === "video"), a = o.tracks.filter((T) => T.kind === "audio"), c = a[0], l = a.find((T) => T.locked), d = a.reduce(
      (T, D) => T + D.clips.reduce(($, u) => $ + u.beatMarkers.length, 0),
      0
    );
    if (i?.locked || l)
      return this.lastTimelineError = i?.locked && l ? `视频轨「${i.name}」与音频轨「${l.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${l.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: n,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const h = !!c?.clips.some((T) => T.beatMarkers.length > 0);
    let p = o, f = d, g = n, I = 0;
    if (!h || e.redetect) {
      const T = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), D = zs(T, n, 48e3), $ = Qs({
        samples: D,
        sampleRateHz: 48e3,
        fps: t
      });
      f = $.markers.length, g = Math.round($.estimatedBpm || n), I = Number($.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((u) => {
          if (u.kind !== "audio" || u.locked || u.clips.length === 0)
            return u;
          const F = u.clips[0];
          return {
            ...u,
            clips: [
              { ...F, beatMarkers: [...$.markers] },
              ...u.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = p.tracks.find((T) => T.kind === "video");
    let _ = 0;
    v && !v.locked && v.clips.length > 0 && (_ = Js(p, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Xs(p, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const w = this.allocateNextRevision(), E = {
      ...p,
      revision: w
    };
    this.history.execute({
      label: `Snap ${_} cuts to ${g} BPM beats`,
      apply: () => E
    }), this.publishedRevision = w;
    const k = {
      detectedBeats: f,
      estimatedBpm: g,
      snappedCuts: _,
      elapsedMs: I,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = k, this.lastTimelineError = null, this.emit(), k;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = Rt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = Ht[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
      assets: i,
      locks: a,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), l = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = c.pack.promptConstraintBlock ? `${l}
${c.pack.promptConstraintBlock}` : l, h = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
      id: h,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${h}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: c.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, f = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (g) => ({
        ...g,
        revision: f,
        assetReferences: i,
        consistencyLocks: a,
        tracks: g.tracks.map((I) => ({
          ...I,
          clips: I.clips.map(
            (v) => v.id !== t.id ? v : {
              ...v,
              takes: [...v.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = f, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: h,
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
    const o = qr(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Qr(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[ti];
    if (t) {
      const n = t.diagnostics.hostStatus, i = t.diagnostics.platform, a = t.diagnostics.version, c = t.diagnostics.aerenderPath, l = t.diagnostics.remoteNodeHealthy, d = n === "ready" || n === "not_installed" || n === "binary_not_executable" || n === "unsupported_platform" ? n : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, a = t.targetTrackId ?? n.tracks.find((f) => f.clips.some((g) => g.id === i))?.id ?? n.tracks.find((f) => f.kind === "video")?.id, l = await new Sr({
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
    }), d = [], h = {
      ...this.aiVariantTelemetry
    };
    for (const f of l.results) {
      const g = `take_${f.variant.id}`;
      if (h[f.variant.id] = {
        isMock: f.isMock,
        takeId: g,
        ...f.resolution ? {
          resolution: `${f.resolution.width}x${f.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: f.fallbackUsed
      }, f.variant.status === "succeeded" && i) {
        const I = Ir(f, l.batch, {
          takeId: g
        });
        d.push(
          Cr({
            take: I,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (f) => ({
        ...f,
        revision: p,
        generationBatches: [l.batch, ...f.generationBatches],
        tracks: i && d.length > 0 ? f.tracks.map((g) => ({
          ...g,
          clips: g.clips.map(
            (I) => I.id !== i ? I : {
              ...I,
              takes: [...I.takes, ...d]
            }
          )
        })) : f.tracks
      })
    }), this.publishedRevision = p, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), l;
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
    return kr({
      template: e,
      hostDiscovery: cc(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? lc(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        ti,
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
        status: c.hostDiscovery.status,
        platform: c.hostDiscovery.platform,
        version: c.hostDiscovery.version,
        aerenderPath: c.hostDiscovery.aerenderPath,
        installedPlugins: [...c.hostDiscovery.installedPlugins],
        activeTier: c.route.selectedMode ?? (c.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !c.executed || !c.provenance) {
        const h = c.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || c.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? c.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: h,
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
    } catch (a) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = Pr({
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
            (c) => c.id !== t.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: rc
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
    } catch (c) {
      if (c instanceof dt)
        return this.lastTimelineError = c.message, this.emit(), !1;
      throw c;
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
    const o = z(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Eo(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Eo(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Eo(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Si(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => ic(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => nc(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => ac(t, e));
    if (o) {
      const t = Rt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Uo(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => Uo(i, e, z(n, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "video").length + 1;
    let n = `trk_v${t}`, i = t;
    for (; e.tracks.some((d) => d.id === n); )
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
    let c = 0;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "video" && (c = d + 1);
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${a.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(c, 0, a), {
          ...d,
          revision: l,
          tracks: h
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let n = `trk_a${t}`, i = t;
    for (; e.tracks.some((d) => d.id === n); )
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
    let c = e.tracks.length;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "audio" && (c = d + 1);
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${a.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(c, 0, a), {
          ...d,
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
        const n = t.settings.fps, i = t.tracks.find((I) => I.id === e);
        if (!i)
          throw new dt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new dt(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new dt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new dt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * n)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let I = 0;
          for (const v of i.clips)
            I = Math.max(
              I,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          c = I;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((v) => {
          const _ = v.timelineStart.value, w = _ + v.sourceRange.duration.value;
          return _ < c + a && w > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((_) => _.timelineStart.value + _.sourceRange.duration.value > c ? {
                ..._,
                timelineStart: z(
                  _.timelineStart.value + a,
                  n
                )
              } : _)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const I of l.tracks)
          for (const v of I.clips) d.add(v.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = h, f = 2;
        for (; d.has(p); )
          p = `${h}_${f}`, f += 1;
        const g = {
          id: p,
          name: o.label,
          sourceRange: ce(
            z(0, n),
            z(a, n)
          ),
          timelineStart: z(c, n),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: ce(
              z(0, n),
              z(a, n)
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
        return Mt(l, e, g);
      }
    );
  }
  moveClip(e, o, t, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => fi(i, e, o, t, n)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (n) => Kt(n, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Rr(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => xr(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (n) => Mr(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => Tr(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = Xn.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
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
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (p) => p.id === o && p.kind === "color_grade" ? { ...p, params: n } : p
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
    const a = t ? pi.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${o} transition (${a.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => {
            if (h.id !== e) return h;
            const p = { ...h };
            return o === "in" ? a ? p.transitionIn = a : delete p.transitionIn : a ? p.transitionOut = a : delete p.transitionOut, p;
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
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const a = vi.parse(o), c = yi(a), l = bi.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((f) => f.id !== e ? f : {
            ...f,
            metadata: {
              ...f.metadata ?? {},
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
    const t = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!t || !t.metadata?.commercialMotion) return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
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
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a strict Zod-validated 3D Motion & Postprocessing scene (`clip.motion3D` +
   * `clip.postprocessing`) onto a clip with full undo/redo history support.
   */
  applyMotion3DScene(e, o) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const i = di.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: i,
            postprocessing: i.postprocessing
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const t = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!t || !t.motion3D && !t.postprocessing)
      return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.motion3D, delete l.postprocessing, l;
          })
        }))
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Item #809 Phase C: Attaches a strict Zod-validated declarative math/formula/architecture
   * explainer scene (`clip.mathExplainer`) onto a clip with full undo/redo history support.
   */
  applyMathExplainerScene(e, o) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const i = Yn.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: i
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const t = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!t || !t.mathExplainer)
      return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.mathExplainer, l;
          })
        }))
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated programmatic generator template (`Motion Canvas` MIT)
   * onto a clip's metadata for deterministic Straight-Alpha preview & FFmpeg export.
   */
  applyProgrammaticMotionTemplate(e, o, t) {
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const a = ea.parse(o), c = _r(a), l = ta.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((f) => f.id !== e ? f : {
            ...f,
            metadata: {
              ...f.metadata ?? {},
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
    const t = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!t || !t.metadata?.programmaticMotion) return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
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
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, o, t, n) {
    const i = Math.min(
      1,
      Math.max(0, Number.isFinite(n) ? n : 1)
    ), a = this.history.current, c = a.nodeGraphs.find((p) => p.id === e), l = c?.nodes.find((p) => p.id === o && p.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = t !== null && !a.luts.some((p) => p.id === t) ? wo.find((p) => p.id === t) : void 0;
    if (t !== null && !a.luts.some((p) => p.id === t) && !d)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (p) => ({
        ...p,
        revision: h,
        luts: d && !p.luts.some((f) => f.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (f) => f.id !== e ? f : {
            ...f,
            nodes: f.nodes.map(
              (g) => g.id === o && g.kind === "lut_3d" ? {
                ...g,
                params: { lutId: t, intensity: i }
              } : g
            )
          }
        )
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const i = this.history.current.nodeGraphs.find((d) => d.id === e), a = i?.nodes.find((d) => d.id === o);
    if (!i || !a)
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
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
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
    return Go(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, a = Nr(
      { ...t, revision: n },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = Go(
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
    }), this.publishedRevision = n, this.lastExportPreview = c, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${c.fileName}）。` : `Validated ${e.toUpperCase()} export (${i} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), a;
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
    const o = this.getAuthoritativeProject(), t = oa(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = ye[c], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: c,
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      summaryZh: i.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
      proposalId: i.patchId
    }, h = {
      botId: i.authorBotId,
      role: c,
      displayNameZh: l.displayNameZh,
      colorHex: l.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: a,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (f) => {
        const g = (f.pendingBotPatches ?? []).filter(
          (_) => _.patchId !== i.patchId
        ), I = (f.botPresence ?? []).filter(
          (_) => _.botId !== h.botId
        ), v = (f.botActions ?? []).slice(-49);
        return {
          ...f,
          revision: p,
          updatedAt: a,
          pendingBotPatches: [...g, i],
          botPresence: [...I, h],
          botActions: [...v, d],
          ...f.orcaConnection ? {
            orcaConnection: {
              ...f.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: a
            }
          } : {}
        };
      }
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (g) => g.patchId === e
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
      a = sa(o, i, {
        timestamp: n
      });
    } catch (g) {
      const I = g instanceof Error ? g.message : String(g);
      return this.lastTimelineError = I, this.emit(), { ok: !1, error: I };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = ye[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: n,
      proposalId: e
    }, h = this.allocateNextRevision(), p = a.pendingBotPatches ?? [], f = {
      ...a,
      revision: h,
      updatedAt: n,
      botPresence: (a.botPresence ?? []).map(
        (g) => g.botId === t.authorBotId ? {
          ...g,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: n
        } : g
      ),
      botActions: [...(a.botActions ?? []).slice(-49), d],
      ...a.orcaConnection ? {
        orcaConnection: {
          ...a.orcaConnection,
          liveSyncPhase: p.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: n
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => f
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
    }, c = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        updatedAt: n,
        pendingBotPatches: [
          ...(l.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          a
        ]
      })
    }), this.publishedRevision = c, this.emit(), a;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (c) => ia.parse(c)
    ), n = o ? na.parse(o) : void 0, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: n ? `Bot 动态：${n.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: i,
        updatedAt: a,
        botPresence: t,
        ...n ? {
          botActions: [
            ...(c.botActions ?? []).slice(-49),
            n
          ]
        } : {}
      })
    }), this.publishedRevision = i, this.emit();
  }
  setOrcaConnection(e, o = !0) {
    const t = this.getAuthoritativeProject(), n = t.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, i = aa.parse({
      ...n,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), c = (l) => l.id === t.id ? { ...l, revision: a, orcaConnection: {
      ...i,
      ...l.orcaConnection,
      ...e,
      lastSyncAtIso: i.lastSyncAtIso
    } } : l;
    o ? this.history.execute({ label: `更新 Orca 协同状态 (${i.liveSyncPhase})`, apply: c }) : this.history.patchSnapshots(c), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const o = ra.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((I) => I.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: ye["director-bot"].displayNameZh,
        colorHex: ye["director-bot"].colorHex,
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
        displayNameZh: ye["visual-grade-bot"].displayNameZh,
        colorHex: ye["visual-grade-bot"].colorHex,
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
        displayNameZh: ye["audio-beat-bot"].displayNameZh,
        colorHex: ye["audio-beat-bot"].colorHex,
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
        displayNameZh: ye["edit-export-bot"].displayNameZh,
        colorHex: ye["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: a,
        ttlMs: 8e3
      }
    ], p = [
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
    ], f = this.allocateNextRevision(), g = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: f,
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
        expectedRevision: f,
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
        expectedRevision: f,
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
      apply: (I) => ({
        ...I,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: f,
        updatedAt: a,
        botPresence: h,
        botActions: [...(I.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: g
      })
    }), this.publishedRevision = f, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: g.map((I) => I.patchId),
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
      const l = o.includes("冷") || t.includes("cool"), d = o.includes("亮") || t.includes("bright");
      a = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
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
      const l = n.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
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
    const c = this.proposeBotPatch({
      schemaVersion: ca,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: n.id,
      expectedRevision: n.revision,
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
    const o = lt.parse(e);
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
    for (const g of t.pendingBotPatches ?? [])
      n.set(g.patchId, g);
    for (const g of e.pendingBotPatches ?? [])
      n.set(g.patchId, g);
    const i = /* @__PURE__ */ new Map();
    for (const g of t.botPresence ?? [])
      i.set(g.botId, g);
    for (const g of e.botPresence ?? [])
      i.set(g.botId, g);
    const a = /* @__PURE__ */ new Map();
    for (const g of t.botActions ?? [])
      a.set(g.id, g);
    for (const g of e.botActions ?? [])
      a.set(g.id, g);
    const c = new Map(
      (t.pendingTimelineProposals ?? []).map((g) => [g.proposalId, g])
    );
    for (const g of e.pendingTimelineProposals ?? [])
      c.set(g.proposalId, g);
    const l = new Map(
      (t.pendingNeedsMeCards ?? []).map((g) => [g.decisionId, g])
    );
    for (const g of e.pendingNeedsMeCards ?? [])
      l.set(g.decisionId, g);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((g) => {
      const I = t.tracks.find((w) => w.id === g.id);
      if (!I) return g;
      const v = new Set(g.clips.map((w) => w.id)), _ = I.clips.filter(
        (w) => !v.has(w.id)
      );
      return _.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ..._]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, p = lt.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: h,
      tracks: d,
      botPresence: Array.from(i.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(n.values()),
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
      label: `Live Sync 合并外部修订 #${h}`,
      apply: () => p
    }), this.publishedRevision = h, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = p, this.projectLoadEpoch++, this.projectChatEpoch++);
    const f = Bo(t, p);
    f && this.choreographer.startChoreography(f, void 0, !1), this.syncChoreographerLiveState(p), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return la(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = da(o, e);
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
    }, i = ua(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: n.actor,
      needsMeApproved: n.needsMeApproved,
      ...n.approvedDecisionId !== void 0 ? { approvedDecisionId: n.approvedDecisionId } : {}
    });
    if (!i.ok)
      return this.lastTimelineError = i.messageZh, this.emit(), i;
    const a = this.allocateNextRevision(), c = {
      ...i.project,
      revision: a
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = a, c.selectedClipId !== t.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...i,
      appliedRevision: a,
      project: c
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
    const o = pa.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[o],
      apply: (i) => ({
        ...i,
        revision: t,
        updatedAt: n,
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Fs(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = ha.parse({
      ...o.budgetGuard ?? ma,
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
    const o = this.getAuthoritativeProject(), t = ga.parse({
      ...o.modelPoolConfig ?? Lo,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Lo;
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
      (i) => fa({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = va.parse({
      ...o.autoApprovePolicy ?? ba,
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
    const o = this.getAuthoritativeProject(), t = ya(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = lt.parse({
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
        apply: () => c
      }), this.publishedRevision = i, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const o = this.getAuthoritativeProject(), t = Us(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (f) => ({
            ...f,
            revision: p,
            updatedAt: n,
            pendingNeedsMeCards: [
              ...(f.pendingNeedsMeCards ?? []).filter(
                (g) => g.planId !== e.plan.planId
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
        apply: (f) => ({
          ...f,
          revision: p,
          updatedAt: n,
          pendingNeedsMeCards: (f.pendingNeedsMeCards ?? []).filter(
            (g) => g.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = p, this.emit(), t;
    }
    const i = this.allocateNextRevision(), a = {
      ...o,
      revision: i,
      updatedAt: n,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (p) => p.planId !== e.plan.planId
      )
    }, c = {
      ...t.approvedPlan,
      baseRevision: i
    }, l = Us(a, {
      plan: c,
      action: "approve_plan",
      timestampIso: n
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, h = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = h, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: d,
      approvalToken: h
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
    const o = this.executionRequests, t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (i) => {
      if (i.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const a = t.get(i.stepId) ?? e(i, o.find((d) => d.stepId === i.stepId));
      t.set(i.stepId, a);
      const { result: c, ledger: l } = await a;
      return l && n.set(i.stepId, l), c;
    }, n);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await Sa(n, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== n.id) return i;
    const a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const p of n.stepFingerprintCache ?? [])
      l.set(p.fingerprintSha256, p);
    for (const p of i.newCacheEntries)
      l.set(p.fingerprintSha256, p);
    const d = (n.pendingNeedsMeCards ?? []).filter(
      (p) => p.planId !== t.planId
    ), h = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (p) => ({
        ...p,
        revision: a,
        updatedAt: c,
        permissionMode: i.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...i.newLedgerEntries.map((f) => o?.get(f.stepId) ?? f)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            Fs(p.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: h
      })
    }), this.publishedRevision = a, i.ok && (this.activeExecutionPlan = null), this.emit(), i;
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
        fingerprintSha256: Ao({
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
        fingerprintSha256: Ao({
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
        fingerprintSha256: Ao({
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
      (p) => p.status === "open" || p.status === "escalated_manual"
    ), i = n && e.length === 1 ? Ia(t, n, e[0], o) : Ca(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...i.session,
      baseRevision: a,
      sourcePatches: i.session.sourcePatches.map((p) => ({
        ...p,
        expectedRevision: a
      })),
      candidates: i.session.candidates.map((p) => ({
        ...p,
        patchPayload: {
          ...p.patchPayload,
          expectedRevision: a
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (p) => p.conflictId !== l.conflictId
      ),
      l
    ], h = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (p) => p.conflictId !== l.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${l.conflictId})`,
      apply: (p) => ({
        ...p,
        revision: a,
        updatedAt: c,
        conflictSessions: d,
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
    const o = this.getAuthoritativeProject(), t = ka(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (h) => ({
            ...h,
            revision: l,
            updatedAt: d,
            conflictSessions: (h.conflictSessions ?? []).map(
              (p) => p.conflictId === e.conflictId && p.status !== "resolved" ? {
                ...p,
                baseRevision: l,
                sourcePatches: p.sourcePatches.map((f) => ({
                  ...f,
                  expectedRevision: l
                })),
                candidates: p.candidates.map((f) => ({
                  ...f,
                  patchPayload: {
                    ...f.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : p
            ),
            pendingNeedsMeCards: [
              ...(h.pendingNeedsMeCards ?? []).filter(
                (p) => p.conflictId !== e.conflictId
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
    }, c = i?.[i.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => a
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: c,
      project: a
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = Pa(o, e);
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
  upsertPendingNeedsMeCard(e) {
    const o = Ra.parse(e), t = this.getAuthoritativeProject(), n = t.pendingNeedsMeCards ?? [], i = n.findIndex((h) => h.decisionId === o.decisionId), a = i >= 0 ? n.map((h, p) => p === i ? o : h) : [...n, o], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
    this.history.patchSnapshots((h) => h.id !== d ? h : {
      ...h,
      revision: c,
      updatedAt: l,
      pendingNeedsMeCards: a
    }), this.publishedRevision = c, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const o = this.getAuthoritativeProject();
    if (!(o.pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), i = o.id;
    this.history.patchSnapshots((a) => a.id !== i ? a : {
      ...a,
      revision: t,
      updatedAt: n,
      pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
        (c) => c.decisionId !== e
      )
    }), this.publishedRevision = t, this.emit();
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
    return o.collaborationRoom ? o.collaborationRoom : je(
      e.length > 0 ? e : Je(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? je(
      Je(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...n,
      roomMode: o?.roomMode ?? n.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : n.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((l) => l.id === t.id ? {
      ...l,
      revision: a,
      updatedAt: c,
      defaultResponderBotId: e,
      linkedBotIds: i.linkedBotIds,
      collaborationRoom: {
        ...i,
        messages: l.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: l.collaborationRoom?.executedActionBatchKeys
      }
    } : l), this.publishedRevision = a, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [];
    this.discoveredBots = o;
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom, i = { ...je(
      o,
      n?.messages,
      n?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: n?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: c } = i, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((h) => h.id === t.id ? {
      ...h,
      revision: l,
      updatedAt: d,
      linkedBotIds: a,
      defaultResponderBotId: c,
      collaborationRoom: {
        ...i,
        messages: h.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: h.collaborationRoom?.executedActionBatchKeys
      }
    } : h), this.publishedRevision = l, this.emit(), i;
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const n = e.map((d) => Qe.parse(d)), i = this.getCollaborationRoom(o), a = {
      ...i,
      messages: [...i.messages, ...n]
    }, c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    if (t)
      this.history.execute({
        label: "追加协作消息",
        apply: (d) => ({
          ...d,
          revision: c,
          updatedAt: l,
          collaborationRoom: a
        })
      });
    else {
      const d = this.getAuthoritativeProject().id;
      this.history.patchSnapshots((h) => {
        if (h.id !== d) return h;
        const p = h.collaborationRoom ?? je(o, [], h.defaultResponderBotId);
        return {
          ...h,
          updatedAt: l,
          revision: c,
          collaborationRoom: { ...p, messages: [...p.messages, ...n] }
        };
      });
    }
    return this.publishedRevision = c, this.syncChoreographerLiveState(this.getAuthoritativeProject(), o), this.emit(), a;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = e.flatMap(({ turnTrace: k, ...T }) => {
      const D = T.senderType === "bot" ? "assistant" : T.senderType, $ = T.orcaChatId ?? k?.orcaChatId, u = $ ? { orcaChatId: $ } : {}, F = {
        ...$ ? { orcaChatId: $ } : {},
        ...k?.orcaChatEnvironment ? { orcaChatEnvironment: k.orcaChatEnvironment } : {}
      };
      if (!!(T.readOnlySideChat || k?.turnId?.startsWith("side_"))) {
        const Q = Gs(D, T.content)?.content?.trim();
        if (!Q) return [];
        const te = k ? {
          turnId: k.turnId,
          state: k.state,
          toolCalls: k.toolCalls,
          ...F
        } : void 0;
        return [Qe.parse({
          ...T,
          ...u,
          readOnlySideChat: !0,
          content: Q,
          ...te ? { turnTrace: te } : {}
        })];
      }
      if (D === "assistant" && o?.proposeActions) {
        const X = Gs(D, T.content), Q = k?.actionExecution?.pendingActions ?? X?.actions ?? [], te = k?.actionExecution?.warnings ?? X?.warnings ?? [];
        if (X && (Q.length || te.length)) {
          const ae = {
            batchKey: si(T.messageId, T.messageId),
            appliedCount: 0,
            skippedCount: te.length,
            proposalCount: Q.length,
            summaryZh: Q.length ? "待确认提案" : "未应用时间轴动作",
            status: Q.length ? "proposed" : "skipped",
            warnings: te,
            pendingActions: Q
          };
          return [Qe.parse({
            ...T,
            ...u,
            roomMessageId: X.roomMessageId ?? T.roomMessageId,
            content: X.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: k?.turnId ?? T.messageId,
              state: k?.state ?? "done",
              toolCalls: k?.toolCalls ?? [],
              ...F,
              actionExecution: ae
            }
          })];
        }
      }
      const L = xa(D, T.content);
      if (!L) return [];
      const U = !!(k && ($ || k.state === "working"));
      return [Qe.parse({
        ...T,
        ...u,
        ...L,
        ...U ? { turnTrace: { ...k, ...F } } : {}
      })];
    });
    if (t.length === 0) return;
    const n = ({ senderType: k, senderId: T, content: D, turnTrace: $ }) => Hs(k, T, $?.actionExecution?.pendingActions?.length ? JSON.stringify([D, $.actionExecution.pendingActions]) : D), i = ({ senderType: k, senderId: T, content: D }) => Hs(k, T, D), a = ({ senderType: k, senderId: T, roomMessageId: D }) => D && `${k}:${T}:${D.toLowerCase()}`, c = this.getCollaborationRoom(), l = new Map(c.messages.map((k) => [k.messageId, k])), d = new Set(c.messages.map(({ messageId: k }) => k)), h = new Set(c.messages.map(a)), p = new Set(c.messages.map(n)), f = new Set(c.messages.map(i)), g = new Set(
      c.messages.flatMap((k) => {
        if (k.roomMessageId && !k.readOnlySideChat) return [];
        const T = [n(k)];
        return k.readOnlySideChat && T.push(i(k)), T;
      })
    ), I = /* @__PURE__ */ new Map(), v = t.filter((k) => {
      const T = l.get(k.messageId);
      if (T)
        return (T.turnTrace?.state !== k.turnTrace?.state || T.content !== k.content || T.orcaChatId !== k.orcaChatId) && I.set(k.messageId, k), !1;
      const D = a(k), $ = n(k), u = i(k);
      return d.has(k.messageId) || (D ? h.has(D) || g.has($) || g.has(u) : p.has($) || k.readOnlySideChat && f.has(u)) ? !1 : (d.add(k.messageId), h.add(D), p.add($), f.add(u), (!D || k.readOnlySideChat) && (g.add($), k.readOnlySideChat && g.add(u)), !0);
    }), _ = this.getAuthoritativeProject().id, w = this.projectLoadEpoch;
    if (v.length || I.size > 0) {
      const k = this.allocateNextRevision(), T = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((D) => {
        if (D.id !== _) return D;
        const $ = D.collaborationRoom ?? je(
          Je(D.defaultResponderBotId),
          [],
          D.defaultResponderBotId
        ), F = [...I.size > 0 ? $.messages.map((M) => I.get(M.messageId) ?? M) : $.messages, ...v].map((M) => ({
          message: M,
          timestamp: Date.parse(M.createdAtIso) || 0
        }));
        return F.sort((M, L) => M.timestamp - L.timestamp), {
          ...D,
          revision: k,
          updatedAt: T,
          collaborationRoom: { ...$, messages: F.map(({ message: M }) => M) }
        };
      }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const E = () => this.isCurrentProject(_, w) && (o.isCurrent?.() ?? !0);
    for (const { messageId: k, turnTrace: T, readOnlySideChat: D } of t) {
      if (!E()) break;
      if (D || T?.turnId?.startsWith("side_") || !T?.actionExecution?.pendingActions?.some(({ type: L }) => L === "import_local_media")) continue;
      const $ = this.getCollaborationRoom(), u = $.messages.find((L) => L.messageId === k);
      if (!u) continue;
      const F = u.turnTrace?.actionExecution;
      if (!F?.pendingActions?.some(({ type: L }) => L === "import_local_media") || $.executedActionBatchKeys?.includes(F.batchKey)) continue;
      const M = !!o.importMedia && (o.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        u,
        F,
        F.pendingActions,
        M ? o.importMedia : void 0,
        o.prepareMedia,
        !M,
        E
      );
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: n, actions: i, warnings: a } = Ma(e.content);
    if (!i.length && !a.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const c = this.getAuthoritativeProject(), l = si(e.turnTrace.turnId, e.messageId);
    if (this.chatBatchReceipts.get(c.id, l) || c.collaborationRoom?.executedActionBatchKeys?.includes(l)) return !0;
    const d = c.permissionMode === "plan_only", h = d ? i : i.filter((g) => g.type === "propose_ai_generation"), p = {
      batchKey: l,
      appliedCount: 0,
      skippedCount: a.length,
      proposalCount: h.length,
      summaryZh: h.length ? "待确认提案" : "未应用时间轴动作",
      status: h.length ? "proposed" : "skipped",
      warnings: a,
      pendingActions: h
    }, f = { ...e, content: n || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: p } };
    return !d || t ? this.applyChatActions(f, p, i, o, t, d) : (this.commitChatActions(c, f, p), !0);
  }
  async adoptChatActions(e, o, t) {
    const n = this.history.current, i = n.collaborationRoom?.messages.find((c) => c.messageId === e), a = i?.turnTrace?.actionExecution;
    i && a?.pendingActions && qt(a) && this.chatBatchReceipts.get(n.id, a.batchKey) !== "settled" && await this.applyChatActions(i, a, a.pendingActions, o, t);
  }
  async applySinglePendingMedia(e, o, t, n, i, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((K) => K.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((K) => K.requestId === o);
    if (!d || !h || !p) return { succeeded: !1 };
    const { filePath: f, targetTrack: g, startFrame: I, startSec: v, title: _, replaceTrack: w, parentDir: E } = p, k = {
      type: "import_local_media",
      filePath: f,
      targetTrack: g,
      startFrame: I,
      startSec: v,
      title: _,
      ...w !== void 0 ? { replaceTrack: w } : {}
    }, T = async (K, ae) => {
      const N = this.getAuthoritativeProject().collaborationRoom?.messages.find((me) => me.messageId === e) ?? d, C = N.turnTrace?.actionExecution ?? h, H = ae ? await ii([k], i, C.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const le = this.getAuthoritativeProject(), pe = le.collaborationRoom?.messages.find((me) => me.messageId === e) ?? N, he = pe.turnTrace?.actionExecution ?? C, Le = H ? (he.pendingMediaAuthorizations ?? []).filter((me) => me.requestId !== o).concat(H.pending) : he.pendingMediaAuthorizations, we = [...he.pendingActions ?? [], ...H?.ready ?? []], Fe = we.length + (Le?.length ?? 0);
      return this.commitChatActions(le, pe, {
        ...he,
        pendingMediaAuthorizations: Le,
        pendingActions: we,
        proposalCount: Fe,
        status: he.appliedCount > 0 ? "applied" : Fe ? "proposed" : "skipped",
        skippedCount: he.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...he.warnings ?? [], K, ...H?.warnings ?? []])]
      }), { succeeded: !1 };
    }, D = ec(l, p);
    if (D) return await T(D);
    const $ = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!$.ok) return await T($.error, $.refresh);
    const u = this.getAuthoritativeProject(), F = u.collaborationRoom?.messages.find((K) => K.messageId === e) ?? d, M = F.turnTrace?.actionExecution ?? h, L = ri(u, [{ action: k, media: $.media }], o), U = De(L.project);
    if (!L.appliedCount || !U.valid)
      return await T(L.warnings[0] ?? U.issues[0]?.message ?? "无法插入目标轨道。");
    const X = (M.pendingMediaAuthorizations ?? []).filter((K) => K.requestId !== o), Q = (M.pendingActions?.length ?? 0) + X.length;
    let te;
    return this.commitChatActions(L.project, F, {
      ...M,
      pendingMediaAuthorizations: X,
      proposalCount: Q,
      appliedCount: M.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const K = n({ requestId: o, authorizeDirectory: t });
      return K.ok ? !0 : (te = K, !1);
    }), te ? await T(te.error, te.refresh) : { succeeded: !0, parentDir: E };
  }
  async confirmChatMedia(e, o, t, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((I) => I.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((I) => I.requestId === o);
    if (!n || !a || !d || !h || !p) return;
    const f = JSON.stringify([c.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(f)) return;
    this.chatBatchesInFlight.add(f);
    const g = () => this.isCurrentChatSession(c.id, l);
    try {
      const I = await this.applySinglePendingMedia(e, o, t, n, i, a, g);
      if (!I.succeeded || !t || !I.parentDir || !g()) return;
      const v = this.getAuthoritativeProject().collaborationRoom?.messages.find((k) => k.messageId === e)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], _ = (k) => {
        const T = k.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return T.length > 1 ? T.replace(/\/+$/, "") : T;
      }, w = _(I.parentDir), E = v.filter((k) => k.requestId !== o && _(k.parentDir) === w).map((k) => k.requestId);
      for (const k of E) {
        if (!g()) break;
        await this.applySinglePendingMedia(e, k, !1, n, i, a, g);
      }
    } finally {
      this.chatBatchesInFlight.delete(f);
    }
  }
  async confirmAllChatMedia(e, o, t, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((v) => v.messageId === e), h = d?.turnTrace?.actionExecution;
    if (!d || !h) return;
    const p = (h.pendingMediaAuthorizations?.length ?? 0) > 0, f = qt(h);
    if (!p && !f || p && (!t || !i)) return;
    const g = JSON.stringify([c.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(g)) return;
    this.chatBatchesInFlight.add(g);
    const I = () => this.isCurrentChatSession(c.id, l);
    try {
      const v = (h.pendingMediaAuthorizations ?? []).map((E) => E.requestId);
      for (const E of v) {
        if (!I()) break;
        await this.applySinglePendingMedia(e, E, o, t, n, i, I);
      }
      if (!I()) return;
      const _ = this.getAuthoritativeProject().collaborationRoom?.messages.find((E) => E.messageId === e), w = _?.turnTrace?.actionExecution;
      _ && w && w.pendingActions && qt(w) && await this.applyChatActionsUnlocked(_, w, w.pendingActions, a, n, !1, I);
    } finally {
      this.chatBatchesInFlight.delete(g);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const o = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return o !== void 0 && this.canUndoChatActions(o) && this.undo();
  }
  async applyChatActions(e, o, t, n, i, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = JSON.stringify([l.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(d)) return !1;
    this.chatBatchesInFlight.add(d);
    try {
      return await this.applyChatActionsUnlocked(e, o, t, n, i, a, c);
    } finally {
      this.chatBatchesInFlight.delete(d);
    }
  }
  async applyChatActionsUnlocked(e, o, t, n, i, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: h, pending: p, warnings: f } = await ii(t, i, o.batchKey);
    if (!c()) return !1;
    const { edits: g, warnings: I } = a ? { edits: [], warnings: [] } : await Xr(h, n);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const v = this.getAuthoritativeProject(), _ = v.collaborationRoom?.messages.find((u) => u.messageId === e.messageId) ?? e, w = _.turnTrace?.actionExecution ?? o, E = ri(v, g, w.batchKey), k = a ? h : h.filter((u) => u.type === "propose_ai_generation"), T = [...w.pendingMediaAuthorizations ?? [], ...p], D = k.length + T.length, $ = w.appliedCount + E.appliedCount;
    return this.commitChatActions(E.project, _, {
      ...w,
      appliedCount: $,
      proposalCount: D,
      pendingActions: k,
      pendingMediaAuthorizations: T,
      skippedCount: w.skippedCount + f.length + I.length + E.skippedCount,
      warnings: [...w.warnings ?? [], ...f, ...I, ...E.warnings],
      summaryZh: E.appliedCount ? E.summaryZh : $ ? w.summaryZh : D ? "待确认提案" : "未应用时间轴动作",
      status: $ ? "applied" : D ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, o, t, n) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const g = De(e);
      g.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...g.issues.map(({ code: I, message: v }) => `${I}: ${v}`)]
      }, e = i);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = (g, I) => {
      if (g.id !== e.id) return g;
      const v = g.collaborationRoom ?? { ...a, messages: [] }, _ = { ...o, turnTrace: { ...o.turnTrace, actionExecution: I } };
      return {
        ...g,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...v,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...v.executedActionBatchKeys ?? [], t.batchKey])],
          messages: v.messages.some((w) => w.messageId === o.messageId) ? v.messages.map((w) => w.messageId === o.messageId ? _ : w) : [...v.messages, _]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, p = d(i, h), f = lt.parse(d(e, t));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(f), this.history.patchSnapshots((g) => d(g, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => f }, p), this.publishedRevision = c, this.selectedClipId = f.selectedClipId ?? null, this.playhead = { ...f.playhead }, t.status === "applied") {
        const g = Bo(i, f);
        g && this.choreographer.startChoreography(
          g,
          {
            botId: o.senderId,
            displayName: o.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(f), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, o, t) {
    const n = this.getAuthoritativeProject(), i = n.collaborationRoom?.messages.find((p) => p.messageId === e);
    if (!i?.turnTrace) return;
    const a = {
      ...i,
      content: t?.content ?? i.content,
      turnTrace: {
        ...i.turnTrace,
        ...t?.trace,
        state: o,
        toolCalls: t?.toolCalls ?? i.turnTrace.toolCalls.map(
          (p) => o === "interrupted" && p.status === "running" ? { ...p, status: "interrupted" } : p
        )
      }
    };
    if (a.content === i.content && JSON.stringify(a.turnTrace) === JSON.stringify(i.turnTrace)) return;
    const c = Qe.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (p) => {
      const f = p.collaborationRoom;
      return p.id !== n.id || !f?.messages.some((g) => g.messageId === e) ? p : {
        ...p,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...f, messages: f.messages.map((g) => g.messageId === e ? c : g) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(h) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: h }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Je(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = Fo(e.content), i = zt(n), a = i ? je() : this.getCollaborationRoom(t), c = !i && a.roomMode === "local_builtin_studio", l = Ta(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${jo(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, f = Qe.parse({
      messageId: p,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      mentions: [...l.mentions],
      routedToBotIds: c ? [] : [...l.routedToBotIds],
      sourceCarrier: h,
      createdAtIso: d
    });
    if (!i) {
      const M = c ? _a : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: M,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: h,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([f, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: f,
        replyMessage: L,
        routedToBotIds: f.routedToBotIds,
        summaryZh: M
      };
    }
    const g = l.routedToBotIds[0], v = t.find((M) => M.botId === g)?.displayName ?? "分镜导演", _ = Date.now();
    let w, E = "", k = "ovs.timeline.inspect", T = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const M = this.runDemoCostApprovalScenario();
      k = "ovs_plan_execution", T = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${M.proposal.totalEstimatedCostUsd.toFixed(2)}`, E = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${M.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const M = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = l.slashCommand === "/grade" ? M || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? M || "副歌重拍再卡紧一点" : M || "优化当前片段节奏与画面表现", U = this.dispatchNaturalLanguageInstruction(L);
      w = U.patch?.patchId, k = U.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", T = U.summaryZh, E = U.summaryZh;
    }
    const D = Math.max(4, Date.now() - _), $ = `msg_b_${jo(`${p}:${g}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, F = Qe.parse({
      messageId: $,
      senderType: "bot",
      senderId: g,
      senderName: v,
      content: l.isOfflineBuiltin ? `本地预览：${E}` : E,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: h,
      ...w ? { linkedProposalId: w } : {},
      turnTrace: {
        turnId: `turn_${$}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${v}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${v}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${v}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${$}`,
            toolName: k,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: u,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: D,
            status: "succeeded",
            outputSummary: T
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([f, F], t), {
      ok: !0,
      statusCode: 200,
      userMessage: f,
      replyMessage: F,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: E,
      ...w ? { linkedPatchId: w } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Ga(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ha(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextUndoId?.startsWith("chat:"), n = this.history.undo();
    return n ? (this.publishedRevision = o, t ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextRedoId?.startsWith("chat:"), n = this.history.redo();
    return n ? (this.publishedRevision = o, t ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function ci(m, e) {
  let o = !0, t = !1, n;
  const i = async () => {
    if (!(!o || t || document.hidden)) {
      window.clearTimeout(n), t = !0;
      try {
        await m(() => o);
      } catch {
      } finally {
        t = !1, o && (n = window.setTimeout(i, e));
      }
    }
  };
  return i(), window.addEventListener("focus", i), document.addEventListener("visibilitychange", i), () => {
    o = !1, window.clearTimeout(n), window.removeEventListener("focus", i), document.removeEventListener("visibilitychange", i);
  };
}
async function gc(m) {
  const { action: e, options: o, store: t, hostAdapter: n, boundProjectPath: i, bindProject: a } = m;
  let c = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (n?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && n?.bindAndWatchProjectFile && (c = await a(), !c))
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
  if (!c)
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  try {
    const l = o?.repoFullName?.trim(), d = await n.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...l ? { repoFullName: l } : {},
      ...o?.branchName ? { branchName: o.branchName } : {},
      ...o?.commitMessage ? { commitMessage: o.commitMessage } : {},
      ...o?.prTitle ? { prTitle: o.prTitle } : {}
    });
    if (t.setGitHubBinding(d.binding), d.ok) {
      const h = [];
      return d.repoUrl && h.push(d.repoUrl), d.commitSha && h.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && h.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? h.length > 0 && !h.every((f) => d.message.includes(f)) ? `${d.message}（${h.join(" · ")}）` : d.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Qt(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Qt(l)
    };
  }
}
const Vt = 10 * 6e4, fc = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Do = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Ea,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function li({
  store: m,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: n = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: f = "import-group",
  initialProvisioningMode: g = "safe_bridge_guided",
  initialExistingGroups: I,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: _ = null,
  initialDiscoveredBots: w = null,
  initialRoomMessages: E,
  initialVirtualGroupRelayStatus: k = null,
  initialTheme: T = "dark",
  botClockNowMs: D
} = {}) {
  const $ = P.useMemo(
    () => Aa(o),
    [o]
  ), u = P.useMemo(
    () => m ?? new mc(),
    [m]
  ), F = P.useRef(null), [M, L] = P.useState(
    () => u.getSnapshot()
  ), [U, X] = P.useState(t), [Q, te] = P.useState(T), [K, ae] = P.useState(
    a
  ), [Se, N] = P.useState(0), C = $r(F, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: K
  }), [H, le] = P.useState(
    c
  ), [pe, he] = P.useState(
    l
  ), [Le, we] = P.useState(!1), [Fe, me] = P.useState(
    v
  ), [Jt, Xt] = P.useState(
    h
  ), [Ti, Ie] = P.useState(null), [_i, Me] = P.useState("info"), [Ai, Ue] = P.useState(null), [Yt, Wo] = P.useState(
    p
  ), [Ei, Bi] = P.useState(f), [Ne, eo] = P.useState(g), [qo, Qo] = P.useState(() => I ?? []), [wi, Jo] = P.useState(!1), [Ni, Xe] = P.useState(!1), [to, $i] = P.useState(null), ht = P.useRef(0), Te = P.useRef(/* @__PURE__ */ new Set()), [Xo, Tt] = P.useState(
    () => /* @__PURE__ */ new Set()
  ), oo = e?.onProviderNeedsMeCard;
  P.useEffect(() => {
    if (!oo) return;
    const s = oo((r) => {
      u.upsertPendingNeedsMeCard(r);
    });
    return () => {
      s?.();
    };
  }, [oo, u]);
  const Oi = P.useCallback(
    (s) => {
      u.upsertPendingNeedsMeCard(s);
    },
    [u]
  ), Di = P.useCallback(
    (s) => {
      u.removePendingNeedsMeCard(s);
    },
    [u]
  ), _t = (s) => {
    ht.current++, $i(s);
  }, [ji, Ce] = P.useState(null), [Li, _e] = P.useState("info"), [Fi, so] = P.useState(!1), [Ui, io] = P.useState(!1), [Gi, ke] = P.useState(null), [Yo, no] = P.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [es, ts] = P.useState(), Ye = P.useRef(), [Hi, Zi] = P.useState(
    null
  );
  P.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && Zi(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Vi, zi] = P.useState(null), [ao, os] = P.useState({}), [Ki, Wi] = P.useState([]), [ge, qi] = P.useState("local"), [ro, co] = P.useState([]), [Qi, ss] = P.useState(!1), [lo, At] = P.useState([]), [Ji, is] = P.useState(!1), [Ae, uo] = P.useState(null), [Ge, et] = P.useState(null), [mt, tt] = P.useState(null), [Xi, ot] = P.useState(!1), [Yi, Et] = P.useState([]), [en, Bt] = P.useState({}), [tn, ns] = P.useState(!1), [wt, on] = P.useState(!1), [sn, po] = P.useState(!1), [nn, as] = P.useState("soul"), [an, rs] = P.useState(null), [ho, Nt] = P.useState(k), Pe = P.useRef(0), cs = P.useRef(null), fe = P.useRef(/* @__PURE__ */ new Map()), $t = P.useRef(() => {
  });
  P.useEffect(() => {
    const s = cs.current;
    s !== null && (s.projectId !== M.project.id || s.epoch !== M.projectChatEpoch || s.store !== u) && (Pe.current += 1, Nt(null)), cs.current = {
      projectId: M.project.id,
      epoch: M.projectChatEpoch,
      store: u
    };
    const r = fe.current;
    return () => {
      r.clear(), fe.current = /* @__PURE__ */ new Map();
    };
  }, [M.project.id, M.projectChatEpoch, u]);
  const [rn, cn] = P.useState([]), [Y, Ot] = P.useState(
    () => w && w.length > 0 ? w : Je(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [ln, ls] = P.useState(
    void 0
  ), [mo, go] = P.useState(
    n
  ), [gt, Dt] = P.useState(
    i
  ), [dn, un] = P.useState(null), [pn, ds] = P.useState("otio"), [st, hn] = P.useState(!1), [Re, ve] = P.useState(
    d
  ), [mn, gn] = P.useState(50), [He, Ee] = P.useState(null), [ft, Ze] = P.useState(null), [fo, jt] = P.useState(!1), [vo, us] = P.useState(!1), [ps, hs] = P.useState(!1), [fn, bo] = P.useState({}), [ms, gs] = P.useState(), it = P.useRef(!1);
  P.useEffect(() => {
    if (gt) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && us(r);
    }).catch(() => {
      s && us(!1);
    }), () => {
      s = !1;
    };
  }, [e, gt]);
  const [vn, fs] = P.useState(!1), [bn, Z] = P.useState(null), [yn, q] = P.useState(null), [be, Ve] = P.useState(
    _
  ), [vs, $e] = P.useState(!1), [oe, ze] = P.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Sn, In] = P.useState(null), [Cn, nt] = P.useState(null), [kn, Lt] = P.useState(!1), [Pn, Ke] = P.useState(
    null
  );
  P.useEffect(() => (L(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    L(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && ze((b) => b === r ? b : r);
  })), [u]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), b = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && ze(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), nt(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), S = e.onThemeChange((y) => {
      te(y);
    });
    return e.discoverStudioBots && !w ? ($e(!0), e.discoverStudioBots({ activeProjectPath: oe }).then((y) => {
      if (!s) return;
      Ye.current = y.groupBindingSignature;
      const x = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      Ve(y), Ot(x), ls(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: x.filter(Zs).map((R) => R.botId)
      }, !1), u.syncDiscoveredStudioBots(x);
    }).catch(() => {
      s && Ve(Do);
    }).finally(() => {
      s && $e(!1);
    })) : e.probeOrcaHost && !_ && ($e(!0), e.probeOrcaHost().then((y) => {
      s && (Ve(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      s && Ve(Do);
    }).finally(() => {
      s && $e(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (In(y), y.boundProjectPath && ze(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), b?.(), S();
    };
  }, [e, u, _]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && be?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && Wi(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && be?.runtimeReachable ? (ss(!0), e.listInstalledAgentEngines({ environmentId: ge }).then((r) => {
      !s || !Array.isArray(r) || (co(r), r.length > 0 && uo(
        (b) => b && r.some((S) => S.agentId === b) ? b : r.find((S) => S.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && co([]);
    }).finally(() => {
      s && ss(!1);
    })) : be?.runtimeReachable || (co([]), At([])), () => {
      s = !1;
    };
  }, [e, be?.runtimeReachable, ge]), P.useEffect(() => {
    if (!e?.listAgentEngineModels || !be?.runtimeReachable || !Ae) {
      At([]);
      return;
    }
    let s = !0;
    return is(!0), e.listAgentEngineModels({
      environmentId: ge,
      agentId: Ae
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      At(r);
      const b = r.find((S) => S.modelId === Ge) ?? r.find((S) => S.isDefault) ?? r[0];
      b ? (et(b.modelId), tt(
        (S) => S && b.efforts.includes(S) ? S : b.defaultEffort ?? b.efforts[0] ?? null
      )) : (et(null), tt(null));
    }).catch(() => {
      s && At([]);
    }).finally(() => {
      s && is(!1);
    }), () => {
      s = !1;
    };
  }, [e, be?.runtimeReachable, ge, Ae]), P.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const b = r.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), P.useEffect(() => {
    if (typeof window > "u" || C.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', b = (R) => {
      if (!R || typeof HTMLElement > "u" || !(R instanceof HTMLElement)) return !1;
      const O = R.tagName;
      return O === "INPUT" || O === "TEXTAREA" || O === "SELECT" || R.isContentEditable ? !0 : !!R.closest?.('[contenteditable="true"]');
    }, S = (R) => {
      if (!R || typeof Element > "u" || !(R instanceof Element)) return !1;
      if (R.closest?.(s))
        return !0;
      try {
        if (R.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, y = () => {
      if (typeof document > "u") return !1;
      const R = F.current ? [F.current, document] : [document];
      for (const O of R) {
        if (O.querySelector(r))
          return !0;
        try {
          if (O.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, x = (R) => {
      R.key === "Escape" && (R.defaultPrevented || mo || gt || Jt || Yt || H || pe || Le || Fe || b(R.target) || S(R.target) || typeof document < "u" && (b(document.activeElement) || S(document.activeElement)) || y() || (R.preventDefault(), C.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", x, !1), () => window.removeEventListener("keydown", x, !1);
  }, [
    C.expandedZone,
    C.restoreExpandedZone,
    mo,
    gt,
    Jt,
    Yt,
    H,
    pe,
    Le,
    Fe
  ]), P.useEffect(() => {
    if (!fo) return;
    const s = M.project.settings.fps, r = Or(M.project, 15), b = setInterval(() => {
      const S = u.getSnapshot().project.playhead.value, y = S + 2 >= r ? 0 : S + 2;
      u.scrubPlayhead(z(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(b);
  }, [fo, M.project.settings.fps, u]);
  const { project: B } = M, Oe = Rt(B), yo = Oe?.id === ms?.clipId ? Oe?.takes.find((s) => s.id === ms?.takeId) : void 0, Rn = Oe && yo ? { ...Oe, mediaRef: yo.mediaRef } : Oe, bs = B.nodeGraphs.find((s) => s.id === Oe?.nodeGraphId) ?? B.nodeGraphs[0] ?? null, vt = B.pendingBotPatches ?? [], ys = async (s) => {
    if (!(ps || !e?.importMediaFiles)) {
      hs(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || u.getSnapshot().project.id !== B.id) return;
        if (u.importMediaFiles(r)) {
          bo((S) => ({ ...S, ...Object.fromEntries(r.map((y) => [y.filePath, y.playbackUrl])) }));
          const b = Rt(u.getSnapshot().project);
          b && u.scrubPlayhead(b.timelineStart), Z(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        q(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        hs(!1);
      }
    }
  }, Ss = (s, r) => {
    const b = s.takeCandidates ?? [];
    u.addFalTakeCandidates(b, r), bo((S) => ({
      ...S,
      ...Object.fromEntries(b.flatMap((y) => {
        const x = s.playbackUrls?.[y.id];
        return x ? [[y.mediaRef.uri, x]] : [];
      }))
    }));
  }, xn = async (s) => {
    if (!vo || !e?.falRunQueue || it.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    it.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && u.getSnapshot().project.id === s.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), Ss(r, s.durationSec ?? 5)), r;
    } finally {
      it.current = !1;
    }
  }, Mn = async () => {
    if (it.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !vo || !r) {
      const R = await u.executeActivePlanDemo();
      R && Z(`离线演示 · ${R.messageZh}`);
      return;
    }
    const b = B.modelPoolConfig ?? Lo, S = ja(b.customFalEndpoints).filter((R) => R.modality === "video" && b.enabledModelIds.includes(R.modelId));
    it.current = !0;
    const y = [];
    let x = "";
    try {
      Z("正在生成真实候选镜头…");
      const R = await u.executeActivePlanWithFal(async (O, A) => {
        const j = S.find((de) => de.modelId === O.providerId) ?? S.find((de) => de.category === "text-to-video");
        if (!j)
          return x = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: x } };
        const V = Math.min(45, Math.max(2, A?.clipDurationSec ?? 5)), G = A?.params, J = await e.falRunQueue({
          projectId: B.id,
          clipId: O.targetClipIds[0] ?? "new-shot",
          prompt: A?.prompt || O.labelZh,
          endpointIds: [j.modelId],
          durationSec: V,
          resolution: "480p",
          confirmedMaxCostUsd: O.estimatedCostUsd,
          startImageUrl: typeof G?.startImageUrl == "string" ? G.startImageUrl : void 0,
          videoUrl: typeof G?.videoUrl == "string" ? G.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return J.ok ? y.push({ result: J, durationSec: V }) : x = J.messageZh, {
          ledger: J.ledgerEntry,
          result: {
            ok: J.ok,
            actualCostUsd: J.settledCostUsd,
            outputUri: J.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: J.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== B.id) return;
      for (const O of y) Ss(O.result, O.durationSec);
      Z(x || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      q(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      it.current = !1;
    }
  }, We = B.pendingNeedsMeCards ?? [], Is = B.conflictSessions ?? [], Cs = B.conflictAuditLog ?? [], bt = P.useMemo(
    () => Dr(
      B.botPresence,
      M.ephemeralBotPresence
    ),
    [B.botPresence, M.ephemeralBotPresence]
  ), Tn = B.botActions ?? [];
  P.useEffect(() => (u.setCursorsPaused(st), () => {
    u.setCursorsPaused(!0);
  }), [u, st]);
  const [_n, ks] = P.useState(
    () => D ?? Date.now()
  ), So = D ?? _n;
  P.useEffect(() => {
    if (D !== void 0 || st || bt.length === 0) return;
    ks(Date.now());
    const s = setInterval(() => {
      ks(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [D, st, bt]);
  const An = bt.filter(
    (s) => jr(s, So)
  ).length, Io = ft?.patch ?? (He ? vt.find((s) => s.patchId === He) : vt.find((s) => !!s.gradeParams)) ?? null;
  P.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of We)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, We]);
  const Co = P.useMemo(() => {
    const s = B.collaborationRoom ?? je(
      Y,
      E ?? [],
      B.defaultResponderBotId
    );
    return s.messages.length === 0 && E && E.length > 0 ? { ...s, messages: [...E] } : s;
  }, [
    B.collaborationRoom,
    B.defaultResponderBotId,
    Y,
    E
  ]), re = Co.defaultResponderBotId ?? B.defaultResponderBotId ?? Y.find((s) => s.isDefaultLead)?.botId ?? Y[0]?.botId ?? null, En = Y.find((s) => s.botId === re) ?? null, se = P.useMemo(
    () => Y.filter(Zs),
    [Y]
  ), Be = re ?? se[0]?.botId ?? null, at = Be ? en[Be] ?? null : null;
  P.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = B.id;
    return ts(void 0), ci(async (b) => {
      const S = u.getSnapshot().projectLoadEpoch, y = Ye.current, x = ht.current, R = await s({ projectId: r }), O = () => b() && u.isCurrentProject(r, S) && x === ht.current;
      if (O() && !R.stale && !R.error && y === Ye.current) {
        Ye.current = R.bindingSignature, ts(R.groupTitle);
        const A = fe.current;
        for (const j of R.messages) {
          if (j.senderType !== "bot" || !j.content.trim() || j.turnTrace && j.turnTrace.state !== "done") continue;
          const V = j.turnTrace ? `msg_orca_${j.turnTrace.turnId}` : j.messageId, G = A.get(V);
          !G || G.target.botId !== j.senderId || (A.delete(V), u.updateCollaborationMessageTurnState(V, "done", {
            recordHistory: !1,
            content: j.messageId === V ? j.content : `「${G.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => O() && R.bindingSignature === Ye.current
        });
      }
    }, 3e3);
  }, [e, u, B.id, M.projectChatEpoch, to]);
  const Ps = se.length > 0;
  P.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Ps))
      return ci(async (r) => {
        const b = u.getSnapshot().projectLoadEpoch, S = ht.current, y = await s({ projectId: B.id });
        r() && !y.stale && S === ht.current && u.isCurrentProject(B.id, b) && u.setTeamLiveStatus(y.members);
      }, 2e3);
  }, [e, u, B.id, M.projectChatEpoch, Ps, to]), P.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = fe.current;
    let b = !1, S = !1, y, x = 1 / 0;
    const R = () => !b && u.isCurrentChatSession(B.id, M.projectChatEpoch), O = async (V, G, J = !1, de) => {
      if (!R() || de !== void 0 && Pe.current !== de)
        return;
      const { turnTag: qe, botName: ne } = V.target, W = G.status === "working";
      if (G.interimText?.trim() && (V.interimText = G.interimText), G.status === "failed") {
        if (!J && !fc.test(G.error ?? "") && ++V.failures < 3) return;
        V.blocked = !0;
      } else
        V.failures = 0, W && (V.expiresAt = Math.min(V.maxWallClockAt, Date.now() + Vt));
      const ue = G.activitySteps?.length ? G.activitySteps : void 0, ie = ue?.map((xe) => xe.kind === "tool" && xe.state === "running").lastIndexOf(!0) ?? -1, Ct = G.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : ie >= 0 ? `正在运行：${ue?.[ie]?.label}（第 ${ie + 1} 步）` : `正在思考下一步…${ue?.length ? `（已记录 ${ue.length} 步）` : ""}`, Mo = `msg_orca_${qe}`, Ft = {
        recordHistory: !1,
        content: W ? V.interimText : G.status === "done" ? G.replyText || `「${ne}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [V.interimText, `无法获取「${ne}」的回复：${G.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...ue ? { activitySteps: ue } : {},
          thinkingSummary: W ? Ct : void 0,
          agentStatusDetail: G.agentStatusDetail ?? (W ? "thinking" : G.status),
          completedAtMs: W ? void 0 : Date.now()
        },
        toolCalls: G.toolCalls.length ? G.toolCalls.map(({ name: xe, state: Ut }, To) => ({
          callId: `${qe}_${To}`,
          toolName: xe,
          argsPreview: "",
          outputSummary: Ut,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Ut) ? "failed" : /done|success|complete|finish/i.test(Ut) ? "succeeded" : W ? "running" : "interrupted"
        })) : void 0
      };
      if (G.status === "done") {
        const xe = u.getCollaborationRoom().messages.find((To) => To.messageId === Mo);
        (!xe?.turnTrace || await u.receiveChatActionReply({
          ...xe,
          content: Ft.content ?? xe.content,
          turnTrace: { ...xe.turnTrace, ...Ft.trace, state: "done", toolCalls: Ft.toolCalls ?? xe.turnTrace.toolCalls }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (de === void 0 || Pe.current === de) && r.delete(Mo);
      } else u.updateCollaborationMessageTurnState(Mo, W ? "working" : "blocked", Ft);
    }, A = (V) => {
      if (!R() || S || ![...r.values()].some((J) => !J.blocked)) return;
      const G = Date.now() + V;
      G >= x || (clearTimeout(y), x = G, y = setTimeout(() => {
        x = 1 / 0, j();
      }, V));
    }, j = async () => {
      if (!(S || !R())) {
        S = !0;
        try {
          const V = [...r.values()].filter((J) => J.blocked ? !1 : Date.now() < J.expiresAt ? !0 : (O(J, { ...J.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), G = (J) => r.has(`msg_orca_${J.turnTag}`);
          for (let J = 0; J < V.length && R(); J += 5) {
            const de = V.slice(J, J + 5).filter(({ target: W }) => G(W));
            if (!de.length) continue;
            const qe = Pe.current, ne = await s.call(e, { targets: de.map(({ target: W }) => W) }).catch((W) => ({
              ok: !1,
              error: W instanceof Error ? W.message : String(W)
            }));
            if (!R() || Pe.current !== qe) return;
            for (const W of de) {
              if (!G(W.target) || Pe.current !== qe) continue;
              const ue = ne.ok ? ne.replies.find((ie) => ie.requestId === W.target.requestId && ie.botId === W.target.botId) : void 0;
              await O(
                W,
                ue ?? {
                  ...W.target,
                  status: "failed",
                  toolCalls: [],
                  error: ne.ok ? "Orca 未返回对应回执。" : ne.error
                },
                !ne.ok && "stale" in ne && ne.stale,
                qe
              );
            }
            if (ne.ok && R() && Pe.current === qe && (ne.relayStatus && Nt(ne.relayStatus), ne.relayedTargets?.length)) {
              const W = Date.now(), ue = [];
              for (const ie of ne.relayedTargets) {
                const Ct = `msg_orca_${ie.turnTag}`;
                r.has(Ct) || (r.set(Ct, {
                  target: ie,
                  expiresAt: W + Vt,
                  maxWallClockAt: W + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), ue.push({
                  messageId: Ct,
                  senderType: "bot",
                  senderId: ie.botId,
                  senderName: ie.botName,
                  content: `已接力发送给「${ie.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [ie.botId],
                  sourceCarrier: o,
                  turnTrace: {
                    turnId: ie.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: ie.chatId,
                    startedAtMs: W,
                    ...ie.environment ? { orcaChatEnvironment: ie.environment } : {}
                  },
                  createdAtIso: new Date(W).toISOString()
                }));
              }
              ue.length > 0 && (u.appendCollaborationMessages(ue, Y, !1), A(500));
            }
          }
        } finally {
          S = !1, A(1e3);
        }
      }
    };
    return $t.current = A, A(500), () => {
      b = !0, clearTimeout(y), $t.current = () => {
      };
    };
  }, [e, B.id, M.projectChatEpoch, u]);
  const Bn = P.useMemo(
    () => Ba({
      roomMode: se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!be?.runtimeReachable,
      linkedBotCount: se.length
    }),
    [se.length, be?.runtimeReachable]
  );
  P.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: oe,
      activeProjectRevision: B.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: re,
      linkedStudioBots: se.map((s) => s.botId),
      permissionMode: B.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: We.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    oe,
    B.revision,
    o,
    re,
    se,
    B.permissionMode,
    We
  ]);
  const rt = () => {
    if (e?.discoverStudioBots) {
      $e(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: oe
      }).then((s) => {
        Ye.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Ve(s), Ot(r), ls(s?.probeDurationMs), u.syncDiscoveredStudioBots(r), Ie(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        $e(!1);
      });
      return;
    }
    Ro();
  }, wn = (s, r, b) => {
    const y = Y.find((x) => x.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: oe,
        action: r,
        attachVideoStudioMcp: b
      }).then((x) => {
        Ue(null), Me(x.ok ? "success" : "error"), Ie(x.messageZh), x.ok && rt();
      });
      return;
    }
    Ot(
      (x) => x.map((R) => {
        if (R.botId !== s) return R;
        const O = r === "bind", A = O && (R.signals.hasVideoStudioMcp || !!b);
        return {
          ...R,
          linkState: O ? A ? "linked_ready" : "needs_mcp_setup" : R.signals.hasVideoStudioMcp || R.signals.installedOvsSkills.length > 0 || R.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...R.signals,
            hasVideoStudioMcp: A,
            explicitProjectBinding: O
          }
        };
      })
    ), Ue(null), Me("success"), Ie(
      r === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, Rs = () => {
    const s = Y.filter(
      (x) => x.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((x) => x.linkState !== "unrelated_hidden"), b = s.filter((x) => x.linkState === "unrelated_hidden"), S = (x) => ({
      botId: x.botId,
      displayName: x.displayName,
      agent: x.agent,
      specialtySummary: x.specialtySummary,
      hasVideoStudioMcp: x.signals.hasVideoStudioMcp,
      installedOvsSkills: [...x.signals.installedOvsSkills],
      soulCapabilityTag: x.signals.soulCapabilityTag,
      paused: x.paused,
      linkState: x.linkState,
      ...x.hostLabel !== void 0 ? { hostLabel: x.hostLabel } : {},
      ...x.isRemoteHost !== void 0 ? { isRemoteHost: x.isRemoteHost } : {},
      ...x.server !== void 0 ? { server: x.server } : {}
    }), y = [];
    return r.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Ne,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(S)
    }), b.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Ne,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(S)
    }), y;
  }, xs = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Jo(!0), ke(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Ne),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        eo(s), Qo(
          r.length > 0 ? r : Rs()
        );
      }).catch((s) => {
        ke(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Jo(!1);
      });
      return;
    }
    I || Qo(Rs());
  }, ko = (s) => {
    Bi(s), ke(null), Ce(null), Wo(!0), xs();
  }, Nn = (s) => {
    if (ke(null), e?.importOrcaGroupToProject) {
      Xe(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: oe
      }).then((A) => {
        _t(A), no(A.groupName), _e("success"), Ce(
          A.messageZh ?? `已成功接入并绑定团队「${A.groupName}」。`
        ), A.defaultResponderBotId && u.setDefaultResponderBotId(A.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: A.linkedBotIds
        }), rt();
      }).catch((A) => {
        ke(
          A instanceof Error ? A.message : "接入团队失败"
        );
      }).finally(() => {
        Xe(!1);
      });
      return;
    }
    const r = qo.find((A) => A.groupId === s.groupId), b = [
      ...r?.members ?? [],
      ...Y.filter((A) => A.origin === "orca_real_bot").map((A) => ({
        botId: A.botId,
        displayName: A.displayName,
        agent: A.agent,
        specialtySummary: A.specialtySummary,
        hasVideoStudioMcp: A.signals.hasVideoStudioMcp,
        installedOvsSkills: [...A.signals.installedOvsSkills],
        soulCapabilityTag: A.signals.soulCapabilityTag,
        paused: A.paused,
        linkState: A.linkState,
        ...A.hostLabel !== void 0 ? { hostLabel: A.hostLabel } : {},
        ...A.isRemoteHost !== void 0 ? { isRemoteHost: A.isRemoteHost } : {},
        ...A.server !== void 0 ? { server: A.server } : {}
      }))
    ], S = new Map(b.map((A) => [A.botId, A])), y = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((A) => S.get(A)).filter((A) => !!A) : r?.members ?? [];
    if (y.length === 0) {
      ke("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const x = y.find((A) => A.botId === s.defaultResponderBotId) ?? y[0], R = s.groupName ?? r?.name ?? "Orca 协作群", O = y.map((A) => A.displayName);
    no(R), x && u.setDefaultResponderBotId(x.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((A) => A.botId)
    }), _t({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Ne,
      groupName: R,
      linkedBotIds: y.map((A) => A.botId),
      defaultResponderBotId: x?.botId ?? null,
      memberStatuses: y.map((A, j) => ({
        roleKey: `group-member-${j + 1}`,
        requestedName: A.displayName,
        displayName: A.displayName,
        botId: A.botId,
        state: A.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: A.botId === x?.botId,
        hasVideoStudioMcp: A.hasVideoStudioMcp
      })),
      ...Ne === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Vs(
          R,
          O,
          oe
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${y.length} 位成员：${O.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    }), _e("success"), Ce(
      `已接入团队「${R}」（共 ${y.length} 位成员：${O.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    );
  }, Ms = async (s) => {
    _t(s), eo(s.modeUsed), no(s.groupName);
    const r = s.linkedBotIds.length, b = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || b) {
      so(!1), _e("success"), Ce(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && rt();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await ct(S) : !1) ? (so(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (_e("info"), Ce(
      s.targetHintZh ?? s.messageZh ?? Gt
    )) : (_e("warning"), Ce(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (_e("info"), Ce(
      s.targetHintZh ?? s.messageZh ?? Gt
    ))) : (so(!0), _e("warning"), Ce(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && rt();
  }, $n = (s) => {
    if (ke(null), e?.provisionTeamFromTemplate) {
      Xe(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: oe
      }).then((j) => Ms(j)).catch((j) => {
        ke(
          j instanceof Error ? j.message : "生成建队指令失败"
        );
      }).finally(() => {
        Xe(!1);
      });
      return;
    }
    const r = $a(s.templateId);
    if (!r) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((j) => s.selectedRoleKeys.includes(j.roleKey)) : r.members, S = s.groupName?.trim() || r.defaultGroupName, y = b.map((j, V) => {
      const G = s.memberNameOverrides?.[j.roleKey]?.trim() || j.defaultName;
      return {
        roleKey: j.roleKey,
        requestedName: G,
        displayName: G,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? j.roleKey === s.defaultLeadRoleKey : V === 0,
        hasVideoStudioMcp: !1
      };
    }), x = b.map((j, V) => ({
      name: s.memberNameOverrides?.[j.roleKey]?.trim() || j.defaultName,
      purpose: j.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? j.roleKey === s.defaultLeadRoleKey : V === 0
    })), R = Oa({
      groupName: S,
      members: x,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), O = x.map(
      (j) => Da({
        name: j.name,
        purpose: j.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), A = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: Gt,
      offerCommands: O,
      modeUsed: Ne,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...Ne === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Vs(
          S,
          y.map((j) => j.displayName),
          oe
        )
      } : {},
      messageZh: Gt
    };
    Ms(A);
  }, On = (s) => {
    if (ke(null), e?.refreshTemplateProvisioningStatus) {
      Xe(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: oe
      }).then((r) => {
        _t(r), eo(r.modeUsed);
        const b = r.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        _e(b > 0 ? "success" : "info"), Ce(
          r.messageZh ?? `已刷新：当前已就绪 ${b} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && rt();
      }).catch((r) => {
        ke(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Xe(!1);
      });
      return;
    }
    _e("info"), Ce(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Dn = (s, r) => {
    const b = async (S) => {
      if (!S.ok) {
        Ue(S.botPromptText || null), Me("error"), Ie(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        io(!1), Ue(null), Me("success"), Ie(S.messageZh);
        return;
      }
      if (Ue(S.botPromptText), !await ct(S.botPromptText)) {
        io(!0), Me("warning"), Ie(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (io(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Me("warning"), Ie(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Me("info"), Ie(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((S) => b(S)).catch((S) => {
        Ue(null), Me("error"), Ie(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = wa({ name: s, purpose: r }), y = Na(s);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: y,
        messageZh: y
      });
    } catch (S) {
      Ue(null), Me("error"), Ie(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Ts = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: se.map((b) => b.botId)
    }), Ot(
      (b) => b.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const r = Y.find((b) => b.botId === s);
    Z(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Po = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: oe ?? B.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        r = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      r = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return zi(r), r;
  }, _s = (s, r) => {
    if (!wt || Fo(s) || r && r.length > 0) return !1;
    const b = [
      ...Y,
      ...Je(re)
    ].flatMap(
      (S) => [S.botId, S.displayName, S.displayName.replace(/\s+/g, ""), S.alias, S.mentionHandle].filter((y) => !!y).map((y) => y.trim().replace(/^@/, "").toLowerCase())
    );
    return La(s, b).length === 0;
  }, As = U === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", yt = async (s, r) => {
    if (_s(r.content, r.explicitMentions)) {
      q(As);
      return;
    }
    const b = fe.current, S = () => fe.current === b && u.isCurrentChatSession(B.id, M.projectChatEpoch);
    if (!S()) return;
    os(({ [s]: x, ...R }) => R);
    let y;
    try {
      const x = B.tracks.flatMap((A) => A.clips), R = r.rotateOnModelChange ?? Xi, O = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        ...ge && !r.environmentId ? { environmentId: ge } : {},
        ...at && !R && !r.preferredSessionId && Be ? {
          preferredSessionId: at,
          preferredSessionBotId: Be
        } : {},
        ...Ae && !r.agentId ? { agentId: Ae } : {},
        ...Ge && !r.modelId ? { modelId: Ge } : {},
        ...mt && !r.effort ? { effort: mt } : {},
        ...R ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: B.name.slice(0, 256),
          width: B.settings.width,
          height: B.settings.height,
          fps: B.settings.fps,
          clipCount: x.length,
          durationSec: x.reduce((A, j) => Math.max(
            A,
            pt(j.timelineStart) + pt(j.sourceRange.duration)
          ), 0),
          defaultResponderBotId: wt ? void 0 : re ?? void 0,
          liveProject: B
        }
      });
      if (!S()) return;
      if (R && O?.ok && ot(!1), O?.dispatchedTargets?.length) {
        const A = Date.now();
        Bt((j) => {
          const V = { ...j };
          for (const G of O.dispatchedTargets)
            G.botId && G.chatId && (V[G.botId] = G.chatId);
          return V;
        });
        for (const j of O.dispatchedTargets)
          b.set(`msg_orca_${j.turnTag}`, {
            target: j,
            expiresAt: A + Vt,
            maxWallClockAt: A + 60 * 6e4,
            failures: 0,
            blocked: !1
          });
        u.appendCollaborationMessages(O.dispatchedTargets.map((j) => ({
          messageId: `msg_orca_${j.turnTag}`,
          senderType: "bot",
          senderId: j.botId,
          senderName: j.botName,
          content: `已发送给「${j.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [j.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: j.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: j.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: j.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), Y, !1), $t.current(500);
      }
      O?.failedTargets?.length ? y = {
        error: O.error || O.messageZh,
        errorCode: O.errorCode,
        recoverableActions: O.recoverableActions,
        botIds: O.failedTargets.map(({ botId: A }) => A)
      } : !O?.ok || !O.messageId ? y = {
        error: O?.error ?? O?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: O?.errorCode,
        recoverableActions: O?.recoverableActions
      } : O.dispatchedTargets?.length || (y = { messageId: O.messageId });
    } catch (x) {
      y = { error: x instanceof Error ? x.message : String(x), botIds: r.explicitMentions };
    }
    if (y && S()) {
      const x = y;
      os((R) => ({ ...R, [s]: x }));
    }
  }, jn = async () => {
    Pe.current += 1;
    const s = Pe.current;
    for (const [r] of fe.current)
      u.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (fe.current.clear(), Nt(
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
        ...ho?.activeChainId ? { rootUserMessageId: ho.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Pe.current === s && u.isCurrentChatSession(B.id, M.projectChatEpoch) && Nt(r.relayStatus);
    }
    Z("已停止团队协作，后续接力已取消。");
  }, Es = P.useRef(/* @__PURE__ */ new Set()), Bs = B.name && B.name.trim() && B.name.trim() !== "未命名工程" ? B.name.trim().toLowerCase().slice(0, 48) : "commercial-video", St = async (s) => {
    q(null);
    const r = Fo(s.content);
    if (r === "/handoff-orca") {
      await Po();
      return;
    }
    if (_s(s.content)) {
      q(As);
      return;
    }
    const b = `${B.id}:${M.projectChatEpoch}`, S = B.tracks.every((O) => O.clips.length === 0), y = Co.messages.length > 0;
    let x = s.content;
    if (!zt(r) && S && !y && !Es.current.has(b) && (Es.current.add(b), e?.manageAestheticSim))
      try {
        const O = await e.manageAestheticSim({
          action: "query",
          scopeTag: Bs,
          limit: 5
        });
        if (!u.isCurrentChatSession(B.id, M.projectChatEpoch))
          return;
        if (O.ok && O.rules.length > 0) {
          const A = er(O.rules);
          A && !x.includes("[OVS-Aesthetic-SIM]") && (x = `${A}

${x}`);
        }
      } catch {
      }
    if (!zt(r) && se.length > 0) {
      const O = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: O,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], Y, !1), await yt(O, { ...s, content: x });
      return;
    }
    const R = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Je(re)
    );
    if (!R.ok) {
      q(R.messageZh);
      return;
    }
    zt(r) && Z(R.summaryZh), R.linkedPatchId && Ee(R.linkedPatchId);
  }, Ro = () => {
    if (!e?.probeOrcaHost) {
      Ve(Do);
      return;
    }
    $e(!0), e.probeOrcaHost().then((s) => {
      Ve(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      $e(!1);
    });
  }, ws = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Ro();
    });
  }, xo = async () => {
    const s = oe ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (ze(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), nt(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((b) => {
        u.setGitHubBinding(b);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, Ln = async () => {
    Lt(!0), Ke(null);
    try {
      const s = await xo();
      if (!s)
        return Ke(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return Ke(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Ke(Qt(s)), null;
    } finally {
      Lt(!1);
    }
  }, Ns = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), ze(s.filePath), nt(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, $s = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, oe, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== oe && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), ze(r.filePath), nt(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, Fn = (s) => {
    fs(!0), q(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const b = (/* @__PURE__ */ new Date()).toISOString(), S = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: ye["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: b
      };
      u.appendCollaborationMessages([S], Y), Z(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && Ee(r.patchIds[0]);
    }).finally(() => {
      fs(!1);
    });
  }, Un = (s, r) => {
    Lt(!0), Ke(null), gc({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: oe,
      bindProject: xo
    }).then((b) => {
      Ke(b.statusMessage);
    }).catch((b) => {
      Ke(Qt(b));
    }).finally(() => {
      Lt(!1);
    });
  }, Os = (s) => {
    q(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      q(r.error ?? "采纳提案失败");
      return;
    }
    He === s && Ee(null), Z("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, It = async (s, r, b) => {
    if (!Te.current.has(s.decisionId)) {
      if (q(null), s.providerBudgetRequest) {
        const S = s.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const y = e?.rejectUniversalProviderBudget;
          Te.current.add(s.decisionId), Tt(new Set(Te.current));
          try {
            y && await Promise.resolve(y({ decisionId: s.decisionId })).catch(
              () => {
              }
            );
          } finally {
            Te.current.delete(s.decisionId), Tt(new Set(Te.current)), u.removePendingNeedsMeCard(s.decisionId), Z(
              U === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const y = r.payload?.maxBudgetCeilingUsd, x = typeof y == "number" && Number.isFinite(y) && y > 0 ? y : S.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            q(
              U === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          Te.current.add(s.decisionId), Tt(new Set(Te.current));
          try {
            const R = await e.approveUniversalProviderBudget({
              projectId: S.projectId,
              providerId: S.providerId,
              modelId: S.modelId,
              inputSha256: S.inputSha256,
              maxBudgetCeilingUsd: x,
              decisionId: s.decisionId
            });
            if (!R.ok) {
              q(R.messageZh);
              return;
            }
            u.removePendingNeedsMeCard(s.decisionId), Z(
              U === "zh-CN" ? `已授权 ${S.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${S.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const O = se.find((j) => j.botId === re) ?? se[0], A = wt && O ? `@${O.displayName} ` : "";
            St({
              content: `${A}已批准 ${S.modelId} 单次预算上限 $${R.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${R.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (R) {
            q(
              R instanceof Error ? R.message : U === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            Te.current.delete(s.decisionId), Tt(new Set(Te.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && s.conflictId) {
        const S = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, y = u.resolveConflict({
          conflictId: s.conflictId,
          executionMode: "manual_apply",
          expectedRevision: u.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: S
        });
        y.ok ? (Ze(null), Z(
          `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : q(y.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const S = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (S) {
          if (r.actionType === "cancel")
            u.rejectTimelineEditProposal(S), Z("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            const x = u.applyTimelineEditProposal(S, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: s.decisionId
            });
            x.ok ? Z("已应用时间线提案，可随时按 Cmd+Z 撤销。") : q(x.messageZh);
          } else {
            const x = u.applyTimelineEditProposal(S, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            x.ok ? Z("已应用时间线提案，可随时按 Cmd+Z 撤销。") : q(x.messageZh);
          }
          return;
        }
        const y = u.getSnapshot().activeExecutionPlan;
        if (y && (!s.planId || y.planId === s.planId)) {
          const x = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, R = u.approveExecutionPlan({
            plan: y,
            action: r.actionType,
            ...b ? { stepOverrides: b } : {},
            ...x !== void 0 ? { raisedRunCostCapUsd: x } : {}
          });
          if (!R.ok) {
            q(R.messageZh);
            return;
          }
          if (R.cancelled) {
            Z(R.messageZh);
            return;
          }
          Mn();
          return;
        }
        if (r.payload?.redoBots) {
          u.dismissNeedsMeCard(s.decisionId), Z("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        u.dismissNeedsMeCard(s.decisionId), Z("已按你的选择处理待决策项。");
      }
    }
  }, Ds = (s, r) => {
    const b = r.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const y = s.options.find((x) => x.actionType === "downgrade_local");
      if (y) {
        It(s, y);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const y = s.options.find((x) => x.actionType === "cancel");
      if (y) {
        It(s, y);
        return;
      }
    }
    const S = s.options.find((y) => y.recommended) ?? s.options[0];
    S && (It(s, S), Z(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, js = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      q(r.messageZh);
      return;
    }
    q(null), Z(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Gn = async (s, r) => {
    let b = r?.overlayAssets;
    if (s === "local-render" && !b && e?.captureOverlayAssets) {
      const y = u.getSnapshot().project, x = u.exportProvider.createDefaultLocalRenderSpec(y, r?.localRender);
      b = await e.captureOverlayAssets(y, x, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(s, { ...r, overlayAssets: b });
    const S = u.getSnapshot().lastExportPreview;
    if (e && S) {
      const y = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${S.fileName}.txt` : S.fileName,
        mimeType: S.mimeType,
        ...y ? { bytes: y.encode(S.content) } : {}
      });
    }
  }, ct = async (s) => {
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
  return /* @__PURE__ */ ee.jsxs(
    "div",
    {
      ref: F,
      className: `workbench-root aio-workbench-root ${$.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: C.layoutStyle,
      "data-theme": Q,
      "data-locale": U,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String($.embedBotChat),
      "data-resizing": String(C.isResizing),
      "data-expanded-zone": C.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ ee.jsx(
          Lr,
          {
            projectName: B.name,
            locale: U,
            carrierMode: o,
            linkedGroupLabel: Yo ?? (se.length > 0 ? `Orca 协作群 · ${se.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: En?.displayName ?? null,
            splitCompareOpen: Re,
            pluginProposalsOpen: Fe,
            orcaConnection: B.orcaConnection,
            orcaHostProbe: be,
            activeBotCount: An,
            pendingProposalCount: vt.length,
            pendingNeedsMeCount: We.length,
            githubBinding: B.githubBinding,
            orcaPopoverOpen: H,
            githubPopoverOpen: pe,
            systemPopoverOpen: Le,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              we(!1), me(!1), le((s) => !s);
            },
            onToggleGitHubPopover: () => {
              we(!1), me(!1), he((s) => !s);
            },
            onToggleSplitCompare: () => ve((s) => !s),
            onTogglePluginProposals: () => {
              we(!1), me((s) => !s);
            },
            onOpenExportModal: () => {
              ds("otio"), go(!0);
            },
            onToggleLocale: () => X((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              le(!1), he(!1), me(!1), we((s) => !s);
            }
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ ee.jsx(
          Za,
          {
            open: Fe,
            locale: U,
            pendingPatches: vt,
            pendingNeedsMeCards: We,
            activeExecutionPlan: M.activeExecutionPlan,
            conflictSessions: Is,
            autoApprovePolicy: B.autoApprovePolicy,
            conflictAuditLog: Cs,
            rolledBackAuditIds: B.rolledBackAuditIds ?? [],
            activeComparePatchId: Re ? Io?.patchId ?? null : null,
            activeCompareCandidateId: Re ? ft?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Xo,
            onClose: () => me(!1),
            onAcceptPatch: Os,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), He === s && Ee(null);
            },
            onToggleComparePatch: (s) => {
              Ze(null), Re && He === s ? ve(!1) : (Ee(s), ve(!0));
            },
            onSelectNeedsMeOption: It,
            onFreeformNeedsMeReply: Ds,
            onToggleSplitCompareCandidate: (s, r) => {
              Re && ft?.candidateId === s ? (ve(!1), Ze(null)) : (Ee(null), Ze({ candidateId: s, patch: r }), ve(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: js
          }
        ),
        /* @__PURE__ */ ee.jsx(
          Va,
          {
            open: H,
            locale: U,
            projectName: B.name,
            orcaHostProbe: be,
            orcaConnection: B.orcaConnection,
            orcaGroupTitle: es,
            discoveredBots: Y,
            boundProjectPath: oe,
            probing: vs,
            onClose: () => le(!1),
            onRecheckHost: Ro,
            onOpenOrcaApp: Po,
            onImportTeam: () => {
              le(!1), ko("import-group");
            },
            onBindAndWatchProject: xo,
            onCopyText: ct
          }
        ),
        /* @__PURE__ */ ee.jsx(
          za,
          {
            open: pe,
            locale: U,
            githubBinding: B.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(oe) ? null : oe,
            busy: kn,
            statusMessage: Pn,
            onClose: () => he(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Ln : void 0,
            onRunAction: Un
          }
        ),
        /* @__PURE__ */ ee.jsx(
          Ka,
          {
            open: Le,
            locale: U,
            revision: B.revision,
            invariantsValid: M.invariants.valid,
            boundProjectPath: oe,
            diagnostics: Sn,
            statusNote: Cn,
            onClose: () => we(!1),
            onOpenProjectFile: e?.openProjectFile ? Ns : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                jt(!1), gs(void 0), bo({}), ve(!1), Z(null), q(null), ze(s.orcaConnection?.boundProjectPath ?? null), nt("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                nt(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => $s() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => $s(!0) : void 0,
            onOpenModelSettings: () => Dt(!0)
          }
        ),
        /* @__PURE__ */ ee.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ ee.jsx(
                Fr,
                {
                  canUndoChatActions: (s) => u.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    u.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    u.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, r, b) => {
                    u.confirmChatMedia(
                      s,
                      r,
                      b,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  onConfirmAllChatMedia: (s, r) => {
                    u.confirmAllChatMedia(
                      s,
                      r,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia,
                      e?.importActionLocalMedia
                    );
                  },
                  teamLiveStatus: M.teamLiveStatus,
                  locale: U,
                  demoBusy: vn,
                  demoStatusMessage: bn,
                  pendingPatches: vt,
                  takeProposals: M.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: Re ? Io?.patchId ?? null : null,
                  activeCompareCandidateId: Re ? ft?.candidateId ?? null : null,
                  guardrailMessage: yn,
                  permissionMode: B.permissionMode,
                  budgetGuard: B.budgetGuard,
                  costLedger: B.costLedger,
                  activeExecutionPlan: M.activeExecutionPlan,
                  pendingNeedsMeCards: We,
                  conflictSessions: Is,
                  autoApprovePolicy: B.autoApprovePolicy,
                  conflictAuditLog: Cs,
                  rolledBackAuditIds: B.rolledBackAuditIds,
                  roomTitle: Yo,
                  orcaGroupTitle: es,
                  roomMode: se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!be?.runtimeReachable,
                  discoveredBots: Y,
                  defaultResponderBotId: re,
                  roomMessages: Co.messages,
                  harnessManifest: Bn,
                  continueInOrcaNote: Vi,
                  orcaDispatchFeedback: ao,
                  projectName: B.name,
                  environments: Ki,
                  activeEnvironmentId: ge,
                  onSelectEnvironment: (s) => {
                    qi(s), et(null), tt(null);
                  },
                  installedEngines: ro,
                  loadingEngines: Qi,
                  engineModels: lo,
                  loadingModels: Ji,
                  selectedAgentId: Ae,
                  selectedModelId: Ge,
                  selectedEffort: mt,
                  onSelectEngine: (s) => {
                    uo(s), et(null), tt(null), at && ot(!0);
                  },
                  onSelectModel: (s, r) => {
                    et(s), r && tt(r), at && ot(!0);
                  },
                  onSelectEffort: (s) => {
                    tt(s), at && ot(!0);
                  },
                  memberSessions: Yi,
                  activeSessionId: at,
                  loadingSessions: tn,
                  onOpenSessionsPopover: () => {
                    const s = re ?? se[0]?.botId;
                    !s || !e?.listMemberSessions || (ns(!0), e.listMemberSessions({ environmentId: ge, memberId: s }).then((r) => Et(r)).catch(() => Et([])).finally(() => ns(!1)));
                  },
                  onSelectSession: (s) => {
                    Be && Bt((r) => ({
                      ...r,
                      [Be]: s
                    })), ot(!1);
                  },
                  onCreateNewSession: () => {
                    const s = Be;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: ge,
                      memberId: s,
                      ...Ae ? { agentId: Ae } : {},
                      ...Ge ? { modelId: Ge } : {},
                      ...mt ? { effort: mt } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (Bt((b) => ({
                        ...b,
                        [s]: r.session.sessionId
                      })), Et((b) => [r.session, ...b]), ot(!1), Z(`已为成员开启新对话：${r.session.title}`)) : q(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: ge,
                      sessionId: s,
                      title: r
                    }).then((b) => {
                      b.ok && Et(
                        (S) => S.map((y) => y.sessionId === s ? { ...y, title: b.title } : y)
                      );
                    });
                  },
                  mentionOnlyMode: wt,
                  onToggleMentionOnlyMode: (s) => on(s),
                  onSteerNowMessage: (s) => {
                    St({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return Z(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const b = ao[s.messageId], S = b && "error" in b ? b.botIds : void 0;
                    if (r.kind === "cold_launch")
                      Bt((y) => {
                        const x = { ...y };
                        for (const R of S ?? (Be ? [Be] : []))
                          delete x[R];
                        return x;
                      }), yt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const y = lo.find((R) => R.modelId !== Ge) ?? lo[0], x = ro.find((R) => R.agentId !== Ae) ?? ro[0];
                      y && et(y.modelId), x && uo(x.agentId), yt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        agentId: r.agentId ?? x?.agentId,
                        modelId: r.modelId ?? y?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      yt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    rs(s ?? re ?? null), as(r ?? "soul"), po(!0);
                  },
                  queuedFollowUps: rn,
                  nativeFollowUp: se.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Ts,
                  onOpenManageBotsDrawer: () => Xt(!0),
                  onOpenImportOrcaGroupWizard: () => ko("import-group"),
                  onOpenCreateTeamTemplateWizard: () => ko("create-template"),
                  onContinueInOrca: Po,
                  canRetryOrcaReply: (s) => !!fe.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = fe.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const b = Date.now();
                    r.expiresAt = b + Vt, r.maxWallClockAt = Math.max(r.maxWallClockAt, b + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), $t.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = ao[s.messageId];
                    r && "error" in r && yt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: St,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Xo,
                  onUpsertNeedsMeCard: Oi,
                  onDismissNeedsMeCard: Di,
                  onInterruptTurn: (s) => {
                    const r = fe.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), Z(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    cn((r) => [...r, s]), Z(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Fn,
                  onSendInstruction: (s) => void St({ content: s }),
                  defaultAestheticScopeTag: Bs,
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
                    }), !r.ok) || await St({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), r;
                  },
                  onDirectExportFromAesthetic: () => {
                    ds("local-render"), go(!0);
                  },
                  onAcceptPatch: Os,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), He === s && Ee(null);
                  },
                  onToggleComparePatch: (s) => {
                    Ze(null), Re && He === s ? ve(!1) : (Ee(s), ve(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), Z({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const b = B.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(b, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: S
                    }), Z(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${S.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    q(null);
                    const s = u.runDemoCostApprovalScenario();
                    Z(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    q(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    Z(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    q(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && Z(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: It,
                  onFreeformNeedsMeReply: Ds,
                  onToggleSplitCompareCandidate: (s, r) => {
                    Re && ft?.candidateId === s ? (ve(!1), Ze(null)) : (Ee(null), Ze({ candidateId: s, patch: r }), ve(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: js,
                  shotRoutingPreview: dn,
                  onOpenModelSettings: () => Dt(!0),
                  virtualGroupRelayStatus: ho,
                  onStopTeamCollaboration: () => {
                    jn();
                  },
                  onTriggerShotRoutingPreview: () => {
                    q(null);
                    const s = u.previewShotModelRouting(!0);
                    un(s);
                    const r = s.filter(
                      (S) => S.chosenChannel === "local_motion_graphic_ae"
                    ).length, b = s.reduce(
                      (S, y) => S + y.estimatedCostUsd,
                      0
                    );
                    Z(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${s.some((S) => S.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              $.embedBotChat && C.expandedZone === "none" && /* @__PURE__ */ ee.jsx(
                No,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: U === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: C.leftHubWidth,
                  min: C.bounds.leftMin,
                  max: C.bounds.leftMax,
                  onResizeStart: () => C.setIsResizing(!0),
                  onResize: C.setLeftHubWidth,
                  onResizeEnd: () => C.setIsResizing(!1),
                  onReset: C.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ ee.jsx(
                Ur,
                {
                  locale: U,
                  embedBotChat: $.embedBotChat,
                  project: B,
                  activeClip: Rn,
                  auditioning: !!yo,
                  activeGraph: bs,
                  playbackUrls: fn,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: oe,
                  luts: B.luts,
                  playhead: B.playhead,
                  isPlaying: fo,
                  canUndo: M.canUndo,
                  canRedo: M.canRedo,
                  cursorsHidden: st,
                  splitCompareOpen: Re,
                  splitPositionPct: mn,
                  comparePatch: Io,
                  isExpanded: C.expandedZone === "preview",
                  onToggleExpand: C.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void ys(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Ns : void 0,
                  onGenerateFirstShot: () => {
                    C.restoreExpandedZone(), ae(!0), N((s) => s + 1);
                  },
                  onTogglePlay: () => jt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => hn((s) => !s),
                  onToggleSplitCompare: () => ve((s) => !s),
                  onChangeSplitPosition: gn
                }
              ),
              K && C.expandedZone === "none" && /* @__PURE__ */ ee.jsx(
                No,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: U === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: C.rightDrawerWidth,
                  min: C.bounds.rightMin,
                  max: C.bounds.rightMax,
                  onResizeStart: () => C.setIsResizing(!0),
                  onResize: C.setRightDrawerWidth,
                  onResizeEnd: () => C.setIsResizing(!1),
                  onReset: C.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ ee.jsx(
                Wa,
                {
                  generationCard: /* @__PURE__ */ ee.jsx(
                    Gr,
                    {
                      project: B,
                      clip: Oe,
                      focusPrompt: Se,
                      queueAvailable: !!e?.falRunQueue,
                      ready: vo,
                      quote: e?.falQuote,
                      run: xn,
                      adopt: (s) => {
                        const r = u.adoptFalTake(s);
                        return r && jt(!1), r;
                      },
                      audition: (s, r) => {
                        jt(!1), gs({ clipId: s, takeId: r }), u.selectClip(s);
                        const b = Rt(u.getSnapshot().project);
                        b && u.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => Dt(!0)
                    }
                  ),
                  locale: U,
                  connectedMemberCount: se.filter((s) => !s.paused).length,
                  open: K,
                  project: B,
                  activeClip: Oe,
                  activeGraph: bs,
                  luts: B.luts,
                  onToggleOpen: () => ae((s) => !s),
                  onUpdateColorGrade: (s, r, b) => u.updateColorGrade(s, r, b),
                  onUpdateLut3d: (s, r, b, S) => u.updateLut3d(s, r, b, S),
                  onUpdateAudioMix: (s, r, b) => {
                    const S = B.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: b,
                        bgmTrackIds: S
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    u.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, b) => {
                    u.setClipTransition(s, r, b);
                  },
                  onApplyCommercialMotion: (s, r, b) => {
                    u.applyCommercialMotionTemplate(s, r, b);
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
                  onApplyProgrammaticMotion: (s, r, b) => {
                    u.applyProgrammaticMotionTemplate(s, r, b);
                  },
                  onClearProgrammaticMotion: (s) => {
                    u.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: Hi,
                  onApplyMathExplainer: (s, r) => {
                    u.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    u.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, b) => {
                    u.upsertSubtitleCue(s, r, b);
                  }
                }
              )
            ]
          }
        ),
        C.expandedZone === "none" && /* @__PURE__ */ ee.jsx(
          No,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: U === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: C.timelineHeight,
            min: C.bounds.timelineMin,
            max: C.bounds.timelineMax,
            onResizeStart: () => C.setIsResizing(!0),
            onResize: C.setTimelineHeight,
            onResizeEnd: () => C.setIsResizing(!1),
            onReset: C.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ ee.jsx(
          Hr,
          {
            onImportMedia: e?.importMediaFiles ? () => void ys() : void 0,
            importingMedia: ps,
            locale: U,
            project: B,
            tracks: B.tracks,
            playhead: B.playhead,
            selectedClipId: B.selectedClipId ?? null,
            botPresence: bt,
            botActions: Tn,
            choreoEnteringTargets: M.choreoEnteringTargets,
            canUndo: M.canUndo,
            canRedo: M.canRedo,
            lastTimelineError: M.lastTimelineError,
            nowMs: So,
            trackDensity: C.trackDensity,
            onChangeTrackDensity: C.setTrackDensity,
            isExpanded: C.expandedZone === "timeline",
            onToggleExpand: C.toggleExpandTimeline,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => u.splitClipAtFrame(s, r),
            onMoveClip: (s, r, b) => u.moveClip(s, r, b),
            onTrimClip: (s, r, b) => u.trimClip(s, r, b),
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
            onUpsertSubtitleCue: (s, r, b) => {
              u.upsertSubtitleCue(s, r, b);
            },
            onUndo: () => u.undo(),
            onRedo: () => u.redo(),
            onBeginTimelineTransaction: () => u.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              u.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ ee.jsx(
          Zr,
          {
            presence: bt,
            containerRef: F,
            hidden: st,
            nowMs: So
          }
        ),
        /* @__PURE__ */ ee.jsx(
          qa,
          {
            hostAdapter: e,
            project: B,
            open: mo,
            initialFormat: pn,
            manifests: B.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => go(!1),
            onPlanExport: Gn
          }
        ),
        /* @__PURE__ */ ee.jsx(
          Qa,
          {
            open: gt,
            locale: U,
            modelPoolConfig: B.modelPoolConfig,
            budgetGuard: B.budgetGuard,
            costLedger: B.costLedger,
            cycleSpentUsd: B.cycleSpentUsd,
            onClose: () => Dt(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              Z(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              Z(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: ct,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? ws : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ ee.jsx(
          Ja,
          {
            open: Jt,
            locale: U,
            discoveredBots: Y,
            defaultResponderBotId: re,
            probeDurationMs: ln,
            refreshing: vs,
            statusMessage: Ti,
            statusTone: _i,
            handoffPromptText: Ai,
            autoExpandPrompt: Ui,
            onClose: () => Xt(!1),
            onRefresh: rt,
            onAuthorizeBot: wn,
            onSetDefaultLead: Ts,
            onProposeNewBot: Dn,
            onCopyPrompt: ct,
            onOpenRoleSoulEditor: (s, r) => {
              Xt(!1), rs(s ?? re ?? null), as(r ?? "soul"), po(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ ee.jsx(
          Xa,
          {
            open: sn,
            locale: U,
            initialTab: nn,
            bots: Y.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: an ?? re,
            environmentId: ge,
            onClose: () => po(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ ee.jsx(
          Ya,
          {
            open: Yt,
            initialTab: Ei,
            locale: U,
            provisioningMode: Ne,
            existingGroups: qo,
            discoveredBots: Y,
            loadingGroups: wi,
            busy: Ni,
            provisioningResult: to,
            statusMessage: ji,
            statusTone: Li,
            errorMessage: Gi,
            autoExpandPrompt: Fi,
            onClose: () => Wo(!1),
            onRefreshGroups: xs,
            onImportGroup: Nn,
            onProvisionTemplate: $n,
            onRefreshTemplateStatus: On,
            onCopyGuidedSetup: ct,
            onOpenOrcaApp: ws
          }
        )
      ]
    }
  );
}
const Cc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "e31f0759404ebf186d13a4421b10b9a487fc749c",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Fa
});
function kc(m, e) {
  const o = Hn.createRoot(m);
  return o.render(Ls.createElement(li, e)), {
    rerender(t) {
      o.render(Ls.createElement(li, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  xc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Mc as ActiveStudioSessionPointerSchema,
  wl as AestheticScoreBadge,
  kl as AestheticTasteFeedbackPopover,
  Tc as BANNED_TEAM_JARGON_TOKENS,
  ye as BOT_ROLE_DEFAULTS,
  _c as BUILTIN_DIRECTOR_SKILL_IDS,
  Ac as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  na as BotActionEventSchema,
  Ec as BotDrivenParameterPatchSchema,
  ia as BotPresenceStateSchema,
  Bc as BuiltinDirectorSkillIdSchema,
  wc as CLIP_TRANSITION_PRESET_IDS,
  Rl as COMMERCIAL_MOTION_TEMPLATES,
  xl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Nc as ClipTransitionPresetIdSchema,
  pi as ClipTransitionSchema,
  $c as CollaborationRoomStateSchema,
  bi as CommercialMotionBaseParamsSchema,
  vi as CommercialMotionTemplateIdSchema,
  Oc as DEFAULT_FAL_MODEL_CATALOG,
  Lo as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Dc as DEFAULT_POSTPROCESSING_STACK,
  jc as DIRECTOR_SKILLS_CATALOG,
  Lc as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Fc as DirectorSkillCatalogEntrySchema,
  Uc as DirectorSkillUpstreamSourceSchema,
  ra as GitHubBindingStateSchema,
  Gc as GitHubBotActionRequestSchema,
  Hc as MATH_EXPLAINER_TEMPLATES,
  Zc as MATH_EXPLAINER_TEMPLATE_IDS,
  Vc as MIT_GL_TRANSITION_MANIFEST,
  Ml as MOTION_3D_PRESETS,
  zc as MOTION_3D_PRESET_IDS,
  Yn as MathExplainerSceneSchema,
  Vn as Motion3DPresetIdSchema,
  di as Motion3DSceneSchema,
  Zr as MultiBotCursorLayer,
  Ra as NeedsMeDecisionCardSchema,
  Ea as ORCA_PLUGIN_INSTALL_COMMAND,
  Fa as OVS_CORE_SCHEMA_VERSION,
  Kc as OrcaBotServerInfoSchema,
  Wc as OrcaHostProbeResultSchema,
  qc as OrcaHostProbeResultV2Schema,
  Qc as PRESET_VIDEO_TEAM_TEMPLATES,
  Tl as PROGRAMMATIC_MOTION_TEMPLATES,
  Jc as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Xc as PluginSidebarCockpitStateSchema,
  Yc as PostprocessingStackSchema,
  ta as ProgrammaticMotionParamsSchema,
  el as ProgrammaticMotionSceneSchema,
  ea as ProgrammaticMotionTemplateIdSchema,
  lt as ProjectDocumentSchema,
  tl as ProposeNewStudioBotResultSchema,
  ol as StudioBotCapabilityRecordSchema,
  sl as StudioCarrierModeSchema,
  il as StudioHostCapabilitiesSchema,
  Gt as TEAM_CREATION_HANDOFF_HINT_ZH,
  nl as TeamProvisioningError,
  al as TeamProvisioningResultSchema,
  Cc as VENDOR_PROVENANCE,
  Nl as VisualTreatmentCard,
  li as WorkbenchApp,
  mc as WorkbenchStore,
  sa as applyConfirmedBotPatchToProject,
  ua as applyTimelineEditProposalInProject,
  rl as assertSafeCliBotRef,
  Vs as buildGuidedGroupSetupPayload,
  cl as buildMultiBotCollabPrompt,
  Da as buildSanitizedOfferCommand,
  wa as buildSingleBotCreationPromptZh,
  Na as buildSingleBotCreationTargetHintZh,
  Oa as buildTeamCreationBotPromptZh,
  ll as classifyStudioBotLinkState,
  Je as createBuiltinLocalPerspectiveBots,
  je as createDefaultCollaborationRoomState,
  Ba as createDefaultHarnessManifest,
  dl as createDefaultPostprocessingStack,
  ul as createInitialProject,
  z as createRationalTime,
  Aa as createStudioHostCapabilities,
  ce as createTimeRange,
  oa as fromBridgeV1ApplyBotPatch,
  pl as fromBridgeV1GitHubSyncAction,
  hl as getDirectorSkillById,
  ml as getDirectorSkillsForRole,
  gl as getMitTransitionManifestEntry,
  gr as getMotion3DPreset,
  _r as getProgrammaticMotionTemplate,
  la as inspectTimelineForProject,
  jr as isBotPresenceActive,
  fl as isBuiltinDirectorSkillId,
  _l as listCommercialMotionTemplates,
  vl as listMitTransitionPresets,
  Al as listMotion3DPresets,
  El as listProgrammaticMotionTemplates,
  bl as matchExplicitDirectorSkillIdInText,
  kc as mountWorkbenchUi,
  da as proposeTimelineEditInProject,
  $l as resolveActiveClipTransitionAtPlayhead,
  Ol as resolveClipCommercialMotion,
  Ta as routeRoomMessage,
  yl as sanitizeSafeCliBotRef,
  Sl as searchOfflineFalModels,
  fa as selectModelForShot,
  Il as toBridgeV1Snapshot,
  De as validateProjectInvariants
};
