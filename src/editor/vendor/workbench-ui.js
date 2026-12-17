/* Bundled offline from IcestoneTech/video-studio-core@c40f20e52d73e9434c3722e76c3987d998444e8d (@ovs/workbench-ui) */
import { r as T, j as X, c as Fi, R as Qo } from "./react-vendor.js";
import { aE as to, K as ro, h as se, Y as rt, U as Gi, J as Ke, aF as Ui, M as ks, i as U, aG as Cs, aH as Is, v as Se, aI as Pe, u as Ss, x as Hi, aJ as Zi, createBlankStudioProject as Vi, ProjectDocumentSchema as Ze, n as zi, o as Ki, aK as Wi, aL as qi, aM as Qi, MathExplainerSceneSchema as Ji, e as Xi, d as Yi, aN as ea, a5 as ae, ak as ta, aO as oa, aP as sa, aQ as ia, aR as aa, a as na, aS as ra, aT as ca, aU as la, aV as da, ac as Jo, aC as ua, ag as pa, aW as ha, an as oo, aX as ma, aY as ga, ab as fa, aZ as va, a_ as Xo, a$ as ba, b0 as Vt, b1 as ya, b2 as ka, b3 as Ca, b4 as Ia, ae as ze, b5 as Ne, b6 as Yo, b7 as Sa, parseOvsActionsFromReply as Pa, b8 as Ps, routeRoomMessage as Ra, ah as xa, orcaHistoryFingerprint as es, b9 as so, ba as Ta, ad as ts, ap as _a, af as Ma, bb as Aa, bc as Ba, bd as Ea, be as wa, bf as Na, bg as os, ao as Oa, bh as bt, O as $a } from "./core-schema.js";
import { bi as kr, bj as Cr, bk as Ir, bl as Sr, bm as Pr, a0 as Rr, bn as xr, bo as Tr, av as _r, bp as Mr, bq as Ar, MATH_EXPLAINER_TEMPLATES as Br, MATH_EXPLAINER_TEMPLATE_IDS as Er, D as wr, br as Nr, bs as Or, bt as $r, bu as Dr, bv as Lr, aD as jr, bw as Fr, bx as Gr, c as Ur, by as Hr, bz as Zr, bA as Vr, bB as zr, bC as Kr, bD as Wr, bE as qr, bF as Qr, aq as Jr, bG as Xr, bH as Yr, createInitialProject as ec, bI as tc, N as oc, bJ as sc, bK as ic, au as ac, a3 as nc } from "./core-schema.js";
import { D as Da, q as La, s as ja, v as Fa, t as Ga, u as Ua, w as Ha, x as Za, y as Va, A as za, B as Ka, z as Wa, E as qa, F as Qa, G as Rs, H as Pt, I as io, J as xs, K as Ct, m as Ja, d as Ts, f as _s, g as Ms, T as Ve, L as As, O as Xa, Q as ss, R as is, S as Ya, U as It, V as as, X as ns, Y as rs, Z as cs, _ as en, $ as tn, a0 as on, a1 as sn, a2 as an, a3 as nn, a4 as rn, a5 as zt, a6 as cn, a7 as ln, a8 as dn, a9 as un, n as pn } from "./ovs-engines.js";
import { o as cc, aa as lc, M as dc, P as uc, ab as pc, ac as hc, ad as mc } from "./ovs-engines.js";
import { r as hn, p as mn, b as ao, g as gn, I as fn, W as Bs, B as vn, d as Kt, c as Wt, D as yt, s as ls, f as at, e as bn, h as yn, i as kn, j as Cn, k as In, m as Sn, l as Pn, A as Rn, n as xn, o as qt, P as Tn, q as _n, F as Mn, t as An, M as Bn } from "./workbench-components.js";
import { v as fc, w as vc } from "./workbench-components.js";
import { P as En, O as wn, G as Nn, S as On, E as $n, M as Dn, a as Ln, T as jn, f as St } from "./workbench-modals.js";
const ds = "ovs.webgpu-compositor", us = "ovs.export-interop", ps = Da.id, co = {
  serializeProjectToOtio: Ha,
  validateOtioDocument: Ua,
  exportProjectToFcpxml: Ga,
  validateFcpxmlDocument: Fa,
  createDefaultLocalRenderSpec: ja,
  planFfmpegRender: La
}, Fn = [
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
function hs(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = Fn.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", r = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Qa;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: r,
    notice: c,
    coveredCapabilities: a
  };
}
function Gn() {
  return {
    manifest: {
      id: ds,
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
      const m = Date.now(), e = await mn(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: ds,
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
      return hn(m);
    }
  };
}
function Un(m = co) {
  return {
    manifest: {
      id: us,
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
        connectorId: us,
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
      return ao(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function Hn(m = {}, e = {}) {
  const o = e.exportProvider ?? co, t = new Za(m);
  return t.register(Gn()), t.register(Un(o)), Va(t, e.aiProviders), t.register(new za(e.aeBridge)), t.register(new Ka()), t.register(new Wa()), t.register(qa()), t;
}
function Zn(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Rs(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Vn(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Rs(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function ms(m, e) {
  return JSON.stringify([m, e]);
}
function Es(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function gs(m, e, o) {
  const t = [], a = [], i = [], n = /* @__PURE__ */ new Set();
  for (const r of m) {
    if (r.type !== "import_local_media") {
      t.push(r);
      continue;
    }
    const { targetTrack: c, startFrame: d, startSec: h, title: p } = r, f = (M) => JSON.stringify([
      M.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      d,
      d === void 0 ? h : void 0,
      p
    ]), g = f(r.filePath);
    if (n.has(g)) continue;
    const C = e ? await e(r, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: r.filePath };
    if ("error" in C) {
      i.push(C.error);
      continue;
    }
    const v = f("pending" in C ? C.pending.filePath : C.filePath);
    n.has(v) || ("pending" in C ? a.push(C.pending) : t.push({ ...r, filePath: C.filePath })), n.add(g), n.add(v);
  }
  return { ready: t, pending: a, warnings: i };
}
class zn {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const n = i.turnTrace?.actionExecution;
      return n && (Es(n) || n.pendingMediaAuthorizations?.length) ? [n.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      a.get(i) !== "settled" && a.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Kn(m, e) {
  const o = [], t = [];
  for (const a of m) {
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
function Qt(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function fs(m, e, o) {
  return Is.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function ws(m, e) {
  const o = (r) => ro(r, e), t = (r, c) => {
    const d = Math.round((Ke(r) + Ke(c)) * e);
    return U(Math.max(c.value > 0 ? 1 : 0, d - o(r).value), e);
  }, a = (r) => ({
    startTime: o(r.startTime),
    duration: t(r.startTime, r.duration)
  }), i = (r) => ({
    ...r,
    time: o(r.time),
    duration: r.duration && t(r.time, r.duration),
    beat: r.beat && { ...r.beat, time: o(r.beat.time) }
  }), n = (r) => ({
    ...r,
    availableRange: r.availableRange && a(r.availableRange)
  });
  return {
    ...m,
    playhead: o(m.playhead),
    tracks: m.tracks.map((r) => ({
      ...r,
      markers: r.markers.map(i),
      clips: r.clips.map((c) => ({
        ...c,
        timelineStart: o(c.timelineStart),
        sourceRange: {
          startTime: o(c.sourceRange.startTime),
          duration: t(c.timelineStart, c.sourceRange.duration)
        },
        mediaRef: n(c.mediaRef),
        takes: c.takes.map((d) => ({ ...d, mediaRef: n(d.mediaRef) })),
        markers: c.markers.map(i),
        subtitleCues: c.subtitleCues.map((d) => ({ ...d, range: a(d.range) })),
        beatMarkers: c.beatMarkers.map((d) => ({ ...d, time: o(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function Ns(m, e, o) {
  const t = o ? m.tracks.find((a) => a.id === o) : m.tracks.find((a) => a.kind === e);
  if (o && t?.kind !== e) throw new Error("目标轨道不存在或类型不符。");
  return t;
}
function Wn(m, e) {
  try {
    if (Ns(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function qn(m, { action: e, media: o }, t) {
  const a = m.settings.fps, i = (v) => U(v, a), n = (v) => Math.round(Ke(v) * a), r = (v, M, B = 0) => v ?? (M === void 0 ? B : Math.round(M * a)), c = (v, M) => {
    const B = Ns(m, v, M);
    if (B) return { track: B, project: m };
    const D = Cs.parse({ kind: v, id: `${t}_track`, name: v === "subtitle" ? "S1 字幕" : v });
    return { track: D, project: { ...m, tracks: [...m.tracks, D] } };
  };
  if (e.type === "set_project_meta") {
    const { title: v, width: M = m.settings.width, height: B = m.settings.height, fps: D = a } = e, k = D === a ? m : ws(m, D);
    return { project: { ...k, name: v ?? m.name, settings: { ...k.settings, width: M, height: B, fps: D } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const v = e.type === "add_shot_clip" ? e : void 0, M = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = v?.trackKind ?? (M && v ? m.tracks.find(($) => $.id === M)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), D = c(B, M), k = D.track.clips.reduce(($, P) => Math.max($, n(P.timelineStart) + n(P.sourceRange.duration)), 0), R = o ? Math.floor(o.durationSeconds * a + 1e-6) : r(v?.durationFrames, v?.durationSec, 3 * a), N = se(i(0), i(Math.max(1, Math.round(R)))), u = rt.parse({
      id: t,
      name: e.title ?? v?.label ?? o?.name ?? "分镜",
      timelineStart: i(r(e.startFrame, e.startSec, k)),
      sourceRange: N,
      nodeGraphId: m.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: N,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? fs(v.transitionIn, Math.min(0.5, R / a), `${t}_in`) : void 0
    });
    return { project: Pt(D.project, D.track.id, u), primary: u };
  }
  if (e.type === "upsert_subtitle") {
    const v = c("subtitle"), M = e.subtitleId ?? `${t}_cue`, B = v.track.clips.find((O) => O.subtitleCues.some((L) => L.id === M)), D = B?.subtitleCues.find((O) => O.id === M), k = r(e.startFrame, e.startSec, n(D ? D.range.startTime : m.playhead)), R = r(e.endFrame, e.endSec, D ? k + n(D.range.duration) : k + Math.round(2 * a));
    if (R <= k) throw new Error("字幕结束时间必须晚于开始时间。");
    const N = Gi.parse({ id: M, text: e.text, range: se(i(k), i(R - k)), style: e.style ?? D?.style }), u = B ?? v.track.clips.find((O) => O.metadata?.chatSubtitleCarrier === !0), $ = u ?? rt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: se(i(0), i(R)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), P = {
      ...$,
      subtitleCues: [...$.subtitleCues.filter((O) => O.id !== M), N],
      sourceRange: { ...$.sourceRange, duration: i(Math.max(R, n($.sourceRange.duration))) }
    };
    return { project: Qt(v.project, v.track, u ? v.track.clips.map((O) => O.id === $.id ? P : O) : [...v.track.clips, P]), primary: { ...P, timelineStart: i(k) } };
  }
  if (e.type === "update_color_grade") {
    const v = m.nodeGraphs.find((P) => P.nodes.some((O) => O.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const M = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, B = M && gn(m.luts).find((P) => P.id === M || P.title === M), D = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !B && D === void 0) throw new Error("未找到调色预设。");
    const { warmth: k } = e;
    let R = e.temperature;
    R === void 0 && k !== void 0 && (R = Math.abs(k) <= 1 ? k * 100 : k);
    const N = R === void 0 ? D : Math.max(-100, Math.min(100, R)), u = v.nodes.map((P) => {
      if (P.kind === "lut_3d" && B) return { ...P, params: { ...P.params, lutId: B.id } };
      if (P.kind !== "color_grade") return P;
      const { exposure: O = P.params.exposure, contrast: L = P.params.contrast, saturation: V = P.params.saturation } = e, z = N ?? P.params.temperature;
      return { ...P, params: { ...P.params, exposure: O, contrast: L, saturation: V, temperature: z } };
    }), $ = B && u.some((P) => P.kind === "lut_3d") && !m.luts.some((P) => P.id === B.id);
    return { project: {
      ...m,
      luts: $ ? [...m.luts, B] : m.luts,
      nodeGraphs: m.nodeGraphs.map((P) => P.id === v.id ? { ...v, nodes: u } : P)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), f = m.tracks.find((v) => d ? v.id === d : p ? v.clips.some((M) => M.id === p) : v.kind === "video"), g = p ? f?.clips.find((v) => v.id === p) : f?.clips[h ?? -1];
  if (!f || !g) throw new Error("未找到目标片段。");
  if (f.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Qt(m, f, f.clips.filter((v) => v.id !== g.id)) };
  if (e.type === "split_clip") {
    const v = i(r(e.atFrame, e.atSec, n(m.playhead))), M = io(m, g.id, v), B = M.tracks.find((D) => D.id === f.id)?.clips.find((D) => n(D.timelineStart) === v.value);
    return { project: M, primary: B };
  }
  if (e.type === "move_clip") {
    const v = i(r(e.startFrame, e.startSec, n(g.timelineStart)));
    return { project: xs(m, g.id, e.targetTrackId ?? f.id, v), primary: { ...g, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = n(g.sourceRange.startTime), M = e.inFrame ?? v, B = v + n(g.sourceRange.duration), D = e.outFrame ?? r(e.durationFrames, e.durationSec, B - M) + M;
    if (D <= M) throw new Error("修剪后的片段必须大于零帧。");
    let k = m;
    return D > B && (k = Ct(k, g.id, "out", i(D - B))), M !== v && (k = Ct(k, g.id, "in", i(M - v))), D < B && (k = Ct(k, g.id, "out", i(D - B))), { project: k, primary: k.tracks.find((R) => R.id === f.id)?.clips.find((R) => R.id === g.id) };
  }
  let C;
  if (e.type === "set_transition") {
    const v = Math.min(30, Ke(g.sourceRange.duration), r(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    C = { ...g, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: fs(e.transitionType ?? e.typeName ?? "fade", v, t) };
  } else if (e.type === "apply_motion_3d") {
    const v = Ui.parse(e.preset), M = ks.parse({ ...Ja(v).defaultScene, ...e.params, presetId: v });
    C = { ...g, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const v = Ts.parse(e.preset), M = _s.parse({ ...Ms(v).defaultParams, ...e.params });
    C = { ...g, metadata: { ...g.metadata, commercialMotion: { templateId: v, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Qt(m, f, f.clips.map((v) => v.id === g.id ? C : v)), primary: C };
}
function vs(m, e, o) {
  let t = m, a;
  const i = [], n = [];
  e.forEach((p, f) => {
    try {
      const g = qn(t, p, `chat_${to(o).slice(0, 14)}_${f}`);
      if (g.project === t) return;
      t = g.project, a ??= g.primary, a && a.timelineStart.rate !== t.settings.fps && (a = { ...a, timelineStart: ro(a.timelineStart, t.settings.fps) }), n.push(p.action.type);
    } catch (g) {
      i.push(`${p.action.type}：${g instanceof Error ? g.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && t.tracks.some((p) => p.clips.some((f) => f.id === a?.id)) ? t = { ...t, selectedClipId: a.id, playhead: a.timelineStart } : t.selectedClipId && !t.tracks.some((p) => p.clips.some((f) => f.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const r = n.filter((p) => p === "add_shot_clip").length, c = n.filter((p) => p === "upsert_subtitle").length, d = n.includes("update_color_grade"), h = [r ? `+${r} 分镜` : "", c ? `+${c} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: n.length, warnings: i, summaryZh: `已同步时间轴：${h || `${n.length} 项编辑`}` };
}
const nt = (m) => m !== null && typeof m == "object" && !Array.isArray(m), it = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Jt = (m) => nt(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function Qn(m, e) {
  const o = ({ revision: t, updatedAt: a, ...i }) => i;
  return !it(o(m), o(e));
}
function Xt(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = nt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function no(m, e, o, t) {
  if (it(e, m) || it(e, o)) return o;
  if (it(o, m)) return e;
  if (t && Jt(m) && Jt(e) && Jt(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return it(ro(m, o.rate), o) ? e : o;
  if (nt(e) && nt(o) && (m === void 0 || nt(m))) {
    const a = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...a].map((i) => [i, no(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const a = Xt(m ?? []), i = Xt(e), n = Xt(o);
    if (a && i && n)
      return [.../* @__PURE__ */ new Set([...n.keys(), ...i.keys()])].map((c) => no(a.get(c), i.get(c), n.get(c), t)).filter((c) => c !== void 0);
  }
  return o;
}
function kt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Os(m, e, o, t = !1) {
  const a = e.collaborationRoom, i = o.collaborationRoom, n = m.collaborationRoom ?? (t ? void 0 : a), r = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...a?.executedActionBatchKeys ?? []])];
  if (!n && !r.length && !a?.messages.length) return m;
  const c = new Map(n?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of a?.messages ?? []) {
    const p = d.get(h.messageId), f = h.turnTrace?.actionExecution, g = p?.turnTrace?.actionExecution;
    f && (!g || !t || g.status === "proposed" && f.status !== "proposed" || g.status === "applied" && f.status === "undone") || !p && (t || h.turnTrace) || kt(h) && !kt(p) && (!t || !g) ? c.set(h.messageId, h) : p && kt(p) && !kt(h) && c.set(h.messageId, p);
  }
  return {
    ...m,
    collaborationRoom: {
      ...n ?? Pe(),
      messages: [...c.values()],
      ...r.length ? { executedActionBatchKeys: r } : {}
    }
  };
}
function $s(m, e) {
  const o = Os(e, m, e, !0);
  return Se(o).valid ? o : e;
}
function Jn(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const a = Os(no(m, e, o, t), e, o), i = t ? ws(a, a.settings.fps) : a;
    if (Se(i).valid) return i;
  } catch {
  }
  return $s(e, o);
}
function lo(m, e, o, t) {
  const a = m.tracks.find((n) => n.id === o && n.kind === e) ?? m.tracks.find((n) => n.kind === e);
  if (a) return { project: m, track: a };
  const i = Cs.parse({ id: m.tracks.some((n) => n.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function uo(m, e) {
  return m.clips.reduce((o, t) => {
    const a = Hi(se(t.timelineStart, t.sourceRange.duration));
    return Ss(a, o) > 0 ? a : o;
  }, U(0, e));
}
function Ds(m, e) {
  return U(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Xn(m, e) {
  let o = m;
  const t = m.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const r = n.kind === "audio", c = lo(o, r ? "audio" : "video", r ? "trk_a1" : "trk_v1", r ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = Ds(n.durationSeconds, t), p = se(U(0, t), h);
    o = Pt(c.project, c.track.id, rt.parse({
      id: d,
      name: n.name,
      timelineStart: uo(c.track, t),
      sourceRange: p,
      nodeGraphId: r ? void 0 : m.nodeGraphs[0]?.id,
      mediaRef: {
        uri: n.filePath,
        kind: n.kind,
        mimeType: n.mimeType,
        availableRange: p,
        metadata: { hasAudio: n.hasAudio, width: n.width, height: n.height, fps: n.fps }
      }
    })), a ??= d;
  }
  return a ? { ...o, selectedClipId: a } : o;
}
function Ls(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return Ds(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Yn(m, e, o) {
  const t = m.settings.fps, a = lo(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((c) => c.id === n)) return m;
  const r = m.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === i.clipId);
  return Pt(a.project, a.track.id, rt.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: r?.timelineStart ?? uo(a.track, t),
    sourceRange: se(U(0, t), Ls(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: n })),
    metadata: { generationTargetClipId: r?.id }
  }));
}
function er(m, e) {
  const o = m.tracks.find((C) => C.kind === "take-candidates"), t = o?.clips.find((C) => C.takes.some((v) => v.id === e)), a = t?.takes.find((C) => C.id === e);
  if (!t || !a || !o) return m;
  const { track: i, project: n } = lo(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new Ve("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const r = m.settings.fps, c = i.clips.find((C) => C.id === t.metadata?.generationTargetClipId), d = Ls(a, t.sourceRange.duration.value / r, r), h = se(
    U(0, r),
    c && Ss(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), p = {
    ...c ?? t,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? uo(i, r),
    sourceRange: h,
    nodeGraphId: c?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, f = t.takes.filter((C) => C.id !== e), g = {
    ...n,
    selectedClipId: p.id,
    tracks: n.tracks.map((C) => C.id === i.id ? { ...C, clips: c ? C.clips.map((v) => v.id === p.id ? p : v) : [...C.clips, p] } : C.id !== o.id ? C : { ...C, clips: C.clips.flatMap((v) => v.id !== t.id ? [v] : f.length ? [{ ...v, takes: f, mediaRef: f[0].mediaRef }] : []) })
  };
  return As(g, p.id, e);
}
const tr = "ovs.ae.v1";
function or(m) {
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
function sr(m, e) {
  const o = Bs.find(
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
function ir(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function ar(m) {
  const e = m.audioMixSpec ?? It(-14), o = m.voiceProfiles?.[0] ?? null;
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
function nr(m) {
  const e = m.settings.fps, o = m.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = m.avSyncAnchors ?? [], i = a.filter((c) => c.kind === "beat_cut"), n = m.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), r = a.reduce((c, d) => {
    const h = d.provenance?.measuredDriftMs ?? 0;
    return h > c ? h : c;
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
function rr(m) {
  const e = [];
  for (const o of m.tracks)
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
class cr {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new zn();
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
  aeHostDiagnostics = fn;
  aeSelectedTemplateId = Bs[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Vi(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Zi(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? co, this.connectorRegistry = o.connectorRegistry ?? Hn(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new Xa({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new vn(() => this.emit(!0));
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
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((a) => a.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return hs(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = Ze.parse(e), a = t.id !== this.history.current.id, i = o && !a;
    this.liveProjectBaseline = t, a ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : i || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(t, i, !i);
  }
  replaceProjectDocument(e, o, t = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const i = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), n = {
      ...e,
      revision: i
    };
    this.history.execute({
      label: `Sync external project revision ${i}`,
      apply: () => n
    }), this.publishedRevision = i, this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }, this.lastTimelineError = null, t && this.projectLoadEpoch++, o || this.projectChatEpoch++, this.syncChoreographerLiveState(n), this.emit();
  }
  applyLiveProjectDocument(e) {
    const o = this.getAuthoritativeProject();
    if (e.id !== o.id) return;
    const t = Ze.safeParse(e);
    if (!t.success || !Se(t.data).valid) return;
    const a = t.data, i = Jn(this.liveProjectBaseline, o, a), n = Se(i).valid ? i : $s(o, a);
    this.liveProjectBaseline = a;
    const r = Kt(o, n);
    r && this.choreographer.startChoreography(r, void 0, !1), this.replaceProjectDocument(n, !0);
  }
  needsLiveProjectSave(e) {
    return Qn(e, this.liveProjectBaseline);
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
      invariants: Se(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: hs(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: ir(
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
      audioQc: ar(e),
      syncQc: nr(e),
      botProposals: rr(e),
      activeExecutionPlan: this.activeExecutionPlan,
      lastApprovalToken: this.lastApprovalToken,
      isHumanTimelineDragging: this.humanTimelineDragging,
      bufferedExternalSyncCount: this.bufferedExternalSyncQueue.length,
      ephemeralBotPresence: this.choreographer.getPresence(),
      choreoEnteringTargets: this.choreographer.getEnteringTargets()
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Consistency, Audio, AV-Sync & Brand Replication (OVS-13/14/15/19)
  // ---------------------------------------------------------------------------
  upsertAssetReferenceAndLock(e, o) {
    const t = zi.parse(e), a = Ki.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], r = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== a.id),
      a
    ], c = ss(n, r, {
      clipId: i.selectedClipId ?? void 0
    }), d = c.valid ? is(c, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (p) => ({
        ...p,
        revision: h,
        assetReferences: n,
        consistencyLocks: r
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Ya(e), a = [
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
    const t = It(e, o), a = this.allocateNextRevision();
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
    const t = Wi.parse(e), a = qi.parse(o), i = this.getAuthoritativeProject(), n = t.fps, r = Math.max(1, Math.round(n)), c = i.nodeGraphs[0]?.id ?? null, d = Wt.find(
      (E) => E.id === t.recommendedLutId
    ), h = d && !i.luts.some((E) => E.id === d.id) ? [...i.luts, d] : [...i.luts], p = h.some(
      (E) => E.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, f = i.nodeGraphs.map((E) => ({
      ...E,
      nodes: E.nodes.map(
        (K) => K.kind === "lut_3d" ? { ...K, params: { ...K.params, lutId: p } } : K
      )
    })), g = yt[0], C = /* @__PURE__ */ new Map();
    for (const E of [...g.assets, ...i.assetReferences ?? []])
      C.set(E.id, E);
    const v = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && C.set(v, {
      id: v,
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
    for (const E of a.targetAssetIds)
      C.has(E) || C.set(E, {
        id: E,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${E})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${E}.png`],
        framingAnchor: "product_hero"
      });
    const M = [...C.values()], B = /* @__PURE__ */ new Map();
    for (const E of i.consistencyLocks ?? [])
      B.set(E.id, E);
    for (const E of a.targetAssetIds) {
      const K = `lock_brand_${E}`;
      B.set(K, {
        id: K,
        assetId: E,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && B.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const D = [...B.values()], k = as({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), R = [
      ...(i.voiceProfiles ?? []).filter((E) => E.id !== k.id),
      k
    ], N = It(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const $ = t.shots.map((E) => {
      const K = Math.max(1, Math.round(E.durationSec * r)), We = {
        id: `clip_rep_${E.shotIndex + 1}`,
        name: `${String(E.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${E.framing} (${E.cameraMotion})`,
        sourceRange: se(
          U(0, n),
          U(K, n)
        ),
        timelineStart: U(u, n),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${E.shotIndex + 1}.mov`,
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
          framing: E.framing,
          cameraMotion: E.cameraMotion,
          visualSummary: E.visualSummary,
          cutOnBeat: E.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += K, We;
    }), P = Math.max(
      r,
      u > 0 ? u : Math.round(t.durationSec * r)
    ), O = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * r)
    ), L = [];
    let V = 0;
    for (let E = 0; E < P; E += O)
      L.push({
        id: `beat_rep_${V + 1}`,
        time: U(E, n),
        strength: V % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(V / 4),
        beatIndex: V % 4,
        isDownbeat: V % 4 === 0
      }), V += 1;
    let z = 0;
    const q = t.shots.map((E) => {
      const K = Math.max(1, Math.round(E.durationSec * r)), Re = {
        id: `cue_rep_${E.shotIndex + 1}`,
        range: se(
          U(z, n),
          U(K, n)
        ),
        text: E.onScreenText ?? E.voiceoverLine ?? E.visualSummary
      };
      return z += K, Re;
    }), te = i.tracks.map((E) => {
      if (E.id === "trk_v1" && $.length > 0)
        return { ...E, clips: $ };
      if (E.kind === "audio" && E.clips.length > 0) {
        const K = E.clips[0];
        return {
          ...E,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...K,
              timelineStart: U(0, n),
              sourceRange: se(
                U(0, n),
                U(P, n)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return E.kind === "subtitle" && q.length > 0 ? {
        ...E,
        clips: [
          rt.parse({
            ...E.clips[0] ?? {
              id: `clip_captions_${E.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: U(0, n),
            sourceRange: se(
              U(0, n),
              U(P, n)
            ),
            subtitleCues: q
          })
        ]
      } : E;
    }), he = ss(M, D, {
      clipId: $[0]?.id
    }), me = he.valid ? is(he, { tier: "builtin_baseline" }) : null, Oe = this.allocateNextRevision(), A = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Oe,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: h,
      nodeGraphs: f,
      tracks: te,
      selectedClipId: $[0]?.id ?? i.selectedClipId,
      playhead: U(0, n),
      assetReferences: M,
      consistencyLocks: D,
      voiceProfiles: R,
      audioMixSpec: {
        ...N,
        ducking: {
          ...N.ducking,
          dialogueTrackIds: [...N.ducking.dialogueTrackIds],
          bgmTrackIds: [...N.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => A
    }), this.publishedRevision = Oe, this.playhead = A.playhead, this.selectedClipId = A.selectedClipId ?? null, this.lastCompiledReferencePack = me, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: me,
      shotCount: $.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = yt.find((A) => A.id === e.assetPackId) ?? yt[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, r = /* @__PURE__ */ new Map();
    for (const A of [...t.assets, ...o.assetReferences ?? []])
      r.set(A.id, A);
    const c = /* @__PURE__ */ new Map();
    for (const A of [...t.locks, ...o.consistencyLocks ?? []])
      c.set(A.id, A);
    const d = [...r.values()], h = [...c.values()], p = await this.consistencyEngine.compile({
      assets: d,
      locks: h,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), f = as({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), g = [
      ...(o.voiceProfiles ?? []).filter((A) => A.id !== f.id),
      f
    ], C = It(a, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? o.luts[0]?.id ?? null, M = v !== null ? Wt.find((A) => A.id === v) : void 0, B = M && !o.luts.some((A) => A.id === M.id) ? [...o.luts, M] : [...o.luts], D = v !== null && B.some((A) => A.id === v) ? o.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (E) => E.kind === "lut_3d" ? { ...E, params: { ...E.params, lutId: v } } : E
      )
    })) : o.nodeGraphs, k = o.settings.fps, R = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), N = ls(R, n, 48e3), u = ns({
      samples: N,
      sampleRateHz: 48e3,
      fps: k
    }), $ = o.tracks.map((A) => {
      if (A.kind !== "audio" || A.locked || A.clips.length === 0)
        return A;
      const E = A.clips[0];
      return {
        ...A,
        clips: [
          {
            ...E,
            beatMarkers: [...u.markers]
          },
          ...A.clips.slice(1)
        ]
      };
    }), P = e.creativeBrief.trim() || o.name;
    let O = {
      ...o,
      luts: B,
      nodeGraphs: D,
      tracks: $,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: g,
      audioMixSpec: {
        ...C,
        ducking: {
          ...C.ducking,
          dialogueTrackIds: [...C.ducking.dialogueTrackIds],
          bgmTrackIds: [...C.ducking.bgmTrackIds]
        }
      }
    };
    const L = O.tracks.find((A) => A.kind === "video");
    let V = 0;
    L && !L.locked && L.clips.length > 0 && (V = rs(O, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k))
    }).cuts.length, O = cs(O, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k)),
      tier: p.tier
    }));
    const z = O.tracks.find((A) => A.kind === "subtitle"), q = O.tracks.find((A) => A.kind === "audio");
    if (z && !z.locked && z.clips[0] && q?.clips[0]) {
      const A = P.split(/[.!?。\n]+/).map((K) => K.trim()).filter((K) => K.length > 0), E = en({
        scriptLines: A.length > 0 ? A : [P],
        audioDurationSec: R,
        fps: k,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: q.id,
        audioClipId: q.clips[0].id
      });
      E.ok && (O = tn(O, {
        trackId: z.id,
        clipId: z.clips[0].id,
        alignment: E
      }));
    }
    const te = this.allocateNextRevision(), he = {
      ...O,
      revision: te
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${a} LUFS)`,
      apply: () => he
    }), this.publishedRevision = te, this.lastCompiledReferencePack = p.pack;
    const me = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || n),
      snappedCuts: V,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = me, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Oe = Se(he);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: me,
      targetLufs: a,
      voiceProfileId: f.id,
      invariantsValid: Oe.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${V} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((R) => R.kind === "video"), n = o.tracks.filter((R) => R.kind === "audio"), r = n[0], c = n.find((R) => R.locked), d = n.reduce(
      (R, N) => R + N.clips.reduce((u, $) => u + $.beatMarkers.length, 0),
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
    const h = !!r?.clips.some((R) => R.beatMarkers.length > 0);
    let p = o, f = d, g = a, C = 0;
    if (!h || e.redetect) {
      const R = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), N = ls(R, a, 48e3), u = ns({
        samples: N,
        sampleRateHz: 48e3,
        fps: t
      });
      f = u.markers.length, g = Math.round(u.estimatedBpm || a), C = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map(($) => {
          if ($.kind !== "audio" || $.locked || $.clips.length === 0)
            return $;
          const P = $.clips[0];
          return {
            ...$,
            clips: [
              { ...P, beatMarkers: [...u.markers] },
              ...$.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = p.tracks.find((R) => R.kind === "video");
    let M = 0;
    v && !v.locked && v.clips.length > 0 && (M = rs(p, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = cs(p, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), D = {
      ...p,
      revision: B
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${g} BPM beats`,
      apply: () => D
    }), this.publishedRevision = B;
    const k = {
      detectedBeats: f,
      estimatedBpm: g,
      snappedCuts: M,
      elapsedMs: C,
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
    const o = this.getAuthoritativeProject(), t = at(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = yt[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], r = await this.consistencyEngine.compile({
      assets: i,
      locks: n,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = r.pack.promptConstraintBlock ? `${c}
${r.pack.promptConstraintBlock}` : c, h = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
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
      prompt: d,
      seed: r.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, f = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (g) => ({
        ...g,
        revision: f,
        assetReferences: i,
        consistencyLocks: n,
        tracks: g.tracks.map((C) => ({
          ...C,
          clips: C.clips.map(
            (v) => v.id !== t.id ? v : {
              ...v,
              takes: [...v.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = f, this.lastCompiledReferencePack = r.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: h,
      tier: r.tier,
      referencePack: r.pack,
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
    const o = Zn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Vn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[ps];
    if (t) {
      const a = t.diagnostics.hostStatus, i = t.diagnostics.platform, n = t.diagnostics.version, r = t.diagnostics.aerenderPath, c = t.diagnostics.remoteNodeHealthy, d = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof n == "string" ? n : null,
        aerenderPath: typeof r == "string" ? r : null,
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((f) => f.clips.some((g) => g.id === i))?.id ?? a.tracks.find((f) => f.kind === "video")?.id, c = await new on({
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
    for (const f of c.results) {
      const g = `take_${f.variant.id}`;
      if (h[f.variant.id] = {
        isMock: f.isMock,
        takeId: g,
        ...f.resolution ? {
          resolution: `${f.resolution.width}x${f.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: f.fallbackUsed
      }, f.variant.status === "succeeded" && i) {
        const C = sn(f, c.batch, {
          takeId: g
        });
        d.push(
          an({
            take: C,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${o.join(", ")})`,
      apply: (f) => ({
        ...f,
        revision: p,
        generationBatches: [c.batch, ...f.generationBatches],
        tracks: i && d.length > 0 ? f.tracks.map((g) => ({
          ...g,
          clips: g.clips.map(
            (C) => C.id !== i ? C : {
              ...C,
              takes: [...C.takes, ...d]
            }
          )
        })) : f.tracks
      })
    }), this.publishedRevision = p, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), c;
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
    return nn({
      template: e,
      hostDiscovery: or(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? sr(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const r = (await this.connectorRegistry.invokeWithPolicy(
        ps,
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
      const c = this.getAuthoritativeProject(), d = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: c.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: r.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = d.ok && d.applied ? 1 : 0, !d.ok || !d.applied ? (this.emit(), {
        ok: !1,
        output: r,
        roundTrip: d,
        error: d.ok ? "Round-trip proposal not applied" : d.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: r.provenance.compId,
        executionMode: r.provenance.executionMode,
        fidelity: r.provenance.fidelity,
        isMock: r.provenance.isMock,
        outputUri: r.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: r,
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
    const o = this.getAuthoritativeProject(), t = rn({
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
                aeBridgeSchemaVersion: tr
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
      if (r instanceof Ve)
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
    const o = U(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => zt(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => zt(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => zt(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => As(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Xn(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Yn(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => er(t, e));
    if (o) {
      const t = at(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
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
      (i) => io(i, e, U(a, t))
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
    let r = 0;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "video" && (r = d + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${n.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(r, 0, n), {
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
    let r = e.tracks.length;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "audio" && (r = d + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${n.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(r, 0, n), {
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
        const a = t.settings.fps, i = t.tracks.find((C) => C.id === e);
        if (!i)
          throw new Ve(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Ve(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Ve(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Ve(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let r = Math.max(0, Math.round(o.atFrame)), c = t;
        if (o.mode === "append") {
          let C = 0;
          for (const v of i.clips)
            C = Math.max(
              C,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          r = C;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((v) => {
          const M = v.timelineStart.value, B = M + v.sourceRange.duration.value;
          return M < r + n && B > r;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > r ? {
                ...M,
                timelineStart: U(
                  M.timelineStart.value + n,
                  a
                )
              } : M)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const C of c.tracks)
          for (const v of C.clips) d.add(v.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = h, f = 2;
        for (; d.has(p); )
          p = `${h}_${f}`, f += 1;
        const g = {
          id: p,
          name: o.label,
          sourceRange: se(
            U(0, a),
            U(n, a)
          ),
          timelineStart: U(r, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: se(
              U(0, a),
              U(n, a)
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
        return Pt(c, e, g);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => xs(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => Ct(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => cn(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => ln(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => dn(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => un(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = Qi.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), r = n?.nodes.find(
      (d) => d.id === o && d.kind === "color_grade"
    );
    if (!n || !r || r.kind !== "color_grade")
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
              (p) => p.id === o && p.kind === "color_grade" ? { ...p, params: a } : p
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
    const n = t ? Is.parse(t) : void 0, r = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: r,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => {
            if (h.id !== e) return h;
            const p = { ...h };
            return o === "in" ? n ? p.transitionIn = n : delete p.transitionIn : n ? p.transitionOut = n : delete p.transitionOut, p;
          })
        }))
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, o, t) {
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const n = Ts.parse(o), r = Ms(n), c = _s.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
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
          clips: n.clips.map((r) => {
            if (r.id !== e) return r;
            const c = { ...r.metadata ?? {} };
            return delete c.commercialMotion, {
              ...r,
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
    if (!this.history.current.tracks.flatMap((r) => r.clips).find((r) => r.id === e)) return !1;
    const i = ks.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (r) => ({
        ...r,
        revision: n,
        tracks: r.tracks.map((c) => ({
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
          clips: n.clips.map((r) => {
            if (r.id !== e) return r;
            const c = { ...r };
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
    if (!this.history.current.tracks.flatMap((r) => r.clips).find((r) => r.id === e)) return !1;
    const i = Ji.parse(o), n = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (r) => ({
        ...r,
        revision: n,
        tracks: r.tracks.map((c) => ({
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
          clips: n.clips.map((r) => {
            if (r.id !== e) return r;
            const c = { ...r };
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
    const n = Xi.parse(o), r = pn(n), c = Yi.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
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
          clips: n.clips.map((r) => {
            if (r.id !== e) return r;
            const c = { ...r.metadata ?? {} };
            return delete c.programmaticMotion, {
              ...r,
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
    ), n = this.history.current, r = n.nodeGraphs.find((p) => p.id === e), c = r?.nodes.find((p) => p.id === o && p.kind === "lut_3d");
    if (!r || !c || c.kind !== "lut_3d")
      return !1;
    const d = t !== null && !n.luts.some((p) => p.id === t) ? Wt.find((p) => p.id === t) : void 0;
    if (t !== null && !n.luts.some((p) => p.id === t) && !d)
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
    const i = this.history.current.nodeGraphs.find((d) => d.id === e), n = i?.nodes.find((d) => d.id === o);
    if (!i || !n)
      return !1;
    const r = t ?? !n.enabled;
    if (r === n.enabled)
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `${r ? "Enable" : "Bypass"} pass ${o}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (p) => p.id === o ? { ...p, enabled: r } : p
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
    return ao(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = bn(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), r = ao(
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
    }), this.publishedRevision = a, this.lastExportPreview = r, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${r.fileName}）。` : `Validated ${e.toUpperCase()} export (${i} · ${r.fileName}).`, this.lastTimelineError = null, this.emit(), n;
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
    const o = this.getAuthoritativeProject(), t = ea(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), r = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", c = ae[r], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: r,
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      summaryZh: i.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: i.patchId
    }, h = {
      botId: i.authorBotId,
      role: r,
      displayNameZh: c.displayNameZh,
      colorHex: c.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: n,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (f) => {
        const g = (f.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== i.patchId
        ), C = (f.botPresence ?? []).filter(
          (M) => M.botId !== h.botId
        ), v = (f.botActions ?? []).slice(-49);
        return {
          ...f,
          revision: p,
          updatedAt: n,
          pendingBotPatches: [...g, i],
          botPresence: [...C, h],
          botActions: [...v, d],
          ...f.orcaConnection ? {
            orcaConnection: {
              ...f.orcaConnection,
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
      (g) => g.patchId === e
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
      n = ta(o, i, {
        timestamp: a
      });
    } catch (g) {
      const C = g instanceof Error ? g.message : String(g);
      return this.lastTimelineError = C, this.emit(), { ok: !1, error: C };
    }
    const r = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = ae[r], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: r,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, h = this.allocateNextRevision(), p = n.pendingBotPatches ?? [], f = {
      ...n,
      revision: h,
      updatedAt: a,
      botPresence: (n.botPresence ?? []).map(
        (g) => g.botId === t.authorBotId ? {
          ...g,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : g
      ),
      botActions: [...(n.botActions ?? []).slice(-49), d],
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
      apply: () => f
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
    }, r = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (c) => ({
        ...c,
        revision: r,
        updatedAt: a,
        pendingBotPatches: [
          ...(c.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          n
        ]
      })
    }), this.publishedRevision = r, this.emit(), n;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (r) => oa.parse(r)
    ), a = o ? sa.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
  setOrcaConnection(e, o = !0) {
    const t = this.getAuthoritativeProject(), a = t.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, i = ia.parse({
      ...a,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), n = this.allocateNextRevision(), r = (c) => c.id === t.id ? { ...c, revision: n, orcaConnection: {
      ...i,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: i.lastSyncAtIso
    } } : c;
    o ? this.history.execute({ label: `更新 Orca 协同状态 (${i.liveSyncPhase})`, apply: r }) : this.history.patchSnapshots(r), this.publishedRevision = n, this.emit();
  }
  setGitHubBinding(e) {
    const o = aa.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), r = i.tracks.find((C) => C.kind === "video")?.clips ?? [], c = r[1]?.id ?? r[0]?.id ?? "clip_hero", d = r[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: ae["director-bot"].displayNameZh,
        colorHex: ae["director-bot"].colorHex,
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
        displayNameZh: ae["visual-grade-bot"].displayNameZh,
        colorHex: ae["visual-grade-bot"].colorHex,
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
        displayNameZh: ae["audio-beat-bot"].displayNameZh,
        colorHex: ae["audio-beat-bot"].colorHex,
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
        displayNameZh: ae["edit-export-bot"].displayNameZh,
        colorHex: ae["edit-export-bot"].colorHex,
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
      apply: (C) => ({
        ...C,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: f,
        updatedAt: n,
        botPresence: h,
        botActions: [...(C.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: g
      })
    }), this.publishedRevision = f, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: g.map((C) => C.patchId),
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
    const r = this.proposeBotPatch({
      schemaVersion: na,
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
    const o = Ze.parse(e);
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
    for (const g of t.pendingBotPatches ?? [])
      a.set(g.patchId, g);
    for (const g of e.pendingBotPatches ?? [])
      a.set(g.patchId, g);
    const i = /* @__PURE__ */ new Map();
    for (const g of t.botPresence ?? [])
      i.set(g.botId, g);
    for (const g of e.botPresence ?? [])
      i.set(g.botId, g);
    const n = /* @__PURE__ */ new Map();
    for (const g of t.botActions ?? [])
      n.set(g.id, g);
    for (const g of e.botActions ?? [])
      n.set(g.id, g);
    const r = new Map(
      (t.pendingTimelineProposals ?? []).map((g) => [g.proposalId, g])
    );
    for (const g of e.pendingTimelineProposals ?? [])
      r.set(g.proposalId, g);
    const c = new Map(
      (t.pendingNeedsMeCards ?? []).map((g) => [g.decisionId, g])
    );
    for (const g of e.pendingNeedsMeCards ?? [])
      c.set(g.decisionId, g);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((g) => {
      const C = t.tracks.find((B) => B.id === g.id);
      if (!C) return g;
      const v = new Set(g.clips.map((B) => B.id)), M = C.clips.filter(
        (B) => !v.has(B.id)
      );
      return M.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ...M]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, p = Ze.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: h,
      tracks: d,
      botPresence: Array.from(i.values()),
      botActions: Array.from(n.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
      pendingTimelineProposals: Array.from(r.values()),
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
      apply: () => p
    }), this.publishedRevision = h, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = p, this.projectLoadEpoch++, this.projectChatEpoch++);
    const f = Kt(t, p);
    f && this.choreographer.startChoreography(f, void 0, !1), this.syncChoreographerLiveState(p), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return ra(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = ca(o, e);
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
    }, i = la(t, {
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
    const o = da.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Jo(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = ua.parse({
      ...o.budgetGuard ?? pa,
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
    const o = this.getAuthoritativeProject(), t = ha.parse({
      ...o.modelPoolConfig ?? oo,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? oo;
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
      (i) => ma({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = ga.parse({
      ...o.autoApprovePolicy ?? fa,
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
    const o = this.getAuthoritativeProject(), t = va(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), r = Ze.parse({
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
        apply: () => r
      }), this.publishedRevision = i, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const o = this.getAuthoritativeProject(), t = Xo(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (f) => ({
            ...f,
            revision: p,
            updatedAt: a,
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
          updatedAt: a,
          pendingNeedsMeCards: (f.pendingNeedsMeCards ?? []).filter(
            (g) => g.planId !== e.plan.planId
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
    }, c = Xo(n, {
      plan: r,
      action: "approve_plan",
      timestampIso: a
    }), d = c.ok && !c.cancelled ? c.approvedPlan : r, h = c.ok && !c.cancelled ? c.approvalToken : t.approvalToken;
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
      const n = t.get(i.stepId) ?? e(i, o.find((d) => d.stepId === i.stepId));
      t.set(i.stepId, n);
      const { result: r, ledger: c } = await n;
      return c && a.set(i.stepId, c), r;
    }, a);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await ba(a, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return i;
    const n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const p of a.stepFingerprintCache ?? [])
      c.set(p.fingerprintSha256, p);
    for (const p of i.newCacheEntries)
      c.set(p.fingerprintSha256, p);
    const d = (a.pendingNeedsMeCards ?? []).filter(
      (p) => p.planId !== t.planId
    ), h = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (p) => ({
        ...p,
        revision: n,
        updatedAt: r,
        permissionMode: i.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...i.newLedgerEntries.map((f) => o?.get(f.stepId) ?? f)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            Jo(p.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: h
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
        fingerprintSha256: Vt({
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
        fingerprintSha256: Vt({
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
        fingerprintSha256: Vt({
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
    ), i = a && e.length === 1 ? ya(t, a, e[0], o) : ka(t, e, o), n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (p) => p.conflictId !== c.conflictId
      ),
      c
    ], h = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (p) => p.conflictId !== c.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (p) => ({
        ...p,
        revision: n,
        updatedAt: r,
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
    const o = this.getAuthoritativeProject(), t = Ca(o, e);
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
              (p) => p.conflictId === e.conflictId && p.status !== "resolved" ? {
                ...p,
                baseRevision: c,
                sourcePatches: p.sourcePatches.map((f) => ({
                  ...f,
                  expectedRevision: c
                })),
                candidates: p.candidates.map((f) => ({
                  ...f,
                  patchPayload: {
                    ...f.patchPayload,
                    expectedRevision: c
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
    const o = this.getAuthoritativeProject(), t = Ia(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Pe(
      e.length > 0 ? e : ze(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? Pe(
      ze(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...a,
      roomMode: o?.roomMode ?? a.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : a.linkedBotIds,
      defaultResponderBotId: e
    }, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === t.id ? {
      ...c,
      revision: n,
      updatedAt: r,
      defaultResponderBotId: e,
      linkedBotIds: i.linkedBotIds,
      collaborationRoom: {
        ...i,
        messages: c.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: c.collaborationRoom?.executedActionBatchKeys
      }
    } : c), this.publishedRevision = n, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [];
    this.discoveredBots = o;
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = { ...Pe(
      o,
      a?.messages,
      a?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: a?.executedActionBatchKeys }, { linkedBotIds: n, defaultResponderBotId: r } = i, c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((h) => h.id === t.id ? {
      ...h,
      revision: c,
      updatedAt: d,
      linkedBotIds: n,
      defaultResponderBotId: r,
      collaborationRoom: {
        ...i,
        messages: h.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: h.collaborationRoom?.executedActionBatchKeys
      }
    } : h), this.publishedRevision = c, this.emit(), i;
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const a = e.map((d) => Ne.parse(d)), i = this.getCollaborationRoom(o), n = {
      ...i,
      messages: [...i.messages, ...a]
    }, r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    if (t)
      this.history.execute({
        label: "追加协作消息",
        apply: (d) => ({
          ...d,
          revision: r,
          updatedAt: c,
          collaborationRoom: n
        })
      });
    else {
      const d = this.getAuthoritativeProject().id;
      this.history.patchSnapshots((h) => {
        if (h.id !== d) return h;
        const p = h.collaborationRoom ?? Pe(o, [], h.defaultResponderBotId);
        return {
          ...h,
          updatedAt: c,
          revision: r,
          collaborationRoom: { ...p, messages: [...p.messages, ...a] }
        };
      });
    }
    return this.publishedRevision = r, this.syncChoreographerLiveState(this.getAuthoritativeProject(), o), this.emit(), n;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = e.flatMap(({ turnTrace: k, ...R }) => {
      const N = R.senderType === "bot" ? "assistant" : R.senderType, u = R.orcaChatId ?? k?.orcaChatId, $ = u ? { orcaChatId: u } : {}, P = {
        ...u ? { orcaChatId: u } : {},
        ...k?.orcaChatEnvironment ? { orcaChatEnvironment: k.orcaChatEnvironment } : {}
      };
      if (!!(R.readOnlySideChat || k?.turnId?.startsWith("side_"))) {
        const q = Yo(N, R.content)?.content?.trim();
        if (!q) return [];
        const te = k ? {
          turnId: k.turnId,
          state: k.state,
          toolCalls: k.toolCalls,
          ...P
        } : void 0;
        return [Ne.parse({
          ...R,
          ...$,
          readOnlySideChat: !0,
          content: q,
          ...te ? { turnTrace: te } : {}
        })];
      }
      if (N === "assistant" && o?.proposeActions) {
        const z = Yo(N, R.content), q = k?.actionExecution?.pendingActions ?? z?.actions ?? [], te = k?.actionExecution?.warnings ?? z?.warnings ?? [];
        if (z && (q.length || te.length)) {
          const me = {
            batchKey: ms(R.messageId, R.messageId),
            appliedCount: 0,
            skippedCount: te.length,
            proposalCount: q.length,
            summaryZh: q.length ? "待确认提案" : "未应用时间轴动作",
            status: q.length ? "proposed" : "skipped",
            warnings: te,
            pendingActions: q
          };
          return [Ne.parse({
            ...R,
            ...$,
            roomMessageId: z.roomMessageId ?? R.roomMessageId,
            content: z.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: k?.turnId ?? R.messageId,
              state: k?.state ?? "done",
              toolCalls: k?.toolCalls ?? [],
              ...P,
              actionExecution: me
            }
          })];
        }
      }
      const L = Sa(N, R.content);
      if (!L) return [];
      const V = !!(k && (u || k.state === "working"));
      return [Ne.parse({
        ...R,
        ...$,
        ...L,
        ...V ? { turnTrace: { ...k, ...P } } : {}
      })];
    });
    if (t.length === 0) return;
    const a = ({ senderType: k, senderId: R, content: N, turnTrace: u }) => es(k, R, u?.actionExecution?.pendingActions?.length ? JSON.stringify([N, u.actionExecution.pendingActions]) : N), i = ({ senderType: k, senderId: R, content: N }) => es(k, R, N), n = ({ senderType: k, senderId: R, roomMessageId: N }) => N && `${k}:${R}:${N.toLowerCase()}`, r = this.getCollaborationRoom(), c = new Map(r.messages.map((k) => [k.messageId, k])), d = new Set(r.messages.map(({ messageId: k }) => k)), h = new Set(r.messages.map(n)), p = new Set(r.messages.map(a)), f = new Set(r.messages.map(i)), g = new Set(
      r.messages.flatMap((k) => {
        if (k.roomMessageId && !k.readOnlySideChat) return [];
        const R = [a(k)];
        return k.readOnlySideChat && R.push(i(k)), R;
      })
    ), C = /* @__PURE__ */ new Map(), v = t.filter((k) => {
      const R = c.get(k.messageId);
      if (R)
        return (R.turnTrace?.state !== k.turnTrace?.state || R.content !== k.content || R.orcaChatId !== k.orcaChatId) && C.set(k.messageId, k), !1;
      const N = n(k), u = a(k), $ = i(k);
      return d.has(k.messageId) || (N ? h.has(N) || g.has(u) || g.has($) : p.has(u) || k.readOnlySideChat && f.has($)) ? !1 : (d.add(k.messageId), h.add(N), p.add(u), f.add($), (!N || k.readOnlySideChat) && (g.add(u), k.readOnlySideChat && g.add($)), !0);
    }), M = this.getAuthoritativeProject().id, B = this.projectLoadEpoch;
    if (v.length || C.size > 0) {
      const k = this.allocateNextRevision(), R = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((N) => {
        if (N.id !== M) return N;
        const u = N.collaborationRoom ?? Pe(
          ze(N.defaultResponderBotId),
          [],
          N.defaultResponderBotId
        ), P = [...C.size > 0 ? u.messages.map((O) => C.get(O.messageId) ?? O) : u.messages, ...v].map((O) => ({
          message: O,
          timestamp: Date.parse(O.createdAtIso) || 0
        }));
        return P.sort((O, L) => O.timestamp - L.timestamp), {
          ...N,
          revision: k,
          updatedAt: R,
          collaborationRoom: { ...u, messages: P.map(({ message: O }) => O) }
        };
      }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const D = () => this.isCurrentProject(M, B) && (o.isCurrent?.() ?? !0);
    for (const { messageId: k, turnTrace: R, readOnlySideChat: N } of t) {
      if (!D()) break;
      if (N || R?.turnId?.startsWith("side_") || !R?.actionExecution?.pendingActions?.some(({ type: O }) => O === "import_local_media")) continue;
      const u = this.getCollaborationRoom(), $ = u.messages.find((O) => O.messageId === k);
      if (!$) continue;
      const P = $.turnTrace?.actionExecution;
      !P?.pendingActions?.some(({ type: O }) => O === "import_local_media") || u.executedActionBatchKeys?.includes(P.batchKey) || await this.applyChatActions($, P, P.pendingActions, void 0, o.prepareMedia, !0, D);
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: a, actions: i, warnings: n } = Pa(e.content);
    if (!i.length && !n.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const r = this.getAuthoritativeProject(), c = ms(e.turnTrace.turnId, e.messageId);
    if (this.chatBatchReceipts.get(r.id, c) || r.collaborationRoom?.executedActionBatchKeys?.includes(c)) return !0;
    const d = r.permissionMode === "plan_only", h = d ? i : i.filter((g) => g.type === "propose_ai_generation"), p = {
      batchKey: c,
      appliedCount: 0,
      skippedCount: n.length,
      proposalCount: h.length,
      summaryZh: h.length ? "待确认提案" : "未应用时间轴动作",
      status: h.length ? "proposed" : "skipped",
      warnings: n,
      pendingActions: h
    }, f = { ...e, content: a || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: p } };
    return !d || t ? this.applyChatActions(f, p, i, o, t, d) : (this.commitChatActions(r, f, p), !0);
  }
  async adoptChatActions(e, o, t) {
    const a = this.history.current, i = a.collaborationRoom?.messages.find((r) => r.messageId === e), n = i?.turnTrace?.actionExecution;
    i && n?.pendingActions && Es(n) && this.chatBatchReceipts.get(a.id, n.batchKey) !== "settled" && await this.applyChatActions(i, n, n.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, a, i, n) {
    const r = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = r.collaborationRoom?.messages.find((N) => N.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((N) => N.requestId === o);
    if (!a || !n || !d || !h || !p) return;
    const f = JSON.stringify([r.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(f)) return;
    this.chatBatchesInFlight.add(f);
    const { filePath: g, targetTrack: C, startFrame: v, startSec: M, title: B } = p, D = { type: "import_local_media", filePath: g, targetTrack: C, startFrame: v, startSec: M, title: B }, k = () => this.isCurrentChatSession(r.id, c), R = async (N, u) => {
      const $ = u ? await gs([D], i, h.batchKey) : void 0;
      if (!k()) return;
      const P = $ ? h.pendingMediaAuthorizations.filter((V) => V.requestId !== o).concat($.pending) : h.pendingMediaAuthorizations, O = [...h.pendingActions ?? [], ...$?.ready ?? []], L = O.length + (P?.length ?? 0);
      this.commitChatActions(this.getAuthoritativeProject(), d, {
        ...h,
        pendingMediaAuthorizations: P,
        pendingActions: O,
        proposalCount: L,
        status: L ? "proposed" : "skipped",
        skippedCount: h.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...h.warnings ?? [], N, ...$?.warnings ?? []])]
      });
    };
    try {
      const N = Wn(r, p);
      if (N) return await R(N);
      const u = await n({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
      if (!k()) return;
      if (!u.ok) return await R(u.error, u.refresh);
      const $ = this.getAuthoritativeProject(), P = vs($, [{ action: D, media: u.media }], o), O = Se(P.project);
      if (!P.appliedCount || !O.valid)
        return await R(P.warnings[0] ?? O.issues[0]?.message ?? "无法插入目标轨道。");
      const L = h.pendingMediaAuthorizations.filter((q) => q.requestId !== o), V = (h.pendingActions?.length ?? 0) + L.length;
      let z;
      this.commitChatActions(P.project, d, {
        ...h,
        pendingMediaAuthorizations: L,
        proposalCount: V,
        appliedCount: h.appliedCount + P.appliedCount,
        summaryZh: P.summaryZh,
        status: "applied"
      }, () => {
        const q = a({ requestId: o, authorizeDirectory: t });
        return q.ok ? !0 : (z = q, !1);
      }), z && await R(z.error, z.refresh);
    } finally {
      this.chatBatchesInFlight.delete(f);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const o = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return o !== void 0 && this.canUndoChatActions(o) && this.undo();
  }
  async applyChatActions(e, o, t, a, i, n = !1, r = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.projectChatEpoch, h = JSON.stringify([c.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(h)) return !1;
    this.chatBatchesInFlight.add(h);
    try {
      const { ready: p, pending: f, warnings: g } = await gs(t, i, o.batchKey);
      if (!r()) return !1;
      const { edits: C, warnings: v } = n ? { edits: [], warnings: [] } : await Kn(p, a);
      if (!r() || !this.isCurrentChatSession(c.id, d)) return !1;
      const M = this.getAuthoritativeProject(), B = vs(M, C, o.batchKey), D = n ? p : p.filter((N) => N.type === "propose_ai_generation"), k = [...o.pendingMediaAuthorizations ?? [], ...f], R = D.length + k.length;
      return this.commitChatActions(B.project, e, {
        ...o,
        appliedCount: o.appliedCount + B.appliedCount,
        proposalCount: R,
        pendingActions: D,
        pendingMediaAuthorizations: k,
        skippedCount: o.skippedCount + g.length + v.length + B.warnings.length,
        warnings: [...o.warnings ?? [], ...g, ...v, ...B.warnings],
        summaryZh: B.appliedCount ? B.summaryZh : R ? "待确认提案" : "未应用时间轴动作",
        status: B.appliedCount ? "applied" : R ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(h);
    }
  }
  commitChatActions(e, o, t, a) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const g = Se(e);
      g.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...g.issues.map(({ code: C, message: v }) => `${C}: ${v}`)]
      }, e = i);
    }
    const n = this.getCollaborationRoom(), r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = (g, C) => {
      if (g.id !== e.id) return g;
      const v = g.collaborationRoom ?? { ...n, messages: [] }, M = { ...o, turnTrace: { ...o.turnTrace, actionExecution: C } };
      return {
        ...g,
        revision: r,
        updatedAt: c,
        collaborationRoom: {
          ...v,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...v.executedActionBatchKeys ?? [], t.batchKey])],
          messages: v.messages.some((B) => B.messageId === o.messageId) ? v.messages.map((B) => B.messageId === o.messageId ? M : B) : [...v.messages, M]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, p = d(i, h), f = Ze.parse(d(e, t));
    if (!(a && !a())) {
      if (this.chatBatchReceipts.remember(f), this.history.patchSnapshots((g) => d(g, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => f }, p), this.publishedRevision = r, this.selectedClipId = f.selectedClipId ?? null, this.playhead = { ...f.playhead }, t.status === "applied") {
        const g = Kt(i, f);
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
    const a = this.getAuthoritativeProject(), i = a.collaborationRoom?.messages.find((p) => p.messageId === e);
    if (!i?.turnTrace) return;
    const n = {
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
    if (n.content === i.content && JSON.stringify(n.turnTrace) === JSON.stringify(i.turnTrace)) return;
    const r = Ne.parse(n), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (p) => {
      const f = p.collaborationRoom;
      return p.id !== a.id || !f?.messages.some((g) => g.messageId === e) ? p : {
        ...p,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...f, messages: f.messages.map((g) => g.messageId === e ? r : g) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(h) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: h }), this.publishedRevision = c, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : ze(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = Ps(e.content), i = so(a), n = i ? Pe() : this.getCollaborationRoom(t), r = !i && n.roomMode === "local_builtin_studio", c = Ra(n, t, {
      content: e.content,
      explicitMentions: r ? [""] : e.explicitMentions,
      attachments: e.attachments
    });
    if (!c.ok)
      return {
        ok: !1,
        statusCode: c.statusCode,
        code: c.code,
        messageZh: c.messageZh
      };
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${to(`${n.messages.length}:${e.content}:${d}`).slice(0, 10)}`, f = Ne.parse({
      messageId: p,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: r ? [] : [...c.routedToBotIds],
      sourceCarrier: h,
      createdAtIso: d
    });
    if (!i) {
      const O = r ? xa : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: O,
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
        summaryZh: O
      };
    }
    const g = c.routedToBotIds[0], v = t.find((O) => O.botId === g)?.displayName ?? "分镜导演", M = Date.now();
    let B, D = "", k = "ovs.timeline.inspect", R = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      k = "ovs_plan_execution", R = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, D = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = c.slashCommand === "/grade" ? O || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", V = this.dispatchNaturalLanguageInstruction(L);
      B = V.patch?.patchId, k = V.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", R = V.summaryZh, D = V.summaryZh;
    }
    const N = Math.max(4, Date.now() - M), u = `msg_b_${to(`${p}:${g}:${d}`).slice(0, 10)}`, $ = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, P = Ne.parse({
      messageId: u,
      senderType: "bot",
      senderId: g,
      senderName: v,
      content: c.isOfflineBuiltin ? `本地预览：${D}` : D,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: h,
      ...B ? { linkedProposalId: B } : {},
      turnTrace: {
        turnId: `turn_${u}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${v}」（默认负责人保持不变）${$ > 0 ? `，读取 ${$} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${v}」生成本地预览供你确认${$ > 0 ? `，已关联 ${$} 个本地文件` : ""}。` : `已路由至默认负责人「${v}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${u}`,
            toolName: k,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: $,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: N,
            status: "succeeded",
            outputSummary: R
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([f, P], t), {
      ok: !0,
      statusCode: 200,
      userMessage: f,
      replyMessage: P,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: D,
      ...B ? { linkedPatchId: B } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return yn(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return kn(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextUndoId?.startsWith("chat:"), a = this.history.undo();
    return a ? (this.publishedRevision = o, t ? (this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }) : this.syncSelectionAfterHistoryRestore(a), this.lastTimelineError = null, a.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(a)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextRedoId?.startsWith("chat:"), a = this.history.redo();
    return a ? (this.publishedRevision = o, t ? (this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }) : this.syncSelectionAfterHistoryRestore(a), this.lastTimelineError = null, a.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(a)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function bs(m, e) {
  let o = !0, t = !1, a;
  const i = async () => {
    if (!(!o || t || document.hidden)) {
      window.clearTimeout(a), t = !0;
      try {
        await m(() => o);
      } catch {
      } finally {
        t = !1, o && (a = window.setTimeout(i, e));
      }
    }
  };
  return i(), window.addEventListener("focus", i), document.addEventListener("visibilitychange", i), () => {
    o = !1, window.clearTimeout(a), window.removeEventListener("focus", i), document.removeEventListener("visibilitychange", i);
  };
}
async function lr(m) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = m;
  let r = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (a?.isAutomaticLiveProjectPath?.(r) && (r = null), !r && a?.bindAndWatchProjectFile && (r = await n(), !r))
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
    const c = o?.repoFullName?.trim(), d = await a.runGitHubAction({
      action: e,
      projectFilePath: r,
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
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? h.length > 0 && !h.every((f) => d.message.includes(f)) ? `${d.message}（${h.join(" · ")}）` : d.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: St(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: St(c)
    };
  }
}
const Yt = 10 * 6e4, dr = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, eo = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: _a,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function ys({
  store: m,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: r = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: f = "import-group",
  initialProvisioningMode: g = "safe_bridge_guided",
  initialExistingGroups: C,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: D,
  initialTheme: k = "dark",
  botClockNowMs: R
} = {}) {
  const N = T.useMemo(
    () => Ta(o),
    [o]
  ), u = T.useMemo(
    () => m ?? new cr(),
    [m]
  ), $ = T.useRef(null), [P, O] = T.useState(
    () => u.getSnapshot()
  ), [L, V] = T.useState(t), [z, q] = T.useState(k), [te, he] = T.useState(
    n
  ), [me, Oe] = T.useState(0), A = Cn($, {
    leftHubActive: N.embedBotChat,
    rightDrawerOpen: te
  }), [E, K] = T.useState(
    r
  ), [Re, We] = T.useState(
    c
  ), [ct, qe] = T.useState(!1), [lt, Qe] = T.useState(
    v
  ), [Rt, po] = T.useState(
    h
  ), [js, ne] = T.useState(null), [Fs, ge] = T.useState("info"), [Gs, xe] = T.useState(null), [xt, ho] = T.useState(
    p
  ), [Us, Hs] = T.useState(f), [ye, Tt] = T.useState(g), [mo, go] = T.useState(() => C ?? []), [Zs, fo] = T.useState(!1), [Vs, $e] = T.useState(!1), [_t, zs] = T.useState(null), Je = T.useRef(0), dt = (s) => {
    Je.current++, zs(s);
  }, [Ks, re] = T.useState(null), [Ws, fe] = T.useState("info"), [qs, Mt] = T.useState(!1), [Qs, At] = T.useState(!1), [Js, ce] = T.useState(null), [vo, Bt] = T.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [bo, yo] = T.useState(), De = T.useRef(), [Xs, Ys] = T.useState(
    null
  );
  T.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((l) => {
        !s && l && typeof l.healthy == "boolean" && Ys(l);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [ei, ti] = T.useState(null), [ko, Co] = T.useState({}), ve = T.useRef(/* @__PURE__ */ new Map()), ut = T.useRef(() => {
  });
  T.useEffect(() => {
    const s = ve.current;
    return () => {
      s.clear(), ve.current = /* @__PURE__ */ new Map();
    };
  }, [P.project.id, P.projectChatEpoch, u]);
  const [oi, si] = T.useState([]), [ee, pt] = T.useState(
    () => B && B.length > 0 ? B : ze(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [ii, Io] = T.useState(
    void 0
  ), [Et, So] = T.useState(
    a
  ), [Xe, ht] = T.useState(
    i
  ), [ai, ni] = T.useState(null), [ri, ci] = T.useState("otio"), [Le, li] = T.useState(!1), [le, ie] = T.useState(
    d
  ), [di, ui] = T.useState(50), [Te, be] = T.useState(null), [Ye, _e] = T.useState(null), [wt, mt] = T.useState(!1), [Nt, Po] = T.useState(!1), [Ro, xo] = T.useState(!1), [pi, Ot] = T.useState({}), [To, _o] = T.useState(), je = T.useRef(!1);
  T.useEffect(() => {
    if (Xe) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((l) => {
      s && Po(l);
    }).catch(() => {
      s && Po(!1);
    }), () => {
      s = !1;
    };
  }, [e, Xe]);
  const [hi, Mo] = T.useState(!1), [mi, H] = T.useState(null), [gi, Y] = T.useState(null), [et, Me] = T.useState(
    M
  ), [Ao, ke] = T.useState(!1), [J, Ae] = T.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [fi, vi] = T.useState(null), [bi, Fe] = T.useState(null), [yi, gt] = T.useState(!1), [ki, Be] = T.useState(
    null
  );
  T.useEffect(() => (O(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    O(s);
    const l = s.project.orcaConnection?.boundProjectPath ?? null;
    l && Ae((b) => b === l ? b : l);
  })), [u]), T.useEffect(() => {
    if (!e) return;
    let s = !0;
    const l = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), b = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && Ae(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), Fe(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), I = e.onThemeChange((y) => {
      q(y);
    });
    return e.discoverStudioBots && !B ? (ke(!0), e.discoverStudioBots({ activeProjectPath: J }).then((y) => {
      if (!s) return;
      De.current = y.groupBindingSignature;
      const x = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      Me(y), pt(x), Io(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: x.filter(ts).map((S) => S.botId)
      }, !1), u.syncDiscoveredStudioBots(x);
    }).catch(() => {
      s && Me(eo);
    }).finally(() => {
      s && ke(!1);
    })) : e.probeOrcaHost && !M && (ke(!0), e.probeOrcaHost().then((y) => {
      s && (Me(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      s && Me(eo);
    }).finally(() => {
      s && ke(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (vi(y), y.boundProjectPath && Ae(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, l(), b?.(), I();
    };
  }, [e, u, M]), T.useEffect(() => {
    if (typeof window > "u") return;
    const s = (l) => {
      const b = l.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "z" ? (l.preventDefault(), l.shiftKey ? u.redo() : u.undo()) : (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "y" && (l.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), T.useEffect(() => {
    if (typeof window > "u" || A.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', l = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', b = (S) => {
      if (!S || typeof HTMLElement > "u" || !(S instanceof HTMLElement)) return !1;
      const j = S.tagName;
      return j === "INPUT" || j === "TEXTAREA" || j === "SELECT" || S.isContentEditable ? !0 : !!S.closest?.('[contenteditable="true"]');
    }, I = (S) => {
      if (!S || typeof Element > "u" || !(S instanceof Element)) return !1;
      if (S.closest?.(s))
        return !0;
      try {
        if (S.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, y = () => {
      if (typeof document > "u") return !1;
      const S = $.current ? [$.current, document] : [document];
      for (const j of S) {
        if (j.querySelector(l))
          return !0;
        try {
          if (j.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, x = (S) => {
      S.key === "Escape" && (S.defaultPrevented || Et || Xe || Rt || xt || E || Re || ct || lt || b(S.target) || I(S.target) || typeof document < "u" && (b(document.activeElement) || I(document.activeElement)) || y() || (S.preventDefault(), A.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", x, !1), () => window.removeEventListener("keydown", x, !1);
  }, [
    A.expandedZone,
    A.restoreExpandedZone,
    Et,
    Xe,
    Rt,
    xt,
    E,
    Re,
    ct,
    lt
  ]), T.useEffect(() => {
    if (!wt) return;
    const s = P.project.settings.fps, l = In(P.project, 15), b = setInterval(() => {
      const I = u.getSnapshot().project.playhead.value, y = I + 2 >= l ? 0 : I + 2;
      u.scrubPlayhead(U(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(b);
  }, [wt, P.project.settings.fps, u]);
  const { project: w } = P, Ce = at(w), $t = Ce?.id === To?.clipId ? Ce?.takes.find((s) => s.id === To?.takeId) : void 0, Ci = Ce && $t ? { ...Ce, mediaRef: $t.mediaRef } : Ce, Bo = w.nodeGraphs.find((s) => s.id === Ce?.nodeGraphId) ?? w.nodeGraphs[0] ?? null, tt = w.pendingBotPatches ?? [], Eo = async (s) => {
    if (!(Ro || !e?.importMediaFiles)) {
      xo(!0);
      try {
        const l = await e.importMediaFiles(s);
        if (!l.length || u.getSnapshot().project.id !== w.id) return;
        if (u.importMediaFiles(l)) {
          Ot((I) => ({ ...I, ...Object.fromEntries(l.map((y) => [y.filePath, y.playbackUrl])) }));
          const b = at(u.getSnapshot().project);
          b && u.scrubPlayhead(b.timelineStart), H(`已导入 ${l.length} 个素材。`);
        }
      } catch (l) {
        Y(l instanceof Error ? l.message : "无法导入素材。");
      } finally {
        xo(!1);
      }
    }
  }, wo = (s, l) => {
    const b = s.takeCandidates ?? [];
    u.addFalTakeCandidates(b, l), Ot((I) => ({
      ...I,
      ...Object.fromEntries(b.flatMap((y) => {
        const x = s.playbackUrls?.[y.id];
        return x ? [[y.mediaRef.uri, x]] : [];
      }))
    }));
  }, Ii = async (s) => {
    if (!Nt || !e?.falRunQueue || je.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    je.current = !0;
    try {
      const l = await e.falRunQueue(s);
      return l.ok && u.getSnapshot().project.id === s.projectId && (l.ledgerEntry && u.recordExternalGenerationCost(l.ledgerEntry), wo(l, s.durationSec ?? 5)), l;
    } finally {
      je.current = !1;
    }
  }, Si = async () => {
    if (je.current) return;
    const l = u.getSnapshot().activeExecutionPlan?.steps.some((S) => S.enabledByUser && !S.cacheHit && S.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Nt || !l) {
      const S = await u.executeActivePlanDemo();
      S && H(`离线演示 · ${S.messageZh}`);
      return;
    }
    const b = w.modelPoolConfig ?? oo, I = Oa(b.customFalEndpoints).filter((S) => S.modality === "video" && b.enabledModelIds.includes(S.modelId));
    je.current = !0;
    const y = [];
    let x = "";
    try {
      H("正在生成真实候选镜头…");
      const S = await u.executeActivePlanWithFal(async (j, _) => {
        const F = I.find((de) => de.modelId === j.providerId) ?? I.find((de) => de.category === "text-to-video");
        if (!F)
          return x = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: x } };
        const Z = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), G = _?.params, W = await e.falRunQueue({
          projectId: w.id,
          clipId: j.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || j.labelZh,
          endpointIds: [F.modelId],
          durationSec: Z,
          resolution: "480p",
          confirmedMaxCostUsd: j.estimatedCostUsd,
          startImageUrl: typeof G?.startImageUrl == "string" ? G.startImageUrl : void 0,
          videoUrl: typeof G?.videoUrl == "string" ? G.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return W.ok ? y.push({ result: W, durationSec: Z }) : x = W.messageZh, {
          ledger: W.ledgerEntry,
          result: {
            ok: W.ok,
            actualCostUsd: W.settledCostUsd,
            outputUri: W.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: W.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== w.id) return;
      for (const j of y) wo(j.result, j.durationSec);
      H(x || S?.messageZh || "生成任务未完成。");
    } catch (S) {
      Y(S instanceof Error ? S.message : "无法执行生成计划。");
    } finally {
      je.current = !1;
    }
  }, Ee = w.pendingNeedsMeCards ?? [], No = w.conflictSessions ?? [], Oo = w.conflictAuditLog ?? [], ot = T.useMemo(
    () => Sn(
      w.botPresence,
      P.ephemeralBotPresence
    ),
    [w.botPresence, P.ephemeralBotPresence]
  ), Pi = w.botActions ?? [];
  T.useEffect(() => (u.setCursorsPaused(Le), () => {
    u.setCursorsPaused(!0);
  }), [u, Le]);
  const [Ri, $o] = T.useState(
    () => R ?? Date.now()
  ), Dt = R ?? Ri;
  T.useEffect(() => {
    if (R !== void 0 || Le || ot.length === 0) return;
    $o(Date.now());
    const s = setInterval(() => {
      $o(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [R, Le, ot]);
  const xi = ot.filter(
    (s) => Pn(s, Dt)
  ).length, Lt = Ye?.patch ?? (Te ? tt.find((s) => s.patchId === Te) : tt.find((s) => !!s.gradeParams)) ?? null;
  T.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Ee)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Ee]);
  const Do = T.useMemo(() => {
    const s = w.collaborationRoom ?? Pe(
      ee,
      D ?? [],
      w.defaultResponderBotId
    );
    return s.messages.length === 0 && D && D.length > 0 ? { ...s, messages: [...D] } : s;
  }, [
    w.collaborationRoom,
    w.defaultResponderBotId,
    ee,
    D
  ]), we = Do.defaultResponderBotId ?? w.defaultResponderBotId ?? ee.find((s) => s.isDefaultLead)?.botId ?? ee[0]?.botId ?? null, Ti = ee.find((s) => s.botId === we) ?? null, oe = T.useMemo(
    () => ee.filter(ts),
    [ee]
  );
  T.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, l = w.id;
    return yo(void 0), bs(async (b) => {
      const I = u.getSnapshot().projectLoadEpoch, y = De.current, x = Je.current, S = await s({ projectId: l }), j = () => b() && u.isCurrentProject(l, I) && x === Je.current;
      if (j() && !S.stale && !S.error && y === De.current) {
        De.current = S.bindingSignature, yo(S.groupTitle);
        const _ = ve.current;
        for (const F of S.messages) {
          if (F.senderType !== "bot" || !F.content.trim() || F.turnTrace && F.turnTrace.state !== "done") continue;
          const Z = F.turnTrace ? `msg_orca_${F.turnTrace.turnId}` : F.messageId, G = _.get(Z);
          !G || G.target.botId !== F.senderId || (_.delete(Z), u.updateCollaborationMessageTurnState(Z, "done", {
            recordHistory: !1,
            content: F.messageId === Z ? F.content : `「${G.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(S.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          isCurrent: () => j() && S.bindingSignature === De.current
        });
      }
    }, 3e3);
  }, [e, u, w.id, P.projectChatEpoch, _t]);
  const Lo = oe.length > 0;
  T.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Lo))
      return bs(async (l) => {
        const b = u.getSnapshot().projectLoadEpoch, I = Je.current, y = await s({ projectId: w.id });
        l() && !y.stale && I === Je.current && u.isCurrentProject(w.id, b) && u.setTeamLiveStatus(y.members);
      }, 2e3);
  }, [e, u, w.id, P.projectChatEpoch, Lo, _t]), T.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, l = ve.current;
    let b = !1, I = !1, y, x = 1 / 0;
    const S = () => !b && u.isCurrentChatSession(w.id, P.projectChatEpoch), j = async (Z, G, W = !1) => {
      if (!S()) return;
      const { turnTag: de, botName: ue } = Z.target, Q = G.status === "working";
      if (G.interimText?.trim() && (Z.interimText = G.interimText), G.status === "failed") {
        if (!W && !dr.test(G.error ?? "") && ++Z.failures < 3) return;
        Z.blocked = !0;
      } else
        Z.failures = 0, Q && (Z.expiresAt = Math.min(Z.maxWallClockAt, Date.now() + Yt));
      const Ie = G.activitySteps?.length ? G.activitySteps : void 0, He = Ie?.map((pe) => pe.kind === "tool" && pe.state === "running").lastIndexOf(!0) ?? -1, ji = G.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : He >= 0 ? `正在运行：${Ie?.[He]?.label}（第 ${He + 1} 步）` : `正在思考下一步…${Ie?.length ? `（已记录 ${Ie.length} 步）` : ""}`, Ht = `msg_orca_${de}`, ft = {
        recordHistory: !1,
        content: Q ? Z.interimText : G.status === "done" ? G.replyText || `「${ue}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : [Z.interimText, `无法获取「${ue}」的回复：${G.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Ie ? { activitySteps: Ie } : {},
          thinkingSummary: Q ? ji : void 0,
          agentStatusDetail: G.agentStatusDetail ?? (Q ? "thinking" : G.status),
          completedAtMs: Q ? void 0 : Date.now()
        },
        toolCalls: G.toolCalls.length ? G.toolCalls.map(({ name: pe, state: vt }, Zt) => ({
          callId: `${de}_${Zt}`,
          toolName: pe,
          argsPreview: "",
          outputSummary: vt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(vt) ? "failed" : /done|success|complete|finish/i.test(vt) ? "succeeded" : Q ? "running" : "interrupted"
        })) : void 0
      };
      if (G.status === "done") {
        const pe = u.getCollaborationRoom().messages.find((Zt) => Zt.messageId === Ht);
        (!pe?.turnTrace || await u.receiveChatActionReply({
          ...pe,
          content: ft.content ?? pe.content,
          turnTrace: { ...pe.turnTrace, ...ft.trace, state: "done", toolCalls: ft.toolCalls ?? pe.turnTrace.toolCalls }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && S() && l.delete(Ht);
      } else u.updateCollaborationMessageTurnState(Ht, Q ? "working" : "blocked", ft);
    }, _ = (Z) => {
      if (!S() || I || ![...l.values()].some((W) => !W.blocked)) return;
      const G = Date.now() + Z;
      G >= x || (clearTimeout(y), x = G, y = setTimeout(() => {
        x = 1 / 0, F();
      }, Z));
    }, F = async () => {
      if (!(I || !S())) {
        I = !0;
        try {
          const Z = [...l.values()].filter((W) => W.blocked ? !1 : Date.now() < W.expiresAt ? !0 : (j(W, { ...W.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }, !0), !1)), G = (W) => l.has(`msg_orca_${W.turnTag}`);
          for (let W = 0; W < Z.length && S(); W += 5) {
            const de = Z.slice(W, W + 5).filter(({ target: Q }) => G(Q));
            if (!de.length) continue;
            const ue = await s.call(e, { targets: de.map(({ target: Q }) => Q) }).catch((Q) => ({
              ok: !1,
              error: Q instanceof Error ? Q.message : String(Q)
            }));
            if (!S()) return;
            for (const Q of de) {
              if (!G(Q.target)) continue;
              const Ie = ue.ok ? ue.replies.find((He) => He.requestId === Q.target.requestId && He.botId === Q.target.botId) : void 0;
              await j(
                Q,
                Ie ?? {
                  ...Q.target,
                  status: "failed",
                  toolCalls: [],
                  error: ue.ok ? "Orca 未返回对应回执。" : ue.error
                },
                !ue.ok && "stale" in ue && ue.stale
              );
            }
          }
        } finally {
          I = !1, _(1e3);
        }
      }
    };
    return ut.current = _, _(500), () => {
      b = !0, clearTimeout(y), ut.current = () => {
      };
    };
  }, [e, w.id, P.projectChatEpoch, u]);
  const _i = T.useMemo(
    () => Ma({
      roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!et?.runtimeReachable,
      linkedBotCount: oe.length
    }),
    [oe.length, et?.runtimeReachable]
  );
  T.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: J,
      activeProjectRevision: w.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: we,
      linkedStudioBots: oe.map((s) => s.botId),
      permissionMode: w.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Ee.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    J,
    w.revision,
    o,
    we,
    oe,
    w.permissionMode,
    Ee
  ]);
  const Ge = () => {
    if (e?.discoverStudioBots) {
      ke(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: J
      }).then((s) => {
        De.current = s.groupBindingSignature;
        const l = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Me(s), pt(l), Io(s?.probeDurationMs), u.syncDiscoveredStudioBots(l), ne(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ke(!1);
      });
      return;
    }
    Gt();
  }, Mi = (s, l, b) => {
    const y = ee.find((x) => x.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: J,
        action: l,
        attachVideoStudioMcp: b
      }).then((x) => {
        xe(null), ge(x.ok ? "success" : "error"), ne(x.messageZh), x.ok && Ge();
      });
      return;
    }
    pt(
      (x) => x.map((S) => {
        if (S.botId !== s) return S;
        const j = l === "bind", _ = j && (S.signals.hasVideoStudioMcp || !!b);
        return {
          ...S,
          linkState: j ? _ ? "linked_ready" : "needs_mcp_setup" : S.signals.hasVideoStudioMcp || S.signals.installedOvsSkills.length > 0 || S.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...S.signals,
            hasVideoStudioMcp: _,
            explicitProjectBinding: j
          }
        };
      })
    ), xe(null), ge("success"), ne(
      l === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, jo = () => {
    const s = ee.filter(
      (x) => x.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const l = s.filter((x) => x.linkState !== "unrelated_hidden"), b = s.filter((x) => x.linkState === "unrelated_hidden"), I = (x) => ({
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
    return l.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ye,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: l.map(I)
    }), b.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ye,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(I)
    }), y;
  }, Fo = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      fo(!0), ce(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ye),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, l]) => {
        Tt(s), go(
          l.length > 0 ? l : jo()
        );
      }).catch((s) => {
        ce(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        fo(!1);
      });
      return;
    }
    C || go(jo());
  }, jt = (s) => {
    Hs(s), ce(null), re(null), ho(!0), Fo();
  }, Ai = (s) => {
    if (ce(null), e?.importOrcaGroupToProject) {
      $e(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: J
      }).then((_) => {
        dt(_), Bt(_.groupName), fe("success"), re(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && u.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), Ge();
      }).catch((_) => {
        ce(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        $e(!1);
      });
      return;
    }
    const l = mo.find((_) => _.groupId === s.groupId), b = [
      ...l?.members ?? [],
      ...ee.filter((_) => _.origin === "orca_real_bot").map((_) => ({
        botId: _.botId,
        displayName: _.displayName,
        agent: _.agent,
        specialtySummary: _.specialtySummary,
        hasVideoStudioMcp: _.signals.hasVideoStudioMcp,
        installedOvsSkills: [..._.signals.installedOvsSkills],
        soulCapabilityTag: _.signals.soulCapabilityTag,
        paused: _.paused,
        linkState: _.linkState,
        ..._.hostLabel !== void 0 ? { hostLabel: _.hostLabel } : {},
        ..._.isRemoteHost !== void 0 ? { isRemoteHost: _.isRemoteHost } : {},
        ..._.server !== void 0 ? { server: _.server } : {}
      }))
    ], I = new Map(b.map((_) => [_.botId, _])), y = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((_) => I.get(_)).filter((_) => !!_) : l?.members ?? [];
    if (y.length === 0) {
      ce("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const x = y.find((_) => _.botId === s.defaultResponderBotId) ?? y[0], S = s.groupName ?? l?.name ?? "Orca 协作群", j = y.map((_) => _.displayName);
    Bt(S), x && u.setDefaultResponderBotId(x.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((_) => _.botId)
    }), dt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ye,
      groupName: S,
      linkedBotIds: y.map((_) => _.botId),
      defaultResponderBotId: x?.botId ?? null,
      memberStatuses: y.map((_, F) => ({
        roleKey: `group-member-${F + 1}`,
        requestedName: _.displayName,
        displayName: _.displayName,
        botId: _.botId,
        state: _.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: _.botId === x?.botId,
        hasVideoStudioMcp: _.hasVideoStudioMcp
      })),
      ...ye === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: os(
          S,
          j,
          J
        )
      } : {},
      messageZh: `已接入团队「${S}」（共 ${y.length} 位成员：${j.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    }), fe("success"), re(
      `已接入团队「${S}」（共 ${y.length} 位成员：${j.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    );
  }, Go = async (s) => {
    dt(s), Tt(s.modeUsed), Bt(s.groupName);
    const l = s.linkedBotIds.length, b = s.memberStatuses.length > 0 && l === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || b) {
      Mt(!1), fe("success"), re(
        s.messageZh ?? `团队「${s.groupName}」全部 ${l} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Ge();
      return;
    }
    const I = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await Ue(I) : !1) ? (Mt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (fe("info"), re(
      s.targetHintZh ?? s.messageZh ?? bt
    )) : (fe("warning"), re(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (fe("info"), re(
      s.targetHintZh ?? s.messageZh ?? bt
    ))) : (Mt(!0), fe("warning"), re(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Ge();
  }, Bi = (s) => {
    if (ce(null), e?.provisionTeamFromTemplate) {
      $e(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: J
      }).then((F) => Go(F)).catch((F) => {
        ce(
          F instanceof Error ? F.message : "生成建队指令失败"
        );
      }).finally(() => {
        $e(!1);
      });
      return;
    }
    const l = Ea(s.templateId);
    if (!l) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? l.members.filter((F) => s.selectedRoleKeys.includes(F.roleKey)) : l.members, I = s.groupName?.trim() || l.defaultGroupName, y = b.map((F, Z) => {
      const G = s.memberNameOverrides?.[F.roleKey]?.trim() || F.defaultName;
      return {
        roleKey: F.roleKey,
        requestedName: G,
        displayName: G,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? F.roleKey === s.defaultLeadRoleKey : Z === 0,
        hasVideoStudioMcp: !1
      };
    }), x = b.map((F, Z) => ({
      name: s.memberNameOverrides?.[F.roleKey]?.trim() || F.defaultName,
      purpose: F.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? F.roleKey === s.defaultLeadRoleKey : Z === 0
    })), S = wa({
      groupName: I,
      members: x,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), j = x.map(
      (F) => Na({
        name: F.name,
        purpose: F.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), _ = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: S,
      targetHintZh: bt,
      offerCommands: j,
      modeUsed: ye,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...ye === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: os(
          I,
          y.map((F) => F.displayName),
          J
        )
      } : {},
      messageZh: bt
    };
    Go(_);
  }, Ei = (s) => {
    if (ce(null), e?.refreshTemplateProvisioningStatus) {
      $e(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: J
      }).then((l) => {
        dt(l), Tt(l.modeUsed);
        const b = l.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        fe(b > 0 ? "success" : "info"), re(
          l.messageZh ?? `已刷新：当前已就绪 ${b} / ${l.memberStatuses.length}。`
        ), l.linkedBotIds.length > 0 && Ge();
      }).catch((l) => {
        ce(
          l instanceof Error ? l.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        $e(!1);
      });
      return;
    }
    fe("info"), re(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, wi = (s, l) => {
    const b = async (I) => {
      if (!I.ok) {
        xe(I.botPromptText || null), ge("error"), ne(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        At(!1), xe(null), ge("success"), ne(I.messageZh);
        return;
      }
      if (xe(I.botPromptText), !await Ue(I.botPromptText)) {
        At(!0), ge("warning"), ne(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (At(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ge("warning"), ne(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ge("info"), ne(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: l }).then((I) => b(I)).catch((I) => {
        xe(null), ge("error"), ne(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = Aa({ name: s, purpose: l }), y = Ba(s);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: y,
        messageZh: y
      });
    } catch (I) {
      xe(null), ge("error"), ne(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Uo = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: oe.map((b) => b.botId)
    }), pt(
      (b) => b.map((I) => ({ ...I, isDefaultLead: I.botId === s }))
    );
    const l = ee.find((b) => b.botId === s);
    H(
      `已将「${l?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Ft = async (s) => {
    let l = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        l = (await e.continueInOrca({
          projectPath: J ?? w.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        l = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      l = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return ti(l), l;
  }, Ho = async (s, l) => {
    const b = ve.current, I = () => ve.current === b && u.isCurrentChatSession(w.id, P.projectChatEpoch);
    if (!I()) return;
    Co(({ [s]: x, ...S }) => S);
    let y;
    try {
      const x = w.tracks.flatMap((j) => j.clips), S = await e?.sendRoomMessage?.({
        ...l,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: w.name.slice(0, 256),
          width: w.settings.width,
          height: w.settings.height,
          fps: w.settings.fps,
          clipCount: x.length,
          durationSec: x.reduce((j, _) => Math.max(
            j,
            Ke(_.timelineStart) + Ke(_.sourceRange.duration)
          ), 0),
          defaultResponderBotId: we ?? void 0,
          liveProject: w
        }
      });
      if (!I()) return;
      if (S?.dispatchedTargets?.length) {
        const j = Date.now();
        for (const _ of S.dispatchedTargets)
          b.set(`msg_orca_${_.turnTag}`, {
            target: _,
            expiresAt: j + Yt,
            maxWallClockAt: j + 60 * 6e4,
            failures: 0,
            blocked: !1
          });
        u.appendCollaborationMessages(S.dispatchedTargets.map((_) => ({
          messageId: `msg_orca_${_.turnTag}`,
          senderType: "bot",
          senderId: _.botId,
          senderName: _.botName,
          content: `已发送给「${_.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [_.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: _.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: _.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: _.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), ee, !1), ut.current(500);
      }
      S?.failedTargets?.length ? y = { error: S.error || S.messageZh, botIds: S.failedTargets.map(({ botId: j }) => j) } : !S?.ok || !S.messageId ? y = { error: S?.error ?? S?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : S.dispatchedTargets?.length || (y = { messageId: S.messageId });
    } catch (x) {
      y = { error: x instanceof Error ? x.message : String(x), botIds: l.explicitMentions };
    }
    if (y && I()) {
      const x = y;
      Co((S) => ({ ...S, [s]: x }));
    }
  }, Zo = async (s) => {
    Y(null);
    const l = Ps(s.content);
    if (l === "/handoff-orca") {
      await Ft();
      return;
    }
    if (!so(l) && oe.length > 0) {
      const I = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: I,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], ee, !1), await Ho(I, s);
      return;
    }
    const b = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      ze(we)
    );
    if (!b.ok) {
      Y(b.messageZh);
      return;
    }
    so(l) && H(b.summaryZh), b.linkedPatchId && be(b.linkedPatchId);
  }, Gt = () => {
    if (!e?.probeOrcaHost) {
      Me(eo);
      return;
    }
    ke(!0), e.probeOrcaHost().then((s) => {
      Me(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ke(!1);
    });
  }, Ni = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Gt();
    });
  }, Ut = async () => {
    const s = J ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const l = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return l.ok && l.filePath ? (Ae(l.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: l.filePath,
        liveSyncPhase: "watching"
      }), Fe(`已绑定 Live Sync：${l.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(l.filePath).then((b) => {
        u.setGitHubBinding(b);
      }).catch(() => {
      }), l.filePath) : null;
    }
    return s;
  }, Oi = async () => {
    gt(!0), Be(null);
    try {
      const s = await Ut();
      if (!s)
        return Be(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const l = s.split(/[/\\]/).pop() ?? s;
      return Be(
        `已保存到独立工程目录（${l}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Be(St(s)), null;
    } finally {
      gt(!1);
    }
  }, Vo = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), Ae(s.filePath), Fe(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((l) => {
        u.setGitHubBinding(l);
      }));
    });
  }, zo = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, J, s).then((l) => {
      l.ok && l.filePath && (l.filePath !== J && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: l.filePath, liveSyncPhase: "watching" }), Ae(l.filePath), Fe(`已保存：${l.filePath.split(/[/\\]/).pop()}`));
    });
  }, $i = (s) => {
    Mo(!0), Y(null), u.runFourBotDemoPipeline({ templateId: s }).then((l) => {
      const b = (/* @__PURE__ */ new Date()).toISOString(), I = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: ae["director-bot"].displayNameZh,
        content: l.messageZh,
        mentions: [],
        routedToBotIds: [...l.activeBotRoles],
        sourceCarrier: o,
        ...l.patchIds[0] ? { linkedProposalId: l.patchIds[0] } : {},
        createdAtIso: b
      };
      u.appendCollaborationMessages([I], ee), H(
        `${l.messageZh}（耗时 ${(l.elapsedMs / 1e3).toFixed(2)}s）`
      ), l.patchIds[0] && be(l.patchIds[0]);
    }).finally(() => {
      Mo(!1);
    });
  }, Di = (s, l) => {
    gt(!0), Be(null), lr({
      action: s,
      options: l,
      store: u,
      hostAdapter: e,
      boundProjectPath: J,
      bindProject: Ut
    }).then((b) => {
      Be(b.statusMessage);
    }).catch((b) => {
      Be(St(b));
    }).finally(() => {
      gt(!1);
    });
  }, Ko = (s) => {
    Y(null);
    const l = u.acceptBotPatch(s);
    if (!l.ok) {
      Y(l.error ?? "采纳提案失败");
      return;
    }
    Te === s && be(null), H("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, st = (s, l, b) => {
    if (Y(null), l.actionType === "apply_conflict_candidate" && s.conflictId) {
      const I = typeof l.payload?.candidateId == "string" ? l.payload.candidateId : void 0, y = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: I
      });
      y.ok ? (_e(null), H(
        `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : Y(y.messageZh);
      return;
    }
    if (l.actionType === "approve_plan" || l.actionType === "downgrade_local" || l.actionType === "raise_cap" || l.actionType === "cancel") {
      const I = typeof l.payload?.timelineProposalId == "string" ? l.payload.timelineProposalId : null;
      if (I) {
        if (l.actionType === "cancel")
          u.rejectTimelineEditProposal(I), H("已取消本次时间线提案，原镜头保持不变。");
        else if (l.actionType === "approve_plan") {
          const x = u.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          x.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Y(x.messageZh);
        } else {
          const x = u.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          x.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Y(x.messageZh);
        }
        return;
      }
      const y = u.getSnapshot().activeExecutionPlan;
      if (y && (!s.planId || y.planId === s.planId)) {
        const x = typeof l.payload?.runCostCapUsd == "number" ? l.payload.runCostCapUsd : void 0, S = u.approveExecutionPlan({
          plan: y,
          action: l.actionType,
          ...b ? { stepOverrides: b } : {},
          ...x !== void 0 ? { raisedRunCostCapUsd: x } : {}
        });
        if (!S.ok) {
          Y(S.messageZh);
          return;
        }
        if (S.cancelled) {
          H(S.messageZh);
          return;
        }
        Si();
        return;
      }
      if (l.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), H("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), H("已按你的选择处理待决策项。");
    }
  }, Wo = (s, l) => {
    const b = l.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const y = s.options.find((x) => x.actionType === "downgrade_local");
      if (y) {
        st(s, y);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const y = s.options.find((x) => x.actionType === "cancel");
      if (y) {
        st(s, y);
        return;
      }
    }
    const I = s.options.find((y) => y.recommended) ?? s.options[0];
    I && (st(s, I), H(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, qo = (s) => {
    const l = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!l.ok) {
      Y(l.messageZh);
      return;
    }
    Y(null), H(
      `已一键撤销合并（耗时 ${l.elapsedMs}ms），原有时间线与 ${l.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Li = async (s, l) => {
    let b = l?.overlayAssets;
    if (s === "local-render" && !b && e?.captureOverlayAssets) {
      const y = u.getSnapshot().project, x = u.exportProvider.createDefaultLocalRenderSpec(y, l?.localRender);
      b = await e.captureOverlayAssets(y, x, {
        outputDir: l?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(s, { ...l, overlayAssets: b });
    const I = u.getSnapshot().lastExportPreview;
    if (e && I) {
      const y = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${I.fileName}.txt` : I.fileName,
        mimeType: I.mimeType,
        ...y ? { bytes: y.encode(I.content) } : {}
      });
    }
  }, Ue = async (s) => {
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
      const l = document.createElement("textarea");
      l.value = s, l.setAttribute("readonly", ""), l.style.position = "fixed", l.style.top = "-9999px", l.style.left = "-9999px", l.style.opacity = "0", document.body.appendChild(l);
      try {
        if (l.focus(), l.select(), l.setSelectionRange(0, s.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        l.parentNode && l.parentNode.removeChild(l);
      }
    }
    return !1;
  };
  return /* @__PURE__ */ X.jsxs(
    "div",
    {
      ref: $,
      className: `workbench-root aio-workbench-root ${N.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: A.layoutStyle,
      "data-theme": z,
      "data-locale": L,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(N.embedBotChat),
      "data-resizing": String(A.isResizing),
      "data-expanded-zone": A.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ X.jsx(
          Rn,
          {
            projectName: w.name,
            locale: L,
            carrierMode: o,
            linkedGroupLabel: vo ?? (oe.length > 0 ? `Orca 协作群 · ${oe.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Ti?.displayName ?? null,
            splitCompareOpen: le,
            pluginProposalsOpen: lt,
            orcaConnection: w.orcaConnection,
            orcaHostProbe: et,
            activeBotCount: xi,
            pendingProposalCount: tt.length,
            pendingNeedsMeCount: Ee.length,
            githubBinding: w.githubBinding,
            orcaPopoverOpen: E,
            githubPopoverOpen: Re,
            systemPopoverOpen: ct,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              qe(!1), Qe(!1), K((s) => !s);
            },
            onToggleGitHubPopover: () => {
              qe(!1), Qe(!1), We((s) => !s);
            },
            onToggleSplitCompare: () => ie((s) => !s),
            onTogglePluginProposals: () => {
              qe(!1), Qe((s) => !s);
            },
            onOpenExportModal: () => {
              ci("otio"), So(!0);
            },
            onToggleLocale: () => V((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              K(!1), We(!1), Qe(!1), qe((s) => !s);
            }
          }
        ),
        !N.embedBotChat && /* @__PURE__ */ X.jsx(
          En,
          {
            open: lt,
            locale: L,
            pendingPatches: tt,
            pendingNeedsMeCards: Ee,
            activeExecutionPlan: P.activeExecutionPlan,
            conflictSessions: No,
            autoApprovePolicy: w.autoApprovePolicy,
            conflictAuditLog: Oo,
            rolledBackAuditIds: w.rolledBackAuditIds ?? [],
            activeComparePatchId: le ? Lt?.patchId ?? null : null,
            activeCompareCandidateId: le ? Ye?.candidateId ?? null : null,
            onClose: () => Qe(!1),
            onAcceptPatch: Ko,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), Te === s && be(null);
            },
            onToggleComparePatch: (s) => {
              _e(null), le && Te === s ? ie(!1) : (be(s), ie(!0));
            },
            onSelectNeedsMeOption: st,
            onFreeformNeedsMeReply: Wo,
            onToggleSplitCompareCandidate: (s, l) => {
              le && Ye?.candidateId === s ? (ie(!1), _e(null)) : (be(null), _e({ candidateId: s, patch: l }), ie(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: qo
          }
        ),
        /* @__PURE__ */ X.jsx(
          wn,
          {
            open: E,
            locale: L,
            projectName: w.name,
            orcaHostProbe: et,
            orcaConnection: w.orcaConnection,
            orcaGroupTitle: bo,
            discoveredBots: ee,
            boundProjectPath: J,
            probing: Ao,
            onClose: () => K(!1),
            onRecheckHost: Gt,
            onOpenOrcaApp: Ft,
            onImportTeam: () => {
              K(!1), jt("import-group");
            },
            onBindAndWatchProject: Ut,
            onCopyText: Ue
          }
        ),
        /* @__PURE__ */ X.jsx(
          Nn,
          {
            open: Re,
            locale: L,
            githubBinding: w.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(J) ? null : J,
            busy: yi,
            statusMessage: ki,
            onClose: () => We(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Oi : void 0,
            onRunAction: Di
          }
        ),
        /* @__PURE__ */ X.jsx(
          On,
          {
            open: ct,
            locale: L,
            revision: w.revision,
            invariantsValid: P.invariants.valid,
            boundProjectPath: J,
            diagnostics: fi,
            statusNote: bi,
            onClose: () => qe(!1),
            onOpenProjectFile: e?.openProjectFile ? Vo : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                mt(!1), _o(void 0), Ot({}), ie(!1), H(null), Y(null), Ae(s.orcaConnection?.boundProjectPath ?? null), Fe("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                Fe(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => zo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => zo(!0) : void 0,
            onOpenModelSettings: () => ht(!0)
          }
        ),
        /* @__PURE__ */ X.jsxs(
          "div",
          {
            className: `aio-main-stage ${N.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              N.embedBotChat && /* @__PURE__ */ X.jsx(
                xn,
                {
                  canUndoChatActions: (s) => u.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    u.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    u.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, l, b) => {
                    u.confirmChatMedia(
                      s,
                      l,
                      b,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  teamLiveStatus: P.teamLiveStatus,
                  locale: L,
                  demoBusy: hi,
                  demoStatusMessage: mi,
                  pendingPatches: tt,
                  takeProposals: P.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: le ? Lt?.patchId ?? null : null,
                  activeCompareCandidateId: le ? Ye?.candidateId ?? null : null,
                  guardrailMessage: gi,
                  permissionMode: w.permissionMode,
                  budgetGuard: w.budgetGuard,
                  costLedger: w.costLedger,
                  activeExecutionPlan: P.activeExecutionPlan,
                  pendingNeedsMeCards: Ee,
                  conflictSessions: No,
                  autoApprovePolicy: w.autoApprovePolicy,
                  conflictAuditLog: Oo,
                  rolledBackAuditIds: w.rolledBackAuditIds,
                  roomTitle: vo,
                  orcaGroupTitle: bo,
                  roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!et?.runtimeReachable,
                  discoveredBots: ee,
                  defaultResponderBotId: we,
                  roomMessages: Do.messages,
                  harnessManifest: _i,
                  continueInOrcaNote: ei,
                  orcaDispatchFeedback: ko,
                  queuedFollowUps: oi,
                  nativeFollowUp: oe.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Uo,
                  onOpenManageBotsDrawer: () => po(!0),
                  onOpenImportOrcaGroupWizard: () => jt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => jt("create-template"),
                  onContinueInOrca: Ft,
                  canRetryOrcaReply: (s) => !!ve.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const l = ve.current.get(s);
                    if (!l?.blocked) return;
                    l.blocked = !1, l.failures = 0;
                    const b = Date.now();
                    l.expiresAt = b + Yt, l.maxWallClockAt = Math.max(l.maxWallClockAt, b + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: l.interimText ?? `正在重新获取「${l.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), ut.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const l = ko[s.messageId];
                    l && "error" in l && Ho(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: l.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Zo,
                  onInterruptTurn: (s) => {
                    const l = ve.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !l }), H(l ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    si((l) => [...l, s]), H(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: $i,
                  onSendInstruction: (s) => void Zo({ content: s }),
                  onAcceptPatch: Ko,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), Te === s && be(null);
                  },
                  onToggleComparePatch: (s) => {
                    _e(null), le && Te === s ? ie(!1) : (be(s), ie(!0));
                  },
                  onPromoteTakeProposal: (s, l) => {
                    u.promoteTake(s, l);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), H({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, l) => {
                    const b = w.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(b, l);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: l,
                      cycleCostCapUsd: I
                    }), H(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${l.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    Y(null);
                    const s = u.runDemoCostApprovalScenario();
                    H(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    Y(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    H(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    Y(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && H(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: st,
                  onFreeformNeedsMeReply: Wo,
                  onToggleSplitCompareCandidate: (s, l) => {
                    le && Ye?.candidateId === s ? (ie(!1), _e(null)) : (be(null), _e({ candidateId: s, patch: l }), ie(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: qo,
                  shotRoutingPreview: ai,
                  onOpenModelSettings: () => ht(!0),
                  onTriggerShotRoutingPreview: () => {
                    Y(null);
                    const s = u.previewShotModelRouting(!0);
                    ni(s);
                    const l = s.filter(
                      (I) => I.chosenChannel === "local_motion_graphic_ae"
                    ).length, b = s.reduce(
                      (I, y) => I + y.estimatedCostUsd,
                      0
                    );
                    H(
                      `智能选模完成：${l} 个镜头使用本地动效 $0.00，${s.length - l} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${s.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              N.embedBotChat && A.expandedZone === "none" && /* @__PURE__ */ X.jsx(
                qt,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: L === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: A.leftHubWidth,
                  min: A.bounds.leftMin,
                  max: A.bounds.leftMax,
                  onResizeStart: () => A.setIsResizing(!0),
                  onResize: A.setLeftHubWidth,
                  onResizeEnd: () => A.setIsResizing(!1),
                  onReset: A.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ X.jsx(
                Tn,
                {
                  locale: L,
                  embedBotChat: N.embedBotChat,
                  project: w,
                  activeClip: Ci,
                  auditioning: !!$t,
                  activeGraph: Bo,
                  playbackUrls: pi,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: J,
                  luts: w.luts,
                  playhead: w.playhead,
                  isPlaying: wt,
                  canUndo: P.canUndo,
                  canRedo: P.canRedo,
                  cursorsHidden: Le,
                  splitCompareOpen: le,
                  splitPositionPct: di,
                  comparePatch: Lt,
                  isExpanded: A.expandedZone === "preview",
                  onToggleExpand: A.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Eo(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Vo : void 0,
                  onGenerateFirstShot: () => {
                    A.restoreExpandedZone(), he(!0), Oe((s) => s + 1);
                  },
                  onTogglePlay: () => mt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => li((s) => !s),
                  onToggleSplitCompare: () => ie((s) => !s),
                  onChangeSplitPosition: ui
                }
              ),
              te && A.expandedZone === "none" && /* @__PURE__ */ X.jsx(
                qt,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: L === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: A.rightDrawerWidth,
                  min: A.bounds.rightMin,
                  max: A.bounds.rightMax,
                  onResizeStart: () => A.setIsResizing(!0),
                  onResize: A.setRightDrawerWidth,
                  onResizeEnd: () => A.setIsResizing(!1),
                  onReset: A.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ X.jsx(
                _n,
                {
                  generationCard: /* @__PURE__ */ X.jsx(
                    Mn,
                    {
                      project: w,
                      clip: Ce,
                      focusPrompt: me,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Nt,
                      quote: e?.falQuote,
                      run: Ii,
                      adopt: (s) => {
                        const l = u.adoptFalTake(s);
                        return l && mt(!1), l;
                      },
                      audition: (s, l) => {
                        mt(!1), _o({ clipId: s, takeId: l }), u.selectClip(s);
                        const b = at(u.getSnapshot().project);
                        b && u.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => ht(!0)
                    }
                  ),
                  locale: L,
                  connectedMemberCount: oe.filter((s) => !s.paused).length,
                  open: te,
                  project: w,
                  activeClip: Ce,
                  activeGraph: Bo,
                  luts: w.luts,
                  onToggleOpen: () => he((s) => !s),
                  onUpdateColorGrade: (s, l, b) => u.updateColorGrade(s, l, b),
                  onUpdateLut3d: (s, l, b, I) => u.updateLut3d(s, l, b, I),
                  onUpdateAudioMix: (s, l, b) => {
                    const I = w.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: l,
                        attenuationDb: b,
                        bgmTrackIds: I
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, l) => {
                    u.renderAeMotionLayer(s, l);
                  },
                  onSetClipTransition: (s, l, b) => {
                    u.setClipTransition(s, l, b);
                  },
                  onApplyCommercialMotion: (s, l, b) => {
                    u.applyCommercialMotionTemplate(s, l, b);
                  },
                  onClearCommercialMotion: (s) => {
                    u.clearCommercialMotionTemplate(s);
                  },
                  onApplyMotion3D: (s, l) => {
                    u.applyMotion3DScene(s, l);
                  },
                  onClearMotion3D: (s) => {
                    u.clearMotion3DScene(s);
                  },
                  onApplyProgrammaticMotion: (s, l, b) => {
                    u.applyProgrammaticMotionTemplate(s, l, b);
                  },
                  onClearProgrammaticMotion: (s) => {
                    u.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: Xs,
                  onApplyMathExplainer: (s, l) => {
                    u.applyMathExplainerScene(s, l);
                  },
                  onClearMathExplainer: (s) => {
                    u.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, l, b) => {
                    u.upsertSubtitleCue(s, l, b);
                  }
                }
              )
            ]
          }
        ),
        A.expandedZone === "none" && /* @__PURE__ */ X.jsx(
          qt,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: L === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: A.timelineHeight,
            min: A.bounds.timelineMin,
            max: A.bounds.timelineMax,
            onResizeStart: () => A.setIsResizing(!0),
            onResize: A.setTimelineHeight,
            onResizeEnd: () => A.setIsResizing(!1),
            onReset: A.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ X.jsx(
          An,
          {
            onImportMedia: e?.importMediaFiles ? () => void Eo() : void 0,
            importingMedia: Ro,
            locale: L,
            project: w,
            tracks: w.tracks,
            playhead: w.playhead,
            selectedClipId: w.selectedClipId ?? null,
            botPresence: ot,
            botActions: Pi,
            choreoEnteringTargets: P.choreoEnteringTargets,
            canUndo: P.canUndo,
            canRedo: P.canRedo,
            lastTimelineError: P.lastTimelineError,
            nowMs: Dt,
            trackDensity: A.trackDensity,
            onChangeTrackDensity: A.setTrackDensity,
            isExpanded: A.expandedZone === "timeline",
            onToggleExpand: A.toggleExpandTimeline,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, l) => u.splitClipAtFrame(s, l),
            onMoveClip: (s, l, b) => u.moveClip(s, l, b),
            onTrimClip: (s, l, b) => u.trimClip(s, l, b),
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
            onUpsertSubtitleCue: (s, l, b) => {
              u.upsertSubtitleCue(s, l, b);
            },
            onUndo: () => u.undo(),
            onRedo: () => u.redo(),
            onBeginTimelineTransaction: () => u.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              u.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ X.jsx(
          Bn,
          {
            presence: ot,
            containerRef: $,
            hidden: Le,
            nowMs: Dt
          }
        ),
        /* @__PURE__ */ X.jsx(
          $n,
          {
            hostAdapter: e,
            project: w,
            open: Et,
            initialFormat: ri,
            manifests: w.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => So(!1),
            onPlanExport: Li
          }
        ),
        /* @__PURE__ */ X.jsx(
          Dn,
          {
            open: Xe,
            locale: L,
            modelPoolConfig: w.modelPoolConfig,
            budgetGuard: w.budgetGuard,
            costLedger: w.costLedger,
            cycleSpentUsd: w.cycleSpentUsd,
            onClose: () => ht(!1),
            onUpdateModelPool: (s) => {
              const l = u.updateModelPoolConfig(s);
              H(
                `已更新模型池配置：共勾选 ${l.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const l = u.updateBudgetGuard(s);
              H(
                `已保存三档额度上限：单次 $${l.runCostCapUsd.toFixed(2)} / 工程 $${l.projectCostCapUsd.toFixed(2)} / 周期 $${l.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Ue,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        N.embedBotChat && /* @__PURE__ */ X.jsx(
          Ln,
          {
            open: Rt,
            locale: L,
            discoveredBots: ee,
            defaultResponderBotId: we,
            probeDurationMs: ii,
            refreshing: Ao,
            statusMessage: js,
            statusTone: Fs,
            handoffPromptText: Gs,
            autoExpandPrompt: Qs,
            onClose: () => po(!1),
            onRefresh: Ge,
            onAuthorizeBot: Mi,
            onSetDefaultLead: Uo,
            onProposeNewBot: wi,
            onCopyPrompt: Ue
          }
        ),
        N.embedBotChat && /* @__PURE__ */ X.jsx(
          jn,
          {
            open: xt,
            initialTab: Us,
            locale: L,
            provisioningMode: ye,
            existingGroups: mo,
            discoveredBots: ee,
            loadingGroups: Zs,
            busy: Vs,
            provisioningResult: _t,
            statusMessage: Ks,
            statusTone: Ws,
            errorMessage: Js,
            autoExpandPrompt: qs,
            onClose: () => ho(!1),
            onRefreshGroups: Fo,
            onImportGroup: Ai,
            onProvisionTemplate: Bi,
            onRefreshTemplateStatus: Ei,
            onCopyGuidedSetup: Ue,
            onOpenOrcaApp: Ni
          }
        )
      ]
    }
  );
}
const fr = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "c40f20e52d73e9434c3722e76c3987d998444e8d",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: $a
});
function vr(m, e) {
  const o = Fi.createRoot(m);
  return o.render(Qo.createElement(ys, e)), {
    rerender(t) {
      o.render(Qo.createElement(ys, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  kr as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Cr as ActiveStudioSessionPointerSchema,
  Ir as BANNED_TEAM_JARGON_TOKENS,
  ae as BOT_ROLE_DEFAULTS,
  Sr as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  sa as BotActionEventSchema,
  Pr as BotDrivenParameterPatchSchema,
  oa as BotPresenceStateSchema,
  Rr as CLIP_TRANSITION_PRESET_IDS,
  cc as COMMERCIAL_MOTION_TEMPLATES,
  lc as COMMERCIAL_MOTION_TEMPLATE_IDS,
  xr as ClipTransitionPresetIdSchema,
  Is as ClipTransitionSchema,
  Tr as CollaborationRoomStateSchema,
  _s as CommercialMotionBaseParamsSchema,
  Ts as CommercialMotionTemplateIdSchema,
  _r as DEFAULT_FAL_MODEL_CATALOG,
  oo as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Mr as DEFAULT_POSTPROCESSING_STACK,
  aa as GitHubBindingStateSchema,
  Ar as GitHubBotActionRequestSchema,
  Br as MATH_EXPLAINER_TEMPLATES,
  Er as MATH_EXPLAINER_TEMPLATE_IDS,
  wr as MIT_GL_TRANSITION_MANIFEST,
  dc as MOTION_3D_PRESETS,
  Nr as MOTION_3D_PRESET_IDS,
  Ji as MathExplainerSceneSchema,
  Ui as Motion3DPresetIdSchema,
  ks as Motion3DSceneSchema,
  Bn as MultiBotCursorLayer,
  Or as NeedsMeDecisionCardSchema,
  _a as ORCA_PLUGIN_INSTALL_COMMAND,
  $a as OVS_CORE_SCHEMA_VERSION,
  $r as OrcaBotServerInfoSchema,
  Dr as OrcaHostProbeResultSchema,
  Lr as OrcaHostProbeResultV2Schema,
  jr as PRESET_VIDEO_TEAM_TEMPLATES,
  uc as PROGRAMMATIC_MOTION_TEMPLATES,
  Fr as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Gr as PluginSidebarCockpitStateSchema,
  Ur as PostprocessingStackSchema,
  Yi as ProgrammaticMotionParamsSchema,
  Hr as ProgrammaticMotionSceneSchema,
  Xi as ProgrammaticMotionTemplateIdSchema,
  Ze as ProjectDocumentSchema,
  Zr as ProposeNewStudioBotResultSchema,
  Vr as StudioBotCapabilityRecordSchema,
  zr as StudioCarrierModeSchema,
  Kr as StudioHostCapabilitiesSchema,
  bt as TEAM_CREATION_HANDOFF_HINT_ZH,
  Wr as TeamProvisioningError,
  qr as TeamProvisioningResultSchema,
  fr as VENDOR_PROVENANCE,
  ys as WorkbenchApp,
  cr as WorkbenchStore,
  ta as applyConfirmedBotPatchToProject,
  la as applyTimelineEditProposalInProject,
  Qr as assertSafeCliBotRef,
  os as buildGuidedGroupSetupPayload,
  Jr as buildMultiBotCollabPrompt,
  Na as buildSanitizedOfferCommand,
  Aa as buildSingleBotCreationPromptZh,
  Ba as buildSingleBotCreationTargetHintZh,
  wa as buildTeamCreationBotPromptZh,
  Xr as classifyStudioBotLinkState,
  ze as createBuiltinLocalPerspectiveBots,
  Pe as createDefaultCollaborationRoomState,
  Ma as createDefaultHarnessManifest,
  Yr as createDefaultPostprocessingStack,
  ec as createInitialProject,
  U as createRationalTime,
  Ta as createStudioHostCapabilities,
  se as createTimeRange,
  ea as fromBridgeV1ApplyBotPatch,
  tc as fromBridgeV1GitHubSyncAction,
  oc as getMitTransitionManifestEntry,
  Ja as getMotion3DPreset,
  pn as getProgrammaticMotionTemplate,
  ra as inspectTimelineForProject,
  Pn as isBotPresenceActive,
  pc as listCommercialMotionTemplates,
  sc as listMitTransitionPresets,
  hc as listMotion3DPresets,
  mc as listProgrammaticMotionTemplates,
  vr as mountWorkbenchUi,
  ca as proposeTimelineEditInProject,
  fc as resolveActiveClipTransitionAtPlayhead,
  vc as resolveClipCommercialMotion,
  Ra as routeRoomMessage,
  ic as sanitizeSafeCliBotRef,
  ac as searchOfflineFalModels,
  ma as selectModelForShot,
  nc as toBridgeV1Snapshot,
  Se as validateProjectInvariants
};
