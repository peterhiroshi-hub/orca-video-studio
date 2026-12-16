/* Bundled offline from IcestoneTech/video-studio-core@5b838d3a6eb0a95b253b61e996879e11f3b34bec (@ovs/workbench-ui) */
import { r as R, j as q, c as Oi, R as Wo } from "./react-vendor.js";
import { aE as eo, K as no, h as se, Y as nt, U as Di, J as ze, aF as Li, M as fs, i as F, aG as vs, aH as bs, v as Ce, aI as Se, u as ys, x as ji, aJ as Fi, createBlankStudioProject as Gi, ProjectDocumentSchema as Ue, n as Ui, o as Hi, aK as Zi, aL as Vi, aM as zi, MathExplainerSceneSchema as Ki, e as Wi, d as qi, aN as Qi, a5 as ae, ak as Ji, aO as Xi, aP as Yi, aQ as ea, aR as ta, a as oa, aS as sa, aT as ia, aU as aa, aV as na, ac as qo, aC as ra, ag as ca, aW as la, ay as to, aX as da, aY as ua, ab as pa, aZ as ha, a_ as Qo, a$ as ma, b0 as Vt, b1 as ga, b2 as fa, b3 as va, b4 as ba, ae as Ve, b5 as He, b6 as ya, b7 as ka, parseOvsActionsFromReply as Ca, b8 as ks, routeRoomMessage as Sa, ah as Ia, orcaHistoryFingerprint as Pa, b9 as oo, ba as Ra, ad as Jo, an as xa, af as Ta, bb as _a, bc as Ma, bd as Aa, be as Ba, bf as Ea, bg as Xo, ax as wa, bh as bt, O as Na } from "./core-schema.js";
import { bi as fr, bj as vr, bk as br, bl as yr, bm as kr, a0 as Cr, bn as Sr, bo as Ir, at as Pr, bp as Rr, bq as xr, MATH_EXPLAINER_TEMPLATES as Tr, MATH_EXPLAINER_TEMPLATE_IDS as _r, D as Mr, br as Ar, bs as Br, bt as Er, bu as wr, bv as Nr, aD as $r, bw as Or, bx as Dr, c as Lr, by as jr, bz as Fr, bA as Gr, bB as Ur, bC as Hr, bD as Zr, bE as Vr, bF as zr, ao as Kr, bG as Wr, bH as qr, createInitialProject as Qr, bI as Jr, N as Xr, bJ as Yr, bK as ec, as as tc, a3 as oc } from "./core-schema.js";
import { D as $a, q as Oa, s as Da, v as La, t as ja, u as Fa, w as Ga, x as Ua, y as Ha, A as Za, B as Va, z as za, E as Ka, F as Wa, G as Cs, H as Pt, I as so, J as Ss, K as Ct, m as qa, d as Is, f as Ps, g as Rs, T as Ze, L as xs, O as Qa, Q as Yo, R as es, S as Ja, U as St, V as ts, X as os, Y as ss, Z as is, _ as Xa, $ as Ya, a0 as en, a1 as tn, a2 as on, a3 as sn, a4 as an, a5 as zt, a6 as nn, a7 as rn, a8 as cn, a9 as ln, n as dn } from "./ovs-engines.js";
import { o as ic, aa as ac, M as nc, P as rc, ab as cc, ac as lc, ad as dc } from "./ovs-engines.js";
import { r as un, p as pn, b as io, g as hn, I as mn, W as Ts, B as gn, d as Kt, a as Wt, D as yt, s as as, f as it, c as fn, e as vn, h as bn, u as yn, i as kn, m as Cn, j as Sn, A as In, P as Pn, O as Rn, G as xn, S as Tn, k as _n, l as qt, n as Mn, o as An, F as Bn, q as En, M as wn, E as Nn, t as $n, v as On, T as Dn, w as It } from "./workbench-components.js";
import { x as pc, y as hc } from "./workbench-components.js";
const ns = "ovs.webgpu-compositor", rs = "ovs.export-interop", cs = $a.id, ro = {
  serializeProjectToOtio: Ga,
  validateOtioDocument: Fa,
  exportProjectToFcpxml: ja,
  validateFcpxmlDocument: La,
  createDefaultLocalRenderSpec: Da,
  planFfmpegRender: Oa
}, Ln = [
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
function ls(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = Ln.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", r = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Wa;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: r,
    notice: c,
    coveredCapabilities: a
  };
}
function jn() {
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
      const m = Date.now(), e = await pn(), o = Math.max(0, Date.now() - m);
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
    async invoke(m) {
      return un(m);
    }
  };
}
function Fn(m = ro) {
  return {
    manifest: {
      id: rs,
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
        connectorId: rs,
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
      return io(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function Gn(m = {}, e = {}) {
  const o = e.exportProvider ?? ro, t = new Ua(m);
  return t.register(jn()), t.register(Fn(o)), Ha(t, e.aiProviders), t.register(new Za(e.aeBridge)), t.register(new Va()), t.register(new za()), t.register(Ka()), t;
}
function Un(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Cs(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Hn(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Cs(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function ds(m, e) {
  return JSON.stringify([m, e]);
}
function _s(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function us(m, e, o) {
  const t = [], a = [], i = [], n = /* @__PURE__ */ new Set();
  for (const r of m) {
    if (r.type !== "import_local_media") {
      t.push(r);
      continue;
    }
    const { targetTrack: c, startFrame: d, startSec: h, title: u } = r, v = (C) => JSON.stringify([
      C.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      d,
      d === void 0 ? h : void 0,
      u
    ]), f = v(r.filePath);
    if (n.has(f)) continue;
    const y = e ? await e(r, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: r.filePath };
    if ("error" in y) {
      i.push(y.error);
      continue;
    }
    const g = v("pending" in y ? y.pending.filePath : y.filePath);
    n.has(g) || ("pending" in y ? a.push(y.pending) : t.push({ ...r, filePath: y.filePath })), n.add(f), n.add(g);
  }
  return { ready: t, pending: a, warnings: i };
}
class Zn {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const n = i.turnTrace?.actionExecution;
      return n && (_s(n) || n.pendingMediaAuthorizations?.length) ? [n.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      a.get(i) !== "settled" && a.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Vn(m, e) {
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
function ps(m, e, o) {
  return bs.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function Ms(m, e) {
  const o = (r) => no(r, e), t = (r, c) => {
    const d = Math.round((ze(r) + ze(c)) * e);
    return F(Math.max(c.value > 0 ? 1 : 0, d - o(r).value), e);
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
function As(m, e, o) {
  const t = o ? m.tracks.find((a) => a.id === o) : m.tracks.find((a) => a.kind === e);
  if (o && t?.kind !== e) throw new Error("目标轨道不存在或类型不符。");
  return t;
}
function zn(m, e) {
  try {
    if (As(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function Kn(m, { action: e, media: o }, t) {
  const a = m.settings.fps, i = (g) => F(g, a), n = (g) => Math.round(ze(g) * a), r = (g, C, x = 0) => g ?? (C === void 0 ? x : Math.round(C * a)), c = (g, C) => {
    const x = As(m, g, C);
    if (x) return { track: x, project: m };
    const E = vs.parse({ kind: g, id: `${t}_track`, name: g === "subtitle" ? "S1 字幕" : g });
    return { track: E, project: { ...m, tracks: [...m.tracks, E] } };
  };
  if (e.type === "set_project_meta") {
    const { title: g, width: C = m.settings.width, height: x = m.settings.height, fps: E = a } = e, w = E === a ? m : Ms(m, E);
    return { project: { ...w, name: g ?? m.name, settings: { ...w.settings, width: C, height: x, fps: E } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const g = e.type === "add_shot_clip" ? e : void 0, C = g?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), x = g?.trackKind ?? (C && g ? m.tracks.find(($) => $.id === C)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), E = c(x, C), w = E.track.clips.reduce(($, M) => Math.max($, n(M.timelineStart) + n(M.sourceRange.duration)), 0), N = o ? Math.floor(o.durationSeconds * a + 1e-6) : r(g?.durationFrames, g?.durationSec, 3 * a), D = se(i(0), i(Math.max(1, Math.round(N)))), p = nt.parse({
      id: t,
      name: e.title ?? g?.label ?? o?.name ?? "分镜",
      timelineStart: i(r(e.startFrame, e.startSec, w)),
      sourceRange: D,
      nodeGraphId: m.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: D,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: g ? { storyboard: !0, label: g.label, notes: g.notes, prompt: g.prompt, colorTag: g.colorTag } : void 0,
      transitionIn: g?.transitionIn ? ps(g.transitionIn, Math.min(0.5, N / a), `${t}_in`) : void 0
    });
    return { project: Pt(E.project, E.track.id, p), primary: p };
  }
  if (e.type === "upsert_subtitle") {
    const g = c("subtitle"), C = e.subtitleId ?? `${t}_cue`, x = g.track.clips.find((O) => O.subtitleCues.some((L) => L.id === C)), E = x?.subtitleCues.find((O) => O.id === C), w = r(e.startFrame, e.startSec, n(E ? E.range.startTime : m.playhead)), N = r(e.endFrame, e.endSec, E ? w + n(E.range.duration) : w + Math.round(2 * a));
    if (N <= w) throw new Error("字幕结束时间必须晚于开始时间。");
    const D = Di.parse({ id: C, text: e.text, range: se(i(w), i(N - w)), style: e.style ?? E?.style }), p = x ?? g.track.clips.find((O) => O.metadata?.chatSubtitleCarrier === !0), $ = p ?? nt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: se(i(0), i(N)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), M = {
      ...$,
      subtitleCues: [...$.subtitleCues.filter((O) => O.id !== C), D],
      sourceRange: { ...$.sourceRange, duration: i(Math.max(N, n($.sourceRange.duration))) }
    };
    return { project: Qt(g.project, g.track, p ? g.track.clips.map((O) => O.id === $.id ? M : O) : [...g.track.clips, M]), primary: { ...M, timelineStart: i(w) } };
  }
  if (e.type === "update_color_grade") {
    const g = m.nodeGraphs.find((M) => M.nodes.some((O) => O.kind === "color_grade"));
    if (!g) throw new Error("未找到调色节点。");
    const C = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, x = C && hn(m.luts).find((M) => M.id === C || M.title === C), E = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !x && E === void 0) throw new Error("未找到调色预设。");
    const { warmth: w } = e;
    let N = e.temperature;
    N === void 0 && w !== void 0 && (N = Math.abs(w) <= 1 ? w * 100 : w);
    const D = N === void 0 ? E : Math.max(-100, Math.min(100, N)), p = g.nodes.map((M) => {
      if (M.kind === "lut_3d" && x) return { ...M, params: { ...M.params, lutId: x.id } };
      if (M.kind !== "color_grade") return M;
      const { exposure: O = M.params.exposure, contrast: L = M.params.contrast, saturation: K = M.params.saturation } = e, X = D ?? M.params.temperature;
      return { ...M, params: { ...M.params, exposure: O, contrast: L, saturation: K, temperature: X } };
    }), $ = x && p.some((M) => M.kind === "lut_3d") && !m.luts.some((M) => M.id === x.id);
    return { project: {
      ...m,
      luts: $ ? [...m.luts, x] : m.luts,
      nodeGraphs: m.nodeGraphs.map((M) => M.id === g.id ? { ...g, nodes: p } : M)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), v = m.tracks.find((g) => d ? g.id === d : u ? g.clips.some((C) => C.id === u) : g.kind === "video"), f = u ? v?.clips.find((g) => g.id === u) : v?.clips[h ?? -1];
  if (!v || !f) throw new Error("未找到目标片段。");
  if (v.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Qt(m, v, v.clips.filter((g) => g.id !== f.id)) };
  if (e.type === "split_clip") {
    const g = i(r(e.atFrame, e.atSec, n(m.playhead))), C = so(m, f.id, g), x = C.tracks.find((E) => E.id === v.id)?.clips.find((E) => n(E.timelineStart) === g.value);
    return { project: C, primary: x };
  }
  if (e.type === "move_clip") {
    const g = i(r(e.startFrame, e.startSec, n(f.timelineStart)));
    return { project: Ss(m, f.id, e.targetTrackId ?? v.id, g), primary: { ...f, timelineStart: g } };
  }
  if (e.type === "trim_clip") {
    const g = n(f.sourceRange.startTime), C = e.inFrame ?? g, x = g + n(f.sourceRange.duration), E = e.outFrame ?? r(e.durationFrames, e.durationSec, x - C) + C;
    if (E <= C) throw new Error("修剪后的片段必须大于零帧。");
    let w = m;
    return E > x && (w = Ct(w, f.id, "out", i(E - x))), C !== g && (w = Ct(w, f.id, "in", i(C - g))), E < x && (w = Ct(w, f.id, "out", i(E - x))), { project: w, primary: w.tracks.find((N) => N.id === v.id)?.clips.find((N) => N.id === f.id) };
  }
  let y;
  if (e.type === "set_transition") {
    const g = Math.min(30, ze(f.sourceRange.duration), r(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    y = { ...f, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ps(e.transitionType ?? e.typeName ?? "fade", g, t) };
  } else if (e.type === "apply_motion_3d") {
    const g = Li.parse(e.preset), C = fs.parse({ ...qa(g).defaultScene, ...e.params, presetId: g });
    y = { ...f, motion3D: C, postprocessing: C.postprocessing };
  } else {
    const g = Is.parse(e.preset), C = Ps.parse({ ...Rs(g).defaultParams, ...e.params });
    y = { ...f, metadata: { ...f.metadata, commercialMotion: { templateId: g, params: C, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Qt(m, v, v.clips.map((g) => g.id === f.id ? y : g)), primary: y };
}
function hs(m, e, o) {
  let t = m, a;
  const i = [], n = [];
  e.forEach((u, v) => {
    try {
      const f = Kn(t, u, `chat_${eo(o).slice(0, 14)}_${v}`);
      if (f.project === t) return;
      t = f.project, a ??= f.primary, a && a.timelineStart.rate !== t.settings.fps && (a = { ...a, timelineStart: no(a.timelineStart, t.settings.fps) }), n.push(u.action.type);
    } catch (f) {
      i.push(`${u.action.type}：${f instanceof Error ? f.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && t.tracks.some((u) => u.clips.some((v) => v.id === a?.id)) ? t = { ...t, selectedClipId: a.id, playhead: a.timelineStart } : t.selectedClipId && !t.tracks.some((u) => u.clips.some((v) => v.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const r = n.filter((u) => u === "add_shot_clip").length, c = n.filter((u) => u === "upsert_subtitle").length, d = n.includes("update_color_grade"), h = [r ? `+${r} 分镜` : "", c ? `+${c} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: n.length, warnings: i, summaryZh: `已同步时间轴：${h || `${n.length} 项编辑`}` };
}
const at = (m) => m !== null && typeof m == "object" && !Array.isArray(m), st = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Jt = (m) => at(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function Wn(m, e) {
  const o = ({ revision: t, updatedAt: a, ...i }) => i;
  return !st(o(m), o(e));
}
function Xt(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = at(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function ao(m, e, o, t) {
  if (st(e, m) || st(e, o)) return o;
  if (st(o, m)) return e;
  if (t && Jt(m) && Jt(e) && Jt(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return st(no(m, o.rate), o) ? e : o;
  if (at(e) && at(o) && (m === void 0 || at(m))) {
    const a = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...a].map((i) => [i, ao(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const a = Xt(m ?? []), i = Xt(e), n = Xt(o);
    if (a && i && n)
      return [.../* @__PURE__ */ new Set([...n.keys(), ...i.keys()])].map((c) => ao(a.get(c), i.get(c), n.get(c), t)).filter((c) => c !== void 0);
  }
  return o;
}
function kt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Bs(m, e, o, t = !1) {
  const a = e.collaborationRoom, i = o.collaborationRoom, n = m.collaborationRoom ?? (t ? void 0 : a), r = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...a?.executedActionBatchKeys ?? []])];
  if (!n && !r.length && !a?.messages.length) return m;
  const c = new Map(n?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of a?.messages ?? []) {
    const u = d.get(h.messageId), v = h.turnTrace?.actionExecution, f = u?.turnTrace?.actionExecution;
    v && (!f || !t || f.status === "proposed" && v.status !== "proposed" || f.status === "applied" && v.status === "undone") || !u && (t || h.turnTrace) || kt(h) && !kt(u) && (!t || !f) ? c.set(h.messageId, h) : u && kt(u) && !kt(h) && c.set(h.messageId, u);
  }
  return {
    ...m,
    collaborationRoom: {
      ...n ?? Se(),
      messages: [...c.values()],
      ...r.length ? { executedActionBatchKeys: r } : {}
    }
  };
}
function Es(m, e) {
  const o = Bs(e, m, e, !0);
  return Ce(o).valid ? o : e;
}
function qn(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const a = Bs(ao(m, e, o, t), e, o), i = t ? Ms(a, a.settings.fps) : a;
    if (Ce(i).valid) return i;
  } catch {
  }
  return Es(e, o);
}
function co(m, e, o, t) {
  const a = m.tracks.find((n) => n.id === o && n.kind === e) ?? m.tracks.find((n) => n.kind === e);
  if (a) return { project: m, track: a };
  const i = vs.parse({ id: m.tracks.some((n) => n.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function lo(m, e) {
  return m.clips.reduce((o, t) => {
    const a = ji(se(t.timelineStart, t.sourceRange.duration));
    return ys(a, o) > 0 ? a : o;
  }, F(0, e));
}
function ws(m, e) {
  return F(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Qn(m, e) {
  let o = m;
  const t = m.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const r = n.kind === "audio", c = co(o, r ? "audio" : "video", r ? "trk_a1" : "trk_v1", r ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = ws(n.durationSeconds, t), u = se(F(0, t), h);
    o = Pt(c.project, c.track.id, nt.parse({
      id: d,
      name: n.name,
      timelineStart: lo(c.track, t),
      sourceRange: u,
      nodeGraphId: r ? void 0 : m.nodeGraphs[0]?.id,
      mediaRef: {
        uri: n.filePath,
        kind: n.kind,
        mimeType: n.mimeType,
        availableRange: u,
        metadata: { hasAudio: n.hasAudio, width: n.width, height: n.height, fps: n.fps }
      }
    })), a ??= d;
  }
  return a ? { ...o, selectedClipId: a } : o;
}
function Ns(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return ws(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Jn(m, e, o) {
  const t = m.settings.fps, a = co(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((c) => c.id === n)) return m;
  const r = m.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === i.clipId);
  return Pt(a.project, a.track.id, nt.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: r?.timelineStart ?? lo(a.track, t),
    sourceRange: se(F(0, t), Ns(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: n })),
    metadata: { generationTargetClipId: r?.id }
  }));
}
function Xn(m, e) {
  const o = m.tracks.find((y) => y.kind === "take-candidates"), t = o?.clips.find((y) => y.takes.some((g) => g.id === e)), a = t?.takes.find((y) => y.id === e);
  if (!t || !a || !o) return m;
  const { track: i, project: n } = co(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new Ze("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const r = m.settings.fps, c = i.clips.find((y) => y.id === t.metadata?.generationTargetClipId), d = Ns(a, t.sourceRange.duration.value / r, r), h = se(
    F(0, r),
    c && ys(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), u = {
    ...c ?? t,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? lo(i, r),
    sourceRange: h,
    nodeGraphId: c?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, v = t.takes.filter((y) => y.id !== e), f = {
    ...n,
    selectedClipId: u.id,
    tracks: n.tracks.map((y) => y.id === i.id ? { ...y, clips: c ? y.clips.map((g) => g.id === u.id ? u : g) : [...y.clips, u] } : y.id !== o.id ? y : { ...y, clips: y.clips.flatMap((g) => g.id !== t.id ? [g] : v.length ? [{ ...g, takes: v, mediaRef: v[0].mediaRef }] : []) })
  };
  return xs(f, u.id, e);
}
const Yn = "ovs.ae.v1";
function er(m) {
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
function tr(m, e) {
  const o = Ts.find(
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
function or(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function sr(m) {
  const e = m.audioMixSpec ?? St(-14), o = m.voiceProfiles?.[0] ?? null;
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
function ir(m) {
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
function ar(m) {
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
class nr {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Zn();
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
  aeHostDiagnostics = mn;
  aeSelectedTemplateId = Ts[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Gi(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Fi(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? ro, this.connectorRegistry = o.connectorRegistry ?? Gn(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new Qa({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new gn(() => this.emit(!0));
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
    return ls(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = Ue.parse(e), a = t.id !== this.history.current.id, i = o && !a;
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
    const t = Ue.safeParse(e);
    if (!t.success || !Ce(t.data).valid) return;
    const a = t.data, i = qn(this.liveProjectBaseline, o, a), n = Ce(i).valid ? i : Es(o, a);
    this.liveProjectBaseline = a;
    const r = Kt(o, n);
    r && this.choreographer.startChoreography(r, void 0, !1), this.replaceProjectDocument(n, !0);
  }
  needsLiveProjectSave(e) {
    return Wn(e, this.liveProjectBaseline);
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
      invariants: Ce(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: ls(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: or(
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
      audioQc: sr(e),
      syncQc: ir(e),
      botProposals: ar(e),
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
    const t = Ui.parse(e), a = Hi.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], r = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== a.id),
      a
    ], c = Yo(n, r, {
      clipId: i.selectedClipId ?? void 0
    }), d = c.valid ? es(c, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (u) => ({
        ...u,
        revision: h,
        assetReferences: n,
        consistencyLocks: r
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Ja(e), a = [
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
    const t = St(e, o), a = this.allocateNextRevision();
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
    const t = Zi.parse(e), a = Vi.parse(o), i = this.getAuthoritativeProject(), n = t.fps, r = Math.max(1, Math.round(n)), c = i.nodeGraphs[0]?.id ?? null, d = Wt.find(
      (A) => A.id === t.recommendedLutId
    ), h = d && !i.luts.some((A) => A.id === d.id) ? [...i.luts, d] : [...i.luts], u = h.some(
      (A) => A.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, v = i.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (V) => V.kind === "lut_3d" ? { ...V, params: { ...V.params, lutId: u } } : V
      )
    })), f = yt[0], y = /* @__PURE__ */ new Map();
    for (const A of [...f.assets, ...i.assetReferences ?? []])
      y.set(A.id, A);
    const g = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && y.set(g, {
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
    for (const A of a.targetAssetIds)
      y.has(A) || y.set(A, {
        id: A,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${A})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${A}.png`],
        framingAnchor: "product_hero"
      });
    const C = [...y.values()], x = /* @__PURE__ */ new Map();
    for (const A of i.consistencyLocks ?? [])
      x.set(A.id, A);
    for (const A of a.targetAssetIds) {
      const V = `lock_brand_${A}`;
      x.set(V, {
        id: V,
        assetId: A,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && x.set(`lock_${g}`, {
      id: `lock_${g}`,
      assetId: g,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const E = [...x.values()], w = ts({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), N = [
      ...(i.voiceProfiles ?? []).filter((A) => A.id !== w.id),
      w
    ], D = St(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let p = 0;
    const $ = t.shots.map((A) => {
      const V = Math.max(1, Math.round(A.durationSec * r)), Ke = {
        id: `clip_rep_${A.shotIndex + 1}`,
        name: `${String(A.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${A.framing} (${A.cameraMotion})`,
        sourceRange: se(
          F(0, n),
          F(V, n)
        ),
        timelineStart: F(p, n),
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
      return p += V, Ke;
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
        time: F(A, n),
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
          F(X, n),
          F(V, n)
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
              timelineStart: F(0, n),
              sourceRange: se(
                F(0, n),
                F(M, n)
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
            timelineStart: F(0, n),
            sourceRange: se(
              F(0, n),
              F(M, n)
            ),
            subtitleCues: te
          })
        ]
      } : A;
    }), fe = Yo(C, E, {
      clipId: $[0]?.id
    }), Ie = fe.valid ? es(fe, { tier: "builtin_baseline" }) : null, we = this.allocateNextRevision(), _ = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: we,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: h,
      nodeGraphs: v,
      tracks: ge,
      selectedClipId: $[0]?.id ?? i.selectedClipId,
      playhead: F(0, n),
      assetReferences: C,
      consistencyLocks: E,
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
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => _
    }), this.publishedRevision = we, this.playhead = _.playhead, this.selectedClipId = _.selectedClipId ?? null, this.lastCompiledReferencePack = Ie, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Ie,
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
    const o = this.getAuthoritativeProject(), t = yt.find((_) => _.id === e.assetPackId) ?? yt[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, r = /* @__PURE__ */ new Map();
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
    }), v = ts({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), f = [
      ...(o.voiceProfiles ?? []).filter((_) => _.id !== v.id),
      v
    ], y = St(a, {
      sampleRateHz: 48e3
    }), g = e.lutId ?? o.luts[0]?.id ?? null, C = g !== null ? Wt.find((_) => _.id === g) : void 0, x = C && !o.luts.some((_) => _.id === C.id) ? [...o.luts, C] : [...o.luts], E = g !== null && x.some((_) => _.id === g) ? o.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (A) => A.kind === "lut_3d" ? { ...A, params: { ...A.params, lutId: g } } : A
      )
    })) : o.nodeGraphs, w = o.settings.fps, N = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), D = as(N, n, 48e3), p = os({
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
      luts: x,
      nodeGraphs: E,
      tracks: $,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: f,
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
    L && !L.locked && L.clips.length > 0 && (K = ss(O, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w))
    }).cuts.length, O = is(O, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w)),
      tier: u.tier
    }));
    const X = O.tracks.find((_) => _.kind === "subtitle"), te = O.tracks.find((_) => _.kind === "audio");
    if (X && !X.locked && X.clips[0] && te?.clips[0]) {
      const _ = M.split(/[.!?。\n]+/).map((V) => V.trim()).filter((V) => V.length > 0), A = Xa({
        scriptLines: _.length > 0 ? _ : [M],
        audioDurationSec: N,
        fps: w,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: te.id,
        audioClipId: te.clips[0].id
      });
      A.ok && (O = Ya(O, {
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
      label: `One-Click rough-cut (${u.tier}, ${a} LUFS)`,
      apply: () => fe
    }), this.publishedRevision = ge, this.lastCompiledReferencePack = u.pack;
    const Ie = {
      detectedBeats: p.markers.length,
      estimatedBpm: Math.round(p.estimatedBpm || n),
      snappedCuts: K,
      elapsedMs: Number(p.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = Ie, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const we = Ce(fe);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: Ie,
      targetLufs: a,
      voiceProfileId: v.id,
      invariantsValid: we.valid,
      message: `Rough-cut ready via ${u.tier} (${p.markers.length} beats, ${K} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((N) => N.kind === "video"), n = o.tracks.filter((N) => N.kind === "audio"), r = n[0], c = n.find((N) => N.locked), d = n.reduce(
      (N, D) => N + D.clips.reduce((p, $) => p + $.beatMarkers.length, 0),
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
    const h = !!r?.clips.some((N) => N.beatMarkers.length > 0);
    let u = o, v = d, f = a, y = 0;
    if (!h || e.redetect) {
      const N = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), D = as(N, a, 48e3), p = os({
        samples: D,
        sampleRateHz: 48e3,
        fps: t
      });
      v = p.markers.length, f = Math.round(p.estimatedBpm || a), y = Number(p.elapsedMs.toFixed(2)), u = {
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
    const g = u.tracks.find((N) => N.kind === "video");
    let C = 0;
    g && !g.locked && g.clips.length > 0 && (C = ss(u, {
      trackId: g.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = is(u, {
      trackId: g.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const x = this.allocateNextRevision(), E = {
      ...u,
      revision: x
    };
    this.history.execute({
      label: `Snap ${C} cuts to ${f} BPM beats`,
      apply: () => E
    }), this.publishedRevision = x;
    const w = {
      detectedBeats: v,
      estimatedBpm: f,
      snappedCuts: C,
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
    const o = this.getAuthoritativeProject(), t = it(o);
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
    }, v = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (f) => ({
        ...f,
        revision: v,
        assetReferences: i,
        consistencyLocks: n,
        tracks: f.tracks.map((y) => ({
          ...y,
          clips: y.clips.map(
            (g) => g.id !== t.id ? g : {
              ...g,
              takes: [...g.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = v, this.lastCompiledReferencePack = r.pack, this.lastTimelineError = null, this.emit(), {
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
    const o = Un(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Hn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[cs];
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((v) => v.clips.some((f) => f.id === i))?.id ?? a.tracks.find((v) => v.kind === "video")?.id, c = await new en({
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
    for (const v of c.results) {
      const f = `take_${v.variant.id}`;
      if (h[v.variant.id] = {
        isMock: v.isMock,
        takeId: f,
        ...v.resolution ? {
          resolution: `${v.resolution.width}x${v.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: v.fallbackUsed
      }, v.variant.status === "succeeded" && i) {
        const y = tn(v, c.batch, {
          takeId: f
        });
        d.push(
          on({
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
      apply: (v) => ({
        ...v,
        revision: u,
        generationBatches: [c.batch, ...v.generationBatches],
        tracks: i && d.length > 0 ? v.tracks.map((f) => ({
          ...f,
          clips: f.clips.map(
            (y) => y.id !== i ? y : {
              ...y,
              takes: [...y.takes, ...d]
            }
          )
        })) : v.tracks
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
    return sn({
      template: e,
      hostDiscovery: er(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? tr(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const r = (await this.connectorRegistry.invokeWithPolicy(
        cs,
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
    } catch (n) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: n instanceof Error ? n.message : String(n)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = an({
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
                aeBridgeSchemaVersion: Yn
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
      if (r instanceof Ze)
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
    const o = F(Math.max(0, e.value), e.rate);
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
      (t) => xs(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Qn(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Jn(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Xn(t, e));
    if (o) {
      const t = it(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => so(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => so(i, e, F(a, t))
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
        const a = t.settings.fps, i = t.tracks.find((y) => y.id === e);
        if (!i)
          throw new Ze(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Ze(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Ze(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Ze(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let r = Math.max(0, Math.round(o.atFrame)), c = t;
        if (o.mode === "append") {
          let y = 0;
          for (const g of i.clips)
            y = Math.max(
              y,
              g.timelineStart.value + g.sourceRange.duration.value
            );
          r = y;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((g) => {
          const C = g.timelineStart.value, x = C + g.sourceRange.duration.value;
          return C < r + n && x > r;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (g) => g.id !== e ? g : {
              ...g,
              clips: g.clips.map((C) => C.timelineStart.value + C.sourceRange.duration.value > r ? {
                ...C,
                timelineStart: F(
                  C.timelineStart.value + n,
                  a
                )
              } : C)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const y of c.tracks)
          for (const g of y.clips) d.add(g.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = h, v = 2;
        for (; d.has(u); )
          u = `${h}_${v}`, v += 1;
        const f = {
          id: u,
          name: o.label,
          sourceRange: se(
            F(0, a),
            F(n, a)
          ),
          timelineStart: F(r, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: se(
              F(0, a),
              F(n, a)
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
        return Pt(c, e, f);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => Ss(i, e, o, t, a)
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
      (o) => nn(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => rn(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => cn(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => ln(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = zi.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), r = n?.nodes.find(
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
              (u) => u.id === o && u.kind === "color_grade" ? { ...u, params: a } : u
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
    const n = t ? bs.parse(t) : void 0, r = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: r,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => {
            if (h.id !== e) return h;
            const u = { ...h };
            return o === "in" ? n ? u.transitionIn = n : delete u.transitionIn : n ? u.transitionOut = n : delete u.transitionOut, u;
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
    const n = Is.parse(o), r = Rs(n), c = Ps.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((v) => v.id !== e ? v : {
            ...v,
            metadata: {
              ...v.metadata ?? {},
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
    const i = fs.parse(o), n = this.allocateNextRevision();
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
    const i = Ki.parse(o), n = this.allocateNextRevision();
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
    const n = Wi.parse(o), r = dn(n), c = qi.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((v) => v.id !== e ? v : {
            ...v,
            metadata: {
              ...v.metadata ?? {},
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
    ), n = this.history.current, r = n.nodeGraphs.find((u) => u.id === e), c = r?.nodes.find((u) => u.id === o && u.kind === "lut_3d");
    if (!r || !c || c.kind !== "lut_3d")
      return !1;
    const d = t !== null && !n.luts.some((u) => u.id === t) ? Wt.find((u) => u.id === t) : void 0;
    if (t !== null && !n.luts.some((u) => u.id === t) && !d)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: h,
        luts: d && !u.luts.some((v) => v.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (v) => v.id !== e ? v : {
            ...v,
            nodes: v.nodes.map(
              (f) => f.id === o && f.kind === "lut_3d" ? {
                ...f,
                params: { lutId: t, intensity: i }
              } : f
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
    return io(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = fn(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), r = io(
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
    const o = this.getAuthoritativeProject(), t = Qi(o, e);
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
    }, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (v) => {
        const f = (v.pendingBotPatches ?? []).filter(
          (C) => C.patchId !== i.patchId
        ), y = (v.botPresence ?? []).filter(
          (C) => C.botId !== h.botId
        ), g = (v.botActions ?? []).slice(-49);
        return {
          ...v,
          revision: u,
          updatedAt: n,
          pendingBotPatches: [...f, i],
          botPresence: [...y, h],
          botActions: [...g, d],
          ...v.orcaConnection ? {
            orcaConnection: {
              ...v.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: n
            }
          } : {}
        };
      }
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (f) => f.patchId === e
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
      n = Ji(o, i, {
        timestamp: a
      });
    } catch (f) {
      const y = f instanceof Error ? f.message : String(f);
      return this.lastTimelineError = y, this.emit(), { ok: !1, error: y };
    }
    const r = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = ae[r], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: r,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, h = this.allocateNextRevision(), u = n.pendingBotPatches ?? [], v = {
      ...n,
      revision: h,
      updatedAt: a,
      botPresence: (n.botPresence ?? []).map(
        (f) => f.botId === t.authorBotId ? {
          ...f,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : f
      ),
      botActions: [...(n.botActions ?? []).slice(-49), d],
      ...n.orcaConnection ? {
        orcaConnection: {
          ...n.orcaConnection,
          liveSyncPhase: u.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: a
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => v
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
      (r) => Xi.parse(r)
    ), a = o ? Yi.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, i = ea.parse({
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
    const o = ta.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), r = i.tracks.find((y) => y.kind === "video")?.clips ?? [], c = r[1]?.id ?? r[0]?.id ?? "clip_hero", d = r[0]?.id ?? "clip_hook", h = [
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
    ], u = [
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
    ], v = this.allocateNextRevision(), f = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: v,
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
        expectedRevision: v,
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
        expectedRevision: v,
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
        revision: v,
        updatedAt: n,
        botPresence: h,
        botActions: [...(y.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: f
      })
    }), this.publishedRevision = v, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: f.map((y) => y.patchId),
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
      schemaVersion: oa,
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
    const o = Ue.parse(e);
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
    for (const f of t.pendingBotPatches ?? [])
      a.set(f.patchId, f);
    for (const f of e.pendingBotPatches ?? [])
      a.set(f.patchId, f);
    const i = /* @__PURE__ */ new Map();
    for (const f of t.botPresence ?? [])
      i.set(f.botId, f);
    for (const f of e.botPresence ?? [])
      i.set(f.botId, f);
    const n = /* @__PURE__ */ new Map();
    for (const f of t.botActions ?? [])
      n.set(f.id, f);
    for (const f of e.botActions ?? [])
      n.set(f.id, f);
    const r = new Map(
      (t.pendingTimelineProposals ?? []).map((f) => [f.proposalId, f])
    );
    for (const f of e.pendingTimelineProposals ?? [])
      r.set(f.proposalId, f);
    const c = new Map(
      (t.pendingNeedsMeCards ?? []).map((f) => [f.decisionId, f])
    );
    for (const f of e.pendingNeedsMeCards ?? [])
      c.set(f.decisionId, f);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((f) => {
      const y = t.tracks.find((x) => x.id === f.id);
      if (!y) return f;
      const g = new Set(f.clips.map((x) => x.id)), C = y.clips.filter(
        (x) => !g.has(x.id)
      );
      return C.length === 0 ? f : {
        ...f,
        clips: [...f.clips, ...C]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, u = Ue.parse({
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
      apply: () => u
    }), this.publishedRevision = h, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = u, this.projectLoadEpoch++, this.projectChatEpoch++);
    const v = Kt(t, u);
    v && this.choreographer.startChoreography(v, void 0, !1), this.syncChoreographerLiveState(u), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return sa(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = ia(o, e);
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
    }, i = aa(t, {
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
    const o = na.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, qo(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = ra.parse({
      ...o.budgetGuard ?? ca,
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
    const o = this.getAuthoritativeProject(), t = la.parse({
      ...o.modelPoolConfig ?? to,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? to;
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
      (i) => da({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = ua.parse({
      ...o.autoApprovePolicy ?? pa,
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
    const o = this.getAuthoritativeProject(), t = ha(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), r = Ue.parse({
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
    const o = this.getAuthoritativeProject(), t = Qo(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (v) => ({
            ...v,
            revision: u,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(v.pendingNeedsMeCards ?? []).filter(
                (f) => f.planId !== e.plan.planId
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
        apply: (v) => ({
          ...v,
          revision: u,
          updatedAt: a,
          pendingNeedsMeCards: (v.pendingNeedsMeCards ?? []).filter(
            (f) => f.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = u, this.emit(), t;
    }
    const i = this.allocateNextRevision(), n = {
      ...o,
      revision: i,
      updatedAt: a,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (u) => u.planId !== e.plan.planId
      )
    }, r = {
      ...t.approvedPlan,
      baseRevision: i
    }, c = Qo(n, {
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
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await ma(a, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return i;
    const n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const u of a.stepFingerprintCache ?? [])
      c.set(u.fingerprintSha256, u);
    for (const u of i.newCacheEntries)
      c.set(u.fingerprintSha256, u);
    const d = (a.pendingNeedsMeCards ?? []).filter(
      (u) => u.planId !== t.planId
    ), h = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: n,
        updatedAt: r,
        permissionMode: i.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...i.newLedgerEntries.map((v) => o?.get(v.stepId) ?? v)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            qo(u.costLedger)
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
      (u) => u.status === "open" || u.status === "escalated_manual"
    ), i = a && e.length === 1 ? ga(t, a, e[0], o) : fa(t, e, o), n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...i.session,
      baseRevision: n,
      sourcePatches: i.session.sourcePatches.map((u) => ({
        ...u,
        expectedRevision: n
      })),
      candidates: i.session.candidates.map((u) => ({
        ...u,
        patchPayload: {
          ...u.patchPayload,
          expectedRevision: n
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
    const o = this.getAuthoritativeProject(), t = va(o, e);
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
                sourcePatches: u.sourcePatches.map((v) => ({
                  ...v,
                  expectedRevision: c
                })),
                candidates: u.candidates.map((v) => ({
                  ...v,
                  patchPayload: {
                    ...v.patchPayload,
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
    const o = this.getAuthoritativeProject(), t = ba(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Se(
      e.length > 0 ? e : Ve(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? Se(
      Ve(t.defaultResponderBotId),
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
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = { ...Se(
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
    const a = e.map((d) => He.parse(d)), i = this.getCollaborationRoom(o), n = {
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
        const u = h.collaborationRoom ?? Se(o, [], h.defaultResponderBotId);
        return {
          ...h,
          updatedAt: c,
          revision: r,
          collaborationRoom: { ...u, messages: [...u.messages, ...a] }
        };
      });
    }
    return this.publishedRevision = r, this.syncChoreographerLiveState(this.getAuthoritativeProject(), o), this.emit(), n;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = e.flatMap(({ turnTrace: y, ...g }) => {
      const C = g.senderType === "bot" ? "assistant" : g.senderType;
      if (C === "assistant" && o?.proposeActions) {
        const E = ya(C, g.content), w = y?.actionExecution?.pendingActions ?? E?.actions ?? [], N = y?.actionExecution?.warnings ?? E?.warnings ?? [];
        if (E && (w.length || N.length)) {
          const p = {
            batchKey: ds(g.messageId, g.messageId),
            appliedCount: 0,
            skippedCount: N.length,
            proposalCount: w.length,
            summaryZh: w.length ? "待确认提案" : "未应用时间轴动作",
            status: w.length ? "proposed" : "skipped",
            warnings: N,
            pendingActions: w
          };
          return [He.parse({
            ...g,
            roomMessageId: E.roomMessageId ?? g.roomMessageId,
            content: E.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: g.messageId,
              state: "done",
              toolCalls: [],
              actionExecution: p
            }
          })];
        }
      }
      const x = ka(C, g.content);
      return x ? [He.parse({ ...g, ...x })] : [];
    });
    if (t.length === 0) return;
    const a = ({ senderType: y, senderId: g, content: C, turnTrace: x }) => Pa(y, g, x?.actionExecution?.pendingActions?.length ? JSON.stringify([C, x.actionExecution.pendingActions]) : C), i = ({ senderType: y, senderId: g, roomMessageId: C }) => C && `${y}:${g}:${C.toLowerCase()}`, n = this.getCollaborationRoom(), r = new Set(n.messages.map(({ messageId: y }) => y)), c = new Set(n.messages.map(i)), d = new Set(n.messages.map(a)), h = t.filter((y) => {
      const g = i(y), C = a(y);
      return r.has(y.messageId) || (g ? c.has(g) : d.has(C)) ? !1 : (r.add(y.messageId), c.add(g), d.add(C), !0);
    }), u = this.getAuthoritativeProject().id, v = this.projectLoadEpoch;
    if (h.length) {
      const y = this.allocateNextRevision(), g = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((C) => {
        if (C.id !== u) return C;
        const x = C.collaborationRoom ?? Se(
          Ve(C.defaultResponderBotId),
          [],
          C.defaultResponderBotId
        ), E = [...x.messages, ...h].map((w) => ({
          message: w,
          timestamp: Date.parse(w.createdAtIso) || 0
        }));
        return E.sort((w, N) => w.timestamp - N.timestamp), {
          ...C,
          revision: y,
          updatedAt: g,
          collaborationRoom: { ...x, messages: E.map(({ message: w }) => w) }
        };
      }), this.publishedRevision = y, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const f = () => this.isCurrentProject(u, v) && (o.isCurrent?.() ?? !0);
    for (const { messageId: y, turnTrace: g } of t) {
      if (!f()) break;
      if (!g?.actionExecution?.pendingActions?.some(({ type: w }) => w === "import_local_media")) continue;
      const C = this.getCollaborationRoom(), x = C.messages.find((w) => w.messageId === y);
      if (!x) continue;
      const E = x.turnTrace?.actionExecution;
      !E?.pendingActions?.some(({ type: w }) => w === "import_local_media") || C.executedActionBatchKeys?.includes(E.batchKey) || await this.applyChatActions(x, E, E.pendingActions, void 0, o.prepareMedia, !0, f);
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: a, actions: i, warnings: n } = Ca(e.content);
    if (!i.length && !n.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const r = this.getAuthoritativeProject(), c = ds(e.turnTrace.turnId, e.messageId);
    if (this.chatBatchReceipts.get(r.id, c) || r.collaborationRoom?.executedActionBatchKeys?.includes(c)) return !0;
    const d = r.permissionMode === "plan_only", h = d ? i : i.filter((f) => f.type === "propose_ai_generation"), u = {
      batchKey: c,
      appliedCount: 0,
      skippedCount: n.length,
      proposalCount: h.length,
      summaryZh: h.length ? "待确认提案" : "未应用时间轴动作",
      status: h.length ? "proposed" : "skipped",
      warnings: n,
      pendingActions: h
    }, v = { ...e, content: a || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: u } };
    return !d || t ? this.applyChatActions(v, u, i, o, t, d) : (this.commitChatActions(r, v, u), !0);
  }
  async adoptChatActions(e, o, t) {
    const a = this.history.current, i = a.collaborationRoom?.messages.find((r) => r.messageId === e), n = i?.turnTrace?.actionExecution;
    i && n?.pendingActions && _s(n) && this.chatBatchReceipts.get(a.id, n.batchKey) !== "settled" && await this.applyChatActions(i, n, n.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, a, i, n) {
    const r = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = r.collaborationRoom?.messages.find((D) => D.messageId === e), h = d?.turnTrace?.actionExecution, u = h?.pendingMediaAuthorizations?.find((D) => D.requestId === o);
    if (!a || !n || !d || !h || !u) return;
    const v = JSON.stringify([r.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(v)) return;
    this.chatBatchesInFlight.add(v);
    const { filePath: f, targetTrack: y, startFrame: g, startSec: C, title: x } = u, E = { type: "import_local_media", filePath: f, targetTrack: y, startFrame: g, startSec: C, title: x }, w = () => this.isCurrentChatSession(r.id, c), N = async (D, p) => {
      const $ = p ? await us([E], i, h.batchKey) : void 0;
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
      const D = zn(r, u);
      if (D) return await N(D);
      const p = await n({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
      if (!w()) return;
      if (!p.ok) return await N(p.error, p.refresh);
      const $ = this.getAuthoritativeProject(), M = hs($, [{ action: E, media: p.media }], o), O = Ce(M.project);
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
        const te = a({ requestId: o, authorizeDirectory: t });
        return te.ok ? !0 : (X = te, !1);
      }), X && await N(X.error, X.refresh);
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
  async applyChatActions(e, o, t, a, i, n = !1, r = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.projectChatEpoch, h = JSON.stringify([c.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(h)) return !1;
    this.chatBatchesInFlight.add(h);
    try {
      const { ready: u, pending: v, warnings: f } = await us(t, i, o.batchKey);
      if (!r()) return !1;
      const { edits: y, warnings: g } = n ? { edits: [], warnings: [] } : await Vn(u, a);
      if (!r() || !this.isCurrentChatSession(c.id, d)) return !1;
      const C = this.getAuthoritativeProject(), x = hs(C, y, o.batchKey), E = n ? u : u.filter((D) => D.type === "propose_ai_generation"), w = [...o.pendingMediaAuthorizations ?? [], ...v], N = E.length + w.length;
      return this.commitChatActions(x.project, e, {
        ...o,
        appliedCount: o.appliedCount + x.appliedCount,
        proposalCount: N,
        pendingActions: E,
        pendingMediaAuthorizations: w,
        skippedCount: o.skippedCount + f.length + g.length + x.warnings.length,
        warnings: [...o.warnings ?? [], ...f, ...g, ...x.warnings],
        summaryZh: x.appliedCount ? x.summaryZh : N ? "待确认提案" : "未应用时间轴动作",
        status: x.appliedCount ? "applied" : N ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(h);
    }
  }
  commitChatActions(e, o, t, a) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const f = Ce(e);
      f.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...f.issues.map(({ code: y, message: g }) => `${y}: ${g}`)]
      }, e = i);
    }
    const n = this.getCollaborationRoom(), r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = (f, y) => {
      if (f.id !== e.id) return f;
      const g = f.collaborationRoom ?? { ...n, messages: [] }, C = { ...o, turnTrace: { ...o.turnTrace, actionExecution: y } };
      return {
        ...f,
        revision: r,
        updatedAt: c,
        collaborationRoom: {
          ...g,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...g.executedActionBatchKeys ?? [], t.batchKey])],
          messages: g.messages.some((x) => x.messageId === o.messageId) ? g.messages.map((x) => x.messageId === o.messageId ? C : x) : [...g.messages, C]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, u = d(i, h), v = Ue.parse(d(e, t));
    if (!(a && !a())) {
      if (this.chatBatchReceipts.remember(v), this.history.patchSnapshots((f) => d(f, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => v }, u), this.publishedRevision = r, this.selectedClipId = v.selectedClipId ?? null, this.playhead = { ...v.playhead }, t.status === "applied") {
        const f = Kt(i, v);
        f && this.choreographer.startChoreography(
          f,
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
    const a = this.getAuthoritativeProject(), i = a.collaborationRoom?.messages.find((u) => u.messageId === e);
    if (!i?.turnTrace) return;
    const n = {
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
    if (n.content === i.content && JSON.stringify(n.turnTrace) === JSON.stringify(i.turnTrace)) return;
    const r = He.parse(n), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (u) => {
      const v = u.collaborationRoom;
      return u.id !== a.id || !v?.messages.some((f) => f.messageId === e) ? u : {
        ...u,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...v, messages: v.messages.map((f) => f.messageId === e ? r : f) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(h) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: h }), this.publishedRevision = c, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ve(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = ks(e.content), i = oo(a), n = i ? Se() : this.getCollaborationRoom(t), r = !i && n.roomMode === "local_builtin_studio", c = Sa(n, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${eo(`${n.messages.length}:${e.content}:${d}`).slice(0, 10)}`, v = He.parse({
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
      const O = r ? Ia : "消息未发送，请通过 Orca 对话连接发送。", L = {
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
      return this.appendCollaborationMessages([v, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: v,
        replyMessage: L,
        routedToBotIds: v.routedToBotIds,
        summaryZh: O
      };
    }
    const f = c.routedToBotIds[0], g = t.find((O) => O.botId === f)?.displayName ?? "分镜导演", C = Date.now();
    let x, E = "", w = "ovs.timeline.inspect", N = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      w = "ovs_plan_execution", N = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, E = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = c.slashCommand === "/grade" ? O || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", K = this.dispatchNaturalLanguageInstruction(L);
      x = K.patch?.patchId, w = K.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", N = K.summaryZh, E = K.summaryZh;
    }
    const D = Math.max(4, Date.now() - C), p = `msg_b_${eo(`${u}:${f}:${d}`).slice(0, 10)}`, $ = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, M = He.parse({
      messageId: p,
      senderType: "bot",
      senderId: f,
      senderName: g,
      content: c.isOfflineBuiltin ? `本地预览：${E}` : E,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: h,
      ...x ? { linkedProposalId: x } : {},
      turnTrace: {
        turnId: `turn_${p}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${g}」（默认负责人保持不变）${$ > 0 ? `，读取 ${$} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${g}」生成本地预览供你确认${$ > 0 ? `，已关联 ${$} 个本地文件` : ""}。` : `已路由至默认负责人「${g}」汇总拆解任务并生成提案。`,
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
    return this.appendCollaborationMessages([v, M], t), {
      ok: !0,
      statusCode: 200,
      userMessage: v,
      replyMessage: M,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: E,
      ...x ? { linkedPatchId: x } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return vn(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return bn(e, this.getAuthoritativeProject());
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
function ms(m, e) {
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
async function rr(m) {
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
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? h.length > 0 && !h.every((v) => d.message.includes(v)) ? `${d.message}（${h.join(" · ")}）` : d.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: It(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: It(c)
    };
  }
}
const Yt = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: xa,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function gs({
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
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: v = "import-group",
  initialProvisioningMode: f = "safe_bridge_guided",
  initialExistingGroups: y,
  initialPluginProposalsPopoverOpen: g = !1,
  initialOrcaHostProbe: C = null,
  initialDiscoveredBots: x = null,
  initialRoomMessages: E,
  initialTheme: w = "dark",
  botClockNowMs: N
} = {}) {
  const D = R.useMemo(
    () => Ra(o),
    [o]
  ), p = R.useMemo(
    () => m ?? new nr(),
    [m]
  ), $ = R.useRef(null), [M, O] = R.useState(
    () => p.getSnapshot()
  ), [L, K] = R.useState(t), [X, te] = R.useState(w), [ge, fe] = R.useState(
    n
  ), [Ie, we] = R.useState(0), _ = yn($, {
    leftHubActive: D.embedBotChat,
    rightDrawerOpen: ge
  }), [A, V] = R.useState(
    r
  ), [Pe, Ke] = R.useState(
    c
  ), [rt, We] = R.useState(!1), [ct, qe] = R.useState(
    g
  ), [Rt, uo] = R.useState(
    h
  ), [$s, ne] = R.useState(null), [Os, ue] = R.useState("info"), [Ds, Re] = R.useState(null), [xt, po] = R.useState(
    u
  ), [Ls, js] = R.useState(v), [ve, Tt] = R.useState(f), [ho, mo] = R.useState(() => y ?? []), [Fs, go] = R.useState(!1), [Gs, Ne] = R.useState(!1), [_t, Us] = R.useState(null), Qe = R.useRef(0), lt = (s) => {
    Qe.current++, Us(s);
  }, [Hs, re] = R.useState(null), [Zs, pe] = R.useState("info"), [Vs, Mt] = R.useState(!1), [zs, At] = R.useState(!1), [Ks, ce] = R.useState(null), [fo, Bt] = R.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [Ws, vo] = R.useState(), $e = R.useRef(), [qs, Qs] = R.useState(
    null
  );
  R.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((l) => {
        !s && l && typeof l.healthy == "boolean" && Qs(l);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Js, Xs] = R.useState(null), [bo, yo] = R.useState({}), be = R.useRef(/* @__PURE__ */ new Map()), dt = R.useRef(() => {
  });
  R.useEffect(() => {
    const s = be.current;
    return () => {
      s.clear(), be.current = /* @__PURE__ */ new Map();
    };
  }, [M.project.id, M.projectChatEpoch, p]);
  const [Ys, ei] = R.useState([]), [J, ut] = R.useState(
    () => x && x.length > 0 ? x : Ve(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [ti, ko] = R.useState(
    void 0
  ), [Et, Co] = R.useState(
    a
  ), [Je, pt] = R.useState(
    i
  ), [oi, si] = R.useState(null), [ii, ai] = R.useState("otio"), [Oe, ni] = R.useState(!1), [le, ie] = R.useState(
    d
  ), [ri, ci] = R.useState(50), [xe, he] = R.useState(null), [Xe, Te] = R.useState(null), [wt, ht] = R.useState(!1), [Nt, So] = R.useState(!1), [Io, Po] = R.useState(!1), [li, $t] = R.useState({}), [Ro, xo] = R.useState(), De = R.useRef(!1);
  R.useEffect(() => {
    if (Je) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((l) => {
      s && So(l);
    }).catch(() => {
      s && So(!1);
    }), () => {
      s = !1;
    };
  }, [e, Je]);
  const [di, To] = R.useState(!1), [ui, G] = R.useState(null), [pi, Q] = R.useState(null), [Ye, _e] = R.useState(
    C
  ), [_o, ye] = R.useState(!1), [W, Me] = R.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [hi, mi] = R.useState(null), [gi, Le] = R.useState(null), [fi, mt] = R.useState(!1), [vi, Ae] = R.useState(
    null
  );
  R.useEffect(() => (O(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    O(s);
    const l = s.project.orcaConnection?.boundProjectPath ?? null;
    l && Me((b) => b === l ? b : l);
  })), [p]), R.useEffect(() => {
    if (!e) return;
    let s = !0;
    const l = e.subscribeProjectSync((k) => {
      p.mergeExternalProjectDocument(k);
    }), b = e.subscribeProjectFileChanges?.((k) => {
      k.filePath && Me(k.filePath), k.project ? (k.liveSession ? p.applyLiveProjectDocument(k.project) : p.mergeExternalProjectDocument(k.project), Le(`已同步外部更新：${k.filePath.split(/[/\\]/).pop()}`)) : k.error && p.setOrcaConnection({
        liveSyncPhase: k.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: k.error
      }, !1);
    }), S = e.onThemeChange((k) => {
      te(k);
    });
    return e.discoverStudioBots && !x ? (ye(!0), e.discoverStudioBots({ activeProjectPath: W }).then((k) => {
      if (!s) return;
      $e.current = k.groupBindingSignature;
      const P = Array.isArray(k?.discoveredBots) ? k.discoveredBots : [];
      _e(k), ut(P), ko(k?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!k?.runtimeReachable,
        connectedBotNames: P.filter(Jo).map((I) => I.botId)
      }, !1), p.syncDiscoveredStudioBots(P);
    }).catch(() => {
      s && _e(Yt);
    }).finally(() => {
      s && ye(!1);
    })) : e.probeOrcaHost && !C && (ye(!0), e.probeOrcaHost().then((k) => {
      s && (_e(k), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: k.runtimeReachable
      }, !1));
    }).catch(() => {
      s && _e(Yt);
    }).finally(() => {
      s && ye(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((k) => {
      s && (mi(k), k.boundProjectPath && Me(k.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, l(), b?.(), S();
    };
  }, [e, p, C]), R.useEffect(() => {
    if (typeof window > "u") return;
    const s = (l) => {
      const b = l.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "z" ? (l.preventDefault(), l.shiftKey ? p.redo() : p.undo()) : (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "y" && (l.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), R.useEffect(() => {
    if (typeof window > "u" || _.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', l = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', b = (I) => {
      if (!I || typeof HTMLElement > "u" || !(I instanceof HTMLElement)) return !1;
      const j = I.tagName;
      return j === "INPUT" || j === "TEXTAREA" || j === "SELECT" || I.isContentEditable ? !0 : !!I.closest?.('[contenteditable="true"]');
    }, S = (I) => {
      if (!I || typeof Element > "u" || !(I instanceof Element)) return !1;
      if (I.closest?.(s))
        return !0;
      try {
        if (I.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, k = () => {
      if (typeof document > "u") return !1;
      const I = $.current ? [$.current, document] : [document];
      for (const j of I) {
        if (j.querySelector(l))
          return !0;
        try {
          if (j.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, P = (I) => {
      I.key === "Escape" && (I.defaultPrevented || Et || Je || Rt || xt || A || Pe || rt || ct || b(I.target) || S(I.target) || typeof document < "u" && (b(document.activeElement) || S(document.activeElement)) || k() || (I.preventDefault(), _.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", P, !1), () => window.removeEventListener("keydown", P, !1);
  }, [
    _.expandedZone,
    _.restoreExpandedZone,
    Et,
    Je,
    Rt,
    xt,
    A,
    Pe,
    rt,
    ct
  ]), R.useEffect(() => {
    if (!wt) return;
    const s = M.project.settings.fps, l = kn(M.project, 15), b = setInterval(() => {
      const S = p.getSnapshot().project.playhead.value, k = S + 2 >= l ? 0 : S + 2;
      p.scrubPlayhead(F(k, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(b);
  }, [wt, M.project.settings.fps, p]);
  const { project: B } = M, ke = it(B), Ot = ke?.id === Ro?.clipId ? ke?.takes.find((s) => s.id === Ro?.takeId) : void 0, bi = ke && Ot ? { ...ke, mediaRef: Ot.mediaRef } : ke, Mo = B.nodeGraphs.find((s) => s.id === ke?.nodeGraphId) ?? B.nodeGraphs[0] ?? null, et = B.pendingBotPatches ?? [], Ao = async (s) => {
    if (!(Io || !e?.importMediaFiles)) {
      Po(!0);
      try {
        const l = await e.importMediaFiles(s);
        if (!l.length || p.getSnapshot().project.id !== B.id) return;
        if (p.importMediaFiles(l)) {
          $t((S) => ({ ...S, ...Object.fromEntries(l.map((k) => [k.filePath, k.playbackUrl])) }));
          const b = it(p.getSnapshot().project);
          b && p.scrubPlayhead(b.timelineStart), G(`已导入 ${l.length} 个素材。`);
        }
      } catch (l) {
        Q(l instanceof Error ? l.message : "无法导入素材。");
      } finally {
        Po(!1);
      }
    }
  }, Bo = (s, l) => {
    const b = s.takeCandidates ?? [];
    p.addFalTakeCandidates(b, l), $t((S) => ({
      ...S,
      ...Object.fromEntries(b.flatMap((k) => {
        const P = s.playbackUrls?.[k.id];
        return P ? [[k.mediaRef.uri, P]] : [];
      }))
    }));
  }, yi = async (s) => {
    if (!Nt || !e?.falRunQueue || De.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    De.current = !0;
    try {
      const l = await e.falRunQueue(s);
      return l.ok && p.getSnapshot().project.id === s.projectId && (l.ledgerEntry && p.recordExternalGenerationCost(l.ledgerEntry), Bo(l, s.durationSec ?? 5)), l;
    } finally {
      De.current = !1;
    }
  }, ki = async () => {
    if (De.current) return;
    const l = p.getSnapshot().activeExecutionPlan?.steps.some((I) => I.enabledByUser && !I.cacheHit && I.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Nt || !l) {
      const I = await p.executeActivePlanDemo();
      I && G(`离线演示 · ${I.messageZh}`);
      return;
    }
    const b = B.modelPoolConfig ?? to, S = wa(b.customFalEndpoints).filter((I) => I.modality === "video" && b.enabledModelIds.includes(I.modelId));
    De.current = !0;
    const k = [];
    let P = "";
    try {
      G("正在生成真实候选镜头…");
      const I = await p.executeActivePlanWithFal(async (j, T) => {
        const U = S.find((de) => de.modelId === j.providerId) ?? S.find((de) => de.category === "text-to-video");
        if (!U)
          return P = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: P } };
        const Y = Math.min(45, Math.max(2, T?.clipDurationSec ?? 5)), H = T?.params, Z = await e.falRunQueue({
          projectId: B.id,
          clipId: j.targetClipIds[0] ?? "new-shot",
          prompt: T?.prompt || j.labelZh,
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
      if (p.getSnapshot().project.id !== B.id) return;
      for (const j of k) Bo(j.result, j.durationSec);
      G(P || I?.messageZh || "生成任务未完成。");
    } catch (I) {
      Q(I instanceof Error ? I.message : "无法执行生成计划。");
    } finally {
      De.current = !1;
    }
  }, Be = B.pendingNeedsMeCards ?? [], Eo = B.conflictSessions ?? [], wo = B.conflictAuditLog ?? [], tt = R.useMemo(
    () => Cn(
      B.botPresence,
      M.ephemeralBotPresence
    ),
    [B.botPresence, M.ephemeralBotPresence]
  ), Ci = B.botActions ?? [];
  R.useEffect(() => () => {
    p.dispose();
  }, [p]), R.useEffect(() => {
    p.setCursorsPaused(Oe);
  }, [p, Oe]);
  const [Si, No] = R.useState(
    () => N ?? Date.now()
  ), Dt = N ?? Si;
  R.useEffect(() => {
    if (N !== void 0 || Oe || tt.length === 0) return;
    No(Date.now());
    const s = setInterval(() => {
      No(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [N, Oe, tt]);
  const Ii = tt.filter(
    (s) => Sn(s, Dt)
  ).length, Lt = Xe?.patch ?? (xe ? et.find((s) => s.patchId === xe) : et.find((s) => !!s.gradeParams)) ?? null;
  R.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Be)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Be]);
  const $o = R.useMemo(() => {
    const s = B.collaborationRoom ?? Se(
      J,
      E ?? [],
      B.defaultResponderBotId
    );
    return s.messages.length === 0 && E && E.length > 0 ? { ...s, messages: [...E] } : s;
  }, [
    B.collaborationRoom,
    B.defaultResponderBotId,
    J,
    E
  ]), Ee = $o.defaultResponderBotId ?? B.defaultResponderBotId ?? J.find((s) => s.isDefaultLead)?.botId ?? J[0]?.botId ?? null, Pi = J.find((s) => s.botId === Ee) ?? null, ee = R.useMemo(
    () => J.filter(Jo),
    [J]
  );
  R.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, l = B.id;
    return vo(void 0), ms(async (b) => {
      const S = p.getSnapshot().projectLoadEpoch, k = $e.current, P = Qe.current, I = await s({ projectId: l }), j = () => b() && p.isCurrentProject(l, S) && P === Qe.current;
      j() && !I.stale && !I.error && k === $e.current && ($e.current = I.bindingSignature, vo(I.groupTitle), await p.mergeOrcaGroupHistory(I.messages, {
        proposeActions: !0,
        prepareMedia: e.prepareChatMedia,
        isCurrent: () => j() && I.bindingSignature === $e.current
      }));
    }, 3e3);
  }, [e, p, B.id, M.projectChatEpoch, _t]);
  const Oo = ee.length > 0;
  R.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Oo))
      return ms(async (l) => {
        const b = p.getSnapshot().projectLoadEpoch, S = Qe.current, k = await s({ projectId: B.id });
        l() && !k.stale && S === Qe.current && p.isCurrentProject(B.id, b) && p.setTeamLiveStatus(k.members);
      }, 2e3);
  }, [e, p, B.id, M.projectChatEpoch, Oo, _t]), R.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, l = be.current;
    let b = !1, S = !1, k, P = 1 / 0;
    const I = () => !b && p.isCurrentChatSession(B.id, M.projectChatEpoch), j = async (Y, H) => {
      if (!I()) return;
      const { turnTag: Z, botName: de } = Y.target, oe = H.status === "working";
      H.status !== "done" && !oe && (Y.blocked = !0);
      const z = H.activitySteps, Ge = z?.map((me) => me.kind === "tool" && me.state === "running").lastIndexOf(!0) ?? -1, gt = H.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Ge >= 0 ? `正在运行：${z?.[Ge]?.label}（第 ${Ge + 1} 步）` : `正在思考下一步…${z?.length ? `（已记录 ${z.length} 步）` : ""}`, Ht = `msg_orca_${Z}`, ft = {
        recordHistory: !1,
        content: oe ? H.interimText : H.status === "done" ? H.replyText || `「${de}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : `无法获取「${de}」的回复：${H.error ?? "Orca 对话未完成。"}`,
        trace: {
          ...z ? { activitySteps: z } : {},
          thinkingSummary: oe ? gt : void 0,
          agentStatusDetail: H.agentStatusDetail ?? (oe ? "thinking" : H.status),
          completedAtMs: oe ? void 0 : Date.now()
        },
        toolCalls: oe && !z && !H.toolCalls.length ? void 0 : H.toolCalls.map(({ name: me, state: vt }, Zt) => ({
          callId: `${Z}_${Zt}`,
          toolName: me,
          argsPreview: "",
          outputSummary: vt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(vt) ? "failed" : /done|success|complete|finish/i.test(vt) ? "succeeded" : oe ? "running" : "interrupted"
        }))
      };
      if (H.status === "done") {
        const me = p.getCollaborationRoom().messages.find((Zt) => Zt.messageId === Ht);
        (!me?.turnTrace || await p.receiveChatActionReply({
          ...me,
          content: ft.content ?? me.content,
          turnTrace: { ...me.turnTrace, ...ft.trace, state: "done", toolCalls: ft.toolCalls ?? [] }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && I() && l.delete(Ht);
      } else p.updateCollaborationMessageTurnState(Ht, oe ? "working" : "blocked", ft);
    }, T = (Y) => {
      if (!I() || S || ![...l.values()].some((Z) => !Z.blocked)) return;
      const H = Date.now() + Y;
      H >= P || (clearTimeout(k), P = H, k = setTimeout(() => {
        P = 1 / 0, U();
      }, Y));
    }, U = async () => {
      if (!(S || !I())) {
        S = !0;
        try {
          const Y = [...l.values()].filter((Z) => Z.blocked ? !1 : Date.now() < Z.expiresAt ? !0 : (j(Z, { ...Z.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }), !1)), H = (Z) => l.has(`msg_orca_${Z.turnTag}`);
          for (let Z = 0; Z < Y.length && I(); Z += 5) {
            const de = Y.slice(Z, Z + 5).filter(({ target: z }) => H(z));
            if (!de.length) continue;
            const oe = await s.call(e, { targets: de.map(({ target: z }) => z) }).catch((z) => ({
              ok: !1,
              error: z instanceof Error ? z.message : String(z)
            }));
            if (!I()) return;
            for (const z of de) {
              if (!H(z.target)) continue;
              const Ge = oe.ok ? oe.replies.find((gt) => gt.requestId === z.target.requestId && gt.botId === z.target.botId) : void 0;
              Ge ? (z.failures = 0, await j(z, Ge)) : ++z.failures >= 3 && j(z, {
                ...z.target,
                status: "failed",
                toolCalls: [],
                error: oe.ok ? "Orca 未返回对应回执。" : oe.error
              });
            }
          }
        } finally {
          S = !1, T(1e3);
        }
      }
    };
    return dt.current = T, T(500), () => {
      b = !0, clearTimeout(k), dt.current = () => {
      };
    };
  }, [e, B.id, M.projectChatEpoch, p]);
  const Ri = R.useMemo(
    () => Ta({
      roomMode: ee.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ye?.runtimeReachable,
      linkedBotCount: ee.length
    }),
    [ee.length, Ye?.runtimeReachable]
  );
  R.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: W,
      activeProjectRevision: B.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Ee,
      linkedStudioBots: ee.map((s) => s.botId),
      permissionMode: B.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Be.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    W,
    B.revision,
    o,
    Ee,
    ee,
    B.permissionMode,
    Be
  ]);
  const je = () => {
    if (e?.discoverStudioBots) {
      ye(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: W
      }).then((s) => {
        $e.current = s.groupBindingSignature;
        const l = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        _e(s), ut(l), ko(s?.probeDurationMs), p.syncDiscoveredStudioBots(l), ne(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ye(!1);
      });
      return;
    }
    Gt();
  }, xi = (s, l, b) => {
    const k = J.find((P) => P.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: k,
        projectPath: W,
        action: l,
        attachVideoStudioMcp: b
      }).then((P) => {
        Re(null), ue(P.ok ? "success" : "error"), ne(P.messageZh), P.ok && je();
      });
      return;
    }
    ut(
      (P) => P.map((I) => {
        if (I.botId !== s) return I;
        const j = l === "bind", T = j && (I.signals.hasVideoStudioMcp || !!b);
        return {
          ...I,
          linkState: j ? T ? "linked_ready" : "needs_mcp_setup" : I.signals.hasVideoStudioMcp || I.signals.installedOvsSkills.length > 0 || I.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...I.signals,
            hasVideoStudioMcp: T,
            explicitProjectBinding: j
          }
        };
      })
    ), Re(null), ue("success"), ne(
      l === "bind" ? `已将「${k}」加入当前工程协作绑定。` : `已将「${k}」移出当前工程协作绑定。`
    );
  }, Do = () => {
    const s = J.filter(
      (P) => P.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const l = s.filter((P) => P.linkState !== "unrelated_hidden"), b = s.filter((P) => P.linkState === "unrelated_hidden"), S = (P) => ({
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
    }), b.length > 0 && k.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(S)
    }), k;
  }, Lo = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      go(!0), ce(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ve),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, l]) => {
        Tt(s), mo(
          l.length > 0 ? l : Do()
        );
      }).catch((s) => {
        ce(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        go(!1);
      });
      return;
    }
    y || mo(Do());
  }, jt = (s) => {
    js(s), ce(null), re(null), po(!0), Lo();
  }, Ti = (s) => {
    if (ce(null), e?.importOrcaGroupToProject) {
      Ne(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: W
      }).then((T) => {
        lt(T), Bt(T.groupName), pe("success"), re(
          T.messageZh ?? `已成功接入并绑定团队「${T.groupName}」。`
        ), T.defaultResponderBotId && p.setDefaultResponderBotId(T.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: T.linkedBotIds
        }), je();
      }).catch((T) => {
        ce(
          T instanceof Error ? T.message : "接入团队失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    const l = ho.find((T) => T.groupId === s.groupId), b = [
      ...l?.members ?? [],
      ...J.filter((T) => T.origin === "orca_real_bot").map((T) => ({
        botId: T.botId,
        displayName: T.displayName,
        agent: T.agent,
        specialtySummary: T.specialtySummary,
        hasVideoStudioMcp: T.signals.hasVideoStudioMcp,
        installedOvsSkills: [...T.signals.installedOvsSkills],
        soulCapabilityTag: T.signals.soulCapabilityTag,
        paused: T.paused,
        linkState: T.linkState,
        ...T.hostLabel !== void 0 ? { hostLabel: T.hostLabel } : {},
        ...T.isRemoteHost !== void 0 ? { isRemoteHost: T.isRemoteHost } : {},
        ...T.server !== void 0 ? { server: T.server } : {}
      }))
    ], S = new Map(b.map((T) => [T.botId, T])), k = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((T) => S.get(T)).filter((T) => !!T) : l?.members ?? [];
    if (k.length === 0) {
      ce("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const P = k.find((T) => T.botId === s.defaultResponderBotId) ?? k[0], I = s.groupName ?? l?.name ?? "Orca 协作群", j = k.map((T) => T.displayName);
    Bt(I), P && p.setDefaultResponderBotId(P.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: k.map((T) => T.botId)
    }), lt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ve,
      groupName: I,
      linkedBotIds: k.map((T) => T.botId),
      defaultResponderBotId: P?.botId ?? null,
      memberStatuses: k.map((T, U) => ({
        roleKey: `group-member-${U + 1}`,
        requestedName: T.displayName,
        displayName: T.displayName,
        botId: T.botId,
        state: T.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: T.botId === P?.botId,
        hasVideoStudioMcp: T.hasVideoStudioMcp
      })),
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Xo(
          I,
          j,
          W
        )
      } : {},
      messageZh: `已接入团队「${I}」（共 ${k.length} 位成员：${j.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    }), pe("success"), re(
      `已接入团队「${I}」（共 ${k.length} 位成员：${j.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    );
  }, jo = async (s) => {
    lt(s), Tt(s.modeUsed), Bt(s.groupName);
    const l = s.linkedBotIds.length, b = s.memberStatuses.length > 0 && l === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || b) {
      Mt(!1), pe("success"), re(
        s.messageZh ?? `团队「${s.groupName}」全部 ${l} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && je();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await Fe(S) : !1) ? (Mt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (pe("info"), re(
      s.targetHintZh ?? s.messageZh ?? bt
    )) : (pe("warning"), re(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (pe("info"), re(
      s.targetHintZh ?? s.messageZh ?? bt
    ))) : (Mt(!0), pe("warning"), re(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && je();
  }, _i = (s) => {
    if (ce(null), e?.provisionTeamFromTemplate) {
      Ne(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: W
      }).then((U) => jo(U)).catch((U) => {
        ce(
          U instanceof Error ? U.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    const l = Aa(s.templateId);
    if (!l) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? l.members.filter((U) => s.selectedRoleKeys.includes(U.roleKey)) : l.members, S = s.groupName?.trim() || l.defaultGroupName, k = b.map((U, Y) => {
      const H = s.memberNameOverrides?.[U.roleKey]?.trim() || U.defaultName;
      return {
        roleKey: U.roleKey,
        requestedName: H,
        displayName: H,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? U.roleKey === s.defaultLeadRoleKey : Y === 0,
        hasVideoStudioMcp: !1
      };
    }), P = b.map((U, Y) => ({
      name: s.memberNameOverrides?.[U.roleKey]?.trim() || U.defaultName,
      purpose: U.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? U.roleKey === s.defaultLeadRoleKey : Y === 0
    })), I = Ba({
      groupName: S,
      members: P,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), j = P.map(
      (U) => Ea({
        name: U.name,
        purpose: U.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), T = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: I,
      targetHintZh: bt,
      offerCommands: j,
      modeUsed: ve,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: k,
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Xo(
          S,
          k.map((U) => U.displayName),
          W
        )
      } : {},
      messageZh: bt
    };
    jo(T);
  }, Mi = (s) => {
    if (ce(null), e?.refreshTemplateProvisioningStatus) {
      Ne(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: W
      }).then((l) => {
        lt(l), Tt(l.modeUsed);
        const b = l.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        pe(b > 0 ? "success" : "info"), re(
          l.messageZh ?? `已刷新：当前已就绪 ${b} / ${l.memberStatuses.length}。`
        ), l.linkedBotIds.length > 0 && je();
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
  }, Ai = (s, l) => {
    const b = async (S) => {
      if (!S.ok) {
        Re(S.botPromptText || null), ue("error"), ne(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        At(!1), Re(null), ue("success"), ne(S.messageZh);
        return;
      }
      if (Re(S.botPromptText), !await Fe(S.botPromptText)) {
        At(!0), ue("warning"), ne(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (At(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ue("warning"), ne(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ue("info"), ne(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: l }).then((S) => b(S)).catch((S) => {
        Re(null), ue("error"), ne(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = _a({ name: s, purpose: l }), k = Ma(s);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: k,
        messageZh: k
      });
    } catch (S) {
      Re(null), ue("error"), ne(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Fo = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: ee.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: ee.map((b) => b.botId)
    }), ut(
      (b) => b.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const l = J.find((b) => b.botId === s);
    G(
      `已将「${l?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Ft = async (s) => {
    let l = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        l = (await e.continueInOrca({
          projectPath: W ?? B.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        l = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      l = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return Xs(l), l;
  }, Go = async (s, l) => {
    const b = be.current, S = () => be.current === b && p.isCurrentChatSession(B.id, M.projectChatEpoch);
    if (!S()) return;
    yo(({ [s]: P, ...I }) => I);
    let k;
    try {
      const P = B.tracks.flatMap((j) => j.clips), I = await e?.sendRoomMessage?.({
        ...l,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: B.name.slice(0, 256),
          width: B.settings.width,
          height: B.settings.height,
          fps: B.settings.fps,
          clipCount: P.length,
          durationSec: P.reduce((j, T) => Math.max(
            j,
            ze(T.timelineStart) + ze(T.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Ee ?? void 0,
          liveProject: B
        }
      });
      if (!S()) return;
      if (I?.dispatchedTargets?.length) {
        const j = Date.now() + 6e5;
        for (const T of I.dispatchedTargets)
          b.set(`msg_orca_${T.turnTag}`, { target: T, expiresAt: j, failures: 0, blocked: !1 });
        p.appendCollaborationMessages(I.dispatchedTargets.map((T) => ({
          messageId: `msg_orca_${T.turnTag}`,
          senderType: "bot",
          senderId: T.botId,
          senderName: T.botName,
          content: `已发送给「${T.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [T.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: T.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: T.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: T.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), J, !1), dt.current(500);
      }
      I?.failedTargets?.length ? k = { error: I.error || I.messageZh, botIds: I.failedTargets.map(({ botId: j }) => j) } : !I?.ok || !I.messageId ? k = { error: I?.error ?? I?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : I.dispatchedTargets?.length || (k = { messageId: I.messageId });
    } catch (P) {
      k = { error: P instanceof Error ? P.message : String(P), botIds: l.explicitMentions };
    }
    if (k && S()) {
      const P = k;
      yo((I) => ({ ...I, [s]: P }));
    }
  }, Uo = async (s) => {
    Q(null);
    const l = ks(s.content);
    if (l === "/handoff-orca") {
      await Ft();
      return;
    }
    if (!oo(l) && ee.length > 0) {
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
      }], J, !1), await Go(S, s);
      return;
    }
    const b = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Ve(Ee)
    );
    if (!b.ok) {
      Q(b.messageZh);
      return;
    }
    oo(l) && G(b.summaryZh), b.linkedPatchId && he(b.linkedPatchId);
  }, Gt = () => {
    if (!e?.probeOrcaHost) {
      _e(Yt);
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
  }, Bi = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Gt();
    });
  }, Ut = async () => {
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
      }), Le(`已绑定 Live Sync：${l.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(l.filePath).then((b) => {
        p.setGitHubBinding(b);
      }).catch(() => {
      }), l.filePath) : null;
    }
    return s;
  }, Ei = async () => {
    mt(!0), Ae(null);
    try {
      const s = await Ut();
      if (!s)
        return Ae(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const l = s.split(/[/\\]/).pop() ?? s;
      return Ae(
        `已保存到独立工程目录（${l}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Ae(It(s)), null;
    } finally {
      mt(!1);
    }
  }, Ho = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), Me(s.filePath), Le(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((l) => {
        p.setGitHubBinding(l);
      }));
    });
  }, Zo = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, W, s).then((l) => {
      l.ok && l.filePath && (l.filePath !== W && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: l.filePath, liveSyncPhase: "watching" }), Me(l.filePath), Le(`已保存：${l.filePath.split(/[/\\]/).pop()}`));
    });
  }, wi = (s) => {
    To(!0), Q(null), p.runFourBotDemoPipeline({ templateId: s }).then((l) => {
      const b = (/* @__PURE__ */ new Date()).toISOString(), S = {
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
      p.appendCollaborationMessages([S], J), G(
        `${l.messageZh}（耗时 ${(l.elapsedMs / 1e3).toFixed(2)}s）`
      ), l.patchIds[0] && he(l.patchIds[0]);
    }).finally(() => {
      To(!1);
    });
  }, Ni = (s, l) => {
    mt(!0), Ae(null), rr({
      action: s,
      options: l,
      store: p,
      hostAdapter: e,
      boundProjectPath: W,
      bindProject: Ut
    }).then((b) => {
      Ae(b.statusMessage);
    }).catch((b) => {
      Ae(It(b));
    }).finally(() => {
      mt(!1);
    });
  }, Vo = (s) => {
    Q(null);
    const l = p.acceptBotPatch(s);
    if (!l.ok) {
      Q(l.error ?? "采纳提案失败");
      return;
    }
    xe === s && he(null), G("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, ot = (s, l, b) => {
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
        const P = typeof l.payload?.runCostCapUsd == "number" ? l.payload.runCostCapUsd : void 0, I = p.approveExecutionPlan({
          plan: k,
          action: l.actionType,
          ...b ? { stepOverrides: b } : {},
          ...P !== void 0 ? { raisedRunCostCapUsd: P } : {}
        });
        if (!I.ok) {
          Q(I.messageZh);
          return;
        }
        if (I.cancelled) {
          G(I.messageZh);
          return;
        }
        ki();
        return;
      }
      if (l.payload?.redoBots) {
        p.dismissNeedsMeCard(s.decisionId), G("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      p.dismissNeedsMeCard(s.decisionId), G("已按你的选择处理待决策项。");
    }
  }, zo = (s, l) => {
    const b = l.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const k = s.options.find((P) => P.actionType === "downgrade_local");
      if (k) {
        ot(s, k);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const k = s.options.find((P) => P.actionType === "cancel");
      if (k) {
        ot(s, k);
        return;
      }
    }
    const S = s.options.find((k) => k.recommended) ?? s.options[0];
    S && (ot(s, S), G(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, Ko = (s) => {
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
  }, $i = async (s, l) => {
    let b = l?.overlayAssets;
    if (s === "local-render" && !b && e?.captureOverlayAssets) {
      const k = p.getSnapshot().project, P = p.exportProvider.createDefaultLocalRenderSpec(k, l?.localRender);
      b = await e.captureOverlayAssets(k, P, {
        outputDir: l?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...l, overlayAssets: b });
    const S = p.getSnapshot().lastExportPreview;
    if (e && S) {
      const k = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${S.fileName}.txt` : S.fileName,
        mimeType: S.mimeType,
        ...k ? { bytes: k.encode(S.content) } : {}
      });
    }
  }, Fe = async (s) => {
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
          In,
          {
            projectName: B.name,
            locale: L,
            carrierMode: o,
            linkedGroupLabel: fo ?? (ee.length > 0 ? `Orca 协作群 · ${ee.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Pi?.displayName ?? null,
            splitCompareOpen: le,
            pluginProposalsOpen: ct,
            orcaConnection: B.orcaConnection,
            orcaHostProbe: Ye,
            activeBotCount: Ii,
            pendingProposalCount: et.length,
            pendingNeedsMeCount: Be.length,
            githubBinding: B.githubBinding,
            orcaPopoverOpen: A,
            githubPopoverOpen: Pe,
            systemPopoverOpen: rt,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              We(!1), qe(!1), V((s) => !s);
            },
            onToggleGitHubPopover: () => {
              We(!1), qe(!1), Ke((s) => !s);
            },
            onToggleSplitCompare: () => ie((s) => !s),
            onTogglePluginProposals: () => {
              We(!1), qe((s) => !s);
            },
            onOpenExportModal: () => {
              ai("otio"), Co(!0);
            },
            onToggleLocale: () => K((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              V(!1), Ke(!1), qe(!1), We((s) => !s);
            }
          }
        ),
        !D.embedBotChat && /* @__PURE__ */ q.jsx(
          Pn,
          {
            open: ct,
            locale: L,
            pendingPatches: et,
            pendingNeedsMeCards: Be,
            activeExecutionPlan: M.activeExecutionPlan,
            conflictSessions: Eo,
            autoApprovePolicy: B.autoApprovePolicy,
            conflictAuditLog: wo,
            rolledBackAuditIds: B.rolledBackAuditIds ?? [],
            activeComparePatchId: le ? Lt?.patchId ?? null : null,
            activeCompareCandidateId: le ? Xe?.candidateId ?? null : null,
            onClose: () => qe(!1),
            onAcceptPatch: Vo,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), xe === s && he(null);
            },
            onToggleComparePatch: (s) => {
              Te(null), le && xe === s ? ie(!1) : (he(s), ie(!0));
            },
            onSelectNeedsMeOption: ot,
            onFreeformNeedsMeReply: zo,
            onToggleSplitCompareCandidate: (s, l) => {
              le && Xe?.candidateId === s ? (ie(!1), Te(null)) : (he(null), Te({ candidateId: s, patch: l }), ie(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Ko
          }
        ),
        /* @__PURE__ */ q.jsx(
          Rn,
          {
            open: A,
            locale: L,
            projectName: B.name,
            orcaHostProbe: Ye,
            orcaConnection: B.orcaConnection,
            discoveredBots: J,
            boundProjectPath: W,
            probing: _o,
            onClose: () => V(!1),
            onRecheckHost: Gt,
            onOpenOrcaApp: Ft,
            onImportTeam: () => {
              V(!1), jt("import-group");
            },
            onBindAndWatchProject: Ut,
            onCopyText: Fe
          }
        ),
        /* @__PURE__ */ q.jsx(
          xn,
          {
            open: Pe,
            locale: L,
            githubBinding: B.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(W) ? null : W,
            busy: fi,
            statusMessage: vi,
            onClose: () => Ke(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Ei : void 0,
            onRunAction: Ni
          }
        ),
        /* @__PURE__ */ q.jsx(
          Tn,
          {
            open: rt,
            locale: L,
            revision: B.revision,
            invariantsValid: M.invariants.valid,
            boundProjectPath: W,
            diagnostics: hi,
            statusNote: gi,
            onClose: () => We(!1),
            onOpenProjectFile: e?.openProjectFile ? Ho : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                ht(!1), xo(void 0), $t({}), ie(!1), G(null), Q(null), Me(s.orcaConnection?.boundProjectPath ?? null), Le("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                Le(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Zo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Zo(!0) : void 0,
            onOpenModelSettings: () => pt(!0)
          }
        ),
        /* @__PURE__ */ q.jsxs(
          "div",
          {
            className: `aio-main-stage ${D.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              D.embedBotChat && /* @__PURE__ */ q.jsx(
                _n,
                {
                  canUndoChatActions: (s) => p.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    p.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    p.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, l, b) => {
                    p.confirmChatMedia(
                      s,
                      l,
                      b,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  teamLiveStatus: M.teamLiveStatus,
                  locale: L,
                  demoBusy: di,
                  demoStatusMessage: ui,
                  pendingPatches: et,
                  takeProposals: M.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: le ? Lt?.patchId ?? null : null,
                  activeCompareCandidateId: le ? Xe?.candidateId ?? null : null,
                  guardrailMessage: pi,
                  permissionMode: B.permissionMode,
                  budgetGuard: B.budgetGuard,
                  costLedger: B.costLedger,
                  activeExecutionPlan: M.activeExecutionPlan,
                  pendingNeedsMeCards: Be,
                  conflictSessions: Eo,
                  autoApprovePolicy: B.autoApprovePolicy,
                  conflictAuditLog: wo,
                  rolledBackAuditIds: B.rolledBackAuditIds,
                  roomTitle: fo,
                  orcaGroupTitle: Ws,
                  roomMode: ee.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ye?.runtimeReachable,
                  discoveredBots: J,
                  defaultResponderBotId: Ee,
                  roomMessages: $o.messages,
                  harnessManifest: Ri,
                  continueInOrcaNote: Js,
                  orcaDispatchFeedback: bo,
                  queuedFollowUps: Ys,
                  nativeFollowUp: ee.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Fo,
                  onOpenManageBotsDrawer: () => uo(!0),
                  onOpenImportOrcaGroupWizard: () => jt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => jt("create-template"),
                  onContinueInOrca: Ft,
                  canRetryOrcaReply: (s) => !!be.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const l = be.current.get(s);
                    l?.blocked && (l.blocked = !1, l.failures = 0, l.expiresAt = Date.now() + 2 * 6e4, p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: `正在重新获取「${l.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), dt.current(0));
                  },
                  onRetryOrcaDispatch: (s) => {
                    const l = bo[s.messageId];
                    l && "error" in l && Go(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: l.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Uo,
                  onInterruptTurn: (s) => {
                    const l = be.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !l }), G(l ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    ei((l) => [...l, s]), G(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: wi,
                  onSendInstruction: (s) => void Uo({ content: s }),
                  onAcceptPatch: Vo,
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
                    const b = B.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(b, l);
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
                  onSelectNeedsMeOption: ot,
                  onFreeformNeedsMeReply: zo,
                  onToggleSplitCompareCandidate: (s, l) => {
                    le && Xe?.candidateId === s ? (ie(!1), Te(null)) : (he(null), Te({ candidateId: s, patch: l }), ie(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Ko,
                  shotRoutingPreview: oi,
                  onOpenModelSettings: () => pt(!0),
                  onTriggerShotRoutingPreview: () => {
                    Q(null);
                    const s = p.previewShotModelRouting(!0);
                    si(s);
                    const l = s.filter(
                      (S) => S.chosenChannel === "local_motion_graphic_ae"
                    ).length, b = s.reduce(
                      (S, k) => S + k.estimatedCostUsd,
                      0
                    );
                    G(
                      `智能选模完成：${l} 个镜头使用本地动效 $0.00，${s.length - l} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${s.some((S) => S.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              D.embedBotChat && _.expandedZone === "none" && /* @__PURE__ */ q.jsx(
                qt,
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
                Mn,
                {
                  locale: L,
                  embedBotChat: D.embedBotChat,
                  project: B,
                  activeClip: bi,
                  auditioning: !!Ot,
                  activeGraph: Mo,
                  playbackUrls: li,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: W,
                  luts: B.luts,
                  playhead: B.playhead,
                  isPlaying: wt,
                  canUndo: M.canUndo,
                  canRedo: M.canRedo,
                  cursorsHidden: Oe,
                  splitCompareOpen: le,
                  splitPositionPct: ri,
                  comparePatch: Lt,
                  isExpanded: _.expandedZone === "preview",
                  onToggleExpand: _.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Ao(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Ho : void 0,
                  onGenerateFirstShot: () => {
                    _.restoreExpandedZone(), fe(!0), we((s) => s + 1);
                  },
                  onTogglePlay: () => ht((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => ni((s) => !s),
                  onToggleSplitCompare: () => ie((s) => !s),
                  onChangeSplitPosition: ci
                }
              ),
              ge && _.expandedZone === "none" && /* @__PURE__ */ q.jsx(
                qt,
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
                An,
                {
                  generationCard: /* @__PURE__ */ q.jsx(
                    Bn,
                    {
                      project: B,
                      clip: ke,
                      focusPrompt: Ie,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Nt,
                      quote: e?.falQuote,
                      run: yi,
                      adopt: (s) => {
                        const l = p.adoptFalTake(s);
                        return l && ht(!1), l;
                      },
                      audition: (s, l) => {
                        ht(!1), xo({ clipId: s, takeId: l }), p.selectClip(s);
                        const b = it(p.getSnapshot().project);
                        b && p.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => pt(!0)
                    }
                  ),
                  locale: L,
                  connectedMemberCount: ee.filter((s) => !s.paused).length,
                  open: ge,
                  project: B,
                  activeClip: ke,
                  activeGraph: Mo,
                  luts: B.luts,
                  onToggleOpen: () => fe((s) => !s),
                  onUpdateColorGrade: (s, l, b) => p.updateColorGrade(s, l, b),
                  onUpdateLut3d: (s, l, b, S) => p.updateLut3d(s, l, b, S),
                  onUpdateAudioMix: (s, l, b) => {
                    const S = B.tracks.filter((k) => k.kind === "audio").map((k) => k.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: l,
                        attenuationDb: b,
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
                  onSetClipTransition: (s, l, b) => {
                    p.setClipTransition(s, l, b);
                  },
                  onApplyCommercialMotion: (s, l, b) => {
                    p.applyCommercialMotionTemplate(s, l, b);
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
                  onApplyProgrammaticMotion: (s, l, b) => {
                    p.applyProgrammaticMotionTemplate(s, l, b);
                  },
                  onClearProgrammaticMotion: (s) => {
                    p.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: qs,
                  onApplyMathExplainer: (s, l) => {
                    p.applyMathExplainerScene(s, l);
                  },
                  onClearMathExplainer: (s) => {
                    p.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, l, b) => {
                    p.upsertSubtitleCue(s, l, b);
                  }
                }
              )
            ]
          }
        ),
        _.expandedZone === "none" && /* @__PURE__ */ q.jsx(
          qt,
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
          En,
          {
            onImportMedia: e?.importMediaFiles ? () => void Ao() : void 0,
            importingMedia: Io,
            locale: L,
            project: B,
            tracks: B.tracks,
            playhead: B.playhead,
            selectedClipId: B.selectedClipId ?? null,
            botPresence: tt,
            botActions: Ci,
            choreoEnteringTargets: M.choreoEnteringTargets,
            canUndo: M.canUndo,
            canRedo: M.canRedo,
            lastTimelineError: M.lastTimelineError,
            nowMs: Dt,
            trackDensity: _.trackDensity,
            onChangeTrackDensity: _.setTrackDensity,
            isExpanded: _.expandedZone === "timeline",
            onToggleExpand: _.toggleExpandTimeline,
            onSelectClip: (s) => p.selectClip(s),
            onScrubPlayhead: (s) => p.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => p.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, l) => p.splitClipAtFrame(s, l),
            onMoveClip: (s, l, b) => p.moveClip(s, l, b),
            onTrimClip: (s, l, b) => p.trimClip(s, l, b),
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
            onUpsertSubtitleCue: (s, l, b) => {
              p.upsertSubtitleCue(s, l, b);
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
          wn,
          {
            presence: tt,
            containerRef: $,
            hidden: Oe,
            nowMs: Dt
          }
        ),
        /* @__PURE__ */ q.jsx(
          Nn,
          {
            hostAdapter: e,
            project: B,
            open: Et,
            initialFormat: ii,
            manifests: B.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => Co(!1),
            onPlanExport: $i
          }
        ),
        /* @__PURE__ */ q.jsx(
          $n,
          {
            open: Je,
            locale: L,
            modelPoolConfig: B.modelPoolConfig,
            budgetGuard: B.budgetGuard,
            costLedger: B.costLedger,
            cycleSpentUsd: B.cycleSpentUsd,
            onClose: () => pt(!1),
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
            onCopyText: Fe,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        D.embedBotChat && /* @__PURE__ */ q.jsx(
          On,
          {
            open: Rt,
            locale: L,
            discoveredBots: J,
            defaultResponderBotId: Ee,
            probeDurationMs: ti,
            refreshing: _o,
            statusMessage: $s,
            statusTone: Os,
            handoffPromptText: Ds,
            autoExpandPrompt: zs,
            onClose: () => uo(!1),
            onRefresh: je,
            onAuthorizeBot: xi,
            onSetDefaultLead: Fo,
            onProposeNewBot: Ai,
            onCopyPrompt: Fe
          }
        ),
        D.embedBotChat && /* @__PURE__ */ q.jsx(
          Dn,
          {
            open: xt,
            initialTab: Ls,
            locale: L,
            provisioningMode: ve,
            existingGroups: ho,
            discoveredBots: J,
            loadingGroups: Fs,
            busy: Gs,
            provisioningResult: _t,
            statusMessage: Hs,
            statusTone: Zs,
            errorMessage: Ks,
            autoExpandPrompt: Vs,
            onClose: () => po(!1),
            onRefreshGroups: Lo,
            onImportGroup: Ti,
            onProvisionTemplate: _i,
            onRefreshTemplateStatus: Mi,
            onCopyGuidedSetup: Fe,
            onOpenOrcaApp: Bi
          }
        )
      ]
    }
  );
}
const pr = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "5b838d3a6eb0a95b253b61e996879e11f3b34bec",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Na
});
function hr(m, e) {
  const o = Oi.createRoot(m);
  return o.render(Wo.createElement(gs, e)), {
    rerender(t) {
      o.render(Wo.createElement(gs, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  fr as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  vr as ActiveStudioSessionPointerSchema,
  br as BANNED_TEAM_JARGON_TOKENS,
  ae as BOT_ROLE_DEFAULTS,
  yr as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Yi as BotActionEventSchema,
  kr as BotDrivenParameterPatchSchema,
  Xi as BotPresenceStateSchema,
  Cr as CLIP_TRANSITION_PRESET_IDS,
  ic as COMMERCIAL_MOTION_TEMPLATES,
  ac as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Sr as ClipTransitionPresetIdSchema,
  bs as ClipTransitionSchema,
  Ir as CollaborationRoomStateSchema,
  Ps as CommercialMotionBaseParamsSchema,
  Is as CommercialMotionTemplateIdSchema,
  Pr as DEFAULT_FAL_MODEL_CATALOG,
  to as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Rr as DEFAULT_POSTPROCESSING_STACK,
  ta as GitHubBindingStateSchema,
  xr as GitHubBotActionRequestSchema,
  Tr as MATH_EXPLAINER_TEMPLATES,
  _r as MATH_EXPLAINER_TEMPLATE_IDS,
  Mr as MIT_GL_TRANSITION_MANIFEST,
  nc as MOTION_3D_PRESETS,
  Ar as MOTION_3D_PRESET_IDS,
  Ki as MathExplainerSceneSchema,
  Li as Motion3DPresetIdSchema,
  fs as Motion3DSceneSchema,
  wn as MultiBotCursorLayer,
  Br as NeedsMeDecisionCardSchema,
  xa as ORCA_PLUGIN_INSTALL_COMMAND,
  Na as OVS_CORE_SCHEMA_VERSION,
  Er as OrcaBotServerInfoSchema,
  wr as OrcaHostProbeResultSchema,
  Nr as OrcaHostProbeResultV2Schema,
  $r as PRESET_VIDEO_TEAM_TEMPLATES,
  rc as PROGRAMMATIC_MOTION_TEMPLATES,
  Or as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Dr as PluginSidebarCockpitStateSchema,
  Lr as PostprocessingStackSchema,
  qi as ProgrammaticMotionParamsSchema,
  jr as ProgrammaticMotionSceneSchema,
  Wi as ProgrammaticMotionTemplateIdSchema,
  Ue as ProjectDocumentSchema,
  Fr as ProposeNewStudioBotResultSchema,
  Gr as StudioBotCapabilityRecordSchema,
  Ur as StudioCarrierModeSchema,
  Hr as StudioHostCapabilitiesSchema,
  bt as TEAM_CREATION_HANDOFF_HINT_ZH,
  Zr as TeamProvisioningError,
  Vr as TeamProvisioningResultSchema,
  pr as VENDOR_PROVENANCE,
  gs as WorkbenchApp,
  nr as WorkbenchStore,
  Ji as applyConfirmedBotPatchToProject,
  aa as applyTimelineEditProposalInProject,
  zr as assertSafeCliBotRef,
  Xo as buildGuidedGroupSetupPayload,
  Kr as buildMultiBotCollabPrompt,
  Ea as buildSanitizedOfferCommand,
  _a as buildSingleBotCreationPromptZh,
  Ma as buildSingleBotCreationTargetHintZh,
  Ba as buildTeamCreationBotPromptZh,
  Wr as classifyStudioBotLinkState,
  Ve as createBuiltinLocalPerspectiveBots,
  Se as createDefaultCollaborationRoomState,
  Ta as createDefaultHarnessManifest,
  qr as createDefaultPostprocessingStack,
  Qr as createInitialProject,
  F as createRationalTime,
  Ra as createStudioHostCapabilities,
  se as createTimeRange,
  Qi as fromBridgeV1ApplyBotPatch,
  Jr as fromBridgeV1GitHubSyncAction,
  Xr as getMitTransitionManifestEntry,
  qa as getMotion3DPreset,
  dn as getProgrammaticMotionTemplate,
  sa as inspectTimelineForProject,
  Sn as isBotPresenceActive,
  cc as listCommercialMotionTemplates,
  Yr as listMitTransitionPresets,
  lc as listMotion3DPresets,
  dc as listProgrammaticMotionTemplates,
  hr as mountWorkbenchUi,
  ia as proposeTimelineEditInProject,
  pc as resolveActiveClipTransitionAtPlayhead,
  hc as resolveClipCommercialMotion,
  Sa as routeRoomMessage,
  ec as sanitizeSafeCliBotRef,
  tc as searchOfflineFalModels,
  da as selectModelForShot,
  oc as toBridgeV1Snapshot,
  Ce as validateProjectInvariants
};
