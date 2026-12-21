/* Bundled offline from IcestoneTech/video-studio-core@51f5f744daffb51db9cc77c76e68ecd30421c63c (@ovs/workbench-ui) */
import { r as P, j as fe, c as ma, R as vn } from "./react-vendor.js";
import { aG as vs, D as ks, createTimeRange as _e, ClipSchema as Lt, S as fa, B as Ft, aH as ga, M as Un, createRationalTime as ae, aI as Hn, aJ as Gn, v as ot, aK as ct, o as Kn, t as va, aL as ya, createBlankStudioProject as ba, ProjectDocumentSchema as Dt, AssetReferenceSchema as ns, l as Ia, aM as Ca, aN as Sa, aO as ka, MathExplainerSceneSchema as Pa, e as Ta, d as Ma, aP as Ra, _ as Fe, af as xa, aQ as _a, aR as Aa, aS as Ba, aT as Ea, a as wa, aU as Na, aV as Oa, aW as Da, aX as $a, a7 as yn, aE as ja, ab as La, aY as Fa, ah as ys, aZ as Ua, a_ as Ha, a4 as Ga, a$ as Ka, b0 as bn, b1 as Za, b2 as is, b3 as Va, b4 as za, b5 as Wa, b6 as qa, b7 as Qa, a9 as St, parseOvsActionsFromReply as yo, orcaHistoryFingerprint as bo, b8 as It, b9 as as, extractFallbackLocalMediaActionsFromReply as rs, ba as Ja, bb as bs, routeRoomMessage as Xa, ac as Ya, bc as To, bd as er, a8 as In, ar as tr, aa as or, be as sr, bf as nr, bg as ir, bh as ar, bi as rr, bj as Cn, ai as cr, extractRawMentionHandles as lr, bk as Io, O as dr } from "./core-schema.js";
import { bl as Yc, bm as el, bn as tl, BUILTIN_DIRECTOR_SKILL_IDS as ol, bo as sl, bp as nl, BuiltinDirectorSkillIdSchema as il, X as al, bq as rl, br as cl, ax as ll, bs as dl, DIRECTOR_SKILLS_CATALOG as ul, DIRECTOR_SKILLS_UPSTREAM_SOURCE as pl, DirectorSkillCatalogEntrySchema as hl, DirectorSkillUpstreamSourceSchema as ml, bt as fl, MATH_EXPLAINER_TEMPLATES as gl, MATH_EXPLAINER_TEMPLATE_IDS as vl, x as yl, bu as bl, bv as Il, bw as Cl, bx as Sl, aF as kl, by as Pl, bz as Tl, c as Ml, bA as Rl, bB as xl, bC as _l, bD as Al, bE as Bl, bF as El, bG as wl, bH as Nl, as as Ol, bI as Dl, bJ as $l, createInitialProject as jl, bK as Ll, getDirectorSkillById as Fl, getDirectorSkillsForRole as Ul, E as Hl, isBuiltinDirectorSkillId as Gl, bL as Kl, matchExplicitDirectorSkillIdInText as Zl, bM as Vl, aw as zl, am as Wl } from "./core-schema.js";
import { I as ur, W as Zn, D as Co, d as Sn, e as pr, f as hr, P as mr, O as fr, G as gr, S as vr, g as yr, E as br, h as Ir, i as Cr, T as Sr, j as kr, k as xo, l as Pr } from "./workbench-modals.js";
import { A as Ql } from "./workbench-modals.js";
import { D as Tr, q as Mr, s as Rr, v as xr, t as _r, u as Ar, w as Br, x as Er, y as wr, A as Nr, B as Or, z as Dr, E as $r, F as jr, G as Vn, H as to, I as Is, J as zn, K as Mo, j as Lr, k as Wn, m as qn, l as Qn, T as $t, L as Jn, O as Fr, Q as kn, R as Pn, S as Ur, U as Ro, V as Tn, X as Mn, Y as Rn, Z as xn, _ as Hr, $ as Gr, a0 as Kr, a1 as Zr, a2 as Vr, a3 as zr, a4 as Wr, a5 as cs, a6 as qr, a7 as Qr, a8 as Jr, a9 as Xr, n as Yr } from "./ovs-engines.js";
import { o as Xl, aa as Yl, M as ed, P as td, ab as od, ac as sd, ad as nd } from "./ovs-engines.js";
import { r as ec, p as tc, b as Cs, g as oc, B as sc, d as ls, c as ds, f as Yt, e as nc, h as ic, m as ac, i as rc, A as cc, j as lc, k as us, P as dc, F as uc, l as pc, M as hc, n as mc } from "./workbench-components.js";
import { o as ad, V as rd, q as cd, s as ld } from "./workbench-components.js";
const _n = "ovs.webgpu-compositor", An = "ovs.export-interop", Bn = Tr.id, Ps = {
  serializeProjectToOtio: Br,
  validateOtioDocument: Ar,
  exportProjectToFcpxml: _r,
  validateFcpxmlDocument: xr,
  createDefaultLocalRenderSpec: Rr,
  planFfmpegRender: Mr
}, fc = [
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
function En(h) {
  const e = h.list(), t = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), o = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = fc.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), n = t.length, a = n > 0 ? "external_enhanced" : "builtin_ready", c = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : jr;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: o.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: i
  };
}
function gc() {
  return {
    manifest: {
      id: _n,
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
      const h = Date.now(), e = await tc(), t = Math.max(0, Date.now() - h);
      return {
        connectorId: _n,
        status: e.supported && e.backend === "webgpu" ? "ready" : "degraded",
        latencyMs: t,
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
      return ec(h);
    }
  };
}
function vc(h = Ps) {
  return {
    manifest: {
      id: An,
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
        connectorId: An,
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
      return Cs(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function yc(h = {}, e = {}) {
  const t = e.exportProvider ?? Ps, o = new Er(h);
  return o.register(gc()), o.register(vc(t)), wr(o, e.aiProviders), o.register(new Nr(e.aeBridge)), o.register(new Or()), o.register(new Dr()), o.register($r()), o;
}
function bc(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Vn(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Ic(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Vn(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function jt(h, e) {
  return JSON.stringify([h, e]);
}
function We(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function wn(h, e, t) {
  const o = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const c of h) {
    if (c.type !== "import_local_media") {
      o.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: m, title: u } = c, f = (x) => JSON.stringify([
      x.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? m : void 0,
      u
    ]), S = f(c.filePath);
    if (a.has(S)) continue;
    const g = e ? await e(c, t).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in g) {
      n.push(g.error);
      continue;
    }
    const v = f("pending" in g ? g.pending.filePath : g.filePath);
    a.has(v) || ("pending" in g ? i.push(g.pending) : o.push({ ...c, filePath: g.filePath })), a.add(S), a.add(v);
  }
  return { ready: o, pending: i, warnings: n };
}
class Cc {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const t = e.collaborationRoom;
    if (!t?.executedActionBatchKeys?.length) return;
    const o = new Set(t.messages.flatMap((n) => {
      const a = n.turnTrace?.actionExecution;
      return a && (We(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of t.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, o.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, t) {
    return this.projects.get(e)?.get(t);
  }
}
async function Sc(h, e) {
  const t = [], o = [];
  for (const i of h) {
    if (i.type === "propose_ai_generation") continue;
    if (i.type !== "import_local_media") {
      t.push({ action: i });
      continue;
    }
    const n = await e?.(i.filePath).catch(() => {
    });
    n?.ok ? t.push({ action: i, media: n.media }) : o.push(n?.error ?? "无法导入本机素材。");
  }
  return { edits: t, warnings: o };
}
function Qt(h, e, t) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((o) => o.id === e.id ? { ...e, clips: t } : o) };
}
function Nn(h, e, t) {
  return Gn.parse({ id: t, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function Xn(h, e) {
  const t = (c) => ks(c, e), o = (c, l) => {
    const d = Math.round((Ft(c) + Ft(l)) * e);
    return ae(Math.max(l.value > 0 ? 1 : 0, d - t(c).value), e);
  }, i = (c) => ({
    startTime: t(c.startTime),
    duration: o(c.startTime, c.duration)
  }), n = (c) => ({
    ...c,
    time: t(c.time),
    duration: c.duration && o(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: t(c.beat.time) }
  }), a = (c) => ({
    ...c,
    availableRange: c.availableRange && i(c.availableRange)
  });
  return {
    ...h,
    playhead: t(h.playhead),
    tracks: h.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(n),
      clips: c.clips.map((l) => ({
        ...l,
        timelineStart: t(l.timelineStart),
        sourceRange: {
          startTime: t(l.sourceRange.startTime),
          duration: o(l.timelineStart, l.sourceRange.duration)
        },
        mediaRef: a(l.mediaRef),
        takes: l.takes.map((d) => ({ ...d, mediaRef: a(d.mediaRef) })),
        markers: l.markers.map(n),
        subtitleCues: l.subtitleCues.map((d) => ({ ...d, range: i(d.range) })),
        beatMarkers: l.beatMarkers.map((d) => ({ ...d, time: t(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function On(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Yn(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function kc(h, e) {
  const t = (e ?? "").trim().toLowerCase();
  if (h === "video") {
    if (t === "trk_v1" || t === "v1") return "V1 主画面";
    if (t === "trk_v2" || t === "v2") return "V2 动效/HUD";
    const o = /^(?:trk_v|v)([1-9]\d*)$/.exec(t);
    return o ? `V${o[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (h === "audio") {
    if (t === "trk_a1" || t === "a1") return "A1 配乐 BGM";
    if (t === "trk_a2" || t === "a2") return "A2 音效 SFX";
    const o = /^(?:trk_a|a)([1-9]\d*)$/.exec(t);
    return o ? `A${o[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (h === "subtitle") {
    if (!e || t === "trk_s1" || t === "s1") return "S1 字幕";
    const o = /^(?:trk_s|s)([1-9]\d*)$/.exec(t);
    return o ? `S${o[1]} 字幕` : e;
  }
  return e ?? h;
}
function ei(h, e, t, o = !1) {
  const i = t ? h.tracks.find((n) => n.id === t) : h.tracks.find((n) => n.kind === e);
  if (t) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${t} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = Yn(t);
    if (n !== void 0) {
      if (n !== e)
        throw new Error(`目标轨道类型不符：${t} 为 ${n} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!o)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return i;
}
function Pc(h, e) {
  try {
    if (ei(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (t) {
    return t.message;
  }
}
function Tc(h, { action: e, media: t }, o) {
  const i = h.settings.fps, n = (v) => ae(v, i), a = (v) => Math.round(Ft(v) * i), c = (v, x, _ = 0) => v ?? (x === void 0 ? _ : Math.round(x * i)), l = (v, x, _ = !1) => {
    const T = ei(h, v, x, _);
    if (T) return { track: T, project: h };
    const D = x ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${o}_track`), w = Hn.parse({ kind: v, id: D, name: kc(v, D) });
    return { track: w, project: { ...h, tracks: [...h.tracks, w] } };
  };
  if (e.type === "set_project_meta") {
    const { title: v, width: x = h.settings.width, height: _ = h.settings.height, fps: T = i } = e, D = T === i ? h : Xn(h, T);
    return { project: { ...D, name: v ?? h.name, settings: { ...D.settings, width: x, height: _, fps: T } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && t) {
    const v = e.type === "add_shot_clip" ? e : void 0, x = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), _ = v?.trackKind ?? (x && v ? h.tracks.find((p) => p.id === x)?.kind ?? Yn(x) : void 0) ?? (t?.kind === "audio" ? "audio" : "video"), T = l(_, x, !!v?.trackKind);
    if (T.track.locked) throw new Error("轨道已锁定。");
    const D = t ? Math.floor(t.durationSeconds * i + 1e-6) : c(v?.durationFrames, v?.durationSec, 3 * i), w = _e(n(0), n(Math.max(1, Math.round(D))));
    if (e.type === "import_local_media" && t) {
      const p = {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: w,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      };
      if (e.replaceTrack) {
        const W = Lt.parse({
          id: o,
          name: e.title ?? t.name ?? "素材",
          timelineStart: n(c(e.startFrame, e.startSec, 0)),
          sourceRange: w,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: p
        }), B = Qt(T.project, T.track, []);
        return { project: to(B, T.track.id, W), primary: W };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const W = On(t.filePath), B = T.track.clips.find(
          (j) => On(j.mediaRef.uri) === W
        );
        if (B) {
          const j = {
            ...B,
            name: e.title ?? t.name ?? B.name,
            sourceRange: w,
            mediaRef: { ...B.mediaRef, ...p }
          };
          return {
            project: Qt(
              T.project,
              T.track,
              T.track.clips.map((F) => F.id === B.id ? j : F)
            ),
            primary: j,
            warning: `目标轨道 ${T.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${t.filePath}`
          };
        }
      }
    }
    const H = T.track.clips.reduce((p, W) => Math.max(p, a(W.timelineStart) + a(W.sourceRange.duration)), 0), $ = Lt.parse({
      id: o,
      name: e.title ?? v?.label ?? t?.name ?? "分镜",
      timelineStart: n(c(e.startFrame, e.startSec, H)),
      sourceRange: w,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: t ? {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: w,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      } : { uri: `ovs://storyboard/${o}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? Nn(v.transitionIn, Math.min(0.5, D / i), `${o}_in`) : void 0
    });
    return { project: to(T.project, T.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const v = l("subtitle");
    let x = e.subtitleId ?? `${o}_cue`, _ = e.subtitleId ? v.track.clips.find((j) => j.subtitleCues.some((F) => F.id === x)) : void 0, T = _?.subtitleCues.find((j) => j.id === x);
    const D = c(e.startFrame, e.startSec, a(T ? T.range.startTime : h.playhead)), w = c(e.endFrame, e.endSec, T ? D + a(T.range.duration) : D + Math.round(2 * i));
    if (w <= D) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const j = e.text.trim(), F = w - D;
      for (const re of v.track.clips) {
        const de = re.subtitleCues.find(
          (ge) => ge.text.trim() === j && a(ge.range.startTime) === D && a(ge.range.duration) === F
        );
        if (de) {
          _ = re, T = de, x = de.id;
          break;
        }
      }
    }
    const H = fa.parse({ id: x, text: e.text, range: _e(n(D), n(w - D)), style: e.style ?? T?.style }), $ = _ ?? v.track.clips.find((j) => j.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((j) => j.mediaRef.uri.startsWith("ovs://subtitles/")), p = $ ?? Lt.parse({
      id: o,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: _e(n(0), n(w)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), W = p.subtitleCues.some((j) => j.id === x) ? p.subtitleCues.map((j) => j.id === x ? H : j) : [...p.subtitleCues, H], B = {
      ...p,
      subtitleCues: W,
      sourceRange: { ...p.sourceRange, duration: n(Math.max(w, a(p.sourceRange.duration))) }
    };
    return { project: Qt(v.project, v.track, $ ? v.track.clips.map((j) => j.id === p.id ? B : j) : [...v.track.clips, B]), primary: { ...B, timelineStart: n(D) } };
  }
  if (e.type === "update_color_grade") {
    const v = h.nodeGraphs.find((O) => O.nodes.some((M) => M.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const x = oc(h.luts), _ = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, T = _ && x.find((O) => O.id === _ || O.title === _), D = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, w = (O) => typeof O == "number" && Number.isFinite(O) ? O : void 0, H = (O, M, q) => Math.max(M, Math.min(q, O)), $ = w(e.exposure), p = w(e.contrast), W = w(e.saturation), B = w(e.temperature), j = w(e.warmth), F = $ !== void 0 || p !== void 0 || W !== void 0 || B !== void 0 || j !== void 0, re = !!(e.lutPreset && !T && D === void 0);
    if (re && !F) {
      const O = x.map((M) => M.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${O}。`);
    }
    let de = B;
    de === void 0 && j !== void 0 && (de = Math.abs(j) <= 1 ? j * 100 : j);
    const ge = de === void 0 ? D : H(de, -100, 100), X = v.nodes.map((O) => {
      if (O.kind === "lut_3d" && T) return { ...O, params: { ...O.params, lutId: T.id } };
      if (O.kind !== "color_grade") return O;
      const M = $ !== void 0 ? H($, -6, 6) : O.params.exposure, q = p !== void 0 ? H(p, 0, 3) : O.params.contrast, Te = W !== void 0 ? H(W, 0, 3) : O.params.saturation, Me = ge ?? O.params.temperature;
      return { ...O, params: { ...O.params, exposure: M, contrast: q, saturation: Te, temperature: Me } };
    }), ke = T && X.some((O) => O.kind === "lut_3d") && !h.luts.some((O) => O.id === T.id), Ie = re ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: ke ? [...h.luts, T] : h.luts,
        nodeGraphs: h.nodeGraphs.map((O) => O.id === v.id ? { ...v, nodes: X } : O)
      },
      ...Ie ? { warning: Ie } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), f = h.tracks.find((v) => d ? v.id === d : u ? v.clips.some((x) => x.id === u) : v.kind === "video"), S = u ? f?.clips.find((v) => v.id === u) : f?.clips[m ?? -1];
  if (!f || !S) throw new Error("未找到目标片段。");
  if (f.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Qt(h, f, f.clips.filter((v) => v.id !== S.id)) };
  if (e.type === "split_clip") {
    const v = n(c(e.atFrame, e.atSec, a(h.playhead))), x = Is(h, S.id, v), _ = x.tracks.find((T) => T.id === f.id)?.clips.find((T) => a(T.timelineStart) === v.value);
    return { project: x, primary: _ };
  }
  if (e.type === "move_clip") {
    const v = n(c(e.startFrame, e.startSec, a(S.timelineStart)));
    return { project: zn(h, S.id, e.targetTrackId ?? f.id, v), primary: { ...S, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = a(S.sourceRange.startTime), x = e.inFrame ?? v, _ = v + a(S.sourceRange.duration), T = e.outFrame ?? c(e.durationFrames, e.durationSec, _ - x) + x;
    if (T <= x) throw new Error("修剪后的片段必须大于零帧。");
    let D = h;
    return T > _ && (D = Mo(D, S.id, "out", n(T - _))), x !== v && (D = Mo(D, S.id, "in", n(x - v))), T < _ && (D = Mo(D, S.id, "out", n(T - _))), { project: D, primary: D.tracks.find((w) => w.id === f.id)?.clips.find((w) => w.id === S.id) };
  }
  let g;
  if (e.type === "set_transition") {
    const v = Math.min(30, Ft(S.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    g = { ...S, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Nn(e.transitionType ?? e.typeName ?? "fade", v, o) };
  } else if (e.type === "apply_motion_3d") {
    const v = ga.parse(e.preset), x = Un.parse({ ...Lr(v).defaultScene, ...e.params, presetId: v });
    g = { ...S, motion3D: x, postprocessing: x.postprocessing };
  } else {
    const v = Wn.parse(e.preset), x = qn.parse({ ...Qn(v).defaultParams, ...e.params });
    g = { ...S, metadata: { ...S.metadata, commercialMotion: { templateId: v, params: x, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Qt(h, f, f.clips.map((v) => v.id === S.id ? g : v)), primary: g };
}
function ps(h, e, t) {
  let o = h, i;
  const n = [], a = [];
  let c = 0;
  e.forEach((f, S) => {
    try {
      const g = Tc(o, f, `chat_${vs(t).slice(0, 14)}_${S}`);
      if (g.warning && n.push(g.warning), g.project === o) return;
      o = g.project, i ??= g.primary, i && i.timelineStart.rate !== o.settings.fps && (i = { ...i, timelineStart: ks(i.timelineStart, o.settings.fps) }), a.push(f.action.type);
    } catch (g) {
      c += 1, n.push(`${f.action.type}：${g instanceof Error ? g.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && o.tracks.some((f) => f.clips.some((S) => S.id === i?.id)) ? o = { ...o, selectedClipId: i.id, playhead: i.timelineStart } : o.selectedClipId && !o.tracks.some((f) => f.clips.some((S) => S.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null });
  const l = a.filter((f) => f === "add_shot_clip").length, d = a.filter((f) => f === "upsert_subtitle").length, m = a.includes("update_color_grade"), u = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", m ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: o, appliedCount: a.length, skippedCount: c, warnings: n, summaryZh: `已同步时间轴：${u || `${a.length} 项编辑`}` };
}
const eo = (h) => h !== null && typeof h == "object" && !Array.isArray(h), Xt = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), hs = (h) => eo(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function Mc(h, e) {
  const t = ({ revision: o, updatedAt: i, ...n }) => n;
  return !Xt(t(h), t(e));
}
function ms(h) {
  const e = /* @__PURE__ */ new Map();
  for (const t of h) {
    const o = eo(t) ? t.messageId ?? t.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, t);
  }
  return e;
}
function Ss(h, e, t, o) {
  if (Xt(e, h) || Xt(e, t)) return t;
  if (Xt(t, h)) return e;
  if (o && hs(h) && hs(e) && hs(t) && (h.rate !== e.rate || h.rate !== t.rate))
    return Xt(ks(h, t.rate), t) ? e : t;
  if (eo(e) && eo(t) && (h === void 0 || eo(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, Ss(h?.[n], e[n], t[n], o)]));
  }
  if (Array.isArray(e) && Array.isArray(t) && (h === void 0 || Array.isArray(h))) {
    const i = ms(h ?? []), n = ms(e), a = ms(t);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((l) => Ss(i.get(l), n.get(l), a.get(l), o)).filter((l) => l !== void 0);
  }
  return t;
}
function So(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function ti(h, e, t, o = !1) {
  const i = e.collaborationRoom, n = t.collaborationRoom, a = h.collaborationRoom ?? (o ? void 0 : i), c = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !i?.messages.length) return h;
  const l = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const u = d.get(m.messageId), f = m.turnTrace?.actionExecution, S = u?.turnTrace?.actionExecution;
    f && (!S || !o || S.status === "proposed" && f.status !== "proposed" || S.status === "applied" && f.status === "undone") || !u && (o || m.turnTrace) || So(m) && !So(u) && (!o || !S) ? l.set(m.messageId, m) : u && So(u) && !So(m) && l.set(m.messageId, u);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? ct(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function oi(h, e) {
  const t = ti(e, h, e, !0);
  return ot(t).valid ? t : e;
}
function Rc(h, e, t) {
  const o = h.settings.fps !== e.settings.fps || h.settings.fps !== t.settings.fps;
  try {
    const i = ti(Ss(h, e, t, o), e, t), n = o ? Xn(i, i.settings.fps) : i;
    if (ot(n).valid) return n;
  } catch {
  }
  return oi(e, t);
}
function Ts(h, e, t, o) {
  const i = h.tracks.find((a) => a.id === t && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = Hn.parse({ id: h.tracks.some((a) => a.id === t) ? `${t}_${h.revision}` : t, name: o, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function Ms(h, e) {
  return h.clips.reduce((t, o) => {
    const i = va(_e(o.timelineStart, o.sourceRange.duration));
    return Kn(i, t) > 0 ? i : t;
  }, ae(0, e));
}
function si(h, e) {
  return ae(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function xc(h, e) {
  let t = h;
  const o = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const c = a.kind === "audio", l = Ts(t, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, m = si(a.durationSeconds, o), u = _e(ae(0, o), m);
    t = to(l.project, l.track.id, Lt.parse({
      id: d,
      name: a.name,
      timelineStart: Ms(l.track, o),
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
  return i ? { ...t, selectedClipId: i } : t;
}
function ni(h, e, t) {
  const o = h.mediaRef.metadata?.duration;
  return si(h.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, t);
}
function _c(h, e, t) {
  const o = h.settings.fps, i = Ts(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((l) => l.id === a)) return h;
  const c = h.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === n.clipId);
  return to(i.project, i.track.id, Lt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Ms(i.track, o),
    sourceRange: _e(ae(0, o), ni(n, t, o)),
    mediaRef: n.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Ac(h, e) {
  const t = h.tracks.find((g) => g.kind === "take-candidates"), o = t?.clips.find((g) => g.takes.some((v) => v.id === e)), i = o?.takes.find((g) => g.id === e);
  if (!o || !i || !t) return h;
  const { track: n, project: a } = Ts(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || t.locked)
    throw new $t("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = h.settings.fps, l = n.clips.find((g) => g.id === o.metadata?.generationTargetClipId), d = ni(i, o.sourceRange.duration.value / c, c), m = _e(
    ae(0, c),
    l && Kn(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), u = {
    ...l ?? o,
    id: l?.id ?? `main_${i.id}`,
    name: l?.name ?? i.label,
    timelineStart: l?.timelineStart ?? Ms(n, c),
    sourceRange: m,
    nodeGraphId: l?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...i, clipId: l?.id ?? `main_${i.id}` }]
  }, f = o.takes.filter((g) => g.id !== e), S = {
    ...a,
    selectedClipId: u.id,
    tracks: a.tracks.map((g) => g.id === n.id ? { ...g, clips: l ? g.clips.map((v) => v.id === u.id ? u : v) : [...g.clips, u] } : g.id !== t.id ? g : { ...g, clips: g.clips.flatMap((v) => v.id !== o.id ? [v] : f.length ? [{ ...v, takes: f, mediaRef: f[0].mediaRef }] : []) })
  };
  return Jn(S, u.id, e);
}
const Bc = "ovs.ae.v1";
function Ec(h) {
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
function wc(h, e) {
  const t = Zn.find(
    (o) => o.id === h
  );
  return t ? {
    id: t.id,
    name: t.name,
    format: t.format,
    requiredPlugins: [...t.requiredPlugins],
    params: t.params.map((o) => ({
      id: o.id,
      name: o.name,
      kind: o.kind,
      defaultValue: o.defaultValue,
      required: o.required ?? !1,
      ...o.min !== void 0 ? { min: o.min } : {},
      ...o.max !== void 0 ? { max: o.max } : {}
    })),
    width: e.settings.width,
    height: e.settings.height,
    fps: e.settings.fps,
    durationSec: 5
  } : null;
}
function Nc(h, e) {
  const t = {};
  for (const o of h.connectors) {
    if (o.kind !== "ai-provider") continue;
    const n = e.get(o.id)?.manifest?.providerId;
    n && (t[n] = o.health ? o.health.status : "unchecked");
  }
  return t;
}
function Oc(h) {
  const e = h.audioMixSpec ?? Ro(-14), t = h.voiceProfiles?.[0] ?? null;
  return {
    targetLufs: e.targetLufs <= -15 ? -16 : -14,
    truePeakLimitDbtp: e.truePeakDbtp,
    sampleRateHz: e.sampleRateHz,
    duckingEnabled: e.ducking.enabled,
    attenuationDb: e.ducking.attenuationDb,
    voiceLocked: t ? t.locked : !1,
    voiceProfileName: t ? t.displayName : "Built-in Narrator (Default)",
    status: e.truePeakDbtp <= -1 ? "ready" : "needs_config"
  };
}
function Dc(h) {
  const e = h.settings.fps, t = h.settings.sampleRate === 44100 ? 44100 : 48e3, o = Number((1e3 / e).toFixed(2)), i = h.avSyncAnchors ?? [], n = i.filter((l) => l.kind === "beat_cut"), a = h.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = i.reduce((l, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > l ? m : l;
  }, 0);
  return {
    fps: e,
    sampleRateHz: t,
    maxAllowedDriftMs: o,
    measuredDriftMs: Number(c.toFixed(2)),
    withinOneFrame: c <= o,
    beatLockedCutCount: n.length,
    alignedCueCount: a.length
  };
}
function $c(h) {
  const e = [];
  for (const t of h.tracks)
    if (t.kind === "video")
      for (const o of t.clips)
        for (const i of o.takes)
          i.status === "candidate" && e.push({
            id: `prop_${o.id}_${i.id}`,
            actor: "orca-plugin",
            clipId: o.id,
            takeId: i.id,
            label: i.label,
            summary: `Candidate take (${i.providerId}) ready for human promotion on ${o.name}`,
            status: "pending"
          });
  return e;
}
const Ct = 2500, Dn = 3e4, jc = "bot-group-member-";
function $n(h) {
  return h.toLowerCase().startsWith(jc);
}
function ko(h) {
  if (!h?.length) return;
  const e = (t) => {
    if (Array.isArray(t)) return t.map(e);
    if (t && typeof t == "object") {
      const o = Object.entries(t).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(o.map(([i, n]) => [i, e(n)]));
    }
    return t;
  };
  return JSON.stringify(e(h));
}
function rt(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function Ve(h) {
  return !rt(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function fs(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function at(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function Jt(h, e, t) {
  return !h || !e || h === e ? !0 : $n(h) || $n(e);
}
function ze(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? jt(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class Lc {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Cc();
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
  aeHostDiagnostics = ur;
  aeSelectedTemplateId = Zn[0]?.id ?? "ovs_tpl_kinetic_title";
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
  playheadListeners = /* @__PURE__ */ new Set();
  choreographer;
  adoptedExternalProposalIds = /* @__PURE__ */ new Map();
  autonomousDrainQueue = Promise.resolve();
  disposed = !1;
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(e = ba(), t = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = t.initialStage ?? "one_click", this.history = new ya(e, {
      maxDepth: 100
    }), this.exportProvider = t.exportProvider ?? Ps, this.connectorRegistry = t.connectorRegistry ?? yc(t.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: t.aiProviders,
      aeBridge: t.aeBridge
    }), this.consistencyEngine = new Fr({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new sc(() => this.emit(!0));
  }
  cancelChoreography() {
    this.disposed || this.choreographer.cancelChoreography(!0);
  }
  setCursorsPaused(e) {
    this.disposed || this.choreographer.setPaused(e);
  }
  dispose() {
    this.disposed = !0, this.choreographer.dispose(), this.listeners.clear(), this.playheadListeners.clear();
  }
  syncChoreographerLiveState(e = this.getAuthoritativeProject(), t = this.discoveredBots) {
    this.choreographer.syncLiveState(
      {
        teamLiveStatus: this.teamLiveStatus,
        roomMessages: e.collaborationRoom?.messages ?? [],
        discoveredBots: t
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
  subscribePlayhead = (e) => this.disposed ? () => {
  } : (this.playheadListeners.add(e), () => {
    this.playheadListeners.delete(e);
  });
  getPlayhead = () => this.playhead;
  emitPlayhead() {
    if (!this.disposed)
      for (const e of this.playheadListeners)
        try {
          e();
        } catch (t) {
          console.error("[WorkbenchStore] playhead listener error", t);
        }
  }
  emit(e = !1) {
    if (!this.disposed) {
      e || (this.projectDocVersion += 1);
      for (const t of this.listeners)
        try {
          t();
        } catch (o) {
          console.error("[WorkbenchStore] listener error", o);
        }
      this.emitPlayhead();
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
    this.selectedClipId !== null && e.tracks.some((o) => o.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return En(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, t = !1) {
    const o = Dt.parse(e), i = o.id !== this.history.current.id, n = t && !i;
    this.liveProjectBaseline = o, i ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : n || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(o, n, !n);
  }
  replaceProjectDocument(e, t, o = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const n = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), a = {
      ...e,
      revision: n
    };
    this.history.execute({
      label: `Sync external project revision ${n}`,
      apply: () => a
    }), this.publishedRevision = n, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, o && this.projectLoadEpoch++, t || this.projectChatEpoch++, this.syncChoreographerLiveState(a), this.emit();
  }
  applyLiveProjectDocument(e) {
    const t = this.getAuthoritativeProject();
    if (e.id !== t.id) return;
    const o = Dt.safeParse(e);
    if (!o.success || !ot(o.data).valid) return;
    const i = o.data, n = Rc(this.liveProjectBaseline, t, i), a = ot(n).valid ? n : oi(t, i), c = this.adoptedExternalProposalIds.get(i.id), l = c?.size && a.pendingTimelineProposals?.length ? {
      ...a,
      pendingTimelineProposals: a.pendingTimelineProposals.filter(
        (u) => !c.has(u.proposalId)
      )
    } : a;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(t, l)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(t, l), m = ls(t, l);
    if (m && this.choreographer.startChoreography(m, void 0, !1), d)
      this.replaceProjectDocument(l, !0);
    else {
      const u = l.revision > this.publishedRevision ? l.revision : this.allocateNextRevision(), f = { ...l, revision: u };
      this.history.patchSnapshots((S) => S === t ? f : S), this.publishedRevision = u, this.syncChoreographerLiveState(f), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, t) {
    const o = (i) => ({
      name: i.name,
      settings: i.settings,
      tracks: i.tracks,
      nodeGraphs: i.nodeGraphs,
      luts: i.luts,
      permissionMode: i.permissionMode,
      pendingTimelineProposals: i.pendingTimelineProposals,
      pendingNeedsMeCards: i.pendingNeedsMeCards,
      pendingBotPatches: i.pendingBotPatches
    });
    return JSON.stringify(o(e)) !== JSON.stringify(o(t));
  }
  hasMeaningfulExternalSyncDiff(e, t) {
    const o = (i) => ({
      ...i,
      revision: 0,
      updatedAt: "",
      orcaConnection: i.orcaConnection ? { ...i.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(o(e)) !== JSON.stringify(o(t));
  }
  needsLiveProjectSave(e) {
    return Mc(e, this.liveProjectBaseline);
  }
  confirmLiveProjectSave(e, t) {
    this.isCurrentProject(e.id, t) && (this.liveProjectBaseline = e);
  }
  isCurrentProject(e, t) {
    return this.history.current.id === e && this.projectLoadEpoch === t;
  }
  isCurrentChatSession(e, t) {
    return this.history.current.id === e && this.projectChatEpoch === t;
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), t = this.history.getUndoLabels(), o = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: t[t.length - 1] ?? null,
      invariants: ot(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: o,
      progressiveEngineStatus: En(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Nc(
        o,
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
      audioQc: Oc(e),
      syncQc: Dc(e),
      botProposals: $c(e),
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
  upsertAssetReference(e, t = {}) {
    const o = ns.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let a = n.findIndex((d) => d.id === o.id);
    a < 0 && t.matchByContentSha256 && o.contentSha256 && (a = n.findIndex(
      (d) => d.contentSha256 === o.contentSha256 && d.kind === o.kind
    ));
    const c = a < 0 ? [...n, o] : n.map(
      (d, m) => m !== a ? d : t.replaceExisting ? o : ns.parse({
        ...d,
        ...o,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...o.referenceUris])),
        canonicalTraitTokens: o.canonicalTraitTokens.length > 0 ? o.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || o.metadata ? { ...d.metadata ?? {}, ...o.metadata ?? {} } : void 0
      })
    );
    if (a >= 0 && JSON.stringify(n[a]) === JSON.stringify(c[a]))
      return n[a];
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${o.name}`,
      apply: (d) => ({
        ...d,
        revision: l,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: c
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a < 0 ? o : c[a];
  }
  upsertAssetReferenceAndLock(e, t) {
    const o = ns.parse(e), i = Ia.parse(t), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((u) => u.id !== o.id),
      o
    ], c = [
      ...(n.consistencyLocks ?? []).filter((u) => u.id !== i.id),
      i
    ], l = kn(a, c, {
      clipId: n.selectedClipId ?? void 0
    }), d = l.valid ? Pn(l, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${o.name} (${i.scope})`,
      apply: (u) => ({
        ...u,
        revision: m,
        assetReferences: a,
        consistencyLocks: c
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const t = Ur(e), i = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((a) => a.id !== t.id),
      t
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${t.displayName}`,
      apply: (a) => ({
        ...a,
        revision: n,
        voiceProfiles: i
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), t;
  }
  updateAudioMixSpec(e = -14, t = {}) {
    const o = Ro(e, t), i = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${o.targetLufs} LUFS`,
      apply: (n) => ({
        ...n,
        revision: i,
        audioMixSpec: {
          ...o,
          ducking: {
            ...o.ducking,
            dialogueTrackIds: [...o.ducking.dialogueTrackIds],
            bgmTrackIds: [...o.ducking.bgmTrackIds]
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
  loadReferenceVideoBreakdown(e, t) {
    const o = Ca.parse(e), i = Sa.parse(t), n = this.getAuthoritativeProject(), a = o.fps, c = Math.max(1, Math.round(a)), l = n.nodeGraphs[0]?.id ?? null, d = ds.find(
      (M) => M.id === o.recommendedLutId
    ), m = d && !n.luts.some((M) => M.id === d.id) ? [...n.luts, d] : [...n.luts], u = m.some(
      (M) => M.id === o.recommendedLutId
    ) ? o.recommendedLutId : m[0]?.id ?? null, f = n.nodeGraphs.map((M) => ({
      ...M,
      nodes: M.nodes.map(
        (q) => q.kind === "lut_3d" ? { ...q, params: { ...q.params, lutId: u } } : q
      )
    })), S = Co[0], g = /* @__PURE__ */ new Map();
    for (const M of [...S.assets, ...n.assetReferences ?? []])
      g.set(M.id, M);
    const v = `asset_${o.id}_palette`;
    o.dominantPaletteHex.length > 0 && g.set(v, {
      id: v,
      kind: "brand_palette",
      name: `${i.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${o.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${i.targetBrandName} brand look`,
        `${o.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...o.dominantPaletteHex]
    });
    for (const M of i.targetAssetIds)
      g.has(M) || g.set(M, {
        id: M,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${M})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${M}.png`],
        framingAnchor: "product_hero"
      });
    const x = [...g.values()], _ = /* @__PURE__ */ new Map();
    for (const M of n.consistencyLocks ?? [])
      _.set(M.id, M);
    for (const M of i.targetAssetIds) {
      const q = `lock_brand_${M}`;
      _.set(q, {
        id: q,
        assetId: M,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    o.dominantPaletteHex.length > 0 && _.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const T = [..._.values()], D = Tn({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), w = [
      ...(n.voiceProfiles ?? []).filter((M) => M.id !== D.id),
      D
    ], H = Ro(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const p = o.shots.map((M) => {
      const q = Math.max(1, Math.round(M.durationSec * c)), Me = {
        id: `clip_rep_${M.shotIndex + 1}`,
        name: `${String(M.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${M.framing} (${M.cameraMotion})`,
        sourceRange: _e(
          ae(0, a),
          ae(q, a)
        ),
        timelineStart: ae($, a),
        mediaRef: {
          uri: `ovs://replication/${o.id}/shot-${M.shotIndex + 1}.mov`,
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
          framing: M.framing,
          cameraMotion: M.cameraMotion,
          visualSummary: M.visualSummary,
          cutOnBeat: M.cutOnBeat,
          breakdownId: o.id
        }
      };
      return $ += q, Me;
    }), W = Math.max(
      c,
      $ > 0 ? $ : Math.round(o.durationSec * c)
    ), B = Math.max(
      1,
      Math.round(60 / o.estimatedBpm * c)
    ), j = [];
    let F = 0;
    for (let M = 0; M < W; M += B)
      j.push({
        id: `beat_rep_${F + 1}`,
        time: ae(M, a),
        strength: F % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(F / 4),
        beatIndex: F % 4,
        isDownbeat: F % 4 === 0
      }), F += 1;
    let re = 0;
    const de = o.shots.map((M) => {
      const q = Math.max(1, Math.round(M.durationSec * c)), Te = {
        id: `cue_rep_${M.shotIndex + 1}`,
        range: _e(
          ae(re, a),
          ae(q, a)
        ),
        text: M.onScreenText ?? M.voiceoverLine ?? M.visualSummary
      };
      return re += q, Te;
    }), ge = n.tracks.map((M) => {
      if (M.id === "trk_v1" && p.length > 0)
        return { ...M, clips: p };
      if (M.kind === "audio" && M.clips.length > 0) {
        const q = M.clips[0];
        return {
          ...M,
          name: `A1 Brand Bed (${Math.round(o.estimatedBpm)} BPM)`,
          clips: [
            {
              ...q,
              timelineStart: ae(0, a),
              sourceRange: _e(
                ae(0, a),
                ae(W, a)
              ),
              beatMarkers: j
            }
          ]
        };
      }
      return M.kind === "subtitle" && de.length > 0 ? {
        ...M,
        clips: [
          Lt.parse({
            ...M.clips[0] ?? {
              id: `clip_captions_${M.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${o.id}/captions`, kind: "missing" }
            },
            timelineStart: ae(0, a),
            sourceRange: _e(
              ae(0, a),
              ae(W, a)
            ),
            subtitleCues: de
          })
        ]
      } : M;
    }), X = kn(x, T, {
      clipId: p[0]?.id
    }), ke = X.valid ? Pn(X, { tier: "builtin_baseline" }) : null, Ie = this.allocateNextRevision(), O = {
      ...n,
      name: `${i.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: Ie,
      settings: {
        ...n.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: f,
      tracks: ge,
      selectedClipId: p[0]?.id ?? n.selectedClipId,
      playhead: ae(0, a),
      assetReferences: x,
      consistencyLocks: T,
      voiceProfiles: w,
      audioMixSpec: {
        ...H,
        ducking: {
          ...H.ducking,
          dialogueTrackIds: [...H.ducking.dialogueTrackIds],
          bgmTrackIds: [...H.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: o,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => O
    }), this.publishedRevision = Ie, this.playhead = O.playhead, this.selectedClipId = O.selectedClipId ?? null, this.lastCompiledReferencePack = ke, this.lastTimelineError = null, this.emit(), {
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
    const t = this.getAuthoritativeProject(), o = Co.find((O) => O.id === e.assetPackId) ?? Co[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const O of [...o.assets, ...t.assetReferences ?? []])
      c.set(O.id, O);
    const l = /* @__PURE__ */ new Map();
    for (const O of [...o.locks, ...t.consistencyLocks ?? []])
      l.set(O.id, O);
    const d = [...c.values()], m = [...l.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: t.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), f = Tn({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), S = [
      ...(t.voiceProfiles ?? []).filter((O) => O.id !== f.id),
      f
    ], g = Ro(i, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? t.luts[0]?.id ?? null, x = v !== null ? ds.find((O) => O.id === v) : void 0, _ = x && !t.luts.some((O) => O.id === x.id) ? [...t.luts, x] : [...t.luts], T = v !== null && _.some((O) => O.id === v) ? t.nodeGraphs.map((O) => ({
      ...O,
      nodes: O.nodes.map(
        (M) => M.kind === "lut_3d" ? { ...M, params: { ...M.params, lutId: v } } : M
      )
    })) : t.nodeGraphs, D = t.settings.fps, w = Math.max(
      4,
      t.referenceBreakdown?.durationSec ?? 15
    ), H = Sn(w, a, 48e3), $ = Mn({
      samples: H,
      sampleRateHz: 48e3,
      fps: D
    }), p = t.tracks.map((O) => {
      if (O.kind !== "audio" || O.locked || O.clips.length === 0)
        return O;
      const M = O.clips[0];
      return {
        ...O,
        clips: [
          {
            ...M,
            beatMarkers: [...$.markers]
          },
          ...O.clips.slice(1)
        ]
      };
    }), W = e.creativeBrief.trim() || t.name;
    let B = {
      ...t,
      luts: _,
      nodeGraphs: T,
      tracks: p,
      assetReferences: d,
      consistencyLocks: m,
      voiceProfiles: S,
      audioMixSpec: {
        ...g,
        ducking: {
          ...g.ducking,
          dialogueTrackIds: [...g.ducking.dialogueTrackIds],
          bgmTrackIds: [...g.ducking.bgmTrackIds]
        }
      }
    };
    const j = B.tracks.find((O) => O.kind === "video");
    let F = 0;
    j && !j.locked && j.clips.length > 0 && (F = Rn(B, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(D))
    }).cuts.length, B = xn(B, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(D)),
      tier: u.tier
    }));
    const re = B.tracks.find((O) => O.kind === "subtitle"), de = B.tracks.find((O) => O.kind === "audio");
    if (re && !re.locked && re.clips[0] && de?.clips[0]) {
      const O = W.split(/[.!?。\n]+/).map((q) => q.trim()).filter((q) => q.length > 0), M = Hr({
        scriptLines: O.length > 0 ? O : [W],
        audioDurationSec: w,
        fps: D,
        videoTrackId: j?.id ?? "trk_v1",
        videoClipId: j?.clips[0]?.id ?? "clip_hook",
        audioTrackId: de.id,
        audioClipId: de.clips[0].id
      });
      M.ok && (B = Gr(B, {
        trackId: re.id,
        clipId: re.clips[0].id,
        alignment: M
      }));
    }
    const ge = this.allocateNextRevision(), X = {
      ...B,
      revision: ge
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${i} LUFS)`,
      apply: () => X
    }), this.publishedRevision = ge, this.lastCompiledReferencePack = u.pack;
    const ke = {
      detectedBeats: $.markers.length,
      estimatedBpm: Math.round($.estimatedBpm || a),
      snappedCuts: F,
      elapsedMs: Number($.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = ke, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ie = ot(X);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: ke,
      targetLufs: i,
      voiceProfileId: f.id,
      invariantsValid: Ie.valid,
      message: `Rough-cut ready via ${u.tier} (${$.markers.length} beats, ${F} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const t = this.getAuthoritativeProject(), o = t.settings.fps, i = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, n = t.tracks.find((w) => w.kind === "video"), a = t.tracks.filter((w) => w.kind === "audio"), c = a[0], l = a.find((w) => w.locked), d = a.reduce(
      (w, H) => w + H.clips.reduce(($, p) => $ + p.beatMarkers.length, 0),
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
    const m = !!c?.clips.some((w) => w.beatMarkers.length > 0);
    let u = t, f = d, S = i, g = 0;
    if (!m || e.redetect) {
      const w = Math.max(4, t.referenceBreakdown?.durationSec ?? 15), H = Sn(w, i, 48e3), $ = Mn({
        samples: H,
        sampleRateHz: 48e3,
        fps: o
      });
      f = $.markers.length, S = Math.round($.estimatedBpm || i), g = Number($.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map((p) => {
          if (p.kind !== "audio" || p.locked || p.clips.length === 0)
            return p;
          const W = p.clips[0];
          return {
            ...p,
            clips: [
              { ...W, beatMarkers: [...$.markers] },
              ...p.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = u.tracks.find((w) => w.kind === "video");
    let x = 0;
    v && !v.locked && v.clips.length > 0 && (x = Rn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, u = xn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o)),
      tier: "builtin_baseline"
    }));
    const _ = this.allocateNextRevision(), T = {
      ...u,
      revision: _
    };
    this.history.execute({
      label: `Snap ${x} cuts to ${S} BPM beats`,
      apply: () => T
    }), this.publishedRevision = _;
    const D = {
      detectedBeats: f,
      estimatedBpm: S,
      snappedCuts: x,
      elapsedMs: g,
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
    const t = this.getAuthoritativeProject(), o = Yt(t);
    if (!o)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = Co[0], n = t.assetReferences && t.assetReferences.length > 0 ? t.assetReferences : [...i.assets], a = t.consistencyLocks && t.consistencyLocks.length > 0 ? t.consistencyLocks : [...i.locks], c = await this.consistencyEngine.compile({
      assets: n,
      locks: a,
      target: { clipId: o.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), l = e?.trim() || (typeof o.metadata?.visualSummary == "string" ? o.metadata.visualSummary : o.name), d = c.pack.promptConstraintBlock ? `${l}
${c.pack.promptConstraintBlock}` : l, m = `take_locked_${o.id}_${this.publishedRevision + 1}`, u = {
      id: m,
      clipId: o.id,
      batchId: t.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${o.name}`,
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
    }, f = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${o.id}`,
      apply: (S) => ({
        ...S,
        revision: f,
        assetReferences: n,
        consistencyLocks: a,
        tracks: S.tracks.map((g) => ({
          ...g,
          clips: g.clips.map(
            (v) => v.id !== o.id ? v : {
              ...v,
              takes: [...v.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = f, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: o.id,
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
    const t = this.connectorRegistry.register(e);
    return this.emit(), t;
  }
  registerAiProviderConnector(e) {
    const t = bc(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  registerDccBridgeConnector(e) {
    const t = Ic(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  async checkConnectorHealth(e) {
    const t = await this.connectorRegistry.healthCheckAll(e), o = t.reports[Bn];
    if (o) {
      const i = o.diagnostics.hostStatus, n = o.diagnostics.platform, a = o.diagnostics.version, c = o.diagnostics.aerenderPath, l = o.diagnostics.remoteNodeHealthy, d = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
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
    return this.emit(), t;
  }
  getConnectorDiagnostics() {
    return this.connectorRegistry.getDiagnosticsSnapshot();
  }
  // ---------------------------------------------------------------------------
  // AI Multi-Model Generation (OVS-4)
  // ---------------------------------------------------------------------------
  async submitAiGenerationBatch(e, t, o = {}) {
    const i = this.getAuthoritativeProject(), n = o.targetClipId !== void 0 ? o.targetClipId : i.selectedClipId ?? null, a = o.targetTrackId ?? i.tracks.find((f) => f.clips.some((S) => S.id === n))?.id ?? i.tracks.find((f) => f.kind === "video")?.id, l = await new Kr({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: i.id,
      request: e,
      providers: t,
      ...a ? { targetTrackId: a } : {},
      ...n ? { targetClipId: n } : {},
      mockMode: o.mockMode,
      allowMockFallback: o.allowMockFallback ?? !0,
      timeoutMs: o.timeoutMs
    }), d = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const f of l.results) {
      const S = `take_${f.variant.id}`;
      if (m[f.variant.id] = {
        isMock: f.isMock,
        takeId: S,
        ...f.resolution ? {
          resolution: `${f.resolution.width}x${f.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: f.fallbackUsed
      }, f.variant.status === "succeeded" && n) {
        const g = Zr(f, l.batch, {
          takeId: S
        });
        d.push(
          Vr({
            take: g,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${t.join(", ")})`,
      apply: (f) => ({
        ...f,
        revision: u,
        generationBatches: [l.batch, ...f.generationBatches],
        tracks: n && d.length > 0 ? f.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (g) => g.id !== n ? g : {
              ...g,
              takes: [...g.takes, ...d]
            }
          )
        })) : f.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), l;
  }
  // ---------------------------------------------------------------------------
  // After Effects 4-Tier Bridge & Native Motion (OVS-10)
  // ---------------------------------------------------------------------------
  selectAeTemplate(e) {
    this.aeSelectedTemplateId !== e && (this.aeSelectedTemplateId = e, this.aeParamValues = {}, this.aePluginGuard = null, this.emit());
  }
  setAeParamValue(e, t) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [e]: t
    }, this.emit();
  }
  resolveAeRoute(e, t = {}) {
    return zr({
      template: e,
      hostDiscovery: Ec(this.aeHostDiagnostics),
      preferredMode: t.preferredMode,
      allowAiVfxFallback: t.allowAiVfxFallback,
      hasNativeFallbackMapping: t.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, t, o = {}) {
    const i = this.getAuthoritativeProject(), n = typeof t == "string" ? wc(t, i) : t;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(t)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Bn,
        {
          operation: "render",
          template: n,
          params: o.params ?? this.aeParamValues,
          preferredMode: o.preferredMode,
          allowAiVfxFallback: o.allowAiVfxFallback,
          hasNativeFallbackMapping: o.hasNativeFallbackMapping,
          fallbackNativeTemplateId: o.fallbackNativeTemplateId,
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
    const t = this.getAuthoritativeProject(), o = Wr({
      ...e,
      project: t
    });
    if (!o.ok || !o.applied)
      return o;
    const i = this.allocateNextRevision(), n = {
      ...o.project,
      revision: i,
      tracks: o.project.tracks.map(
        (a) => a.id !== o.trackId ? a : {
          ...a,
          clips: a.clips.map(
            (c) => c.id !== o.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: Bc
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${o.provenance.compId} onto ${o.clipId}`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...o,
      project: n
    };
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, t) {
    const o = this.getAuthoritativeProject();
    let i;
    try {
      i = t(o);
    } catch (c) {
      if (c instanceof $t)
        return this.lastTimelineError = c.message, this.emit(), !1;
      throw c;
    }
    if (i.revision === o.revision)
      return !1;
    const n = this.allocateNextRevision(), a = {
      ...i,
      revision: n
    };
    return this.history.execute({
      label: e,
      apply: () => a
    }), this.publishedRevision = n, a.selectedClipId !== o.selectedClipId && (this.selectedClipId = a.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const t = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const t = ae(Math.max(0, e.value), e.rate);
    if (this.playhead.value === t.value && this.playhead.rate === t.rate)
      return;
    const o = this.allocateNextRevision();
    this.playhead = t, this.publishedRevision = o, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (t) => cs(t, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (t) => cs(t, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (t) => cs(t, e, "locked")
    );
  }
  promoteTake(e, t) {
    return this.runTimelineMutation(
      `Promote take ${t} on ${e}`,
      (o) => Jn(o, e, t)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (t) => xc(t, e));
  }
  addFalTakeCandidates(e, t) {
    return this.runTimelineMutation("添加生成候选", (o) => _c(o, e, t));
  }
  adoptFalTake(e) {
    const t = this.runTimelineMutation("采用到主轨 V1", (o) => Ac(o, e));
    if (t) {
      const o = Yt(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return t;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (t) => Is(t, e, t.playhead)
    );
  }
  splitClipAtFrame(e, t) {
    const o = this.history.current.settings.fps, i = Math.max(0, Math.round(t));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => Is(n, e, ae(i, o))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((d) => d.kind === "video").length + 1;
    let i = `trk_v${o}`, n = o;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_v${n}`;
    const a = {
      id: i,
      name: `V${o} 叠加画面`,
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
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let i = `trk_a${o}`, n = o;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_a${n}`;
    const a = {
      id: i,
      name: `A${o} 辅助音频`,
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
  insertMediaClip(e, t) {
    return this.runTimelineMutation(
      `Insert media ${t.label} onto ${e}`,
      (o) => {
        const i = o.settings.fps, n = o.tracks.find((g) => g.id === e);
        if (!n)
          throw new $t(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new $t(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && t.kind !== "audio")
          throw new $t(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && t.kind === "audio")
          throw new $t(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(t.durationFrames)
        );
        let c = Math.max(0, Math.round(t.atFrame)), l = o;
        if (t.mode === "append") {
          let g = 0;
          for (const v of n.clips)
            g = Math.max(
              g,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          c = g;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((v) => {
          const x = v.timelineStart.value, _ = x + v.sourceRange.duration.value;
          return x < c + a && _ > c;
        }) && (l = {
          ...o,
          tracks: o.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((x) => x.timelineStart.value + x.sourceRange.duration.value > c ? {
                ...x,
                timelineStart: ae(
                  x.timelineStart.value + a,
                  i
                )
              } : x)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const g of l.tracks)
          for (const v of g.clips) d.add(v.id);
        const m = `clip_bin_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = m, f = 2;
        for (; d.has(u); )
          u = `${m}_${f}`, f += 1;
        const S = {
          id: u,
          name: t.label,
          sourceRange: _e(
            ae(0, i),
            ae(a, i)
          ),
          timelineStart: ae(c, i),
          mediaRef: {
            uri: `ovs://media/${t.mediaAssetId}`,
            kind: t.kind,
            availableRange: _e(
              ae(0, i),
              ae(a, i)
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
            mediaAssetId: t.mediaAssetId,
            mediaDurationFrames: a
          }
        };
        return to(l, e, S);
      }
    );
  }
  moveClip(e, t, o, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${t}@${o.value}`,
      (n) => zn(n, e, t, o, i)
    );
  }
  trimClip(e, t, o) {
    return this.runTimelineMutation(
      `Trim ${t} of ${e} by ${o.value}`,
      (i) => Mo(i, e, t, o)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (t) => qr(t, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (t) => Qr(t, e)
    );
  }
  upsertSubtitleCue(e, t, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${t}`,
      (i) => Jr(i, e, t, o)
    );
  }
  deleteSubtitleCue(e, t, o) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${o} on ${t}`,
      (i) => Xr(i, e, t, o)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, t, o) {
    const i = ka.parse(o), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
      (d) => d.id === t && d.kind === "color_grade"
    );
    if (!a || !c || c.kind !== "color_grade")
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${t}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (u) => u.id === t && u.kind === "color_grade" ? { ...u, params: i } : u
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
  setClipTransition(e, t, o) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const a = o ? Gn.parse(o) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${t} transition (${a.presetId}) on ${e}` : `Clear ${t} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const u = { ...m };
            return t === "in" ? a ? u.transitionIn = a : delete u.transitionIn : a ? u.transitionOut = a : delete u.transitionOut, u;
          })
        }))
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, t, o) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = Wn.parse(t), c = Qn(a), l = qn.parse({
      ...c.defaultParams,
      ...o ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((f) => f.id !== e ? f : {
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.metadata?.commercialMotion) return !1;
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
  applyMotion3DScene(e, t) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const n = Un.parse(t), a = this.allocateNextRevision();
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.motion3D && !o.postprocessing)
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
  applyMathExplainerScene(e, t) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const n = Pa.parse(t), a = this.allocateNextRevision();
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.mathExplainer)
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
  applyProgrammaticMotionTemplate(e, t, o) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = Ta.parse(t), c = Yr(a), l = Ma.parse({
      ...c.defaultParams,
      ...o ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((f) => f.id !== e ? f : {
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.metadata?.programmaticMotion) return !1;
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
  updateLut3d(e, t, o, i) {
    const n = Math.min(
      1,
      Math.max(0, Number.isFinite(i) ? i : 1)
    ), a = this.history.current, c = a.nodeGraphs.find((u) => u.id === e), l = c?.nodes.find((u) => u.id === t && u.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = o !== null && !a.luts.some((u) => u.id === o) ? ds.find((u) => u.id === o) : void 0;
    if (o !== null && !a.luts.some((u) => u.id === o) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${t}`,
      apply: (u) => ({
        ...u,
        revision: m,
        luts: d && !u.luts.some((f) => f.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (f) => f.id !== e ? f : {
            ...f,
            nodes: f.nodes.map(
              (S) => S.id === t && S.kind === "lut_3d" ? {
                ...S,
                params: { lutId: o, intensity: n }
              } : S
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, t, o) {
    const n = this.history.current.nodeGraphs.find((d) => d.id === e), a = n?.nodes.find((d) => d.id === t);
    if (!n || !a)
      return !1;
    const c = o ?? !a.enabled;
    if (c === a.enabled)
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${t}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (u) => u.id === t ? { ...u, enabled: c } : u
            )
          }
        )
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, t = {}) {
    return Cs(this.getAuthoritativeProject(), e, {
      ...t,
      provider: this.exportProvider
    });
  }
  planExport(e, t = {}) {
    const o = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${o.exportManifests.length + 1}`, a = nc(
      { ...o, revision: i },
      e,
      {
        ...t,
        id: n,
        provider: this.exportProvider
      }
    ), c = Cs(
      {
        ...o,
        revision: i,
        exportManifests: [...o.exportManifests, a]
      },
      e,
      {
        ...t,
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
    const t = e.trim();
    if (!t || t === this.history.current.name)
      return !1;
    const o = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${t}」`,
      apply: (n) => ({
        ...n,
        name: t,
        revision: o,
        updatedAt: i
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const t = this.getAuthoritativeProject(), o = Ra(t, e);
    if (!o.ok)
      return this.lastTimelineError = o.message, this.emit(), o;
    const n = o.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", l = Fe[c], d = {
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
      apply: (f) => {
        const S = (f.pendingBotPatches ?? []).filter(
          (x) => x.patchId !== n.patchId
        ), g = (f.botPresence ?? []).filter(
          (x) => x.botId !== m.botId
        ), v = (f.botActions ?? []).slice(-49);
        return {
          ...f,
          revision: u,
          updatedAt: a,
          pendingBotPatches: [...S, n],
          botPresence: [...g, m],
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
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), o;
  }
  acceptBotPatch(e) {
    const t = this.getAuthoritativeProject(), o = (t.pendingBotPatches ?? []).find(
      (S) => S.patchId === e
    );
    if (!o)
      return { ok: !1, error: `未找到提案 ${e}` };
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = {
      ...o,
      mode: "human_confirmed_apply",
      expectedRevision: t.revision
    };
    let a;
    try {
      a = xa(t, n, {
        timestamp: i
      });
    } catch (S) {
      const g = S instanceof Error ? S.message : String(S);
      return this.lastTimelineError = g, this.emit(), { ok: !1, error: g };
    }
    const c = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", l = Fe[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: o.authorBotId,
      role: c,
      targetAnchor: o.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${o.summaryZh ?? l.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), u = a.pendingBotPatches ?? [], f = {
      ...a,
      revision: m,
      updatedAt: i,
      botPresence: (a.botPresence ?? []).map(
        (S) => S.botId === o.authorBotId ? {
          ...S,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: i
        } : S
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
      label: `采纳 Bot 提案：${o.summaryZh ?? e}`,
      apply: () => f
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((n) => n.patchId === e))
      return !1;
    const o = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: o,
        updatedAt: i,
        pendingBotPatches: (n.pendingBotPatches ?? []).filter(
          (a) => a.patchId !== e
        )
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const t = this.getAuthoritativeProject(), o = (t.pendingBotPatches ?? []).find(
      (l) => l.patchId === e
    );
    if (!o) return null;
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = `${o.patchId}_r${Date.now().toString(36).slice(-3)}`, a = {
      ...o,
      patchId: n,
      expectedRevision: t.revision,
      mode: "propose_only",
      ...o.gradeParams ? {
        gradeParams: {
          ...o.gradeParams,
          temperature: Math.max(
            -1,
            Math.min(1, (o.gradeParams.temperature ?? 0.25) + 0.1)
          ),
          contrast: Math.max(
            0.5,
            Math.min(1.5, (o.gradeParams.contrast ?? 1.08) + 0.04)
          )
        }
      } : {},
      summaryZh: `${o.summaryZh ?? "优化提案"}（重算精修版）`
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
  setBotPresence(e, t) {
    const o = e.map(
      (c) => _a.parse(c)
    ), i = t ? Aa.parse(t) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: n,
        updatedAt: a,
        botPresence: o,
        ...i ? {
          botActions: [
            ...(c.botActions ?? []).slice(-49),
            i
          ]
        } : {}
      })
    }), this.publishedRevision = n, this.emit();
  }
  setOrcaConnection(e, t = !0) {
    const o = this.getAuthoritativeProject(), i = o.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = Ba.parse({
      ...i,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), c = (l) => l.id === o.id ? { ...l, revision: a, orcaConnection: {
      ...n,
      ...l.orcaConnection,
      ...e,
      lastSyncAtIso: n.lastSyncAtIso
    } } : l;
    t ? this.history.execute({ label: `更新 Orca 协同状态 (${n.liveSyncPhase})`, apply: c }) : this.history.patchSnapshots(c), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const t = Ea.parse(e), o = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${t.status})`,
      apply: (i) => ({
        ...i,
        revision: o,
        githubBinding: t
      })
    }), this.publishedRevision = o, this.emit();
  }
  /**
   * Executes the real 0-MCP local 4-Bot 15s brand promo pipeline (`<= 10s`).
   * Emits live `botPresence` and `botActions` across all 4 canonical Bot roles,
   * populates playable timeline clips + WebGPU grade + audio beat markers, and
   * queues ready-to-compare Bot proposals in the Proposal Inbox.
   */
  async runFourBotDemoPipeline(e) {
    const t = Date.now(), o = e?.templateId ?? "brand-15s-flagship", i = e?.promptZh ?? (o === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : o === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: i,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: o === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: o === "tech-unboxing-15s" ? 128 : 120
    });
    const n = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = n.tracks.find((g) => g.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Fe["director-bot"].displayNameZh,
        colorHex: Fe["director-bot"].colorHex,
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
        displayNameZh: Fe["visual-grade-bot"].displayNameZh,
        colorHex: Fe["visual-grade-bot"].colorHex,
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
        displayNameZh: Fe["audio-beat-bot"].displayNameZh,
        colorHex: Fe["audio-beat-bot"].colorHex,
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
        displayNameZh: Fe["edit-export-bot"].displayNameZh,
        colorHex: Fe["edit-export-bot"].colorHex,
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
    ], f = this.allocateNextRevision(), S = [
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
      apply: (g) => ({
        ...g,
        name: o === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : o === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: f,
        updatedAt: a,
        botPresence: m,
        botActions: [...(g.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: S
      })
    }), this.publishedRevision = f, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - t,
      patchIds: S.map((g) => g.patchId),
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
    const t = e.trim();
    if (!t)
      return {
        ok: !1,
        kind: "bot_patch",
        summaryZh: "请输入想要 Bot 调整的指令",
        error: "EMPTY_INSTRUCTION"
      };
    const o = t.toLowerCase();
    if (o.includes("github") || t.includes("提交") || t.includes("备份") || t.includes("分支") || o.includes("pr") || t.includes("评审") || o.includes("commit") || o.includes("push")) {
      const l = t.includes("分支") || o.includes("branch") ? "create_variant_branch" : o.includes("pr") || t.includes("评审") ? "open_review_pr" : t.includes("初始化") || t.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: l,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${l}）`
      };
    }
    const i = this.getAuthoritativeProject(), n = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (t.includes("暖") || t.includes("冷") || t.includes("亮") || t.includes("暗") || t.includes("调色") || t.includes("电影") || t.includes("对比") || t.includes("饱和") || o.includes("warm") || o.includes("cool") || o.includes("color") || o.includes("grade")) {
      const l = t.includes("冷") || o.includes("cool"), d = t.includes("亮") || o.includes("bright");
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
        summaryZh: `调色方案：${t}`,
        targetAnchor: "zone:preview"
      };
    } else if (t.includes("节拍") || t.includes("卡点") || t.includes("重拍") || t.includes("副歌") || t.includes("配音") || t.includes("人声") || t.includes("音频") || t.includes("背景") || o.includes("beat") || o.includes("audio") || o.includes("voice"))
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
        summaryZh: `节拍与混音方案：${t}`,
        targetAnchor: "track:A1"
      };
    else if (t.includes("字幕") || t.includes("标题") || t.includes("片头") || t.includes("片尾") || t.includes("模板") || o.includes("subtitle") || o.includes("caption") || o.includes("title"))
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
              text: t.length > 28 ? `${t.slice(0, 28)}…` : t,
              startSec: 0,
              durationSec: 4
            }
          }
        ],
        summaryZh: `字幕与标版方案：${t}`,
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
        summaryZh: `镜头节奏方案：${t}`,
        targetAnchor: l ? `clip:${l.id}` : "track:V1"
      };
    }
    const c = this.proposeBotPatch({
      schemaVersion: wa,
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
    const t = e[e.length - 1];
    try {
      this.mergeExternalProjectDocumentInternal(t, {
        preserveLocalTracks: !0
      });
    } catch (o) {
      console.error("[WorkbenchStore] failed to flush buffered external sync:", o), this.emit();
    }
    return e.length;
  }
  /**
   * Merges an external `.ovs.json` update (e.g. from Orca Bots Live Sync) while
   * preserving non-conflicting concurrent local edits to distinct entity IDs.
   * Buffers automatically during active human timeline drag/trim transactions.
   */
  mergeExternalProjectDocument(e) {
    const t = Dt.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(t);
      return;
    }
    this.mergeExternalProjectDocumentInternal(t, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, t) {
    const o = this.getAuthoritativeProject(), i = /* @__PURE__ */ new Map();
    for (const g of o.pendingBotPatches ?? [])
      i.set(g.patchId, g);
    for (const g of e.pendingBotPatches ?? [])
      i.set(g.patchId, g);
    const n = /* @__PURE__ */ new Map();
    for (const g of o.botPresence ?? [])
      n.set(g.botId, g);
    for (const g of e.botPresence ?? [])
      n.set(g.botId, g);
    const a = /* @__PURE__ */ new Map();
    for (const g of o.botActions ?? [])
      a.set(g.id, g);
    for (const g of e.botActions ?? [])
      a.set(g.id, g);
    const c = this.adoptedExternalProposalIds.get(o.id), l = new Map(
      (o.pendingTimelineProposals ?? []).map((g) => [g.proposalId, g])
    );
    for (const g of e.pendingTimelineProposals ?? [])
      c?.has(g.proposalId) || l.set(g.proposalId, g);
    const d = new Map(
      (o.pendingNeedsMeCards ?? []).map((g) => [g.decisionId, g])
    );
    for (const g of e.pendingNeedsMeCards ?? [])
      d.set(g.decisionId, g);
    const m = t.preserveLocalTracks ? o.tracks : e.tracks.map((g) => {
      const v = o.tracks.find((T) => T.id === g.id);
      if (!v) return g;
      const x = new Set(g.clips.map((T) => T.id)), _ = v.clips.filter(
        (T) => !x.has(T.id)
      );
      return _.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ..._]
      };
    }), u = Math.max(e.revision, this.publishedRevision) + 1, f = Dt.parse({
      ...t.preserveLocalTracks ? o : e,
      revision: u,
      tracks: m,
      botPresence: Array.from(n.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
      pendingTimelineProposals: Array.from(l.values()),
      pendingNeedsMeCards: Array.from(d.values()),
      ...e.orcaConnection ?? o.orcaConnection ? {
        orcaConnection: {
          ...o.orcaConnection ?? {},
          ...e.orcaConnection ?? {},
          lastSyncAtIso: (/* @__PURE__ */ new Date()).toISOString()
        }
      } : {},
      ...e.githubBinding ?? o.githubBinding ? {
        githubBinding: e.githubBinding ?? o.githubBinding
      } : {}
    });
    if (!this.hasMeaningfulExternalSyncDiff(o, f)) {
      t.preserveLocalTracks || (this.liveProjectBaseline = f), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(o, f) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${u}`,
      apply: () => f
    }) : this.history.patchSnapshots((g) => g === o ? f : g), this.publishedRevision = u, this.lastTimelineError = null, t.preserveLocalTracks || (this.liveProjectBaseline = f, this.projectLoadEpoch++, this.projectChatEpoch++);
    const S = ls(o, f);
    S && this.choreographer.startChoreography(S, void 0, !1), this.syncChoreographerLiveState(f), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Na(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const t = this.getAuthoritativeProject(), o = Oa(t, e);
    return o.ok && (this.history.execute({
      label: `收到时间线提案：${o.proposal.actionBubbleZh}`,
      apply: () => ({
        ...o.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), o;
  }
  applyTimelineEditProposal(e, t = "human-workbench") {
    const o = this.getAuthoritativeProject(), i = typeof t == "string" ? { actor: t, needsMeApproved: !1 } : {
      actor: t.actor ?? "human-workbench",
      needsMeApproved: t.needsMeApproved ?? !1,
      approvedDecisionId: t.approvedDecisionId
    }, n = Da(o, {
      proposalId: e,
      expectedRevision: o.revision,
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
    this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = a;
    let l = this.adoptedExternalProposalIds.get(o.id);
    return l || (l = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(o.id, l)), l.add(e), c.selectedClipId !== o.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...n,
      appliedRevision: a,
      project: c
    };
  }
  autoAdoptEligibleTimelineProposals() {
    const e = this.getAuthoritativeProject();
    if (e.permissionMode !== "generate_without_asking" && e.permissionMode !== "auto_execute")
      return;
    const t = this.adoptedExternalProposalIds.get(e.id), o = [...e.pendingTimelineProposals ?? []];
    for (const i of o)
      t?.has(i.proposalId) || i.requiresNeedsMe || i.appliedToMainTrack || i.operations.some((n) => n.op === "ripple_delete_clip") || this.applyTimelineEditProposal(i.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const o = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (n) => n.proposalId === e
    );
    if (!o) return !1;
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
          (a) => a.decisionId !== o.needsMeDecisionId && a.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = i, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, t) {
    const o = $a.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[o],
      apply: (m) => ({
        ...m,
        revision: i,
        updatedAt: n,
        permissionMode: o
      })
    }), this.publishedRevision = i, this.emit(), !(o === "generate_without_asking" || o === "auto_execute"))
      return t?.syncPermissionMode ? Promise.resolve(t.syncPermissionMode(o)).then(() => {
      }) : Promise.resolve();
    const c = this.getAuthoritativeProject().id, l = this.projectChatEpoch, d = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(c, l)) return !1;
        const f = this.getAuthoritativeProject().permissionMode;
        return f === "generate_without_asking" || f === "auto_execute";
      };
      if (!m() || (t?.syncPermissionMode && await Promise.resolve(t.syncPermissionMode(o)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const u = [...this.getCollaborationRoom().messages];
      for (const f of u) {
        if (!m()) break;
        const S = this.getCollaborationRoom().messages.find(
          (T) => T.messageId === f.messageId
        ), g = S?.turnTrace?.actionExecution;
        if (!S || !g || (S.messageId.startsWith("msg_orca_history_") || S.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(c)?.has(S.messageId)) continue;
        if ((g.pendingMediaAuthorizations?.length ?? 0) > 0 && t?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          S.messageId,
          t,
          m
        ), !m()) break;
        const x = this.getCollaborationRoom().messages.find(
          (T) => T.messageId === f.messageId
        ), _ = x?.turnTrace?.actionExecution;
        if (x && _?.pendingActions && We(_) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(c, _.batchKey),
          x
        ) && (!_.pendingActions.some(
          (D) => D.type === "import_local_media"
        ) || t?.importMedia || t?.prepareMedia))
          try {
            await this.applyChatActions(
              x,
              _,
              _.pendingActions,
              t?.importMedia,
              t?.prepareMedia,
              !1,
              m
            );
          } catch {
          }
      }
    });
    return this.autonomousDrainQueue = d.catch(() => {
    }), d;
  }
  async drainPendingMediaAuthorizationsForMessage(e, t, o) {
    if (!t.prepareMedia) return;
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((l) => l.messageId === e), a = n?.turnTrace?.actionExecution;
    if (!n || !a || !a.pendingMediaAuthorizations?.length) return;
    const c = this.collectMessageBatchLockKeys(i.id, n, a.batchKey);
    if (this.tryAcquireBatchLocks(c))
      try {
        const l = [...a.pendingMediaAuthorizations ?? []];
        for (const d of l) {
          if (!o()) break;
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((g) => g.messageId === e), u = m?.turnTrace?.actionExecution;
          if (!m || !u || !u.pendingMediaAuthorizations?.some((g) => g.requestId === d.requestId))
            continue;
          const f = {
            type: "import_local_media",
            filePath: d.filePath,
            targetTrack: d.targetTrack,
            startFrame: d.startFrame,
            startSec: d.startSec,
            title: d.title,
            ...d.replaceTrack !== void 0 ? { replaceTrack: d.replaceTrack } : {}
          }, S = (g, v = !0) => {
            const x = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, T = _.turnTrace?.actionExecution ?? u, D = v ? (T.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== d.requestId) : T.pendingMediaAuthorizations ?? [], w = (T.pendingActions?.length ?? 0) + D.length;
            this.commitChatActions(x, _, {
              ...T,
              pendingMediaAuthorizations: D,
              proposalCount: w,
              skippedCount: T.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...T.warnings ?? [], g])],
              status: T.appliedCount > 0 ? "applied" : w > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const g = await t.prepareMedia(f, u.batchKey).catch((v) => ({
              error: v instanceof Error ? v.message : "无法核验本机素材。"
            }));
            if (!o()) break;
            if ("error" in g) {
              S(g.error, !0);
              continue;
            }
            if ("ready" in g && g.ready && t.importMedia) {
              const v = await t.importMedia(g.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!o()) break;
              if (!v.ok) {
                S(v.error, !0);
                continue;
              }
              const x = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((p) => p.messageId === m.messageId) ?? m, T = _.turnTrace?.actionExecution ?? u;
              if (!T.pendingMediaAuthorizations?.some((p) => p.requestId === d.requestId))
                continue;
              const D = ps(
                x,
                [{ action: { ...f, filePath: g.filePath }, media: v.media }],
                d.requestId
              ), w = ot(D.project);
              if (!D.appliedCount || !w.valid) {
                S(
                  D.warnings[0] ?? w.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const H = (T.pendingMediaAuthorizations ?? []).filter(
                (p) => p.requestId !== d.requestId
              ), $ = (T.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(D.project, _, {
                ...T,
                pendingMediaAuthorizations: H,
                proposalCount: $,
                appliedCount: T.appliedCount + D.appliedCount,
                summaryZh: D.summaryZh,
                status: "applied"
              });
            }
          } catch (g) {
            o() && S(g instanceof Error ? g.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(c);
      }
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((o) => o.entryId === e.entryId)) return;
    const t = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (o) => ({
        ...o,
        revision: t,
        updatedAt: e.createdAtIso,
        costLedger: [...o.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, yn(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = t, this.emit();
  }
  updateBudgetGuard(e) {
    const t = this.getAuthoritativeProject(), o = ja.parse({
      ...t.budgetGuard ?? La,
      ...e,
      autoFallbackToAskOnCap: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${o.runCostCapUsd.toFixed(2)} / $${o.projectCostCapUsd.toFixed(2)} / $${o.cycleCostCapUsd.toFixed(2)})`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        budgetGuard: o
      })
    }), this.publishedRevision = i, this.emit(), o;
  }
  updateModelPoolConfig(e) {
    const t = this.getAuthoritativeProject(), o = Fa.parse({
      ...t.modelPoolConfig ?? ys,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${o.enabledModelIds.length} 个云端模型）`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        modelPoolConfig: o
      })
    }), this.publishedRevision = i, this.emit(), o;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const o = this.getAuthoritativeProject().modelPoolConfig ?? ys;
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
      (n) => Ua({
        ...n,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const t = this.getAuthoritativeProject(), o = Ha.parse({
      ...t.autoApprovePolicy ?? Ga,
      ...e
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: o.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        autoApprovePolicy: o
      })
    }), this.publishedRevision = i, this.emit(), o;
  }
  planExecution(e) {
    const t = this.getAuthoritativeProject(), o = Ka(t, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const i = o.needsMeCard, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = Dt.parse({
        ...t,
        revision: n,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(t.pendingNeedsMeCards ?? []).filter(
            (l) => l.decisionId !== i.decisionId && l.planId !== o.proposal.planId
          ),
          i
        ]
      });
      return this.activeExecutionPlan = {
        ...o.proposal,
        baseRevision: n
      }, this.history.execute({
        label: `生成前成本预算评估 (${o.proposal.planId})`,
        apply: () => c
      }), this.publishedRevision = n, this.emit(), {
        ...o,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), o;
  }
  approveExecutionPlan(e) {
    const t = this.getAuthoritativeProject(), o = bn(t, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!o.ok) {
      if (o.replannedProposal && (this.activeExecutionPlan = o.replannedProposal), o.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${o.code})`,
          apply: (f) => ({
            ...f,
            revision: u,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(f.pendingNeedsMeCards ?? []).filter(
                (S) => S.planId !== e.plan.planId
              ),
              o.needsMeCard
            ]
          })
        }), this.publishedRevision = u;
      }
      return this.emit(), o;
    }
    if (o.cancelled) {
      this.activeExecutionPlan = null;
      const u = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (f) => ({
          ...f,
          revision: u,
          updatedAt: i,
          pendingNeedsMeCards: (f.pendingNeedsMeCards ?? []).filter(
            (S) => S.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = u, this.emit(), o;
    }
    const n = this.allocateNextRevision(), a = {
      ...t,
      revision: n,
      updatedAt: i,
      ...o.updatedBudgetGuard ? { budgetGuard: o.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (t.pendingNeedsMeCards ?? []).filter(
        (u) => u.planId !== e.plan.planId
      )
    }, c = {
      ...o.approvedPlan,
      baseRevision: n
    }, l = bn(a, {
      plan: c,
      action: "approve_plan",
      timestampIso: i
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, m = l.ok && !l.cancelled ? l.approvalToken : o.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = n, this.emit(), {
      ...o,
      approvedPlan: d,
      approvalToken: m
    };
  }
  async executeActivePlanDemo(e = {}) {
    return this.executeActivePlan(async (t) => e.simulateFailureStepId && t.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
      ok: !0,
      actualCostUsd: t.estimatedCostUsd,
      outputUri: `ovs://generated/${t.stepId}_${t.inputFingerprintSha256.slice(0, 8)}.mov`
    });
  }
  async executeActivePlanWithFal(e) {
    const t = this.executionRequests, o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const a = o.get(n.stepId) ?? e(n, t.find((d) => d.stepId === n.stepId));
      o.set(n.stepId, a);
      const { result: c, ledger: l } = await a;
      return l && i.set(n.stepId, l), c;
    }, i);
  }
  async executeActivePlan(e, t) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await Za(i, o, {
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
      (u) => u.planId !== o.planId
    ), m = n.needsMeCard ? [...d, n.needsMeCard] : d;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: c,
        permissionMode: n.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...n.newLedgerEntries.map((f) => t?.get(f.stepId) ?? f)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            yn(u.costLedger)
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
    const e = this.getAuthoritativeProject(), t = (/* @__PURE__ */ new Date()).toISOString(), o = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: is({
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
        cachedAtIso: t
      },
      {
        stepId: "step_clip_02",
        targetClipIds: ["clip_hero"],
        fingerprintSha256: is({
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
        cachedAtIso: t
      },
      {
        stepId: "step_audio_bgm",
        targetClipIds: ["clip_bgm_01"],
        fingerprintSha256: is({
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
        cachedAtIso: t
      }
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (n) => ({
        ...n,
        revision: i,
        updatedAt: t,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: o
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
  triggerMultiBotConflict(e, t = {}) {
    const o = this.getAuthoritativeProject(), i = (o.conflictSessions ?? []).find(
      (u) => u.status === "open" || u.status === "escalated_manual"
    ), n = i && e.length === 1 ? Va(o, i, e[0], t) : za(o, e, t), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
      ...(o.conflictSessions ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      l
    ], m = [
      ...(o.pendingNeedsMeCards ?? []).filter(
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
    const e = this.getAuthoritativeProject(), t = e.tracks.find((n) => n.kind === "video")?.clips[1]?.id ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero", o = {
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
      targetAnchor: `clip:${t}`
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
          clipId: t,
          payload: { toleranceSec: 1.2 }
        }
      ],
      summaryZh: "音频节拍 Bot：副歌重拍精准卡点与人声压低背景乐",
      targetAnchor: `clip:${t}`
    };
    return this.triggerMultiBotConflict([o, i], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const t = this.getAuthoritativeProject(), o = Wa(t, e);
    if (!o.ok) {
      if (o.needsMeCard) {
        const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${o.code})`,
          apply: (m) => ({
            ...m,
            revision: l,
            updatedAt: d,
            conflictSessions: (m.conflictSessions ?? []).map(
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: l,
                sourcePatches: u.sourcePatches.map((f) => ({
                  ...f,
                  expectedRevision: l
                })),
                candidates: u.candidates.map((f) => ({
                  ...f,
                  patchPayload: {
                    ...f.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : u
            ),
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (u) => u.conflictId !== e.conflictId
              ),
              o.needsMeCard
            ]
          })
        }), this.publishedRevision = l, this.emit();
      }
      return o;
    }
    const i = this.allocateNextRevision(), n = i === o.project.revision ? o.project.conflictAuditLog : (o.project.conflictAuditLog ?? []).map(
      (l) => l.auditId === o.auditRecord.auditId ? Object.freeze({ ...l, appliedRevision: i }) : l
    ), a = {
      ...o.project,
      revision: i,
      conflictAuditLog: n
    }, c = n?.[n.length - 1] ?? o.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${o.chosenCandidate.origin})`,
      apply: () => a
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...o,
      auditRecord: c,
      project: a
    };
  }
  rollbackConflictResolution(e) {
    const t = this.getAuthoritativeProject(), o = qa(t, e);
    if (!o.ok)
      return o;
    const i = this.allocateNextRevision(), n = {
      ...o.project,
      revision: i
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...o,
      project: n
    };
  }
  upsertPendingNeedsMeCard(e) {
    const t = Qa.parse(e), o = this.getAuthoritativeProject(), i = o.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === t.decisionId), a = n >= 0 ? i.map((m, u) => u === n ? t : m) : [...i, t], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = o.id;
    this.history.patchSnapshots((m) => m.id !== d ? m : {
      ...m,
      revision: c,
      updatedAt: l,
      pendingNeedsMeCards: a
    }), this.publishedRevision = c, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const t = this.getAuthoritativeProject();
    if (!(t.pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const o = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString(), n = t.id;
    this.history.patchSnapshots((a) => a.id !== n ? a : {
      ...a,
      revision: o,
      updatedAt: i,
      pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
        (c) => c.decisionId !== e
      )
    }), this.publishedRevision = o, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((n) => n.decisionId === e))
      return;
    const o = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (n) => ({
        ...n,
        revision: o,
        updatedAt: i,
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== e
        )
      })
    }), this.publishedRevision = o, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const t = this.getAuthoritativeProject();
    return t.collaborationRoom ? t.collaborationRoom : ct(
      e.length > 0 ? e : St(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, t) {
    const o = this.getAuthoritativeProject(), i = o.collaborationRoom ?? ct(
      St(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    ), n = {
      ...i,
      roomMode: t?.roomMode ?? i.roomMode,
      linkedBotIds: t?.linkedBotIds ? [...t.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((l) => l.id === o.id ? {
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
    const t = Array.isArray(e) ? e : [];
    this.discoveredBots = t;
    const o = this.getAuthoritativeProject(), i = o.collaborationRoom, n = { ...ct(
      t,
      i?.messages,
      i?.defaultResponderBotId ?? o.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: c } = n, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === o.id ? {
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
  markTerminalHistoryPaired(e, t) {
    let o = this.pairedTerminalHistoryIds.get(e);
    o || (o = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, o)), o.add(t);
  }
  isTerminalHistoryMessagePaired(e, t) {
    return this.pairedTerminalHistoryIds.get(e)?.has(t) ?? !1;
  }
  recordMessageActionPayload(e, t, o) {
    if (!o) return;
    let i = this.messageActionPayloads.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, i)), i.set(t, o);
  }
  getMessageActionPayload(e, t, o) {
    const i = o?.get(t.messageId);
    if (i) return i;
    const n = this.messageActionPayloads.get(e)?.get(t.messageId);
    if (n) return n;
    const a = ko(t.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (t.senderType === "bot")
      return ko(yo(t.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, t, o, i = !1) {
    if (!Ve(o) || o.senderType !== "bot")
      return;
    const n = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), a = at(o), c = o.turnTrace?.turnId, l = this.pairedTerminalHistoryIds.get(e), d = i ? bo(
      o.senderType,
      o.senderId,
      yo(o.content).displayText || o.content
    ) : void 0, m = t.filter((u) => {
      if (u.messageId === o.messageId || l?.has(u.messageId) || u.senderType !== "bot" || u.senderId !== o.senderId || rt(u) || Ve(u) || !fs(u)) return !1;
      const f = u.turnTrace?.turnId;
      if (!!(f && !f.startsWith("side_") && !f.startsWith("msg_orca_history_"))) {
        if (f !== c) return !1;
      } else if (!Jt(a, at(u)) || i && d && bo(
        u.senderType,
        u.senderId,
        yo(u.content).displayText || u.content
      ) !== d)
        return !1;
      return (Date.parse(u.createdAtIso) || 0) >= n - Ct;
    });
    if (m.length !== 0)
      return m.find((u) => (Date.parse(u.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, t = [], o = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(t);
    const i = e.map((u) => It.parse(u)), n = this.getCollaborationRoom(t), a = this.getAuthoritativeProject().id, c = [];
    for (const u of i) {
      if (Ve(u) && u.turnTrace?.state === "working") {
        const f = this.findMatchingTerminalHistoryForOptimistic(
          a,
          [...n.messages, ...c],
          u
        );
        if (f) {
          this.markTerminalHistoryPaired(a, f.messageId), this.recordConvergedLinks(a, [{
            fromId: u.messageId,
            fromTurnId: u.turnTrace?.turnId,
            toId: f.messageId,
            toTurnId: f.turnTrace?.turnId,
            fromBatchKey: ze(u),
            toBatchKey: ze(f)
          }]);
          continue;
        }
      }
      c.push(u);
    }
    if (c.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), this.getCollaborationRoom(t);
    const l = {
      ...n,
      messages: [...n.messages, ...c]
    }, d = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return o ? this.history.execute({
      label: "追加协作消息",
      apply: (u) => ({
        ...u,
        revision: d,
        updatedAt: m,
        collaborationRoom: l
      })
    }) : this.history.patchSnapshots((u) => {
      if (u.id !== a) return u;
      const f = u.collaborationRoom ?? ct(t, [], u.defaultResponderBotId);
      return {
        ...u,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...f, messages: [...f.messages, ...c] }
      };
    }), this.publishedRevision = d, this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), l;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, t) {
    const o = this.getAuthoritativeProject().collaborationRoom;
    if (!o) return;
    const i = o.messages.find((l) => l.messageId === e);
    if (i) return i;
    const n = this.getAuthoritativeProject().id, a = this.convergedMessageTargets.get(n);
    if (!a) return;
    let c = a.get(e) ?? (t ? a.get(`turn:${t}`) : void 0);
    for (let l = 0; l < 4 && c; l += 1) {
      const d = o.messages.find((m) => m.messageId === c);
      if (d) return d;
      c = a.get(c);
    }
  }
  recordConvergedLinks(e, t) {
    if (t.length === 0) return;
    let o = this.convergedMessageTargets.get(e);
    o || (o = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, o));
    let i = this.convergedBatchAliases.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, i));
    const n = (a, c) => {
      if (!a || !c || a === c) return;
      let l = i.get(a);
      l || (l = /* @__PURE__ */ new Set(), i.set(a, l)), l.add(c);
      let d = i.get(c);
      d || (d = /* @__PURE__ */ new Set(), i.set(c, d)), d.add(a);
    };
    for (const a of t)
      o.set(a.fromId, a.toId), a.fromTurnId && !a.fromTurnId.startsWith("side_") && !a.fromTurnId.startsWith("msg_orca_history_") && o.set(`turn:${a.fromTurnId}`, a.toId), n(a.fromBatchKey, a.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...t) {
    const o = /* @__PURE__ */ new Set(), i = [];
    for (const a of t)
      a && !o.has(a) && (o.add(a), i.push(a));
    const n = this.convergedBatchAliases.get(e);
    for (; i.length > 0; ) {
      const a = i.shift(), c = n?.get(a);
      if (c)
        for (const l of c)
          o.has(l) || (o.add(l), i.push(l));
    }
    return [...o];
  }
  isConvergedBatchSettled(e, t, o) {
    if (t.some((l) => this.chatBatchReceipts.get(e.id, l) === "settled"))
      return !0;
    const i = o?.turnTrace?.actionExecution, n = i?.status, a = We(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !a)
      return !0;
    const c = e.collaborationRoom?.executedActionBatchKeys;
    return !!(c?.length && n !== "proposed" && !a && t.some((l) => c.includes(l)));
  }
  async mergeOrcaGroupHistory(e, t) {
    const o = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = o.tracks.flatMap(
      (y) => y.clips.map((N) => N.mediaRef.uri)
    ), a = (y) => y.messageId.startsWith("msg_orca_history_") || !!y.turnTrace?.turnId?.startsWith("msg_orca_history_"), c = (y) => {
      if (this.pairedTerminalHistoryIds.get(o.id)?.has(y.messageId))
        return !0;
      if (y.senderType !== "bot" || !y.content.trim()) return !1;
      const N = y.turnTrace?.state;
      if (!(N === void 0 || N === "done" || N === "blocked" || N === "interrupted")) return !1;
      const U = at(y), Q = Date.parse(y.createdAtIso) || 0, V = y.turnTrace?.turnId, ce = !!(V && !V.startsWith("side_") && !V.startsWith("msg_orca_history_"));
      return i.messages.some((Y) => {
        if (Y.senderType !== "bot" || Y.senderId !== y.senderId || !Ve(Y)) return !1;
        const ue = at(Y), se = Y.turnTrace?.startedAtMs ?? (Date.parse(Y.createdAtIso) || 0);
        if (Y.turnTrace?.state === "working")
          return ce ? V === Y.turnTrace?.turnId : Jt(ue, U) && se <= Q + Ct;
        if (Y.turnTrace?.state === "done") {
          const K = Y.turnTrace.completedAtMs ?? (Date.parse(Y.createdAtIso) || se);
          return Jt(ue, U) && se <= Q + Ct && Q <= K + Dn;
        }
        return !1;
      });
    }, l = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const y of e) {
      y.turnTrace?.turnId && l.set(y.messageId, y.turnTrace.turnId);
      const N = y.senderType === "bot" ? "assistant" : y.senderType, L = N === "assistant" ? as(N, y.content) : null, U = !!(y.readOnlySideChat || y.turnTrace?.turnId?.startsWith("side_")), Q = !a(y) || c(y), V = !U && Q && L && L.actions.length === 0 && L.warnings.length === 0 ? rs(L.content, {
        permissionMode: o.permissionMode,
        existingUris: n
      }) : [], ce = y.turnTrace?.actionExecution?.pendingActions?.length ? y.turnTrace.actionExecution.pendingActions : L?.actions.length ? L.actions : V, Y = ko(ce);
      Y && d.set(y.messageId, Y);
    }
    const m = e.flatMap(({ turnTrace: y, ...N }) => {
      const L = N.senderType === "bot" ? "assistant" : N.senderType, U = N.orcaChatId ?? y?.orcaChatId, Q = U ? { orcaChatId: U } : {}, V = {
        ...U ? { orcaChatId: U } : {},
        ...y?.orcaChatEnvironment ? { orcaChatEnvironment: y.orcaChatEnvironment } : {}
      };
      if (!!(N.readOnlySideChat || y?.turnId?.startsWith("side_"))) {
        const K = as(L, N.content)?.content?.trim();
        if (!K) return [];
        const ie = y ? {
          turnId: y.turnId,
          state: y.state,
          toolCalls: y.toolCalls,
          ...V
        } : void 0;
        return [It.parse({
          ...N,
          ...Q,
          readOnlySideChat: !0,
          content: K,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (L === "assistant" && t?.proposeActions) {
        const se = as(L, N.content), K = y?.actionExecution?.pendingActions ?? se?.actions ?? [], ie = y?.actionExecution?.warnings ?? se?.warnings ?? [], Se = { ...N, turnTrace: y }, we = !a(Se) || c(Se), qe = se && we && K.length === 0 && ie.length === 0 ? rs(se.content, {
          permissionMode: o.permissionMode,
          existingUris: n
        }) : [], Qe = K.length > 0 ? K : qe;
        if (se && (Qe.length || ie.length)) {
          const Oe = {
            batchKey: jt(N.messageId, N.messageId),
            appliedCount: 0,
            skippedCount: ie.length,
            proposalCount: Qe.length,
            summaryZh: Qe.length ? "待确认提案" : "未应用时间轴动作",
            status: Qe.length ? "proposed" : "skipped",
            warnings: ie,
            pendingActions: Qe
          };
          return [It.parse({
            ...N,
            ...Q,
            roomMessageId: se.roomMessageId ?? N.roomMessageId,
            content: se.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: y?.turnId ?? N.messageId,
              state: y?.state ?? "done",
              toolCalls: y?.toolCalls ?? [],
              ...V,
              actionExecution: Oe
            }
          })];
        }
      }
      const Y = Ja(L, N.content);
      if (!Y) return [];
      const ue = !!(y && (U || y.state === "working"));
      return [It.parse({
        ...N,
        ...Q,
        ...Y,
        ...ue ? { turnTrace: { ...y, ...V } } : {}
      })];
    });
    if (m.length === 0) return;
    const u = this.getAuthoritativeProject(), f = u.id, S = this.projectLoadEpoch, g = this.getCollaborationRoom(), v = (y) => {
      const N = this.getMessageActionPayload(f, y, d);
      return bo(
        y.senderType,
        y.senderId,
        N ? JSON.stringify([y.content, N]) : y.content
      );
    }, x = ({ senderType: y, senderId: N, content: L }) => bo(y, N, L), _ = ({ senderType: y, senderId: N, roomMessageId: L }) => L && `${y}:${N}:${L.toLowerCase()}`, T = new Map(m.map((y) => [y.messageId, y])), D = new Map(g.messages.map((y) => [y.messageId, y])), w = g.messages.filter((y) => y.turnTrace?.state !== "working"), H = new Set(w.map(_)), $ = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map(), j = (y, N, L) => {
      const U = y.get(N);
      U ? U.push(L) : y.set(N, [L]);
    };
    for (const y of w) {
      const N = v(y), L = x(y);
      if (j($, N, y), j(p, L, y), !y.roomMessageId || y.readOnlySideChat) {
        const U = !!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(f, y, d));
        U || j(W, N, y), (y.readOnlySideChat || !U) && j(B, L, y);
      }
    }
    const F = (y, N) => {
      if (N.senderType !== "bot" || !N.content.trim() || N.senderId !== y.senderId) return !1;
      const L = at(y), U = at(N), Q = y.turnTrace?.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), V = Date.parse(N.createdAtIso) || 0, ce = rt(N), Y = fs(N);
      if (Ve(y)) {
        if (!Y || ce && (!L || U !== L)) return !1;
        const se = N.messageId.startsWith("vg_bot_") ? N.messageId.slice(7) : void 0, K = N.turnTrace?.turnId ?? l.get(N.messageId) ?? se;
        return K && !K.startsWith("side_") && !K.startsWith("msg_orca_history_") ? K === y.turnTrace?.turnId : Jt(L, U) && Q <= V + Ct;
      }
      if (ce) {
        if (!Y && N.turnTrace?.state !== "working") return !1;
        const se = !!(N.turnTrace?.turnId && N.turnTrace.turnId === y.turnTrace?.turnId);
        return (L && U ? L === U : !L && !U || se) && Q <= V + Ct;
      }
      return Y ? (!!(L && U) && L === U || x(N) === x(y)) && Q <= V + Ct : !1;
    }, re = /* @__PURE__ */ new Set(), de = /* @__PURE__ */ new Set(), ge = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set(), Ie = [], O = [];
    for (const y of m) {
      const N = D.get(y.messageId);
      if (N && N.turnTrace?.state !== "working") {
        X.add(y.messageId);
        continue;
      }
      const L = _(y);
      if (L && H.has(L)) {
        X.add(y.messageId);
        continue;
      }
      const U = Date.parse(y.createdAtIso) || 0, Q = v(y), V = x(y), ce = this.getMessageActionPayload(f, y, d), Y = L ? [
        ...W.get(Q) ?? [],
        ...ce ? [] : B.get(V) ?? []
      ] : [
        ...$.get(Q) ?? [],
        ...y.readOnlySideChat ? p.get(V) ?? [] : []
      ];
      if (Y.length > 0) {
        const K = g.messages.find((ie) => {
          if (ie.senderType !== "bot" || ie.turnTrace?.state !== "working" || T.has(ie.messageId) || ke.has(ie.messageId) || !Ve(ie) && !rt(ie) || !F(ie, y)) return !1;
          const Se = ie.turnTrace.startedAtMs ?? (Date.parse(ie.createdAtIso) || 0);
          return U < Se ? !1 : Y.every((we) => {
            const qe = we.turnTrace?.completedAtMs ?? (Date.parse(we.createdAtIso) || 0);
            return qe < Se && U > qe || this.isTerminalHistoryMessagePaired(f, we.messageId);
          });
        });
        if (!K) {
          X.add(y.messageId);
          continue;
        }
        ke.add(K.messageId);
      }
      if (!fs(y) || rt(y)) continue;
      const ue = at(y), se = w.find((K) => {
        if (K.senderType !== "bot" || K.senderId !== y.senderId || rt(K) || K.turnTrace?.state !== "done" || !Ve(K) || K.roomMessageId && y.roomMessageId && K.roomMessageId.toLowerCase() !== y.roomMessageId.toLowerCase() || this.getMessageActionPayload(f, K, d) !== ce) return !1;
        const Se = at(K), we = K.turnTrace.startedAtMs ?? (Date.parse(K.createdAtIso) || 0), qe = K.turnTrace.completedAtMs ?? (Date.parse(K.createdAtIso) || we);
        return x(K) !== V || !Jt(Se, ue) || we > U + Ct || U > qe + Dn ? !1 : !g.messages.some((Ne) => {
          if (Ne.senderType !== "bot" || Ne.turnTrace?.state !== "working" || T.has(Ne.messageId) || !Ve(Ne) && !rt(Ne)) return !1;
          const Oe = Ne.turnTrace.startedAtMs ?? (Date.parse(Ne.createdAtIso) || 0);
          return Oe > qe && U >= Oe && F(Ne, y);
        });
      });
      if (se) {
        ge.add(y.messageId), X.add(y.messageId), this.markTerminalHistoryPaired(f, y.messageId);
        const K = ze(se), ie = ze(y);
        O.push({
          fromId: y.messageId,
          fromTurnId: y.turnTrace?.turnId,
          toId: se.messageId,
          toTurnId: se.turnTrace?.turnId,
          fromBatchKey: ie,
          toBatchKey: K
        }), this.isConvergedBatchSettled(u, [K], se) && Ie.push(ie);
      }
    }
    const M = /* @__PURE__ */ new Set();
    for (const y of g.messages) {
      if (y.senderType !== "bot" || y.turnTrace?.state !== "working" || T.has(y.messageId)) continue;
      const N = Ve(y);
      if (!rt(y) && !N) continue;
      const L = y.turnTrace.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), U = m.filter((V) => {
        if (X.has(V.messageId)) return !1;
        if (N) {
          const ce = V.turnTrace?.turnId ?? l.get(V.messageId);
          if (!!!(ce && !ce.startsWith("side_") && !ce.startsWith("msg_orca_history_")) && M.has(V.messageId))
            return !1;
        }
        return F(y, V);
      }), Q = U.find((V) => (Date.parse(V.createdAtIso) || 0) >= L) ?? U[0];
      Q && (re.add(y.messageId), de.add(Q.messageId), this.markTerminalHistoryPaired(f, Q.messageId), N && M.add(Q.messageId), O.push({
        fromId: y.messageId,
        fromTurnId: y.turnTrace?.turnId,
        toId: Q.messageId,
        toTurnId: Q.turnTrace?.turnId,
        fromBatchKey: ze(y),
        toBatchKey: ze(Q)
      }));
    }
    this.recordConvergedLinks(f, O);
    const q = re.size > 0 ? g.messages.filter((y) => !re.has(y.messageId)) : g.messages, Te = new Map(q.map((y) => [y.messageId, y])), Me = new Set(q.map(({ messageId: y }) => y)), Pe = new Set(q.map(_)), Ue = new Set(q.map(v)), Ee = new Set(q.map(x)), Ae = new Set(
      q.flatMap((y) => {
        if (y.roomMessageId && !y.readOnlySideChat) return [];
        if (!!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(f, y, d)) && !y.readOnlySideChat) return [];
        const L = [v(y)];
        return y.readOnlySideChat && L.push(x(y)), L;
      })
    ), ye = /* @__PURE__ */ new Map(), lt = m.filter((y) => {
      if (ge.has(y.messageId)) return !1;
      const N = Te.get(y.messageId);
      if (N)
        return (N.turnTrace?.state !== y.turnTrace?.state || N.content !== y.content || N.orcaChatId !== y.orcaChatId) && ye.set(y.messageId, y), !1;
      const L = _(y), U = v(y), Q = x(y), V = !!this.getMessageActionPayload(f, y, d), ce = de.has(y.messageId);
      return Me.has(y.messageId) || L && Pe.has(L) || !ce && (L ? Ae.has(U) || !V && Ae.has(Q) : Ue.has(U) || y.readOnlySideChat && Ee.has(Q)) ? !1 : (Me.add(y.messageId), Pe.add(L), Ue.add(U), Ee.add(Q), (!L || y.readOnlySideChat) && (Ae.add(U), y.readOnlySideChat && Ae.add(Q)), !0);
    });
    for (const y of [...lt, ...ye.values()])
      this.recordMessageActionPayload(
        f,
        y.messageId,
        this.getMessageActionPayload(f, y, d)
      );
    if (lt.length || ye.size > 0 || re.size > 0 || Ie.length > 0) {
      const y = this.allocateNextRevision(), N = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((L) => {
        if (L.id !== f) return L;
        const U = L.collaborationRoom ?? ct(
          St(L.defaultResponderBotId),
          [],
          L.defaultResponderBotId
        ), Q = re.size > 0 ? U.messages.filter((ue) => !re.has(ue.messageId)) : U.messages, ce = [...ye.size > 0 ? Q.map((ue) => ye.get(ue.messageId) ?? ue) : Q, ...lt].map((ue) => ({
          message: ue,
          timestamp: Date.parse(ue.createdAtIso) || 0
        }));
        ce.sort((ue, se) => ue.timestamp - se.timestamp);
        const Y = Ie.length > 0 ? [.../* @__PURE__ */ new Set([...U.executedActionBatchKeys ?? [], ...Ie])] : U.executedActionBatchKeys;
        return {
          ...L,
          revision: y,
          updatedAt: N,
          collaborationRoom: {
            ...U,
            ...Y ? { executedActionBatchKeys: Y } : {},
            messages: ce.map(({ message: ue }) => ue)
          }
        };
      }), Ie.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = y, this.syncChoreographerLiveState(), this.emit();
    }
    if (!t?.prepareMedia && !t?.importMedia) return;
    const kt = () => this.isCurrentProject(f, S) && (t.isCurrent?.() ?? !0);
    for (const { messageId: y, turnTrace: N, readOnlySideChat: L } of m) {
      if (!kt()) break;
      if (L || N?.turnId?.startsWith("side_") || !We(N?.actionExecution)) continue;
      const Q = this.getCollaborationRoom().messages.find((Se) => Se.messageId === y);
      if (!Q) continue;
      const V = Q.turnTrace?.actionExecution;
      if (!We(V) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(f, V?.batchKey ?? "", ze(Q)),
        Q
      )) continue;
      const ce = !!V?.pendingActions?.some(({ type: Se }) => Se === "import_local_media"), Y = y.startsWith("msg_orca_history_") || !!N?.turnId?.startsWith("msg_orca_history_"), ue = de.has(y) || !!this.pairedTerminalHistoryIds.get(f)?.has(y), se = Y && !ue;
      if (se && !ce)
        continue;
      const K = se ? V.pendingActions.filter(({ type: Se }) => Se === "import_local_media") : V.pendingActions, ie = !se && (ce ? !!t.importMedia : !0) && (t.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        Q,
        V,
        K,
        ie ? t.importMedia : void 0,
        t.prepareMedia,
        !ie,
        kt
      );
    }
  }
  async receiveChatActionReply(e, t, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && Ve(e) && !i.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const a = !!(n && n.messageId !== e.messageId), c = jt(e.turnTrace.turnId, e.messageId), l = n ? ze(n) : void 0;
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
    const { displayText: m, actions: u, warnings: f } = yo(e.content), S = u.length === 0 && f.length === 0 ? rs(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap(($) => $.clips.map((p) => p.mediaRef.uri))
    }) : u, g = ko(S);
    if (!S.length && !f.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = a && l ? l : c, x = i.permissionMode === "plan_only", _ = x ? S : S.filter(($) => $.type === "propose_ai_generation"), T = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: f.length,
      proposalCount: _.length,
      summaryZh: _.length ? "待确认提案" : "未应用时间轴动作",
      status: _.length ? "proposed" : "skipped",
      warnings: f,
      pendingActions: _
    }, D = a && n ? n : e, w = D.turnTrace ?? e.turnTrace, H = {
      ...D,
      content: m || (a ? D.content : "已收到时间轴动作。"),
      turnTrace: {
        ...w,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : w.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: T
      }
    };
    return this.recordMessageActionPayload(i.id, H.messageId, g), a && this.recordMessageActionPayload(i.id, e.messageId, g), !x || o ? this.applyChatActions(H, T, S, t, o, x) : (this.commitChatActions(i, H, T), !0);
  }
  async adoptChatActions(e, t, o) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((c) => c.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && We(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, t, o);
  }
  async applySinglePendingMedia(e, t, o, i, n, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((X) => X.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((X) => X.requestId === t);
    if (!d || !m || !u) return { succeeded: !1 };
    const { filePath: f, targetTrack: S, startFrame: g, startSec: v, title: x, replaceTrack: _, parentDir: T } = u, D = {
      type: "import_local_media",
      filePath: f,
      targetTrack: S,
      startFrame: g,
      startSec: v,
      title: x,
      ..._ !== void 0 ? { replaceTrack: _ } : {}
    }, w = async (X, ke) => {
      const Ie = this.getAuthoritativeProject(), O = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Ie.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? d, M = O.turnTrace?.actionExecution ?? m, q = ke ? await wn([D], n, M.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const Te = this.getAuthoritativeProject(), Me = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Te.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? O, Pe = Me.turnTrace?.actionExecution ?? M;
      if (!Pe.pendingMediaAuthorizations?.some((ye) => ye.requestId === t))
        return { succeeded: !1 };
      const Ue = q ? (Pe.pendingMediaAuthorizations ?? []).filter((ye) => ye.requestId !== t).concat(q.pending) : Pe.pendingMediaAuthorizations, Ee = [...Pe.pendingActions ?? [], ...q?.ready ?? []], Ae = Ee.length + (Ue?.length ?? 0);
      return this.commitChatActions(Te, Me, {
        ...Pe,
        pendingMediaAuthorizations: Ue,
        pendingActions: Ee,
        proposalCount: Ae,
        status: Pe.appliedCount > 0 ? "applied" : Ae ? "proposed" : "skipped",
        skippedCount: Pe.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Pe.warnings ?? [], X, ...q?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = Pc(l, u);
    if (H) return await w(H);
    const $ = await a({ requestId: t }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!$.ok) return await w($.error, $.refresh);
    const p = this.getAuthoritativeProject(), W = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? p.collaborationRoom?.messages.find((X) => X.messageId === e) ?? d, B = W.turnTrace?.actionExecution ?? m;
    if (!B.pendingMediaAuthorizations?.some((X) => X.requestId === t))
      return { succeeded: !1 };
    const j = ps(p, [{ action: D, media: $.media }], t), F = ot(j.project);
    if (!j.appliedCount || !F.valid)
      return await w(j.warnings[0] ?? F.issues[0]?.message ?? "无法插入目标轨道。");
    const re = (B.pendingMediaAuthorizations ?? []).filter((X) => X.requestId !== t), de = (B.pendingActions?.length ?? 0) + re.length;
    let ge;
    return this.commitChatActions(j.project, W, {
      ...B,
      pendingMediaAuthorizations: re,
      proposalCount: de,
      appliedCount: B.appliedCount + j.appliedCount,
      summaryZh: j.summaryZh,
      status: "applied"
    }, () => {
      const X = i({ requestId: t, authorizeDirectory: o });
      return X.ok ? !0 : (ge = X, !1);
    }), ge ? await w(ge.error, ge.refresh) : { succeeded: !0, parentDir: T };
  }
  async confirmChatMedia(e, t, o, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((g) => g.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((g) => g.requestId === t);
    if (!i || !a || !d || !m || !u) return;
    const f = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(f)) return;
    const S = () => this.isCurrentChatSession(c.id, l);
    try {
      const g = await this.applySinglePendingMedia(e, t, o, i, n, a, S);
      if (!g.succeeded || !o || !g.parentDir || !S()) return;
      const x = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], _ = (w) => {
        const H = w.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, T = _(g.parentDir), D = x.filter((w) => w.requestId !== t && _(w.parentDir) === T).map((w) => w.requestId);
      for (const w of D) {
        if (!S()) break;
        const H = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, w, !1, i, n, a, S);
      }
    } finally {
      this.releaseBatchLocks(f);
    }
  }
  async confirmAllChatMedia(e, t, o, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((v) => v.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const u = (m.pendingMediaAuthorizations?.length ?? 0) > 0, f = We(m);
    if (!u && !f || u && (!o || !n)) return;
    const S = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(S)) return;
    const g = () => this.isCurrentChatSession(c.id, l);
    try {
      const v = (m.pendingMediaAuthorizations ?? []).map((T) => T.requestId);
      for (const T of v) {
        if (!g()) break;
        const D = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(D, T, t, o, i, n, g);
      }
      if (!g()) return;
      const x = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), _ = x?.turnTrace?.actionExecution;
      x && _ && _.pendingActions && We(_) && await this.applyChatActionsUnlocked(x, _, _.pendingActions, a, i, !1, g);
    } finally {
      this.releaseBatchLocks(S);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const t = this.history.current.collaborationRoom?.messages.find((o) => o.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return t !== void 0 && this.canUndoChatActions(t) && this.undo();
  }
  collectMessageBatchLockKeys(e, t, o) {
    const i = this.findConvergedCollaborationMessage(t.messageId, t.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      o,
      jt(t.turnTrace?.turnId ?? t.messageId, t.messageId),
      i ? ze(i) : void 0
    ).map((a) => JSON.stringify([e, a]));
  }
  tryAcquireBatchLocks(e) {
    if (e.some((t) => this.chatBatchesInFlight.has(t)))
      return !1;
    for (const t of e)
      this.chatBatchesInFlight.add(t);
    return !0;
  }
  releaseBatchLocks(e) {
    for (const t of e)
      this.chatBatchesInFlight.delete(t);
  }
  resolvePostAwaitChatActionTarget(e, t) {
    const o = this.getAuthoritativeProject(), i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), n = this.collectConvergedBatchKeys(
      o.id,
      t.batchKey,
      jt(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? ze(i) : void 0
    );
    return this.isConvergedBatchSettled(o, n, i) ? { settled: !0 } : { settled: !1, current: o, canonical: i };
  }
  async applyChatActions(e, t, o, i, n, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.collectMessageBatchLockKeys(l.id, e, t.batchKey);
    if (!this.tryAcquireBatchLocks(d)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, t, o, i, n, a, c);
    } finally {
      this.releaseBatchLocks(d);
    }
  }
  async applyChatActionsUnlocked(e, t, o, i, n, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: u, warnings: f } = await wn(o, n, t.batchKey);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, t).settled) return !0;
    const { edits: g, warnings: v } = a ? { edits: [], warnings: [] } : await Sc(m, i);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const x = this.resolvePostAwaitChatActionTarget(e, t);
    if (x.settled) return !0;
    const { current: _, canonical: T } = x;
    if (!T && this.convergedMessageTargets.get(_.id)?.has(e.messageId))
      return !0;
    const D = !!(T && T.messageId !== e.messageId), w = T?.turnTrace?.actionExecution ?? t, H = T ? D ? {
      ...T,
      content: T.content || e.content,
      roomMessageId: T.roomMessageId ?? e.roomMessageId,
      orcaChatId: T.orcaChatId ?? e.orcaChatId,
      turnTrace: T.turnTrace ? {
        ...T.turnTrace,
        state: "done",
        toolCalls: e.turnTrace?.toolCalls.length ? e.turnTrace.toolCalls : T.turnTrace.toolCalls,
        ...e.turnTrace?.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace?.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace?.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: w
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: w
      } : void 0
    } : {
      ...T,
      ...e,
      turnTrace: e.turnTrace ? {
        ...T.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: T.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : T.turnTrace
    } : e, $ = ps(_, g, w.batchKey), p = a ? m : m.filter((F) => F.type === "propose_ai_generation"), W = [...w.pendingMediaAuthorizations ?? [], ...u], B = p.length + W.length, j = w.appliedCount + $.appliedCount;
    return this.commitChatActions($.project, H, {
      ...w,
      appliedCount: j,
      proposalCount: B,
      pendingActions: p,
      pendingMediaAuthorizations: W,
      skippedCount: w.skippedCount + f.length + v.length + $.skippedCount,
      warnings: [...w.warnings ?? [], ...f, ...v, ...$.warnings],
      summaryZh: $.appliedCount ? $.summaryZh : j ? w.summaryZh : B ? "待确认提案" : "未应用时间轴动作",
      status: j ? "applied" : B ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, t, o, i) {
    const n = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const v = ot(e);
      v.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...v.issues.map(({ code: x, message: _ }) => `${x}: ${_}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), m = !We(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      jt(t.turnTrace?.turnId ?? t.messageId, t.messageId)
    ) : [o.batchKey], u = (v, x) => {
      if (v.id !== e.id) return v;
      const _ = v.collaborationRoom ?? { ...a, messages: [] }, T = { ...t, turnTrace: { ...t.turnTrace, actionExecution: x } };
      return {
        ...v,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ..._,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([..._.executedActionBatchKeys ?? [], ...m])],
          messages: _.messages.some((D) => D.messageId === t.messageId) ? _.messages.map((D) => D.messageId === t.messageId ? T : D) : [..._.messages, T]
        }
      };
    }, f = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, S = u(n, f), g = Dt.parse(u(e, o));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(g), this.history.patchSnapshots((v) => u(v, f)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => g }, S), this.publishedRevision = c, this.selectedClipId = g.selectedClipId ?? null, this.playhead = { ...g.playhead }, o.status === "applied") {
        const v = ls(n, g);
        v && this.choreographer.startChoreography(
          v,
          {
            botId: t.senderId,
            displayName: t.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(g), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, t, o) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((u) => u.messageId === e);
    if (!n?.turnTrace) return;
    const a = {
      ...n,
      content: o?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...o?.trace,
        state: t,
        toolCalls: o?.toolCalls ?? n.turnTrace.toolCalls.map(
          (u) => t === "interrupted" && u.status === "running" ? { ...u, status: "interrupted" } : u
        )
      }
    };
    if (a.content === n.content && JSON.stringify(a.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const c = It.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (u) => {
      const f = u.collaborationRoom;
      return u.id !== i.id || !f?.messages.some((S) => S.messageId === e) ? u : {
        ...u,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...f, messages: f.messages.map((S) => S.messageId === e ? c : S) }
      };
    };
    o?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${t})`, apply: m }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, t = []) {
    const o = t.length > 0 ? t : St(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = bs(e.content), n = To(i), a = n ? ct() : this.getCollaborationRoom(o), c = !n && a.roomMode === "local_builtin_studio", l = Xa(a, o, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${vs(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, f = It.parse({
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
      const B = c ? Ya : "消息未发送，请通过 Orca 对话连接发送。", j = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: B,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([f, j], o), {
        ok: !0,
        statusCode: 200,
        userMessage: f,
        replyMessage: j,
        routedToBotIds: f.routedToBotIds,
        summaryZh: B
      };
    }
    const S = l.routedToBotIds[0], v = o.find((B) => B.botId === S)?.displayName ?? "分镜导演", x = Date.now();
    let _, T = "", D = "ovs.timeline.inspect", w = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const B = this.runDemoCostApprovalScenario();
      D = "ovs_plan_execution", w = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}`, T = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const B = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), j = l.slashCommand === "/grade" ? B || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? B || "副歌重拍再卡紧一点" : B || "优化当前片段节奏与画面表现", F = this.dispatchNaturalLanguageInstruction(j);
      _ = F.patch?.patchId, D = F.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", w = F.summaryZh, T = F.summaryZh;
    }
    const H = Math.max(4, Date.now() - x), $ = `msg_b_${vs(`${u}:${S}:${d}`).slice(0, 10)}`, p = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, W = It.parse({
      messageId: $,
      senderType: "bot",
      senderId: S,
      senderName: v,
      content: l.isOfflineBuiltin ? `本地预览：${T}` : T,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: m,
      ..._ ? { linkedProposalId: _ } : {},
      turnTrace: {
        turnId: `turn_${$}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${v}」（默认负责人保持不变）${p > 0 ? `，读取 ${p} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${v}」生成本地预览供你确认${p > 0 ? `，已关联 ${p} 个本地文件` : ""}。` : `已路由至默认负责人「${v}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${$}`,
            toolName: D,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: p,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: w
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([f, W], o), {
      ok: !0,
      statusCode: 200,
      userMessage: f,
      replyMessage: W,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: T,
      ..._ ? { linkedPatchId: _ } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return pr(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return hr(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current.id, t = this.allocateNextRevision(), o = this.history.nextUndoId?.startsWith("chat:"), i = this.history.undo();
    return i ? (this.publishedRevision = t, o ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current.id, t = this.allocateNextRevision(), o = this.history.nextRedoId?.startsWith("chat:"), i = this.history.redo();
    return i ? (this.publishedRevision = t, o ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function jn(h, e) {
  let t = !0, o = !1, i;
  const n = async () => {
    if (!(!t || o || document.hidden)) {
      window.clearTimeout(i), o = !0;
      try {
        await h(() => t);
      } catch {
      } finally {
        o = !1, t && (i = window.setTimeout(n, e));
      }
    }
  };
  return n(), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
    t = !1, window.clearTimeout(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
  };
}
async function Ln(h, e, t) {
  const o = e?.turnTrace?.actionExecution;
  e && o && We(o) && h.getSnapshot().project.permissionMode !== "plan_only" && await h.adoptChatActions(
    e.messageId,
    t?.importActionLocalMedia,
    t?.prepareChatMedia
  );
}
function Fc(h, e, t, o) {
  const i = Math.max(1, t), n = Math.max(1, Math.floor(o)), a = Math.max(0, Math.floor(h)) % n, c = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (a + c) % n;
}
async function Uc(h) {
  const { action: e, options: t, store: o, hostAdapter: i, boundProjectPath: n, bindProject: a } = h;
  let c = n ?? o.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && i?.bindAndWatchProjectFile && (c = await a(), !c))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!i?.runGitHubAction)
    return o.setGitHubBinding({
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
    const l = t?.repoFullName?.trim(), d = await i.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...l ? { repoFullName: l } : {},
      ...t?.branchName ? { branchName: t.branchName } : {},
      ...t?.commitMessage ? { commitMessage: t.commitMessage } : {},
      ...t?.prTitle ? { prTitle: t.prTitle } : {}
    });
    if (o.setGitHubBinding(d.binding), d.ok) {
      const m = [];
      return d.repoUrl && m.push(d.repoUrl), d.commitSha && m.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && m.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((f) => d.message.includes(f)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: xo(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: xo(l)
    };
  }
}
const Po = 10 * 6e4, Hc = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, gs = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: tr,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Fn({
  store: h,
  hostAdapter: e,
  carrierMode: t = "desktop-standalone",
  initialLocale: o = "zh-CN",
  initialExportModalOpen: i = !1,
  initialModelSettingsOpen: n = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: f = "import-group",
  initialProvisioningMode: S = "safe_bridge_guided",
  initialExistingGroups: g,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: x = null,
  initialDiscoveredBots: _ = null,
  initialRoomMessages: T,
  initialVirtualGroupRelayStatus: D = null,
  initialTheme: w = "dark",
  botClockNowMs: H
} = {}) {
  const $ = P.useMemo(
    () => er(t),
    [t]
  ), p = P.useMemo(
    () => h ?? new Lc(),
    [h]
  ), W = P.useRef(null), [B, j] = P.useState(
    () => p.getSnapshot()
  ), [F, re] = P.useState(o), [de, ge] = P.useState(w), [X, ke] = P.useState(
    a
  ), [Ie, O] = P.useState(0), M = ic(W, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: X
  }), [q, Te] = P.useState(
    c
  ), [Me, Pe] = P.useState(
    l
  ), [Ue, Ee] = P.useState(!1), [Ae, ye] = P.useState(
    v
  ), [lt, kt] = P.useState(
    m
  ), [y, N] = P.useState(null), [L, U] = P.useState("info"), [Q, V] = P.useState(null), [ce, Y] = P.useState(
    u
  ), [ue, se] = P.useState(f), [K, ie] = P.useState(S), [Se, we] = P.useState(() => g ?? []), [qe, Qe] = P.useState(!1), [Ne, Oe] = P.useState(!1), [_o, ii] = P.useState(null), Ut = P.useRef(0), Je = P.useRef(/* @__PURE__ */ new Set()), [Rs, oo] = P.useState(
    () => /* @__PURE__ */ new Set()
  ), Ao = e?.onProviderNeedsMeCard;
  P.useEffect(() => {
    if (!Ao) return;
    const s = Ao((r) => {
      p.upsertPendingNeedsMeCard(r);
    });
    return () => {
      s?.();
    };
  }, [Ao, p]);
  const Bo = e?.onVaultBalanceUpdated;
  P.useEffect(() => {
    if (!Bo) return;
    const s = Bo((r) => {
      mo((b) => {
        const I = b.find((k) => k.providerId === r.providerId);
        if (I?.lastBalance && Date.parse(I.lastBalance.checkedAtIso) > Date.parse(r.balance.checkedAtIso))
          return b;
        const C = r.record ?? (I ? { ...I, lastBalance: r.balance } : null);
        return C ? [...b.filter((k) => k.providerId !== r.providerId), C] : b;
      });
    });
    return () => {
      s?.();
    };
  }, [Bo]);
  const ai = P.useCallback(
    (s) => {
      p.upsertPendingNeedsMeCard(s);
    },
    [p]
  ), ri = P.useCallback(
    (s) => {
      p.removePendingNeedsMeCard(s);
    },
    [p]
  ), so = (s) => {
    Ut.current++, ii(s);
  }, [ci, He] = P.useState(null), [li, Xe] = P.useState("info"), [di, Eo] = P.useState(!1), [ui, wo] = P.useState(!1), [pi, Ge] = P.useState(null), [xs, No] = P.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [_s, As] = P.useState(), Pt = P.useRef(), [hi, mi] = P.useState(
    null
  );
  P.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && mi(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [fi, gi] = P.useState(null), [Oo, Bs] = P.useState({}), [vi, yi] = P.useState([]), [De, bi] = P.useState("local"), [Do, $o] = P.useState([]), [Ii, Es] = P.useState(!1), [jo, no] = P.useState([]), [Ci, ws] = P.useState(!1), [Ye, Lo] = P.useState(null), [dt, Tt] = P.useState(null), [Ht, Mt] = P.useState(null), [Si, Rt] = P.useState(!1), [ki, io] = P.useState([]), [Pi, ao] = P.useState({}), [Ti, Ns] = P.useState(!1), [ro, Mi] = P.useState(!1), [Ri, Fo] = P.useState(!1), [xi, Os] = P.useState("soul"), [_i, Ds] = P.useState(null), [Uo, co] = P.useState(D), Ke = P.useRef(0), $s = P.useRef(null), $e = P.useRef(/* @__PURE__ */ new Map()), lo = P.useRef(() => {
  });
  P.useEffect(() => {
    const s = $s.current;
    s !== null && (s.projectId !== B.project.id || s.epoch !== B.projectChatEpoch || s.store !== p) && (Ke.current += 1, co(null)), $s.current = {
      projectId: B.project.id,
      epoch: B.projectChatEpoch,
      store: p
    };
    const r = $e.current;
    return () => {
      r.clear(), $e.current = /* @__PURE__ */ new Map();
    };
  }, [B.project.id, B.projectChatEpoch, p]);
  const [Ai, Bi] = P.useState([]), [pe, uo] = P.useState(
    () => _ && _.length > 0 ? _ : St(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [Ei, js] = P.useState(
    void 0
  ), [Ho, Go] = P.useState(
    i
  ), [xt, po] = P.useState(
    n
  ), [wi, Ni] = P.useState(null), [Oi, Ls] = P.useState("otio"), [_t, Di] = P.useState(!1), [Ze, je] = P.useState(
    d
  ), [$i, ji] = P.useState(50), [ut, et] = P.useState(null), [Gt, pt] = P.useState(null), [Ko, ho] = P.useState(!1), [Zo, Fs] = P.useState(!1), [Li, mo] = P.useState([]), [Us, Hs] = P.useState(!1), [Vo, ht] = P.useState({}), zo = P.useRef(Vo);
  zo.current = Vo;
  const Gs = P.useRef(B.project.id), [he, mt] = P.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Ks, Zs] = P.useState(), At = P.useRef(!1);
  P.useEffect(() => {
    Gs.current !== B.project.id && (Gs.current = B.project.id, zo.current = {}, ht({}));
  }, [B.project.id]), P.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((s) => {
        ht(
          (r) => r[s.originalUri] === s.proxyUrl ? r : { ...r, [s.originalUri]: s.proxyUrl }
        );
      });
  }, [e]);
  const Wo = P.useMemo(() => {
    const s = /* @__PURE__ */ new Set();
    for (const r of B.project.tracks)
      for (const b of r.clips)
        for (const I of [b.mediaRef, ...b.takes.map((C) => C.mediaRef)])
          I.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(I.uri) && s.add(I.uri);
    return [...s].sort().join("\0");
  }, [B.project.tracks]);
  P.useEffect(() => {
    if (!e || !Wo) return;
    const r = Wo.split("\0").filter(Boolean).filter((I) => !zo.current[I]);
    if (r.length === 0) return;
    let b = !0;
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(r.slice(0, 200)).then((I) => {
        if (!b || !I) return;
        const C = Object.entries(I).filter(
          ([, k]) => typeof k == "string" && k.length > 0
        );
        C.length !== 0 && ht((k) => ({ ...k, ...Object.fromEntries(C) }));
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const I = e.resolveMediaPlaybackUrl;
      Promise.all(
        r.slice(0, 64).map(async (C) => {
          try {
            const k = await I(C);
            return k ? [C, k] : null;
          } catch {
            return null;
          }
        })
      ).then((C) => {
        if (!b) return;
        const k = C.filter((R) => R !== null);
        k.length !== 0 && ht((R) => ({ ...R, ...Object.fromEntries(k) }));
      });
    }
    return () => {
      b = !1;
    };
  }, [e, Wo, B.project.id, he]), P.useEffect(() => {
    if (xt) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && Fs(r);
    }).catch(() => {
      s && Fs(!1);
    }), () => {
      s = !1;
    };
  }, [e, xt]);
  const qo = P.useCallback(
    async (s) => {
      if (!e?.fetchVaultProviderBalance) return;
      const r = await e.fetchVaultProviderBalance(s), b = r.lastBalance ?? r.balance;
      mo((I) => {
        const C = I.find((R) => R.providerId === s), k = r.record ?? (C ? { ...C, lastBalance: b } : null);
        return k ? [...I.filter((R) => R.providerId !== s), k] : I;
      });
    },
    [e]
  ), [Fi, Vs] = P.useState(!1), [Ui, ee] = P.useState(null), [Hi, le] = P.useState(null), [Le, ft] = P.useState(
    x
  ), [zs, st] = P.useState(!1), [Gi, Ki] = P.useState(null), [Zi, Bt] = P.useState(null), [Vi, fo] = P.useState(!1), [zi, gt] = P.useState(
    null
  );
  P.useEffect(() => (j(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    j(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && mt((b) => b === r ? b : r);
  })), [p]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((C) => {
      p.mergeExternalProjectDocument(C);
    }), b = e.subscribeProjectFileChanges?.((C) => {
      C.filePath && mt(C.filePath), C.project ? (C.liveSession ? p.applyLiveProjectDocument(C.project) : p.mergeExternalProjectDocument(C.project), Bt(`已同步外部更新：${C.filePath.split(/[/\\]/).pop()}`)) : C.error && p.setOrcaConnection({
        liveSyncPhase: C.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: C.error
      }, !1);
    }), I = e.onThemeChange((C) => {
      ge(C);
    });
    return e.discoverStudioBots && !_ ? (st(!0), e.discoverStudioBots({ activeProjectPath: he }).then((C) => {
      if (!s) return;
      Pt.current = C.groupBindingSignature;
      const k = Array.isArray(C?.discoveredBots) ? C.discoveredBots : [];
      ft(C), uo(k), js(C?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!C?.runtimeReachable,
        connectedBotNames: k.filter(In).map((R) => R.botId)
      }, !1), p.syncDiscoveredStudioBots(k);
    }).catch(() => {
      s && ft(gs);
    }).finally(() => {
      s && st(!1);
    })) : e.probeOrcaHost && !x && (st(!0), e.probeOrcaHost().then((C) => {
      s && (ft(C), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: C.runtimeReachable
      }, !1));
    }).catch(() => {
      s && ft(gs);
    }).finally(() => {
      s && st(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((C) => {
      s && (Ki(C), C.boundProjectPath && mt(C.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), b?.(), I();
    };
  }, [e, p, x]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && Le?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && yi(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Le?.runtimeReachable ? (Es(!0), e.listInstalledAgentEngines({ environmentId: De }).then((r) => {
      !s || !Array.isArray(r) || ($o(r), r.length > 0 && Lo(
        (b) => b && r.some((I) => I.agentId === b) ? b : r.find((I) => I.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && $o([]);
    }).finally(() => {
      s && Es(!1);
    })) : Le?.runtimeReachable || ($o([]), no([])), () => {
      s = !1;
    };
  }, [e, Le?.runtimeReachable, De]), P.useEffect(() => {
    if (!e?.listAgentEngineModels || !Le?.runtimeReachable || !Ye) {
      no([]);
      return;
    }
    let s = !0;
    return ws(!0), e.listAgentEngineModels({
      environmentId: De,
      agentId: Ye
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      no(r);
      const b = r.find((I) => I.modelId === dt) ?? r.find((I) => I.isDefault) ?? r[0];
      b ? (Tt(b.modelId), Mt(
        (I) => I && b.efforts.includes(I) ? I : b.defaultEffort ?? b.efforts[0] ?? null
      )) : (Tt(null), Mt(null));
    }).catch(() => {
      s && no([]);
    }).finally(() => {
      s && ws(!1);
    }), () => {
      s = !1;
    };
  }, [e, Le?.runtimeReachable, De, Ye]), P.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const b = r.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? p.redo() : p.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), P.useEffect(() => {
    if (typeof window > "u" || M.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', b = (R) => {
      if (!R || typeof HTMLElement > "u" || !(R instanceof HTMLElement)) return !1;
      const G = R.tagName;
      return G === "INPUT" || G === "TEXTAREA" || G === "SELECT" || R.isContentEditable ? !0 : !!R.closest?.('[contenteditable="true"]');
    }, I = (R) => {
      if (!R || typeof Element > "u" || !(R instanceof Element)) return !1;
      if (R.closest?.(s))
        return !0;
      try {
        if (R.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, C = () => {
      if (typeof document > "u") return !1;
      const R = W.current ? [W.current, document] : [document];
      for (const G of R) {
        if (G.querySelector(r))
          return !0;
        try {
          if (G.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, k = (R) => {
      R.key === "Escape" && (R.defaultPrevented || Ho || xt || lt || ce || q || Me || Ue || Ae || b(R.target) || I(R.target) || typeof document < "u" && (b(document.activeElement) || I(document.activeElement)) || C() || (R.preventDefault(), M.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", k, !1), () => window.removeEventListener("keydown", k, !1);
  }, [
    M.expandedZone,
    M.restoreExpandedZone,
    Ho,
    xt,
    lt,
    ce,
    q,
    Me,
    Ue,
    Ae
  ]), P.useEffect(() => {
    if (!Ko) return;
    const s = Math.max(1, B.project.settings.fps), r = p.getSnapshot().project.playhead.value, b = () => typeof performance < "u" ? performance.now() : Date.now(), I = b();
    let C = r, k = 0, R = !1;
    const G = () => {
      if (R) return;
      const A = Math.max(1, mc(p.getSnapshot().project, 15)), Z = Fc(r, b() - I, s, A);
      Z !== C && (C = Z, p.scrubPlayhead(ae(Z, s))), k = requestAnimationFrame(G);
    };
    return k = requestAnimationFrame(G), () => {
      R = !0, cancelAnimationFrame(k);
    };
  }, [Ko, B.project.settings.fps, p]);
  const { project: E } = B, Et = E.costLedger?.length ?? 0, go = P.useRef({
    projectId: E.id,
    count: Et
  });
  P.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let s = !0;
    return e.listVaultSecrets().then((r) => {
      s && mo(
        (b) => r.records.map((I) => {
          const C = b.find((k) => k.providerId === I.providerId);
          return C?.lastBalance && C.maskedPreview === I.maskedPreview && (!I.lastBalance || Date.parse(C.lastBalance.checkedAtIso) > Date.parse(I.lastBalance.checkedAtIso)) ? { ...I, lastBalance: C.lastBalance } : I;
        })
      );
    }).catch(() => {
    }), () => {
      s = !1;
    };
  }, [e, xt]), P.useEffect(() => {
    const s = go.current;
    if (s.projectId !== E.id) {
      go.current = { projectId: E.id, count: Et };
      return;
    }
    if (Et <= s.count) {
      go.current = { projectId: E.id, count: Et };
      return;
    }
    const r = (E.costLedger ?? []).slice(s.count);
    go.current = { projectId: E.id, count: Et }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && r.some(
      (b) => b.providerId === "fal" && (b.actualCostUsd ?? 0) > 0
    ) && qo("fal").catch(() => {
    });
  }, [
    E.id,
    E.costLedger,
    Et,
    e,
    qo
  ]);
  const nt = Yt(E), Qo = nt?.id === Ks?.clipId ? nt?.takes.find((s) => s.id === Ks?.takeId) : void 0, Wi = nt && Qo ? { ...nt, mediaRef: Qo.mediaRef } : nt, Ws = E.nodeGraphs.find((s) => s.id === nt?.nodeGraphId) ?? E.nodeGraphs[0] ?? null, Kt = E.pendingBotPatches ?? [], qs = async (s) => {
    if (!(Us || !e?.importMediaFiles)) {
      Hs(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || p.getSnapshot().project.id !== E.id) return;
        if (p.importMediaFiles(r)) {
          ht((I) => ({ ...I, ...Object.fromEntries(r.map((C) => [C.filePath, C.playbackUrl])) }));
          const b = Yt(p.getSnapshot().project);
          b && p.scrubPlayhead(b.timelineStart), ee(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        le(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        Hs(!1);
      }
    }
  }, Qs = (s, r) => {
    const b = s.takeCandidates ?? [];
    p.addFalTakeCandidates(b, r), ht((I) => ({
      ...I,
      ...Object.fromEntries(b.flatMap((C) => {
        const k = s.playbackUrls?.[C.id];
        return k ? [[C.mediaRef.uri, k]] : [];
      }))
    }));
  }, qi = async (s) => {
    if (!Zo || !e?.falRunQueue || At.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    At.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && p.getSnapshot().project.id === s.projectId && (r.ledgerEntry && p.recordExternalGenerationCost(r.ledgerEntry), Qs(r, s.durationSec ?? 5)), r;
    } finally {
      At.current = !1;
    }
  }, Qi = async () => {
    if (At.current) return;
    const r = p.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Zo || !r) {
      const R = await p.executeActivePlanDemo();
      R && ee(`离线演示 · ${R.messageZh}`);
      return;
    }
    const b = E.modelPoolConfig ?? ys, I = cr(b.customFalEndpoints).filter((R) => R.modality === "video" && b.enabledModelIds.includes(R.modelId));
    At.current = !0;
    const C = [];
    let k = "";
    try {
      ee("正在生成真实候选镜头…");
      const R = await p.executeActivePlanWithFal(async (G, A) => {
        const Z = I.find((J) => J.modelId === G.providerId) ?? I.find((J) => J.category === "text-to-video");
        if (!Z)
          return k = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: k } };
        const ne = Math.min(45, Math.max(2, A?.clipDurationSec ?? 5)), z = A?.params, oe = await e.falRunQueue({
          projectId: E.id,
          clipId: G.targetClipIds[0] ?? "new-shot",
          prompt: A?.prompt || G.labelZh,
          endpointIds: [Z.modelId],
          durationSec: ne,
          resolution: "480p",
          confirmedMaxCostUsd: G.estimatedCostUsd,
          startImageUrl: typeof z?.startImageUrl == "string" ? z.startImageUrl : void 0,
          videoUrl: typeof z?.videoUrl == "string" ? z.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return oe.ok ? C.push({ result: oe, durationSec: ne }) : k = oe.messageZh, {
          ledger: oe.ledgerEntry,
          result: {
            ok: oe.ok,
            actualCostUsd: oe.settledCostUsd,
            outputUri: oe.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: oe.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== E.id) return;
      for (const G of C) Qs(G.result, G.durationSec);
      ee(k || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      le(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      At.current = !1;
    }
  }, vt = E.pendingNeedsMeCards ?? [], Js = E.conflictSessions ?? [], Xs = E.conflictAuditLog ?? [], Zt = P.useMemo(
    () => ac(
      E.botPresence,
      B.ephemeralBotPresence
    ),
    [E.botPresence, B.ephemeralBotPresence]
  ), Ji = E.botActions ?? [];
  P.useEffect(() => (p.setCursorsPaused(_t), () => {
    p.setCursorsPaused(!0);
  }), [p, _t]);
  const [Xi, Ys] = P.useState(
    () => H ?? Date.now()
  ), Jo = H ?? Xi;
  P.useEffect(() => {
    if (H !== void 0 || _t || Zt.length === 0) return;
    Ys(Date.now());
    const s = setInterval(() => {
      Ys(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [H, _t, Zt]);
  const Yi = Zt.filter(
    (s) => rc(s, Jo)
  ).length, Xo = Gt?.patch ?? (ut ? Kt.find((s) => s.patchId === ut) : Kt.find((s) => !!s.gradeParams)) ?? null;
  P.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of vt)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, vt]);
  const Yo = P.useMemo(() => {
    const s = E.collaborationRoom ?? ct(
      pe,
      T ?? [],
      E.defaultResponderBotId
    );
    return s.messages.length === 0 && T && T.length > 0 ? { ...s, messages: [...T] } : s;
  }, [
    E.collaborationRoom,
    E.defaultResponderBotId,
    pe,
    T
  ]), Re = Yo.defaultResponderBotId ?? E.defaultResponderBotId ?? pe.find((s) => s.isDefaultLead)?.botId ?? pe[0]?.botId ?? null, ea = pe.find((s) => s.botId === Re) ?? null, be = P.useMemo(
    () => pe.filter(In),
    [pe]
  ), tt = Re ?? be[0]?.botId ?? null, wt = tt ? Pi[tt] ?? null : null;
  P.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = E.id;
    return As(void 0), jn(async (b) => {
      const I = p.getSnapshot().projectLoadEpoch, C = Pt.current, k = Ut.current, R = await s({ projectId: r }), G = () => b() && p.isCurrentProject(r, I) && k === Ut.current;
      if (G() && !R.stale && !R.error && C === Pt.current) {
        Pt.current = R.bindingSignature, As(R.groupTitle);
        const A = $e.current, Z = /* @__PURE__ */ new Map();
        for (const [z, oe] of A)
          p.getCollaborationRoom().messages.some((J) => J.messageId === z && J.turnTrace?.state === "working") && Z.set(z, oe);
        if (await p.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => G() && R.bindingSignature === Pt.current
        }), !G()) return;
        const ne = p.getCollaborationRoom().messages;
        for (const [z, oe] of Z)
          if (!ne.some((J) => J.messageId === z && J.turnTrace?.state === "working")) {
            const J = p.findConvergedCollaborationMessage(z, oe.target.turnTag) ?? ne.find((ve) => ve.messageId === z);
            if (await Ln(p, J, e), !G()) return;
            A.delete(z);
          }
      }
    }, 3e3);
  }, [e, p, E.id, B.projectChatEpoch, _o]);
  const en = be.length > 0;
  P.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !en))
      return jn(async (r) => {
        const b = p.getSnapshot().projectLoadEpoch, I = Ut.current, C = await s({ projectId: E.id });
        r() && !C.stale && I === Ut.current && p.isCurrentProject(E.id, b) && p.setTeamLiveStatus(C.members);
      }, 2e3);
  }, [e, p, E.id, B.projectChatEpoch, en, _o]), P.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = $e.current;
    let b = !1, I = !1, C, k = 1 / 0;
    const R = () => !b && p.isCurrentChatSession(E.id, B.projectChatEpoch), G = async (ne, z, oe = !1, J) => {
      if (!R() || J !== void 0 && Ke.current !== J)
        return;
      const { turnTag: ve, botName: me } = ne.target, te = z.status === "working";
      if (z.interimText?.trim() && (ne.interimText = z.interimText), z.status === "failed") {
        if (!oe && !Hc.test(z.error ?? "") && ++ne.failures < 3) return;
        ne.blocked = !0;
      } else
        ne.failures = 0, te && (ne.expiresAt = Math.min(ne.maxWallClockAt, Date.now() + Po));
      const Be = z.activitySteps?.length ? z.activitySteps : void 0, Ce = Be?.map((xe) => xe.kind === "tool" && xe.state === "running").lastIndexOf(!0) ?? -1, qt = z.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Ce >= 0 ? `正在运行：${Be?.[Ce]?.label}（第 ${Ce + 1} 步）` : `正在思考下一步…${Be?.length ? `（已记录 ${Be.length} 步）` : ""}`, it = `msg_orca_${ve}`, vo = {
        recordHistory: !1,
        content: te ? ne.interimText : z.status === "done" ? z.replyText || `「${me}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [ne.interimText, `无法获取「${me}」的回复：${z.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Be ? { activitySteps: Be } : {},
          thinkingSummary: te ? qt : void 0,
          agentStatusDetail: z.agentStatusDetail ?? (te ? "thinking" : z.status),
          completedAtMs: te ? void 0 : Date.now()
        },
        toolCalls: z.toolCalls.length ? z.toolCalls.map(({ name: xe, state: yt }, bt) => ({
          callId: `${ve}_${bt}`,
          toolName: xe,
          argsPreview: "",
          outputSummary: yt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(yt) ? "failed" : /done|success|complete|finish/i.test(yt) ? "succeeded" : te ? "running" : "interrupted"
        })) : void 0
      };
      if (z.status === "done") {
        const xe = p.getCollaborationRoom().messages.find((ha) => ha.messageId === it), yt = xe ? void 0 : p.findConvergedCollaborationMessage(it, ve), bt = xe ?? yt, pa = yt && !z.replyText?.trim() ? yt.content : vo.content ?? bt?.content, gn = bt?.turnTrace ?? { turnId: ve, state: "done", toolCalls: [] };
        (!bt || !!xe && !xe?.turnTrace || await p.receiveChatActionReply({
          ...bt,
          messageId: it,
          content: pa ?? bt.content,
          turnTrace: {
            ...gn,
            ...vo.trace,
            turnId: ve,
            state: "done",
            toolCalls: vo.toolCalls ?? gn.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (J === void 0 || Ke.current === J) && r.delete(it);
      } else if (p.getCollaborationRoom().messages.some((xe) => xe.messageId === it))
        p.updateCollaborationMessageTurnState(it, te ? "working" : "blocked", vo);
      else {
        const xe = p.findConvergedCollaborationMessage(it, ve);
        xe && xe.turnTrace?.state !== "working" && r.delete(it);
      }
    }, A = (ne) => {
      if (!R() || I || ![...r.values()].some((oe) => !oe.blocked)) return;
      const z = Date.now() + ne;
      z >= k || (clearTimeout(C), k = z, C = setTimeout(() => {
        k = 1 / 0, Z();
      }, ne));
    }, Z = async () => {
      if (!(I || !R())) {
        I = !0;
        try {
          const ne = [...r.values()].filter((oe) => oe.blocked ? !1 : Date.now() < oe.expiresAt ? !0 : (G(oe, { ...oe.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), z = (oe) => r.has(`msg_orca_${oe.turnTag}`);
          for (let oe = 0; oe < ne.length && R(); oe += 5) {
            const J = ne.slice(oe, oe + 5).filter(({ target: te }) => z(te));
            if (!J.length) continue;
            const ve = Ke.current, me = await s.call(e, { targets: J.map(({ target: te }) => te) }).catch((te) => ({
              ok: !1,
              error: te instanceof Error ? te.message : String(te)
            }));
            if (!R() || Ke.current !== ve) return;
            for (const te of J) {
              if (!z(te.target) || Ke.current !== ve) continue;
              const Be = me.ok ? me.replies.find((Ce) => Ce.requestId === te.target.requestId && Ce.botId === te.target.botId) : void 0;
              await G(
                te,
                Be ?? {
                  ...te.target,
                  status: "failed",
                  toolCalls: [],
                  error: me.ok ? "Orca 未返回对应回执。" : me.error
                },
                !me.ok && "stale" in me && me.stale,
                ve
              );
            }
            if (me.ok && R() && Ke.current === ve && (me.relayStatus && co(me.relayStatus), me.relayedTargets?.length)) {
              const te = Date.now(), Be = [];
              for (const Ce of me.relayedTargets) {
                const qt = `msg_orca_${Ce.turnTag}`;
                r.has(qt) || (r.set(qt, {
                  target: Ce,
                  expiresAt: te + Po,
                  maxWallClockAt: te + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Be.push({
                  messageId: qt,
                  senderType: "bot",
                  senderId: Ce.botId,
                  senderName: Ce.botName,
                  content: `已接力发送给「${Ce.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [Ce.botId],
                  sourceCarrier: t,
                  turnTrace: {
                    turnId: Ce.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: Ce.chatId,
                    startedAtMs: te,
                    ...Ce.environment ? { orcaChatEnvironment: Ce.environment } : {}
                  },
                  createdAtIso: new Date(te).toISOString()
                }));
              }
              Be.length > 0 && (p.appendCollaborationMessages(Be, pe, !1), A(500));
            }
          }
        } finally {
          I = !1, A(1e3);
        }
      }
    };
    return lo.current = A, A(500), () => {
      b = !0, clearTimeout(C), lo.current = () => {
      };
    };
  }, [e, E.id, B.projectChatEpoch, p]);
  const ta = P.useMemo(
    () => or({
      roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Le?.runtimeReachable,
      linkedBotCount: be.length
    }),
    [be.length, Le?.runtimeReachable]
  );
  P.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: he,
      activeProjectRevision: E.revision,
      carrier: t === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Re,
      linkedStudioBots: be.map((s) => s.botId),
      permissionMode: E.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: vt.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    he,
    E.revision,
    t,
    Re,
    be,
    E.permissionMode,
    vt
  ]);
  const Nt = () => {
    if (e?.discoverStudioBots) {
      st(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: he
      }).then((s) => {
        Pt.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        ft(s), uo(r), js(s?.probeDurationMs), p.syncDiscoveredStudioBots(r), N(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        st(!1);
      });
      return;
    }
    os();
  }, oa = (s, r, b) => {
    const C = pe.find((k) => k.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: C,
        projectPath: he,
        action: r,
        attachVideoStudioMcp: b
      }).then((k) => {
        V(null), U(k.ok ? "success" : "error"), N(k.messageZh), k.ok && Nt();
      });
      return;
    }
    uo(
      (k) => k.map((R) => {
        if (R.botId !== s) return R;
        const G = r === "bind", A = G && (R.signals.hasVideoStudioMcp || !!b);
        return {
          ...R,
          linkState: G ? A ? "linked_ready" : "needs_mcp_setup" : R.signals.hasVideoStudioMcp || R.signals.installedOvsSkills.length > 0 || R.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...R.signals,
            hasVideoStudioMcp: A,
            explicitProjectBinding: G
          }
        };
      })
    ), V(null), U("success"), N(
      r === "bind" ? `已将「${C}」加入当前工程协作绑定。` : `已将「${C}」移出当前工程协作绑定。`
    );
  }, tn = () => {
    const s = pe.filter(
      (k) => k.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((k) => k.linkState !== "unrelated_hidden"), b = s.filter((k) => k.linkState === "unrelated_hidden"), I = (k) => ({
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
    }), C = [];
    return r.length > 0 && C.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: K,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(I)
    }), b.length > 0 && C.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: K,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(I)
    }), C;
  }, on = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Qe(!0), Ge(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(K),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        ie(s), we(
          r.length > 0 ? r : tn()
        );
      }).catch((s) => {
        Ge(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Qe(!1);
      });
      return;
    }
    g || we(tn());
  }, es = (s) => {
    se(s), Ge(null), He(null), Y(!0), on();
  }, sa = (s) => {
    if (Ge(null), e?.importOrcaGroupToProject) {
      Oe(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: he
      }).then((A) => {
        so(A), No(A.groupName), Xe("success"), He(
          A.messageZh ?? `已成功接入并绑定团队「${A.groupName}」。`
        ), A.defaultResponderBotId && p.setDefaultResponderBotId(A.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: A.linkedBotIds
        }), Nt();
      }).catch((A) => {
        Ge(
          A instanceof Error ? A.message : "接入团队失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    const r = Se.find((A) => A.groupId === s.groupId), b = [
      ...r?.members ?? [],
      ...pe.filter((A) => A.origin === "orca_real_bot").map((A) => ({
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
    ], I = new Map(b.map((A) => [A.botId, A])), C = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((A) => I.get(A)).filter((A) => !!A) : r?.members ?? [];
    if (C.length === 0) {
      Ge("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const k = C.find((A) => A.botId === s.defaultResponderBotId) ?? C[0], R = s.groupName ?? r?.name ?? "Orca 协作群", G = C.map((A) => A.displayName);
    No(R), k && p.setDefaultResponderBotId(k.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: C.map((A) => A.botId)
    }), so({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: K,
      groupName: R,
      linkedBotIds: C.map((A) => A.botId),
      defaultResponderBotId: k?.botId ?? null,
      memberStatuses: C.map((A, Z) => ({
        roleKey: `group-member-${Z + 1}`,
        requestedName: A.displayName,
        displayName: A.displayName,
        botId: A.botId,
        state: A.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: A.botId === k?.botId,
        hasVideoStudioMcp: A.hasVideoStudioMcp
      })),
      ...K === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Cn(
          R,
          G,
          he
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${C.length} 位成员：${G.join("、")}），默认负责人已设为「${k?.displayName ?? "默认负责人"}」。`
    }), Xe("success"), He(
      `已接入团队「${R}」（共 ${C.length} 位成员：${G.join("、")}），默认负责人已设为「${k?.displayName ?? "默认负责人"}」。`
    );
  }, sn = async (s) => {
    so(s), ie(s.modeUsed), No(s.groupName);
    const r = s.linkedBotIds.length, b = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || b) {
      Eo(!1), Xe("success"), He(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Nt();
      return;
    }
    const I = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await Ot(I) : !1) ? (Eo(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (Xe("info"), He(
      s.targetHintZh ?? s.messageZh ?? Io
    )) : (Xe("warning"), He(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (Xe("info"), He(
      s.targetHintZh ?? s.messageZh ?? Io
    ))) : (Eo(!0), Xe("warning"), He(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Nt();
  }, na = (s) => {
    if (Ge(null), e?.provisionTeamFromTemplate) {
      Oe(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: he
      }).then((Z) => sn(Z)).catch((Z) => {
        Ge(
          Z instanceof Error ? Z.message : "生成建队指令失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    const r = ir(s.templateId);
    if (!r) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((Z) => s.selectedRoleKeys.includes(Z.roleKey)) : r.members, I = s.groupName?.trim() || r.defaultGroupName, C = b.map((Z, ne) => {
      const z = s.memberNameOverrides?.[Z.roleKey]?.trim() || Z.defaultName;
      return {
        roleKey: Z.roleKey,
        requestedName: z,
        displayName: z,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? Z.roleKey === s.defaultLeadRoleKey : ne === 0,
        hasVideoStudioMcp: !1
      };
    }), k = b.map((Z, ne) => ({
      name: s.memberNameOverrides?.[Z.roleKey]?.trim() || Z.defaultName,
      purpose: Z.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? Z.roleKey === s.defaultLeadRoleKey : ne === 0
    })), R = ar({
      groupName: I,
      members: k,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), G = k.map(
      (Z) => rr({
        name: Z.name,
        purpose: Z.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), A = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: Io,
      offerCommands: G,
      modeUsed: K,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: C,
      ...K === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Cn(
          I,
          C.map((Z) => Z.displayName),
          he
        )
      } : {},
      messageZh: Io
    };
    sn(A);
  }, ia = (s) => {
    if (Ge(null), e?.refreshTemplateProvisioningStatus) {
      Oe(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: he
      }).then((r) => {
        so(r), ie(r.modeUsed);
        const b = r.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        Xe(b > 0 ? "success" : "info"), He(
          r.messageZh ?? `已刷新：当前已就绪 ${b} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Nt();
      }).catch((r) => {
        Ge(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    Xe("info"), He(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, aa = (s, r) => {
    const b = async (I) => {
      if (!I.ok) {
        V(I.botPromptText || null), U("error"), N(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        wo(!1), V(null), U("success"), N(I.messageZh);
        return;
      }
      if (V(I.botPromptText), !await Ot(I.botPromptText)) {
        wo(!0), U("warning"), N(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (wo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        U("warning"), N(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      U("info"), N(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((I) => b(I)).catch((I) => {
        V(null), U("error"), N(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = sr({ name: s, purpose: r }), C = nr(s);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: C,
        messageZh: C
      });
    } catch (I) {
      V(null), U("error"), N(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, nn = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: be.map((b) => b.botId)
    }), uo(
      (b) => b.map((I) => ({ ...I, isDefaultLead: I.botId === s }))
    );
    const r = pe.find((b) => b.botId === s);
    ee(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, ts = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: he ?? E.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        r = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      r = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return gi(r), r;
  }, an = (s, r) => {
    if (!ro || bs(s) || r && r.length > 0) return !1;
    const b = [
      ...pe,
      ...St(Re)
    ].flatMap(
      (I) => [I.botId, I.displayName, I.displayName.replace(/\s+/g, ""), I.alias, I.mentionHandle].filter((C) => !!C).map((C) => C.trim().replace(/^@/, "").toLowerCase())
    );
    return lr(s, b).length === 0;
  }, rn = F === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Vt = async (s, r) => {
    if (an(r.content, r.explicitMentions)) {
      le(rn);
      return;
    }
    const b = $e.current, I = () => $e.current === b && p.isCurrentChatSession(E.id, B.projectChatEpoch);
    if (!I()) return;
    Bs(({ [s]: k, ...R }) => R);
    let C;
    try {
      const k = Date.now(), R = E.tracks.flatMap((Z) => Z.clips), G = r.rotateOnModelChange ?? Si, A = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: t,
        requireOrca: !0,
        ...De && !r.environmentId ? { environmentId: De } : {},
        ...wt && !G && !r.preferredSessionId && tt ? {
          preferredSessionId: wt,
          preferredSessionBotId: tt
        } : {},
        ...Ye && !r.agentId ? { agentId: Ye } : {},
        ...dt && !r.modelId ? { modelId: dt } : {},
        ...Ht && !r.effort ? { effort: Ht } : {},
        ...G ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: E.name.slice(0, 256),
          width: E.settings.width,
          height: E.settings.height,
          fps: E.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((Z, ne) => Math.max(
            Z,
            Ft(ne.timelineStart) + Ft(ne.sourceRange.duration)
          ), 0),
          defaultResponderBotId: ro ? void 0 : Re ?? void 0,
          liveProject: E
        }
      });
      if (!I()) return;
      if (G && A?.ok && Rt(!1), A?.dispatchedTargets?.length) {
        const Z = Date.now();
        ao((J) => {
          const ve = { ...J };
          for (const me of A.dispatchedTargets)
            me.botId && me.chatId && (ve[me.botId] = me.chatId);
          return ve;
        }), p.appendCollaborationMessages(A.dispatchedTargets.map((J) => ({
          messageId: `msg_orca_${J.turnTag}`,
          senderType: "bot",
          senderId: J.botId,
          senderName: J.botName,
          content: `已发送给「${J.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [J.botId],
          sourceCarrier: t,
          turnTrace: {
            turnId: J.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: J.chatId,
            startedAtMs: k,
            orcaChatEnvironment: J.environment
          },
          createdAtIso: new Date(k).toISOString()
        })), pe, !1);
        const ne = p.getCollaborationRoom().messages, z = [];
        let oe = !1;
        for (const J of A.dispatchedTargets) {
          const ve = `msg_orca_${J.turnTag}`;
          if (ne.some(
            (te) => te.messageId === ve && te.turnTrace?.state === "working"
          ))
            b.set(ve, {
              target: J,
              expiresAt: Z + Po,
              maxWallClockAt: Z + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), oe = !0;
          else {
            const te = p.findConvergedCollaborationMessage(ve, J.turnTag);
            te && z.push(te);
          }
        }
        oe && lo.current(500);
        for (const J of z)
          if (await Ln(p, J, e), !I()) return;
      }
      A?.failedTargets?.length ? C = {
        error: A.error || A.messageZh,
        errorCode: A.errorCode,
        recoverableActions: A.recoverableActions,
        botIds: A.failedTargets.map(({ botId: Z }) => Z)
      } : !A?.ok || !A.messageId ? C = {
        error: A?.error ?? A?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: A?.errorCode,
        recoverableActions: A?.recoverableActions
      } : A.dispatchedTargets?.length || (C = { messageId: A.messageId });
    } catch (k) {
      C = { error: k instanceof Error ? k.message : String(k), botIds: r.explicitMentions };
    }
    if (C && I()) {
      const k = C;
      Bs((R) => ({ ...R, [s]: k }));
    }
  }, ra = async () => {
    Ke.current += 1;
    const s = Ke.current;
    for (const [r] of $e.current)
      p.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if ($e.current.clear(), co(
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
        projectId: E.id,
        ...Uo?.activeChainId ? { rootUserMessageId: Uo.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Ke.current === s && p.isCurrentChatSession(E.id, B.projectChatEpoch) && co(r.relayStatus);
    }
    ee("已停止团队协作，后续接力已取消。");
  }, cn = P.useRef(/* @__PURE__ */ new Set()), ln = E.name && E.name.trim() && E.name.trim() !== "未命名工程" ? E.name.trim().toLowerCase().slice(0, 48) : "commercial-video", zt = async (s) => {
    le(null);
    const r = bs(s.content);
    if (r === "/handoff-orca") {
      await ts();
      return;
    }
    if (an(s.content)) {
      le(rn);
      return;
    }
    const b = `${E.id}:${B.projectChatEpoch}`, I = E.tracks.every((G) => G.clips.length === 0), C = Yo.messages.length > 0;
    let k = s.content;
    if (!To(r) && I && !C && !cn.current.has(b) && (cn.current.add(b), e?.manageAestheticSim))
      try {
        const G = await e.manageAestheticSim({
          action: "query",
          scopeTag: ln,
          limit: 5
        });
        if (!p.isCurrentChatSession(E.id, B.projectChatEpoch))
          return;
        if (G.ok && G.rules.length > 0) {
          const A = Pr(G.rules);
          A && !k.includes("[OVS-Aesthetic-SIM]") && (k = `${A}

${k}`);
        }
      } catch {
      }
    if (!To(r) && be.length > 0) {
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
        sourceCarrier: t,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], pe, !1), await Vt(G, { ...s, content: k });
      return;
    }
    const R = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: t
      },
      St(Re)
    );
    if (!R.ok) {
      le(R.messageZh);
      return;
    }
    To(r) && ee(R.summaryZh), R.linkedPatchId && et(R.linkedPatchId);
  }, os = () => {
    if (!e?.probeOrcaHost) {
      ft(gs);
      return;
    }
    st(!0), e.probeOrcaHost().then((s) => {
      ft(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      st(!1);
    });
  }, dn = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && os();
    });
  }, ss = async () => {
    const s = he ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (mt(r.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), Bt(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((b) => {
        p.setGitHubBinding(b);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, ca = async () => {
    fo(!0), gt(null);
    try {
      const s = await ss();
      if (!s)
        return gt(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return gt(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return gt(xo(s)), null;
    } finally {
      fo(!1);
    }
  }, un = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), mt(s.filePath), Bt(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        p.setGitHubBinding(r);
      }));
    });
  }, pn = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, he, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== he && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), mt(r.filePath), Bt(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, la = (s) => {
    Vs(!0), le(null), p.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const b = (/* @__PURE__ */ new Date()).toISOString(), I = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Fe["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: t,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: b
      };
      p.appendCollaborationMessages([I], pe), ee(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && et(r.patchIds[0]);
    }).finally(() => {
      Vs(!1);
    });
  }, da = (s, r) => {
    fo(!0), gt(null), Uc({
      action: s,
      options: r,
      store: p,
      hostAdapter: e,
      boundProjectPath: he,
      bindProject: ss
    }).then((b) => {
      gt(b.statusMessage);
    }).catch((b) => {
      gt(xo(b));
    }).finally(() => {
      fo(!1);
    });
  }, hn = (s) => {
    le(null);
    const r = p.acceptBotPatch(s);
    if (!r.ok) {
      le(r.error ?? "采纳提案失败");
      return;
    }
    ut === s && et(null), ee("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Wt = async (s, r, b) => {
    if (!Je.current.has(s.decisionId)) {
      if (le(null), s.providerBudgetRequest) {
        const I = s.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const C = e?.rejectUniversalProviderBudget;
          Je.current.add(s.decisionId), oo(new Set(Je.current));
          try {
            C && await Promise.resolve(C({ decisionId: s.decisionId })).catch(
              () => {
              }
            );
          } finally {
            Je.current.delete(s.decisionId), oo(new Set(Je.current)), p.removePendingNeedsMeCard(s.decisionId), ee(
              F === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const C = r.payload?.maxBudgetCeilingUsd, k = typeof C == "number" && Number.isFinite(C) && C > 0 ? C : I.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            le(
              F === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          Je.current.add(s.decisionId), oo(new Set(Je.current));
          try {
            const R = await e.approveUniversalProviderBudget({
              projectId: I.projectId,
              providerId: I.providerId,
              modelId: I.modelId,
              inputSha256: I.inputSha256,
              maxBudgetCeilingUsd: k,
              decisionId: s.decisionId
            });
            if (!R.ok) {
              le(R.messageZh);
              return;
            }
            p.removePendingNeedsMeCard(s.decisionId), ee(
              F === "zh-CN" ? `已授权 ${I.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${I.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const G = be.find((Z) => Z.botId === Re) ?? be[0], A = ro && G ? `@${G.displayName} ` : "";
            zt({
              content: `${A}已批准 ${I.modelId} 单次预算上限 $${R.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${R.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (R) {
            le(
              R instanceof Error ? R.message : F === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            Je.current.delete(s.decisionId), oo(new Set(Je.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && s.conflictId) {
        const I = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, C = p.resolveConflict({
          conflictId: s.conflictId,
          executionMode: "manual_apply",
          expectedRevision: p.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: I
        });
        C.ok ? (pt(null), ee(
          `已采纳冲突方案（${C.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : le(C.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const I = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (I) {
          if (r.actionType === "cancel")
            p.rejectTimelineEditProposal(I), ee("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            const k = p.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: s.decisionId
            });
            k.ok ? ee("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(k.messageZh);
          } else {
            const k = p.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            k.ok ? ee("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(k.messageZh);
          }
          return;
        }
        const C = p.getSnapshot().activeExecutionPlan;
        if (C && (!s.planId || C.planId === s.planId)) {
          const k = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, R = p.approveExecutionPlan({
            plan: C,
            action: r.actionType,
            ...b ? { stepOverrides: b } : {},
            ...k !== void 0 ? { raisedRunCostCapUsd: k } : {}
          });
          if (!R.ok) {
            le(R.messageZh);
            return;
          }
          if (R.cancelled) {
            ee(R.messageZh);
            return;
          }
          Qi();
          return;
        }
        if (r.payload?.redoBots) {
          p.dismissNeedsMeCard(s.decisionId), ee("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        p.dismissNeedsMeCard(s.decisionId), ee("已按你的选择处理待决策项。");
      }
    }
  }, mn = (s, r) => {
    const b = r.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const C = s.options.find((k) => k.actionType === "downgrade_local");
      if (C) {
        Wt(s, C);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const C = s.options.find((k) => k.actionType === "cancel");
      if (C) {
        Wt(s, C);
        return;
      }
    }
    const I = s.options.find((C) => C.recommended) ?? s.options[0];
    I && (Wt(s, I), ee(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, fn = (s) => {
    const r = p.rollbackConflictResolution({
      auditId: s,
      expectedRevision: p.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      le(r.messageZh);
      return;
    }
    le(null), ee(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, ua = async (s, r) => {
    let b = r?.overlayAssets;
    if (s === "local-render" && !b && e?.captureOverlayAssets) {
      const C = p.getSnapshot().project, k = p.exportProvider.createDefaultLocalRenderSpec(C, r?.localRender);
      b = await e.captureOverlayAssets(C, k, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...r, overlayAssets: b });
    const I = p.getSnapshot().lastExportPreview;
    if (e && I) {
      const C = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${I.fileName}.txt` : I.fileName,
        mimeType: I.mimeType,
        ...C ? { bytes: C.encode(I.content) } : {}
      });
    }
  }, Ot = async (s) => {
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
  return /* @__PURE__ */ fe.jsxs(
    "div",
    {
      ref: W,
      className: `workbench-root aio-workbench-root ${$.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: M.layoutStyle,
      "data-theme": de,
      "data-locale": F,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": t,
      "data-embed-bot-chat": String($.embedBotChat),
      "data-resizing": String(M.isResizing),
      "data-expanded-zone": M.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ fe.jsx(
          cc,
          {
            projectName: E.name,
            locale: F,
            carrierMode: t,
            linkedGroupLabel: xs ?? (be.length > 0 ? `Orca 协作群 · ${be.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: ea?.displayName ?? null,
            splitCompareOpen: Ze,
            pluginProposalsOpen: Ae,
            orcaConnection: E.orcaConnection,
            orcaHostProbe: Le,
            activeBotCount: Yi,
            pendingProposalCount: Kt.length,
            pendingNeedsMeCount: vt.length,
            githubBinding: E.githubBinding,
            orcaPopoverOpen: q,
            githubPopoverOpen: Me,
            systemPopoverOpen: Ue,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              Ee(!1), ye(!1), Te((s) => !s);
            },
            onToggleGitHubPopover: () => {
              Ee(!1), ye(!1), Pe((s) => !s);
            },
            onToggleSplitCompare: () => je((s) => !s),
            onTogglePluginProposals: () => {
              Ee(!1), ye((s) => !s);
            },
            onOpenExportModal: () => {
              Ls("otio"), Go(!0);
            },
            onToggleLocale: () => re((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              Te(!1), Pe(!1), ye(!1), Ee((s) => !s);
            }
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ fe.jsx(
          mr,
          {
            open: Ae,
            locale: F,
            pendingPatches: Kt,
            pendingNeedsMeCards: vt,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: Js,
            autoApprovePolicy: E.autoApprovePolicy,
            conflictAuditLog: Xs,
            rolledBackAuditIds: E.rolledBackAuditIds ?? [],
            activeComparePatchId: Ze ? Xo?.patchId ?? null : null,
            activeCompareCandidateId: Ze ? Gt?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Rs,
            onClose: () => ye(!1),
            onAcceptPatch: hn,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), ut === s && et(null);
            },
            onToggleComparePatch: (s) => {
              pt(null), Ze && ut === s ? je(!1) : (et(s), je(!0));
            },
            onSelectNeedsMeOption: Wt,
            onFreeformNeedsMeReply: mn,
            onToggleSplitCompareCandidate: (s, r) => {
              Ze && Gt?.candidateId === s ? (je(!1), pt(null)) : (et(null), pt({ candidateId: s, patch: r }), je(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: fn
          }
        ),
        /* @__PURE__ */ fe.jsx(
          fr,
          {
            open: q,
            locale: F,
            projectName: E.name,
            orcaHostProbe: Le,
            orcaConnection: E.orcaConnection,
            orcaGroupTitle: _s,
            discoveredBots: pe,
            boundProjectPath: he,
            probing: zs,
            onClose: () => Te(!1),
            onRecheckHost: os,
            onOpenOrcaApp: ts,
            onImportTeam: () => {
              Te(!1), es("import-group");
            },
            onBindAndWatchProject: ss,
            onCopyText: Ot
          }
        ),
        /* @__PURE__ */ fe.jsx(
          gr,
          {
            open: Me,
            locale: F,
            githubBinding: E.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(he) ? null : he,
            busy: Vi,
            statusMessage: zi,
            onClose: () => Pe(!1),
            onBindProject: e?.bindAndWatchProjectFile ? ca : void 0,
            onRunAction: da
          }
        ),
        /* @__PURE__ */ fe.jsx(
          vr,
          {
            open: Ue,
            locale: F,
            revision: E.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: he,
            diagnostics: Gi,
            statusNote: Zi,
            onClose: () => Ee(!1),
            onOpenProjectFile: e?.openProjectFile ? un : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                ho(!1), Zs(void 0), ht({}), je(!1), ee(null), le(null), mt(s.orcaConnection?.boundProjectPath ?? null), Bt("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                Bt(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => pn() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => pn(!0) : void 0,
            onOpenModelSettings: () => po(!0)
          }
        ),
        /* @__PURE__ */ fe.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ fe.jsx(
                lc,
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
                  teamLiveStatus: B.teamLiveStatus,
                  locale: F,
                  demoBusy: Fi,
                  demoStatusMessage: Ui,
                  pendingPatches: Kt,
                  takeProposals: B.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: Ze ? Xo?.patchId ?? null : null,
                  activeCompareCandidateId: Ze ? Gt?.candidateId ?? null : null,
                  guardrailMessage: Hi,
                  permissionMode: E.permissionMode,
                  budgetGuard: E.budgetGuard,
                  costLedger: E.costLedger,
                  vaultRecords: Li,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? qo : void 0,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: vt,
                  conflictSessions: Js,
                  autoApprovePolicy: E.autoApprovePolicy,
                  conflictAuditLog: Xs,
                  rolledBackAuditIds: E.rolledBackAuditIds,
                  roomTitle: xs,
                  orcaGroupTitle: _s,
                  roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Le?.runtimeReachable,
                  discoveredBots: pe,
                  defaultResponderBotId: Re,
                  roomMessages: Yo.messages,
                  harnessManifest: ta,
                  continueInOrcaNote: fi,
                  orcaDispatchFeedback: Oo,
                  projectName: E.name,
                  environments: vi,
                  activeEnvironmentId: De,
                  onSelectEnvironment: (s) => {
                    bi(s), Tt(null), Mt(null);
                  },
                  installedEngines: Do,
                  loadingEngines: Ii,
                  engineModels: jo,
                  loadingModels: Ci,
                  selectedAgentId: Ye,
                  selectedModelId: dt,
                  selectedEffort: Ht,
                  onSelectEngine: (s) => {
                    Lo(s), Tt(null), Mt(null), wt && Rt(!0);
                  },
                  onSelectModel: (s, r) => {
                    Tt(s), r && Mt(r), wt && Rt(!0);
                  },
                  onSelectEffort: (s) => {
                    Mt(s), wt && Rt(!0);
                  },
                  memberSessions: ki,
                  activeSessionId: wt,
                  loadingSessions: Ti,
                  onOpenSessionsPopover: () => {
                    const s = Re ?? be[0]?.botId;
                    !s || !e?.listMemberSessions || (Ns(!0), e.listMemberSessions({ environmentId: De, memberId: s }).then((r) => io(r)).catch(() => io([])).finally(() => Ns(!1)));
                  },
                  onSelectSession: (s) => {
                    tt && ao((r) => ({
                      ...r,
                      [tt]: s
                    })), Rt(!1);
                  },
                  onCreateNewSession: () => {
                    const s = tt;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: De,
                      memberId: s,
                      ...Ye ? { agentId: Ye } : {},
                      ...dt ? { modelId: dt } : {},
                      ...Ht ? { effort: Ht } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (ao((b) => ({
                        ...b,
                        [s]: r.session.sessionId
                      })), io((b) => [r.session, ...b]), Rt(!1), ee(`已为成员开启新对话：${r.session.title}`)) : le(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: De,
                      sessionId: s,
                      title: r
                    }).then((b) => {
                      b.ok && io(
                        (I) => I.map((C) => C.sessionId === s ? { ...C, title: b.title } : C)
                      );
                    });
                  },
                  mentionOnlyMode: ro,
                  onToggleMentionOnlyMode: (s) => Mi(s),
                  onSteerNowMessage: (s) => {
                    zt({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return ee(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const b = Oo[s.messageId], I = b && "error" in b ? b.botIds : void 0;
                    if (r.kind === "cold_launch")
                      ao((C) => {
                        const k = { ...C };
                        for (const R of I ?? (tt ? [tt] : []))
                          delete k[R];
                        return k;
                      }), Vt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const C = jo.find((R) => R.modelId !== dt) ?? jo[0], k = Do.find((R) => R.agentId !== Ye) ?? Do[0];
                      C && Tt(C.modelId), k && Lo(k.agentId), Vt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        agentId: r.agentId ?? k?.agentId,
                        modelId: r.modelId ?? C?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      Vt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    Ds(s ?? Re ?? null), Os(r ?? "soul"), Fo(!0);
                  },
                  queuedFollowUps: Ai,
                  nativeFollowUp: be.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: nn,
                  onOpenManageBotsDrawer: () => kt(!0),
                  onOpenImportOrcaGroupWizard: () => es("import-group"),
                  onOpenCreateTeamTemplateWizard: () => es("create-template"),
                  onContinueInOrca: ts,
                  canRetryOrcaReply: (s) => !!$e.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = $e.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const b = Date.now();
                    r.expiresAt = b + Po, r.maxWallClockAt = Math.max(r.maxWallClockAt, b + 30 * 6e4), p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), lo.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = Oo[s.messageId];
                    r && "error" in r && Vt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: zt,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Rs,
                  onUpsertNeedsMeCard: ai,
                  onDismissNeedsMeCard: ri,
                  onInterruptTurn: (s) => {
                    const r = $e.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), ee(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Bi((r) => [...r, s]), ee(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: la,
                  onSendInstruction: (s) => void zt({ content: s }),
                  defaultAestheticScopeTag: ln,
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
                    }), !r.ok) || await zt({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), r;
                  },
                  onDirectExportFromAesthetic: () => {
                    Ls("local-render"), Go(!0);
                  },
                  onAcceptPatch: hn,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), ut === s && et(null);
                  },
                  onToggleComparePatch: (s) => {
                    pt(null), Ze && ut === s ? je(!1) : (et(s), je(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    p.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    p.setExecutionPermissionMode(s, {
                      syncPermissionMode: e?.setPermissionMode,
                      prepareMedia: e?.prepareChatMedia,
                      importMedia: e?.importActionLocalMedia
                    }), ee({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const b = E.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(b, r);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: I
                    }), ee(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    le(null);
                    const s = p.runDemoCostApprovalScenario();
                    ee(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    le(null);
                    const s = p.runDemoMultiBotConflictScenario();
                    ee(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    le(null), p.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && ee(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Wt,
                  onFreeformNeedsMeReply: mn,
                  onToggleSplitCompareCandidate: (s, r) => {
                    Ze && Gt?.candidateId === s ? (je(!1), pt(null)) : (et(null), pt({ candidateId: s, patch: r }), je(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: fn,
                  shotRoutingPreview: wi,
                  onOpenModelSettings: () => po(!0),
                  virtualGroupRelayStatus: Uo,
                  onStopTeamCollaboration: () => {
                    ra();
                  },
                  onTriggerShotRoutingPreview: () => {
                    le(null);
                    const s = p.previewShotModelRouting(!0);
                    Ni(s);
                    const r = s.filter(
                      (I) => I.chosenChannel === "local_motion_graphic_ae"
                    ).length, b = s.reduce(
                      (I, C) => I + C.estimatedCostUsd,
                      0
                    );
                    ee(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${s.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              $.embedBotChat && M.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                us,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: F === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: M.leftHubWidth,
                  min: M.bounds.leftMin,
                  max: M.bounds.leftMax,
                  onResizeStart: () => M.setIsResizing(!0),
                  onResize: M.setLeftHubWidth,
                  onResizeEnd: () => M.setIsResizing(!1),
                  onReset: M.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ fe.jsx(
                dc,
                {
                  locale: F,
                  embedBotChat: $.embedBotChat,
                  project: E,
                  activeClip: Wi,
                  auditioning: !!Qo,
                  activeGraph: Ws,
                  playbackUrls: Vo,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: he,
                  luts: E.luts,
                  playhead: E.playhead,
                  subscribePlayhead: p.subscribePlayhead,
                  getPlayhead: p.getPlayhead,
                  isPlaying: Ko,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: _t,
                  splitCompareOpen: Ze,
                  splitPositionPct: $i,
                  comparePatch: Xo,
                  isExpanded: M.expandedZone === "preview",
                  onToggleExpand: M.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void qs(s) : void 0,
                  onOpenProject: e?.openProjectFile ? un : void 0,
                  onGenerateFirstShot: () => {
                    M.restoreExpandedZone(), ke(!0), O((s) => s + 1);
                  },
                  onTogglePlay: () => ho((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Di((s) => !s),
                  onToggleSplitCompare: () => je((s) => !s),
                  onChangeSplitPosition: ji
                }
              ),
              X && M.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                us,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: F === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: M.rightDrawerWidth,
                  min: M.bounds.rightMin,
                  max: M.bounds.rightMax,
                  onResizeStart: () => M.setIsResizing(!0),
                  onResize: M.setRightDrawerWidth,
                  onResizeEnd: () => M.setIsResizing(!1),
                  onReset: M.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ fe.jsx(
                yr,
                {
                  generationCard: /* @__PURE__ */ fe.jsx(
                    uc,
                    {
                      project: E,
                      clip: nt,
                      focusPrompt: Ie,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Zo,
                      quote: e?.falQuote,
                      run: qi,
                      adopt: (s) => {
                        const r = p.adoptFalTake(s);
                        return r && ho(!1), r;
                      },
                      audition: (s, r) => {
                        ho(!1), Zs({ clipId: s, takeId: r }), p.selectClip(s);
                        const b = Yt(p.getSnapshot().project);
                        b && p.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => po(!0)
                    }
                  ),
                  locale: F,
                  connectedMemberCount: be.filter((s) => !s.paused).length,
                  open: X,
                  project: E,
                  activeClip: nt,
                  activeGraph: Ws,
                  luts: E.luts,
                  onToggleOpen: () => ke((s) => !s),
                  onUpdateColorGrade: (s, r, b) => p.updateColorGrade(s, r, b),
                  onUpdateLut3d: (s, r, b, I) => p.updateLut3d(s, r, b, I),
                  onUpdateAudioMix: (s, r, b) => {
                    const I = E.tracks.filter((C) => C.kind === "audio").map((C) => C.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: b,
                        bgmTrackIds: I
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
                  manimProbe: hi,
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
        M.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
          us,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: F === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: M.timelineHeight,
            min: M.bounds.timelineMin,
            max: M.bounds.timelineMax,
            onResizeStart: () => M.setIsResizing(!0),
            onResize: M.setTimelineHeight,
            onResizeEnd: () => M.setIsResizing(!1),
            onReset: M.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ fe.jsx(
          pc,
          {
            onImportMedia: e?.importMediaFiles ? () => void qs() : void 0,
            importingMedia: Us,
            locale: F,
            project: E,
            tracks: E.tracks,
            playhead: E.playhead,
            subscribePlayhead: p.subscribePlayhead,
            getPlayhead: p.getPlayhead,
            selectedClipId: E.selectedClipId ?? null,
            botPresence: Zt,
            botActions: Ji,
            choreoEnteringTargets: B.choreoEnteringTargets,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: Jo,
            trackDensity: M.trackDensity,
            onChangeTrackDensity: M.setTrackDensity,
            isExpanded: M.expandedZone === "timeline",
            onToggleExpand: M.toggleExpandTimeline,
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
        /* @__PURE__ */ fe.jsx(
          hc,
          {
            presence: Zt,
            containerRef: W,
            hidden: _t,
            nowMs: Jo
          }
        ),
        /* @__PURE__ */ fe.jsx(
          br,
          {
            hostAdapter: e,
            project: E,
            open: Ho,
            initialFormat: Oi,
            manifests: E.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => Go(!1),
            onPlanExport: ua
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Ir,
          {
            open: xt,
            locale: F,
            modelPoolConfig: E.modelPoolConfig,
            budgetGuard: E.budgetGuard,
            costLedger: E.costLedger,
            cycleSpentUsd: E.cycleSpentUsd,
            onClose: () => po(!1),
            onUpdateModelPool: (s) => {
              const r = p.updateModelPoolConfig(s);
              ee(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = p.updateBudgetGuard(s);
              ee(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Ot,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: mo,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? dn : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ fe.jsx(
          Cr,
          {
            open: lt,
            locale: F,
            discoveredBots: pe,
            defaultResponderBotId: Re,
            probeDurationMs: Ei,
            refreshing: zs,
            statusMessage: y,
            statusTone: L,
            handoffPromptText: Q,
            autoExpandPrompt: ui,
            onClose: () => kt(!1),
            onRefresh: Nt,
            onAuthorizeBot: oa,
            onSetDefaultLead: nn,
            onProposeNewBot: aa,
            onCopyPrompt: Ot,
            onOpenRoleSoulEditor: (s, r) => {
              kt(!1), Ds(s ?? Re ?? null), Os(r ?? "soul"), Fo(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ fe.jsx(
          Sr,
          {
            open: Ri,
            locale: F,
            initialTab: xi,
            bots: pe.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: _i ?? Re,
            environmentId: De,
            onClose: () => Fo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ fe.jsx(
          kr,
          {
            open: ce,
            initialTab: ue,
            locale: F,
            provisioningMode: K,
            existingGroups: Se,
            discoveredBots: pe,
            loadingGroups: qe,
            busy: Ne,
            provisioningResult: _o,
            statusMessage: ci,
            statusTone: li,
            errorMessage: pi,
            autoExpandPrompt: di,
            onClose: () => Y(!1),
            onRefreshGroups: on,
            onImportGroup: sa,
            onProvisionTemplate: na,
            onRefreshTemplateStatus: ia,
            onCopyGuidedSetup: Ot,
            onOpenOrcaApp: dn
          }
        )
      ]
    }
  );
}
const qc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "51f5f744daffb51db9cc77c76e68ecd30421c63c",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: dr
});
function Qc(h, e) {
  const t = ma.createRoot(h);
  return t.render(vn.createElement(Fn, e)), {
    rerender(o) {
      t.render(vn.createElement(Fn, o));
    },
    unmount() {
      t.unmount();
    }
  };
}
export {
  Yc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  el as ActiveStudioSessionPointerSchema,
  ad as AestheticScoreBadge,
  Ql as AestheticTasteFeedbackPopover,
  tl as BANNED_TEAM_JARGON_TOKENS,
  Fe as BOT_ROLE_DEFAULTS,
  ol as BUILTIN_DIRECTOR_SKILL_IDS,
  sl as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Aa as BotActionEventSchema,
  nl as BotDrivenParameterPatchSchema,
  _a as BotPresenceStateSchema,
  il as BuiltinDirectorSkillIdSchema,
  al as CLIP_TRANSITION_PRESET_IDS,
  Xl as COMMERCIAL_MOTION_TEMPLATES,
  Yl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  rl as ClipTransitionPresetIdSchema,
  Gn as ClipTransitionSchema,
  cl as CollaborationRoomStateSchema,
  qn as CommercialMotionBaseParamsSchema,
  Wn as CommercialMotionTemplateIdSchema,
  ll as DEFAULT_FAL_MODEL_CATALOG,
  ys as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  dl as DEFAULT_POSTPROCESSING_STACK,
  ul as DIRECTOR_SKILLS_CATALOG,
  pl as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  hl as DirectorSkillCatalogEntrySchema,
  ml as DirectorSkillUpstreamSourceSchema,
  Ea as GitHubBindingStateSchema,
  fl as GitHubBotActionRequestSchema,
  gl as MATH_EXPLAINER_TEMPLATES,
  vl as MATH_EXPLAINER_TEMPLATE_IDS,
  yl as MIT_GL_TRANSITION_MANIFEST,
  ed as MOTION_3D_PRESETS,
  bl as MOTION_3D_PRESET_IDS,
  Pa as MathExplainerSceneSchema,
  ga as Motion3DPresetIdSchema,
  Un as Motion3DSceneSchema,
  hc as MultiBotCursorLayer,
  Qa as NeedsMeDecisionCardSchema,
  tr as ORCA_PLUGIN_INSTALL_COMMAND,
  dr as OVS_CORE_SCHEMA_VERSION,
  Il as OrcaBotServerInfoSchema,
  Cl as OrcaHostProbeResultSchema,
  Sl as OrcaHostProbeResultV2Schema,
  kl as PRESET_VIDEO_TEAM_TEMPLATES,
  td as PROGRAMMATIC_MOTION_TEMPLATES,
  Pl as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Tl as PluginSidebarCockpitStateSchema,
  Ml as PostprocessingStackSchema,
  Ma as ProgrammaticMotionParamsSchema,
  Rl as ProgrammaticMotionSceneSchema,
  Ta as ProgrammaticMotionTemplateIdSchema,
  Dt as ProjectDocumentSchema,
  xl as ProposeNewStudioBotResultSchema,
  _l as StudioBotCapabilityRecordSchema,
  Al as StudioCarrierModeSchema,
  Bl as StudioHostCapabilitiesSchema,
  Io as TEAM_CREATION_HANDOFF_HINT_ZH,
  El as TeamProvisioningError,
  wl as TeamProvisioningResultSchema,
  qc as VENDOR_PROVENANCE,
  rd as VisualTreatmentCard,
  Fn as WorkbenchApp,
  Lc as WorkbenchStore,
  xa as applyConfirmedBotPatchToProject,
  Da as applyTimelineEditProposalInProject,
  Nl as assertSafeCliBotRef,
  Cn as buildGuidedGroupSetupPayload,
  Ol as buildMultiBotCollabPrompt,
  rr as buildSanitizedOfferCommand,
  sr as buildSingleBotCreationPromptZh,
  nr as buildSingleBotCreationTargetHintZh,
  ar as buildTeamCreationBotPromptZh,
  Dl as classifyStudioBotLinkState,
  St as createBuiltinLocalPerspectiveBots,
  ct as createDefaultCollaborationRoomState,
  or as createDefaultHarnessManifest,
  $l as createDefaultPostprocessingStack,
  jl as createInitialProject,
  ae as createRationalTime,
  er as createStudioHostCapabilities,
  _e as createTimeRange,
  Ra as fromBridgeV1ApplyBotPatch,
  Ll as fromBridgeV1GitHubSyncAction,
  Fl as getDirectorSkillById,
  Ul as getDirectorSkillsForRole,
  Hl as getMitTransitionManifestEntry,
  Lr as getMotion3DPreset,
  Yr as getProgrammaticMotionTemplate,
  Na as inspectTimelineForProject,
  rc as isBotPresenceActive,
  Gl as isBuiltinDirectorSkillId,
  od as listCommercialMotionTemplates,
  Kl as listMitTransitionPresets,
  sd as listMotion3DPresets,
  nd as listProgrammaticMotionTemplates,
  Zl as matchExplicitDirectorSkillIdInText,
  Qc as mountWorkbenchUi,
  Oa as proposeTimelineEditInProject,
  cd as resolveActiveClipTransitionAtPlayhead,
  ld as resolveClipCommercialMotion,
  Xa as routeRoomMessage,
  Vl as sanitizeSafeCliBotRef,
  zl as searchOfflineFalModels,
  Ua as selectModelForShot,
  Wl as toBridgeV1Snapshot,
  ot as validateProjectInvariants
};
