/* Bundled offline from IcestoneTech/video-studio-core@2fae202eb28e354f46c483d01b07a3c4f75d9f9a (@ovs/workbench-ui) */
import { r as R, j as q, c as $i, R as Ko } from "./react-vendor.js";
import { aE as Xt, K as io, h as se, Y as nt, U as Oi, J as Ve, aF as Di, M as gs, i as F, aG as fs, aH as vs, v as Ie, aI as Se, u as bs, x as Li, aJ as ji, createBlankStudioProject as Fi, ProjectDocumentSchema as Ge, n as Gi, o as Ui, aK as Hi, aL as Zi, aM as Vi, MathExplainerSceneSchema as zi, e as Ki, d as Wi, aN as qi, a7 as ne, ak as Qi, aO as Ji, aP as Xi, aQ as Yi, aR as en, a as tn, aS as on, aT as sn, aU as nn, aV as an, ac as Wo, aC as rn, ag as cn, aW as ln, ay as Yt, aX as dn, aY as un, ab as pn, aZ as hn, a_ as qo, a$ as mn, b0 as Zt, b1 as gn, b2 as fn, b3 as vn, b4 as bn, ae as Ze, b5 as Ue, b6 as yn, b7 as kn, parseOvsActionsFromReply as In, b8 as ys, routeRoomMessage as Sn, ah as Cn, orcaHistoryFingerprint as Pn, b9 as eo, ba as Rn, ad as Qo, an as xn, af as Tn, bb as _n, bc as Mn, bd as An, be as En, bf as Bn, bg as Jo, ax as wn, bh as vt, O as Nn } from "./core-schema.js";
import { bi as hr, bj as mr, bk as gr, bl as fr, bm as vr, a0 as br, bn as yr, bo as kr, at as Ir, bp as Sr, bq as Cr, MATH_EXPLAINER_TEMPLATES as Pr, MATH_EXPLAINER_TEMPLATE_IDS as Rr, D as xr, br as Tr, bs as _r, bt as Mr, bu as Ar, bv as Er, aD as Br, bw as wr, bx as Nr, c as $r, by as Or, bz as Dr, bA as Lr, bB as jr, bC as Fr, bD as Gr, bE as Ur, bF as Hr, ao as Zr, bG as Vr, bH as zr, createInitialProject as Kr, bI as Wr, N as qr, bJ as Qr, bK as Jr, as as Xr, a3 as Yr } from "./core-schema.js";
import { D as $n, q as On, s as Dn, v as Ln, t as jn, u as Fn, w as Gn, x as Un, y as Hn, A as Zn, B as Vn, z as zn, E as Kn, F as Wn, G as ks, H as Ct, I as to, J as Is, K as kt, m as qn, d as Ss, f as Cs, g as Ps, T as He, L as Rs, O as Qn, Q as Xo, R as Yo, S as Jn, U as It, V as es, X as ts, Y as os, Z as ss, _ as Xn, $ as Yn, a0 as ea, a1 as ta, a2 as oa, a3 as sa, a4 as ia, a5 as Vt, a6 as na, a7 as aa, a8 as ra, a9 as ca, n as la } from "./ovs-engines.js";
import { o as tc, aa as oc, M as sc, P as ic, ab as nc, ac, ad as rc } from "./ovs-engines.js";
import { r as da, p as ua, b as oo, g as pa, I as ha, W as xs, B as zt, D as bt, s as is, f as st, c as ma, a as ga, e as fa, u as va, d as ba, i as ya, A as ka, P as Ia, O as Sa, G as Ca, S as Pa, h as Ra, j as Kt, k as xa, l as Ta, F as _a, m as Ma, M as Aa, E as Ea, n as Ba, o as wa, T as Na, q as St } from "./workbench-components.js";
import { t as lc, v as dc } from "./workbench-components.js";
const ns = "ovs.webgpu-compositor", as = "ovs.export-interop", rs = $n.id, no = {
  serializeProjectToOtio: Gn,
  validateOtioDocument: Fn,
  exportProjectToFcpxml: jn,
  validateFcpxmlDocument: Ln,
  createDefaultLocalRenderSpec: Dn,
  planFfmpegRender: On
}, $a = [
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
function cs(g) {
  const e = g.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = $a.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, a = i > 0 ? "external_enhanced" : "builtin_ready", r = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Wn;
  return {
    mode: a,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: r,
    notice: c,
    coveredCapabilities: n
  };
}
function Oa() {
  return {
    manifest: {
      id: ns,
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
      const g = Date.now(), e = await ua(), o = Math.max(0, Date.now() - g);
      return {
        connectorId: ns,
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
    async invoke(g) {
      return da(g);
    }
  };
}
function Da(g = no) {
  return {
    manifest: {
      id: as,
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
        connectorId: as,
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
      return oo(e.project, e.format, {
        ...e.options,
        provider: g
      });
    }
  };
}
function La(g = {}, e = {}) {
  const o = e.exportProvider ?? no, t = new Un(g);
  return t.register(Oa()), t.register(Da(o)), Hn(t, e.aiProviders), t.register(new Zn(e.aeBridge)), t.register(new Vn()), t.register(new zn()), t.register(Kn()), t;
}
function ja(g, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new ks(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return g.register(e);
}
function Fa(g, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new ks(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return g.register(e);
}
function ls(g, e) {
  return JSON.stringify([g, e]);
}
function Ts(g) {
  return g?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function ds(g, e, o) {
  const t = [], n = [], i = [], a = /* @__PURE__ */ new Set();
  for (const r of g) {
    if (r.type !== "import_local_media") {
      t.push(r);
      continue;
    }
    const { targetTrack: c, startFrame: d, startSec: h, title: u } = r, m = (I) => JSON.stringify([
      I.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      d,
      d === void 0 ? h : void 0,
      u
    ]), b = m(r.filePath);
    if (a.has(b)) continue;
    const y = e ? await e(r, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: r.filePath };
    if ("error" in y) {
      i.push(y.error);
      continue;
    }
    const f = m("pending" in y ? y.pending.filePath : y.filePath);
    a.has(f) || ("pending" in y ? n.push(y.pending) : t.push({ ...r, filePath: y.filePath })), a.add(b), a.add(f);
  }
  return { ready: t, pending: n, warnings: i };
}
class Ga {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const a = i.turnTrace?.actionExecution;
      return a && (Ts(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      n.get(i) !== "settled" && n.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Ua(g, e) {
  const o = [], t = [];
  for (const n of g) {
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
function Wt(g, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...g, tracks: g.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function us(g, e, o) {
  return vs.parse({ id: o, presetId: g === "cross_dissolve" ? "fade" : g, durationSec: e });
}
function _s(g, e) {
  const o = (r) => io(r, e), t = (r, c) => {
    const d = Math.round((Ve(r) + Ve(c)) * e);
    return F(Math.max(c.value > 0 ? 1 : 0, d - o(r).value), e);
  }, n = (r) => ({
    startTime: o(r.startTime),
    duration: t(r.startTime, r.duration)
  }), i = (r) => ({
    ...r,
    time: o(r.time),
    duration: r.duration && t(r.time, r.duration),
    beat: r.beat && { ...r.beat, time: o(r.beat.time) }
  }), a = (r) => ({
    ...r,
    availableRange: r.availableRange && n(r.availableRange)
  });
  return {
    ...g,
    playhead: o(g.playhead),
    tracks: g.tracks.map((r) => ({
      ...r,
      markers: r.markers.map(i),
      clips: r.clips.map((c) => ({
        ...c,
        timelineStart: o(c.timelineStart),
        sourceRange: {
          startTime: o(c.sourceRange.startTime),
          duration: t(c.timelineStart, c.sourceRange.duration)
        },
        mediaRef: a(c.mediaRef),
        takes: c.takes.map((d) => ({ ...d, mediaRef: a(d.mediaRef) })),
        markers: c.markers.map(i),
        subtitleCues: c.subtitleCues.map((d) => ({ ...d, range: n(d.range) })),
        beatMarkers: c.beatMarkers.map((d) => ({ ...d, time: o(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function Ms(g, e, o) {
  const t = o ? g.tracks.find((n) => n.id === o) : g.tracks.find((n) => n.kind === e);
  if (o && t?.kind !== e) throw new Error("目标轨道不存在或类型不符。");
  return t;
}
function Ha(g, e) {
  try {
    if (Ms(g, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function Za(g, { action: e, media: o }, t) {
  const n = g.settings.fps, i = (f) => F(f, n), a = (f) => Math.round(Ve(f) * n), r = (f, I, T = 0) => f ?? (I === void 0 ? T : Math.round(I * n)), c = (f, I) => {
    const T = Ms(g, f, I);
    if (T) return { track: T, project: g };
    const B = fs.parse({ kind: f, id: `${t}_track`, name: f === "subtitle" ? "S1 字幕" : f });
    return { track: B, project: { ...g, tracks: [...g.tracks, B] } };
  };
  if (e.type === "set_project_meta") {
    const { title: f, width: I = g.settings.width, height: T = g.settings.height, fps: B = n } = e, w = B === n ? g : _s(g, B);
    return { project: { ...w, name: f ?? g.name, settings: { ...w.settings, width: I, height: T, fps: B } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const f = e.type === "add_shot_clip" ? e : void 0, I = f?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), T = f?.trackKind ?? (I && f ? g.tracks.find(($) => $.id === I)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), B = c(T, I), w = B.track.clips.reduce(($, M) => Math.max($, a(M.timelineStart) + a(M.sourceRange.duration)), 0), N = o ? Math.floor(o.durationSeconds * n + 1e-6) : r(f?.durationFrames, f?.durationSec, 3 * n), D = se(i(0), i(Math.max(1, Math.round(N)))), p = nt.parse({
      id: t,
      name: e.title ?? f?.label ?? o?.name ?? "分镜",
      timelineStart: i(r(e.startFrame, e.startSec, w)),
      sourceRange: D,
      nodeGraphId: g.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: D,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: f ? { storyboard: !0, label: f.label, notes: f.notes, prompt: f.prompt, colorTag: f.colorTag } : void 0,
      transitionIn: f?.transitionIn ? us(f.transitionIn, Math.min(0.5, N / n), `${t}_in`) : void 0
    });
    return { project: Ct(B.project, B.track.id, p), primary: p };
  }
  if (e.type === "upsert_subtitle") {
    const f = c("subtitle"), I = e.subtitleId ?? `${t}_cue`, T = f.track.clips.find((O) => O.subtitleCues.some((L) => L.id === I)), B = T?.subtitleCues.find((O) => O.id === I), w = r(e.startFrame, e.startSec, a(B ? B.range.startTime : g.playhead)), N = r(e.endFrame, e.endSec, B ? w + a(B.range.duration) : w + Math.round(2 * n));
    if (N <= w) throw new Error("字幕结束时间必须晚于开始时间。");
    const D = Oi.parse({ id: I, text: e.text, range: se(i(w), i(N - w)), style: e.style ?? B?.style }), p = T ?? f.track.clips.find((O) => O.metadata?.chatSubtitleCarrier === !0), $ = p ?? nt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: se(i(0), i(N)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), M = {
      ...$,
      subtitleCues: [...$.subtitleCues.filter((O) => O.id !== I), D],
      sourceRange: { ...$.sourceRange, duration: i(Math.max(N, a($.sourceRange.duration))) }
    };
    return { project: Wt(f.project, f.track, p ? f.track.clips.map((O) => O.id === $.id ? M : O) : [...f.track.clips, M]), primary: { ...M, timelineStart: i(w) } };
  }
  if (e.type === "update_color_grade") {
    const f = g.nodeGraphs.find((M) => M.nodes.some((O) => O.kind === "color_grade"));
    if (!f) throw new Error("未找到调色节点。");
    const I = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, T = I && pa(g.luts).find((M) => M.id === I || M.title === I), B = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !T && B === void 0) throw new Error("未找到调色预设。");
    const { warmth: w } = e;
    let N = e.temperature;
    N === void 0 && w !== void 0 && (N = Math.abs(w) <= 1 ? w * 100 : w);
    const D = N === void 0 ? B : Math.max(-100, Math.min(100, N)), p = f.nodes.map((M) => {
      if (M.kind === "lut_3d" && T) return { ...M, params: { ...M.params, lutId: T.id } };
      if (M.kind !== "color_grade") return M;
      const { exposure: O = M.params.exposure, contrast: L = M.params.contrast, saturation: K = M.params.saturation } = e, X = D ?? M.params.temperature;
      return { ...M, params: { ...M.params, exposure: O, contrast: L, saturation: K, temperature: X } };
    }), $ = T && p.some((M) => M.kind === "lut_3d") && !g.luts.some((M) => M.id === T.id);
    return { project: {
      ...g,
      luts: $ ? [...g.luts, T] : g.luts,
      nodeGraphs: g.nodeGraphs.map((M) => M.id === f.id ? { ...f, nodes: p } : M)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: g };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (h === void 0 ? g.selectedClipId : void 0), m = g.tracks.find((f) => d ? f.id === d : u ? f.clips.some((I) => I.id === u) : f.kind === "video"), b = u ? m?.clips.find((f) => f.id === u) : m?.clips[h ?? -1];
  if (!m || !b) throw new Error("未找到目标片段。");
  if (m.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Wt(g, m, m.clips.filter((f) => f.id !== b.id)) };
  if (e.type === "split_clip") {
    const f = i(r(e.atFrame, e.atSec, a(g.playhead))), I = to(g, b.id, f), T = I.tracks.find((B) => B.id === m.id)?.clips.find((B) => a(B.timelineStart) === f.value);
    return { project: I, primary: T };
  }
  if (e.type === "move_clip") {
    const f = i(r(e.startFrame, e.startSec, a(b.timelineStart)));
    return { project: Is(g, b.id, e.targetTrackId ?? m.id, f), primary: { ...b, timelineStart: f } };
  }
  if (e.type === "trim_clip") {
    const f = a(b.sourceRange.startTime), I = e.inFrame ?? f, T = f + a(b.sourceRange.duration), B = e.outFrame ?? r(e.durationFrames, e.durationSec, T - I) + I;
    if (B <= I) throw new Error("修剪后的片段必须大于零帧。");
    let w = g;
    return B > T && (w = kt(w, b.id, "out", i(B - T))), I !== f && (w = kt(w, b.id, "in", i(I - f))), B < T && (w = kt(w, b.id, "out", i(B - T))), { project: w, primary: w.tracks.find((N) => N.id === m.id)?.clips.find((N) => N.id === b.id) };
  }
  let y;
  if (e.type === "set_transition") {
    const f = Math.min(30, Ve(b.sourceRange.duration), r(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    y = { ...b, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: us(e.transitionType ?? e.typeName ?? "fade", f, t) };
  } else if (e.type === "apply_motion_3d") {
    const f = Di.parse(e.preset), I = gs.parse({ ...qn(f).defaultScene, ...e.params, presetId: f });
    y = { ...b, motion3D: I, postprocessing: I.postprocessing };
  } else {
    const f = Ss.parse(e.preset), I = Cs.parse({ ...Ps(f).defaultParams, ...e.params });
    y = { ...b, metadata: { ...b.metadata, commercialMotion: { templateId: f, params: I, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Wt(g, m, m.clips.map((f) => f.id === b.id ? y : f)), primary: y };
}
function ps(g, e, o) {
  let t = g, n;
  const i = [], a = [];
  e.forEach((u, m) => {
    try {
      const b = Za(t, u, `chat_${Xt(o).slice(0, 14)}_${m}`);
      if (b.project === t) return;
      t = b.project, n ??= b.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: io(n.timelineStart, t.settings.fps) }), a.push(u.action.type);
    } catch (b) {
      i.push(`${u.action.type}：${b instanceof Error ? b.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((u) => u.clips.some((m) => m.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((u) => u.clips.some((m) => m.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const r = a.filter((u) => u === "add_shot_clip").length, c = a.filter((u) => u === "upsert_subtitle").length, d = a.includes("update_color_grade"), h = [r ? `+${r} 分镜` : "", c ? `+${c} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, warnings: i, summaryZh: `已同步时间轴：${h || `${a.length} 项编辑`}` };
}
const it = (g) => g !== null && typeof g == "object" && !Array.isArray(g), ot = (g, e) => g === e || JSON.stringify(g) === JSON.stringify(e), qt = (g) => it(g) && Object.keys(g).length === 2 && typeof g.value == "number" && typeof g.rate == "number";
function Va(g, e) {
  const o = ({ revision: t, updatedAt: n, ...i }) => i;
  return !ot(o(g), o(e));
}
function Qt(g) {
  const e = /* @__PURE__ */ new Map();
  for (const o of g) {
    const t = it(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function so(g, e, o, t) {
  if (ot(e, g) || ot(e, o)) return o;
  if (ot(o, g)) return e;
  if (t && qt(g) && qt(e) && qt(o) && (g.rate !== e.rate || g.rate !== o.rate))
    return ot(io(g, o.rate), o) ? e : o;
  if (it(e) && it(o) && (g === void 0 || it(g))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, so(g?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (g === void 0 || Array.isArray(g))) {
    const n = Qt(g ?? []), i = Qt(e), a = Qt(o);
    if (n && i && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...i.keys()])].map((c) => so(n.get(c), i.get(c), a.get(c), t)).filter((c) => c !== void 0);
  }
  return o;
}
function yt(g) {
  const e = g?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function As(g, e, o, t = !1) {
  const n = e.collaborationRoom, i = o.collaborationRoom, a = g.collaborationRoom ?? (t ? void 0 : n), r = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!a && !r.length && !n?.messages.length) return g;
  const c = new Map(a?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of n?.messages ?? []) {
    const u = d.get(h.messageId), m = h.turnTrace?.actionExecution, b = u?.turnTrace?.actionExecution;
    m && (!b || !t || b.status === "proposed" && m.status !== "proposed" || b.status === "applied" && m.status === "undone") || !u && (t || h.turnTrace) || yt(h) && !yt(u) && (!t || !b) ? c.set(h.messageId, h) : u && yt(u) && !yt(h) && c.set(h.messageId, u);
  }
  return {
    ...g,
    collaborationRoom: {
      ...a ?? Se(),
      messages: [...c.values()],
      ...r.length ? { executedActionBatchKeys: r } : {}
    }
  };
}
function Es(g, e) {
  const o = As(e, g, e, !0);
  return Ie(o).valid ? o : e;
}
function za(g, e, o) {
  const t = g.settings.fps !== e.settings.fps || g.settings.fps !== o.settings.fps;
  try {
    const n = As(so(g, e, o, t), e, o), i = t ? _s(n, n.settings.fps) : n;
    if (Ie(i).valid) return i;
  } catch {
  }
  return Es(e, o);
}
function ao(g, e, o, t) {
  const n = g.tracks.find((a) => a.id === o && a.kind === e) ?? g.tracks.find((a) => a.kind === e);
  if (n) return { project: g, track: n };
  const i = fs.parse({ id: g.tracks.some((a) => a.id === o) ? `${o}_${g.revision}` : o, name: t, kind: e });
  return { project: { ...g, tracks: [...g.tracks, i] }, track: i };
}
function ro(g, e) {
  return g.clips.reduce((o, t) => {
    const n = Li(se(t.timelineStart, t.sourceRange.duration));
    return bs(n, o) > 0 ? n : o;
  }, F(0, e));
}
function Bs(g, e) {
  return F(Math.max(1, Math.floor(g * e + 1e-6)), e);
}
function Ka(g, e) {
  let o = g;
  const t = g.settings.fps;
  let n;
  for (const [i, a] of e.entries()) {
    const r = a.kind === "audio", c = ao(o, r ? "audio" : "video", r ? "trk_a1" : "trk_v1", r ? "A1 音频" : "V1 主轨"), d = `clip_import_${g.revision}_${i}`, h = Bs(a.durationSeconds, t), u = se(F(0, t), h);
    o = Ct(c.project, c.track.id, nt.parse({
      id: d,
      name: a.name,
      timelineStart: ro(c.track, t),
      sourceRange: u,
      nodeGraphId: r ? void 0 : g.nodeGraphs[0]?.id,
      mediaRef: {
        uri: a.filePath,
        kind: a.kind,
        mimeType: a.mimeType,
        availableRange: u,
        metadata: { hasAudio: a.hasAudio, width: a.width, height: a.height, fps: a.fps }
      }
    })), n ??= d;
  }
  return n ? { ...o, selectedClipId: n } : o;
}
function ws(g, e, o) {
  const t = g.mediaRef.metadata?.duration;
  return Bs(g.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Wa(g, e, o) {
  const t = g.settings.fps, n = ao(g, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return g;
  const a = `clip_${i.id}`;
  if (n.track.clips.some((c) => c.id === a)) return g;
  const r = g.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === i.clipId);
  return Ct(n.project, n.track.id, nt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: r?.timelineStart ?? ro(n.track, t),
    sourceRange: se(F(0, t), ws(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: a })),
    metadata: { generationTargetClipId: r?.id }
  }));
}
function qa(g, e) {
  const o = g.tracks.find((y) => y.kind === "take-candidates"), t = o?.clips.find((y) => y.takes.some((f) => f.id === e)), n = t?.takes.find((y) => y.id === e);
  if (!t || !n || !o) return g;
  const { track: i, project: a } = ao(g, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new He("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const r = g.settings.fps, c = i.clips.find((y) => y.id === t.metadata?.generationTargetClipId), d = ws(n, t.sourceRange.duration.value / r, r), h = se(
    F(0, r),
    c && bs(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), u = {
    ...c ?? t,
    id: c?.id ?? `main_${n.id}`,
    name: c?.name ?? n.label,
    timelineStart: c?.timelineStart ?? ro(i, r),
    sourceRange: h,
    nodeGraphId: c?.nodeGraphId ?? g.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...n, clipId: c?.id ?? `main_${n.id}` }]
  }, m = t.takes.filter((y) => y.id !== e), b = {
    ...a,
    selectedClipId: u.id,
    tracks: a.tracks.map((y) => y.id === i.id ? { ...y, clips: c ? y.clips.map((f) => f.id === u.id ? u : f) : [...y.clips, u] } : y.id !== o.id ? y : { ...y, clips: y.clips.flatMap((f) => f.id !== t.id ? [f] : m.length ? [{ ...f, takes: m, mediaRef: m[0].mediaRef }] : []) })
  };
  return Rs(b, u.id, e);
}
const Qa = "ovs.ae.v1";
function Ja(g) {
  return {
    status: g.status,
    platform: g.platform,
    aerenderPath: g.aerenderPath,
    version: g.version,
    installedPlugins: [...g.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function Xa(g, e) {
  const o = xs.find(
    (t) => t.id === g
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
function Ya(g, e) {
  const o = {};
  for (const t of g.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function er(g) {
  const e = g.audioMixSpec ?? It(-14), o = g.voiceProfiles?.[0] ?? null;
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
function tr(g) {
  const e = g.settings.fps, o = g.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), n = g.avSyncAnchors ?? [], i = n.filter((c) => c.kind === "beat_cut"), a = g.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), r = n.reduce((c, d) => {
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
    alignedCueCount: a.length
  };
}
function or(g) {
  const e = [];
  for (const o of g.tracks)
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
class sr {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Ga();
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
  activeStage;
  exportStatusMessage = null;
  lastExportPreview = null;
  lastTimelineError = null;
  aiVariantTelemetry = {};
  aeHostDiagnostics = ha;
  aeSelectedTemplateId = xs[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Fi(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new ji(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? no, this.connectorRegistry = o.connectorRegistry ?? La(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new Qn({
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
    return cs(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = Ge.parse(e), n = o && t.id === this.history.current.id;
    this.liveProjectBaseline = t, this.replaceProjectDocument(t, n, !n);
  }
  replaceProjectDocument(e, o, t = !0) {
    this.chatBatchReceipts.remember(e);
    const n = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), i = {
      ...e,
      revision: n
    };
    this.history.execute({
      label: `Sync external project revision ${n}`,
      apply: () => i
    }), this.publishedRevision = n, this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }, this.lastTimelineError = null, t && this.projectLoadEpoch++, o || this.projectChatEpoch++, this.emit();
  }
  applyLiveProjectDocument(e) {
    const o = this.getAuthoritativeProject();
    if (e.id !== o.id) return;
    const t = Ge.safeParse(e);
    if (!t.success || !Ie(t.data).valid) return;
    const n = t.data, i = za(this.liveProjectBaseline, o, n), a = Ie(i).valid ? i : Es(o, n);
    this.liveProjectBaseline = n, this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return Va(e, this.liveProjectBaseline);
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
      invariants: Ie(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: cs(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Ya(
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
      audioQc: er(e),
      syncQc: tr(e),
      botProposals: or(e),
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
    const t = Gi.parse(e), n = Ui.parse(o), i = this.getAuthoritativeProject(), a = [
      ...(i.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], r = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== n.id),
      n
    ], c = Xo(a, r, {
      clipId: i.selectedClipId ?? void 0
    }), d = c.valid ? Yo(c, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${n.scope})`,
      apply: (u) => ({
        ...u,
        revision: h,
        assetReferences: a,
        consistencyLocks: r
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Jn(e), n = [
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
    const t = It(e, o), n = this.allocateNextRevision();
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
    const t = Hi.parse(e), n = Zi.parse(o), i = this.getAuthoritativeProject(), a = t.fps, r = Math.max(1, Math.round(a)), c = i.nodeGraphs[0]?.id ?? null, d = zt.find(
      (A) => A.id === t.recommendedLutId
    ), h = d && !i.luts.some((A) => A.id === d.id) ? [...i.luts, d] : [...i.luts], u = h.some(
      (A) => A.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, m = i.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (V) => V.kind === "lut_3d" ? { ...V, params: { ...V.params, lutId: u } } : V
      )
    })), b = bt[0], y = /* @__PURE__ */ new Map();
    for (const A of [...b.assets, ...i.assetReferences ?? []])
      y.set(A.id, A);
    const f = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && y.set(f, {
      id: f,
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
    for (const A of n.targetAssetIds)
      y.has(A) || y.set(A, {
        id: A,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${A})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${A}.png`],
        framingAnchor: "product_hero"
      });
    const I = [...y.values()], T = /* @__PURE__ */ new Map();
    for (const A of i.consistencyLocks ?? [])
      T.set(A.id, A);
    for (const A of n.targetAssetIds) {
      const V = `lock_brand_${A}`;
      T.set(V, {
        id: V,
        assetId: A,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && T.set(`lock_${f}`, {
      id: `lock_${f}`,
      assetId: f,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const B = [...T.values()], w = es({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), N = [
      ...(i.voiceProfiles ?? []).filter((A) => A.id !== w.id),
      w
    ], D = It(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let p = 0;
    const $ = t.shots.map((A) => {
      const V = Math.max(1, Math.round(A.durationSec * r)), ze = {
        id: `clip_rep_${A.shotIndex + 1}`,
        name: `${String(A.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${A.framing} (${A.cameraMotion})`,
        sourceRange: se(
          F(0, a),
          F(V, a)
        ),
        timelineStart: F(p, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${A.shotIndex + 1}.mov`,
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
          framing: A.framing,
          cameraMotion: A.cameraMotion,
          visualSummary: A.visualSummary,
          cutOnBeat: A.cutOnBeat,
          breakdownId: t.id
        }
      };
      return p += V, ze;
    }), M = Math.max(
      r,
      p > 0 ? p : Math.round(t.durationSec * r)
    ), O = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * r)
    ), L = [];
    let K = 0;
    for (let A = 0; A < M; A += O)
      L.push({
        id: `beat_rep_${K + 1}`,
        time: F(A, a),
        strength: K % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(K / 4),
        beatIndex: K % 4,
        isDownbeat: K % 4 === 0
      }), K += 1;
    let X = 0;
    const te = t.shots.map((A) => {
      const V = Math.max(1, Math.round(A.durationSec * r)), Pe = {
        id: `cue_rep_${A.shotIndex + 1}`,
        range: se(
          F(X, a),
          F(V, a)
        ),
        text: A.onScreenText ?? A.voiceoverLine ?? A.visualSummary
      };
      return X += V, Pe;
    }), ge = i.tracks.map((A) => {
      if (A.id === "trk_v1" && $.length > 0)
        return { ...A, clips: $ };
      if (A.kind === "audio" && A.clips.length > 0) {
        const V = A.clips[0];
        return {
          ...A,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...V,
              timelineStart: F(0, a),
              sourceRange: se(
                F(0, a),
                F(M, a)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return A.kind === "subtitle" && te.length > 0 ? {
        ...A,
        clips: [
          nt.parse({
            ...A.clips[0] ?? {
              id: `clip_captions_${A.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: F(0, a),
            sourceRange: se(
              F(0, a),
              F(M, a)
            ),
            subtitleCues: te
          })
        ]
      } : A;
    }), fe = Xo(I, B, {
      clipId: $[0]?.id
    }), Ce = fe.valid ? Yo(fe, { tier: "builtin_baseline" }) : null, we = this.allocateNextRevision(), _ = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: we,
      settings: {
        ...i.settings,
        fps: a
      },
      luts: h,
      nodeGraphs: m,
      tracks: ge,
      selectedClipId: $[0]?.id ?? i.selectedClipId,
      playhead: F(0, a),
      assetReferences: I,
      consistencyLocks: B,
      voiceProfiles: N,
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
      apply: () => _
    }), this.publishedRevision = we, this.playhead = _.playhead, this.selectedClipId = _.selectedClipId ?? null, this.lastCompiledReferencePack = Ce, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Ce,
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
    const o = this.getAuthoritativeProject(), t = bt.find((_) => _.id === e.assetPackId) ?? bt[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, r = /* @__PURE__ */ new Map();
    for (const _ of [...t.assets, ...o.assetReferences ?? []])
      r.set(_.id, _);
    const c = /* @__PURE__ */ new Map();
    for (const _ of [...t.locks, ...o.consistencyLocks ?? []])
      c.set(_.id, _);
    const d = [...r.values()], h = [...c.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: h,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), m = es({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), b = [
      ...(o.voiceProfiles ?? []).filter((_) => _.id !== m.id),
      m
    ], y = It(n, {
      sampleRateHz: 48e3
    }), f = e.lutId ?? o.luts[0]?.id ?? null, I = f !== null ? zt.find((_) => _.id === f) : void 0, T = I && !o.luts.some((_) => _.id === I.id) ? [...o.luts, I] : [...o.luts], B = f !== null && T.some((_) => _.id === f) ? o.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (A) => A.kind === "lut_3d" ? { ...A, params: { ...A.params, lutId: f } } : A
      )
    })) : o.nodeGraphs, w = o.settings.fps, N = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), D = is(N, a, 48e3), p = ts({
      samples: D,
      sampleRateHz: 48e3,
      fps: w
    }), $ = o.tracks.map((_) => {
      if (_.kind !== "audio" || _.locked || _.clips.length === 0)
        return _;
      const A = _.clips[0];
      return {
        ..._,
        clips: [
          {
            ...A,
            beatMarkers: [...p.markers]
          },
          ..._.clips.slice(1)
        ]
      };
    }), M = e.creativeBrief.trim() || o.name;
    let O = {
      ...o,
      luts: T,
      nodeGraphs: B,
      tracks: $,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: b,
      audioMixSpec: {
        ...y,
        ducking: {
          ...y.ducking,
          dialogueTrackIds: [...y.ducking.dialogueTrackIds],
          bgmTrackIds: [...y.ducking.bgmTrackIds]
        }
      }
    };
    const L = O.tracks.find((_) => _.kind === "video");
    let K = 0;
    L && !L.locked && L.clips.length > 0 && (K = os(O, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w))
    }).cuts.length, O = ss(O, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w)),
      tier: u.tier
    }));
    const X = O.tracks.find((_) => _.kind === "subtitle"), te = O.tracks.find((_) => _.kind === "audio");
    if (X && !X.locked && X.clips[0] && te?.clips[0]) {
      const _ = M.split(/[.!?。\n]+/).map((V) => V.trim()).filter((V) => V.length > 0), A = Xn({
        scriptLines: _.length > 0 ? _ : [M],
        audioDurationSec: N,
        fps: w,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: te.id,
        audioClipId: te.clips[0].id
      });
      A.ok && (O = Yn(O, {
        trackId: X.id,
        clipId: X.clips[0].id,
        alignment: A
      }));
    }
    const ge = this.allocateNextRevision(), fe = {
      ...O,
      revision: ge
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${n} LUFS)`,
      apply: () => fe
    }), this.publishedRevision = ge, this.lastCompiledReferencePack = u.pack;
    const Ce = {
      detectedBeats: p.markers.length,
      estimatedBpm: Math.round(p.estimatedBpm || a),
      snappedCuts: K,
      elapsedMs: Number(p.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = Ce, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const we = Ie(fe);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: Ce,
      targetLufs: n,
      voiceProfileId: m.id,
      invariantsValid: we.valid,
      message: `Rough-cut ready via ${u.tier} (${p.markers.length} beats, ${K} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((N) => N.kind === "video"), a = o.tracks.filter((N) => N.kind === "audio"), r = a[0], c = a.find((N) => N.locked), d = a.reduce(
      (N, D) => N + D.clips.reduce((p, $) => p + $.beatMarkers.length, 0),
      0
    );
    if (i?.locked || c)
      return this.lastTimelineError = i?.locked && c ? `视频轨「${i.name}」与音频轨「${c.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${c.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: n,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const h = !!r?.clips.some((N) => N.beatMarkers.length > 0);
    let u = o, m = d, b = n, y = 0;
    if (!h || e.redetect) {
      const N = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), D = is(N, n, 48e3), p = ts({
        samples: D,
        sampleRateHz: 48e3,
        fps: t
      });
      m = p.markers.length, b = Math.round(p.estimatedBpm || n), y = Number(p.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map(($) => {
          if ($.kind !== "audio" || $.locked || $.clips.length === 0)
            return $;
          const M = $.clips[0];
          return {
            ...$,
            clips: [
              { ...M, beatMarkers: [...p.markers] },
              ...$.clips.slice(1)
            ]
          };
        })
      };
    }
    const f = u.tracks.find((N) => N.kind === "video");
    let I = 0;
    f && !f.locked && f.clips.length > 0 && (I = os(u, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = ss(u, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const T = this.allocateNextRevision(), B = {
      ...u,
      revision: T
    };
    this.history.execute({
      label: `Snap ${I} cuts to ${b} BPM beats`,
      apply: () => B
    }), this.publishedRevision = T;
    const w = {
      detectedBeats: m,
      estimatedBpm: b,
      snappedCuts: I,
      elapsedMs: y,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = w, this.lastTimelineError = null, this.emit(), w;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = st(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = bt[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], r = await this.consistencyEngine.compile({
      assets: i,
      locks: a,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = r.pack.promptConstraintBlock ? `${c}
${r.pack.promptConstraintBlock}` : c, h = `take_locked_${t.id}_${this.publishedRevision + 1}`, u = {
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
    }, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (b) => ({
        ...b,
        revision: m,
        assetReferences: i,
        consistencyLocks: a,
        tracks: b.tracks.map((y) => ({
          ...y,
          clips: y.clips.map(
            (f) => f.id !== t.id ? f : {
              ...f,
              takes: [...f.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = r.pack, this.lastTimelineError = null, this.emit(), {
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
    const o = ja(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Fa(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[rs];
    if (t) {
      const n = t.diagnostics.hostStatus, i = t.diagnostics.platform, a = t.diagnostics.version, r = t.diagnostics.aerenderPath, c = t.diagnostics.remoteNodeHealthy, d = n === "ready" || n === "not_installed" || n === "binary_not_executable" || n === "unsupported_platform" ? n : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof a == "string" ? a : null,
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, a = t.targetTrackId ?? n.tracks.find((m) => m.clips.some((b) => b.id === i))?.id ?? n.tracks.find((m) => m.kind === "video")?.id, c = await new ea({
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
    for (const m of c.results) {
      const b = `take_${m.variant.id}`;
      if (h[m.variant.id] = {
        isMock: m.isMock,
        takeId: b,
        ...m.resolution ? {
          resolution: `${m.resolution.width}x${m.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: m.fallbackUsed
      }, m.variant.status === "succeeded" && i) {
        const y = ta(m, c.batch, {
          takeId: b
        });
        d.push(
          oa({
            take: y,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${o.join(", ")})`,
      apply: (m) => ({
        ...m,
        revision: u,
        generationBatches: [c.batch, ...m.generationBatches],
        tracks: i && d.length > 0 ? m.tracks.map((b) => ({
          ...b,
          clips: b.clips.map(
            (y) => y.id !== i ? y : {
              ...y,
              takes: [...y.takes, ...d]
            }
          )
        })) : m.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), c;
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
    return sa({
      template: e,
      hostDiscovery: Ja(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? Xa(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const r = (await this.connectorRegistry.invokeWithPolicy(
        rs,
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
    } catch (a) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = ia({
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
                aeBridgeSchemaVersion: Qa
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
      if (r instanceof He)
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
    const o = F(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Vt(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Vt(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Vt(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Rs(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Ka(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Wa(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => qa(t, e));
    if (o) {
      const t = st(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => to(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => to(i, e, F(n, t))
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
    let r = 0;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "video" && (r = d + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${a.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(r, 0, a), {
          ...d,
          revision: c,
          tracks: h
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), a;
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
    let r = e.tracks.length;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "audio" && (r = d + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${a.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(r, 0, a), {
          ...d,
          revision: c,
          tracks: h
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), a;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const n = t.settings.fps, i = t.tracks.find((y) => y.id === e);
        if (!i)
          throw new He(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new He(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new He(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new He(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * n)),
          Math.round(o.durationFrames)
        );
        let r = Math.max(0, Math.round(o.atFrame)), c = t;
        if (o.mode === "append") {
          let y = 0;
          for (const f of i.clips)
            y = Math.max(
              y,
              f.timelineStart.value + f.sourceRange.duration.value
            );
          r = y;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((f) => {
          const I = f.timelineStart.value, T = I + f.sourceRange.duration.value;
          return I < r + a && T > r;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (f) => f.id !== e ? f : {
              ...f,
              clips: f.clips.map((I) => I.timelineStart.value + I.sourceRange.duration.value > r ? {
                ...I,
                timelineStart: F(
                  I.timelineStart.value + a,
                  n
                )
              } : I)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const y of c.tracks)
          for (const f of y.clips) d.add(f.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = h, m = 2;
        for (; d.has(u); )
          u = `${h}_${m}`, m += 1;
        const b = {
          id: u,
          name: o.label,
          sourceRange: se(
            F(0, n),
            F(a, n)
          ),
          timelineStart: F(r, n),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: se(
              F(0, n),
              F(a, n)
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
            mediaDurationFrames: a
          }
        };
        return Ct(c, e, b);
      }
    );
  }
  moveClip(e, o, t, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => Is(i, e, o, t, n)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (n) => kt(n, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => na(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => aa(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (n) => ra(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => ca(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = Vi.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), r = a?.nodes.find(
      (d) => d.id === o && d.kind === "color_grade"
    );
    if (!a || !r || r.kind !== "color_grade")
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
              (u) => u.id === o && u.kind === "color_grade" ? { ...u, params: n } : u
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
    const a = t ? vs.parse(t) : void 0, r = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${o} transition (${a.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: r,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => {
            if (h.id !== e) return h;
            const u = { ...h };
            return o === "in" ? a ? u.transitionIn = a : delete u.transitionIn : a ? u.transitionOut = a : delete u.transitionOut, u;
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
    const a = Ss.parse(o), r = Ps(a), c = Cs.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((m) => m.id !== e ? m : {
            ...m,
            metadata: {
              ...m.metadata ?? {},
              commercialMotion: {
                templateId: a,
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
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((r) => {
            if (r.id !== e) return r;
            const c = { ...r.metadata ?? {} };
            return delete c.commercialMotion, {
              ...r,
              metadata: c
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
    if (!this.history.current.tracks.flatMap((r) => r.clips).find((r) => r.id === e)) return !1;
    const i = gs.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (r) => ({
        ...r,
        revision: a,
        tracks: r.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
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
          clips: a.clips.map((r) => {
            if (r.id !== e) return r;
            const c = { ...r };
            return delete c.motion3D, delete c.postprocessing, c;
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
    if (!this.history.current.tracks.flatMap((r) => r.clips).find((r) => r.id === e)) return !1;
    const i = zi.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (r) => ({
        ...r,
        revision: a,
        tracks: r.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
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
          clips: a.clips.map((r) => {
            if (r.id !== e) return r;
            const c = { ...r };
            return delete c.mathExplainer, c;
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
    const a = Ki.parse(o), r = la(a), c = Wi.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((m) => m.id !== e ? m : {
            ...m,
            metadata: {
              ...m.metadata ?? {},
              programmaticMotion: {
                templateId: a,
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
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((r) => {
            if (r.id !== e) return r;
            const c = { ...r.metadata ?? {} };
            return delete c.programmaticMotion, {
              ...r,
              metadata: c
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
    ), a = this.history.current, r = a.nodeGraphs.find((u) => u.id === e), c = r?.nodes.find((u) => u.id === o && u.kind === "lut_3d");
    if (!r || !c || c.kind !== "lut_3d")
      return !1;
    const d = t !== null && !a.luts.some((u) => u.id === t) ? zt.find((u) => u.id === t) : void 0;
    if (t !== null && !a.luts.some((u) => u.id === t) && !d)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: h,
        luts: d && !u.luts.some((m) => m.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (b) => b.id === o && b.kind === "lut_3d" ? {
                ...b,
                params: { lutId: t, intensity: i }
              } : b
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
    const r = t ?? !a.enabled;
    if (r === a.enabled)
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
              (u) => u.id === o ? { ...u, enabled: r } : u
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
    return oo(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, a = ma(
      { ...t, revision: n },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), r = oo(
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
      apply: (c) => ({
        ...c,
        revision: n,
        exportManifests: [...c.exportManifests, a]
      })
    }), this.publishedRevision = n, this.lastExportPreview = r, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${r.fileName}）。` : `Validated ${e.toUpperCase()} export (${i} · ${r.fileName}).`, this.lastTimelineError = null, this.emit(), a;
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
    const o = this.getAuthoritativeProject(), t = qi(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), r = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", c = ne[r], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: r,
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      summaryZh: i.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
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
      updatedAtIso: a,
      ttlMs: 8e3
    }, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (m) => {
        const b = (m.pendingBotPatches ?? []).filter(
          (I) => I.patchId !== i.patchId
        ), y = (m.botPresence ?? []).filter(
          (I) => I.botId !== h.botId
        ), f = (m.botActions ?? []).slice(-49);
        return {
          ...m,
          revision: u,
          updatedAt: a,
          pendingBotPatches: [...b, i],
          botPresence: [...y, h],
          botActions: [...f, d],
          ...m.orcaConnection ? {
            orcaConnection: {
              ...m.orcaConnection,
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
      (b) => b.patchId === e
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
      a = Qi(o, i, {
        timestamp: n
      });
    } catch (b) {
      const y = b instanceof Error ? b.message : String(b);
      return this.lastTimelineError = y, this.emit(), { ok: !1, error: y };
    }
    const r = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = ne[r], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: r,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: n,
      proposalId: e
    }, h = this.allocateNextRevision(), u = a.pendingBotPatches ?? [], m = {
      ...a,
      revision: h,
      updatedAt: n,
      botPresence: (a.botPresence ?? []).map(
        (b) => b.botId === t.authorBotId ? {
          ...b,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: n
        } : b
      ),
      botActions: [...(a.botActions ?? []).slice(-49), d],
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
      apply: () => m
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
      (c) => c.patchId === e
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
      apply: (c) => ({
        ...c,
        revision: r,
        updatedAt: n,
        pendingBotPatches: [
          ...(c.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          a
        ]
      })
    }), this.publishedRevision = r, this.emit(), a;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (r) => Ji.parse(r)
    ), n = o ? Xi.parse(o) : void 0, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
  setOrcaConnection(e, o = !0) {
    const t = this.getAuthoritativeProject(), n = t.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, i = Yi.parse({
      ...n,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), r = (c) => c.id === t.id ? { ...c, revision: a, orcaConnection: {
      ...i,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: i.lastSyncAtIso
    } } : c;
    o ? this.history.execute({ label: `更新 Orca 协同状态 (${i.liveSyncPhase})`, apply: r }) : this.history.patchSnapshots(r), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const o = en.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), r = i.tracks.find((y) => y.kind === "video")?.clips ?? [], c = r[1]?.id ?? r[0]?.id ?? "clip_hero", d = r[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: ne["director-bot"].displayNameZh,
        colorHex: ne["director-bot"].colorHex,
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
        displayNameZh: ne["visual-grade-bot"].displayNameZh,
        colorHex: ne["visual-grade-bot"].colorHex,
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
        displayNameZh: ne["audio-beat-bot"].displayNameZh,
        colorHex: ne["audio-beat-bot"].colorHex,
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
        displayNameZh: ne["edit-export-bot"].displayNameZh,
        colorHex: ne["edit-export-bot"].colorHex,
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
    ], m = this.allocateNextRevision(), b = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: m,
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
        expectedRevision: m,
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
        expectedRevision: m,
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
      apply: (y) => ({
        ...y,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: m,
        updatedAt: a,
        botPresence: h,
        botActions: [...(y.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: b
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: b.map((y) => y.patchId),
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
    const n = this.getAuthoritativeProject(), i = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const c = o.includes("冷") || t.includes("cool"), d = o.includes("亮") || t.includes("bright");
      a = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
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
      const c = n.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      a = {
        patchId: i,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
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
      schemaVersion: tn,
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
    const o = Ge.parse(e);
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
    for (const m of t.pendingBotPatches ?? [])
      n.set(m.patchId, m);
    for (const m of e.pendingBotPatches ?? [])
      n.set(m.patchId, m);
    const i = /* @__PURE__ */ new Map();
    for (const m of t.botPresence ?? [])
      i.set(m.botId, m);
    for (const m of e.botPresence ?? [])
      i.set(m.botId, m);
    const a = /* @__PURE__ */ new Map();
    for (const m of t.botActions ?? [])
      a.set(m.id, m);
    for (const m of e.botActions ?? [])
      a.set(m.id, m);
    const r = new Map(
      (t.pendingTimelineProposals ?? []).map((m) => [m.proposalId, m])
    );
    for (const m of e.pendingTimelineProposals ?? [])
      r.set(m.proposalId, m);
    const c = new Map(
      (t.pendingNeedsMeCards ?? []).map((m) => [m.decisionId, m])
    );
    for (const m of e.pendingNeedsMeCards ?? [])
      c.set(m.decisionId, m);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((m) => {
      const b = t.tracks.find((I) => I.id === m.id);
      if (!b) return m;
      const y = new Set(m.clips.map((I) => I.id)), f = b.clips.filter(
        (I) => !y.has(I.id)
      );
      return f.length === 0 ? m : {
        ...m,
        clips: [...m.clips, ...f]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, u = Ge.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: h,
      tracks: d,
      botPresence: Array.from(i.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(n.values()),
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
      apply: () => u
    }), this.publishedRevision = h, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = u, this.projectLoadEpoch++, this.projectChatEpoch++), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return on(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = sn(o, e);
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
    }, i = nn(t, {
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
    const o = an.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Wo(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = rn.parse({
      ...o.budgetGuard ?? cn,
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
    const o = this.getAuthoritativeProject(), t = ln.parse({
      ...o.modelPoolConfig ?? Yt,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Yt;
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
      (i) => dn({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = un.parse({
      ...o.autoApprovePolicy ?? pn,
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
    const o = this.getAuthoritativeProject(), t = hn(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), r = Ge.parse({
        ...o,
        revision: i,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (c) => c.decisionId !== n.decisionId && c.planId !== t.proposal.planId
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
    const o = this.getAuthoritativeProject(), t = qo(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: u,
            updatedAt: n,
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (b) => b.planId !== e.plan.planId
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
        apply: (m) => ({
          ...m,
          revision: u,
          updatedAt: n,
          pendingNeedsMeCards: (m.pendingNeedsMeCards ?? []).filter(
            (b) => b.planId !== e.plan.planId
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
    }, c = qo(a, {
      plan: r,
      action: "approve_plan",
      timestampIso: n
    }), d = c.ok && !c.cancelled ? c.approvedPlan : r, h = c.ok && !c.cancelled ? c.approvalToken : t.approvalToken;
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
      const { result: r, ledger: c } = await a;
      return c && n.set(i.stepId, c), r;
    }, n);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await mn(n, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== n.id) return i;
    const a = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const u of n.stepFingerprintCache ?? [])
      c.set(u.fingerprintSha256, u);
    for (const u of i.newCacheEntries)
      c.set(u.fingerprintSha256, u);
    const d = (n.pendingNeedsMeCards ?? []).filter(
      (u) => u.planId !== t.planId
    ), h = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: r,
        permissionMode: i.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...i.newLedgerEntries.map((m) => o?.get(m.stepId) ?? m)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            Wo(u.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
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
        fingerprintSha256: Zt({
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
        fingerprintSha256: Zt({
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
        fingerprintSha256: Zt({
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
    ), i = n && e.length === 1 ? gn(t, n, e[0], o) : fn(t, e, o), a = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (u) => u.conflictId !== c.conflictId
      ),
      c
    ], h = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (u) => u.conflictId !== c.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: r,
        conflictSessions: d,
        pendingNeedsMeCards: h
      })
    }), this.publishedRevision = a, this.emit(), {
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
    const o = this.getAuthoritativeProject(), t = vn(o, e);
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
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: c,
                sourcePatches: u.sourcePatches.map((m) => ({
                  ...m,
                  expectedRevision: c
                })),
                candidates: u.candidates.map((m) => ({
                  ...m,
                  patchPayload: {
                    ...m.patchPayload,
                    expectedRevision: c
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
        }), this.publishedRevision = c, this.emit();
      }
      return t;
    }
    const n = this.allocateNextRevision(), i = n === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === t.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: n }) : c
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
    const o = this.getAuthoritativeProject(), t = bn(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Se(
      e.length > 0 ? e : Ze(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? Se(
      Ze(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...n,
      roomMode: o?.roomMode ?? n.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : n.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === t.id ? {
      ...c,
      revision: a,
      updatedAt: r,
      defaultResponderBotId: e,
      linkedBotIds: i.linkedBotIds,
      collaborationRoom: {
        ...i,
        messages: c.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: c.collaborationRoom?.executedActionBatchKeys
      }
    } : c), this.publishedRevision = a, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), n = t.collaborationRoom, i = { ...Se(
      o,
      n?.messages,
      n?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: n?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: r } = i, c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((h) => h.id === t.id ? {
      ...h,
      revision: c,
      updatedAt: d,
      linkedBotIds: a,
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
    const n = e.map((d) => Ue.parse(d)), i = this.getCollaborationRoom(o), a = {
      ...i,
      messages: [...i.messages, ...n]
    }, r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    if (t)
      this.history.execute({
        label: "追加协作消息",
        apply: (d) => ({
          ...d,
          revision: r,
          updatedAt: c,
          collaborationRoom: a
        })
      });
    else {
      const d = this.getAuthoritativeProject().id;
      this.history.patchSnapshots((h) => {
        if (h.id !== d) return h;
        const u = h.collaborationRoom ?? Se(o, [], h.defaultResponderBotId);
        return {
          ...h,
          updatedAt: c,
          revision: r,
          collaborationRoom: { ...u, messages: [...u.messages, ...n] }
        };
      });
    }
    return this.publishedRevision = r, this.emit(), a;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.emit());
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = e.flatMap(({ turnTrace: y, ...f }) => {
      const I = f.senderType === "bot" ? "assistant" : f.senderType;
      if (I === "assistant" && o?.proposeActions) {
        const B = yn(I, f.content), w = y?.actionExecution?.pendingActions ?? B?.actions ?? [], N = y?.actionExecution?.warnings ?? B?.warnings ?? [];
        if (B && (w.length || N.length)) {
          const p = {
            batchKey: ls(f.messageId, f.messageId),
            appliedCount: 0,
            skippedCount: N.length,
            proposalCount: w.length,
            summaryZh: w.length ? "待确认提案" : "未应用时间轴动作",
            status: w.length ? "proposed" : "skipped",
            warnings: N,
            pendingActions: w
          };
          return [Ue.parse({
            ...f,
            roomMessageId: B.roomMessageId ?? f.roomMessageId,
            content: B.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: f.messageId,
              state: "done",
              toolCalls: [],
              actionExecution: p
            }
          })];
        }
      }
      const T = kn(I, f.content);
      return T ? [Ue.parse({ ...f, ...T })] : [];
    });
    if (t.length === 0) return;
    const n = ({ senderType: y, senderId: f, content: I, turnTrace: T }) => Pn(y, f, T?.actionExecution?.pendingActions?.length ? JSON.stringify([I, T.actionExecution.pendingActions]) : I), i = ({ senderType: y, senderId: f, roomMessageId: I }) => I && `${y}:${f}:${I.toLowerCase()}`, a = this.getCollaborationRoom(), r = new Set(a.messages.map(({ messageId: y }) => y)), c = new Set(a.messages.map(i)), d = new Set(a.messages.map(n)), h = t.filter((y) => {
      const f = i(y), I = n(y);
      return r.has(y.messageId) || (f ? c.has(f) : d.has(I)) ? !1 : (r.add(y.messageId), c.add(f), d.add(I), !0);
    }), u = this.getAuthoritativeProject().id, m = this.projectLoadEpoch;
    if (h.length) {
      const y = this.allocateNextRevision(), f = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((I) => {
        if (I.id !== u) return I;
        const T = I.collaborationRoom ?? Se(
          Ze(I.defaultResponderBotId),
          [],
          I.defaultResponderBotId
        ), B = [...T.messages, ...h].map((w) => ({
          message: w,
          timestamp: Date.parse(w.createdAtIso) || 0
        }));
        return B.sort((w, N) => w.timestamp - N.timestamp), {
          ...I,
          revision: y,
          updatedAt: f,
          collaborationRoom: { ...T, messages: B.map(({ message: w }) => w) }
        };
      }), this.publishedRevision = y, this.emit();
    }
    if (!o?.prepareMedia) return;
    const b = () => this.isCurrentProject(u, m) && (o.isCurrent?.() ?? !0);
    for (const { messageId: y, turnTrace: f } of t) {
      if (!b()) break;
      if (!f?.actionExecution?.pendingActions?.some(({ type: w }) => w === "import_local_media")) continue;
      const I = this.getCollaborationRoom(), T = I.messages.find((w) => w.messageId === y);
      if (!T) continue;
      const B = T.turnTrace?.actionExecution;
      !B?.pendingActions?.some(({ type: w }) => w === "import_local_media") || I.executedActionBatchKeys?.includes(B.batchKey) || await this.applyChatActions(T, B, B.pendingActions, void 0, o.prepareMedia, !0, b);
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: n, actions: i, warnings: a } = In(e.content);
    if (!i.length && !a.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const r = this.getAuthoritativeProject(), c = ls(e.turnTrace.turnId, e.messageId);
    if (this.chatBatchReceipts.get(r.id, c) || r.collaborationRoom?.executedActionBatchKeys?.includes(c)) return !0;
    const d = r.permissionMode === "plan_only", h = d ? i : i.filter((b) => b.type === "propose_ai_generation"), u = {
      batchKey: c,
      appliedCount: 0,
      skippedCount: a.length,
      proposalCount: h.length,
      summaryZh: h.length ? "待确认提案" : "未应用时间轴动作",
      status: h.length ? "proposed" : "skipped",
      warnings: a,
      pendingActions: h
    }, m = { ...e, content: n || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: u } };
    return !d || t ? this.applyChatActions(m, u, i, o, t, d) : (this.commitChatActions(r, m, u), !0);
  }
  async adoptChatActions(e, o, t) {
    const n = this.history.current, i = n.collaborationRoom?.messages.find((r) => r.messageId === e), a = i?.turnTrace?.actionExecution;
    i && a?.pendingActions && Ts(a) && this.chatBatchReceipts.get(n.id, a.batchKey) !== "settled" && await this.applyChatActions(i, a, a.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, n, i, a) {
    const r = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = r.collaborationRoom?.messages.find((D) => D.messageId === e), h = d?.turnTrace?.actionExecution, u = h?.pendingMediaAuthorizations?.find((D) => D.requestId === o);
    if (!n || !a || !d || !h || !u) return;
    const m = JSON.stringify([r.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(m)) return;
    this.chatBatchesInFlight.add(m);
    const { filePath: b, targetTrack: y, startFrame: f, startSec: I, title: T } = u, B = { type: "import_local_media", filePath: b, targetTrack: y, startFrame: f, startSec: I, title: T }, w = () => this.isCurrentChatSession(r.id, c), N = async (D, p) => {
      const $ = p ? await ds([B], i, h.batchKey) : void 0;
      if (!w()) return;
      const M = $ ? h.pendingMediaAuthorizations.filter((K) => K.requestId !== o).concat($.pending) : h.pendingMediaAuthorizations, O = [...h.pendingActions ?? [], ...$?.ready ?? []], L = O.length + (M?.length ?? 0);
      this.commitChatActions(this.getAuthoritativeProject(), d, {
        ...h,
        pendingMediaAuthorizations: M,
        pendingActions: O,
        proposalCount: L,
        status: L ? "proposed" : "skipped",
        skippedCount: h.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...h.warnings ?? [], D, ...$?.warnings ?? []])]
      });
    };
    try {
      const D = Ha(r, u);
      if (D) return await N(D);
      const p = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
      if (!w()) return;
      if (!p.ok) return await N(p.error, p.refresh);
      const $ = this.getAuthoritativeProject(), M = ps($, [{ action: B, media: p.media }], o), O = Ie(M.project);
      if (!M.appliedCount || !O.valid)
        return await N(M.warnings[0] ?? O.issues[0]?.message ?? "无法插入目标轨道。");
      const L = h.pendingMediaAuthorizations.filter((te) => te.requestId !== o), K = (h.pendingActions?.length ?? 0) + L.length;
      let X;
      this.commitChatActions(M.project, d, {
        ...h,
        pendingMediaAuthorizations: L,
        proposalCount: K,
        appliedCount: h.appliedCount + M.appliedCount,
        summaryZh: M.summaryZh,
        status: "applied"
      }, () => {
        const te = n({ requestId: o, authorizeDirectory: t });
        return te.ok ? !0 : (X = te, !1);
      }), X && await N(X.error, X.refresh);
    } finally {
      this.chatBatchesInFlight.delete(m);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const o = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return o !== void 0 && this.canUndoChatActions(o) && this.undo();
  }
  async applyChatActions(e, o, t, n, i, a = !1, r = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.projectChatEpoch, h = JSON.stringify([c.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(h)) return !1;
    this.chatBatchesInFlight.add(h);
    try {
      const { ready: u, pending: m, warnings: b } = await ds(t, i, o.batchKey);
      if (!r()) return !1;
      const { edits: y, warnings: f } = a ? { edits: [], warnings: [] } : await Ua(u, n);
      if (!r() || !this.isCurrentChatSession(c.id, d)) return !1;
      const I = this.getAuthoritativeProject(), T = ps(I, y, o.batchKey), B = a ? u : u.filter((D) => D.type === "propose_ai_generation"), w = [...o.pendingMediaAuthorizations ?? [], ...m], N = B.length + w.length;
      return this.commitChatActions(T.project, e, {
        ...o,
        appliedCount: o.appliedCount + T.appliedCount,
        proposalCount: N,
        pendingActions: B,
        pendingMediaAuthorizations: w,
        skippedCount: o.skippedCount + b.length + f.length + T.warnings.length,
        warnings: [...o.warnings ?? [], ...b, ...f, ...T.warnings],
        summaryZh: T.appliedCount ? T.summaryZh : N ? "待确认提案" : "未应用时间轴动作",
        status: T.appliedCount ? "applied" : N ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(h);
    }
  }
  commitChatActions(e, o, t, n) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const b = Ie(e);
      b.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...b.issues.map(({ code: y, message: f }) => `${y}: ${f}`)]
      }, e = i);
    }
    const a = this.getCollaborationRoom(), r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = (b, y) => {
      if (b.id !== e.id) return b;
      const f = b.collaborationRoom ?? { ...a, messages: [] }, I = { ...o, turnTrace: { ...o.turnTrace, actionExecution: y } };
      return {
        ...b,
        revision: r,
        updatedAt: c,
        collaborationRoom: {
          ...f,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...f.executedActionBatchKeys ?? [], t.batchKey])],
          messages: f.messages.some((T) => T.messageId === o.messageId) ? f.messages.map((T) => T.messageId === o.messageId ? I : T) : [...f.messages, I]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, u = d(i, h), m = Ge.parse(d(e, t));
    n && !n() || (this.chatBatchReceipts.remember(m), this.history.patchSnapshots((b) => d(b, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => m }, u), this.publishedRevision = r, this.selectedClipId = m.selectedClipId ?? null, this.playhead = { ...m.playhead }, this.emit());
  }
  updateCollaborationMessageTurnState(e, o, t) {
    const n = this.getAuthoritativeProject(), i = n.collaborationRoom?.messages.find((u) => u.messageId === e);
    if (!i?.turnTrace) return;
    const a = {
      ...i,
      content: t?.content ?? i.content,
      turnTrace: {
        ...i.turnTrace,
        ...t?.trace,
        state: o,
        toolCalls: t?.toolCalls ?? i.turnTrace.toolCalls.map(
          (u) => o === "interrupted" && u.status === "running" ? { ...u, status: "interrupted" } : u
        )
      }
    };
    if (a.content === i.content && JSON.stringify(a.turnTrace) === JSON.stringify(i.turnTrace)) return;
    const r = Ue.parse(a), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (u) => {
      const m = u.collaborationRoom;
      return u.id !== n.id || !m?.messages.some((b) => b.messageId === e) ? u : {
        ...u,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...m, messages: m.messages.map((b) => b.messageId === e ? r : b) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(h) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: h }), this.publishedRevision = c, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ze(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = ys(e.content), i = eo(n), a = i ? Se() : this.getCollaborationRoom(t), r = !i && a.roomMode === "local_builtin_studio", c = Sn(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${Xt(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, m = Ue.parse({
      messageId: u,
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
      const O = r ? Cn : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: O,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: h,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([m, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: m,
        replyMessage: L,
        routedToBotIds: m.routedToBotIds,
        summaryZh: O
      };
    }
    const b = c.routedToBotIds[0], f = t.find((O) => O.botId === b)?.displayName ?? "分镜导演", I = Date.now();
    let T, B = "", w = "ovs.timeline.inspect", N = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      w = "ovs_plan_execution", N = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, B = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = c.slashCommand === "/grade" ? O || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", K = this.dispatchNaturalLanguageInstruction(L);
      T = K.patch?.patchId, w = K.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", N = K.summaryZh, B = K.summaryZh;
    }
    const D = Math.max(4, Date.now() - I), p = `msg_b_${Xt(`${u}:${b}:${d}`).slice(0, 10)}`, $ = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, M = Ue.parse({
      messageId: p,
      senderType: "bot",
      senderId: b,
      senderName: f,
      content: c.isOfflineBuiltin ? `本地预览：${B}` : B,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: h,
      ...T ? { linkedProposalId: T } : {},
      turnTrace: {
        turnId: `turn_${p}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${f}」（默认负责人保持不变）${$ > 0 ? `，读取 ${$} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${f}」生成本地预览供你确认${$ > 0 ? `，已关联 ${$} 个本地文件` : ""}。` : `已路由至默认负责人「${f}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${p}`,
            toolName: w,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: $,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: D,
            status: "succeeded",
            outputSummary: N
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([m, M], t), {
      ok: !0,
      statusCode: 200,
      userMessage: m,
      replyMessage: M,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: B,
      ...T ? { linkedPatchId: T } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return ga(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return fa(e, this.getAuthoritativeProject());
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
function hs(g, e) {
  let o = !0, t = !1, n;
  const i = async () => {
    if (!(!o || t || document.hidden)) {
      window.clearTimeout(n), t = !0;
      try {
        await g(() => o);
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
async function ir(g) {
  const { action: e, options: o, store: t, hostAdapter: n, boundProjectPath: i, bindProject: a } = g;
  let r = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (n?.isAutomaticLiveProjectPath?.(r) && (r = null), !r && n?.bindAndWatchProjectFile && (r = await a(), !r))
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
    const c = o?.repoFullName?.trim(), d = await n.runGitHubAction({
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
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? h.length > 0 && !h.every((m) => d.message.includes(m)) ? `${d.message}（${h.join(" · ")}）` : d.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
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
const Jt = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: xn,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function ms({
  store: g,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: n = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: r = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: m = "import-group",
  initialProvisioningMode: b = "safe_bridge_guided",
  initialExistingGroups: y,
  initialPluginProposalsPopoverOpen: f = !1,
  initialOrcaHostProbe: I = null,
  initialDiscoveredBots: T = null,
  initialRoomMessages: B,
  initialTheme: w = "dark",
  botClockNowMs: N
} = {}) {
  const D = R.useMemo(
    () => Rn(o),
    [o]
  ), p = R.useMemo(
    () => g ?? new sr(),
    [g]
  ), $ = R.useRef(null), [M, O] = R.useState(
    () => p.getSnapshot()
  ), [L, K] = R.useState(t), [X, te] = R.useState(w), [ge, fe] = R.useState(
    a
  ), [Ce, we] = R.useState(0), _ = va($, {
    leftHubActive: D.embedBotChat,
    rightDrawerOpen: ge
  }), [A, V] = R.useState(
    r
  ), [Pe, ze] = R.useState(
    c
  ), [at, Ke] = R.useState(!1), [rt, We] = R.useState(
    f
  ), [Pt, co] = R.useState(
    h
  ), [Ns, ae] = R.useState(null), [$s, ue] = R.useState("info"), [Os, Re] = R.useState(null), [Rt, lo] = R.useState(
    u
  ), [Ds, Ls] = R.useState(m), [ve, xt] = R.useState(b), [uo, po] = R.useState(() => y ?? []), [js, ho] = R.useState(!1), [Fs, Ne] = R.useState(!1), [Tt, Gs] = R.useState(null), qe = R.useRef(0), ct = (s) => {
    qe.current++, Gs(s);
  }, [Us, re] = R.useState(null), [Hs, pe] = R.useState("info"), [Zs, _t] = R.useState(!1), [Vs, Mt] = R.useState(!1), [zs, ce] = R.useState(null), [mo, At] = R.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [Ks, go] = R.useState(), $e = R.useRef(), [Ws, qs] = R.useState(
    null
  );
  R.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((l) => {
        !s && l && typeof l.healthy == "boolean" && qs(l);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Qs, Js] = R.useState(null), [fo, vo] = R.useState({}), be = R.useRef(/* @__PURE__ */ new Map()), lt = R.useRef(() => {
  });
  R.useEffect(() => {
    const s = be.current;
    return () => {
      s.clear(), be.current = /* @__PURE__ */ new Map();
    };
  }, [M.project.id, M.projectChatEpoch, p]);
  const [Xs, Ys] = R.useState([]), [J, dt] = R.useState(
    () => T && T.length > 0 ? T : Ze(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [ei, bo] = R.useState(
    void 0
  ), [Et, yo] = R.useState(
    n
  ), [Qe, ut] = R.useState(
    i
  ), [ti, oi] = R.useState(null), [si, ii] = R.useState("otio"), [ko, ni] = R.useState(!1), [le, ie] = R.useState(
    d
  ), [ai, ri] = R.useState(50), [xe, he] = R.useState(null), [Je, Te] = R.useState(null), [Bt, pt] = R.useState(!1), [wt, Io] = R.useState(!1), [So, Co] = R.useState(!1), [ci, Nt] = R.useState({}), [Po, Ro] = R.useState(), Oe = R.useRef(!1);
  R.useEffect(() => {
    if (Qe) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((l) => {
      s && Io(l);
    }).catch(() => {
      s && Io(!1);
    }), () => {
      s = !1;
    };
  }, [e, Qe]);
  const [li, xo] = R.useState(!1), [di, G] = R.useState(null), [ui, Q] = R.useState(null), [Xe, _e] = R.useState(
    I
  ), [To, ye] = R.useState(!1), [W, Me] = R.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [pi, hi] = R.useState(null), [mi, De] = R.useState(null), [gi, ht] = R.useState(!1), [fi, Ae] = R.useState(
    null
  );
  R.useEffect(() => (O(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    O(s);
    const l = s.project.orcaConnection?.boundProjectPath ?? null;
    l && Me((v) => v === l ? v : l);
  })), [p]), R.useEffect(() => {
    if (!e) return;
    let s = !0;
    const l = e.subscribeProjectSync((k) => {
      p.mergeExternalProjectDocument(k);
    }), v = e.subscribeProjectFileChanges?.((k) => {
      k.filePath && Me(k.filePath), k.project ? (k.liveSession ? p.applyLiveProjectDocument(k.project) : p.mergeExternalProjectDocument(k.project), De(`已同步外部更新：${k.filePath.split(/[/\\]/).pop()}`)) : k.error && p.setOrcaConnection({
        liveSyncPhase: k.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: k.error
      }, !1);
    }), S = e.onThemeChange((k) => {
      te(k);
    });
    return e.discoverStudioBots && !T ? (ye(!0), e.discoverStudioBots({ activeProjectPath: W }).then((k) => {
      if (!s) return;
      $e.current = k.groupBindingSignature;
      const P = Array.isArray(k?.discoveredBots) ? k.discoveredBots : [];
      _e(k), dt(P), bo(k?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!k?.runtimeReachable,
        connectedBotNames: P.filter(Qo).map((C) => C.botId)
      }, !1), p.syncDiscoveredStudioBots(P);
    }).catch(() => {
      s && _e(Jt);
    }).finally(() => {
      s && ye(!1);
    })) : e.probeOrcaHost && !I && (ye(!0), e.probeOrcaHost().then((k) => {
      s && (_e(k), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: k.runtimeReachable
      }, !1));
    }).catch(() => {
      s && _e(Jt);
    }).finally(() => {
      s && ye(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((k) => {
      s && (hi(k), k.boundProjectPath && Me(k.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, l(), v?.(), S();
    };
  }, [e, p, I]), R.useEffect(() => {
    if (typeof window > "u") return;
    const s = (l) => {
      const v = l.target;
      v && (v.tagName === "INPUT" || v.tagName === "TEXTAREA" || v.isContentEditable) || ((l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "z" ? (l.preventDefault(), l.shiftKey ? p.redo() : p.undo()) : (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "y" && (l.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), R.useEffect(() => {
    if (typeof window > "u" || _.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', l = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', v = (C) => {
      if (!C || typeof HTMLElement > "u" || !(C instanceof HTMLElement)) return !1;
      const j = C.tagName;
      return j === "INPUT" || j === "TEXTAREA" || j === "SELECT" || C.isContentEditable ? !0 : !!C.closest?.('[contenteditable="true"]');
    }, S = (C) => {
      if (!C || typeof Element > "u" || !(C instanceof Element)) return !1;
      if (C.closest?.(s))
        return !0;
      try {
        if (C.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, k = () => {
      if (typeof document > "u") return !1;
      const C = $.current ? [$.current, document] : [document];
      for (const j of C) {
        if (j.querySelector(l))
          return !0;
        try {
          if (j.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, P = (C) => {
      C.key === "Escape" && (C.defaultPrevented || Et || Qe || Pt || Rt || A || Pe || at || rt || v(C.target) || S(C.target) || typeof document < "u" && (v(document.activeElement) || S(document.activeElement)) || k() || (C.preventDefault(), _.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", P, !1), () => window.removeEventListener("keydown", P, !1);
  }, [
    _.expandedZone,
    _.restoreExpandedZone,
    Et,
    Qe,
    Pt,
    Rt,
    A,
    Pe,
    at,
    rt
  ]), R.useEffect(() => {
    if (!Bt) return;
    const s = M.project.settings.fps, l = ba(M.project, 15), v = setInterval(() => {
      const S = p.getSnapshot().project.playhead.value, k = S + 2 >= l ? 0 : S + 2;
      p.scrubPlayhead(F(k, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(v);
  }, [Bt, M.project.settings.fps, p]);
  const { project: E } = M, ke = st(E), $t = ke?.id === Po?.clipId ? ke?.takes.find((s) => s.id === Po?.takeId) : void 0, vi = ke && $t ? { ...ke, mediaRef: $t.mediaRef } : ke, _o = E.nodeGraphs.find((s) => s.id === ke?.nodeGraphId) ?? E.nodeGraphs[0] ?? null, Ye = E.pendingBotPatches ?? [], Mo = async (s) => {
    if (!(So || !e?.importMediaFiles)) {
      Co(!0);
      try {
        const l = await e.importMediaFiles(s);
        if (!l.length || p.getSnapshot().project.id !== E.id) return;
        if (p.importMediaFiles(l)) {
          Nt((S) => ({ ...S, ...Object.fromEntries(l.map((k) => [k.filePath, k.playbackUrl])) }));
          const v = st(p.getSnapshot().project);
          v && p.scrubPlayhead(v.timelineStart), G(`已导入 ${l.length} 个素材。`);
        }
      } catch (l) {
        Q(l instanceof Error ? l.message : "无法导入素材。");
      } finally {
        Co(!1);
      }
    }
  }, Ao = (s, l) => {
    const v = s.takeCandidates ?? [];
    p.addFalTakeCandidates(v, l), Nt((S) => ({
      ...S,
      ...Object.fromEntries(v.flatMap((k) => {
        const P = s.playbackUrls?.[k.id];
        return P ? [[k.mediaRef.uri, P]] : [];
      }))
    }));
  }, bi = async (s) => {
    if (!wt || !e?.falRunQueue || Oe.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Oe.current = !0;
    try {
      const l = await e.falRunQueue(s);
      return l.ok && p.getSnapshot().project.id === s.projectId && (l.ledgerEntry && p.recordExternalGenerationCost(l.ledgerEntry), Ao(l, s.durationSec ?? 5)), l;
    } finally {
      Oe.current = !1;
    }
  }, yi = async () => {
    if (Oe.current) return;
    const l = p.getSnapshot().activeExecutionPlan?.steps.some((C) => C.enabledByUser && !C.cacheHit && C.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !wt || !l) {
      const C = await p.executeActivePlanDemo();
      C && G(`离线演示 · ${C.messageZh}`);
      return;
    }
    const v = E.modelPoolConfig ?? Yt, S = wn(v.customFalEndpoints).filter((C) => C.modality === "video" && v.enabledModelIds.includes(C.modelId));
    Oe.current = !0;
    const k = [];
    let P = "";
    try {
      G("正在生成真实候选镜头…");
      const C = await p.executeActivePlanWithFal(async (j, x) => {
        const U = S.find((de) => de.modelId === j.providerId) ?? S.find((de) => de.category === "text-to-video");
        if (!U)
          return P = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: P } };
        const Y = Math.min(45, Math.max(2, x?.clipDurationSec ?? 5)), H = x?.params, Z = await e.falRunQueue({
          projectId: E.id,
          clipId: j.targetClipIds[0] ?? "new-shot",
          prompt: x?.prompt || j.labelZh,
          endpointIds: [U.modelId],
          durationSec: Y,
          resolution: "480p",
          confirmedMaxCostUsd: j.estimatedCostUsd,
          startImageUrl: typeof H?.startImageUrl == "string" ? H.startImageUrl : void 0,
          videoUrl: typeof H?.videoUrl == "string" ? H.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return Z.ok ? k.push({ result: Z, durationSec: Y }) : P = Z.messageZh, {
          ledger: Z.ledgerEntry,
          result: {
            ok: Z.ok,
            actualCostUsd: Z.settledCostUsd,
            outputUri: Z.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: Z.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== E.id) return;
      for (const j of k) Ao(j.result, j.durationSec);
      G(P || C?.messageZh || "生成任务未完成。");
    } catch (C) {
      Q(C instanceof Error ? C.message : "无法执行生成计划。");
    } finally {
      Oe.current = !1;
    }
  }, Ee = E.pendingNeedsMeCards ?? [], Eo = E.conflictSessions ?? [], Bo = E.conflictAuditLog ?? [], et = E.botPresence ?? [], ki = E.botActions ?? [], [Ii, wo] = R.useState(
    () => N ?? Date.now()
  ), Ot = N ?? Ii;
  R.useEffect(() => {
    if (N !== void 0 || et.length === 0) return;
    wo(Date.now());
    const s = setInterval(() => {
      wo(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [N, et]);
  const Si = et.filter(
    (s) => ya(s, Ot)
  ).length, Dt = Je?.patch ?? (xe ? Ye.find((s) => s.patchId === xe) : Ye.find((s) => !!s.gradeParams)) ?? null;
  R.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Ee)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Ee]);
  const No = R.useMemo(() => {
    const s = E.collaborationRoom ?? Se(
      J,
      B ?? [],
      E.defaultResponderBotId
    );
    return s.messages.length === 0 && B && B.length > 0 ? { ...s, messages: [...B] } : s;
  }, [
    E.collaborationRoom,
    E.defaultResponderBotId,
    J,
    B
  ]), Be = No.defaultResponderBotId ?? E.defaultResponderBotId ?? J.find((s) => s.isDefaultLead)?.botId ?? J[0]?.botId ?? null, Ci = J.find((s) => s.botId === Be) ?? null, ee = R.useMemo(
    () => J.filter(Qo),
    [J]
  );
  R.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, l = E.id;
    return go(void 0), hs(async (v) => {
      const S = p.getSnapshot().projectLoadEpoch, k = $e.current, P = qe.current, C = await s({ projectId: l }), j = () => v() && p.isCurrentProject(l, S) && P === qe.current;
      j() && !C.stale && !C.error && k === $e.current && ($e.current = C.bindingSignature, go(C.groupTitle), await p.mergeOrcaGroupHistory(C.messages, {
        proposeActions: !0,
        prepareMedia: e.prepareChatMedia,
        isCurrent: () => j() && C.bindingSignature === $e.current
      }));
    }, 3e3);
  }, [e, p, E.id, M.projectChatEpoch, Tt]);
  const $o = ee.length > 0;
  R.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !$o))
      return hs(async (l) => {
        const v = p.getSnapshot().projectLoadEpoch, S = qe.current, k = await s({ projectId: E.id });
        l() && !k.stale && S === qe.current && p.isCurrentProject(E.id, v) && p.setTeamLiveStatus(k.members);
      }, 2e3);
  }, [e, p, E.id, M.projectChatEpoch, $o, Tt]), R.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, l = be.current;
    let v = !1, S = !1, k, P = 1 / 0;
    const C = () => !v && p.isCurrentChatSession(E.id, M.projectChatEpoch), j = async (Y, H) => {
      if (!C()) return;
      const { turnTag: Z, botName: de } = Y.target, oe = H.status === "working";
      H.status !== "done" && !oe && (Y.blocked = !0);
      const z = H.activitySteps, Fe = z?.map((me) => me.kind === "tool" && me.state === "running").lastIndexOf(!0) ?? -1, mt = H.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Fe >= 0 ? `正在运行：${z?.[Fe]?.label}（第 ${Fe + 1} 步）` : `正在思考下一步…${z?.length ? `（已记录 ${z.length} 步）` : ""}`, Ut = `msg_orca_${Z}`, gt = {
        recordHistory: !1,
        content: oe ? H.interimText : H.status === "done" ? H.replyText || `「${de}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : `无法获取「${de}」的回复：${H.error ?? "Orca 对话未完成。"}`,
        trace: {
          ...z ? { activitySteps: z } : {},
          thinkingSummary: oe ? mt : void 0,
          agentStatusDetail: H.agentStatusDetail ?? (oe ? "thinking" : H.status),
          completedAtMs: oe ? void 0 : Date.now()
        },
        toolCalls: oe && !z && !H.toolCalls.length ? void 0 : H.toolCalls.map(({ name: me, state: ft }, Ht) => ({
          callId: `${Z}_${Ht}`,
          toolName: me,
          argsPreview: "",
          outputSummary: ft,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(ft) ? "failed" : /done|success|complete|finish/i.test(ft) ? "succeeded" : oe ? "running" : "interrupted"
        }))
      };
      if (H.status === "done") {
        const me = p.getCollaborationRoom().messages.find((Ht) => Ht.messageId === Ut);
        (!me?.turnTrace || await p.receiveChatActionReply({
          ...me,
          content: gt.content ?? me.content,
          turnTrace: { ...me.turnTrace, ...gt.trace, state: "done", toolCalls: gt.toolCalls ?? [] }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && C() && l.delete(Ut);
      } else p.updateCollaborationMessageTurnState(Ut, oe ? "working" : "blocked", gt);
    }, x = (Y) => {
      if (!C() || S || ![...l.values()].some((Z) => !Z.blocked)) return;
      const H = Date.now() + Y;
      H >= P || (clearTimeout(k), P = H, k = setTimeout(() => {
        P = 1 / 0, U();
      }, Y));
    }, U = async () => {
      if (!(S || !C())) {
        S = !0;
        try {
          const Y = [...l.values()].filter((Z) => Z.blocked ? !1 : Date.now() < Z.expiresAt ? !0 : (j(Z, { ...Z.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }), !1)), H = (Z) => l.has(`msg_orca_${Z.turnTag}`);
          for (let Z = 0; Z < Y.length && C(); Z += 5) {
            const de = Y.slice(Z, Z + 5).filter(({ target: z }) => H(z));
            if (!de.length) continue;
            const oe = await s.call(e, { targets: de.map(({ target: z }) => z) }).catch((z) => ({
              ok: !1,
              error: z instanceof Error ? z.message : String(z)
            }));
            if (!C()) return;
            for (const z of de) {
              if (!H(z.target)) continue;
              const Fe = oe.ok ? oe.replies.find((mt) => mt.requestId === z.target.requestId && mt.botId === z.target.botId) : void 0;
              Fe ? (z.failures = 0, await j(z, Fe)) : ++z.failures >= 3 && j(z, {
                ...z.target,
                status: "failed",
                toolCalls: [],
                error: oe.ok ? "Orca 未返回对应回执。" : oe.error
              });
            }
          }
        } finally {
          S = !1, x(1e3);
        }
      }
    };
    return lt.current = x, x(500), () => {
      v = !0, clearTimeout(k), lt.current = () => {
      };
    };
  }, [e, E.id, M.projectChatEpoch, p]);
  const Pi = R.useMemo(
    () => Tn({
      roomMode: ee.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Xe?.runtimeReachable,
      linkedBotCount: ee.length
    }),
    [ee.length, Xe?.runtimeReachable]
  );
  R.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: W,
      activeProjectRevision: E.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Be,
      linkedStudioBots: ee.map((s) => s.botId),
      permissionMode: E.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Ee.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    W,
    E.revision,
    o,
    Be,
    ee,
    E.permissionMode,
    Ee
  ]);
  const Le = () => {
    if (e?.discoverStudioBots) {
      ye(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: W
      }).then((s) => {
        $e.current = s.groupBindingSignature;
        const l = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        _e(s), dt(l), bo(s?.probeDurationMs), p.syncDiscoveredStudioBots(l), ae(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ye(!1);
      });
      return;
    }
    Ft();
  }, Ri = (s, l, v) => {
    const k = J.find((P) => P.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: k,
        projectPath: W,
        action: l,
        attachVideoStudioMcp: v
      }).then((P) => {
        Re(null), ue(P.ok ? "success" : "error"), ae(P.messageZh), P.ok && Le();
      });
      return;
    }
    dt(
      (P) => P.map((C) => {
        if (C.botId !== s) return C;
        const j = l === "bind", x = j && (C.signals.hasVideoStudioMcp || !!v);
        return {
          ...C,
          linkState: j ? x ? "linked_ready" : "needs_mcp_setup" : C.signals.hasVideoStudioMcp || C.signals.installedOvsSkills.length > 0 || C.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...C.signals,
            hasVideoStudioMcp: x,
            explicitProjectBinding: j
          }
        };
      })
    ), Re(null), ue("success"), ae(
      l === "bind" ? `已将「${k}」加入当前工程协作绑定。` : `已将「${k}」移出当前工程协作绑定。`
    );
  }, Oo = () => {
    const s = J.filter(
      (P) => P.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const l = s.filter((P) => P.linkState !== "unrelated_hidden"), v = s.filter((P) => P.linkState === "unrelated_hidden"), S = (P) => ({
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
    }), k = [];
    return l.length > 0 && k.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: l.map(S)
    }), v.length > 0 && k.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: v.map(S)
    }), k;
  }, Do = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      ho(!0), ce(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ve),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, l]) => {
        xt(s), po(
          l.length > 0 ? l : Oo()
        );
      }).catch((s) => {
        ce(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        ho(!1);
      });
      return;
    }
    y || po(Oo());
  }, Lt = (s) => {
    Ls(s), ce(null), re(null), lo(!0), Do();
  }, xi = (s) => {
    if (ce(null), e?.importOrcaGroupToProject) {
      Ne(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: W
      }).then((x) => {
        ct(x), At(x.groupName), pe("success"), re(
          x.messageZh ?? `已成功接入并绑定团队「${x.groupName}」。`
        ), x.defaultResponderBotId && p.setDefaultResponderBotId(x.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: x.linkedBotIds
        }), Le();
      }).catch((x) => {
        ce(
          x instanceof Error ? x.message : "接入团队失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    const l = uo.find((x) => x.groupId === s.groupId), v = [
      ...l?.members ?? [],
      ...J.filter((x) => x.origin === "orca_real_bot").map((x) => ({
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
      }))
    ], S = new Map(v.map((x) => [x.botId, x])), k = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((x) => S.get(x)).filter((x) => !!x) : l?.members ?? [];
    if (k.length === 0) {
      ce("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const P = k.find((x) => x.botId === s.defaultResponderBotId) ?? k[0], C = s.groupName ?? l?.name ?? "Orca 协作群", j = k.map((x) => x.displayName);
    At(C), P && p.setDefaultResponderBotId(P.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: k.map((x) => x.botId)
    }), ct({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ve,
      groupName: C,
      linkedBotIds: k.map((x) => x.botId),
      defaultResponderBotId: P?.botId ?? null,
      memberStatuses: k.map((x, U) => ({
        roleKey: `group-member-${U + 1}`,
        requestedName: x.displayName,
        displayName: x.displayName,
        botId: x.botId,
        state: x.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: x.botId === P?.botId,
        hasVideoStudioMcp: x.hasVideoStudioMcp
      })),
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Jo(
          C,
          j,
          W
        )
      } : {},
      messageZh: `已接入团队「${C}」（共 ${k.length} 位成员：${j.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    }), pe("success"), re(
      `已接入团队「${C}」（共 ${k.length} 位成员：${j.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    );
  }, Lo = async (s) => {
    ct(s), xt(s.modeUsed), At(s.groupName);
    const l = s.linkedBotIds.length, v = s.memberStatuses.length > 0 && l === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || v) {
      _t(!1), pe("success"), re(
        s.messageZh ?? `团队「${s.groupName}」全部 ${l} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Le();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await je(S) : !1) ? (_t(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (pe("info"), re(
      s.targetHintZh ?? s.messageZh ?? vt
    )) : (pe("warning"), re(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (pe("info"), re(
      s.targetHintZh ?? s.messageZh ?? vt
    ))) : (_t(!0), pe("warning"), re(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Le();
  }, Ti = (s) => {
    if (ce(null), e?.provisionTeamFromTemplate) {
      Ne(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: W
      }).then((U) => Lo(U)).catch((U) => {
        ce(
          U instanceof Error ? U.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    const l = An(s.templateId);
    if (!l) return;
    const v = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? l.members.filter((U) => s.selectedRoleKeys.includes(U.roleKey)) : l.members, S = s.groupName?.trim() || l.defaultGroupName, k = v.map((U, Y) => {
      const H = s.memberNameOverrides?.[U.roleKey]?.trim() || U.defaultName;
      return {
        roleKey: U.roleKey,
        requestedName: H,
        displayName: H,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? U.roleKey === s.defaultLeadRoleKey : Y === 0,
        hasVideoStudioMcp: !1
      };
    }), P = v.map((U, Y) => ({
      name: s.memberNameOverrides?.[U.roleKey]?.trim() || U.defaultName,
      purpose: U.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? U.roleKey === s.defaultLeadRoleKey : Y === 0
    })), C = En({
      groupName: S,
      members: P,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), j = P.map(
      (U) => Bn({
        name: U.name,
        purpose: U.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), x = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: C,
      targetHintZh: vt,
      offerCommands: j,
      modeUsed: ve,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: k,
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Jo(
          S,
          k.map((U) => U.displayName),
          W
        )
      } : {},
      messageZh: vt
    };
    Lo(x);
  }, _i = (s) => {
    if (ce(null), e?.refreshTemplateProvisioningStatus) {
      Ne(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: W
      }).then((l) => {
        ct(l), xt(l.modeUsed);
        const v = l.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        pe(v > 0 ? "success" : "info"), re(
          l.messageZh ?? `已刷新：当前已就绪 ${v} / ${l.memberStatuses.length}。`
        ), l.linkedBotIds.length > 0 && Le();
      }).catch((l) => {
        ce(
          l instanceof Error ? l.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    pe("info"), re(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Mi = (s, l) => {
    const v = async (S) => {
      if (!S.ok) {
        Re(S.botPromptText || null), ue("error"), ae(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        Mt(!1), Re(null), ue("success"), ae(S.messageZh);
        return;
      }
      if (Re(S.botPromptText), !await je(S.botPromptText)) {
        Mt(!0), ue("warning"), ae(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Mt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ue("warning"), ae(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ue("info"), ae(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: l }).then((S) => v(S)).catch((S) => {
        Re(null), ue("error"), ae(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = _n({ name: s, purpose: l }), k = Mn(s);
      v({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: k,
        messageZh: k
      });
    } catch (S) {
      Re(null), ue("error"), ae(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, jo = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: ee.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: ee.map((v) => v.botId)
    }), dt(
      (v) => v.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const l = J.find((v) => v.botId === s);
    G(
      `已将「${l?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, jt = async (s) => {
    let l = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        l = (await e.continueInOrca({
          projectPath: W ?? E.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const v = await e.openOrcaApp();
        l = v.ok ? "已打开 Orca 桌面端。" : v.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (v) {
      l = `无法打开 Orca：${v instanceof Error ? v.message : String(v)}`;
    }
    return Js(l), l;
  }, Fo = async (s, l) => {
    const v = be.current, S = () => be.current === v && p.isCurrentChatSession(E.id, M.projectChatEpoch);
    if (!S()) return;
    vo(({ [s]: P, ...C }) => C);
    let k;
    try {
      const P = E.tracks.flatMap((j) => j.clips), C = await e?.sendRoomMessage?.({
        ...l,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: E.name.slice(0, 256),
          width: E.settings.width,
          height: E.settings.height,
          fps: E.settings.fps,
          clipCount: P.length,
          durationSec: P.reduce((j, x) => Math.max(
            j,
            Ve(x.timelineStart) + Ve(x.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Be ?? void 0,
          liveProject: E
        }
      });
      if (!S()) return;
      if (C?.dispatchedTargets?.length) {
        const j = Date.now() + 6e5;
        for (const x of C.dispatchedTargets)
          v.set(`msg_orca_${x.turnTag}`, { target: x, expiresAt: j, failures: 0, blocked: !1 });
        p.appendCollaborationMessages(C.dispatchedTargets.map((x) => ({
          messageId: `msg_orca_${x.turnTag}`,
          senderType: "bot",
          senderId: x.botId,
          senderName: x.botName,
          content: `已发送给「${x.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [x.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: x.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: x.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: x.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), J, !1), lt.current(500);
      }
      C?.failedTargets?.length ? k = { error: C.error || C.messageZh, botIds: C.failedTargets.map(({ botId: j }) => j) } : !C?.ok || !C.messageId ? k = { error: C?.error ?? C?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : C.dispatchedTargets?.length || (k = { messageId: C.messageId });
    } catch (P) {
      k = { error: P instanceof Error ? P.message : String(P), botIds: l.explicitMentions };
    }
    if (k && S()) {
      const P = k;
      vo((C) => ({ ...C, [s]: P }));
    }
  }, Go = async (s) => {
    Q(null);
    const l = ys(s.content);
    if (l === "/handoff-orca") {
      await jt();
      return;
    }
    if (!eo(l) && ee.length > 0) {
      const S = `msg_u_${crypto.randomUUID()}`;
      p.appendCollaborationMessages([{
        messageId: S,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], J, !1), await Fo(S, s);
      return;
    }
    const v = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Ze(Be)
    );
    if (!v.ok) {
      Q(v.messageZh);
      return;
    }
    eo(l) && G(v.summaryZh), v.linkedPatchId && he(v.linkedPatchId);
  }, Ft = () => {
    if (!e?.probeOrcaHost) {
      _e(Jt);
      return;
    }
    ye(!0), e.probeOrcaHost().then((s) => {
      _e(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ye(!1);
    });
  }, Ai = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Ft();
    });
  }, Gt = async () => {
    const s = W ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const l = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return l.ok && l.filePath ? (Me(l.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: l.filePath,
        liveSyncPhase: "watching"
      }), De(`已绑定 Live Sync：${l.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(l.filePath).then((v) => {
        p.setGitHubBinding(v);
      }).catch(() => {
      }), l.filePath) : null;
    }
    return s;
  }, Ei = async () => {
    ht(!0), Ae(null);
    try {
      const s = await Gt();
      if (!s)
        return Ae(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const l = s.split(/[/\\]/).pop() ?? s;
      return Ae(
        `已保存到独立工程目录（${l}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Ae(St(s)), null;
    } finally {
      ht(!1);
    }
  }, Uo = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), Me(s.filePath), De(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((l) => {
        p.setGitHubBinding(l);
      }));
    });
  }, Ho = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, W, s).then((l) => {
      l.ok && l.filePath && (l.filePath !== W && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: l.filePath, liveSyncPhase: "watching" }), Me(l.filePath), De(`已保存：${l.filePath.split(/[/\\]/).pop()}`));
    });
  }, Bi = (s) => {
    xo(!0), Q(null), p.runFourBotDemoPipeline({ templateId: s }).then((l) => {
      const v = (/* @__PURE__ */ new Date()).toISOString(), S = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: ne["director-bot"].displayNameZh,
        content: l.messageZh,
        mentions: [],
        routedToBotIds: [...l.activeBotRoles],
        sourceCarrier: o,
        ...l.patchIds[0] ? { linkedProposalId: l.patchIds[0] } : {},
        createdAtIso: v
      };
      p.appendCollaborationMessages([S], J), G(
        `${l.messageZh}（耗时 ${(l.elapsedMs / 1e3).toFixed(2)}s）`
      ), l.patchIds[0] && he(l.patchIds[0]);
    }).finally(() => {
      xo(!1);
    });
  }, wi = (s, l) => {
    ht(!0), Ae(null), ir({
      action: s,
      options: l,
      store: p,
      hostAdapter: e,
      boundProjectPath: W,
      bindProject: Gt
    }).then((v) => {
      Ae(v.statusMessage);
    }).catch((v) => {
      Ae(St(v));
    }).finally(() => {
      ht(!1);
    });
  }, Zo = (s) => {
    Q(null);
    const l = p.acceptBotPatch(s);
    if (!l.ok) {
      Q(l.error ?? "采纳提案失败");
      return;
    }
    xe === s && he(null), G("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, tt = (s, l, v) => {
    if (Q(null), l.actionType === "apply_conflict_candidate" && s.conflictId) {
      const S = typeof l.payload?.candidateId == "string" ? l.payload.candidateId : void 0, k = p.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: p.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: S
      });
      k.ok ? (Te(null), G(
        `已采纳冲突方案（${k.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : Q(k.messageZh);
      return;
    }
    if (l.actionType === "approve_plan" || l.actionType === "downgrade_local" || l.actionType === "raise_cap" || l.actionType === "cancel") {
      const S = typeof l.payload?.timelineProposalId == "string" ? l.payload.timelineProposalId : null;
      if (S) {
        if (l.actionType === "cancel")
          p.rejectTimelineEditProposal(S), G("已取消本次时间线提案，原镜头保持不变。");
        else if (l.actionType === "approve_plan") {
          const P = p.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          P.ok ? G("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(P.messageZh);
        } else {
          const P = p.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          P.ok ? G("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(P.messageZh);
        }
        return;
      }
      const k = p.getSnapshot().activeExecutionPlan;
      if (k && (!s.planId || k.planId === s.planId)) {
        const P = typeof l.payload?.runCostCapUsd == "number" ? l.payload.runCostCapUsd : void 0, C = p.approveExecutionPlan({
          plan: k,
          action: l.actionType,
          ...v ? { stepOverrides: v } : {},
          ...P !== void 0 ? { raisedRunCostCapUsd: P } : {}
        });
        if (!C.ok) {
          Q(C.messageZh);
          return;
        }
        if (C.cancelled) {
          G(C.messageZh);
          return;
        }
        yi();
        return;
      }
      if (l.payload?.redoBots) {
        p.dismissNeedsMeCard(s.decisionId), G("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      p.dismissNeedsMeCard(s.decisionId), G("已按你的选择处理待决策项。");
    }
  }, Vo = (s, l) => {
    const v = l.trim();
    if (!v) return;
    if (v.includes("本地") || v.includes("免费") || v.includes("0")) {
      const k = s.options.find((P) => P.actionType === "downgrade_local");
      if (k) {
        tt(s, k);
        return;
      }
    }
    if (v.includes("取消") || v.includes("停止") || v.includes("保留")) {
      const k = s.options.find((P) => P.actionType === "cancel");
      if (k) {
        tt(s, k);
        return;
      }
    }
    const S = s.options.find((k) => k.recommended) ?? s.options[0];
    S && (tt(s, S), G(`已收到自由回复「${v}」，按推荐路径继续执行。`));
  }, zo = (s) => {
    const l = p.rollbackConflictResolution({
      auditId: s,
      expectedRevision: p.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!l.ok) {
      Q(l.messageZh);
      return;
    }
    Q(null), G(
      `已一键撤销合并（耗时 ${l.elapsedMs}ms），原有时间线与 ${l.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Ni = async (s, l) => {
    let v = l?.overlayAssets;
    if (s === "local-render" && !v && e?.captureOverlayAssets) {
      const k = p.getSnapshot().project, P = p.exportProvider.createDefaultLocalRenderSpec(k, l?.localRender);
      v = await e.captureOverlayAssets(k, P, {
        outputDir: l?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...l, overlayAssets: v });
    const S = p.getSnapshot().lastExportPreview;
    if (e && S) {
      const k = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${S.fileName}.txt` : S.fileName,
        mimeType: S.mimeType,
        ...k ? { bytes: k.encode(S.content) } : {}
      });
    }
  }, je = async (s) => {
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
  return /* @__PURE__ */ q.jsxs(
    "div",
    {
      ref: $,
      className: `workbench-root aio-workbench-root ${D.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: _.layoutStyle,
      "data-theme": X,
      "data-locale": L,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(D.embedBotChat),
      "data-resizing": String(_.isResizing),
      "data-expanded-zone": _.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ q.jsx(
          ka,
          {
            projectName: E.name,
            locale: L,
            carrierMode: o,
            linkedGroupLabel: mo ?? (ee.length > 0 ? `Orca 协作群 · ${ee.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Ci?.displayName ?? null,
            splitCompareOpen: le,
            pluginProposalsOpen: rt,
            orcaConnection: E.orcaConnection,
            orcaHostProbe: Xe,
            activeBotCount: Si,
            pendingProposalCount: Ye.length,
            pendingNeedsMeCount: Ee.length,
            githubBinding: E.githubBinding,
            orcaPopoverOpen: A,
            githubPopoverOpen: Pe,
            systemPopoverOpen: at,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              Ke(!1), We(!1), V((s) => !s);
            },
            onToggleGitHubPopover: () => {
              Ke(!1), We(!1), ze((s) => !s);
            },
            onToggleSplitCompare: () => ie((s) => !s),
            onTogglePluginProposals: () => {
              Ke(!1), We((s) => !s);
            },
            onOpenExportModal: () => {
              ii("otio"), yo(!0);
            },
            onToggleLocale: () => K((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              V(!1), ze(!1), We(!1), Ke((s) => !s);
            }
          }
        ),
        !D.embedBotChat && /* @__PURE__ */ q.jsx(
          Ia,
          {
            open: rt,
            locale: L,
            pendingPatches: Ye,
            pendingNeedsMeCards: Ee,
            activeExecutionPlan: M.activeExecutionPlan,
            conflictSessions: Eo,
            autoApprovePolicy: E.autoApprovePolicy,
            conflictAuditLog: Bo,
            rolledBackAuditIds: E.rolledBackAuditIds ?? [],
            activeComparePatchId: le ? Dt?.patchId ?? null : null,
            activeCompareCandidateId: le ? Je?.candidateId ?? null : null,
            onClose: () => We(!1),
            onAcceptPatch: Zo,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), xe === s && he(null);
            },
            onToggleComparePatch: (s) => {
              Te(null), le && xe === s ? ie(!1) : (he(s), ie(!0));
            },
            onSelectNeedsMeOption: tt,
            onFreeformNeedsMeReply: Vo,
            onToggleSplitCompareCandidate: (s, l) => {
              le && Je?.candidateId === s ? (ie(!1), Te(null)) : (he(null), Te({ candidateId: s, patch: l }), ie(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: zo
          }
        ),
        /* @__PURE__ */ q.jsx(
          Sa,
          {
            open: A,
            locale: L,
            projectName: E.name,
            orcaHostProbe: Xe,
            orcaConnection: E.orcaConnection,
            discoveredBots: J,
            boundProjectPath: W,
            probing: To,
            onClose: () => V(!1),
            onRecheckHost: Ft,
            onOpenOrcaApp: jt,
            onImportTeam: () => {
              V(!1), Lt("import-group");
            },
            onBindAndWatchProject: Gt,
            onCopyText: je
          }
        ),
        /* @__PURE__ */ q.jsx(
          Ca,
          {
            open: Pe,
            locale: L,
            githubBinding: E.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(W) ? null : W,
            busy: gi,
            statusMessage: fi,
            onClose: () => ze(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Ei : void 0,
            onRunAction: wi
          }
        ),
        /* @__PURE__ */ q.jsx(
          Pa,
          {
            open: at,
            locale: L,
            revision: E.revision,
            invariantsValid: M.invariants.valid,
            boundProjectPath: W,
            diagnostics: pi,
            statusNote: mi,
            onClose: () => Ke(!1),
            onOpenProjectFile: e?.openProjectFile ? Uo : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                pt(!1), Ro(void 0), Nt({}), ie(!1), G(null), Q(null), Me(s.orcaConnection?.boundProjectPath ?? null), De("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                De(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Ho() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Ho(!0) : void 0,
            onOpenModelSettings: () => ut(!0)
          }
        ),
        /* @__PURE__ */ q.jsxs(
          "div",
          {
            className: `aio-main-stage ${D.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              D.embedBotChat && /* @__PURE__ */ q.jsx(
                Ra,
                {
                  canUndoChatActions: (s) => p.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    p.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    p.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, l, v) => {
                    p.confirmChatMedia(
                      s,
                      l,
                      v,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  teamLiveStatus: M.teamLiveStatus,
                  locale: L,
                  demoBusy: li,
                  demoStatusMessage: di,
                  pendingPatches: Ye,
                  takeProposals: M.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: le ? Dt?.patchId ?? null : null,
                  activeCompareCandidateId: le ? Je?.candidateId ?? null : null,
                  guardrailMessage: ui,
                  permissionMode: E.permissionMode,
                  budgetGuard: E.budgetGuard,
                  costLedger: E.costLedger,
                  activeExecutionPlan: M.activeExecutionPlan,
                  pendingNeedsMeCards: Ee,
                  conflictSessions: Eo,
                  autoApprovePolicy: E.autoApprovePolicy,
                  conflictAuditLog: Bo,
                  rolledBackAuditIds: E.rolledBackAuditIds,
                  roomTitle: mo,
                  orcaGroupTitle: Ks,
                  roomMode: ee.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Xe?.runtimeReachable,
                  discoveredBots: J,
                  defaultResponderBotId: Be,
                  roomMessages: No.messages,
                  harnessManifest: Pi,
                  continueInOrcaNote: Qs,
                  orcaDispatchFeedback: fo,
                  queuedFollowUps: Xs,
                  nativeFollowUp: ee.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: jo,
                  onOpenManageBotsDrawer: () => co(!0),
                  onOpenImportOrcaGroupWizard: () => Lt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Lt("create-template"),
                  onContinueInOrca: jt,
                  canRetryOrcaReply: (s) => !!be.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const l = be.current.get(s);
                    l?.blocked && (l.blocked = !1, l.failures = 0, l.expiresAt = Date.now() + 2 * 6e4, p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: `正在重新获取「${l.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), lt.current(0));
                  },
                  onRetryOrcaDispatch: (s) => {
                    const l = fo[s.messageId];
                    l && "error" in l && Fo(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: l.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Go,
                  onInterruptTurn: (s) => {
                    const l = be.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !l }), G(l ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Ys((l) => [...l, s]), G(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Bi,
                  onSendInstruction: (s) => void Go({ content: s }),
                  onAcceptPatch: Zo,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), xe === s && he(null);
                  },
                  onToggleComparePatch: (s) => {
                    Te(null), le && xe === s ? ie(!1) : (he(s), ie(!0));
                  },
                  onPromoteTakeProposal: (s, l) => {
                    p.promoteTake(s, l);
                  },
                  onChangePermissionMode: (s) => {
                    p.setExecutionPermissionMode(s), G({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, l) => {
                    const v = E.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(v, l);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: l,
                      cycleCostCapUsd: S
                    }), G(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${l.toFixed(2)} / 周期上限 $${S.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    Q(null);
                    const s = p.runDemoCostApprovalScenario();
                    G(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    Q(null);
                    const s = p.runDemoMultiBotConflictScenario();
                    G(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    Q(null), p.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && G(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: tt,
                  onFreeformNeedsMeReply: Vo,
                  onToggleSplitCompareCandidate: (s, l) => {
                    le && Je?.candidateId === s ? (ie(!1), Te(null)) : (he(null), Te({ candidateId: s, patch: l }), ie(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: zo,
                  shotRoutingPreview: ti,
                  onOpenModelSettings: () => ut(!0),
                  onTriggerShotRoutingPreview: () => {
                    Q(null);
                    const s = p.previewShotModelRouting(!0);
                    oi(s);
                    const l = s.filter(
                      (S) => S.chosenChannel === "local_motion_graphic_ae"
                    ).length, v = s.reduce(
                      (S, k) => S + k.estimatedCostUsd,
                      0
                    );
                    G(
                      `智能选模完成：${l} 个镜头使用本地动效 $0.00，${s.length - l} 个镜头选用已勾选的 fal 模型（预估 $${v.toFixed(2)}）。${s.some((S) => S.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              D.embedBotChat && _.expandedZone === "none" && /* @__PURE__ */ q.jsx(
                Kt,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: L === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: _.leftHubWidth,
                  min: _.bounds.leftMin,
                  max: _.bounds.leftMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setLeftHubWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ q.jsx(
                xa,
                {
                  locale: L,
                  embedBotChat: D.embedBotChat,
                  project: E,
                  activeClip: vi,
                  auditioning: !!$t,
                  activeGraph: _o,
                  playbackUrls: ci,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: W,
                  luts: E.luts,
                  playhead: E.playhead,
                  isPlaying: Bt,
                  canUndo: M.canUndo,
                  canRedo: M.canRedo,
                  cursorsHidden: ko,
                  splitCompareOpen: le,
                  splitPositionPct: ai,
                  comparePatch: Dt,
                  isExpanded: _.expandedZone === "preview",
                  onToggleExpand: _.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Mo(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Uo : void 0,
                  onGenerateFirstShot: () => {
                    _.restoreExpandedZone(), fe(!0), we((s) => s + 1);
                  },
                  onTogglePlay: () => pt((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => ni((s) => !s),
                  onToggleSplitCompare: () => ie((s) => !s),
                  onChangeSplitPosition: ri
                }
              ),
              ge && _.expandedZone === "none" && /* @__PURE__ */ q.jsx(
                Kt,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: L === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: _.rightDrawerWidth,
                  min: _.bounds.rightMin,
                  max: _.bounds.rightMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setRightDrawerWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ q.jsx(
                Ta,
                {
                  generationCard: /* @__PURE__ */ q.jsx(
                    _a,
                    {
                      project: E,
                      clip: ke,
                      focusPrompt: Ce,
                      queueAvailable: !!e?.falRunQueue,
                      ready: wt,
                      quote: e?.falQuote,
                      run: bi,
                      adopt: (s) => {
                        const l = p.adoptFalTake(s);
                        return l && pt(!1), l;
                      },
                      audition: (s, l) => {
                        pt(!1), Ro({ clipId: s, takeId: l }), p.selectClip(s);
                        const v = st(p.getSnapshot().project);
                        v && p.scrubPlayhead(v.timelineStart);
                      },
                      openSettings: () => ut(!0)
                    }
                  ),
                  locale: L,
                  connectedMemberCount: ee.filter((s) => !s.paused).length,
                  open: ge,
                  project: E,
                  activeClip: ke,
                  activeGraph: _o,
                  luts: E.luts,
                  onToggleOpen: () => fe((s) => !s),
                  onUpdateColorGrade: (s, l, v) => p.updateColorGrade(s, l, v),
                  onUpdateLut3d: (s, l, v, S) => p.updateLut3d(s, l, v, S),
                  onUpdateAudioMix: (s, l, v) => {
                    const S = E.tracks.filter((k) => k.kind === "audio").map((k) => k.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: l,
                        attenuationDb: v,
                        bgmTrackIds: S
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    p.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, l) => {
                    p.renderAeMotionLayer(s, l);
                  },
                  onSetClipTransition: (s, l, v) => {
                    p.setClipTransition(s, l, v);
                  },
                  onApplyCommercialMotion: (s, l, v) => {
                    p.applyCommercialMotionTemplate(s, l, v);
                  },
                  onClearCommercialMotion: (s) => {
                    p.clearCommercialMotionTemplate(s);
                  },
                  onApplyMotion3D: (s, l) => {
                    p.applyMotion3DScene(s, l);
                  },
                  onClearMotion3D: (s) => {
                    p.clearMotion3DScene(s);
                  },
                  onApplyProgrammaticMotion: (s, l, v) => {
                    p.applyProgrammaticMotionTemplate(s, l, v);
                  },
                  onClearProgrammaticMotion: (s) => {
                    p.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: Ws,
                  onApplyMathExplainer: (s, l) => {
                    p.applyMathExplainerScene(s, l);
                  },
                  onClearMathExplainer: (s) => {
                    p.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, l, v) => {
                    p.upsertSubtitleCue(s, l, v);
                  }
                }
              )
            ]
          }
        ),
        _.expandedZone === "none" && /* @__PURE__ */ q.jsx(
          Kt,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: L === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: _.timelineHeight,
            min: _.bounds.timelineMin,
            max: _.bounds.timelineMax,
            onResizeStart: () => _.setIsResizing(!0),
            onResize: _.setTimelineHeight,
            onResizeEnd: () => _.setIsResizing(!1),
            onReset: _.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ q.jsx(
          Ma,
          {
            onImportMedia: e?.importMediaFiles ? () => void Mo() : void 0,
            importingMedia: So,
            locale: L,
            project: E,
            tracks: E.tracks,
            playhead: E.playhead,
            selectedClipId: E.selectedClipId ?? null,
            botPresence: et,
            botActions: ki,
            canUndo: M.canUndo,
            canRedo: M.canRedo,
            lastTimelineError: M.lastTimelineError,
            nowMs: Ot,
            trackDensity: _.trackDensity,
            onChangeTrackDensity: _.setTrackDensity,
            isExpanded: _.expandedZone === "timeline",
            onToggleExpand: _.toggleExpandTimeline,
            onSelectClip: (s) => p.selectClip(s),
            onScrubPlayhead: (s) => p.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => p.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, l) => p.splitClipAtFrame(s, l),
            onMoveClip: (s, l, v) => p.moveClip(s, l, v),
            onTrimClip: (s, l, v) => p.trimClip(s, l, v),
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
            onInsertMediaClip: (s, l) => {
              p.insertMediaClip(s, l);
            },
            onUpsertSubtitleCue: (s, l, v) => {
              p.upsertSubtitleCue(s, l, v);
            },
            onUndo: () => p.undo(),
            onRedo: () => p.redo(),
            onBeginTimelineTransaction: () => p.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              p.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ q.jsx(
          Aa,
          {
            presence: et,
            containerRef: $,
            hidden: ko,
            nowMs: Ot
          }
        ),
        /* @__PURE__ */ q.jsx(
          Ea,
          {
            hostAdapter: e,
            project: E,
            open: Et,
            initialFormat: si,
            manifests: E.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => yo(!1),
            onPlanExport: Ni
          }
        ),
        /* @__PURE__ */ q.jsx(
          Ba,
          {
            open: Qe,
            locale: L,
            modelPoolConfig: E.modelPoolConfig,
            budgetGuard: E.budgetGuard,
            costLedger: E.costLedger,
            cycleSpentUsd: E.cycleSpentUsd,
            onClose: () => ut(!1),
            onUpdateModelPool: (s) => {
              const l = p.updateModelPoolConfig(s);
              G(
                `已更新模型池配置：共勾选 ${l.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const l = p.updateBudgetGuard(s);
              G(
                `已保存三档额度上限：单次 $${l.runCostCapUsd.toFixed(2)} / 工程 $${l.projectCostCapUsd.toFixed(2)} / 周期 $${l.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: je,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        D.embedBotChat && /* @__PURE__ */ q.jsx(
          wa,
          {
            open: Pt,
            locale: L,
            discoveredBots: J,
            defaultResponderBotId: Be,
            probeDurationMs: ei,
            refreshing: To,
            statusMessage: Ns,
            statusTone: $s,
            handoffPromptText: Os,
            autoExpandPrompt: Vs,
            onClose: () => co(!1),
            onRefresh: Le,
            onAuthorizeBot: Ri,
            onSetDefaultLead: jo,
            onProposeNewBot: Mi,
            onCopyPrompt: je
          }
        ),
        D.embedBotChat && /* @__PURE__ */ q.jsx(
          Na,
          {
            open: Rt,
            initialTab: Ds,
            locale: L,
            provisioningMode: ve,
            existingGroups: uo,
            discoveredBots: J,
            loadingGroups: js,
            busy: Fs,
            provisioningResult: Tt,
            statusMessage: Us,
            statusTone: Hs,
            errorMessage: zs,
            autoExpandPrompt: Zs,
            onClose: () => lo(!1),
            onRefreshGroups: Do,
            onImportGroup: xi,
            onProvisionTemplate: Ti,
            onRefreshTemplateStatus: _i,
            onCopyGuidedSetup: je,
            onOpenOrcaApp: Ai
          }
        )
      ]
    }
  );
}
const lr = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "2fae202eb28e354f46c483d01b07a3c4f75d9f9a",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Nn
});
function dr(g, e) {
  const o = $i.createRoot(g);
  return o.render(Ko.createElement(ms, e)), {
    rerender(t) {
      o.render(Ko.createElement(ms, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  hr as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  mr as ActiveStudioSessionPointerSchema,
  gr as BANNED_TEAM_JARGON_TOKENS,
  ne as BOT_ROLE_DEFAULTS,
  fr as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Xi as BotActionEventSchema,
  vr as BotDrivenParameterPatchSchema,
  Ji as BotPresenceStateSchema,
  br as CLIP_TRANSITION_PRESET_IDS,
  tc as COMMERCIAL_MOTION_TEMPLATES,
  oc as COMMERCIAL_MOTION_TEMPLATE_IDS,
  yr as ClipTransitionPresetIdSchema,
  vs as ClipTransitionSchema,
  kr as CollaborationRoomStateSchema,
  Cs as CommercialMotionBaseParamsSchema,
  Ss as CommercialMotionTemplateIdSchema,
  Ir as DEFAULT_FAL_MODEL_CATALOG,
  Yt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Sr as DEFAULT_POSTPROCESSING_STACK,
  en as GitHubBindingStateSchema,
  Cr as GitHubBotActionRequestSchema,
  Pr as MATH_EXPLAINER_TEMPLATES,
  Rr as MATH_EXPLAINER_TEMPLATE_IDS,
  xr as MIT_GL_TRANSITION_MANIFEST,
  sc as MOTION_3D_PRESETS,
  Tr as MOTION_3D_PRESET_IDS,
  zi as MathExplainerSceneSchema,
  Di as Motion3DPresetIdSchema,
  gs as Motion3DSceneSchema,
  Aa as MultiBotCursorLayer,
  _r as NeedsMeDecisionCardSchema,
  xn as ORCA_PLUGIN_INSTALL_COMMAND,
  Nn as OVS_CORE_SCHEMA_VERSION,
  Mr as OrcaBotServerInfoSchema,
  Ar as OrcaHostProbeResultSchema,
  Er as OrcaHostProbeResultV2Schema,
  Br as PRESET_VIDEO_TEAM_TEMPLATES,
  ic as PROGRAMMATIC_MOTION_TEMPLATES,
  wr as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Nr as PluginSidebarCockpitStateSchema,
  $r as PostprocessingStackSchema,
  Wi as ProgrammaticMotionParamsSchema,
  Or as ProgrammaticMotionSceneSchema,
  Ki as ProgrammaticMotionTemplateIdSchema,
  Ge as ProjectDocumentSchema,
  Dr as ProposeNewStudioBotResultSchema,
  Lr as StudioBotCapabilityRecordSchema,
  jr as StudioCarrierModeSchema,
  Fr as StudioHostCapabilitiesSchema,
  vt as TEAM_CREATION_HANDOFF_HINT_ZH,
  Gr as TeamProvisioningError,
  Ur as TeamProvisioningResultSchema,
  lr as VENDOR_PROVENANCE,
  ms as WorkbenchApp,
  sr as WorkbenchStore,
  Qi as applyConfirmedBotPatchToProject,
  nn as applyTimelineEditProposalInProject,
  Hr as assertSafeCliBotRef,
  Jo as buildGuidedGroupSetupPayload,
  Zr as buildMultiBotCollabPrompt,
  Bn as buildSanitizedOfferCommand,
  _n as buildSingleBotCreationPromptZh,
  Mn as buildSingleBotCreationTargetHintZh,
  En as buildTeamCreationBotPromptZh,
  Vr as classifyStudioBotLinkState,
  Ze as createBuiltinLocalPerspectiveBots,
  Se as createDefaultCollaborationRoomState,
  Tn as createDefaultHarnessManifest,
  zr as createDefaultPostprocessingStack,
  Kr as createInitialProject,
  F as createRationalTime,
  Rn as createStudioHostCapabilities,
  se as createTimeRange,
  qi as fromBridgeV1ApplyBotPatch,
  Wr as fromBridgeV1GitHubSyncAction,
  qr as getMitTransitionManifestEntry,
  qn as getMotion3DPreset,
  la as getProgrammaticMotionTemplate,
  on as inspectTimelineForProject,
  ya as isBotPresenceActive,
  nc as listCommercialMotionTemplates,
  Qr as listMitTransitionPresets,
  ac as listMotion3DPresets,
  rc as listProgrammaticMotionTemplates,
  dr as mountWorkbenchUi,
  sn as proposeTimelineEditInProject,
  lc as resolveActiveClipTransitionAtPlayhead,
  dc as resolveClipCommercialMotion,
  Sn as routeRoomMessage,
  Jr as sanitizeSafeCliBotRef,
  Xr as searchOfflineFalModels,
  dn as selectModelForShot,
  Yr as toBridgeV1Snapshot,
  Ie as validateProjectInvariants
};
