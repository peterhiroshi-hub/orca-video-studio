/* Bundled offline from IcestoneTech/video-studio-core@308f5d7c812814c64d628b9722345726cf83ab7e (@ovs/workbench-ui) */
import { r as R, j as W, c as Ni, R as Ko } from "./react-vendor.js";
import { aA as Xt, J as io, h as te, U as nt, S as $i, E as Ve, aB as Oi, M as gs, i as F, aC as fs, aD as vs, v as Ee, aE as Ie, u as bs, x as Di, aF as Li, createBlankStudioProject as ji, ProjectDocumentSchema as Ge, n as Fi, o as Gi, aG as Ui, aH as Hi, aI as Zi, MathExplainerSceneSchema as Vi, e as zi, d as Ki, aJ as Wi, a5 as ie, ah as qi, aK as Qi, aL as Ji, aM as Xi, aN as Yi, a as en, aO as tn, aP as on, aQ as sn, aR as nn, aa as Wo, ay as an, ae as rn, aS as cn, au as Yt, aT as ln, aU as dn, a9 as un, aV as pn, aW as qo, aX as hn, aY as Zt, aZ as mn, a_ as gn, a$ as fn, b0 as vn, ac as Ze, b1 as Ue, b2 as bn, b3 as yn, parseOvsActionsFromReply as kn, b4 as ys, routeRoomMessage as In, af as Sn, orcaHistoryFingerprint as Cn, b5 as eo, b6 as Pn, ab as Qo, aj as Rn, ad as xn, b7 as Tn, b8 as _n, b9 as Mn, ba as An, bb as Bn, bc as Jo, at as En, bd as vt, O as wn } from "./core-schema.js";
import { be as ur, bf as pr, bg as hr, bh as mr, bi as gr, _ as fr, bj as vr, bk as br, ap as yr, bl as kr, bm as Ir, MATH_EXPLAINER_TEMPLATES as Sr, MATH_EXPLAINER_TEMPLATE_IDS as Cr, D as Pr, bn as Rr, bo as xr, bp as Tr, bq as _r, br as Mr, az as Ar, bs as Br, bt as Er, c as wr, bu as Nr, bv as $r, bw as Or, bx as Dr, by as Lr, bz as jr, bA as Fr, bB as Gr, ak as Ur, bC as Hr, bD as Zr, createInitialProject as Vr, bE as zr, I as Kr, bF as Wr, bG as qr, ao as Qr, a1 as Jr } from "./core-schema.js";
import { D as Nn, q as $n, s as On, v as Dn, t as Ln, u as jn, w as Fn, x as Gn, y as Un, A as Hn, B as Zn, z as Vn, E as zn, F as Kn, G as ks, H as Ct, I as to, J as Is, K as kt, m as Wn, d as Ss, f as Cs, g as Ps, T as He, L as Rs, O as qn, Q as Xo, R as Yo, S as Qn, U as It, V as es, X as ts, Y as os, Z as ss, _ as Jn, $ as Xn, a0 as Yn, a1 as ea, a2 as ta, a3 as oa, a4 as sa, a5 as Vt, a6 as ia, a7 as na, a8 as aa, a9 as ra, n as ca } from "./ovs-engines.js";
import { o as Yr, aa as ec, M as tc, P as oc, ab as sc, ac as ic, ad as nc } from "./ovs-engines.js";
import { r as la, p as da, b as oo, g as ua, I as pa, W as xs, B as zt, D as bt, s as is, f as st, c as ha, a as ma, e as ga, u as fa, d as va, i as ba, A as ya, P as ka, O as Ia, G as Sa, S as Ca, h as Pa, j as Kt, k as Ra, l as xa, F as Ta, m as _a, M as Ma, E as Aa, n as Ba, o as Ea, T as wa, q as St } from "./workbench-components.js";
import { t as rc, v as cc } from "./workbench-components.js";
const ns = "ovs.webgpu-compositor", as = "ovs.export-interop", rs = Nn.id, no = {
  serializeProjectToOtio: Fn,
  validateOtioDocument: jn,
  exportProjectToFcpxml: Ln,
  validateFcpxmlDocument: Dn,
  createDefaultLocalRenderSpec: On,
  planFfmpegRender: $n
}, Na = [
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
function cs(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = Na.filter(
    (d) => e.some(
      (g) => !g.isMock && g.capabilities.includes(d)
    )
  ), i = o.length, a = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", r = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Kn;
  return {
    mode: a,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: r,
    coveredCapabilities: n
  };
}
function $a() {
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
      const m = Date.now(), e = await da(), o = Math.max(0, Date.now() - m);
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
      return la(m);
    }
  };
}
function Oa(m = no) {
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
        provider: m
      });
    }
  };
}
function Da(m = {}, e = {}) {
  const o = e.exportProvider ?? no, t = new Gn(m);
  return t.register($a()), t.register(Oa(o)), Un(t, e.aiProviders), t.register(new Hn(e.aeBridge)), t.register(new Zn()), t.register(new Vn()), t.register(zn()), t;
}
function La(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new ks(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function ja(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new ks(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function ls(m, e) {
  return JSON.stringify([m, e]);
}
function Ts(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function ds(m, e) {
  const o = [], t = [], n = [];
  for (const i of m) {
    if (!e || i.type !== "import_local_media") {
      o.push(i);
      continue;
    }
    const a = await e(i).catch(() => ({ error: "无法核验本机素材。" }));
    "pending" in a ? t.push(a.pending) : "error" in a ? n.push(a.error) : o.push({ ...i, filePath: a.filePath });
  }
  return { ready: o, pending: t, warnings: n };
}
class Fa {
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
async function Ga(m, e) {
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
function Wt(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function us(m, e, o) {
  return vs.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function _s(m, e) {
  const o = (c) => io(c, e), t = (c, r) => {
    const d = Math.round((Ve(c) + Ve(r)) * e);
    return F(Math.max(r.value > 0 ? 1 : 0, d - o(c).value), e);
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
      clips: c.clips.map((r) => ({
        ...r,
        timelineStart: o(r.timelineStart),
        sourceRange: {
          startTime: o(r.sourceRange.startTime),
          duration: t(r.timelineStart, r.sourceRange.duration)
        },
        mediaRef: a(r.mediaRef),
        takes: r.takes.map((d) => ({ ...d, mediaRef: a(d.mediaRef) })),
        markers: r.markers.map(i),
        subtitleCues: r.subtitleCues.map((d) => ({ ...d, range: n(d.range) })),
        beatMarkers: r.beatMarkers.map((d) => ({ ...d, time: o(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function Ua(m, { action: e, media: o }, t) {
  const n = m.settings.fps, i = (f) => F(f, n), a = (f) => Math.round(Ve(f) * n), c = (f, y, x = 0) => f ?? (y === void 0 ? x : Math.round(y * n)), r = (f, y) => {
    const x = y ? m.tracks.find((w) => w.id === y) : m.tracks.find((w) => w.kind === f);
    if (x && (!y || x.kind === f)) return { track: x, project: m };
    if (y) throw new Error("目标轨道不存在或类型不符。");
    const B = fs.parse({ kind: f, id: `${t}_track`, name: f === "subtitle" ? "S1 字幕" : f });
    return { track: B, project: { ...m, tracks: [...m.tracks, B] } };
  };
  if (e.type === "set_project_meta") {
    const { title: f, width: y = m.settings.width, height: x = m.settings.height, fps: B = n } = e, w = B === n ? m : _s(m, B);
    return { project: { ...w, name: f ?? m.name, settings: { ...w.settings, width: y, height: x, fps: B } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const f = e.type === "add_shot_clip" ? e : void 0, y = f?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), x = f?.trackKind ?? (y && f ? m.tracks.find(($) => $.id === y)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), B = r(x, y), w = B.track.clips.reduce(($, E) => Math.max($, a(E.timelineStart) + a(E.sourceRange.duration)), 0), N = o ? Math.floor(o.durationSeconds * n + 1e-6) : c(f?.durationFrames, f?.durationSec, 3 * n), D = te(i(0), i(Math.max(1, Math.round(N)))), p = nt.parse({
      id: t,
      name: e.title ?? f?.label ?? o?.name ?? "分镜",
      timelineStart: i(c(e.startFrame, e.startSec, w)),
      sourceRange: D,
      nodeGraphId: m.nodeGraphs[0]?.id,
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
    const f = r("subtitle"), y = e.subtitleId ?? `${t}_cue`, x = f.track.clips.find((O) => O.subtitleCues.some((j) => j.id === y)), B = x?.subtitleCues.find((O) => O.id === y), w = c(e.startFrame, e.startSec, a(B ? B.range.startTime : m.playhead)), N = c(e.endFrame, e.endSec, B ? w + a(B.range.duration) : w + Math.round(2 * n));
    if (N <= w) throw new Error("字幕结束时间必须晚于开始时间。");
    const D = $i.parse({ id: y, text: e.text, range: te(i(w), i(N - w)), style: e.style ?? B?.style }), p = x ?? f.track.clips.find((O) => O.metadata?.chatSubtitleCarrier === !0), $ = p ?? nt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: te(i(0), i(N)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), E = {
      ...$,
      subtitleCues: [...$.subtitleCues.filter((O) => O.id !== y), D],
      sourceRange: { ...$.sourceRange, duration: i(Math.max(N, a($.sourceRange.duration))) }
    };
    return { project: Wt(f.project, f.track, p ? f.track.clips.map((O) => O.id === $.id ? E : O) : [...f.track.clips, E]), primary: { ...E, timelineStart: i(w) } };
  }
  if (e.type === "update_color_grade") {
    const f = m.nodeGraphs.find((E) => E.nodes.some((O) => O.kind === "color_grade"));
    if (!f) throw new Error("未找到调色节点。");
    const y = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, x = y && ua(m.luts).find((E) => E.id === y || E.title === y), B = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !x && B === void 0) throw new Error("未找到调色预设。");
    const { warmth: w } = e;
    let N = e.temperature;
    N === void 0 && w !== void 0 && (N = Math.abs(w) <= 1 ? w * 100 : w);
    const D = N === void 0 ? B : Math.max(-100, Math.min(100, N)), p = f.nodes.map((E) => {
      if (E.kind === "lut_3d" && x) return { ...E, params: { ...E.params, lutId: x.id } };
      if (E.kind !== "color_grade") return E;
      const { exposure: O = E.params.exposure, contrast: j = E.params.contrast, saturation: q = E.params.saturation } = e, oe = D ?? E.params.temperature;
      return { ...E, params: { ...E.params, exposure: O, contrast: j, saturation: q, temperature: oe } };
    }), $ = x && p.some((E) => E.kind === "lut_3d") && !m.luts.some((E) => E.id === x.id);
    return { project: {
      ...m,
      luts: $ ? [...m.luts, x] : m.luts,
      nodeGraphs: m.nodeGraphs.map((E) => E.id === f.id ? { ...f, nodes: p } : E)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, g = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (g === void 0 ? m.selectedClipId : void 0), h = m.tracks.find((f) => d ? f.id === d : u ? f.clips.some((y) => y.id === u) : f.kind === "video"), k = u ? h?.clips.find((f) => f.id === u) : h?.clips[g ?? -1];
  if (!h || !k) throw new Error("未找到目标片段。");
  if (h.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Wt(m, h, h.clips.filter((f) => f.id !== k.id)) };
  if (e.type === "split_clip") {
    const f = i(c(e.atFrame, e.atSec, a(m.playhead))), y = to(m, k.id, f), x = y.tracks.find((B) => B.id === h.id)?.clips.find((B) => a(B.timelineStart) === f.value);
    return { project: y, primary: x };
  }
  if (e.type === "move_clip") {
    const f = i(c(e.startFrame, e.startSec, a(k.timelineStart)));
    return { project: Is(m, k.id, e.targetTrackId ?? h.id, f), primary: { ...k, timelineStart: f } };
  }
  if (e.type === "trim_clip") {
    const f = a(k.sourceRange.startTime), y = e.inFrame ?? f, x = f + a(k.sourceRange.duration), B = e.outFrame ?? c(e.durationFrames, e.durationSec, x - y) + y;
    if (B <= y) throw new Error("修剪后的片段必须大于零帧。");
    let w = m;
    return B > x && (w = kt(w, k.id, "out", i(B - x))), y !== f && (w = kt(w, k.id, "in", i(y - f))), B < x && (w = kt(w, k.id, "out", i(B - x))), { project: w, primary: w.tracks.find((N) => N.id === h.id)?.clips.find((N) => N.id === k.id) };
  }
  let S;
  if (e.type === "set_transition") {
    const f = Math.min(30, Ve(k.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    S = { ...k, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: us(e.transitionType ?? e.typeName ?? "fade", f, t) };
  } else if (e.type === "apply_motion_3d") {
    const f = Oi.parse(e.preset), y = gs.parse({ ...Wn(f).defaultScene, ...e.params, presetId: f });
    S = { ...k, motion3D: y, postprocessing: y.postprocessing };
  } else {
    const f = Ss.parse(e.preset), y = Cs.parse({ ...Ps(f).defaultParams, ...e.params });
    S = { ...k, metadata: { ...k.metadata, commercialMotion: { templateId: f, params: y, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Wt(m, h, h.clips.map((f) => f.id === k.id ? S : f)), primary: S };
}
function ps(m, e, o) {
  let t = m, n;
  const i = [], a = [];
  e.forEach((u, h) => {
    try {
      const k = Ua(t, u, `chat_${Xt(o).slice(0, 14)}_${h}`);
      if (k.project === t) return;
      t = k.project, n ??= k.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: io(n.timelineStart, t.settings.fps) }), a.push(u.action.type);
    } catch (k) {
      i.push(`${u.action.type}：${k instanceof Error ? k.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((u) => u.clips.some((h) => h.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((u) => u.clips.some((h) => h.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const c = a.filter((u) => u === "add_shot_clip").length, r = a.filter((u) => u === "upsert_subtitle").length, d = a.includes("update_color_grade"), g = [c ? `+${c} 分镜` : "", r ? `+${r} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, warnings: i, summaryZh: `已同步时间轴：${g || `${a.length} 项编辑`}` };
}
const it = (m) => m !== null && typeof m == "object" && !Array.isArray(m), ot = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), qt = (m) => it(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function Ha(m, e) {
  const o = ({ revision: t, updatedAt: n, ...i }) => i;
  return !ot(o(m), o(e));
}
function Qt(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = it(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function so(m, e, o, t) {
  if (ot(e, m) || ot(e, o)) return o;
  if (ot(o, m)) return e;
  if (t && qt(m) && qt(e) && qt(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return ot(io(m, o.rate), o) ? e : o;
  if (it(e) && it(o) && (m === void 0 || it(m))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, so(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const n = Qt(m ?? []), i = Qt(e), a = Qt(o);
    if (n && i && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...i.keys()])].map((r) => so(n.get(r), i.get(r), a.get(r), t)).filter((r) => r !== void 0);
  }
  return o;
}
function yt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Ms(m, e, o, t = !1) {
  const n = e.collaborationRoom, i = o.collaborationRoom, a = m.collaborationRoom ?? (t ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !n?.messages.length) return m;
  const r = new Map(a?.messages.map((g) => [g.messageId, g])), d = new Map(i?.messages.map((g) => [g.messageId, g]));
  for (const g of n?.messages ?? []) {
    const u = d.get(g.messageId), h = g.turnTrace?.actionExecution, k = u?.turnTrace?.actionExecution;
    h && (!k || !t || k.status === "proposed" && h.status !== "proposed" || k.status === "applied" && h.status === "undone") || !u && (t || g.turnTrace) || yt(g) && !yt(u) && (!t || !k) ? r.set(g.messageId, g) : u && yt(u) && !yt(g) && r.set(g.messageId, u);
  }
  return {
    ...m,
    collaborationRoom: {
      ...a ?? Ie(),
      messages: [...r.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function As(m, e) {
  const o = Ms(e, m, e, !0);
  return Ee(o).valid ? o : e;
}
function Za(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const n = Ms(so(m, e, o, t), e, o), i = t ? _s(n, n.settings.fps) : n;
    if (Ee(i).valid) return i;
  } catch {
  }
  return As(e, o);
}
function ao(m, e, o, t) {
  const n = m.tracks.find((a) => a.id === o && a.kind === e) ?? m.tracks.find((a) => a.kind === e);
  if (n) return { project: m, track: n };
  const i = fs.parse({ id: m.tracks.some((a) => a.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function ro(m, e) {
  return m.clips.reduce((o, t) => {
    const n = Di(te(t.timelineStart, t.sourceRange.duration));
    return bs(n, o) > 0 ? n : o;
  }, F(0, e));
}
function Bs(m, e) {
  return F(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Va(m, e) {
  let o = m;
  const t = m.settings.fps;
  let n;
  for (const [i, a] of e.entries()) {
    const c = a.kind === "audio", r = ao(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, g = Bs(a.durationSeconds, t), u = te(F(0, t), g);
    o = Ct(r.project, r.track.id, nt.parse({
      id: d,
      name: a.name,
      timelineStart: ro(r.track, t),
      sourceRange: u,
      nodeGraphId: c ? void 0 : m.nodeGraphs[0]?.id,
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
function Es(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return Bs(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function za(m, e, o) {
  const t = m.settings.fps, n = ao(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const a = `clip_${i.id}`;
  if (n.track.clips.some((r) => r.id === a)) return m;
  const c = m.tracks.find((r) => r.kind === "video")?.clips.find((r) => r.id === i.clipId);
  return Ct(n.project, n.track.id, nt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? ro(n.track, t),
    sourceRange: te(F(0, t), Es(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((r) => ({ ...r, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Ka(m, e) {
  const o = m.tracks.find((S) => S.kind === "take-candidates"), t = o?.clips.find((S) => S.takes.some((f) => f.id === e)), n = t?.takes.find((S) => S.id === e);
  if (!t || !n || !o) return m;
  const { track: i, project: a } = ao(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new He("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = m.settings.fps, r = i.clips.find((S) => S.id === t.metadata?.generationTargetClipId), d = Es(n, t.sourceRange.duration.value / c, c), g = te(
    F(0, c),
    r && bs(r.sourceRange.duration, d) < 0 ? r.sourceRange.duration : d
  ), u = {
    ...r ?? t,
    id: r?.id ?? `main_${n.id}`,
    name: r?.name ?? n.label,
    timelineStart: r?.timelineStart ?? ro(i, c),
    sourceRange: g,
    nodeGraphId: r?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...r?.takes ?? [], { ...n, clipId: r?.id ?? `main_${n.id}` }]
  }, h = t.takes.filter((S) => S.id !== e), k = {
    ...a,
    selectedClipId: u.id,
    tracks: a.tracks.map((S) => S.id === i.id ? { ...S, clips: r ? S.clips.map((f) => f.id === u.id ? u : f) : [...S.clips, u] } : S.id !== o.id ? S : { ...S, clips: S.clips.flatMap((f) => f.id !== t.id ? [f] : h.length ? [{ ...f, takes: h, mediaRef: h[0].mediaRef }] : []) })
  };
  return Rs(k, u.id, e);
}
const Wa = "ovs.ae.v1";
function qa(m) {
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
function Qa(m, e) {
  const o = xs.find(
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
function Ja(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Xa(m) {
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
function Ya(m) {
  const e = m.settings.fps, o = m.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), n = m.avSyncAnchors ?? [], i = n.filter((r) => r.kind === "beat_cut"), a = m.tracks.filter((r) => r.kind === "subtitle").flatMap((r) => r.clips.flatMap((d) => d.subtitleCues)), c = n.reduce((r, d) => {
    const g = d.provenance?.measuredDriftMs ?? 0;
    return g > r ? g : r;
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
function er(m) {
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
class tr {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Fa();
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
  aeHostDiagnostics = pa;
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
  constructor(e = ji(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Li(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? no, this.connectorRegistry = o.connectorRegistry ?? Da(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new qn({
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
    if (!t.success || !Ee(t.data).valid) return;
    const n = t.data, i = Za(this.liveProjectBaseline, o, n), a = Ee(i).valid ? i : As(o, n);
    this.liveProjectBaseline = n, this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return Ha(e, this.liveProjectBaseline);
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
      invariants: Ee(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: cs(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Ja(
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
      audioQc: Xa(e),
      syncQc: Ya(e),
      botProposals: er(e),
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
    const t = Fi.parse(e), n = Gi.parse(o), i = this.getAuthoritativeProject(), a = [
      ...(i.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== n.id),
      n
    ], r = Xo(a, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = r.valid ? Yo(r, { tier: "builtin_baseline" }) : null, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${n.scope})`,
      apply: (u) => ({
        ...u,
        revision: g,
        assetReferences: a,
        consistencyLocks: c
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: r.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Qn(e), n = [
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
    const t = Ui.parse(e), n = Hi.parse(o), i = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), r = i.nodeGraphs[0]?.id ?? null, d = zt.find(
      (M) => M.id === t.recommendedLutId
    ), g = d && !i.luts.some((M) => M.id === d.id) ? [...i.luts, d] : [...i.luts], u = g.some(
      (M) => M.id === t.recommendedLutId
    ) ? t.recommendedLutId : g[0]?.id ?? null, h = i.nodeGraphs.map((M) => ({
      ...M,
      nodes: M.nodes.map(
        (V) => V.kind === "lut_3d" ? { ...V, params: { ...V.params, lutId: u } } : V
      )
    })), k = bt[0], S = /* @__PURE__ */ new Map();
    for (const M of [...k.assets, ...i.assetReferences ?? []])
      S.set(M.id, M);
    const f = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && S.set(f, {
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
    for (const M of n.targetAssetIds)
      S.has(M) || S.set(M, {
        id: M,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${M})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${M}.png`],
        framingAnchor: "product_hero"
      });
    const y = [...S.values()], x = /* @__PURE__ */ new Map();
    for (const M of i.consistencyLocks ?? [])
      x.set(M.id, M);
    for (const M of n.targetAssetIds) {
      const V = `lock_brand_${M}`;
      x.set(V, {
        id: V,
        assetId: M,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && x.set(`lock_${f}`, {
      id: `lock_${f}`,
      assetId: f,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const B = [...x.values()], w = es({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), N = [
      ...(i.voiceProfiles ?? []).filter((M) => M.id !== w.id),
      w
    ], D = It(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let p = 0;
    const $ = t.shots.map((M) => {
      const V = Math.max(1, Math.round(M.durationSec * c)), ze = {
        id: `clip_rep_${M.shotIndex + 1}`,
        name: `${String(M.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${M.framing} (${M.cameraMotion})`,
        sourceRange: te(
          F(0, a),
          F(V, a)
        ),
        timelineStart: F(p, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${M.shotIndex + 1}.mov`,
          kind: "generated",
          mimeType: "video/quicktime"
        },
        activeTakeId: null,
        takes: [],
        nodeGraphId: r,
        markers: [],
        subtitleCues: [],
        beatMarkers: [],
        enabled: !0,
        metadata: {
          framing: M.framing,
          cameraMotion: M.cameraMotion,
          visualSummary: M.visualSummary,
          cutOnBeat: M.cutOnBeat,
          breakdownId: t.id
        }
      };
      return p += V, ze;
    }), E = Math.max(
      c,
      p > 0 ? p : Math.round(t.durationSec * c)
    ), O = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), j = [];
    let q = 0;
    for (let M = 0; M < E; M += O)
      j.push({
        id: `beat_rep_${q + 1}`,
        time: F(M, a),
        strength: q % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(q / 4),
        beatIndex: q % 4,
        isDownbeat: q % 4 === 0
      }), q += 1;
    let oe = 0;
    const me = t.shots.map((M) => {
      const V = Math.max(1, Math.round(M.durationSec * c)), Ce = {
        id: `cue_rep_${M.shotIndex + 1}`,
        range: te(
          F(oe, a),
          F(V, a)
        ),
        text: M.onScreenText ?? M.voiceoverLine ?? M.visualSummary
      };
      return oe += V, Ce;
    }), ge = i.tracks.map((M) => {
      if (M.id === "trk_v1" && $.length > 0)
        return { ...M, clips: $ };
      if (M.kind === "audio" && M.clips.length > 0) {
        const V = M.clips[0];
        return {
          ...M,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...V,
              timelineStart: F(0, a),
              sourceRange: te(
                F(0, a),
                F(E, a)
              ),
              beatMarkers: j
            }
          ]
        };
      }
      return M.kind === "subtitle" && me.length > 0 ? {
        ...M,
        clips: [
          nt.parse({
            ...M.clips[0] ?? {
              id: `clip_captions_${M.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: F(0, a),
            sourceRange: te(
              F(0, a),
              F(E, a)
            ),
            subtitleCues: me
          })
        ]
      } : M;
    }), fe = Xo(y, B, {
      clipId: $[0]?.id
    }), Se = fe.valid ? Yo(fe, { tier: "builtin_baseline" }) : null, we = this.allocateNextRevision(), _ = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: we,
      settings: {
        ...i.settings,
        fps: a
      },
      luts: g,
      nodeGraphs: h,
      tracks: ge,
      selectedClipId: $[0]?.id ?? i.selectedClipId,
      playhead: F(0, a),
      assetReferences: y,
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
    }), this.publishedRevision = we, this.playhead = _.playhead, this.selectedClipId = _.selectedClipId ?? null, this.lastCompiledReferencePack = Se, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Se,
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
    const o = this.getAuthoritativeProject(), t = bt.find((_) => _.id === e.assetPackId) ?? bt[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const _ of [...t.assets, ...o.assetReferences ?? []])
      c.set(_.id, _);
    const r = /* @__PURE__ */ new Map();
    for (const _ of [...t.locks, ...o.consistencyLocks ?? []])
      r.set(_.id, _);
    const d = [...c.values()], g = [...r.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: g,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), h = es({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), k = [
      ...(o.voiceProfiles ?? []).filter((_) => _.id !== h.id),
      h
    ], S = It(n, {
      sampleRateHz: 48e3
    }), f = e.lutId ?? o.luts[0]?.id ?? null, y = f !== null ? zt.find((_) => _.id === f) : void 0, x = y && !o.luts.some((_) => _.id === y.id) ? [...o.luts, y] : [...o.luts], B = f !== null && x.some((_) => _.id === f) ? o.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (M) => M.kind === "lut_3d" ? { ...M, params: { ...M.params, lutId: f } } : M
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
      const M = _.clips[0];
      return {
        ..._,
        clips: [
          {
            ...M,
            beatMarkers: [...p.markers]
          },
          ..._.clips.slice(1)
        ]
      };
    }), E = e.creativeBrief.trim() || o.name;
    let O = {
      ...o,
      luts: x,
      nodeGraphs: B,
      tracks: $,
      assetReferences: d,
      consistencyLocks: g,
      voiceProfiles: k,
      audioMixSpec: {
        ...S,
        ducking: {
          ...S.ducking,
          dialogueTrackIds: [...S.ducking.dialogueTrackIds],
          bgmTrackIds: [...S.ducking.bgmTrackIds]
        }
      }
    };
    const j = O.tracks.find((_) => _.kind === "video");
    let q = 0;
    j && !j.locked && j.clips.length > 0 && (q = os(O, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w))
    }).cuts.length, O = ss(O, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w)),
      tier: u.tier
    }));
    const oe = O.tracks.find((_) => _.kind === "subtitle"), me = O.tracks.find((_) => _.kind === "audio");
    if (oe && !oe.locked && oe.clips[0] && me?.clips[0]) {
      const _ = E.split(/[.!?。\n]+/).map((V) => V.trim()).filter((V) => V.length > 0), M = Jn({
        scriptLines: _.length > 0 ? _ : [E],
        audioDurationSec: N,
        fps: w,
        videoTrackId: j?.id ?? "trk_v1",
        videoClipId: j?.clips[0]?.id ?? "clip_hook",
        audioTrackId: me.id,
        audioClipId: me.clips[0].id
      });
      M.ok && (O = Xn(O, {
        trackId: oe.id,
        clipId: oe.clips[0].id,
        alignment: M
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
    const Se = {
      detectedBeats: p.markers.length,
      estimatedBpm: Math.round(p.estimatedBpm || a),
      snappedCuts: q,
      elapsedMs: Number(p.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = Se, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const we = Ee(fe);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: Se,
      targetLufs: n,
      voiceProfileId: h.id,
      invariantsValid: we.valid,
      message: `Rough-cut ready via ${u.tier} (${p.markers.length} beats, ${q} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((N) => N.kind === "video"), a = o.tracks.filter((N) => N.kind === "audio"), c = a[0], r = a.find((N) => N.locked), d = a.reduce(
      (N, D) => N + D.clips.reduce((p, $) => p + $.beatMarkers.length, 0),
      0
    );
    if (i?.locked || r)
      return this.lastTimelineError = i?.locked && r ? `视频轨「${i.name}」与音频轨「${r.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${r.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: n,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const g = !!c?.clips.some((N) => N.beatMarkers.length > 0);
    let u = o, h = d, k = n, S = 0;
    if (!g || e.redetect) {
      const N = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), D = is(N, n, 48e3), p = ts({
        samples: D,
        sampleRateHz: 48e3,
        fps: t
      });
      h = p.markers.length, k = Math.round(p.estimatedBpm || n), S = Number(p.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map(($) => {
          if ($.kind !== "audio" || $.locked || $.clips.length === 0)
            return $;
          const E = $.clips[0];
          return {
            ...$,
            clips: [
              { ...E, beatMarkers: [...p.markers] },
              ...$.clips.slice(1)
            ]
          };
        })
      };
    }
    const f = u.tracks.find((N) => N.kind === "video");
    let y = 0;
    f && !f.locked && f.clips.length > 0 && (y = os(u, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = ss(u, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const x = this.allocateNextRevision(), B = {
      ...u,
      revision: x
    };
    this.history.execute({
      label: `Snap ${y} cuts to ${k} BPM beats`,
      apply: () => B
    }), this.publishedRevision = x;
    const w = {
      detectedBeats: h,
      estimatedBpm: k,
      snappedCuts: y,
      elapsedMs: S,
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
    const n = bt[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
      assets: i,
      locks: a,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), r = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = c.pack.promptConstraintBlock ? `${r}
${c.pack.promptConstraintBlock}` : r, g = `take_locked_${t.id}_${this.publishedRevision + 1}`, u = {
      id: g,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${g}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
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
        consistencyLocks: a,
        tracks: k.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (f) => f.id !== t.id ? f : {
              ...f,
              takes: [...f.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: g,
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
    const o = La(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = ja(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[rs];
    if (t) {
      const n = t.diagnostics.hostStatus, i = t.diagnostics.platform, a = t.diagnostics.version, c = t.diagnostics.aerenderPath, r = t.diagnostics.remoteNodeHealthy, d = n === "ready" || n === "not_installed" || n === "binary_not_executable" || n === "unsupported_platform" ? n : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof a == "string" ? a : null,
        aerenderPath: typeof c == "string" ? c : null,
        remoteNodeHealthy: !!r,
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, a = t.targetTrackId ?? n.tracks.find((h) => h.clips.some((k) => k.id === i))?.id ?? n.tracks.find((h) => h.kind === "video")?.id, r = await new Yn({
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
    }), d = [], g = {
      ...this.aiVariantTelemetry
    };
    for (const h of r.results) {
      const k = `take_${h.variant.id}`;
      if (g[h.variant.id] = {
        isMock: h.isMock,
        takeId: k,
        ...h.resolution ? {
          resolution: `${h.resolution.width}x${h.resolution.height}`
        } : {},
        durationSeconds: r.batch.durationSeconds,
        fallbackUsed: h.fallbackUsed
      }, h.variant.status === "succeeded" && i) {
        const S = ea(h, r.batch, {
          takeId: k
        });
        d.push(
          ta({
            take: S,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${r.batch.id} (${o.join(", ")})`,
      apply: (h) => ({
        ...h,
        revision: u,
        generationBatches: [r.batch, ...h.generationBatches],
        tracks: i && d.length > 0 ? h.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (S) => S.id !== i ? S : {
              ...S,
              takes: [...S.takes, ...d]
            }
          )
        })) : h.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = g, this.lastTimelineError = null, this.emit(), r;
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
    return oa({
      template: e,
      hostDiscovery: qa(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? Qa(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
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
          onProgress: (g) => {
            this.aeRenderProgress = g.progress;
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
        const g = c.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || c.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? c.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: g,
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
      const r = this.getAuthoritativeProject(), d = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: r.revision,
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
    const o = this.getAuthoritativeProject(), t = sa({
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
                aeBridgeSchemaVersion: Wa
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
      if (c instanceof He)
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
    return this.runTimelineMutation("导入素材", (o) => Va(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => za(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Ka(t, e));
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
    let c = 0;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "video" && (c = d + 1);
    const r = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${a.name}`,
      apply: (d) => {
        const g = [...d.tracks];
        return g.splice(c, 0, a), {
          ...d,
          revision: r,
          tracks: g
        };
      }
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), a;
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
    const r = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${a.name}`,
      apply: (d) => {
        const g = [...d.tracks];
        return g.splice(c, 0, a), {
          ...d,
          revision: r,
          tracks: g
        };
      }
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), a;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const n = t.settings.fps, i = t.tracks.find((S) => S.id === e);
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
        let c = Math.max(0, Math.round(o.atFrame)), r = t;
        if (o.mode === "append") {
          let S = 0;
          for (const f of i.clips)
            S = Math.max(
              S,
              f.timelineStart.value + f.sourceRange.duration.value
            );
          c = S;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((f) => {
          const y = f.timelineStart.value, x = y + f.sourceRange.duration.value;
          return y < c + a && x > c;
        }) && (r = {
          ...t,
          tracks: t.tracks.map(
            (f) => f.id !== e ? f : {
              ...f,
              clips: f.clips.map((y) => y.timelineStart.value + y.sourceRange.duration.value > c ? {
                ...y,
                timelineStart: F(
                  y.timelineStart.value + a,
                  n
                )
              } : y)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const S of r.tracks)
          for (const f of S.clips) d.add(f.id);
        const g = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = g, h = 2;
        for (; d.has(u); )
          u = `${g}_${h}`, h += 1;
        const k = {
          id: u,
          name: o.label,
          sourceRange: te(
            F(0, n),
            F(a, n)
          ),
          timelineStart: F(c, n),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: te(
              F(0, n),
              F(a, n)
            )
          },
          activeTakeId: null,
          takes: [],
          nodeGraphId: r.nodeGraphs[0]?.id ?? null,
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          enabled: !0,
          metadata: {
            mediaAssetId: o.mediaAssetId,
            mediaDurationFrames: a
          }
        };
        return Ct(r, e, k);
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
      (o) => ia(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => na(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (n) => aa(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => ra(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = Zi.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
      (d) => d.id === o && d.kind === "color_grade"
    );
    if (!a || !c || c.kind !== "color_grade")
      return !1;
    const r = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${o}`,
      apply: (d) => ({
        ...d,
        revision: r,
        nodeGraphs: d.nodeGraphs.map(
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (u) => u.id === o && u.kind === "color_grade" ? { ...u, params: n } : u
            )
          }
        )
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches or clears a curated MIT `gl-transitions` `transitionIn` / `transitionOut`
   * on a clip with full undo/redo history support.
   */
  setClipTransition(e, o, t) {
    if (!this.history.current.tracks.flatMap((r) => r.clips).find((r) => r.id === e)) return !1;
    const a = t ? vs.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${o} transition (${a.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (r) => ({
        ...r,
        revision: c,
        tracks: r.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((g) => {
            if (g.id !== e) return g;
            const u = { ...g };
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
    if (!this.history.current.tracks.flatMap((g) => g.clips).find((g) => g.id === e)) return !1;
    const a = Ss.parse(o), c = Ps(a), r = Cs.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((h) => h.id !== e ? h : {
            ...h,
            metadata: {
              ...h.metadata ?? {},
              commercialMotion: {
                templateId: a,
                engine: "animejs-v4",
                params: r,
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
            const r = { ...c.metadata ?? {} };
            return delete r.commercialMotion, {
              ...c,
              metadata: r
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
    const i = gs.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((d) => d.id !== e ? d : {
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
            const r = { ...c };
            return delete r.motion3D, delete r.postprocessing, r;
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
    const i = Vi.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((d) => d.id !== e ? d : {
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
            const r = { ...c };
            return delete r.mathExplainer, r;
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
    if (!this.history.current.tracks.flatMap((g) => g.clips).find((g) => g.id === e)) return !1;
    const a = zi.parse(o), c = ca(a), r = Ki.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((h) => h.id !== e ? h : {
            ...h,
            metadata: {
              ...h.metadata ?? {},
              programmaticMotion: {
                templateId: a,
                engine: "motion-canvas-core",
                params: r,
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
            const r = { ...c.metadata ?? {} };
            return delete r.programmaticMotion, {
              ...c,
              metadata: r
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
    ), a = this.history.current, c = a.nodeGraphs.find((u) => u.id === e), r = c?.nodes.find((u) => u.id === o && u.kind === "lut_3d");
    if (!c || !r || r.kind !== "lut_3d")
      return !1;
    const d = t !== null && !a.luts.some((u) => u.id === t) ? zt.find((u) => u.id === t) : void 0;
    if (t !== null && !a.luts.some((u) => u.id === t) && !d)
      return !1;
    const g = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: g,
        luts: d && !u.luts.some((h) => h.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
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
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const i = this.history.current.nodeGraphs.find((d) => d.id === e), a = i?.nodes.find((d) => d.id === o);
    if (!i || !a)
      return !1;
    const c = t ?? !a.enabled;
    if (c === a.enabled)
      return !1;
    const r = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${o}`,
      apply: (d) => ({
        ...d,
        revision: r,
        nodeGraphs: d.nodeGraphs.map(
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (u) => u.id === o ? { ...u, enabled: c } : u
            )
          }
        )
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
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
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, a = ha(
      { ...t, revision: n },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = oo(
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
      apply: (r) => ({
        ...r,
        revision: n,
        exportManifests: [...r.exportManifests, a]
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
    const o = this.getAuthoritativeProject(), t = Wi(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", r = ie[c], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: c,
      targetAnchor: i.targetAnchor ?? r.defaultAnchor,
      summaryZh: i.summaryZh ?? `${r.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
      proposalId: i.patchId
    }, g = {
      botId: i.authorBotId,
      role: c,
      displayNameZh: r.displayNameZh,
      colorHex: r.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? r.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: a,
      ttlMs: 8e3
    }, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (h) => {
        const k = (h.pendingBotPatches ?? []).filter(
          (y) => y.patchId !== i.patchId
        ), S = (h.botPresence ?? []).filter(
          (y) => y.botId !== g.botId
        ), f = (h.botActions ?? []).slice(-49);
        return {
          ...h,
          revision: u,
          updatedAt: a,
          pendingBotPatches: [...k, i],
          botPresence: [...S, g],
          botActions: [...f, d],
          ...h.orcaConnection ? {
            orcaConnection: {
              ...h.orcaConnection,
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
      a = qi(o, i, {
        timestamp: n
      });
    } catch (k) {
      const S = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = S, this.emit(), { ok: !1, error: S };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", r = ie[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? r.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? r.displayNameZh}`,
      timestampIso: n,
      proposalId: e
    }, g = this.allocateNextRevision(), u = a.pendingBotPatches ?? [], h = {
      ...a,
      revision: g,
      updatedAt: n,
      botPresence: (a.botPresence ?? []).map(
        (k) => k.botId === t.authorBotId ? {
          ...k,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: n
        } : k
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
      apply: () => h
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), { ok: !0 };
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
      (r) => r.patchId === e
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
      apply: (r) => ({
        ...r,
        revision: c,
        updatedAt: n,
        pendingBotPatches: [
          ...(r.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          a
        ]
      })
    }), this.publishedRevision = c, this.emit(), a;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (c) => Qi.parse(c)
    ), n = o ? Ji.parse(o) : void 0, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, i = Xi.parse({
      ...n,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), c = (r) => r.id === t.id ? { ...r, revision: a, orcaConnection: {
      ...i,
      ...r.orcaConnection,
      ...e,
      lastSyncAtIso: i.lastSyncAtIso
    } } : r;
    o ? this.history.execute({ label: `更新 Orca 协同状态 (${i.liveSyncPhase})`, apply: c }) : this.history.patchSnapshots(c), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const o = Yi.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((S) => S.kind === "video")?.clips ?? [], r = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", g = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: ie["director-bot"].displayNameZh,
        colorHex: ie["director-bot"].colorHex,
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
        displayNameZh: ie["visual-grade-bot"].displayNameZh,
        colorHex: ie["visual-grade-bot"].colorHex,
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
        displayNameZh: ie["audio-beat-bot"].displayNameZh,
        colorHex: ie["audio-beat-bot"].colorHex,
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
        displayNameZh: ie["edit-export-bot"].displayNameZh,
        colorHex: ie["edit-export-bot"].colorHex,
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
            clipId: r,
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
      apply: (S) => ({
        ...S,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: h,
        updatedAt: a,
        botPresence: g,
        botActions: [...(S.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: k
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: k.map((S) => S.patchId),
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
      const r = o.includes("分支") || t.includes("branch") ? "create_variant_branch" : t.includes("pr") || o.includes("评审") ? "open_review_pr" : o.includes("初始化") || o.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: r,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${r}）`
      };
    }
    const n = this.getAuthoritativeProject(), i = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const r = o.includes("冷") || t.includes("cool"), d = o.includes("亮") || t.includes("bright");
      a = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        gradeParams: {
          temperature: r ? -0.3 : 0.36,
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
      const r = n.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      a = {
        patchId: i,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        timelineEdits: r ? [
          {
            action: "trim_clip",
            trackId: "V1",
            clipId: r.id,
            payload: { durationSec: 3.5 }
          }
        ] : [],
        summaryZh: `镜头节奏方案：${o}`,
        targetAnchor: r ? `clip:${r.id}` : "track:V1"
      };
    }
    const c = this.proposeBotPatch({
      schemaVersion: en,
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
    for (const h of t.pendingBotPatches ?? [])
      n.set(h.patchId, h);
    for (const h of e.pendingBotPatches ?? [])
      n.set(h.patchId, h);
    const i = /* @__PURE__ */ new Map();
    for (const h of t.botPresence ?? [])
      i.set(h.botId, h);
    for (const h of e.botPresence ?? [])
      i.set(h.botId, h);
    const a = /* @__PURE__ */ new Map();
    for (const h of t.botActions ?? [])
      a.set(h.id, h);
    for (const h of e.botActions ?? [])
      a.set(h.id, h);
    const c = new Map(
      (t.pendingTimelineProposals ?? []).map((h) => [h.proposalId, h])
    );
    for (const h of e.pendingTimelineProposals ?? [])
      c.set(h.proposalId, h);
    const r = new Map(
      (t.pendingNeedsMeCards ?? []).map((h) => [h.decisionId, h])
    );
    for (const h of e.pendingNeedsMeCards ?? [])
      r.set(h.decisionId, h);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((h) => {
      const k = t.tracks.find((y) => y.id === h.id);
      if (!k) return h;
      const S = new Set(h.clips.map((y) => y.id)), f = k.clips.filter(
        (y) => !S.has(y.id)
      );
      return f.length === 0 ? h : {
        ...h,
        clips: [...h.clips, ...f]
      };
    }), g = Math.max(e.revision, this.publishedRevision) + 1, u = Ge.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: g,
      tracks: d,
      botPresence: Array.from(i.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(n.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(r.values()),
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
      label: `Live Sync 合并外部修订 #${g}`,
      apply: () => u
    }), this.publishedRevision = g, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = u, this.projectLoadEpoch++, this.projectChatEpoch++), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return tn(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = on(o, e);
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
    }, i = sn(t, {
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
    const o = nn.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    const o = this.getAuthoritativeProject(), t = an.parse({
      ...o.budgetGuard ?? rn,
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
    const o = this.getAuthoritativeProject(), t = cn.parse({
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
      (i) => ln({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = dn.parse({
      ...o.autoApprovePolicy ?? un,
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
    const o = this.getAuthoritativeProject(), t = pn(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = Ge.parse({
        ...o,
        revision: i,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (r) => r.decisionId !== n.decisionId && r.planId !== t.proposal.planId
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
    const o = this.getAuthoritativeProject(), t = qo(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (h) => ({
            ...h,
            revision: u,
            updatedAt: n,
            pendingNeedsMeCards: [
              ...(h.pendingNeedsMeCards ?? []).filter(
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
        apply: (h) => ({
          ...h,
          revision: u,
          updatedAt: n,
          pendingNeedsMeCards: (h.pendingNeedsMeCards ?? []).filter(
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
    }, c = {
      ...t.approvedPlan,
      baseRevision: i
    }, r = qo(a, {
      plan: c,
      action: "approve_plan",
      timestampIso: n
    }), d = r.ok && !r.cancelled ? r.approvedPlan : c, g = r.ok && !r.cancelled ? r.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = g, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = i, this.emit(), {
      ...t,
      approvedPlan: d,
      approvalToken: g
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
      const { result: c, ledger: r } = await a;
      return r && n.set(i.stepId, r), c;
    }, n);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await hn(n, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== n.id) return i;
    const a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), r = /* @__PURE__ */ new Map();
    for (const u of n.stepFingerprintCache ?? [])
      r.set(u.fingerprintSha256, u);
    for (const u of i.newCacheEntries)
      r.set(u.fingerprintSha256, u);
    const d = (n.pendingNeedsMeCards ?? []).filter(
      (u) => u.planId !== t.planId
    ), g = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: c,
        permissionMode: i.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...i.newLedgerEntries.map((h) => o?.get(h.stepId) ?? h)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            Wo(u.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(r.values()),
        pendingNeedsMeCards: g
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
    ), i = n && e.length === 1 ? mn(t, n, e[0], o) : gn(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), r = {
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
        (u) => u.conflictId !== r.conflictId
      ),
      r
    ], g = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (u) => u.conflictId !== r.conflictId
      ),
      i.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${r.conflictId})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: c,
        conflictSessions: d,
        pendingNeedsMeCards: g
      })
    }), this.publishedRevision = a, this.emit(), {
      ...i,
      session: r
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
    const o = this.getAuthoritativeProject(), t = fn(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (g) => ({
            ...g,
            revision: r,
            updatedAt: d,
            conflictSessions: (g.conflictSessions ?? []).map(
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: r,
                sourcePatches: u.sourcePatches.map((h) => ({
                  ...h,
                  expectedRevision: r
                })),
                candidates: u.candidates.map((h) => ({
                  ...h,
                  patchPayload: {
                    ...h.patchPayload,
                    expectedRevision: r
                  }
                }))
              } : u
            ),
            pendingNeedsMeCards: [
              ...(g.pendingNeedsMeCards ?? []).filter(
                (u) => u.conflictId !== e.conflictId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = r, this.emit();
      }
      return t;
    }
    const n = this.allocateNextRevision(), i = n === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (r) => r.auditId === t.auditRecord.auditId ? Object.freeze({ ...r, appliedRevision: n }) : r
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
    const o = this.getAuthoritativeProject(), t = vn(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Ie(
      e.length > 0 ? e : Ze(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? Ie(
      Ze(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...n,
      roomMode: o?.roomMode ?? n.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : n.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((r) => r.id === t.id ? {
      ...r,
      revision: a,
      updatedAt: c,
      defaultResponderBotId: e,
      linkedBotIds: i.linkedBotIds,
      collaborationRoom: {
        ...i,
        messages: r.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: r.collaborationRoom?.executedActionBatchKeys
      }
    } : r), this.publishedRevision = a, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), n = t.collaborationRoom, i = { ...Ie(
      o,
      n?.messages,
      n?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: n?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: c } = i, r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((g) => g.id === t.id ? {
      ...g,
      revision: r,
      updatedAt: d,
      linkedBotIds: a,
      defaultResponderBotId: c,
      collaborationRoom: {
        ...i,
        messages: g.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: g.collaborationRoom?.executedActionBatchKeys
      }
    } : g), this.publishedRevision = r, this.emit(), i;
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const n = e.map((d) => Ue.parse(d)), i = this.getCollaborationRoom(o), a = {
      ...i,
      messages: [...i.messages, ...n]
    }, c = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    if (t)
      this.history.execute({
        label: "追加协作消息",
        apply: (d) => ({
          ...d,
          revision: c,
          updatedAt: r,
          collaborationRoom: a
        })
      });
    else {
      const d = this.getAuthoritativeProject().id;
      this.history.patchSnapshots((g) => {
        if (g.id !== d) return g;
        const u = g.collaborationRoom ?? Ie(o, [], g.defaultResponderBotId);
        return {
          ...g,
          updatedAt: r,
          revision: c,
          collaborationRoom: { ...u, messages: [...u.messages, ...n] }
        };
      });
    }
    return this.publishedRevision = c, this.emit(), a;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.emit());
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = e.flatMap(({ turnTrace: f, ...y }) => {
      const x = y.senderType === "bot" ? "assistant" : y.senderType;
      if (x === "assistant" && o?.proposeActions) {
        const w = bn(x, y.content), N = f?.actionExecution?.pendingActions ?? w?.actions ?? [], D = f?.actionExecution?.warnings ?? w?.warnings ?? [];
        if (w && (N.length || D.length)) {
          const $ = {
            batchKey: ls(y.messageId, y.messageId),
            appliedCount: 0,
            skippedCount: D.length,
            proposalCount: N.length,
            summaryZh: N.length ? "待确认提案" : "未应用时间轴动作",
            status: N.length ? "proposed" : "skipped",
            warnings: D,
            pendingActions: N
          };
          return [Ue.parse({
            ...y,
            roomMessageId: w.roomMessageId ?? y.roomMessageId,
            content: w.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: y.messageId,
              state: "done",
              toolCalls: [],
              actionExecution: $
            }
          })];
        }
      }
      const B = yn(x, y.content);
      return B ? [Ue.parse({ ...y, ...B })] : [];
    });
    if (t.length === 0) return;
    const n = ({ senderType: f, senderId: y, content: x, turnTrace: B }) => Cn(f, y, B?.actionExecution?.pendingActions?.length ? JSON.stringify([x, B.actionExecution.pendingActions]) : x), i = ({ senderType: f, senderId: y, roomMessageId: x }) => x && `${f}:${y}:${x.toLowerCase()}`, a = this.getCollaborationRoom(), c = new Set(a.messages.map(({ messageId: f }) => f)), r = new Set(a.messages.map(i)), d = new Set(a.messages.map(n)), g = t.filter((f) => {
      const y = i(f), x = n(f);
      return c.has(f.messageId) || (y ? r.has(y) : d.has(x)) ? !1 : (c.add(f.messageId), r.add(y), d.add(x), !0);
    });
    if (g.length === 0) return;
    const u = this.getAuthoritativeProject().id, h = this.allocateNextRevision(), k = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.patchSnapshots((f) => {
      if (f.id !== u) return f;
      const y = f.collaborationRoom ?? Ie(
        Ze(f.defaultResponderBotId),
        [],
        f.defaultResponderBotId
      ), x = [...y.messages, ...g].map((B) => ({
        message: B,
        timestamp: Date.parse(B.createdAtIso) || 0
      }));
      return x.sort((B, w) => B.timestamp - w.timestamp), {
        ...f,
        revision: h,
        updatedAt: k,
        collaborationRoom: { ...y, messages: x.map(({ message: B }) => B) }
      };
    }), this.publishedRevision = h, this.emit(), !o?.prepareMedia) return;
    const S = this.projectLoadEpoch;
    for (const f of g) {
      const y = f.turnTrace?.actionExecution;
      y?.pendingActions?.some(({ type: x }) => x === "import_local_media") && await this.applyChatActions(
        f,
        y,
        y.pendingActions,
        void 0,
        o.prepareMedia,
        !0,
        () => this.isCurrentProject(u, S) && (o.isCurrent?.() ?? !0)
      );
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: n, actions: i, warnings: a } = kn(e.content);
    if (!i.length && !a.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const c = this.getAuthoritativeProject(), r = ls(e.turnTrace.turnId, e.messageId);
    if (this.chatBatchReceipts.get(c.id, r) || c.collaborationRoom?.executedActionBatchKeys?.includes(r)) return !0;
    const d = c.permissionMode === "plan_only", g = d ? i : i.filter((k) => k.type === "propose_ai_generation"), u = {
      batchKey: r,
      appliedCount: 0,
      skippedCount: a.length,
      proposalCount: g.length,
      summaryZh: g.length ? "待确认提案" : "未应用时间轴动作",
      status: g.length ? "proposed" : "skipped",
      warnings: a,
      pendingActions: g
    }, h = { ...e, content: n || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: u } };
    return !d || t ? this.applyChatActions(h, u, i, o, t, d) : (this.commitChatActions(c, h, u), !0);
  }
  async adoptChatActions(e, o, t) {
    const n = this.history.current, i = n.collaborationRoom?.messages.find((c) => c.messageId === e), a = i?.turnTrace?.actionExecution;
    i && a?.pendingActions && Ts(a) && this.chatBatchReceipts.get(n.id, a.batchKey) !== "settled" && await this.applyChatActions(i, a, a.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, n, i) {
    const a = this.getAuthoritativeProject(), c = this.projectChatEpoch, r = a.collaborationRoom?.messages.find((h) => h.messageId === e), d = r?.turnTrace?.actionExecution, g = d?.pendingMediaAuthorizations?.find((h) => h.requestId === o);
    if (!n || !r || !d || !g) return;
    const u = JSON.stringify([a.id, d.batchKey]);
    if (!this.chatBatchesInFlight.has(u)) {
      this.chatBatchesInFlight.add(u);
      try {
        const h = await n({ requestId: o, authorizeDirectory: t }).catch(() => ({
          ok: !1,
          error: "无法授权本机素材。",
          refresh: !1
        }));
        if (!this.isCurrentChatSession(a.id, c)) return;
        const { filePath: k, targetTrack: S, startFrame: f, startSec: y, title: x } = g, B = { type: "import_local_media", filePath: k, targetTrack: S, startFrame: f, startSec: y, title: x };
        if (!h.ok) {
          const p = h.refresh ? await ds([B], i) : void 0;
          if (!this.isCurrentChatSession(a.id, c)) return;
          const $ = p ? d.pendingMediaAuthorizations.filter((j) => j.requestId !== o).concat(p.pending) : d.pendingMediaAuthorizations, E = [...d.pendingActions ?? [], ...p?.ready ?? []], O = E.length + ($?.length ?? 0);
          this.commitChatActions(this.getAuthoritativeProject(), r, {
            ...d,
            pendingMediaAuthorizations: $,
            pendingActions: E,
            proposalCount: O,
            status: O ? "proposed" : "skipped",
            skippedCount: d.skippedCount + 1,
            warnings: [.../* @__PURE__ */ new Set([...d.warnings ?? [], h.error, ...p?.warnings ?? []])]
          });
          return;
        }
        const w = ps(this.getAuthoritativeProject(), [{
          action: { ...B, filePath: h.media.filePath },
          media: h.media
        }], o), N = d.pendingMediaAuthorizations.filter((p) => p.requestId !== o), D = (d.pendingActions?.length ?? 0) + N.length;
        this.commitChatActions(w.project, r, {
          ...d,
          pendingMediaAuthorizations: N,
          proposalCount: D,
          appliedCount: d.appliedCount + w.appliedCount,
          skippedCount: d.skippedCount + w.warnings.length,
          warnings: [...d.warnings ?? [], ...w.warnings],
          summaryZh: w.appliedCount ? w.summaryZh : D ? "待确认提案" : "未应用时间轴动作",
          status: w.appliedCount ? "applied" : D ? "proposed" : "skipped"
        });
      } finally {
        this.chatBatchesInFlight.delete(u);
      }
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
    const r = this.getAuthoritativeProject(), d = this.projectChatEpoch, g = JSON.stringify([r.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(g)) return !1;
    this.chatBatchesInFlight.add(g);
    try {
      const { ready: u, pending: h, warnings: k } = await ds(t, i);
      if (!c()) return !1;
      const { edits: S, warnings: f } = a ? { edits: [], warnings: [] } : await Ga(u, n);
      if (!c() || !this.isCurrentChatSession(r.id, d)) return !1;
      const y = this.getAuthoritativeProject(), x = ps(y, S, o.batchKey), B = a ? u : u.filter((D) => D.type === "propose_ai_generation"), w = [...o.pendingMediaAuthorizations ?? [], ...h], N = B.length + w.length;
      return this.commitChatActions(x.project, e, {
        ...o,
        appliedCount: o.appliedCount + x.appliedCount,
        proposalCount: N,
        pendingActions: B,
        pendingMediaAuthorizations: w,
        skippedCount: o.skippedCount + k.length + f.length + x.warnings.length,
        warnings: [...o.warnings ?? [], ...k, ...f, ...x.warnings],
        summaryZh: x.appliedCount ? x.summaryZh : N ? "待确认提案" : "未应用时间轴动作",
        status: x.appliedCount ? "applied" : N ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(g);
    }
  }
  commitChatActions(e, o, t) {
    const n = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const h = Ee(e);
      h.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...h.issues.map(({ code: k, message: S }) => `${k}: ${S}`)]
      }, e = n);
    }
    const i = this.getCollaborationRoom(), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), r = (h, k) => {
      if (h.id !== e.id) return h;
      const S = h.collaborationRoom ?? { ...i, messages: [] }, f = { ...o, turnTrace: { ...o.turnTrace, actionExecution: k } };
      return {
        ...h,
        revision: a,
        updatedAt: c,
        collaborationRoom: {
          ...S,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...S.executedActionBatchKeys ?? [], t.batchKey])],
          messages: S.messages.some((y) => y.messageId === o.messageId) ? S.messages.map((y) => y.messageId === o.messageId ? f : y) : [...S.messages, f]
        }
      };
    }, d = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, g = r(n, d), u = Ge.parse(r(e, t));
    this.chatBatchReceipts.remember(u), this.history.patchSnapshots((h) => r(h, d)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => u }, g), this.publishedRevision = a, this.selectedClipId = u.selectedClipId ?? null, this.playhead = { ...u.playhead }, this.emit();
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
    const c = Ue.parse(a), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), g = (u) => {
      const h = u.collaborationRoom;
      return u.id !== n.id || !h?.messages.some((k) => k.messageId === e) ? u : {
        ...u,
        revision: r,
        updatedAt: d,
        collaborationRoom: { ...h, messages: h.messages.map((k) => k.messageId === e ? c : k) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(g) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: g }), this.publishedRevision = r, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ze(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = ys(e.content), i = eo(n), a = i ? Ie() : this.getCollaborationRoom(t), c = !i && a.roomMode === "local_builtin_studio", r = In(a, t, {
      content: e.content,
      explicitMentions: c ? [""] : e.explicitMentions,
      attachments: e.attachments
    });
    if (!r.ok)
      return {
        ok: !1,
        statusCode: r.statusCode,
        code: r.code,
        messageZh: r.messageZh
      };
    const d = (/* @__PURE__ */ new Date()).toISOString(), g = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${Xt(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, h = Ue.parse({
      messageId: u,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...r.slashCommand ? { slashCommand: r.slashCommand } : {},
      mentions: [...r.mentions],
      routedToBotIds: c ? [] : [...r.routedToBotIds],
      sourceCarrier: g,
      createdAtIso: d
    });
    if (!i) {
      const O = c ? Sn : "消息未发送，请通过 Orca 对话连接发送。", j = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: O,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: g,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([h, j], t), {
        ok: !0,
        statusCode: 200,
        userMessage: h,
        replyMessage: j,
        routedToBotIds: h.routedToBotIds,
        summaryZh: O
      };
    }
    const k = r.routedToBotIds[0], f = t.find((O) => O.botId === k)?.displayName ?? "分镜导演", y = Date.now();
    let x, B = "", w = "ovs.timeline.inspect", N = "已完成当前工程时间线与参数检查";
    if (r.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      w = "ovs_plan_execution", N = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, B = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), j = r.slashCommand === "/grade" ? O || "把画面调暖一点" : r.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", q = this.dispatchNaturalLanguageInstruction(j);
      x = q.patch?.patchId, w = q.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", N = q.summaryZh, B = q.summaryZh;
    }
    const D = Math.max(4, Date.now() - y), p = `msg_b_${Xt(`${u}:${k}:${d}`).slice(0, 10)}`, $ = (e.attachments?.length ?? 0) + r.extractedFilePaths.length, E = Ue.parse({
      messageId: p,
      senderType: "bot",
      senderId: k,
      senderName: f,
      content: r.isOfflineBuiltin ? `本地预览：${B}` : B,
      mentions: [],
      routedToBotIds: [...r.routedToBotIds],
      sourceCarrier: g,
      ...x ? { linkedProposalId: x } : {},
      turnTrace: {
        turnId: `turn_${p}`,
        state: "done",
        thinkingSummary: r.routingKind === "explicit_mention" ? `已按 @点名路由至「${f}」（默认负责人保持不变）${$ > 0 ? `，读取 ${$} 个附加素材` : ""}。` : r.isOfflineBuiltin ? `由「${f}」生成本地预览供你确认${$ > 0 ? `，已关联 ${$} 个本地文件` : ""}。` : `已路由至默认负责人「${f}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${p}`,
            toolName: w,
            argsPreview: JSON.stringify({
              routing: r.routingKind,
              attachments: $,
              slashCommand: r.slashCommand ?? null
            }),
            durationMs: D,
            status: "succeeded",
            outputSummary: N
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([h, E], t), {
      ok: !0,
      statusCode: 200,
      userMessage: h,
      replyMessage: E,
      routedToBotIds: r.routedToBotIds,
      ...r.slashCommand ? { slashCommand: r.slashCommand } : {},
      summaryZh: B,
      ...x ? { linkedPatchId: x } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return ma(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return ga(e, this.getAuthoritativeProject());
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
function hs(m, e) {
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
async function or(m) {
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
    const r = o?.repoFullName?.trim(), d = await n.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...r ? { repoFullName: r } : {},
      ...o?.branchName ? { branchName: o.branchName } : {},
      ...o?.commitMessage ? { commitMessage: o.commitMessage } : {},
      ...o?.prTitle ? { prTitle: o.prTitle } : {}
    });
    if (t.setGitHubBinding(d.binding), d.ok) {
      const g = [];
      return d.repoUrl && g.push(d.repoUrl), d.commitSha && g.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && g.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? g.length > 0 && !g.every((h) => d.message.includes(h)) ? `${d.message}（${g.join(" · ")}）` : d.message : g.length > 0 ? `GitHub 版本同步成功（${g.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: St(d.message ?? "", d.errorCode)
    };
  } catch (r) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: St(r)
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
  installPluginCommand: Rn,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function ms({
  store: m,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: n = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: r = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: g = !1,
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: h = "import-group",
  initialProvisioningMode: k = "safe_bridge_guided",
  initialExistingGroups: S,
  initialPluginProposalsPopoverOpen: f = !1,
  initialOrcaHostProbe: y = null,
  initialDiscoveredBots: x = null,
  initialRoomMessages: B,
  initialTheme: w = "dark",
  botClockNowMs: N
} = {}) {
  const D = R.useMemo(
    () => Pn(o),
    [o]
  ), p = R.useMemo(
    () => m ?? new tr(),
    [m]
  ), $ = R.useRef(null), [E, O] = R.useState(
    () => p.getSnapshot()
  ), [j, q] = R.useState(t), [oe, me] = R.useState(w), [ge, fe] = R.useState(
    a
  ), [Se, we] = R.useState(0), _ = fa($, {
    leftHubActive: D.embedBotChat,
    rightDrawerOpen: ge
  }), [M, V] = R.useState(
    c
  ), [Ce, ze] = R.useState(
    r
  ), [at, Ke] = R.useState(!1), [rt, We] = R.useState(
    f
  ), [Pt, co] = R.useState(
    g
  ), [ws, ne] = R.useState(null), [Ns, de] = R.useState("info"), [$s, Pe] = R.useState(null), [Rt, lo] = R.useState(
    u
  ), [Os, Ds] = R.useState(h), [ve, xt] = R.useState(k), [uo, po] = R.useState(() => S ?? []), [Ls, ho] = R.useState(!1), [js, Ne] = R.useState(!1), [Tt, Fs] = R.useState(null), qe = R.useRef(0), ct = (s) => {
    qe.current++, Fs(s);
  }, [Gs, ae] = R.useState(null), [Us, ue] = R.useState("info"), [Hs, _t] = R.useState(!1), [Zs, Mt] = R.useState(!1), [Vs, re] = R.useState(null), [mo, At] = R.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [zs, go] = R.useState(), $e = R.useRef(), [Ks, Ws] = R.useState(
    null
  );
  R.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((l) => {
        !s && l && typeof l.healthy == "boolean" && Ws(l);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [qs, Qs] = R.useState(null), [fo, vo] = R.useState({}), be = R.useRef(/* @__PURE__ */ new Map()), lt = R.useRef(() => {
  });
  R.useEffect(() => {
    const s = be.current;
    return () => {
      s.clear(), be.current = /* @__PURE__ */ new Map();
    };
  }, [E.project.id, E.projectChatEpoch, p]);
  const [Js, Xs] = R.useState([]), [J, dt] = R.useState(
    () => x && x.length > 0 ? x : Ze(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [Ys, bo] = R.useState(
    void 0
  ), [Bt, yo] = R.useState(
    n
  ), [Qe, ut] = R.useState(
    i
  ), [ei, ti] = R.useState(null), [oi, si] = R.useState("otio"), [ko, ii] = R.useState(!1), [ce, se] = R.useState(
    d
  ), [ni, ai] = R.useState(50), [Re, pe] = R.useState(null), [Je, xe] = R.useState(null), [Et, pt] = R.useState(!1), [wt, Io] = R.useState(!1), [So, Co] = R.useState(!1), [ri, Nt] = R.useState({}), [Po, Ro] = R.useState(), Oe = R.useRef(!1);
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
  const [ci, xo] = R.useState(!1), [li, G] = R.useState(null), [di, Q] = R.useState(null), [Xe, Te] = R.useState(
    y
  ), [To, ye] = R.useState(!1), [K, _e] = R.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [ui, pi] = R.useState(null), [hi, De] = R.useState(null), [mi, ht] = R.useState(!1), [gi, Me] = R.useState(
    null
  );
  R.useEffect(() => (O(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    O(s);
    const l = s.project.orcaConnection?.boundProjectPath ?? null;
    l && _e((v) => v === l ? v : l);
  })), [p]), R.useEffect(() => {
    if (!e) return;
    let s = !0;
    const l = e.subscribeProjectSync((b) => {
      p.mergeExternalProjectDocument(b);
    }), v = e.subscribeProjectFileChanges?.((b) => {
      b.filePath && _e(b.filePath), b.project ? (b.liveSession ? p.applyLiveProjectDocument(b.project) : p.mergeExternalProjectDocument(b.project), De(`已同步外部更新：${b.filePath.split(/[/\\]/).pop()}`)) : b.error && p.setOrcaConnection({
        liveSyncPhase: b.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: b.error
      }, !1);
    }), I = e.onThemeChange((b) => {
      me(b);
    });
    return e.discoverStudioBots && !x ? (ye(!0), e.discoverStudioBots({ activeProjectPath: K }).then((b) => {
      if (!s) return;
      $e.current = b.groupBindingSignature;
      const P = Array.isArray(b?.discoveredBots) ? b.discoveredBots : [];
      Te(b), dt(P), bo(b?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!b?.runtimeReachable,
        connectedBotNames: P.filter(Qo).map((C) => C.botId)
      }, !1), p.syncDiscoveredStudioBots(P);
    }).catch(() => {
      s && Te(Jt);
    }).finally(() => {
      s && ye(!1);
    })) : e.probeOrcaHost && !y && (ye(!0), e.probeOrcaHost().then((b) => {
      s && (Te(b), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: b.runtimeReachable
      }, !1));
    }).catch(() => {
      s && Te(Jt);
    }).finally(() => {
      s && ye(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((b) => {
      s && (pi(b), b.boundProjectPath && _e(b.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, l(), v?.(), I();
    };
  }, [e, p, y]), R.useEffect(() => {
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
      const L = C.tagName;
      return L === "INPUT" || L === "TEXTAREA" || L === "SELECT" || C.isContentEditable ? !0 : !!C.closest?.('[contenteditable="true"]');
    }, I = (C) => {
      if (!C || typeof Element > "u" || !(C instanceof Element)) return !1;
      if (C.closest?.(s))
        return !0;
      try {
        if (C.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, b = () => {
      if (typeof document > "u") return !1;
      const C = $.current ? [$.current, document] : [document];
      for (const L of C) {
        if (L.querySelector(l))
          return !0;
        try {
          if (L.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, P = (C) => {
      C.key === "Escape" && (C.defaultPrevented || Bt || Qe || Pt || Rt || M || Ce || at || rt || v(C.target) || I(C.target) || typeof document < "u" && (v(document.activeElement) || I(document.activeElement)) || b() || (C.preventDefault(), _.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", P, !1), () => window.removeEventListener("keydown", P, !1);
  }, [
    _.expandedZone,
    _.restoreExpandedZone,
    Bt,
    Qe,
    Pt,
    Rt,
    M,
    Ce,
    at,
    rt
  ]), R.useEffect(() => {
    if (!Et) return;
    const s = E.project.settings.fps, l = va(E.project, 15), v = setInterval(() => {
      const I = p.getSnapshot().project.playhead.value, b = I + 2 >= l ? 0 : I + 2;
      p.scrubPlayhead(F(b, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(v);
  }, [Et, E.project.settings.fps, p]);
  const { project: A } = E, ke = st(A), $t = ke?.id === Po?.clipId ? ke?.takes.find((s) => s.id === Po?.takeId) : void 0, fi = ke && $t ? { ...ke, mediaRef: $t.mediaRef } : ke, _o = A.nodeGraphs.find((s) => s.id === ke?.nodeGraphId) ?? A.nodeGraphs[0] ?? null, Ye = A.pendingBotPatches ?? [], Mo = async (s) => {
    if (!(So || !e?.importMediaFiles)) {
      Co(!0);
      try {
        const l = await e.importMediaFiles(s);
        if (!l.length || p.getSnapshot().project.id !== A.id) return;
        if (p.importMediaFiles(l)) {
          Nt((I) => ({ ...I, ...Object.fromEntries(l.map((b) => [b.filePath, b.playbackUrl])) }));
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
    p.addFalTakeCandidates(v, l), Nt((I) => ({
      ...I,
      ...Object.fromEntries(v.flatMap((b) => {
        const P = s.playbackUrls?.[b.id];
        return P ? [[b.mediaRef.uri, P]] : [];
      }))
    }));
  }, vi = async (s) => {
    if (!wt || !e?.falRunQueue || Oe.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Oe.current = !0;
    try {
      const l = await e.falRunQueue(s);
      return l.ok && p.getSnapshot().project.id === s.projectId && (l.ledgerEntry && p.recordExternalGenerationCost(l.ledgerEntry), Ao(l, s.durationSec ?? 5)), l;
    } finally {
      Oe.current = !1;
    }
  }, bi = async () => {
    if (Oe.current) return;
    const l = p.getSnapshot().activeExecutionPlan?.steps.some((C) => C.enabledByUser && !C.cacheHit && C.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !wt || !l) {
      const C = await p.executeActivePlanDemo();
      C && G(`离线演示 · ${C.messageZh}`);
      return;
    }
    const v = A.modelPoolConfig ?? Yt, I = En(v.customFalEndpoints).filter((C) => C.modality === "video" && v.enabledModelIds.includes(C.modelId));
    Oe.current = !0;
    const b = [];
    let P = "";
    try {
      G("正在生成真实候选镜头…");
      const C = await p.executeActivePlanWithFal(async (L, T) => {
        const U = I.find((le) => le.modelId === L.providerId) ?? I.find((le) => le.category === "text-to-video");
        if (!U)
          return P = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: P } };
        const X = Math.min(45, Math.max(2, T?.clipDurationSec ?? 5)), H = T?.params, Z = await e.falRunQueue({
          projectId: A.id,
          clipId: L.targetClipIds[0] ?? "new-shot",
          prompt: T?.prompt || L.labelZh,
          endpointIds: [U.modelId],
          durationSec: X,
          resolution: "480p",
          confirmedMaxCostUsd: L.estimatedCostUsd,
          startImageUrl: typeof H?.startImageUrl == "string" ? H.startImageUrl : void 0,
          videoUrl: typeof H?.videoUrl == "string" ? H.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return Z.ok ? b.push({ result: Z, durationSec: X }) : P = Z.messageZh, {
          ledger: Z.ledgerEntry,
          result: {
            ok: Z.ok,
            actualCostUsd: Z.settledCostUsd,
            outputUri: Z.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: Z.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== A.id) return;
      for (const L of b) Ao(L.result, L.durationSec);
      G(P || C?.messageZh || "生成任务未完成。");
    } catch (C) {
      Q(C instanceof Error ? C.message : "无法执行生成计划。");
    } finally {
      Oe.current = !1;
    }
  }, Ae = A.pendingNeedsMeCards ?? [], Bo = A.conflictSessions ?? [], Eo = A.conflictAuditLog ?? [], et = A.botPresence ?? [], yi = A.botActions ?? [], [ki, wo] = R.useState(
    () => N ?? Date.now()
  ), Ot = N ?? ki;
  R.useEffect(() => {
    if (N !== void 0 || et.length === 0) return;
    wo(Date.now());
    const s = setInterval(() => {
      wo(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [N, et]);
  const Ii = et.filter(
    (s) => ba(s, Ot)
  ).length, Dt = Je?.patch ?? (Re ? Ye.find((s) => s.patchId === Re) : Ye.find((s) => !!s.gradeParams)) ?? null;
  R.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Ae)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Ae]);
  const No = R.useMemo(() => {
    const s = A.collaborationRoom ?? Ie(
      J,
      B ?? [],
      A.defaultResponderBotId
    );
    return s.messages.length === 0 && B && B.length > 0 ? { ...s, messages: [...B] } : s;
  }, [
    A.collaborationRoom,
    A.defaultResponderBotId,
    J,
    B
  ]), Be = No.defaultResponderBotId ?? A.defaultResponderBotId ?? J.find((s) => s.isDefaultLead)?.botId ?? J[0]?.botId ?? null, Si = J.find((s) => s.botId === Be) ?? null, Y = R.useMemo(
    () => J.filter(Qo),
    [J]
  );
  R.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, l = A.id;
    return go(void 0), hs(async (v) => {
      const I = p.getSnapshot().projectLoadEpoch, b = $e.current, P = qe.current, C = await s({ projectId: l }), L = () => v() && p.isCurrentProject(l, I) && P === qe.current;
      L() && !C.stale && !C.error && b === $e.current && ($e.current = C.bindingSignature, go(C.groupTitle), await p.mergeOrcaGroupHistory(C.messages, {
        proposeActions: !0,
        prepareMedia: e.prepareChatMedia,
        isCurrent: () => L() && C.bindingSignature === $e.current
      }));
    }, 3e3);
  }, [e, p, A.id, E.projectChatEpoch, Tt]);
  const $o = Y.length > 0;
  R.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !$o))
      return hs(async (l) => {
        const v = p.getSnapshot().projectLoadEpoch, I = qe.current, b = await s({ projectId: A.id });
        l() && !b.stale && I === qe.current && p.isCurrentProject(A.id, v) && p.setTeamLiveStatus(b.members);
      }, 2e3);
  }, [e, p, A.id, E.projectChatEpoch, $o, Tt]), R.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, l = be.current;
    let v = !1, I = !1, b, P = 1 / 0;
    const C = () => !v && p.isCurrentChatSession(A.id, E.projectChatEpoch), L = async (X, H) => {
      if (!C()) return;
      const { turnTag: Z, botName: le } = X.target, ee = H.status === "working";
      H.status !== "done" && !ee && (X.blocked = !0);
      const z = H.activitySteps, Fe = z?.map((he) => he.kind === "tool" && he.state === "running").lastIndexOf(!0) ?? -1, mt = H.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Fe >= 0 ? `正在运行：${z?.[Fe]?.label}（第 ${Fe + 1} 步）` : `正在思考下一步…${z?.length ? `（已记录 ${z.length} 步）` : ""}`, Ut = `msg_orca_${Z}`, gt = {
        recordHistory: !1,
        content: ee ? H.interimText : H.status === "done" ? H.replyText || `「${le}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : `无法获取「${le}」的回复：${H.error ?? "Orca 对话未完成。"}`,
        trace: {
          ...z ? { activitySteps: z } : {},
          thinkingSummary: ee ? mt : void 0,
          agentStatusDetail: H.agentStatusDetail ?? (ee ? "thinking" : H.status),
          completedAtMs: ee ? void 0 : Date.now()
        },
        toolCalls: ee && !z && !H.toolCalls.length ? void 0 : H.toolCalls.map(({ name: he, state: ft }, Ht) => ({
          callId: `${Z}_${Ht}`,
          toolName: he,
          argsPreview: "",
          outputSummary: ft,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(ft) ? "failed" : /done|success|complete|finish/i.test(ft) ? "succeeded" : ee ? "running" : "interrupted"
        }))
      };
      if (H.status === "done") {
        const he = p.getCollaborationRoom().messages.find((Ht) => Ht.messageId === Ut);
        (!he?.turnTrace || await p.receiveChatActionReply({
          ...he,
          content: gt.content ?? he.content,
          turnTrace: { ...he.turnTrace, ...gt.trace, state: "done", toolCalls: gt.toolCalls ?? [] }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && C() && l.delete(Ut);
      } else p.updateCollaborationMessageTurnState(Ut, ee ? "working" : "blocked", gt);
    }, T = (X) => {
      if (!C() || I || ![...l.values()].some((Z) => !Z.blocked)) return;
      const H = Date.now() + X;
      H >= P || (clearTimeout(b), P = H, b = setTimeout(() => {
        P = 1 / 0, U();
      }, X));
    }, U = async () => {
      if (!(I || !C())) {
        I = !0;
        try {
          const X = [...l.values()].filter((Z) => Z.blocked ? !1 : Date.now() < Z.expiresAt ? !0 : (L(Z, { ...Z.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }), !1)), H = (Z) => l.has(`msg_orca_${Z.turnTag}`);
          for (let Z = 0; Z < X.length && C(); Z += 5) {
            const le = X.slice(Z, Z + 5).filter(({ target: z }) => H(z));
            if (!le.length) continue;
            const ee = await s.call(e, { targets: le.map(({ target: z }) => z) }).catch((z) => ({
              ok: !1,
              error: z instanceof Error ? z.message : String(z)
            }));
            if (!C()) return;
            for (const z of le) {
              if (!H(z.target)) continue;
              const Fe = ee.ok ? ee.replies.find((mt) => mt.requestId === z.target.requestId && mt.botId === z.target.botId) : void 0;
              Fe ? (z.failures = 0, await L(z, Fe)) : ++z.failures >= 3 && L(z, {
                ...z.target,
                status: "failed",
                toolCalls: [],
                error: ee.ok ? "Orca 未返回对应回执。" : ee.error
              });
            }
          }
        } finally {
          I = !1, T(1e3);
        }
      }
    };
    return lt.current = T, T(500), () => {
      v = !0, clearTimeout(b), lt.current = () => {
      };
    };
  }, [e, A.id, E.projectChatEpoch, p]);
  const Ci = R.useMemo(
    () => xn({
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Xe?.runtimeReachable,
      linkedBotCount: Y.length
    }),
    [Y.length, Xe?.runtimeReachable]
  );
  R.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: K,
      activeProjectRevision: A.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Be,
      linkedStudioBots: Y.map((s) => s.botId),
      permissionMode: A.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Ae.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    K,
    A.revision,
    o,
    Be,
    Y,
    A.permissionMode,
    Ae
  ]);
  const Le = () => {
    if (e?.discoverStudioBots) {
      ye(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: K
      }).then((s) => {
        $e.current = s.groupBindingSignature;
        const l = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Te(s), dt(l), bo(s?.probeDurationMs), p.syncDiscoveredStudioBots(l), ne(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ye(!1);
      });
      return;
    }
    Ft();
  }, Pi = (s, l, v) => {
    const b = J.find((P) => P.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: b,
        projectPath: K,
        action: l,
        attachVideoStudioMcp: v
      }).then((P) => {
        Pe(null), de(P.ok ? "success" : "error"), ne(P.messageZh), P.ok && Le();
      });
      return;
    }
    dt(
      (P) => P.map((C) => {
        if (C.botId !== s) return C;
        const L = l === "bind", T = L && (C.signals.hasVideoStudioMcp || !!v);
        return {
          ...C,
          linkState: L ? T ? "linked_ready" : "needs_mcp_setup" : C.signals.hasVideoStudioMcp || C.signals.installedOvsSkills.length > 0 || C.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...C.signals,
            hasVideoStudioMcp: T,
            explicitProjectBinding: L
          }
        };
      })
    ), Pe(null), de("success"), ne(
      l === "bind" ? `已将「${b}」加入当前工程协作绑定。` : `已将「${b}」移出当前工程协作绑定。`
    );
  }, Oo = () => {
    const s = J.filter(
      (P) => P.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const l = s.filter((P) => P.linkState !== "unrelated_hidden"), v = s.filter((P) => P.linkState === "unrelated_hidden"), I = (P) => ({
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
    }), b = [];
    return l.length > 0 && b.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: l.map(I)
    }), v.length > 0 && b.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: v.map(I)
    }), b;
  }, Do = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      ho(!0), re(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ve),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, l]) => {
        xt(s), po(
          l.length > 0 ? l : Oo()
        );
      }).catch((s) => {
        re(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        ho(!1);
      });
      return;
    }
    S || po(Oo());
  }, Lt = (s) => {
    Ds(s), re(null), ae(null), lo(!0), Do();
  }, Ri = (s) => {
    if (re(null), e?.importOrcaGroupToProject) {
      Ne(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: K
      }).then((T) => {
        ct(T), At(T.groupName), ue("success"), ae(
          T.messageZh ?? `已成功接入并绑定团队「${T.groupName}」。`
        ), T.defaultResponderBotId && p.setDefaultResponderBotId(T.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: T.linkedBotIds
        }), Le();
      }).catch((T) => {
        re(
          T instanceof Error ? T.message : "接入团队失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    const l = uo.find((T) => T.groupId === s.groupId), v = [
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
    ], I = new Map(v.map((T) => [T.botId, T])), b = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((T) => I.get(T)).filter((T) => !!T) : l?.members ?? [];
    if (b.length === 0) {
      re("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const P = b.find((T) => T.botId === s.defaultResponderBotId) ?? b[0], C = s.groupName ?? l?.name ?? "Orca 协作群", L = b.map((T) => T.displayName);
    At(C), P && p.setDefaultResponderBotId(P.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: b.map((T) => T.botId)
    }), ct({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ve,
      groupName: C,
      linkedBotIds: b.map((T) => T.botId),
      defaultResponderBotId: P?.botId ?? null,
      memberStatuses: b.map((T, U) => ({
        roleKey: `group-member-${U + 1}`,
        requestedName: T.displayName,
        displayName: T.displayName,
        botId: T.botId,
        state: T.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: T.botId === P?.botId,
        hasVideoStudioMcp: T.hasVideoStudioMcp
      })),
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Jo(
          C,
          L,
          K
        )
      } : {},
      messageZh: `已接入团队「${C}」（共 ${b.length} 位成员：${L.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    }), ue("success"), ae(
      `已接入团队「${C}」（共 ${b.length} 位成员：${L.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    );
  }, Lo = async (s) => {
    ct(s), xt(s.modeUsed), At(s.groupName);
    const l = s.linkedBotIds.length, v = s.memberStatuses.length > 0 && l === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || v) {
      _t(!1), ue("success"), ae(
        s.messageZh ?? `团队「${s.groupName}」全部 ${l} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Le();
      return;
    }
    const I = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await je(I) : !1) ? (_t(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ue("info"), ae(
      s.targetHintZh ?? s.messageZh ?? vt
    )) : (ue("warning"), ae(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ue("info"), ae(
      s.targetHintZh ?? s.messageZh ?? vt
    ))) : (_t(!0), ue("warning"), ae(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Le();
  }, xi = (s) => {
    if (re(null), e?.provisionTeamFromTemplate) {
      Ne(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: K
      }).then((U) => Lo(U)).catch((U) => {
        re(
          U instanceof Error ? U.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    const l = Mn(s.templateId);
    if (!l) return;
    const v = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? l.members.filter((U) => s.selectedRoleKeys.includes(U.roleKey)) : l.members, I = s.groupName?.trim() || l.defaultGroupName, b = v.map((U, X) => {
      const H = s.memberNameOverrides?.[U.roleKey]?.trim() || U.defaultName;
      return {
        roleKey: U.roleKey,
        requestedName: H,
        displayName: H,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? U.roleKey === s.defaultLeadRoleKey : X === 0,
        hasVideoStudioMcp: !1
      };
    }), P = v.map((U, X) => ({
      name: s.memberNameOverrides?.[U.roleKey]?.trim() || U.defaultName,
      purpose: U.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? U.roleKey === s.defaultLeadRoleKey : X === 0
    })), C = An({
      groupName: I,
      members: P,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), L = P.map(
      (U) => Bn({
        name: U.name,
        purpose: U.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), T = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: C,
      targetHintZh: vt,
      offerCommands: L,
      modeUsed: ve,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: b,
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Jo(
          I,
          b.map((U) => U.displayName),
          K
        )
      } : {},
      messageZh: vt
    };
    Lo(T);
  }, Ti = (s) => {
    if (re(null), e?.refreshTemplateProvisioningStatus) {
      Ne(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: K
      }).then((l) => {
        ct(l), xt(l.modeUsed);
        const v = l.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        ue(v > 0 ? "success" : "info"), ae(
          l.messageZh ?? `已刷新：当前已就绪 ${v} / ${l.memberStatuses.length}。`
        ), l.linkedBotIds.length > 0 && Le();
      }).catch((l) => {
        re(
          l instanceof Error ? l.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    ue("info"), ae(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, _i = (s, l) => {
    const v = async (I) => {
      if (!I.ok) {
        Pe(I.botPromptText || null), de("error"), ne(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        Mt(!1), Pe(null), de("success"), ne(I.messageZh);
        return;
      }
      if (Pe(I.botPromptText), !await je(I.botPromptText)) {
        Mt(!0), de("warning"), ne(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Mt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        de("warning"), ne(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      de("info"), ne(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: l }).then((I) => v(I)).catch((I) => {
        Pe(null), de("error"), ne(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = Tn({ name: s, purpose: l }), b = _n(s);
      v({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: b,
        messageZh: b
      });
    } catch (I) {
      Pe(null), de("error"), ne(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, jo = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Y.map((v) => v.botId)
    }), dt(
      (v) => v.map((I) => ({ ...I, isDefaultLead: I.botId === s }))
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
          projectPath: K ?? A.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const v = await e.openOrcaApp();
        l = v.ok ? "已打开 Orca 桌面端。" : v.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (v) {
      l = `无法打开 Orca：${v instanceof Error ? v.message : String(v)}`;
    }
    return Qs(l), l;
  }, Fo = async (s, l) => {
    const v = be.current, I = () => be.current === v && p.isCurrentChatSession(A.id, E.projectChatEpoch);
    if (!I()) return;
    vo(({ [s]: P, ...C }) => C);
    let b;
    try {
      const P = A.tracks.flatMap((L) => L.clips), C = await e?.sendRoomMessage?.({
        ...l,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: A.name.slice(0, 256),
          width: A.settings.width,
          height: A.settings.height,
          fps: A.settings.fps,
          clipCount: P.length,
          durationSec: P.reduce((L, T) => Math.max(
            L,
            Ve(T.timelineStart) + Ve(T.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Be ?? void 0,
          liveProject: A
        }
      });
      if (!I()) return;
      if (C?.dispatchedTargets?.length) {
        const L = Date.now() + 6e5;
        for (const T of C.dispatchedTargets)
          v.set(`msg_orca_${T.turnTag}`, { target: T, expiresAt: L, failures: 0, blocked: !1 });
        p.appendCollaborationMessages(C.dispatchedTargets.map((T) => ({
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
        })), J, !1), lt.current(500);
      }
      C?.failedTargets?.length ? b = { error: C.error || C.messageZh, botIds: C.failedTargets.map(({ botId: L }) => L) } : !C?.ok || !C.messageId ? b = { error: C?.error ?? C?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : C.dispatchedTargets?.length || (b = { messageId: C.messageId });
    } catch (P) {
      b = { error: P instanceof Error ? P.message : String(P), botIds: l.explicitMentions };
    }
    if (b && I()) {
      const P = b;
      vo((C) => ({ ...C, [s]: P }));
    }
  }, Go = async (s) => {
    Q(null);
    const l = ys(s.content);
    if (l === "/handoff-orca") {
      await jt();
      return;
    }
    if (!eo(l) && Y.length > 0) {
      const I = `msg_u_${crypto.randomUUID()}`;
      p.appendCollaborationMessages([{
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
      }], J, !1), await Fo(I, s);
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
    eo(l) && G(v.summaryZh), v.linkedPatchId && pe(v.linkedPatchId);
  }, Ft = () => {
    if (!e?.probeOrcaHost) {
      Te(Jt);
      return;
    }
    ye(!0), e.probeOrcaHost().then((s) => {
      Te(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ye(!1);
    });
  }, Mi = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Ft();
    });
  }, Gt = async () => {
    const s = K ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const l = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return l.ok && l.filePath ? (_e(l.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: l.filePath,
        liveSyncPhase: "watching"
      }), De(`已绑定 Live Sync：${l.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(l.filePath).then((v) => {
        p.setGitHubBinding(v);
      }).catch(() => {
      }), l.filePath) : null;
    }
    return s;
  }, Ai = async () => {
    ht(!0), Me(null);
    try {
      const s = await Gt();
      if (!s)
        return Me(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const l = s.split(/[/\\]/).pop() ?? s;
      return Me(
        `已保存到独立工程目录（${l}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Me(St(s)), null;
    } finally {
      ht(!1);
    }
  }, Uo = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), _e(s.filePath), De(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((l) => {
        p.setGitHubBinding(l);
      }));
    });
  }, Ho = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, K, s).then((l) => {
      l.ok && l.filePath && (l.filePath !== K && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: l.filePath, liveSyncPhase: "watching" }), _e(l.filePath), De(`已保存：${l.filePath.split(/[/\\]/).pop()}`));
    });
  }, Bi = (s) => {
    xo(!0), Q(null), p.runFourBotDemoPipeline({ templateId: s }).then((l) => {
      const v = (/* @__PURE__ */ new Date()).toISOString(), I = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: ie["director-bot"].displayNameZh,
        content: l.messageZh,
        mentions: [],
        routedToBotIds: [...l.activeBotRoles],
        sourceCarrier: o,
        ...l.patchIds[0] ? { linkedProposalId: l.patchIds[0] } : {},
        createdAtIso: v
      };
      p.appendCollaborationMessages([I], J), G(
        `${l.messageZh}（耗时 ${(l.elapsedMs / 1e3).toFixed(2)}s）`
      ), l.patchIds[0] && pe(l.patchIds[0]);
    }).finally(() => {
      xo(!1);
    });
  }, Ei = (s, l) => {
    ht(!0), Me(null), or({
      action: s,
      options: l,
      store: p,
      hostAdapter: e,
      boundProjectPath: K,
      bindProject: Gt
    }).then((v) => {
      Me(v.statusMessage);
    }).catch((v) => {
      Me(St(v));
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
    Re === s && pe(null), G("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, tt = (s, l, v) => {
    if (Q(null), l.actionType === "apply_conflict_candidate" && s.conflictId) {
      const I = typeof l.payload?.candidateId == "string" ? l.payload.candidateId : void 0, b = p.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: p.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: I
      });
      b.ok ? (xe(null), G(
        `已采纳冲突方案（${b.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : Q(b.messageZh);
      return;
    }
    if (l.actionType === "approve_plan" || l.actionType === "downgrade_local" || l.actionType === "raise_cap" || l.actionType === "cancel") {
      const I = typeof l.payload?.timelineProposalId == "string" ? l.payload.timelineProposalId : null;
      if (I) {
        if (l.actionType === "cancel")
          p.rejectTimelineEditProposal(I), G("已取消本次时间线提案，原镜头保持不变。");
        else if (l.actionType === "approve_plan") {
          const P = p.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          P.ok ? G("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(P.messageZh);
        } else {
          const P = p.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          P.ok ? G("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(P.messageZh);
        }
        return;
      }
      const b = p.getSnapshot().activeExecutionPlan;
      if (b && (!s.planId || b.planId === s.planId)) {
        const P = typeof l.payload?.runCostCapUsd == "number" ? l.payload.runCostCapUsd : void 0, C = p.approveExecutionPlan({
          plan: b,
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
        bi();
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
      const b = s.options.find((P) => P.actionType === "downgrade_local");
      if (b) {
        tt(s, b);
        return;
      }
    }
    if (v.includes("取消") || v.includes("停止") || v.includes("保留")) {
      const b = s.options.find((P) => P.actionType === "cancel");
      if (b) {
        tt(s, b);
        return;
      }
    }
    const I = s.options.find((b) => b.recommended) ?? s.options[0];
    I && (tt(s, I), G(`已收到自由回复「${v}」，按推荐路径继续执行。`));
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
  }, wi = async (s, l) => {
    let v = l?.overlayAssets;
    if (s === "local-render" && !v && e?.captureOverlayAssets) {
      const b = p.getSnapshot().project, P = p.exportProvider.createDefaultLocalRenderSpec(b, l?.localRender);
      v = await e.captureOverlayAssets(b, P, {
        outputDir: l?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...l, overlayAssets: v });
    const I = p.getSnapshot().lastExportPreview;
    if (e && I) {
      const b = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${I.fileName}.txt` : I.fileName,
        mimeType: I.mimeType,
        ...b ? { bytes: b.encode(I.content) } : {}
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
  return /* @__PURE__ */ W.jsxs(
    "div",
    {
      ref: $,
      className: `workbench-root aio-workbench-root ${D.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: _.layoutStyle,
      "data-theme": oe,
      "data-locale": j,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(D.embedBotChat),
      "data-resizing": String(_.isResizing),
      "data-expanded-zone": _.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ W.jsx(
          ya,
          {
            projectName: A.name,
            locale: j,
            carrierMode: o,
            linkedGroupLabel: mo ?? (Y.length > 0 ? `Orca 协作群 · ${Y.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Si?.displayName ?? null,
            splitCompareOpen: ce,
            pluginProposalsOpen: rt,
            orcaConnection: A.orcaConnection,
            orcaHostProbe: Xe,
            activeBotCount: Ii,
            pendingProposalCount: Ye.length,
            pendingNeedsMeCount: Ae.length,
            githubBinding: A.githubBinding,
            orcaPopoverOpen: M,
            githubPopoverOpen: Ce,
            systemPopoverOpen: at,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              Ke(!1), We(!1), V((s) => !s);
            },
            onToggleGitHubPopover: () => {
              Ke(!1), We(!1), ze((s) => !s);
            },
            onToggleSplitCompare: () => se((s) => !s),
            onTogglePluginProposals: () => {
              Ke(!1), We((s) => !s);
            },
            onOpenExportModal: () => {
              si("otio"), yo(!0);
            },
            onToggleLocale: () => q((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              V(!1), ze(!1), We(!1), Ke((s) => !s);
            }
          }
        ),
        !D.embedBotChat && /* @__PURE__ */ W.jsx(
          ka,
          {
            open: rt,
            locale: j,
            pendingPatches: Ye,
            pendingNeedsMeCards: Ae,
            activeExecutionPlan: E.activeExecutionPlan,
            conflictSessions: Bo,
            autoApprovePolicy: A.autoApprovePolicy,
            conflictAuditLog: Eo,
            rolledBackAuditIds: A.rolledBackAuditIds ?? [],
            activeComparePatchId: ce ? Dt?.patchId ?? null : null,
            activeCompareCandidateId: ce ? Je?.candidateId ?? null : null,
            onClose: () => We(!1),
            onAcceptPatch: Zo,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), Re === s && pe(null);
            },
            onToggleComparePatch: (s) => {
              xe(null), ce && Re === s ? se(!1) : (pe(s), se(!0));
            },
            onSelectNeedsMeOption: tt,
            onFreeformNeedsMeReply: Vo,
            onToggleSplitCompareCandidate: (s, l) => {
              ce && Je?.candidateId === s ? (se(!1), xe(null)) : (pe(null), xe({ candidateId: s, patch: l }), se(!0));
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
        /* @__PURE__ */ W.jsx(
          Ia,
          {
            open: M,
            locale: j,
            projectName: A.name,
            orcaHostProbe: Xe,
            orcaConnection: A.orcaConnection,
            discoveredBots: J,
            boundProjectPath: K,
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
        /* @__PURE__ */ W.jsx(
          Sa,
          {
            open: Ce,
            locale: j,
            githubBinding: A.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(K) ? null : K,
            busy: mi,
            statusMessage: gi,
            onClose: () => ze(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Ai : void 0,
            onRunAction: Ei
          }
        ),
        /* @__PURE__ */ W.jsx(
          Ca,
          {
            open: at,
            locale: j,
            revision: A.revision,
            invariantsValid: E.invariants.valid,
            boundProjectPath: K,
            diagnostics: ui,
            statusNote: hi,
            onClose: () => Ke(!1),
            onOpenProjectFile: e?.openProjectFile ? Uo : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                pt(!1), Ro(void 0), Nt({}), se(!1), G(null), Q(null), _e(s.orcaConnection?.boundProjectPath ?? null), De("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                De(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Ho() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Ho(!0) : void 0,
            onOpenModelSettings: () => ut(!0)
          }
        ),
        /* @__PURE__ */ W.jsxs(
          "div",
          {
            className: `aio-main-stage ${D.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              D.embedBotChat && /* @__PURE__ */ W.jsx(
                Pa,
                {
                  canUndoChatActions: (s) => p.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    p.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    p.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, l, v) => {
                    p.confirmChatMedia(s, l, v, e?.confirmChatMedia, e?.prepareChatMedia);
                  },
                  teamLiveStatus: E.teamLiveStatus,
                  locale: j,
                  demoBusy: ci,
                  demoStatusMessage: li,
                  pendingPatches: Ye,
                  takeProposals: E.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: ce ? Dt?.patchId ?? null : null,
                  activeCompareCandidateId: ce ? Je?.candidateId ?? null : null,
                  guardrailMessage: di,
                  permissionMode: A.permissionMode,
                  budgetGuard: A.budgetGuard,
                  costLedger: A.costLedger,
                  activeExecutionPlan: E.activeExecutionPlan,
                  pendingNeedsMeCards: Ae,
                  conflictSessions: Bo,
                  autoApprovePolicy: A.autoApprovePolicy,
                  conflictAuditLog: Eo,
                  rolledBackAuditIds: A.rolledBackAuditIds,
                  roomTitle: mo,
                  orcaGroupTitle: zs,
                  roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Xe?.runtimeReachable,
                  discoveredBots: J,
                  defaultResponderBotId: Be,
                  roomMessages: No.messages,
                  harnessManifest: Ci,
                  continueInOrcaNote: qs,
                  orcaDispatchFeedback: fo,
                  queuedFollowUps: Js,
                  nativeFollowUp: Y.length > 0 && !!e?.sendRoomMessage,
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
                    Xs((l) => [...l, s]), G(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Bi,
                  onSendInstruction: (s) => void Go({ content: s }),
                  onAcceptPatch: Zo,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), Re === s && pe(null);
                  },
                  onToggleComparePatch: (s) => {
                    xe(null), ce && Re === s ? se(!1) : (pe(s), se(!0));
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
                    const v = A.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(v, l);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: l,
                      cycleCostCapUsd: I
                    }), G(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${l.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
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
                    ce && Je?.candidateId === s ? (se(!1), xe(null)) : (pe(null), xe({ candidateId: s, patch: l }), se(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: zo,
                  shotRoutingPreview: ei,
                  onOpenModelSettings: () => ut(!0),
                  onTriggerShotRoutingPreview: () => {
                    Q(null);
                    const s = p.previewShotModelRouting(!0);
                    ti(s);
                    const l = s.filter(
                      (I) => I.chosenChannel === "local_motion_graphic_ae"
                    ).length, v = s.reduce(
                      (I, b) => I + b.estimatedCostUsd,
                      0
                    );
                    G(
                      `智能选模完成：${l} 个镜头使用本地动效 $0.00，${s.length - l} 个镜头选用已勾选的 fal 模型（预估 $${v.toFixed(2)}）。${s.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              D.embedBotChat && _.expandedZone === "none" && /* @__PURE__ */ W.jsx(
                Kt,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: j === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: _.leftHubWidth,
                  min: _.bounds.leftMin,
                  max: _.bounds.leftMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setLeftHubWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ W.jsx(
                Ra,
                {
                  locale: j,
                  embedBotChat: D.embedBotChat,
                  project: A,
                  activeClip: fi,
                  auditioning: !!$t,
                  activeGraph: _o,
                  playbackUrls: ri,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: K,
                  luts: A.luts,
                  playhead: A.playhead,
                  isPlaying: Et,
                  canUndo: E.canUndo,
                  canRedo: E.canRedo,
                  cursorsHidden: ko,
                  splitCompareOpen: ce,
                  splitPositionPct: ni,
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
                  onToggleCursorsHidden: () => ii((s) => !s),
                  onToggleSplitCompare: () => se((s) => !s),
                  onChangeSplitPosition: ai
                }
              ),
              ge && _.expandedZone === "none" && /* @__PURE__ */ W.jsx(
                Kt,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: j === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: _.rightDrawerWidth,
                  min: _.bounds.rightMin,
                  max: _.bounds.rightMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setRightDrawerWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ W.jsx(
                xa,
                {
                  generationCard: /* @__PURE__ */ W.jsx(
                    Ta,
                    {
                      project: A,
                      clip: ke,
                      focusPrompt: Se,
                      queueAvailable: !!e?.falRunQueue,
                      ready: wt,
                      quote: e?.falQuote,
                      run: vi,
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
                  locale: j,
                  connectedMemberCount: Y.filter((s) => !s.paused).length,
                  open: ge,
                  project: A,
                  activeClip: ke,
                  activeGraph: _o,
                  luts: A.luts,
                  onToggleOpen: () => fe((s) => !s),
                  onUpdateColorGrade: (s, l, v) => p.updateColorGrade(s, l, v),
                  onUpdateLut3d: (s, l, v, I) => p.updateLut3d(s, l, v, I),
                  onUpdateAudioMix: (s, l, v) => {
                    const I = A.tracks.filter((b) => b.kind === "audio").map((b) => b.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: l,
                        attenuationDb: v,
                        bgmTrackIds: I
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
                  manimProbe: Ks,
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
        _.expandedZone === "none" && /* @__PURE__ */ W.jsx(
          Kt,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: j === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: _.timelineHeight,
            min: _.bounds.timelineMin,
            max: _.bounds.timelineMax,
            onResizeStart: () => _.setIsResizing(!0),
            onResize: _.setTimelineHeight,
            onResizeEnd: () => _.setIsResizing(!1),
            onReset: _.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ W.jsx(
          _a,
          {
            onImportMedia: e?.importMediaFiles ? () => void Mo() : void 0,
            importingMedia: So,
            locale: j,
            project: A,
            tracks: A.tracks,
            playhead: A.playhead,
            selectedClipId: A.selectedClipId ?? null,
            botPresence: et,
            botActions: yi,
            canUndo: E.canUndo,
            canRedo: E.canRedo,
            lastTimelineError: E.lastTimelineError,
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
        /* @__PURE__ */ W.jsx(
          Ma,
          {
            presence: et,
            containerRef: $,
            hidden: ko,
            nowMs: Ot
          }
        ),
        /* @__PURE__ */ W.jsx(
          Aa,
          {
            hostAdapter: e,
            project: A,
            open: Bt,
            initialFormat: oi,
            manifests: A.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => yo(!1),
            onPlanExport: wi
          }
        ),
        /* @__PURE__ */ W.jsx(
          Ba,
          {
            open: Qe,
            locale: j,
            modelPoolConfig: A.modelPoolConfig,
            budgetGuard: A.budgetGuard,
            costLedger: A.costLedger,
            cycleSpentUsd: A.cycleSpentUsd,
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
        D.embedBotChat && /* @__PURE__ */ W.jsx(
          Ea,
          {
            open: Pt,
            locale: j,
            discoveredBots: J,
            defaultResponderBotId: Be,
            probeDurationMs: Ys,
            refreshing: To,
            statusMessage: ws,
            statusTone: Ns,
            handoffPromptText: $s,
            autoExpandPrompt: Zs,
            onClose: () => co(!1),
            onRefresh: Le,
            onAuthorizeBot: Pi,
            onSetDefaultLead: jo,
            onProposeNewBot: _i,
            onCopyPrompt: je
          }
        ),
        D.embedBotChat && /* @__PURE__ */ W.jsx(
          wa,
          {
            open: Rt,
            initialTab: Os,
            locale: j,
            provisioningMode: ve,
            existingGroups: uo,
            discoveredBots: J,
            loadingGroups: Ls,
            busy: js,
            provisioningResult: Tt,
            statusMessage: Gs,
            statusTone: Us,
            errorMessage: Vs,
            autoExpandPrompt: Hs,
            onClose: () => lo(!1),
            onRefreshGroups: Do,
            onImportGroup: Ri,
            onProvisionTemplate: xi,
            onRefreshTemplateStatus: Ti,
            onCopyGuidedSetup: je,
            onOpenOrcaApp: Mi
          }
        )
      ]
    }
  );
}
const rr = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "308f5d7c812814c64d628b9722345726cf83ab7e",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: wn
});
function cr(m, e) {
  const o = Ni.createRoot(m);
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
  ur as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  pr as ActiveStudioSessionPointerSchema,
  hr as BANNED_TEAM_JARGON_TOKENS,
  ie as BOT_ROLE_DEFAULTS,
  mr as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Ji as BotActionEventSchema,
  gr as BotDrivenParameterPatchSchema,
  Qi as BotPresenceStateSchema,
  fr as CLIP_TRANSITION_PRESET_IDS,
  Yr as COMMERCIAL_MOTION_TEMPLATES,
  ec as COMMERCIAL_MOTION_TEMPLATE_IDS,
  vr as ClipTransitionPresetIdSchema,
  vs as ClipTransitionSchema,
  br as CollaborationRoomStateSchema,
  Cs as CommercialMotionBaseParamsSchema,
  Ss as CommercialMotionTemplateIdSchema,
  yr as DEFAULT_FAL_MODEL_CATALOG,
  Yt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  kr as DEFAULT_POSTPROCESSING_STACK,
  Yi as GitHubBindingStateSchema,
  Ir as GitHubBotActionRequestSchema,
  Sr as MATH_EXPLAINER_TEMPLATES,
  Cr as MATH_EXPLAINER_TEMPLATE_IDS,
  Pr as MIT_GL_TRANSITION_MANIFEST,
  tc as MOTION_3D_PRESETS,
  Rr as MOTION_3D_PRESET_IDS,
  Vi as MathExplainerSceneSchema,
  Oi as Motion3DPresetIdSchema,
  gs as Motion3DSceneSchema,
  Ma as MultiBotCursorLayer,
  xr as NeedsMeDecisionCardSchema,
  Rn as ORCA_PLUGIN_INSTALL_COMMAND,
  wn as OVS_CORE_SCHEMA_VERSION,
  Tr as OrcaBotServerInfoSchema,
  _r as OrcaHostProbeResultSchema,
  Mr as OrcaHostProbeResultV2Schema,
  Ar as PRESET_VIDEO_TEAM_TEMPLATES,
  oc as PROGRAMMATIC_MOTION_TEMPLATES,
  Br as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Er as PluginSidebarCockpitStateSchema,
  wr as PostprocessingStackSchema,
  Ki as ProgrammaticMotionParamsSchema,
  Nr as ProgrammaticMotionSceneSchema,
  zi as ProgrammaticMotionTemplateIdSchema,
  Ge as ProjectDocumentSchema,
  $r as ProposeNewStudioBotResultSchema,
  Or as StudioBotCapabilityRecordSchema,
  Dr as StudioCarrierModeSchema,
  Lr as StudioHostCapabilitiesSchema,
  vt as TEAM_CREATION_HANDOFF_HINT_ZH,
  jr as TeamProvisioningError,
  Fr as TeamProvisioningResultSchema,
  rr as VENDOR_PROVENANCE,
  ms as WorkbenchApp,
  tr as WorkbenchStore,
  qi as applyConfirmedBotPatchToProject,
  sn as applyTimelineEditProposalInProject,
  Gr as assertSafeCliBotRef,
  Jo as buildGuidedGroupSetupPayload,
  Ur as buildMultiBotCollabPrompt,
  Bn as buildSanitizedOfferCommand,
  Tn as buildSingleBotCreationPromptZh,
  _n as buildSingleBotCreationTargetHintZh,
  An as buildTeamCreationBotPromptZh,
  Hr as classifyStudioBotLinkState,
  Ze as createBuiltinLocalPerspectiveBots,
  Ie as createDefaultCollaborationRoomState,
  xn as createDefaultHarnessManifest,
  Zr as createDefaultPostprocessingStack,
  Vr as createInitialProject,
  F as createRationalTime,
  Pn as createStudioHostCapabilities,
  te as createTimeRange,
  Wi as fromBridgeV1ApplyBotPatch,
  zr as fromBridgeV1GitHubSyncAction,
  Kr as getMitTransitionManifestEntry,
  Wn as getMotion3DPreset,
  ca as getProgrammaticMotionTemplate,
  tn as inspectTimelineForProject,
  ba as isBotPresenceActive,
  sc as listCommercialMotionTemplates,
  Wr as listMitTransitionPresets,
  ic as listMotion3DPresets,
  nc as listProgrammaticMotionTemplates,
  cr as mountWorkbenchUi,
  on as proposeTimelineEditInProject,
  rc as resolveActiveClipTransitionAtPlayhead,
  cc as resolveClipCommercialMotion,
  In as routeRoomMessage,
  qr as sanitizeSafeCliBotRef,
  Qr as searchOfflineFalModels,
  ln as selectModelForShot,
  Jr as toBridgeV1Snapshot,
  Ee as validateProjectInvariants
};
