/* Bundled offline from IcestoneTech/video-studio-core@0b34d6aec108ee59c8180a090d28a4fd3e57bd2a (@ovs/workbench-ui) */
import { r as T, j as W, c as mi, R as No } from "./react-vendor.js";
import { aA as Ht, i as F, E as Qe, h as te, U as Ye, S as gi, aB as fi, M as Yo, aC as es, aD as ts, u as os, x as vi, aE as bi, createBlankStudioProject as yi, ProjectDocumentSchema as qe, v as $o, n as ki, o as Ii, aF as Si, aG as Pi, aH as Ci, MathExplainerSceneSchema as Ri, e as xi, d as Ti, aI as _i, a5 as se, ah as Mi, aJ as Bi, aK as Ei, aL as Ai, aM as wi, a as Ni, aN as $i, aO as Di, aP as Oi, aQ as Li, aa as Do, ay as ji, ae as Fi, aR as Ui, au as Zt, aS as Gi, aT as Hi, a9 as Zi, aU as Vi, aV as Oo, aW as zi, aX as Ot, aY as Ki, aZ as Wi, a_ as qi, a$ as Qi, b0 as Le, ac as Xe, b1 as ut, parseOvsActionsFromReply as Xi, b2 as ss, routeRoomMessage as Ji, af as Yi, b3 as Vt, b4 as ea, ab as Lo, aj as ta, ad as oa, b5 as sa, b6 as ia, b7 as aa, b8 as na, b9 as ra, ba as jo, at as ca, bb as pt, O as la } from "./core-schema.js";
import { bc as Gn, bd as Hn, be as Zn, bf as Vn, bg as zn, _ as Kn, bh as Wn, bi as qn, ap as Qn, bj as Xn, bk as Jn, MATH_EXPLAINER_TEMPLATES as Yn, MATH_EXPLAINER_TEMPLATE_IDS as er, D as tr, bl as or, bm as sr, bn as ir, bo as ar, bp as nr, az as rr, bq as cr, br as lr, c as dr, bs as ur, bt as pr, bu as hr, bv as mr, bw as gr, bx as fr, by as vr, bz as br, ak as yr, bA as kr, bB as Ir, createInitialProject as Sr, bC as Pr, I as Cr, bD as Rr, bE as xr, ao as Tr, a1 as _r } from "./core-schema.js";
import { D as da, q as ua, s as pa, v as ha, t as ma, u as ga, w as fa, x as va, y as ba, A as ya, B as ka, z as Ia, E as Sa, F as Pa, G as is, H as vt, I as zt, J as as, K as mt, m as Ca, d as ns, f as rs, g as cs, T as je, L as ls, O as Ra, Q as Fo, R as Uo, S as xa, U as gt, V as Go, X as Ho, Y as Zo, Z as Vo, _ as Ta, $ as _a, a0 as Ma, a1 as Ba, a2 as Ea, a3 as Aa, a4 as wa, a5 as Lt, a6 as Na, a7 as $a, a8 as Da, a9 as Oa, n as La } from "./ovs-engines.js";
import { o as Br, aa as Er, M as Ar, P as wr, ab as Nr, ac as $r, ad as Dr } from "./ovs-engines.js";
import { r as ja, p as Fa, b as Kt, g as Ua, I as Ga, W as ds, B as jt, D as ht, s as zo, f as Je, c as Ha, a as Za, e as Va, u as za, d as Ka, i as Wa, A as qa, P as Qa, O as Xa, G as Ja, S as Ya, h as en, j as Ft, k as tn, l as on, F as sn, m as an, M as nn, E as rn, n as cn, o as ln, T as dn, q as ft } from "./workbench-components.js";
import { t as Lr, v as jr } from "./workbench-components.js";
const Ko = "ovs.webgpu-compositor", Wo = "ovs.export-interop", qo = da.id, Wt = {
  serializeProjectToOtio: fa,
  validateOtioDocument: ga,
  exportProjectToFcpxml: ma,
  validateFcpxmlDocument: ha,
  createDefaultLocalRenderSpec: pa,
  planFfmpegRender: ua
}, un = [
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
function Qo(v) {
  const e = v.list(), o = e.filter(
    (u) => u.kind === "mcp-external" || u.tier === "external_enhanced"
  ), t = e.filter(
    (u) => u.tier === "builtin_baseline" && !u.isMock
  ), a = un.filter(
    (u) => e.some(
      (m) => !m.isMock && m.capabilities.includes(u)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Pa;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: a
  };
}
function pn() {
  return {
    manifest: {
      id: Ko,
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
      const v = Date.now(), e = await Fa(), o = Math.max(0, Date.now() - v);
      return {
        connectorId: Ko,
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
    async invoke(v) {
      return ja(v);
    }
  };
}
function hn(v = Wt) {
  return {
    manifest: {
      id: Wo,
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
        connectorId: Wo,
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
      return Kt(e.project, e.format, {
        ...e.options,
        provider: v
      });
    }
  };
}
function mn(v = {}, e = {}) {
  const o = e.exportProvider ?? Wt, t = new va(v);
  return t.register(pn()), t.register(hn(o)), ba(t, e.aiProviders), t.register(new ya(e.aeBridge)), t.register(new ka()), t.register(new Ia()), t.register(Sa()), t;
}
function gn(v, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new is(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return v.register(e);
}
function fn(v, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new is(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return v.register(e);
}
function vn(v, e) {
  return JSON.stringify([v, e]);
}
function us(v) {
  return v?.status === "proposed" && v.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
class bn {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const n = i.turnTrace?.actionExecution;
      return n && us(n) ? [n.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      a.get(i) !== "settled" && a.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function yn(v, e) {
  const o = [], t = [];
  for (const a of v) {
    if (a.type === "propose_ai_generation") continue;
    if (a.type !== "import_local_media") {
      o.push({ action: a });
      continue;
    }
    const i = await e?.(a.filePath).catch(() => {
    });
    i?.ok ? o.push({ action: a, media: i.media }) : t.push(i?.error ?? "无法导入本机素材。");
  }
  return { edits: o, warnings: t };
}
function Ut(v, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...v, tracks: v.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function Xo(v, e, o) {
  return ts.parse({ id: o, presetId: v === "cross_dissolve" ? "fade" : v, durationSec: e });
}
function kn(v, { action: e, media: o }, t) {
  const a = v.settings.fps, i = (g) => F(g, a), n = (g) => Math.round(Qe(g) * a), c = (g, R, E = 0) => g ?? (R === void 0 ? E : Math.round(R * a)), l = (g, R) => {
    const E = R ? v.tracks.find((N) => N.id === R) : v.tracks.find((N) => N.kind === g);
    if (E && (!R || E.kind === g)) return { track: E, project: v };
    if (R) throw new Error("目标轨道不存在或类型不符。");
    const A = es.parse({ kind: g, id: `${t}_track`, name: g === "subtitle" ? "S1 字幕" : g });
    return { track: A, project: { ...v, tracks: [...v.tracks, A] } };
  };
  if (e.type === "set_project_meta") {
    const { title: g, width: R = v.settings.width, height: E = v.settings.height, fps: A = a } = e;
    return { project: {
      ...v,
      name: g ?? v.name,
      settings: { ...v.settings, width: R, height: E, fps: A },
      playhead: F(Math.round(Qe(v.playhead) * A), A)
    } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const g = e.type === "add_shot_clip" ? e : void 0, R = g?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), E = g?.trackKind ?? (R && g ? v.tracks.find((w) => w.id === R)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), A = l(E, R), N = A.track.clips.reduce((w, $) => Math.max(w, n($.timelineStart) + n($.sourceRange.duration)), 0), B = o ? Math.floor(o.durationSeconds * a + 1e-6) : c(g?.durationFrames, g?.durationSec, 3 * a), j = te(i(0), i(Math.max(1, Math.round(B)))), p = Ye.parse({
      id: t,
      name: e.title ?? g?.label ?? o?.name ?? "分镜",
      timelineStart: i(c(e.startFrame, e.startSec, N)),
      sourceRange: j,
      nodeGraphId: v.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: j,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: g ? { storyboard: !0, label: g.label, notes: g.notes, prompt: g.prompt, colorTag: g.colorTag } : void 0,
      transitionIn: g?.transitionIn ? Xo(g.transitionIn, Math.min(0.5, B / a), `${t}_in`) : void 0
    });
    return { project: vt(A.project, A.track.id, p), primary: p };
  }
  if (e.type === "upsert_subtitle") {
    const g = l("subtitle"), R = e.subtitleId ?? `${t}_cue`, E = g.track.clips.find((D) => D.subtitleCues.some((L) => L.id === R)), A = E?.subtitleCues.find((D) => D.id === R), N = c(e.startFrame, e.startSec, n(A ? A.range.startTime : v.playhead)), B = c(e.endFrame, e.endSec, A ? N + n(A.range.duration) : N + Math.round(2 * a));
    if (B <= N) throw new Error("字幕结束时间必须晚于开始时间。");
    const j = gi.parse({ id: R, text: e.text, range: te(i(N), i(B - N)), style: e.style ?? A?.style }), p = E ?? g.track.clips.find((D) => D.metadata?.chatSubtitleCarrier === !0), w = p ?? Ye.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: te(i(0), i(B)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), $ = {
      ...w,
      subtitleCues: [...w.subtitleCues.filter((D) => D.id !== R), j],
      sourceRange: { ...w.sourceRange, duration: i(Math.max(B, n(w.sourceRange.duration))) }
    };
    return { project: Ut(g.project, g.track, p ? g.track.clips.map((D) => D.id === w.id ? $ : D) : [...g.track.clips, $]), primary: { ...$, timelineStart: i(N) } };
  }
  if (e.type === "update_color_grade") {
    const g = v.nodeGraphs.find((B) => B.nodes.some((j) => j.kind === "color_grade"));
    if (!g) throw new Error("未找到调色节点。");
    const R = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, E = R && Ua(v.luts).find((B) => B.id === R || B.title === R), A = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !E && A === void 0) throw new Error("未找到调色预设。");
    const N = g.nodes.map((B) => {
      if (B.kind === "lut_3d" && E) return { ...B, params: { ...B.params, lutId: E.id } };
      if (B.kind !== "color_grade") return B;
      const { exposure: j = B.params.exposure, contrast: p = B.params.contrast, saturation: w = B.params.saturation } = e, $ = e.temperature ?? (e.warmth === void 0 ? A ?? B.params.temperature : e.warmth * 100);
      return { ...B, params: { ...B.params, exposure: j, contrast: p, saturation: w, temperature: $ } };
    });
    return { project: { ...v, nodeGraphs: v.nodeGraphs.map((B) => B.id === g.id ? { ...g, nodes: N } : B) } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: v };
  const u = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, d = e.clipId ?? (m === void 0 ? v.selectedClipId : void 0), h = v.tracks.find((g) => u ? g.id === u : d ? g.clips.some((R) => R.id === d) : g.kind === "video"), k = d ? h?.clips.find((g) => g.id === d) : h?.clips[m ?? -1];
  if (!h || !k) throw new Error("未找到目标片段。");
  if (h.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Ut(v, h, h.clips.filter((g) => g.id !== k.id)) };
  if (e.type === "split_clip") {
    const g = i(c(e.atFrame, e.atSec, n(v.playhead))), R = zt(v, k.id, g), E = R.tracks.find((A) => A.id === h.id)?.clips.find((A) => n(A.timelineStart) === g.value);
    return { project: R, primary: E };
  }
  if (e.type === "move_clip") {
    const g = i(c(e.startFrame, e.startSec, n(k.timelineStart)));
    return { project: as(v, k.id, e.targetTrackId ?? h.id, g), primary: { ...k, timelineStart: g } };
  }
  if (e.type === "trim_clip") {
    const g = n(k.sourceRange.startTime), R = e.inFrame ?? g, E = g + n(k.sourceRange.duration), A = e.outFrame ?? c(e.durationFrames, e.durationSec, E - R) + R;
    if (A <= R) throw new Error("修剪后的片段必须大于零帧。");
    let N = v;
    return A > E && (N = mt(N, k.id, "out", i(A - E))), R !== g && (N = mt(N, k.id, "in", i(R - g))), A < E && (N = mt(N, k.id, "out", i(A - E))), { project: N, primary: N.tracks.find((B) => B.id === h.id)?.clips.find((B) => B.id === k.id) };
  }
  let P;
  if (e.type === "set_transition") {
    const g = Math.min(30, Qe(k.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    P = { ...k, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Xo(e.transitionType ?? e.typeName ?? "fade", g, t) };
  } else if (e.type === "apply_motion_3d") {
    const g = fi.parse(e.preset), R = Yo.parse({ ...Ca(g).defaultScene, ...e.params, presetId: g });
    P = { ...k, motion3D: R, postprocessing: R.postprocessing };
  } else {
    const g = ns.parse(e.preset), R = rs.parse({ ...cs(g).defaultParams, ...e.params });
    P = { ...k, metadata: { ...k.metadata, commercialMotion: { templateId: g, params: R, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Ut(v, h, h.clips.map((g) => g.id === k.id ? P : g)), primary: P };
}
function In(v, e, o) {
  let t = v, a;
  const i = [], n = [];
  e.forEach((d, h) => {
    try {
      const k = kn(t, d, `chat_${Ht(o).slice(0, 14)}_${h}`);
      if (k.project === t) return;
      t = k.project, a ??= k.primary, n.push(d.action.type);
    } catch (k) {
      i.push(`${d.action.type}：${k instanceof Error ? k.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && t.tracks.some((d) => d.clips.some((h) => h.id === a?.id)) ? t = { ...t, selectedClipId: a.id, playhead: a.timelineStart } : t.selectedClipId && !t.tracks.some((d) => d.clips.some((h) => h.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const c = n.filter((d) => d === "add_shot_clip").length, l = n.filter((d) => d === "upsert_subtitle").length, u = n.includes("update_color_grade"), m = [c ? `+${c} 分镜` : "", l ? `+${l} 字幕` : "", u ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: n.length, warnings: i, summaryZh: `已同步时间轴：${m || `${n.length} 项编辑`}` };
}
function qt(v, e, o, t) {
  const a = v.tracks.find((n) => n.id === o && n.kind === e) ?? v.tracks.find((n) => n.kind === e);
  if (a) return { project: v, track: a };
  const i = es.parse({ id: v.tracks.some((n) => n.id === o) ? `${o}_${v.revision}` : o, name: t, kind: e });
  return { project: { ...v, tracks: [...v.tracks, i] }, track: i };
}
function Qt(v, e) {
  return v.clips.reduce((o, t) => {
    const a = vi(te(t.timelineStart, t.sourceRange.duration));
    return os(a, o) > 0 ? a : o;
  }, F(0, e));
}
function ps(v, e) {
  return F(Math.max(1, Math.floor(v * e + 1e-6)), e);
}
function Sn(v, e) {
  let o = v;
  const t = v.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const c = n.kind === "audio", l = qt(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), u = `clip_import_${v.revision}_${i}`, m = ps(n.durationSeconds, t), d = te(F(0, t), m);
    o = vt(l.project, l.track.id, Ye.parse({
      id: u,
      name: n.name,
      timelineStart: Qt(l.track, t),
      sourceRange: d,
      nodeGraphId: c ? void 0 : v.nodeGraphs[0]?.id,
      mediaRef: {
        uri: n.filePath,
        kind: n.kind,
        mimeType: n.mimeType,
        availableRange: d,
        metadata: { hasAudio: n.hasAudio, width: n.width, height: n.height, fps: n.fps }
      }
    })), a ??= u;
  }
  return a ? { ...o, selectedClipId: a } : o;
}
function hs(v, e, o) {
  const t = v.mediaRef.metadata?.duration;
  return ps(v.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Pn(v, e, o) {
  const t = v.settings.fps, a = qt(v, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return v;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((l) => l.id === n)) return v;
  const c = v.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return vt(a.project, a.track.id, Ye.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Qt(a.track, t),
    sourceRange: te(F(0, t), hs(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: n })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Cn(v, e) {
  const o = v.tracks.find((P) => P.kind === "take-candidates"), t = o?.clips.find((P) => P.takes.some((g) => g.id === e)), a = t?.takes.find((P) => P.id === e);
  if (!t || !a || !o) return v;
  const { track: i, project: n } = qt(v, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new je("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = v.settings.fps, l = i.clips.find((P) => P.id === t.metadata?.generationTargetClipId), u = hs(a, t.sourceRange.duration.value / c, c), m = te(
    F(0, c),
    l && os(l.sourceRange.duration, u) < 0 ? l.sourceRange.duration : u
  ), d = {
    ...l ?? t,
    id: l?.id ?? `main_${a.id}`,
    name: l?.name ?? a.label,
    timelineStart: l?.timelineStart ?? Qt(i, c),
    sourceRange: m,
    nodeGraphId: l?.nodeGraphId ?? v.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...a, clipId: l?.id ?? `main_${a.id}` }]
  }, h = t.takes.filter((P) => P.id !== e), k = {
    ...n,
    selectedClipId: d.id,
    tracks: n.tracks.map((P) => P.id === i.id ? { ...P, clips: l ? P.clips.map((g) => g.id === d.id ? d : g) : [...P.clips, d] } : P.id !== o.id ? P : { ...P, clips: P.clips.flatMap((g) => g.id !== t.id ? [g] : h.length ? [{ ...g, takes: h, mediaRef: h[0].mediaRef }] : []) })
  };
  return ls(k, d.id, e);
}
const Rn = "ovs.ae.v1";
function xn(v) {
  return {
    status: v.status,
    platform: v.platform,
    aerenderPath: v.aerenderPath,
    version: v.version,
    installedPlugins: [...v.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function Tn(v, e) {
  const o = ds.find(
    (t) => t.id === v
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
function _n(v, e) {
  const o = {};
  for (const t of v.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Mn(v) {
  const e = v.audioMixSpec ?? gt(-14), o = v.voiceProfiles?.[0] ?? null;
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
function Bn(v) {
  const e = v.settings.fps, o = v.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = v.avSyncAnchors ?? [], i = a.filter((l) => l.kind === "beat_cut"), n = v.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((u) => u.subtitleCues)), c = a.reduce((l, u) => {
    const m = u.provenance?.measuredDriftMs ?? 0;
    return m > l ? m : l;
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
function En(v) {
  const e = [];
  for (const o of v.tracks)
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
class An {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new bn();
  history;
  /**
   * Monotonic published revision counter. Increments strictly (+1) on every
   * mutation, undo(), and redo() so optimistic concurrency tokens
   * (`expectedRevision` / `expectedProjectRevision`) can never collide after undo.
   */
  publishedRevision;
  projectLoadEpoch = 0;
  projectChatEpoch = 0;
  activeStage;
  exportStatusMessage = null;
  lastExportPreview = null;
  lastTimelineError = null;
  aiVariantTelemetry = {};
  aeHostDiagnostics = Ga;
  aeSelectedTemplateId = ds[0]?.id ?? "ovs_tpl_kinetic_title";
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
  listeners = /* @__PURE__ */ new Set();
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(e = yi(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new bi(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Wt, this.connectorRegistry = o.connectorRegistry ?? mn(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new Ra({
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
    return Qo(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = {}) {
    const t = qe.parse(e);
    this.chatBatchReceipts.remember(t);
    const a = t.revision > this.publishedRevision ? t.revision : this.allocateNextRevision(), i = {
      ...t,
      revision: a
    };
    this.history.execute({
      label: `Sync external project revision ${a}`,
      apply: () => i
    }), this.publishedRevision = a, this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }, this.lastTimelineError = null, this.projectLoadEpoch++, o.preserveChatPolling || this.projectChatEpoch++, this.emit();
  }
  applyLiveProjectDocument(e) {
    const o = this.getAuthoritativeProject();
    if (e.id !== o.id) return;
    const t = o.collaborationRoom, a = e.collaborationRoom ?? t, i = new Map(a?.messages.map((n) => [n.messageId, n]));
    for (const n of t?.messages ?? [])
      (!i.has(n.messageId) || n.turnTrace?.actionExecution || n.turnTrace?.state === "working") && i.set(n.messageId, n);
    this.applyExternalProjectDocument({
      ...e,
      orcaConnection: o.orcaConnection ?? e.orcaConnection,
      collaborationRoom: a && {
        ...a,
        messages: [...i.values()],
        executedActionBatchKeys: [.../* @__PURE__ */ new Set([...a.executedActionBatchKeys ?? [], ...t?.executedActionBatchKeys ?? []])]
      }
    }, { preserveChatPolling: !0 });
  }
  isCurrentProject(e, o) {
    return this.history.current.id === e && this.projectLoadEpoch === o;
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), o = this.history.getUndoLabels(), t = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: o[o.length - 1] ?? null,
      invariants: $o(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Qo(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: _n(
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
      audioQc: Mn(e),
      syncQc: Bn(e),
      botProposals: En(e),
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
    const t = ki.parse(e), a = Ii.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((d) => d.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((d) => d.id !== a.id),
      a
    ], l = Fo(n, c, {
      clipId: i.selectedClipId ?? void 0
    }), u = l.valid ? Uo(l, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (d) => ({
        ...d,
        revision: m,
        assetReferences: n,
        consistencyLocks: c
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = u, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: u };
  }
  upsertVoiceProfile(e) {
    const o = xa(e), a = [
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
    const t = gt(e, o), a = this.allocateNextRevision();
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
    const t = Si.parse(e), a = Pi.parse(o), i = this.getAuthoritativeProject(), n = t.fps, c = Math.max(1, Math.round(n)), l = i.nodeGraphs[0]?.id ?? null, u = jt.find(
      (_) => _.id === t.recommendedLutId
    ), m = u && !i.luts.some((_) => _.id === u.id) ? [...i.luts, u] : [...i.luts], d = m.some(
      (_) => _.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, h = i.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (V) => V.kind === "lut_3d" ? { ...V, params: { ...V.params, lutId: d } } : V
      )
    })), k = ht[0], P = /* @__PURE__ */ new Map();
    for (const _ of [...k.assets, ...i.assetReferences ?? []])
      P.set(_.id, _);
    const g = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && P.set(g, {
      id: g,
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
    for (const _ of a.targetAssetIds)
      P.has(_) || P.set(_, {
        id: _,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${_})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${_}.png`],
        framingAnchor: "product_hero"
      });
    const R = [...P.values()], E = /* @__PURE__ */ new Map();
    for (const _ of i.consistencyLocks ?? [])
      E.set(_.id, _);
    for (const _ of a.targetAssetIds) {
      const V = `lock_brand_${_}`;
      E.set(V, {
        id: V,
        assetId: _,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && E.set(`lock_${g}`, {
      id: `lock_${g}`,
      assetId: g,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const A = [...E.values()], N = Go({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), B = [
      ...(i.voiceProfiles ?? []).filter((_) => _.id !== N.id),
      N
    ], j = gt(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let p = 0;
    const w = t.shots.map((_) => {
      const V = Math.max(1, Math.round(_.durationSec * c)), Fe = {
        id: `clip_rep_${_.shotIndex + 1}`,
        name: `${String(_.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${_.framing} (${_.cameraMotion})`,
        sourceRange: te(
          F(0, n),
          F(V, n)
        ),
        timelineStart: F(p, n),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${_.shotIndex + 1}.mov`,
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
          framing: _.framing,
          cameraMotion: _.cameraMotion,
          visualSummary: _.visualSummary,
          cutOnBeat: _.cutOnBeat,
          breakdownId: t.id
        }
      };
      return p += V, Fe;
    }), $ = Math.max(
      c,
      p > 0 ? p : Math.round(t.durationSec * c)
    ), D = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), L = [];
    let X = 0;
    for (let _ = 0; _ < $; _ += D)
      L.push({
        id: `beat_rep_${X + 1}`,
        time: F(_, n),
        strength: X % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(X / 4),
        beatIndex: X % 4,
        isDownbeat: X % 4 === 0
      }), X += 1;
    let ie = 0;
    const me = t.shots.map((_) => {
      const V = Math.max(1, Math.round(_.durationSec * c)), Se = {
        id: `cue_rep_${_.shotIndex + 1}`,
        range: te(
          F(ie, n),
          F(V, n)
        ),
        text: _.onScreenText ?? _.voiceoverLine ?? _.visualSummary
      };
      return ie += V, Se;
    }), ge = i.tracks.map((_) => {
      if (_.id === "trk_v1" && w.length > 0)
        return { ..._, clips: w };
      if (_.kind === "audio" && _.clips.length > 0) {
        const V = _.clips[0];
        return {
          ..._,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...V,
              timelineStart: F(0, n),
              sourceRange: te(
                F(0, n),
                F($, n)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return _.kind === "subtitle" && me.length > 0 ? {
        ..._,
        clips: [
          Ye.parse({
            ..._.clips[0] ?? {
              id: `clip_captions_${_.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: F(0, n),
            sourceRange: te(
              F(0, n),
              F($, n)
            ),
            subtitleCues: me
          })
        ]
      } : _;
    }), fe = Fo(R, A, {
      clipId: w[0]?.id
    }), Ie = fe.valid ? Uo(fe, { tier: "builtin_baseline" }) : null, Ee = this.allocateNextRevision(), x = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Ee,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: m,
      nodeGraphs: h,
      tracks: ge,
      selectedClipId: w[0]?.id ?? i.selectedClipId,
      playhead: F(0, n),
      assetReferences: R,
      consistencyLocks: A,
      voiceProfiles: B,
      audioMixSpec: {
        ...j,
        ducking: {
          ...j.ducking,
          dialogueTrackIds: [...j.ducking.dialogueTrackIds],
          bgmTrackIds: [...j.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => x
    }), this.publishedRevision = Ee, this.playhead = x.playhead, this.selectedClipId = x.selectedClipId ?? null, this.lastCompiledReferencePack = Ie, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Ie,
      shotCount: w.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = ht.find((x) => x.id === e.assetPackId) ?? ht[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const x of [...t.assets, ...o.assetReferences ?? []])
      c.set(x.id, x);
    const l = /* @__PURE__ */ new Map();
    for (const x of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(x.id, x);
    const u = [...c.values()], m = [...l.values()], d = await this.consistencyEngine.compile({
      assets: u,
      locks: m,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), h = Go({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), k = [
      ...(o.voiceProfiles ?? []).filter((x) => x.id !== h.id),
      h
    ], P = gt(a, {
      sampleRateHz: 48e3
    }), g = e.lutId ?? o.luts[0]?.id ?? null, R = g !== null ? jt.find((x) => x.id === g) : void 0, E = R && !o.luts.some((x) => x.id === R.id) ? [...o.luts, R] : [...o.luts], A = g !== null && E.some((x) => x.id === g) ? o.nodeGraphs.map((x) => ({
      ...x,
      nodes: x.nodes.map(
        (_) => _.kind === "lut_3d" ? { ..._, params: { ..._.params, lutId: g } } : _
      )
    })) : o.nodeGraphs, N = o.settings.fps, B = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), j = zo(B, n, 48e3), p = Ho({
      samples: j,
      sampleRateHz: 48e3,
      fps: N
    }), w = o.tracks.map((x) => {
      if (x.kind !== "audio" || x.locked || x.clips.length === 0)
        return x;
      const _ = x.clips[0];
      return {
        ...x,
        clips: [
          {
            ..._,
            beatMarkers: [...p.markers]
          },
          ...x.clips.slice(1)
        ]
      };
    }), $ = e.creativeBrief.trim() || o.name;
    let D = {
      ...o,
      luts: E,
      nodeGraphs: A,
      tracks: w,
      assetReferences: u,
      consistencyLocks: m,
      voiceProfiles: k,
      audioMixSpec: {
        ...P,
        ducking: {
          ...P.ducking,
          dialogueTrackIds: [...P.ducking.dialogueTrackIds],
          bgmTrackIds: [...P.ducking.bgmTrackIds]
        }
      }
    };
    const L = D.tracks.find((x) => x.kind === "video");
    let X = 0;
    L && !L.locked && L.clips.length > 0 && (X = Zo(D, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(N))
    }).cuts.length, D = Vo(D, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(N)),
      tier: d.tier
    }));
    const ie = D.tracks.find((x) => x.kind === "subtitle"), me = D.tracks.find((x) => x.kind === "audio");
    if (ie && !ie.locked && ie.clips[0] && me?.clips[0]) {
      const x = $.split(/[.!?。\n]+/).map((V) => V.trim()).filter((V) => V.length > 0), _ = Ta({
        scriptLines: x.length > 0 ? x : [$],
        audioDurationSec: B,
        fps: N,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: me.id,
        audioClipId: me.clips[0].id
      });
      _.ok && (D = _a(D, {
        trackId: ie.id,
        clipId: ie.clips[0].id,
        alignment: _
      }));
    }
    const ge = this.allocateNextRevision(), fe = {
      ...D,
      revision: ge
    };
    this.history.execute({
      label: `One-Click rough-cut (${d.tier}, ${a} LUFS)`,
      apply: () => fe
    }), this.publishedRevision = ge, this.lastCompiledReferencePack = d.pack;
    const Ie = {
      detectedBeats: p.markers.length,
      estimatedBpm: Math.round(p.estimatedBpm || n),
      snappedCuts: X,
      elapsedMs: Number(p.elapsedMs.toFixed(2)),
      tier: d.tier
    };
    this.lastBeatSnapReport = Ie, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ee = $o(fe);
    return {
      ok: !0,
      tier: d.tier,
      referencePack: d.pack,
      beatReport: Ie,
      targetLufs: a,
      voiceProfileId: h.id,
      invariantsValid: Ee.valid,
      message: `Rough-cut ready via ${d.tier} (${p.markers.length} beats, ${X} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((B) => B.kind === "video"), n = o.tracks.filter((B) => B.kind === "audio"), c = n[0], l = n.find((B) => B.locked), u = n.reduce(
      (B, j) => B + j.clips.reduce((p, w) => p + w.beatMarkers.length, 0),
      0
    );
    if (i?.locked || l)
      return this.lastTimelineError = i?.locked && l ? `视频轨「${i.name}」与音频轨「${l.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${l.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: u,
        estimatedBpm: a,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!c?.clips.some((B) => B.beatMarkers.length > 0);
    let d = o, h = u, k = a, P = 0;
    if (!m || e.redetect) {
      const B = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), j = zo(B, a, 48e3), p = Ho({
        samples: j,
        sampleRateHz: 48e3,
        fps: t
      });
      h = p.markers.length, k = Math.round(p.estimatedBpm || a), P = Number(p.elapsedMs.toFixed(2)), d = {
        ...d,
        tracks: d.tracks.map((w) => {
          if (w.kind !== "audio" || w.locked || w.clips.length === 0)
            return w;
          const $ = w.clips[0];
          return {
            ...w,
            clips: [
              { ...$, beatMarkers: [...p.markers] },
              ...w.clips.slice(1)
            ]
          };
        })
      };
    }
    const g = d.tracks.find((B) => B.kind === "video");
    let R = 0;
    g && !g.locked && g.clips.length > 0 && (R = Zo(d, {
      trackId: g.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, d = Vo(d, {
      trackId: g.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const E = this.allocateNextRevision(), A = {
      ...d,
      revision: E
    };
    this.history.execute({
      label: `Snap ${R} cuts to ${k} BPM beats`,
      apply: () => A
    }), this.publishedRevision = E;
    const N = {
      detectedBeats: h,
      estimatedBpm: k,
      snappedCuts: R,
      elapsedMs: P,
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
    const o = this.getAuthoritativeProject(), t = Je(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = ht[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], c = await this.consistencyEngine.compile({
      assets: i,
      locks: n,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), l = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), u = c.pack.promptConstraintBlock ? `${l}
${c.pack.promptConstraintBlock}` : l, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, d = {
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
      prompt: u,
      seed: c.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (k) => ({
        ...k,
        revision: h,
        assetReferences: i,
        consistencyLocks: n,
        tracks: k.tracks.map((P) => ({
          ...P,
          clips: P.clips.map(
            (g) => g.id !== t.id ? g : {
              ...g,
              takes: [...g.takes, d]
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
      promptInjected: u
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
    const o = gn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = fn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[qo];
    if (t) {
      const a = t.diagnostics.hostStatus, i = t.diagnostics.platform, n = t.diagnostics.version, c = t.diagnostics.aerenderPath, l = t.diagnostics.remoteNodeHealthy, u = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: u,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof n == "string" ? n : null,
        aerenderPath: typeof c == "string" ? c : null,
        remoteNodeHealthy: !!l,
        activeTier: u === "ready" ? "local_aerender" : "native_motion_webgpu"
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((h) => h.clips.some((k) => k.id === i))?.id ?? a.tracks.find((h) => h.kind === "video")?.id, l = await new Ma({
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
    }), u = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const h of l.results) {
      const k = `take_${h.variant.id}`;
      if (m[h.variant.id] = {
        isMock: h.isMock,
        takeId: k,
        ...h.resolution ? {
          resolution: `${h.resolution.width}x${h.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: h.fallbackUsed
      }, h.variant.status === "succeeded" && i) {
        const P = Ba(h, l.batch, {
          takeId: k
        });
        u.push(
          Ea({
            take: P,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (h) => ({
        ...h,
        revision: d,
        generationBatches: [l.batch, ...h.generationBatches],
        tracks: i && u.length > 0 ? h.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (P) => P.id !== i ? P : {
              ...P,
              takes: [...P.takes, ...u]
            }
          )
        })) : h.tracks
      })
    }), this.publishedRevision = d, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), l;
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
    return Aa({
      template: e,
      hostDiscovery: xn(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? Tn(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        qo,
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
          remediationOptions: c.route.remediationOptions.map((d) => ({
            tier: d.tier,
            action: d.action,
            label: d.label,
            description: d.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: c,
          error: c.route.reason
        };
      }
      const l = this.getAuthoritativeProject(), u = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: l.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: c.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = u.ok && u.applied ? 1 : 0, !u.ok || !u.applied ? (this.emit(), {
        ok: !1,
        output: c,
        roundTrip: u,
        error: u.ok ? "Round-trip proposal not applied" : u.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: c.provenance.compId,
        executionMode: c.provenance.executionMode,
        fidelity: c.provenance.fidelity,
        isMock: c.provenance.isMock,
        outputUri: c.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: c,
        roundTrip: u
      });
    } catch (n) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: n instanceof Error ? n.message : String(n)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = wa({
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
                aeBridgeSchemaVersion: Rn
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
      if (c instanceof je)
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
    const o = F(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Lt(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Lt(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Lt(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => ls(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Sn(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Pn(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Cn(t, e));
    if (o) {
      const t = Je(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => zt(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => zt(i, e, F(a, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((u) => u.kind === "video").length + 1;
    let a = `trk_v${t}`, i = t;
    for (; e.tracks.some((u) => u.id === a); )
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
    for (let u = 0; u < e.tracks.length; u += 1)
      e.tracks[u].kind === "video" && (c = u + 1);
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${n.name}`,
      apply: (u) => {
        const m = [...u.tracks];
        return m.splice(c, 0, n), {
          ...u,
          revision: l,
          tracks: m
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), n;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((u) => u.kind === "audio").length + 1;
    let a = `trk_a${t}`, i = t;
    for (; e.tracks.some((u) => u.id === a); )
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
    for (let u = 0; u < e.tracks.length; u += 1)
      e.tracks[u].kind === "audio" && (c = u + 1);
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${n.name}`,
      apply: (u) => {
        const m = [...u.tracks];
        return m.splice(c, 0, n), {
          ...u,
          revision: l,
          tracks: m
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), n;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const a = t.settings.fps, i = t.tracks.find((P) => P.id === e);
        if (!i)
          throw new je(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new je(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new je(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new je(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let P = 0;
          for (const g of i.clips)
            P = Math.max(
              P,
              g.timelineStart.value + g.sourceRange.duration.value
            );
          c = P;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((g) => {
          const R = g.timelineStart.value, E = R + g.sourceRange.duration.value;
          return R < c + n && E > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (g) => g.id !== e ? g : {
              ...g,
              clips: g.clips.map((R) => R.timelineStart.value + R.sourceRange.duration.value > c ? {
                ...R,
                timelineStart: F(
                  R.timelineStart.value + n,
                  a
                )
              } : R)
            }
          )
        });
        const u = /* @__PURE__ */ new Set();
        for (const P of l.tracks)
          for (const g of P.clips) u.add(g.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let d = m, h = 2;
        for (; u.has(d); )
          d = `${m}_${h}`, h += 1;
        const k = {
          id: d,
          name: o.label,
          sourceRange: te(
            F(0, a),
            F(n, a)
          ),
          timelineStart: F(c, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: te(
              F(0, a),
              F(n, a)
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
            mediaDurationFrames: n
          }
        };
        return vt(l, e, k);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => as(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => mt(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Na(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => $a(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => Da(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => Oa(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = Ci.parse(t), n = this.history.current.nodeGraphs.find((u) => u.id === e), c = n?.nodes.find(
      (u) => u.id === o && u.kind === "color_grade"
    );
    if (!n || !c || c.kind !== "color_grade")
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${o}`,
      apply: (u) => ({
        ...u,
        revision: l,
        nodeGraphs: u.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (d) => d.id === o && d.kind === "color_grade" ? { ...d, params: a } : d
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
    const n = t ? ts.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((m) => {
            if (m.id !== e) return m;
            const d = { ...m };
            return o === "in" ? n ? d.transitionIn = n : delete d.transitionIn : n ? d.transitionOut = n : delete d.transitionOut, d;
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
    const n = ns.parse(o), c = cs(n), l = rs.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: u,
        tracks: m.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => h.id !== e ? h : {
            ...h,
            metadata: {
              ...h.metadata ?? {},
              commercialMotion: {
                templateId: n,
                engine: "animejs-v4",
                params: l,
                updatedAt: (/* @__PURE__ */ new Date()).toISOString()
              }
            }
          })
        }))
      })
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), !0;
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
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c.metadata ?? {} };
            return delete l.commercialMotion, {
              ...c,
              metadata: l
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
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const i = Yo.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: n,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((u) => u.id !== e ? u : {
            ...u,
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
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.motion3D, delete l.postprocessing, l;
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
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const i = Ri.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: n,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((u) => u.id !== e ? u : {
            ...u,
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
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.mathExplainer, l;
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
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const n = xi.parse(o), c = La(n), l = Ti.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: u,
        tracks: m.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => h.id !== e ? h : {
            ...h,
            metadata: {
              ...h.metadata ?? {},
              programmaticMotion: {
                templateId: n,
                engine: "motion-canvas-core",
                params: l,
                updatedAt: (/* @__PURE__ */ new Date()).toISOString()
              }
            }
          })
        }))
      })
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), !0;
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
          clips: n.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c.metadata ?? {} };
            return delete l.programmaticMotion, {
              ...c,
              metadata: l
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
    ), n = this.history.current, c = n.nodeGraphs.find((d) => d.id === e), l = c?.nodes.find((d) => d.id === o && d.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const u = t !== null && !n.luts.some((d) => d.id === t) ? jt.find((d) => d.id === t) : void 0;
    if (t !== null && !n.luts.some((d) => d.id === t) && !u)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (d) => ({
        ...d,
        revision: m,
        luts: u && !d.luts.some((h) => h.id === u.id) ? [...d.luts, u] : d.luts,
        nodeGraphs: d.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (k) => k.id === o && k.kind === "lut_3d" ? {
                ...k,
                params: { lutId: t, intensity: i }
              } : k
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const i = this.history.current.nodeGraphs.find((u) => u.id === e), n = i?.nodes.find((u) => u.id === o);
    if (!i || !n)
      return !1;
    const c = t ?? !n.enabled;
    if (c === n.enabled)
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${o}`,
      apply: (u) => ({
        ...u,
        revision: l,
        nodeGraphs: u.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (d) => d.id === o ? { ...d, enabled: c } : d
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
    return Kt(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = Ha(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = Kt(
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
      apply: (l) => ({
        ...l,
        revision: a,
        exportManifests: [...l.exportManifests, n]
      })
    }), this.publishedRevision = a, this.lastExportPreview = c, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${c.fileName}）。` : `Validated ${e.toUpperCase()} export (${i} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), n;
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
    const o = this.getAuthoritativeProject(), t = _i(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = se[c], u = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: c,
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      summaryZh: i.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: i.patchId
    }, m = {
      botId: i.authorBotId,
      role: c,
      displayNameZh: l.displayNameZh,
      colorHex: l.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: n,
      ttlMs: 8e3
    }, d = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${u.summaryZh}`,
      apply: (h) => {
        const k = (h.pendingBotPatches ?? []).filter(
          (R) => R.patchId !== i.patchId
        ), P = (h.botPresence ?? []).filter(
          (R) => R.botId !== m.botId
        ), g = (h.botActions ?? []).slice(-49);
        return {
          ...h,
          revision: d,
          updatedAt: n,
          pendingBotPatches: [...k, i],
          botPresence: [...P, m],
          botActions: [...g, u],
          ...h.orcaConnection ? {
            orcaConnection: {
              ...h.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: n
            }
          } : {}
        };
      }
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (k) => k.patchId === e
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
      n = Mi(o, i, {
        timestamp: a
      });
    } catch (k) {
      const P = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = P, this.emit(), { ok: !1, error: P };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = se[c], u = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, m = this.allocateNextRevision(), d = n.pendingBotPatches ?? [], h = {
      ...n,
      revision: m,
      updatedAt: a,
      botPresence: (n.botPresence ?? []).map(
        (k) => k.botId === t.authorBotId ? {
          ...k,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : k
      ),
      botActions: [...(n.botActions ?? []).slice(-49), u],
      ...n.orcaConnection ? {
        orcaConnection: {
          ...n.orcaConnection,
          liveSyncPhase: d.length > 0 ? "proposals_pending" : "watching",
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
      (l) => l.patchId === e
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
      apply: (l) => ({
        ...l,
        revision: c,
        updatedAt: a,
        pendingBotPatches: [
          ...(l.pendingBotPatches ?? []).filter((u) => u.patchId !== e),
          n
        ]
      })
    }), this.publishedRevision = c, this.emit(), n;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (c) => Bi.parse(c)
    ), a = o ? Ei.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, a = Ai.parse({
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
    const o = wi.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((P) => P.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", u = c[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: se["director-bot"].displayNameZh,
        colorHex: se["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${u}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: n,
        ttlMs: 8e3
      },
      {
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        displayNameZh: se["visual-grade-bot"].displayNameZh,
        colorHex: se["visual-grade-bot"].colorHex,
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
        displayNameZh: se["audio-beat-bot"].displayNameZh,
        colorHex: se["audio-beat-bot"].colorHex,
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
        displayNameZh: se["edit-export-bot"].displayNameZh,
        colorHex: se["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: n,
        ttlMs: 8e3
      }
    ], d = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${u}`,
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
    ], h = this.allocateNextRevision(), k = [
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
      apply: (P) => ({
        ...P,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: h,
        updatedAt: n,
        botPresence: m,
        botActions: [...(P.botActions ?? []).slice(-46), ...d],
        pendingBotPatches: k
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: k.map((P) => P.patchId),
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
    const a = this.getAuthoritativeProject(), i = `patch_nl_${Date.now().toString(36)}`;
    let n;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const l = o.includes("冷") || t.includes("cool"), u = o.includes("亮") || t.includes("bright");
      n = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        gradeParams: {
          temperature: l ? -0.3 : 0.36,
          exposure: u ? 0.35 : 0.16,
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
      const l = a.tracks.find((u) => u.kind === "video")?.clips[0] ?? null;
      n = {
        patchId: i,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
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
      schemaVersion: Ni,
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
    const o = qe.parse(e);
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
    const l = new Map(
      (t.pendingNeedsMeCards ?? []).map((h) => [h.decisionId, h])
    );
    for (const h of e.pendingNeedsMeCards ?? [])
      l.set(h.decisionId, h);
    const u = o.preserveLocalTracks ? t.tracks : e.tracks.map((h) => {
      const k = t.tracks.find((R) => R.id === h.id);
      if (!k) return h;
      const P = new Set(h.clips.map((R) => R.id)), g = k.clips.filter(
        (R) => !P.has(R.id)
      );
      return g.length === 0 ? h : {
        ...h,
        clips: [...h.clips, ...g]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, d = qe.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: m,
      tracks: u,
      botPresence: Array.from(i.values()),
      botActions: Array.from(n.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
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
      apply: () => d
    }), this.publishedRevision = m, this.lastTimelineError = null, o.preserveLocalTracks || (this.projectLoadEpoch++, this.projectChatEpoch++), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return $i(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Di(o, e);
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
    }, i = Oi(t, {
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
    const o = Li.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    if (this.history.current.costLedger?.some((t) => t.entryId === e.entryId)) return;
    const o = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (t) => ({
        ...t,
        revision: o,
        updatedAt: e.createdAtIso,
        costLedger: [...t.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Do(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = ji.parse({
      ...o.budgetGuard ?? Fi,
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
    const o = this.getAuthoritativeProject(), t = Ui.parse({
      ...o.modelPoolConfig ?? Zt,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Zt;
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
      (i) => Gi({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = Hi.parse({
      ...o.autoApprovePolicy ?? Zi,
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
    const o = this.getAuthoritativeProject(), t = Vi(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), c = qe.parse({
        ...o,
        revision: i,
        updatedAt: n,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (l) => l.decisionId !== a.decisionId && l.planId !== t.proposal.planId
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
    const o = this.getAuthoritativeProject(), t = Oo(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const d = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (h) => ({
            ...h,
            revision: d,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(h.pendingNeedsMeCards ?? []).filter(
                (k) => k.planId !== e.plan.planId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = d;
      }
      return this.emit(), t;
    }
    if (t.cancelled) {
      this.activeExecutionPlan = null;
      const d = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (h) => ({
          ...h,
          revision: d,
          updatedAt: a,
          pendingNeedsMeCards: (h.pendingNeedsMeCards ?? []).filter(
            (k) => k.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = d, this.emit(), t;
    }
    const i = this.allocateNextRevision(), n = {
      ...o,
      revision: i,
      updatedAt: a,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (d) => d.planId !== e.plan.planId
      )
    }, c = {
      ...t.approvedPlan,
      baseRevision: i
    }, l = Oo(n, {
      plan: c,
      action: "approve_plan",
      timestampIso: a
    }), u = l.ok && !l.cancelled ? l.approvedPlan : c, m = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = u, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${u.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => n
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: u,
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
    const o = this.executionRequests, t = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (i) => {
      if (i.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const n = t.get(i.stepId) ?? e(i, o.find((u) => u.stepId === i.stepId));
      t.set(i.stepId, n);
      const { result: c, ledger: l } = await n;
      return l && a.set(i.stepId, l), c;
    }, a);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await zi(a, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return i;
    const n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const d of a.stepFingerprintCache ?? [])
      l.set(d.fingerprintSha256, d);
    for (const d of i.newCacheEntries)
      l.set(d.fingerprintSha256, d);
    const u = (a.pendingNeedsMeCards ?? []).filter(
      (d) => d.planId !== t.planId
    ), m = i.needsMeCard ? [...u, i.needsMeCard] : u;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (d) => ({
        ...d,
        revision: n,
        updatedAt: c,
        permissionMode: i.nextPermissionMode,
        costLedger: [...d.costLedger ?? [], ...i.newLedgerEntries.map((h) => o?.get(h.stepId) ?? h)],
        cycleSpentUsd: Number(
          (Math.max(
            d.cycleSpentUsd ?? 0,
            Do(d.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = n, i.ok && (this.activeExecutionPlan = null), this.emit(), i;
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
        fingerprintSha256: Ot({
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
        fingerprintSha256: Ot({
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
        fingerprintSha256: Ot({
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
      (d) => d.status === "open" || d.status === "escalated_manual"
    ), i = a && e.length === 1 ? Ki(t, a, e[0], o) : Wi(t, e, o), n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...i.session,
      baseRevision: n,
      sourcePatches: i.session.sourcePatches.map((d) => ({
        ...d,
        expectedRevision: n
      })),
      candidates: i.session.candidates.map((d) => ({
        ...d,
        patchPayload: {
          ...d.patchPayload,
          expectedRevision: n
        }
      }))
    }, u = [
      ...(t.conflictSessions ?? []).filter(
        (d) => d.conflictId !== l.conflictId
      ),
      l
    ], m = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (d) => d.conflictId !== l.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${l.conflictId})`,
      apply: (d) => ({
        ...d,
        revision: n,
        updatedAt: c,
        conflictSessions: u,
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = n, this.emit(), {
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
    const o = this.getAuthoritativeProject(), t = qi(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const l = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: l,
            updatedAt: u,
            conflictSessions: (m.conflictSessions ?? []).map(
              (d) => d.conflictId === e.conflictId && d.status !== "resolved" ? {
                ...d,
                baseRevision: l,
                sourcePatches: d.sourcePatches.map((h) => ({
                  ...h,
                  expectedRevision: l
                })),
                candidates: d.candidates.map((h) => ({
                  ...h,
                  patchPayload: {
                    ...h.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : d
            ),
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (d) => d.conflictId !== e.conflictId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = l, this.emit();
      }
      return t;
    }
    const a = this.allocateNextRevision(), i = a === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (l) => l.auditId === t.auditRecord.auditId ? Object.freeze({ ...l, appliedRevision: a }) : l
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
    const o = this.getAuthoritativeProject(), t = Qi(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Le(
      e.length > 0 ? e : Xe(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? Le(
      Xe(t.defaultResponderBotId),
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
      apply: (l) => ({
        ...l,
        revision: n,
        updatedAt: c,
        defaultResponderBotId: e,
        linkedBotIds: i.linkedBotIds,
        collaborationRoom: i
      })
    }), this.publishedRevision = n, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = { ...Le(
      o,
      a?.messages,
      a?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: a?.executedActionBatchKeys }, { linkedBotIds: n, defaultResponderBotId: c } = i, l = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (m) => ({
        ...m,
        revision: l,
        updatedAt: u,
        linkedBotIds: n,
        defaultResponderBotId: c,
        collaborationRoom: i
      })
    }), this.publishedRevision = l, this.emit(), i;
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const a = e.map((u) => ut.parse(u)), i = this.getCollaborationRoom(o), n = {
      ...i,
      messages: [...i.messages, ...a]
    }, c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    if (t)
      this.history.execute({
        label: "追加协作消息",
        apply: (u) => ({
          ...u,
          revision: c,
          updatedAt: l,
          collaborationRoom: n
        })
      });
    else {
      const u = this.getAuthoritativeProject().id;
      this.history.patchSnapshots((m) => {
        if (m.id !== u) return m;
        const d = m.collaborationRoom ?? Le(o, [], m.defaultResponderBotId);
        return {
          ...m,
          updatedAt: l,
          revision: c,
          collaborationRoom: { ...d, messages: [...d.messages, ...a] }
        };
      });
    }
    return this.publishedRevision = c, this.emit(), n;
  }
  async receiveChatActionReply(e, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: t, actions: a, warnings: i } = Xi(e.content);
    if (!a.length && !i.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const n = this.getAuthoritativeProject(), c = vn(e.turnTrace.turnId, e.messageId);
    if (this.chatBatchReceipts.get(n.id, c) || n.collaborationRoom?.executedActionBatchKeys?.includes(c)) return !0;
    const l = n.permissionMode === "plan_only", u = l ? a : a.filter((h) => h.type === "propose_ai_generation"), m = {
      batchKey: c,
      appliedCount: 0,
      skippedCount: i.length,
      proposalCount: u.length,
      summaryZh: u.length ? "待确认提案" : "未应用时间轴动作",
      status: u.length ? "proposed" : "skipped",
      warnings: i,
      pendingActions: u
    }, d = { ...e, content: t || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: m } };
    return l ? (this.commitChatActions(n, d, m), !0) : this.applyChatActions(d, m, a, o);
  }
  async adoptChatActions(e, o) {
    const t = this.history.current, a = t.collaborationRoom?.messages.find((n) => n.messageId === e), i = a?.turnTrace?.actionExecution;
    a && i?.pendingActions && us(i) && this.chatBatchReceipts.get(t.id, i.batchKey) !== "settled" && await this.applyChatActions(a, i, i.pendingActions, o);
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const o = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return o !== void 0 && this.canUndoChatActions(o) && this.undo();
  }
  async applyChatActions(e, o, t, a) {
    const i = this.getAuthoritativeProject(), n = this.projectLoadEpoch, c = JSON.stringify([i.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(c)) return !1;
    this.chatBatchesInFlight.add(c);
    try {
      const { edits: l, warnings: u } = await yn(t, a);
      if (!this.isCurrentProject(i.id, n)) return !1;
      const m = this.getAuthoritativeProject(), d = In(m, l, o.batchKey), h = t.filter((k) => k.type === "propose_ai_generation");
      return this.commitChatActions(d.project, e, {
        ...o,
        appliedCount: d.appliedCount,
        proposalCount: h.length,
        pendingActions: h,
        skippedCount: o.skippedCount + u.length + d.warnings.length,
        warnings: [...o.warnings ?? [], ...u, ...d.warnings],
        summaryZh: d.appliedCount ? d.summaryZh : h.length ? "待确认提案" : "未应用时间轴动作",
        status: d.appliedCount ? "applied" : h.length ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(c);
    }
  }
  commitChatActions(e, o, t) {
    const a = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = (h, k) => {
      if (h.id !== e.id) return h;
      const P = h.collaborationRoom ?? { ...i, messages: [] }, g = { ...o, turnTrace: { ...o.turnTrace, actionExecution: k } };
      return {
        ...h,
        revision: n,
        updatedAt: c,
        collaborationRoom: {
          ...P,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...P.executedActionBatchKeys ?? [], t.batchKey])],
          messages: P.messages.some((R) => R.messageId === o.messageId) ? P.messages.map((R) => R.messageId === o.messageId ? g : R) : [...P.messages, g]
        }
      };
    }, u = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, m = l(a, u), d = qe.parse(l(e, t));
    this.chatBatchReceipts.remember(d), this.history.patchSnapshots((h) => l(h, u)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => d }, m), this.publishedRevision = n, this.selectedClipId = d.selectedClipId ?? null, this.playhead = { ...d.playhead }, this.emit();
  }
  updateCollaborationMessageTurnState(e, o, t) {
    const a = this.getAuthoritativeProject(), i = a.collaborationRoom?.messages.find((d) => d.messageId === e);
    if (!i?.turnTrace) return;
    const n = {
      ...i,
      content: t?.content ?? i.content,
      turnTrace: {
        ...i.turnTrace,
        ...t?.trace,
        state: o,
        toolCalls: t?.toolCalls ?? i.turnTrace.toolCalls.map(
          (d) => o === "interrupted" && d.status === "running" ? { ...d, status: "interrupted" } : d
        )
      }
    };
    if (n.content === i.content && JSON.stringify(n.turnTrace) === JSON.stringify(i.turnTrace)) return;
    const c = ut.parse(n), l = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString(), m = (d) => {
      const h = d.collaborationRoom;
      return d.id !== a.id || !h?.messages.some((k) => k.messageId === e) ? d : {
        ...d,
        revision: l,
        updatedAt: u,
        collaborationRoom: { ...h, messages: h.messages.map((k) => k.messageId === e ? c : k) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: m }), this.publishedRevision = l, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Xe(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = ss(e.content), i = Vt(a), n = i ? Le() : this.getCollaborationRoom(t), c = !i && n.roomMode === "local_builtin_studio", l = Ji(n, t, {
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
    const u = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", d = `msg_u_${Ht(`${n.messages.length}:${e.content}:${u}`).slice(0, 10)}`, h = ut.parse({
      messageId: d,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      mentions: [...l.mentions],
      routedToBotIds: c ? [] : [...l.routedToBotIds],
      sourceCarrier: m,
      createdAtIso: u
    });
    if (!i) {
      const D = c ? Yi : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${d}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: D,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: u
      };
      return this.appendCollaborationMessages([h, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: h,
        replyMessage: L,
        routedToBotIds: h.routedToBotIds,
        summaryZh: D
      };
    }
    const k = l.routedToBotIds[0], g = t.find((D) => D.botId === k)?.displayName ?? "分镜导演", R = Date.now();
    let E, A = "", N = "ovs.timeline.inspect", B = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const D = this.runDemoCostApprovalScenario();
      N = "ovs_plan_execution", B = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${D.proposal.totalEstimatedCostUsd.toFixed(2)}`, A = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${D.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const D = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = l.slashCommand === "/grade" ? D || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? D || "副歌重拍再卡紧一点" : D || "优化当前片段节奏与画面表现", X = this.dispatchNaturalLanguageInstruction(L);
      E = X.patch?.patchId, N = X.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", B = X.summaryZh, A = X.summaryZh;
    }
    const j = Math.max(4, Date.now() - R), p = `msg_b_${Ht(`${d}:${k}:${u}`).slice(0, 10)}`, w = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, $ = ut.parse({
      messageId: p,
      senderType: "bot",
      senderId: k,
      senderName: g,
      content: l.isOfflineBuiltin ? `本地预览：${A}` : A,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: m,
      ...E ? { linkedProposalId: E } : {},
      turnTrace: {
        turnId: `turn_${p}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${g}」（默认负责人保持不变）${w > 0 ? `，读取 ${w} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${g}」生成本地预览供你确认${w > 0 ? `，已关联 ${w} 个本地文件` : ""}。` : `已路由至默认负责人「${g}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${p}`,
            toolName: N,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: w,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: j,
            status: "succeeded",
            outputSummary: B
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([h, $], t), {
      ok: !0,
      statusCode: 200,
      userMessage: h,
      replyMessage: $,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: A,
      ...E ? { linkedPatchId: E } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Za(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Va(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.allocateNextRevision(), o = this.history.nextUndoId?.startsWith("chat:"), t = this.history.undo();
    return t ? (this.publishedRevision = e, o ? (this.selectedClipId = t.selectedClipId ?? null, this.playhead = { ...t.playhead }) : this.syncSelectionAfterHistoryRestore(t), this.lastTimelineError = null, this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.allocateNextRevision(), o = this.history.nextRedoId?.startsWith("chat:"), t = this.history.redo();
    return t ? (this.publishedRevision = e, o ? (this.selectedClipId = t.selectedClipId ?? null, this.playhead = { ...t.playhead }) : this.syncSelectionAfterHistoryRestore(t), this.lastTimelineError = null, this.emit(), !0) : !1;
  }
}
async function wn(v) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = v;
  let c = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (a?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && a?.bindAndWatchProjectFile && (c = await n(), !c))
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
    const l = o?.repoFullName?.trim(), u = await a.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...l ? { repoFullName: l } : {},
      ...o?.branchName ? { branchName: o.branchName } : {},
      ...o?.commitMessage ? { commitMessage: o.commitMessage } : {},
      ...o?.prTitle ? { prTitle: o.prTitle } : {}
    });
    if (t.setGitHubBinding(u.binding), u.ok) {
      const m = [];
      return u.repoUrl && m.push(u.repoUrl), u.commitSha && m.push(`提交 ${u.commitSha.slice(0, 8)}`), u.prUrl && m.push(`PR ${u.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: u.message && /[\u4e00-\u9fff]/.test(u.message) ? m.length > 0 && !m.every((h) => u.message.includes(h)) ? `${u.message}（${m.join(" · ")}）` : u.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ft(u.message ?? "", u.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ft(l)
    };
  }
}
const Gt = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: ta,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Jo({
  store: v,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: u = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: d = !1,
  initialTeamWizardTab: h = "import-group",
  initialProvisioningMode: k = "safe_bridge_guided",
  initialExistingGroups: P,
  initialPluginProposalsPopoverOpen: g = !1,
  initialOrcaHostProbe: R = null,
  initialDiscoveredBots: E = null,
  initialRoomMessages: A,
  initialTheme: N = "dark",
  botClockNowMs: B
} = {}) {
  const j = T.useMemo(
    () => ea(o),
    [o]
  ), p = T.useMemo(
    () => v ?? new An(),
    [v]
  ), w = T.useRef(null), [$, D] = T.useState(
    () => p.getSnapshot()
  ), [L, X] = T.useState(t), [ie, me] = T.useState(N), [ge, fe] = T.useState(
    n
  ), [Ie, Ee] = T.useState(0), x = za(w, {
    leftHubActive: j.embedBotChat,
    rightDrawerOpen: ge
  }), [_, V] = T.useState(
    c
  ), [Se, Fe] = T.useState(
    l
  ), [et, Ue] = T.useState(!1), [tt, Ge] = T.useState(
    g
  ), [bt, Xt] = T.useState(
    m
  ), [ms, ae] = T.useState(null), [gs, de] = T.useState("info"), [fs, Pe] = T.useState(null), [yt, Jt] = T.useState(
    d
  ), [vs, bs] = T.useState(h), [ve, kt] = T.useState(k), [Yt, eo] = T.useState(() => P ?? []), [ys, to] = T.useState(!1), [ks, Ae] = T.useState(!1), [Is, ot] = T.useState(null), [Ss, ne] = T.useState(null), [Ps, ue] = T.useState("info"), [Cs, It] = T.useState(!1), [Rs, St] = T.useState(!1), [xs, re] = T.useState(null), [oo, Pt] = T.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [Ts, _s] = T.useState(
    null
  );
  T.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && _s(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Ms, Bs] = T.useState(null), [so, io] = T.useState({}), be = T.useRef(/* @__PURE__ */ new Map()), st = T.useRef(() => {
  });
  T.useEffect(() => {
    const s = be.current;
    return () => {
      s.clear(), be.current = /* @__PURE__ */ new Map();
    };
  }, [$.project.id, $.projectChatEpoch, p]);
  const [Es, As] = T.useState([]), [Q, it] = T.useState(
    () => E && E.length > 0 ? E : Xe(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [ws, ao] = T.useState(
    void 0
  ), [Ct, no] = T.useState(
    a
  ), [He, at] = T.useState(
    i
  ), [Ns, $s] = T.useState(null), [Ds, Os] = T.useState("otio"), [ro, Ls] = T.useState(!1), [ce, oe] = T.useState(
    u
  ), [js, Fs] = T.useState(50), [Ce, pe] = T.useState(null), [Ze, Re] = T.useState(null), [Rt, nt] = T.useState(!1), [xt, co] = T.useState(!1), [lo, uo] = T.useState(!1), [Us, Tt] = T.useState({}), [po, ho] = T.useState(), we = T.useRef(!1);
  T.useEffect(() => {
    if (He) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && co(r);
    }).catch(() => {
      s && co(!1);
    }), () => {
      s = !1;
    };
  }, [e, He]);
  const [Gs, mo] = T.useState(!1), [Hs, U] = T.useState(null), [Zs, q] = T.useState(null), [Ve, xe] = T.useState(
    R
  ), [go, ye] = T.useState(!1), [K, Te] = T.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Vs, zs] = T.useState(null), [Ks, Ne] = T.useState(null), [Ws, rt] = T.useState(!1), [qs, _e] = T.useState(
    null
  );
  T.useEffect(() => (D(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    D(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && Te((f) => f === r ? f : r);
  })), [p]), T.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((b) => {
      p.mergeExternalProjectDocument(b);
    }), f = e.subscribeProjectFileChanges?.((b) => {
      b.filePath && Te(b.filePath), b.project ? (b.liveSession ? p.applyLiveProjectDocument(b.project) : p.mergeExternalProjectDocument(b.project), Ne(`已同步外部更新：${b.filePath.split(/[/\\]/).pop()}`)) : b.error && p.setOrcaConnection({
        liveSyncPhase: b.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: b.error
      });
    }), y = e.onThemeChange((b) => {
      me(b);
    });
    return e.discoverStudioBots && !E ? (ye(!0), e.discoverStudioBots({ activeProjectPath: K }).then((b) => {
      if (!s) return;
      const I = Array.isArray(b?.discoveredBots) ? b.discoveredBots : [];
      xe(b), it(I), ao(b?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!b?.runtimeReachable,
        connectedBotNames: I.filter(Lo).map((S) => S.botId)
      }), p.syncDiscoveredStudioBots(I);
    }).catch(() => {
      s && xe(Gt);
    }).finally(() => {
      s && ye(!1);
    })) : e.probeOrcaHost && !R && (ye(!0), e.probeOrcaHost().then((b) => {
      s && (xe(b), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: b.runtimeReachable
      }));
    }).catch(() => {
      s && xe(Gt);
    }).finally(() => {
      s && ye(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((b) => {
      s && (zs(b), b.boundProjectPath && Te(b.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), f?.(), y();
    };
  }, [e, p, R]), T.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const f = r.target;
      f && (f.tagName === "INPUT" || f.tagName === "TEXTAREA" || f.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? p.redo() : p.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), T.useEffect(() => {
    if (typeof window > "u" || x.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', f = (S) => {
      if (!S || typeof HTMLElement > "u" || !(S instanceof HTMLElement)) return !1;
      const O = S.tagName;
      return O === "INPUT" || O === "TEXTAREA" || O === "SELECT" || S.isContentEditable ? !0 : !!S.closest?.('[contenteditable="true"]');
    }, y = (S) => {
      if (!S || typeof Element > "u" || !(S instanceof Element)) return !1;
      if (S.closest?.(s))
        return !0;
      try {
        if (S.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, b = () => {
      if (typeof document > "u") return !1;
      const S = w.current ? [w.current, document] : [document];
      for (const O of S) {
        if (O.querySelector(r))
          return !0;
        try {
          if (O.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, I = (S) => {
      S.key === "Escape" && (S.defaultPrevented || Ct || He || bt || yt || _ || Se || et || tt || f(S.target) || y(S.target) || typeof document < "u" && (f(document.activeElement) || y(document.activeElement)) || b() || (S.preventDefault(), x.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", I, !1), () => window.removeEventListener("keydown", I, !1);
  }, [
    x.expandedZone,
    x.restoreExpandedZone,
    Ct,
    He,
    bt,
    yt,
    _,
    Se,
    et,
    tt
  ]), T.useEffect(() => {
    if (!Rt) return;
    const s = $.project.settings.fps, r = Ka($.project, 15), f = setInterval(() => {
      const y = p.getSnapshot().project.playhead.value, b = y + 2 >= r ? 0 : y + 2;
      p.scrubPlayhead(F(b, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(f);
  }, [Rt, $.project.settings.fps, p]);
  const { project: M } = $, ke = Je(M), _t = ke?.id === po?.clipId ? ke?.takes.find((s) => s.id === po?.takeId) : void 0, Qs = ke && _t ? { ...ke, mediaRef: _t.mediaRef } : ke, fo = M.nodeGraphs.find((s) => s.id === ke?.nodeGraphId) ?? M.nodeGraphs[0] ?? null, ze = M.pendingBotPatches ?? [], vo = async (s) => {
    if (!(lo || !e?.importMediaFiles)) {
      uo(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || p.getSnapshot().project.id !== M.id) return;
        if (p.importMediaFiles(r)) {
          Tt((y) => ({ ...y, ...Object.fromEntries(r.map((b) => [b.filePath, b.playbackUrl])) }));
          const f = Je(p.getSnapshot().project);
          f && p.scrubPlayhead(f.timelineStart), U(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        q(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        uo(!1);
      }
    }
  }, bo = (s, r) => {
    const f = s.takeCandidates ?? [];
    p.addFalTakeCandidates(f, r), Tt((y) => ({
      ...y,
      ...Object.fromEntries(f.flatMap((b) => {
        const I = s.playbackUrls?.[b.id];
        return I ? [[b.mediaRef.uri, I]] : [];
      }))
    }));
  }, Xs = async (s) => {
    if (!xt || !e?.falRunQueue || we.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    we.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && p.getSnapshot().project.id === s.projectId && (r.ledgerEntry && p.recordExternalGenerationCost(r.ledgerEntry), bo(r, s.durationSec ?? 5)), r;
    } finally {
      we.current = !1;
    }
  }, Js = async () => {
    if (we.current) return;
    const r = p.getSnapshot().activeExecutionPlan?.steps.some((S) => S.enabledByUser && !S.cacheHit && S.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !xt || !r) {
      const S = await p.executeActivePlanDemo();
      S && U(`离线演示 · ${S.messageZh}`);
      return;
    }
    const f = M.modelPoolConfig ?? Zt, y = ca(f.customFalEndpoints).filter((S) => S.modality === "video" && f.enabledModelIds.includes(S.modelId));
    we.current = !0;
    const b = [];
    let I = "";
    try {
      U("正在生成真实候选镜头…");
      const S = await p.executeActivePlanWithFal(async (O, C) => {
        const G = y.find((le) => le.modelId === O.providerId) ?? y.find((le) => le.category === "text-to-video");
        if (!G)
          return I = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: I } };
        const J = Math.min(45, Math.max(2, C?.clipDurationSec ?? 5)), H = C?.params, Z = await e.falRunQueue({
          projectId: M.id,
          clipId: O.targetClipIds[0] ?? "new-shot",
          prompt: C?.prompt || O.labelZh,
          endpointIds: [G.modelId],
          durationSec: J,
          resolution: "480p",
          confirmedMaxCostUsd: O.estimatedCostUsd,
          startImageUrl: typeof H?.startImageUrl == "string" ? H.startImageUrl : void 0,
          videoUrl: typeof H?.videoUrl == "string" ? H.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return Z.ok ? b.push({ result: Z, durationSec: J }) : I = Z.messageZh, {
          ledger: Z.ledgerEntry,
          result: {
            ok: Z.ok,
            actualCostUsd: Z.settledCostUsd,
            outputUri: Z.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: Z.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== M.id) return;
      for (const O of b) bo(O.result, O.durationSec);
      U(I || S?.messageZh || "生成任务未完成。");
    } catch (S) {
      q(S instanceof Error ? S.message : "无法执行生成计划。");
    } finally {
      we.current = !1;
    }
  }, Me = M.pendingNeedsMeCards ?? [], yo = M.conflictSessions ?? [], ko = M.conflictAuditLog ?? [], Ke = M.botPresence ?? [], Ys = M.botActions ?? [], [ei, Io] = T.useState(
    () => B ?? Date.now()
  ), Mt = B ?? ei;
  T.useEffect(() => {
    if (B !== void 0 || Ke.length === 0) return;
    Io(Date.now());
    const s = setInterval(() => {
      Io(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [B, Ke]);
  const ti = Ke.filter(
    (s) => Wa(s, Mt)
  ).length, Bt = Ze?.patch ?? (Ce ? ze.find((s) => s.patchId === Ce) : ze.find((s) => !!s.gradeParams)) ?? null;
  T.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Me)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Me]);
  const So = T.useMemo(() => {
    const s = M.collaborationRoom ?? Le(
      Q,
      A ?? [],
      M.defaultResponderBotId
    );
    return s.messages.length === 0 && A && A.length > 0 ? { ...s, messages: [...A] } : s;
  }, [
    M.collaborationRoom,
    M.defaultResponderBotId,
    Q,
    A
  ]), Be = So.defaultResponderBotId ?? M.defaultResponderBotId ?? Q.find((s) => s.isDefaultLead)?.botId ?? Q[0]?.botId ?? null, oi = Q.find((s) => s.botId === Be) ?? null, Y = T.useMemo(
    () => Q.filter(Lo),
    [Q]
  );
  T.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = be.current;
    let f = !1, y = !1, b, I = 1 / 0;
    const S = () => !f && p.isCurrentProject(M.id, $.projectLoadEpoch), O = async (J, H) => {
      if (!S()) return;
      const { turnTag: Z, botName: le } = J.target, ee = H.status === "working";
      H.status !== "done" && !ee && (J.blocked = !0);
      const z = H.activitySteps, Oe = z?.map((he) => he.kind === "tool" && he.state === "running").lastIndexOf(!0) ?? -1, ct = H.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Oe >= 0 ? `正在运行：${z?.[Oe]?.label}（第 ${Oe + 1} 步）` : `正在思考下一步…${z?.length ? `（已记录 ${z.length} 步）` : ""}`, $t = `msg_orca_${Z}`, lt = {
        recordHistory: !1,
        content: ee ? H.interimText : H.status === "done" ? H.replyText || `「${le}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : `无法获取「${le}」的回复：${H.error ?? "Orca 对话未完成。"}`,
        trace: {
          ...z ? { activitySteps: z } : {},
          thinkingSummary: ee ? ct : void 0,
          agentStatusDetail: H.agentStatusDetail ?? (ee ? "thinking" : H.status),
          completedAtMs: ee ? void 0 : Date.now()
        },
        toolCalls: ee && !z && !H.toolCalls.length ? void 0 : H.toolCalls.map(({ name: he, state: dt }, Dt) => ({
          callId: `${Z}_${Dt}`,
          toolName: he,
          argsPreview: "",
          outputSummary: dt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(dt) ? "failed" : /done|success|complete|finish/i.test(dt) ? "succeeded" : ee ? "running" : "interrupted"
        }))
      };
      if (H.status === "done") {
        const he = p.getCollaborationRoom().messages.find((Dt) => Dt.messageId === $t);
        (!he?.turnTrace || await p.receiveChatActionReply({
          ...he,
          content: lt.content ?? he.content,
          turnTrace: { ...he.turnTrace, ...lt.trace, state: "done", toolCalls: lt.toolCalls ?? [] }
        }, e.importActionLocalMedia)) && S() && r.delete($t);
      } else p.updateCollaborationMessageTurnState($t, ee ? "working" : "blocked", lt);
    }, C = (J) => {
      if (!S() || y || ![...r.values()].some((Z) => !Z.blocked)) return;
      const H = Date.now() + J;
      H >= I || (clearTimeout(b), I = H, b = setTimeout(() => {
        I = 1 / 0, G();
      }, J));
    }, G = async () => {
      if (!(y || !S())) {
        y = !0;
        try {
          const J = [...r.values()].filter((Z) => Z.blocked ? !1 : Date.now() < Z.expiresAt ? !0 : (O(Z, { ...Z.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }), !1)), H = (Z) => r.has(`msg_orca_${Z.turnTag}`);
          for (let Z = 0; Z < J.length && S(); Z += 5) {
            const le = J.slice(Z, Z + 5).filter(({ target: z }) => H(z));
            if (!le.length) continue;
            const ee = await s.call(e, { targets: le.map(({ target: z }) => z) }).catch((z) => ({
              ok: !1,
              error: z instanceof Error ? z.message : String(z)
            }));
            if (!S()) return;
            for (const z of le) {
              if (!H(z.target)) continue;
              const Oe = ee.ok ? ee.replies.find((ct) => ct.requestId === z.target.requestId && ct.botId === z.target.botId) : void 0;
              Oe ? (z.failures = 0, await O(z, Oe)) : ++z.failures >= 3 && O(z, {
                ...z.target,
                status: "failed",
                toolCalls: [],
                error: ee.ok ? "Orca 未返回对应回执。" : ee.error
              });
            }
          }
        } finally {
          y = !1, C(1e3);
        }
      }
    };
    return st.current = C, C(500), () => {
      f = !0, clearTimeout(b), st.current = () => {
      };
    };
  }, [e, M.id, $.projectLoadEpoch, p]);
  const si = T.useMemo(
    () => oa({
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ve?.runtimeReachable,
      linkedBotCount: Y.length
    }),
    [Y.length, Ve?.runtimeReachable]
  );
  T.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: K,
      activeProjectRevision: M.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Be,
      linkedStudioBots: Y.map((s) => s.botId),
      permissionMode: M.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Me.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    K,
    M.revision,
    o,
    Be,
    Y,
    M.permissionMode,
    Me
  ]);
  const $e = () => {
    if (e?.discoverStudioBots) {
      ye(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: K
      }).then((s) => {
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        xe(s), it(r), ao(s?.probeDurationMs), p.syncDiscoveredStudioBots(r), ae(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ye(!1);
      });
      return;
    }
    wt();
  }, ii = (s, r, f) => {
    const b = Q.find((I) => I.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: b,
        projectPath: K,
        action: r,
        attachVideoStudioMcp: f
      }).then((I) => {
        Pe(null), de(I.ok ? "success" : "error"), ae(I.messageZh), I.ok && $e();
      });
      return;
    }
    it(
      (I) => I.map((S) => {
        if (S.botId !== s) return S;
        const O = r === "bind", C = O && (S.signals.hasVideoStudioMcp || !!f);
        return {
          ...S,
          linkState: O ? C ? "linked_ready" : "needs_mcp_setup" : S.signals.hasVideoStudioMcp || S.signals.installedOvsSkills.length > 0 || S.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...S.signals,
            hasVideoStudioMcp: C,
            explicitProjectBinding: O
          }
        };
      })
    ), Pe(null), de("success"), ae(
      r === "bind" ? `已将「${b}」加入当前工程协作绑定。` : `已将「${b}」移出当前工程协作绑定。`
    );
  }, Po = () => {
    const s = Q.filter(
      (I) => I.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((I) => I.linkState !== "unrelated_hidden"), f = s.filter((I) => I.linkState === "unrelated_hidden"), y = (I) => ({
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
    }), b = [];
    return r.length > 0 && b.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(y)
    }), f.length > 0 && b.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: f.map(y)
    }), b;
  }, Co = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      to(!0), re(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ve),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        kt(s), eo(
          r.length > 0 ? r : Po()
        );
      }).catch((s) => {
        re(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        to(!1);
      });
      return;
    }
    P || eo(Po());
  }, Et = (s) => {
    bs(s), re(null), ne(null), Jt(!0), Co();
  }, ai = (s) => {
    if (re(null), e?.importOrcaGroupToProject) {
      Ae(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: K
      }).then((C) => {
        ot(C), Pt(C.groupName), ue("success"), ne(
          C.messageZh ?? `已成功接入并绑定团队「${C.groupName}」。`
        ), C.defaultResponderBotId && p.setDefaultResponderBotId(C.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: C.linkedBotIds
        }), $e();
      }).catch((C) => {
        re(
          C instanceof Error ? C.message : "接入团队失败"
        );
      }).finally(() => {
        Ae(!1);
      });
      return;
    }
    const r = Yt.find((C) => C.groupId === s.groupId), f = [
      ...r?.members ?? [],
      ...Q.filter((C) => C.origin === "orca_real_bot").map((C) => ({
        botId: C.botId,
        displayName: C.displayName,
        agent: C.agent,
        specialtySummary: C.specialtySummary,
        hasVideoStudioMcp: C.signals.hasVideoStudioMcp,
        installedOvsSkills: [...C.signals.installedOvsSkills],
        soulCapabilityTag: C.signals.soulCapabilityTag,
        paused: C.paused,
        linkState: C.linkState,
        ...C.hostLabel !== void 0 ? { hostLabel: C.hostLabel } : {},
        ...C.isRemoteHost !== void 0 ? { isRemoteHost: C.isRemoteHost } : {},
        ...C.server !== void 0 ? { server: C.server } : {}
      }))
    ], y = new Map(f.map((C) => [C.botId, C])), b = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((C) => y.get(C)).filter((C) => !!C) : r?.members ?? [];
    if (b.length === 0) {
      re("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const I = b.find((C) => C.botId === s.defaultResponderBotId) ?? b[0], S = s.groupName ?? r?.name ?? "Orca 协作群", O = b.map((C) => C.displayName);
    Pt(S), I && p.setDefaultResponderBotId(I.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: b.map((C) => C.botId)
    }), ot({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ve,
      groupName: S,
      linkedBotIds: b.map((C) => C.botId),
      defaultResponderBotId: I?.botId ?? null,
      memberStatuses: b.map((C, G) => ({
        roleKey: `group-member-${G + 1}`,
        requestedName: C.displayName,
        displayName: C.displayName,
        botId: C.botId,
        state: C.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: C.botId === I?.botId,
        hasVideoStudioMcp: C.hasVideoStudioMcp
      })),
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: jo(
          S,
          O,
          K
        )
      } : {},
      messageZh: `已接入团队「${S}」（共 ${b.length} 位成员：${O.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    }), ue("success"), ne(
      `已接入团队「${S}」（共 ${b.length} 位成员：${O.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    );
  }, Ro = async (s) => {
    ot(s), kt(s.modeUsed), Pt(s.groupName);
    const r = s.linkedBotIds.length, f = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || f) {
      It(!1), ue("success"), ne(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && $e();
      return;
    }
    const y = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (y ? await De(y) : !1) ? (It(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ue("info"), ne(
      s.targetHintZh ?? s.messageZh ?? pt
    )) : (ue("warning"), ne(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ue("info"), ne(
      s.targetHintZh ?? s.messageZh ?? pt
    ))) : (It(!0), ue("warning"), ne(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && $e();
  }, ni = (s) => {
    if (re(null), e?.provisionTeamFromTemplate) {
      Ae(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: K
      }).then((G) => Ro(G)).catch((G) => {
        re(
          G instanceof Error ? G.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ae(!1);
      });
      return;
    }
    const r = aa(s.templateId);
    if (!r) return;
    const f = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((G) => s.selectedRoleKeys.includes(G.roleKey)) : r.members, y = s.groupName?.trim() || r.defaultGroupName, b = f.map((G, J) => {
      const H = s.memberNameOverrides?.[G.roleKey]?.trim() || G.defaultName;
      return {
        roleKey: G.roleKey,
        requestedName: H,
        displayName: H,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? G.roleKey === s.defaultLeadRoleKey : J === 0,
        hasVideoStudioMcp: !1
      };
    }), I = f.map((G, J) => ({
      name: s.memberNameOverrides?.[G.roleKey]?.trim() || G.defaultName,
      purpose: G.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? G.roleKey === s.defaultLeadRoleKey : J === 0
    })), S = na({
      groupName: y,
      members: I,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), O = I.map(
      (G) => ra({
        name: G.name,
        purpose: G.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), C = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: S,
      targetHintZh: pt,
      offerCommands: O,
      modeUsed: ve,
      groupName: y,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: b,
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: jo(
          y,
          b.map((G) => G.displayName),
          K
        )
      } : {},
      messageZh: pt
    };
    Ro(C);
  }, ri = (s) => {
    if (re(null), e?.refreshTemplateProvisioningStatus) {
      Ae(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: K
      }).then((r) => {
        ot(r), kt(r.modeUsed);
        const f = r.memberStatuses.filter(
          (y) => y.state === "ready_linked"
        ).length;
        ue(f > 0 ? "success" : "info"), ne(
          r.messageZh ?? `已刷新：当前已就绪 ${f} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && $e();
      }).catch((r) => {
        re(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ae(!1);
      });
      return;
    }
    ue("info"), ne(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, ci = (s, r) => {
    const f = async (y) => {
      if (!y.ok) {
        Pe(y.botPromptText || null), de("error"), ae(y.messageZh);
        return;
      }
      if (y.cardPoppedInOrca === !0) {
        St(!1), Pe(null), de("success"), ae(y.messageZh);
        return;
      }
      if (Pe(y.botPromptText), !await De(y.botPromptText)) {
        St(!0), de("warning"), ae(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (St(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        de("warning"), ae(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      de("info"), ae(y.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((y) => f(y)).catch((y) => {
        Pe(null), de("error"), ae(
          y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const y = sa({ name: s, purpose: r }), b = ia(s);
      f({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: y,
        targetHintZh: b,
        messageZh: b
      });
    } catch (y) {
      Pe(null), de("error"), ae(
        y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, xo = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Y.map((f) => f.botId)
    }), it(
      (f) => f.map((y) => ({ ...y, isDefaultLead: y.botId === s }))
    );
    const r = Q.find((f) => f.botId === s);
    U(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, At = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: K ?? M.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const f = await e.openOrcaApp();
        r = f.ok ? "已打开 Orca 桌面端。" : f.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (f) {
      r = `无法打开 Orca：${f instanceof Error ? f.message : String(f)}`;
    }
    return Bs(r), r;
  }, To = async (s, r) => {
    const f = be.current, y = () => be.current === f && p.isCurrentProject(M.id, $.projectLoadEpoch);
    if (!y()) return;
    io(({ [s]: I, ...S }) => S);
    let b;
    try {
      const I = M.tracks.flatMap((O) => O.clips), S = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: M.name.slice(0, 256),
          width: M.settings.width,
          height: M.settings.height,
          fps: M.settings.fps,
          clipCount: I.length,
          durationSec: I.reduce((O, C) => Math.max(
            O,
            Qe(C.timelineStart) + Qe(C.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Be ?? void 0,
          liveProject: M
        }
      });
      if (!y()) return;
      if (S?.dispatchedTargets?.length) {
        const O = Date.now() + 6e5;
        for (const C of S.dispatchedTargets)
          f.set(`msg_orca_${C.turnTag}`, { target: C, expiresAt: O, failures: 0, blocked: !1 });
        p.appendCollaborationMessages(S.dispatchedTargets.map((C) => ({
          messageId: `msg_orca_${C.turnTag}`,
          senderType: "bot",
          senderId: C.botId,
          senderName: C.botName,
          content: `已发送给「${C.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [C.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: C.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: C.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: C.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), Q, !1), st.current(500);
      }
      S?.failedTargets?.length ? b = { error: S.error || S.messageZh, botIds: S.failedTargets.map(({ botId: O }) => O) } : !S?.ok || !S.messageId ? b = { error: S?.error ?? S?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : S.dispatchedTargets?.length || (b = { messageId: S.messageId });
    } catch (I) {
      b = { error: I instanceof Error ? I.message : String(I), botIds: r.explicitMentions };
    }
    if (b && y()) {
      const I = b;
      io((S) => ({ ...S, [s]: I }));
    }
  }, _o = async (s) => {
    q(null);
    const r = ss(s.content);
    if (r === "/handoff-orca") {
      await At();
      return;
    }
    if (!Vt(r) && Y.length > 0) {
      const y = `msg_u_${crypto.randomUUID()}`;
      p.appendCollaborationMessages([{
        messageId: y,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], Q, !1), await To(y, s);
      return;
    }
    const f = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Xe(Be)
    );
    if (!f.ok) {
      q(f.messageZh);
      return;
    }
    Vt(r) && U(f.summaryZh), f.linkedPatchId && pe(f.linkedPatchId);
  }, wt = () => {
    if (!e?.probeOrcaHost) {
      xe(Gt);
      return;
    }
    ye(!0), e.probeOrcaHost().then((s) => {
      xe(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ye(!1);
    });
  }, li = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && wt();
    });
  }, Nt = async () => {
    const s = K ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (Te(r.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), Ne(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((f) => {
        p.setGitHubBinding(f);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, di = async () => {
    rt(!0), _e(null);
    try {
      const s = await Nt();
      if (!s)
        return _e(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return _e(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return _e(ft(s)), null;
    } finally {
      rt(!1);
    }
  }, Mo = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), Te(s.filePath), Ne(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        p.setGitHubBinding(r);
      }));
    });
  }, Bo = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, K, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== K && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), Te(r.filePath), Ne(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, ui = (s) => {
    mo(!0), q(null), p.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const f = (/* @__PURE__ */ new Date()).toISOString(), y = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: se["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: f
      };
      p.appendCollaborationMessages([y], Q), U(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && pe(r.patchIds[0]);
    }).finally(() => {
      mo(!1);
    });
  }, pi = (s, r) => {
    rt(!0), _e(null), wn({
      action: s,
      options: r,
      store: p,
      hostAdapter: e,
      boundProjectPath: K,
      bindProject: Nt
    }).then((f) => {
      _e(f.statusMessage);
    }).catch((f) => {
      _e(ft(f));
    }).finally(() => {
      rt(!1);
    });
  }, Eo = (s) => {
    q(null);
    const r = p.acceptBotPatch(s);
    if (!r.ok) {
      q(r.error ?? "采纳提案失败");
      return;
    }
    Ce === s && pe(null), U("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, We = (s, r, f) => {
    if (q(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const y = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, b = p.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: p.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: y
      });
      b.ok ? (Re(null), U(
        `已采纳冲突方案（${b.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : q(b.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const y = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (y) {
        if (r.actionType === "cancel")
          p.rejectTimelineEditProposal(y), U("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const I = p.applyTimelineEditProposal(y, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          I.ok ? U("已应用时间线提案，可随时按 Cmd+Z 撤销。") : q(I.messageZh);
        } else {
          const I = p.applyTimelineEditProposal(y, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          I.ok ? U("已应用时间线提案，可随时按 Cmd+Z 撤销。") : q(I.messageZh);
        }
        return;
      }
      const b = p.getSnapshot().activeExecutionPlan;
      if (b && (!s.planId || b.planId === s.planId)) {
        const I = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, S = p.approveExecutionPlan({
          plan: b,
          action: r.actionType,
          ...f ? { stepOverrides: f } : {},
          ...I !== void 0 ? { raisedRunCostCapUsd: I } : {}
        });
        if (!S.ok) {
          q(S.messageZh);
          return;
        }
        if (S.cancelled) {
          U(S.messageZh);
          return;
        }
        Js();
        return;
      }
      if (r.payload?.redoBots) {
        p.dismissNeedsMeCard(s.decisionId), U("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      p.dismissNeedsMeCard(s.decisionId), U("已按你的选择处理待决策项。");
    }
  }, Ao = (s, r) => {
    const f = r.trim();
    if (!f) return;
    if (f.includes("本地") || f.includes("免费") || f.includes("0")) {
      const b = s.options.find((I) => I.actionType === "downgrade_local");
      if (b) {
        We(s, b);
        return;
      }
    }
    if (f.includes("取消") || f.includes("停止") || f.includes("保留")) {
      const b = s.options.find((I) => I.actionType === "cancel");
      if (b) {
        We(s, b);
        return;
      }
    }
    const y = s.options.find((b) => b.recommended) ?? s.options[0];
    y && (We(s, y), U(`已收到自由回复「${f}」，按推荐路径继续执行。`));
  }, wo = (s) => {
    const r = p.rollbackConflictResolution({
      auditId: s,
      expectedRevision: p.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      q(r.messageZh);
      return;
    }
    q(null), U(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, hi = async (s, r) => {
    let f = r?.overlayAssets;
    if (s === "local-render" && !f && e?.captureOverlayAssets) {
      const b = p.getSnapshot().project, I = p.exportProvider.createDefaultLocalRenderSpec(b, r?.localRender);
      f = await e.captureOverlayAssets(b, I, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...r, overlayAssets: f });
    const y = p.getSnapshot().lastExportPreview;
    if (e && y) {
      const b = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${y.fileName}.txt` : y.fileName,
        mimeType: y.mimeType,
        ...b ? { bytes: b.encode(y.content) } : {}
      });
    }
  }, De = async (s) => {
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
  return /* @__PURE__ */ W.jsxs(
    "div",
    {
      ref: w,
      className: `workbench-root aio-workbench-root ${j.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: x.layoutStyle,
      "data-theme": ie,
      "data-locale": L,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(j.embedBotChat),
      "data-resizing": String(x.isResizing),
      "data-expanded-zone": x.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ W.jsx(
          qa,
          {
            projectName: M.name,
            locale: L,
            carrierMode: o,
            linkedGroupLabel: oo ?? (Y.length > 0 ? `Orca 协作群 · ${Y.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: oi?.displayName ?? null,
            splitCompareOpen: ce,
            pluginProposalsOpen: tt,
            orcaConnection: M.orcaConnection,
            orcaHostProbe: Ve,
            activeBotCount: ti,
            pendingProposalCount: ze.length,
            pendingNeedsMeCount: Me.length,
            githubBinding: M.githubBinding,
            orcaPopoverOpen: _,
            githubPopoverOpen: Se,
            systemPopoverOpen: et,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              Ue(!1), Ge(!1), V((s) => !s);
            },
            onToggleGitHubPopover: () => {
              Ue(!1), Ge(!1), Fe((s) => !s);
            },
            onToggleSplitCompare: () => oe((s) => !s),
            onTogglePluginProposals: () => {
              Ue(!1), Ge((s) => !s);
            },
            onOpenExportModal: () => {
              Os("otio"), no(!0);
            },
            onToggleLocale: () => X((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              V(!1), Fe(!1), Ge(!1), Ue((s) => !s);
            }
          }
        ),
        !j.embedBotChat && /* @__PURE__ */ W.jsx(
          Qa,
          {
            open: tt,
            locale: L,
            pendingPatches: ze,
            pendingNeedsMeCards: Me,
            activeExecutionPlan: $.activeExecutionPlan,
            conflictSessions: yo,
            autoApprovePolicy: M.autoApprovePolicy,
            conflictAuditLog: ko,
            rolledBackAuditIds: M.rolledBackAuditIds ?? [],
            activeComparePatchId: ce ? Bt?.patchId ?? null : null,
            activeCompareCandidateId: ce ? Ze?.candidateId ?? null : null,
            onClose: () => Ge(!1),
            onAcceptPatch: Eo,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), Ce === s && pe(null);
            },
            onToggleComparePatch: (s) => {
              Re(null), ce && Ce === s ? oe(!1) : (pe(s), oe(!0));
            },
            onSelectNeedsMeOption: We,
            onFreeformNeedsMeReply: Ao,
            onToggleSplitCompareCandidate: (s, r) => {
              ce && Ze?.candidateId === s ? (oe(!1), Re(null)) : (pe(null), Re({ candidateId: s, patch: r }), oe(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: wo
          }
        ),
        /* @__PURE__ */ W.jsx(
          Xa,
          {
            open: _,
            locale: L,
            projectName: M.name,
            orcaHostProbe: Ve,
            orcaConnection: M.orcaConnection,
            discoveredBots: Q,
            boundProjectPath: K,
            probing: go,
            onClose: () => V(!1),
            onRecheckHost: wt,
            onOpenOrcaApp: At,
            onImportTeam: () => {
              V(!1), Et("import-group");
            },
            onBindAndWatchProject: Nt,
            onCopyText: De
          }
        ),
        /* @__PURE__ */ W.jsx(
          Ja,
          {
            open: Se,
            locale: L,
            githubBinding: M.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(K) ? null : K,
            busy: Ws,
            statusMessage: qs,
            onClose: () => Fe(!1),
            onBindProject: e?.bindAndWatchProjectFile ? di : void 0,
            onRunAction: pi
          }
        ),
        /* @__PURE__ */ W.jsx(
          Ya,
          {
            open: et,
            locale: L,
            revision: M.revision,
            invariantsValid: $.invariants.valid,
            boundProjectPath: K,
            diagnostics: Vs,
            statusNote: Ks,
            onClose: () => Ue(!1),
            onOpenProjectFile: e?.openProjectFile ? Mo : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                nt(!1), ho(void 0), Tt({}), oe(!1), U(null), q(null), Te(s.orcaConnection?.boundProjectPath ?? null), Ne("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                Ne(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Bo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Bo(!0) : void 0,
            onOpenModelSettings: () => at(!0)
          }
        ),
        /* @__PURE__ */ W.jsxs(
          "div",
          {
            className: `aio-main-stage ${j.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              j.embedBotChat && /* @__PURE__ */ W.jsx(
                en,
                {
                  canUndoChatActions: (s) => p.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    p.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    p.adoptChatActions(s, e?.importActionLocalMedia);
                  },
                  locale: L,
                  demoBusy: Gs,
                  demoStatusMessage: Hs,
                  pendingPatches: ze,
                  takeProposals: $.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: ce ? Bt?.patchId ?? null : null,
                  activeCompareCandidateId: ce ? Ze?.candidateId ?? null : null,
                  guardrailMessage: Zs,
                  permissionMode: M.permissionMode,
                  budgetGuard: M.budgetGuard,
                  costLedger: M.costLedger,
                  activeExecutionPlan: $.activeExecutionPlan,
                  pendingNeedsMeCards: Me,
                  conflictSessions: yo,
                  autoApprovePolicy: M.autoApprovePolicy,
                  conflictAuditLog: ko,
                  rolledBackAuditIds: M.rolledBackAuditIds,
                  roomTitle: oo,
                  roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ve?.runtimeReachable,
                  discoveredBots: Q,
                  defaultResponderBotId: Be,
                  roomMessages: So.messages,
                  harnessManifest: si,
                  continueInOrcaNote: Ms,
                  orcaDispatchFeedback: so,
                  queuedFollowUps: Es,
                  nativeFollowUp: Y.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: xo,
                  onOpenManageBotsDrawer: () => Xt(!0),
                  onOpenImportOrcaGroupWizard: () => Et("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Et("create-template"),
                  onContinueInOrca: At,
                  canRetryOrcaReply: (s) => !!be.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = be.current.get(s);
                    r?.blocked && (r.blocked = !1, r.failures = 0, r.expiresAt = Date.now() + 2 * 6e4, p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), st.current(0));
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = so[s.messageId];
                    r && "error" in r && To(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: _o,
                  onInterruptTurn: (s) => {
                    const r = be.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), U(r ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    As((r) => [...r, s]), U(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: ui,
                  onSendInstruction: (s) => void _o({ content: s }),
                  onAcceptPatch: Eo,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), Ce === s && pe(null);
                  },
                  onToggleComparePatch: (s) => {
                    Re(null), ce && Ce === s ? oe(!1) : (pe(s), oe(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    p.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    p.setExecutionPermissionMode(s), U(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const f = M.budgetGuard?.cycleCostCapUsd ?? 20, y = Math.max(f, r);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: y
                    }), U(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${y.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    q(null);
                    const s = p.runDemoCostApprovalScenario();
                    U(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    q(null);
                    const s = p.runDemoMultiBotConflictScenario();
                    U(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    q(null), p.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && U(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: We,
                  onFreeformNeedsMeReply: Ao,
                  onToggleSplitCompareCandidate: (s, r) => {
                    ce && Ze?.candidateId === s ? (oe(!1), Re(null)) : (pe(null), Re({ candidateId: s, patch: r }), oe(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: wo,
                  shotRoutingPreview: Ns,
                  onOpenModelSettings: () => at(!0),
                  onTriggerShotRoutingPreview: () => {
                    q(null);
                    const s = p.previewShotModelRouting(!0);
                    $s(s);
                    const r = s.filter(
                      (y) => y.chosenChannel === "local_motion_graphic_ae"
                    ).length, f = s.reduce(
                      (y, b) => y + b.estimatedCostUsd,
                      0
                    );
                    U(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${f.toFixed(2)}）。${s.some((y) => y.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              j.embedBotChat && x.expandedZone === "none" && /* @__PURE__ */ W.jsx(
                Ft,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: L === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: x.leftHubWidth,
                  min: x.bounds.leftMin,
                  max: x.bounds.leftMax,
                  onResizeStart: () => x.setIsResizing(!0),
                  onResize: x.setLeftHubWidth,
                  onResizeEnd: () => x.setIsResizing(!1),
                  onReset: x.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ W.jsx(
                tn,
                {
                  locale: L,
                  embedBotChat: j.embedBotChat,
                  project: M,
                  activeClip: Qs,
                  auditioning: !!_t,
                  activeGraph: fo,
                  playbackUrls: Us,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: K,
                  luts: M.luts,
                  playhead: M.playhead,
                  isPlaying: Rt,
                  canUndo: $.canUndo,
                  canRedo: $.canRedo,
                  cursorsHidden: ro,
                  splitCompareOpen: ce,
                  splitPositionPct: js,
                  comparePatch: Bt,
                  isExpanded: x.expandedZone === "preview",
                  onToggleExpand: x.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void vo(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Mo : void 0,
                  onGenerateFirstShot: () => {
                    x.restoreExpandedZone(), fe(!0), Ee((s) => s + 1);
                  },
                  onTogglePlay: () => nt((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Ls((s) => !s),
                  onToggleSplitCompare: () => oe((s) => !s),
                  onChangeSplitPosition: Fs
                }
              ),
              ge && x.expandedZone === "none" && /* @__PURE__ */ W.jsx(
                Ft,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: L === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: x.rightDrawerWidth,
                  min: x.bounds.rightMin,
                  max: x.bounds.rightMax,
                  onResizeStart: () => x.setIsResizing(!0),
                  onResize: x.setRightDrawerWidth,
                  onResizeEnd: () => x.setIsResizing(!1),
                  onReset: x.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ W.jsx(
                on,
                {
                  generationCard: /* @__PURE__ */ W.jsx(
                    sn,
                    {
                      project: M,
                      clip: ke,
                      focusPrompt: Ie,
                      queueAvailable: !!e?.falRunQueue,
                      ready: xt,
                      quote: e?.falQuote,
                      run: Xs,
                      adopt: (s) => {
                        const r = p.adoptFalTake(s);
                        return r && nt(!1), r;
                      },
                      audition: (s, r) => {
                        nt(!1), ho({ clipId: s, takeId: r }), p.selectClip(s);
                        const f = Je(p.getSnapshot().project);
                        f && p.scrubPlayhead(f.timelineStart);
                      },
                      openSettings: () => at(!0)
                    }
                  ),
                  locale: L,
                  connectedMemberCount: Y.filter((s) => !s.paused).length,
                  open: ge,
                  project: M,
                  activeClip: ke,
                  activeGraph: fo,
                  luts: M.luts,
                  onToggleOpen: () => fe((s) => !s),
                  onUpdateColorGrade: (s, r, f) => p.updateColorGrade(s, r, f),
                  onUpdateLut3d: (s, r, f, y) => p.updateLut3d(s, r, f, y),
                  onUpdateAudioMix: (s, r, f) => {
                    const y = M.tracks.filter((b) => b.kind === "audio").map((b) => b.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: f,
                        bgmTrackIds: y
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    p.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    p.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, f) => {
                    p.setClipTransition(s, r, f);
                  },
                  onApplyCommercialMotion: (s, r, f) => {
                    p.applyCommercialMotionTemplate(s, r, f);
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
                  onApplyProgrammaticMotion: (s, r, f) => {
                    p.applyProgrammaticMotionTemplate(s, r, f);
                  },
                  onClearProgrammaticMotion: (s) => {
                    p.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: Ts,
                  onApplyMathExplainer: (s, r) => {
                    p.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    p.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, f) => {
                    p.upsertSubtitleCue(s, r, f);
                  }
                }
              )
            ]
          }
        ),
        x.expandedZone === "none" && /* @__PURE__ */ W.jsx(
          Ft,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: L === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: x.timelineHeight,
            min: x.bounds.timelineMin,
            max: x.bounds.timelineMax,
            onResizeStart: () => x.setIsResizing(!0),
            onResize: x.setTimelineHeight,
            onResizeEnd: () => x.setIsResizing(!1),
            onReset: x.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ W.jsx(
          an,
          {
            onImportMedia: e?.importMediaFiles ? () => void vo() : void 0,
            importingMedia: lo,
            locale: L,
            project: M,
            tracks: M.tracks,
            playhead: M.playhead,
            selectedClipId: M.selectedClipId ?? null,
            botPresence: Ke,
            botActions: Ys,
            canUndo: $.canUndo,
            canRedo: $.canRedo,
            lastTimelineError: $.lastTimelineError,
            nowMs: Mt,
            trackDensity: x.trackDensity,
            onChangeTrackDensity: x.setTrackDensity,
            isExpanded: x.expandedZone === "timeline",
            onToggleExpand: x.toggleExpandTimeline,
            onSelectClip: (s) => p.selectClip(s),
            onScrubPlayhead: (s) => p.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => p.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => p.splitClipAtFrame(s, r),
            onMoveClip: (s, r, f) => p.moveClip(s, r, f),
            onTrimClip: (s, r, f) => p.trimClip(s, r, f),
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
            onUpsertSubtitleCue: (s, r, f) => {
              p.upsertSubtitleCue(s, r, f);
            },
            onUndo: () => p.undo(),
            onRedo: () => p.redo(),
            onBeginTimelineTransaction: () => p.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              p.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ W.jsx(
          nn,
          {
            presence: Ke,
            containerRef: w,
            hidden: ro,
            nowMs: Mt
          }
        ),
        /* @__PURE__ */ W.jsx(
          rn,
          {
            hostAdapter: e,
            project: M,
            open: Ct,
            initialFormat: Ds,
            manifests: M.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => no(!1),
            onPlanExport: hi
          }
        ),
        /* @__PURE__ */ W.jsx(
          cn,
          {
            open: He,
            locale: L,
            modelPoolConfig: M.modelPoolConfig,
            budgetGuard: M.budgetGuard,
            costLedger: M.costLedger,
            cycleSpentUsd: M.cycleSpentUsd,
            onClose: () => at(!1),
            onUpdateModelPool: (s) => {
              const r = p.updateModelPoolConfig(s);
              U(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = p.updateBudgetGuard(s);
              U(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: De,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        j.embedBotChat && /* @__PURE__ */ W.jsx(
          ln,
          {
            open: bt,
            locale: L,
            discoveredBots: Q,
            defaultResponderBotId: Be,
            probeDurationMs: ws,
            refreshing: go,
            statusMessage: ms,
            statusTone: gs,
            handoffPromptText: fs,
            autoExpandPrompt: Rs,
            onClose: () => Xt(!1),
            onRefresh: $e,
            onAuthorizeBot: ii,
            onSetDefaultLead: xo,
            onProposeNewBot: ci,
            onCopyPrompt: De
          }
        ),
        j.embedBotChat && /* @__PURE__ */ W.jsx(
          dn,
          {
            open: yt,
            initialTab: vs,
            locale: L,
            provisioningMode: ve,
            existingGroups: Yt,
            discoveredBots: Q,
            loadingGroups: ys,
            busy: ks,
            provisioningResult: Is,
            statusMessage: Ss,
            statusTone: Ps,
            errorMessage: xs,
            autoExpandPrompt: Cs,
            onClose: () => Jt(!1),
            onRefreshGroups: Co,
            onImportGroup: ai,
            onProvisionTemplate: ni,
            onRefreshTemplateStatus: ri,
            onCopyGuidedSetup: De,
            onOpenOrcaApp: li
          }
        )
      ]
    }
  );
}
const Ln = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "0b34d6aec108ee59c8180a090d28a4fd3e57bd2a",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: la
});
function jn(v, e) {
  const o = mi.createRoot(v);
  return o.render(No.createElement(Jo, e)), {
    rerender(t) {
      o.render(No.createElement(Jo, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Gn as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Hn as ActiveStudioSessionPointerSchema,
  Zn as BANNED_TEAM_JARGON_TOKENS,
  se as BOT_ROLE_DEFAULTS,
  Vn as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Ei as BotActionEventSchema,
  zn as BotDrivenParameterPatchSchema,
  Bi as BotPresenceStateSchema,
  Kn as CLIP_TRANSITION_PRESET_IDS,
  Br as COMMERCIAL_MOTION_TEMPLATES,
  Er as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Wn as ClipTransitionPresetIdSchema,
  ts as ClipTransitionSchema,
  qn as CollaborationRoomStateSchema,
  rs as CommercialMotionBaseParamsSchema,
  ns as CommercialMotionTemplateIdSchema,
  Qn as DEFAULT_FAL_MODEL_CATALOG,
  Zt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Xn as DEFAULT_POSTPROCESSING_STACK,
  wi as GitHubBindingStateSchema,
  Jn as GitHubBotActionRequestSchema,
  Yn as MATH_EXPLAINER_TEMPLATES,
  er as MATH_EXPLAINER_TEMPLATE_IDS,
  tr as MIT_GL_TRANSITION_MANIFEST,
  Ar as MOTION_3D_PRESETS,
  or as MOTION_3D_PRESET_IDS,
  Ri as MathExplainerSceneSchema,
  fi as Motion3DPresetIdSchema,
  Yo as Motion3DSceneSchema,
  nn as MultiBotCursorLayer,
  sr as NeedsMeDecisionCardSchema,
  ta as ORCA_PLUGIN_INSTALL_COMMAND,
  la as OVS_CORE_SCHEMA_VERSION,
  ir as OrcaBotServerInfoSchema,
  ar as OrcaHostProbeResultSchema,
  nr as OrcaHostProbeResultV2Schema,
  rr as PRESET_VIDEO_TEAM_TEMPLATES,
  wr as PROGRAMMATIC_MOTION_TEMPLATES,
  cr as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  lr as PluginSidebarCockpitStateSchema,
  dr as PostprocessingStackSchema,
  Ti as ProgrammaticMotionParamsSchema,
  ur as ProgrammaticMotionSceneSchema,
  xi as ProgrammaticMotionTemplateIdSchema,
  qe as ProjectDocumentSchema,
  pr as ProposeNewStudioBotResultSchema,
  hr as StudioBotCapabilityRecordSchema,
  mr as StudioCarrierModeSchema,
  gr as StudioHostCapabilitiesSchema,
  pt as TEAM_CREATION_HANDOFF_HINT_ZH,
  fr as TeamProvisioningError,
  vr as TeamProvisioningResultSchema,
  Ln as VENDOR_PROVENANCE,
  Jo as WorkbenchApp,
  An as WorkbenchStore,
  Mi as applyConfirmedBotPatchToProject,
  Oi as applyTimelineEditProposalInProject,
  br as assertSafeCliBotRef,
  jo as buildGuidedGroupSetupPayload,
  yr as buildMultiBotCollabPrompt,
  ra as buildSanitizedOfferCommand,
  sa as buildSingleBotCreationPromptZh,
  ia as buildSingleBotCreationTargetHintZh,
  na as buildTeamCreationBotPromptZh,
  kr as classifyStudioBotLinkState,
  Xe as createBuiltinLocalPerspectiveBots,
  Le as createDefaultCollaborationRoomState,
  oa as createDefaultHarnessManifest,
  Ir as createDefaultPostprocessingStack,
  Sr as createInitialProject,
  F as createRationalTime,
  ea as createStudioHostCapabilities,
  te as createTimeRange,
  _i as fromBridgeV1ApplyBotPatch,
  Pr as fromBridgeV1GitHubSyncAction,
  Cr as getMitTransitionManifestEntry,
  Ca as getMotion3DPreset,
  La as getProgrammaticMotionTemplate,
  $i as inspectTimelineForProject,
  Wa as isBotPresenceActive,
  Nr as listCommercialMotionTemplates,
  Rr as listMitTransitionPresets,
  $r as listMotion3DPresets,
  Dr as listProgrammaticMotionTemplates,
  jn as mountWorkbenchUi,
  Di as proposeTimelineEditInProject,
  Lr as resolveActiveClipTransitionAtPlayhead,
  jr as resolveClipCommercialMotion,
  Ji as routeRoomMessage,
  xr as sanitizeSafeCliBotRef,
  Tr as searchOfflineFalModels,
  Gi as selectModelForShot,
  _r as toBridgeV1Snapshot,
  $o as validateProjectInvariants
};
