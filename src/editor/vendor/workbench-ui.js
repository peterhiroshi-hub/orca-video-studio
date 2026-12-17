/* Bundled offline from IcestoneTech/video-studio-core@5ca5eb4efe173fb2ae0727c2acf8ad6dd751238e (@ovs/workbench-ui) */
import { r as _, j as X, c as Gi, R as Yo } from "./react-vendor.js";
import { aJ as ao, K as uo, h as se, Y as rt, U as Hi, J as Ke, aK as Zi, M as Is, i as G, aL as Ps, aM as Rs, v as Ie, aN as Pe, u as xs, x as Vi, aO as zi, createBlankStudioProject as Ki, ProjectDocumentSchema as Ze, n as Wi, o as qi, aP as Qi, aQ as Ji, aR as Xi, MathExplainerSceneSchema as Yi, e as ea, d as ta, aS as oa, a3 as ae, ak as sa, aT as ia, aU as aa, aV as na, aW as ra, a as ca, aX as la, aY as da, aZ as ua, a_ as pa, ac as es, aH as ha, ag as ma, a$ as ga, am as no, b0 as fa, b1 as va, a9 as ba, b2 as ya, b3 as ts, b4 as ka, b5 as qt, b6 as Ca, b7 as Sa, b8 as Ia, b9 as Pa, ae as ze, ba as Ne, bb as os, bc as Ra, parseOvsActionsFromReply as xa, bd as Ts, routeRoomMessage as Ta, ah as _a, orcaHistoryFingerprint as ss, be as Ct, bf as Ma, ad as is, au as Aa, af as Ba, bg as Ea, bh as wa, bi as Na, bj as $a, bk as Oa, bl as as, an as Da, bm as bt, O as La } from "./core-schema.js";
import { bn as Ir, bo as Pr, bp as Rr, bq as xr, br as Tr, a0 as _r, bs as Mr, bt as Ar, aA as Br, bu as Er, bv as wr, MATH_EXPLAINER_TEMPLATES as Nr, MATH_EXPLAINER_TEMPLATE_IDS as $r, D as Or, bw as Dr, bx as Lr, by as jr, bz as Fr, bA as Ur, aI as Gr, bB as Hr, bC as Zr, c as Vr, bD as zr, bE as Kr, bF as Wr, bG as qr, bH as Qr, bI as Jr, bJ as Xr, bK as Yr, av as ec, bL as tc, bM as oc, createInitialProject as sc, bN as ic, N as ac, bO as nc, bP as rc, az as cc, ar as lc } from "./core-schema.js";
import { I as ja, W as _s, D as yt, a as ns, b as Fa, e as Ua, P as Ga, O as Ha, G as Za, S as Va, c as za, E as Ka, M as Wa, d as qa, T as Qa, f as Pt, g as Ja } from "./workbench-modals.js";
import { A as uc } from "./workbench-modals.js";
import { D as Xa, q as Ya, s as en, v as tn, t as on, u as sn, w as an, x as nn, y as rn, A as cn, B as ln, z as dn, E as un, F as pn, G as Ms, H as Rt, I as ro, J as As, K as St, m as hn, d as Bs, f as Es, g as ws, T as Ve, L as Ns, O as mn, Q as rs, R as cs, S as gn, U as It, V as ls, X as ds, Y as us, Z as ps, _ as fn, $ as vn, a0 as bn, a1 as yn, a2 as kn, a3 as Cn, a4 as Sn, a5 as Qt, a6 as In, a7 as Pn, a8 as Rn, a9 as xn, n as Tn } from "./ovs-engines.js";
import { o as hc, aa as mc, M as gc, P as fc, ab as vc, ac as bc, ad as yc } from "./ovs-engines.js";
import { r as _n, p as Mn, b as co, g as An, B as Bn, d as Jt, c as Xt, f as at, e as En, h as wn, i as Nn, m as $n, j as On, A as Dn, k as Ln, l as Yt, P as jn, F as Fn, n as Un, M as Gn } from "./workbench-components.js";
import { o as Cc, V as Sc, q as Ic, s as Pc } from "./workbench-components.js";
const hs = "ovs.webgpu-compositor", ms = "ovs.export-interop", gs = Xa.id, po = {
  serializeProjectToOtio: an,
  validateOtioDocument: sn,
  exportProjectToFcpxml: on,
  validateFcpxmlDocument: tn,
  createDefaultLocalRenderSpec: en,
  planFfmpegRender: Ya
}, Hn = [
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
function fs(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = Hn.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", r = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : pn;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: r,
    notice: c,
    coveredCapabilities: a
  };
}
function Zn() {
  return {
    manifest: {
      id: hs,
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
      const m = Date.now(), e = await Mn(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: hs,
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
      return _n(m);
    }
  };
}
function Vn(m = po) {
  return {
    manifest: {
      id: ms,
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
        connectorId: ms,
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
      return co(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function zn(m = {}, e = {}) {
  const o = e.exportProvider ?? po, t = new nn(m);
  return t.register(Zn()), t.register(Vn(o)), rn(t, e.aiProviders), t.register(new cn(e.aeBridge)), t.register(new ln()), t.register(new dn()), t.register(un()), t;
}
function Kn(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Ms(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Wn(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Ms(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function vs(m, e) {
  return JSON.stringify([m, e]);
}
function $s(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function bs(m, e, o) {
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
class qn {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const n = i.turnTrace?.actionExecution;
      return n && ($s(n) || n.pendingMediaAuthorizations?.length) ? [n.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      a.get(i) !== "settled" && a.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Qn(m, e) {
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
function eo(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function ys(m, e, o) {
  return Rs.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function Os(m, e) {
  const o = (r) => uo(r, e), t = (r, c) => {
    const d = Math.round((Ke(r) + Ke(c)) * e);
    return G(Math.max(c.value > 0 ? 1 : 0, d - o(r).value), e);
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
function Ds(m, e, o) {
  const t = o ? m.tracks.find((a) => a.id === o) : m.tracks.find((a) => a.kind === e);
  if (o && t?.kind !== e) throw new Error("目标轨道不存在或类型不符。");
  return t;
}
function Jn(m, e) {
  try {
    if (Ds(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function Xn(m, { action: e, media: o }, t) {
  const a = m.settings.fps, i = (v) => G(v, a), n = (v) => Math.round(Ke(v) * a), r = (v, M, E = 0) => v ?? (M === void 0 ? E : Math.round(M * a)), c = (v, M) => {
    const E = Ds(m, v, M);
    if (E) return { track: E, project: m };
    const D = Ps.parse({ kind: v, id: `${t}_track`, name: v === "subtitle" ? "S1 字幕" : v });
    return { track: D, project: { ...m, tracks: [...m.tracks, D] } };
  };
  if (e.type === "set_project_meta") {
    const { title: v, width: M = m.settings.width, height: E = m.settings.height, fps: D = a } = e, k = D === a ? m : Os(m, D);
    return { project: { ...k, name: v ?? m.name, settings: { ...k.settings, width: M, height: E, fps: D } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const v = e.type === "add_shot_clip" ? e : void 0, M = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), E = v?.trackKind ?? (M && v ? m.tracks.find((O) => O.id === M)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), D = c(E, M), k = D.track.clips.reduce((O, R) => Math.max(O, n(R.timelineStart) + n(R.sourceRange.duration)), 0), x = o ? Math.floor(o.durationSeconds * a + 1e-6) : r(v?.durationFrames, v?.durationSec, 3 * a), N = se(i(0), i(Math.max(1, Math.round(x)))), u = rt.parse({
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
      transitionIn: v?.transitionIn ? ys(v.transitionIn, Math.min(0.5, x / a), `${t}_in`) : void 0
    });
    return { project: Rt(D.project, D.track.id, u), primary: u };
  }
  if (e.type === "upsert_subtitle") {
    const v = c("subtitle"), M = e.subtitleId ?? `${t}_cue`, E = v.track.clips.find(($) => $.subtitleCues.some((j) => j.id === M)), D = E?.subtitleCues.find(($) => $.id === M), k = r(e.startFrame, e.startSec, n(D ? D.range.startTime : m.playhead)), x = r(e.endFrame, e.endSec, D ? k + n(D.range.duration) : k + Math.round(2 * a));
    if (x <= k) throw new Error("字幕结束时间必须晚于开始时间。");
    const N = Hi.parse({ id: M, text: e.text, range: se(i(k), i(x - k)), style: e.style ?? D?.style }), u = E ?? v.track.clips.find(($) => $.metadata?.chatSubtitleCarrier === !0), O = u ?? rt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: se(i(0), i(x)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), R = {
      ...O,
      subtitleCues: [...O.subtitleCues.filter(($) => $.id !== M), N],
      sourceRange: { ...O.sourceRange, duration: i(Math.max(x, n(O.sourceRange.duration))) }
    };
    return { project: eo(v.project, v.track, u ? v.track.clips.map(($) => $.id === O.id ? R : $) : [...v.track.clips, R]), primary: { ...R, timelineStart: i(k) } };
  }
  if (e.type === "update_color_grade") {
    const v = m.nodeGraphs.find((R) => R.nodes.some(($) => $.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const M = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, E = M && An(m.luts).find((R) => R.id === M || R.title === M), D = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !E && D === void 0) throw new Error("未找到调色预设。");
    const { warmth: k } = e;
    let x = e.temperature;
    x === void 0 && k !== void 0 && (x = Math.abs(k) <= 1 ? k * 100 : k);
    const N = x === void 0 ? D : Math.max(-100, Math.min(100, x)), u = v.nodes.map((R) => {
      if (R.kind === "lut_3d" && E) return { ...R, params: { ...R.params, lutId: E.id } };
      if (R.kind !== "color_grade") return R;
      const { exposure: $ = R.params.exposure, contrast: j = R.params.contrast, saturation: V = R.params.saturation } = e, z = N ?? R.params.temperature;
      return { ...R, params: { ...R.params, exposure: $, contrast: j, saturation: V, temperature: z } };
    }), O = E && u.some((R) => R.kind === "lut_3d") && !m.luts.some((R) => R.id === E.id);
    return { project: {
      ...m,
      luts: O ? [...m.luts, E] : m.luts,
      nodeGraphs: m.nodeGraphs.map((R) => R.id === v.id ? { ...v, nodes: u } : R)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), f = m.tracks.find((v) => d ? v.id === d : p ? v.clips.some((M) => M.id === p) : v.kind === "video"), g = p ? f?.clips.find((v) => v.id === p) : f?.clips[h ?? -1];
  if (!f || !g) throw new Error("未找到目标片段。");
  if (f.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: eo(m, f, f.clips.filter((v) => v.id !== g.id)) };
  if (e.type === "split_clip") {
    const v = i(r(e.atFrame, e.atSec, n(m.playhead))), M = ro(m, g.id, v), E = M.tracks.find((D) => D.id === f.id)?.clips.find((D) => n(D.timelineStart) === v.value);
    return { project: M, primary: E };
  }
  if (e.type === "move_clip") {
    const v = i(r(e.startFrame, e.startSec, n(g.timelineStart)));
    return { project: As(m, g.id, e.targetTrackId ?? f.id, v), primary: { ...g, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = n(g.sourceRange.startTime), M = e.inFrame ?? v, E = v + n(g.sourceRange.duration), D = e.outFrame ?? r(e.durationFrames, e.durationSec, E - M) + M;
    if (D <= M) throw new Error("修剪后的片段必须大于零帧。");
    let k = m;
    return D > E && (k = St(k, g.id, "out", i(D - E))), M !== v && (k = St(k, g.id, "in", i(M - v))), D < E && (k = St(k, g.id, "out", i(D - E))), { project: k, primary: k.tracks.find((x) => x.id === f.id)?.clips.find((x) => x.id === g.id) };
  }
  let C;
  if (e.type === "set_transition") {
    const v = Math.min(30, Ke(g.sourceRange.duration), r(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    C = { ...g, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ys(e.transitionType ?? e.typeName ?? "fade", v, t) };
  } else if (e.type === "apply_motion_3d") {
    const v = Zi.parse(e.preset), M = Is.parse({ ...hn(v).defaultScene, ...e.params, presetId: v });
    C = { ...g, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const v = Bs.parse(e.preset), M = Es.parse({ ...ws(v).defaultParams, ...e.params });
    C = { ...g, metadata: { ...g.metadata, commercialMotion: { templateId: v, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: eo(m, f, f.clips.map((v) => v.id === g.id ? C : v)), primary: C };
}
function ks(m, e, o) {
  let t = m, a;
  const i = [], n = [];
  e.forEach((p, f) => {
    try {
      const g = Xn(t, p, `chat_${ao(o).slice(0, 14)}_${f}`);
      if (g.project === t) return;
      t = g.project, a ??= g.primary, a && a.timelineStart.rate !== t.settings.fps && (a = { ...a, timelineStart: uo(a.timelineStart, t.settings.fps) }), n.push(p.action.type);
    } catch (g) {
      i.push(`${p.action.type}：${g instanceof Error ? g.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && t.tracks.some((p) => p.clips.some((f) => f.id === a?.id)) ? t = { ...t, selectedClipId: a.id, playhead: a.timelineStart } : t.selectedClipId && !t.tracks.some((p) => p.clips.some((f) => f.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const r = n.filter((p) => p === "add_shot_clip").length, c = n.filter((p) => p === "upsert_subtitle").length, d = n.includes("update_color_grade"), h = [r ? `+${r} 分镜` : "", c ? `+${c} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: n.length, warnings: i, summaryZh: `已同步时间轴：${h || `${n.length} 项编辑`}` };
}
const nt = (m) => m !== null && typeof m == "object" && !Array.isArray(m), it = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), to = (m) => nt(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function Yn(m, e) {
  const o = ({ revision: t, updatedAt: a, ...i }) => i;
  return !it(o(m), o(e));
}
function oo(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = nt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function lo(m, e, o, t) {
  if (it(e, m) || it(e, o)) return o;
  if (it(o, m)) return e;
  if (t && to(m) && to(e) && to(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return it(uo(m, o.rate), o) ? e : o;
  if (nt(e) && nt(o) && (m === void 0 || nt(m))) {
    const a = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...a].map((i) => [i, lo(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const a = oo(m ?? []), i = oo(e), n = oo(o);
    if (a && i && n)
      return [.../* @__PURE__ */ new Set([...n.keys(), ...i.keys()])].map((c) => lo(a.get(c), i.get(c), n.get(c), t)).filter((c) => c !== void 0);
  }
  return o;
}
function kt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Ls(m, e, o, t = !1) {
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
function js(m, e) {
  const o = Ls(e, m, e, !0);
  return Ie(o).valid ? o : e;
}
function er(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const a = Ls(lo(m, e, o, t), e, o), i = t ? Os(a, a.settings.fps) : a;
    if (Ie(i).valid) return i;
  } catch {
  }
  return js(e, o);
}
function ho(m, e, o, t) {
  const a = m.tracks.find((n) => n.id === o && n.kind === e) ?? m.tracks.find((n) => n.kind === e);
  if (a) return { project: m, track: a };
  const i = Ps.parse({ id: m.tracks.some((n) => n.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function mo(m, e) {
  return m.clips.reduce((o, t) => {
    const a = Vi(se(t.timelineStart, t.sourceRange.duration));
    return xs(a, o) > 0 ? a : o;
  }, G(0, e));
}
function Fs(m, e) {
  return G(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function tr(m, e) {
  let o = m;
  const t = m.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const r = n.kind === "audio", c = ho(o, r ? "audio" : "video", r ? "trk_a1" : "trk_v1", r ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = Fs(n.durationSeconds, t), p = se(G(0, t), h);
    o = Rt(c.project, c.track.id, rt.parse({
      id: d,
      name: n.name,
      timelineStart: mo(c.track, t),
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
function Us(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return Fs(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function or(m, e, o) {
  const t = m.settings.fps, a = ho(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((c) => c.id === n)) return m;
  const r = m.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === i.clipId);
  return Rt(a.project, a.track.id, rt.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: r?.timelineStart ?? mo(a.track, t),
    sourceRange: se(G(0, t), Us(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: n })),
    metadata: { generationTargetClipId: r?.id }
  }));
}
function sr(m, e) {
  const o = m.tracks.find((C) => C.kind === "take-candidates"), t = o?.clips.find((C) => C.takes.some((v) => v.id === e)), a = t?.takes.find((C) => C.id === e);
  if (!t || !a || !o) return m;
  const { track: i, project: n } = ho(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new Ve("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const r = m.settings.fps, c = i.clips.find((C) => C.id === t.metadata?.generationTargetClipId), d = Us(a, t.sourceRange.duration.value / r, r), h = se(
    G(0, r),
    c && xs(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), p = {
    ...c ?? t,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? mo(i, r),
    sourceRange: h,
    nodeGraphId: c?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, f = t.takes.filter((C) => C.id !== e), g = {
    ...n,
    selectedClipId: p.id,
    tracks: n.tracks.map((C) => C.id === i.id ? { ...C, clips: c ? C.clips.map((v) => v.id === p.id ? p : v) : [...C.clips, p] } : C.id !== o.id ? C : { ...C, clips: C.clips.flatMap((v) => v.id !== t.id ? [v] : f.length ? [{ ...v, takes: f, mediaRef: f[0].mediaRef }] : []) })
  };
  return Ns(g, p.id, e);
}
const ir = "ovs.ae.v1";
function ar(m) {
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
function nr(m, e) {
  const o = _s.find(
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
function rr(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function cr(m) {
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
function lr(m) {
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
function dr(m) {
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
class ur {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new qn();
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
  aeHostDiagnostics = ja;
  aeSelectedTemplateId = _s[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Ki(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new zi(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? po, this.connectorRegistry = o.connectorRegistry ?? zn(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new mn({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Bn(() => this.emit(!0));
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
    return fs(this.connectorRegistry);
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
    if (!t.success || !Ie(t.data).valid) return;
    const a = t.data, i = er(this.liveProjectBaseline, o, a), n = Ie(i).valid ? i : js(o, a);
    this.liveProjectBaseline = a;
    const r = Jt(o, n);
    r && this.choreographer.startChoreography(r, void 0, !1), this.replaceProjectDocument(n, !0);
  }
  needsLiveProjectSave(e) {
    return Yn(e, this.liveProjectBaseline);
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
      progressiveEngineStatus: fs(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: rr(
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
      audioQc: cr(e),
      syncQc: lr(e),
      botProposals: dr(e),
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
    const t = Wi.parse(e), a = qi.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], r = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== a.id),
      a
    ], c = rs(n, r, {
      clipId: i.selectedClipId ?? void 0
    }), d = c.valid ? cs(c, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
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
    const o = gn(e), a = [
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
    const t = Qi.parse(e), a = Ji.parse(o), i = this.getAuthoritativeProject(), n = t.fps, r = Math.max(1, Math.round(n)), c = i.nodeGraphs[0]?.id ?? null, d = Xt.find(
      (w) => w.id === t.recommendedLutId
    ), h = d && !i.luts.some((w) => w.id === d.id) ? [...i.luts, d] : [...i.luts], p = h.some(
      (w) => w.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, f = i.nodeGraphs.map((w) => ({
      ...w,
      nodes: w.nodes.map(
        (K) => K.kind === "lut_3d" ? { ...K, params: { ...K.params, lutId: p } } : K
      )
    })), g = yt[0], C = /* @__PURE__ */ new Map();
    for (const w of [...g.assets, ...i.assetReferences ?? []])
      C.set(w.id, w);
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
    for (const w of a.targetAssetIds)
      C.has(w) || C.set(w, {
        id: w,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${w})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${w}.png`],
        framingAnchor: "product_hero"
      });
    const M = [...C.values()], E = /* @__PURE__ */ new Map();
    for (const w of i.consistencyLocks ?? [])
      E.set(w.id, w);
    for (const w of a.targetAssetIds) {
      const K = `lock_brand_${w}`;
      E.set(K, {
        id: K,
        assetId: w,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && E.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const D = [...E.values()], k = ls({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), x = [
      ...(i.voiceProfiles ?? []).filter((w) => w.id !== k.id),
      k
    ], N = It(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const O = t.shots.map((w) => {
      const K = Math.max(1, Math.round(w.durationSec * r)), We = {
        id: `clip_rep_${w.shotIndex + 1}`,
        name: `${String(w.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${w.framing} (${w.cameraMotion})`,
        sourceRange: se(
          G(0, n),
          G(K, n)
        ),
        timelineStart: G(u, n),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${w.shotIndex + 1}.mov`,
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
          framing: w.framing,
          cameraMotion: w.cameraMotion,
          visualSummary: w.visualSummary,
          cutOnBeat: w.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += K, We;
    }), R = Math.max(
      r,
      u > 0 ? u : Math.round(t.durationSec * r)
    ), $ = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * r)
    ), j = [];
    let V = 0;
    for (let w = 0; w < R; w += $)
      j.push({
        id: `beat_rep_${V + 1}`,
        time: G(w, n),
        strength: V % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(V / 4),
        beatIndex: V % 4,
        isDownbeat: V % 4 === 0
      }), V += 1;
    let z = 0;
    const q = t.shots.map((w) => {
      const K = Math.max(1, Math.round(w.durationSec * r)), Re = {
        id: `cue_rep_${w.shotIndex + 1}`,
        range: se(
          G(z, n),
          G(K, n)
        ),
        text: w.onScreenText ?? w.voiceoverLine ?? w.visualSummary
      };
      return z += K, Re;
    }), te = i.tracks.map((w) => {
      if (w.id === "trk_v1" && O.length > 0)
        return { ...w, clips: O };
      if (w.kind === "audio" && w.clips.length > 0) {
        const K = w.clips[0];
        return {
          ...w,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...K,
              timelineStart: G(0, n),
              sourceRange: se(
                G(0, n),
                G(R, n)
              ),
              beatMarkers: j
            }
          ]
        };
      }
      return w.kind === "subtitle" && q.length > 0 ? {
        ...w,
        clips: [
          rt.parse({
            ...w.clips[0] ?? {
              id: `clip_captions_${w.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: G(0, n),
            sourceRange: se(
              G(0, n),
              G(R, n)
            ),
            subtitleCues: q
          })
        ]
      } : w;
    }), he = rs(M, D, {
      clipId: O[0]?.id
    }), me = he.valid ? cs(he, { tier: "builtin_baseline" }) : null, $e = this.allocateNextRevision(), A = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: $e,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: h,
      nodeGraphs: f,
      tracks: te,
      selectedClipId: O[0]?.id ?? i.selectedClipId,
      playhead: G(0, n),
      assetReferences: M,
      consistencyLocks: D,
      voiceProfiles: x,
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
    }), this.publishedRevision = $e, this.playhead = A.playhead, this.selectedClipId = A.selectedClipId ?? null, this.lastCompiledReferencePack = me, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: me,
      shotCount: O.length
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
    }), f = ls({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), g = [
      ...(o.voiceProfiles ?? []).filter((A) => A.id !== f.id),
      f
    ], C = It(a, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? o.luts[0]?.id ?? null, M = v !== null ? Xt.find((A) => A.id === v) : void 0, E = M && !o.luts.some((A) => A.id === M.id) ? [...o.luts, M] : [...o.luts], D = v !== null && E.some((A) => A.id === v) ? o.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (w) => w.kind === "lut_3d" ? { ...w, params: { ...w.params, lutId: v } } : w
      )
    })) : o.nodeGraphs, k = o.settings.fps, x = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), N = ns(x, n, 48e3), u = ds({
      samples: N,
      sampleRateHz: 48e3,
      fps: k
    }), O = o.tracks.map((A) => {
      if (A.kind !== "audio" || A.locked || A.clips.length === 0)
        return A;
      const w = A.clips[0];
      return {
        ...A,
        clips: [
          {
            ...w,
            beatMarkers: [...u.markers]
          },
          ...A.clips.slice(1)
        ]
      };
    }), R = e.creativeBrief.trim() || o.name;
    let $ = {
      ...o,
      luts: E,
      nodeGraphs: D,
      tracks: O,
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
    const j = $.tracks.find((A) => A.kind === "video");
    let V = 0;
    j && !j.locked && j.clips.length > 0 && (V = us($, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k))
    }).cuts.length, $ = ps($, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k)),
      tier: p.tier
    }));
    const z = $.tracks.find((A) => A.kind === "subtitle"), q = $.tracks.find((A) => A.kind === "audio");
    if (z && !z.locked && z.clips[0] && q?.clips[0]) {
      const A = R.split(/[.!?。\n]+/).map((K) => K.trim()).filter((K) => K.length > 0), w = fn({
        scriptLines: A.length > 0 ? A : [R],
        audioDurationSec: x,
        fps: k,
        videoTrackId: j?.id ?? "trk_v1",
        videoClipId: j?.clips[0]?.id ?? "clip_hook",
        audioTrackId: q.id,
        audioClipId: q.clips[0].id
      });
      w.ok && ($ = vn($, {
        trackId: z.id,
        clipId: z.clips[0].id,
        alignment: w
      }));
    }
    const te = this.allocateNextRevision(), he = {
      ...$,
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
    const $e = Ie(he);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: me,
      targetLufs: a,
      voiceProfileId: f.id,
      invariantsValid: $e.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${V} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((x) => x.kind === "video"), n = o.tracks.filter((x) => x.kind === "audio"), r = n[0], c = n.find((x) => x.locked), d = n.reduce(
      (x, N) => x + N.clips.reduce((u, O) => u + O.beatMarkers.length, 0),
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
    const h = !!r?.clips.some((x) => x.beatMarkers.length > 0);
    let p = o, f = d, g = a, C = 0;
    if (!h || e.redetect) {
      const x = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), N = ns(x, a, 48e3), u = ds({
        samples: N,
        sampleRateHz: 48e3,
        fps: t
      });
      f = u.markers.length, g = Math.round(u.estimatedBpm || a), C = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((O) => {
          if (O.kind !== "audio" || O.locked || O.clips.length === 0)
            return O;
          const R = O.clips[0];
          return {
            ...O,
            clips: [
              { ...R, beatMarkers: [...u.markers] },
              ...O.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = p.tracks.find((x) => x.kind === "video");
    let M = 0;
    v && !v.locked && v.clips.length > 0 && (M = us(p, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = ps(p, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const E = this.allocateNextRevision(), D = {
      ...p,
      revision: E
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${g} BPM beats`,
      apply: () => D
    }), this.publishedRevision = E;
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
    const o = Kn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Wn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[gs];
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((f) => f.clips.some((g) => g.id === i))?.id ?? a.tracks.find((f) => f.kind === "video")?.id, c = await new bn({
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
        const C = yn(f, c.batch, {
          takeId: g
        });
        d.push(
          kn({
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
    return Cn({
      template: e,
      hostDiscovery: ar(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? nr(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const r = (await this.connectorRegistry.invokeWithPolicy(
        gs,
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
    const o = this.getAuthoritativeProject(), t = Sn({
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
                aeBridgeSchemaVersion: ir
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
    const o = G(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Qt(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Qt(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Qt(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Ns(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => tr(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => or(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => sr(t, e));
    if (o) {
      const t = at(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => ro(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => ro(i, e, G(a, t))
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
          const M = v.timelineStart.value, E = M + v.sourceRange.duration.value;
          return M < r + n && E > r;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > r ? {
                ...M,
                timelineStart: G(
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
            G(0, a),
            G(n, a)
          ),
          timelineStart: G(r, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: se(
              G(0, a),
              G(n, a)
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
        return Rt(c, e, g);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => As(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => St(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => In(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Pn(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => Rn(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => xn(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = Xi.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), r = n?.nodes.find(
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
    const n = t ? Rs.parse(t) : void 0, r = this.allocateNextRevision();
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
    const n = Bs.parse(o), r = ws(n), c = Es.parse({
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
    const i = Is.parse(o), n = this.allocateNextRevision();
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
    const i = Yi.parse(o), n = this.allocateNextRevision();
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
    const n = ea.parse(o), r = Tn(n), c = ta.parse({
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
    const d = t !== null && !n.luts.some((p) => p.id === t) ? Xt.find((p) => p.id === t) : void 0;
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
    return co(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = En(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), r = co(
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
    const o = this.getAuthoritativeProject(), t = oa(o, e);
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
      n = sa(o, i, {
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
      (r) => ia.parse(r)
    ), a = o ? aa.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, i = na.parse({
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
    const o = ra.parse(e), t = this.allocateNextRevision();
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
      schemaVersion: ca,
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
      const C = t.tracks.find((E) => E.id === g.id);
      if (!C) return g;
      const v = new Set(g.clips.map((E) => E.id)), M = C.clips.filter(
        (E) => !v.has(E.id)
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
    const f = Jt(t, p);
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
    const t = this.getAuthoritativeProject(), a = typeof o == "string" ? { actor: o, needsMeApproved: !1 } : {
      actor: o.actor ?? "human-workbench",
      needsMeApproved: o.needsMeApproved ?? !1,
      approvedDecisionId: o.approvedDecisionId
    }, i = ua(t, {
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
    const o = pa.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, es(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = ha.parse({
      ...o.budgetGuard ?? ma,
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
    const o = this.getAuthoritativeProject(), t = ga.parse({
      ...o.modelPoolConfig ?? no,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? no;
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
    const o = this.getAuthoritativeProject(), t = ya(o, e);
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
    const o = this.getAuthoritativeProject(), t = ts(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, c = ts(n, {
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
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await ka(a, t, {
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
            es(p.costLedger)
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
        fingerprintSha256: qt({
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
        fingerprintSha256: qt({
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
        fingerprintSha256: qt({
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
    ), i = a && e.length === 1 ? Ca(t, a, e[0], o) : Sa(t, e, o), n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    const o = this.getAuthoritativeProject(), t = Ia(o, e);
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
    const o = this.getAuthoritativeProject(), t = Pa(o, e);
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
    const t = e.flatMap(({ turnTrace: k, ...x }) => {
      const N = x.senderType === "bot" ? "assistant" : x.senderType, u = x.orcaChatId ?? k?.orcaChatId, O = u ? { orcaChatId: u } : {}, R = {
        ...u ? { orcaChatId: u } : {},
        ...k?.orcaChatEnvironment ? { orcaChatEnvironment: k.orcaChatEnvironment } : {}
      };
      if (!!(x.readOnlySideChat || k?.turnId?.startsWith("side_"))) {
        const q = os(N, x.content)?.content?.trim();
        if (!q) return [];
        const te = k ? {
          turnId: k.turnId,
          state: k.state,
          toolCalls: k.toolCalls,
          ...R
        } : void 0;
        return [Ne.parse({
          ...x,
          ...O,
          readOnlySideChat: !0,
          content: q,
          ...te ? { turnTrace: te } : {}
        })];
      }
      if (N === "assistant" && o?.proposeActions) {
        const z = os(N, x.content), q = k?.actionExecution?.pendingActions ?? z?.actions ?? [], te = k?.actionExecution?.warnings ?? z?.warnings ?? [];
        if (z && (q.length || te.length)) {
          const me = {
            batchKey: vs(x.messageId, x.messageId),
            appliedCount: 0,
            skippedCount: te.length,
            proposalCount: q.length,
            summaryZh: q.length ? "待确认提案" : "未应用时间轴动作",
            status: q.length ? "proposed" : "skipped",
            warnings: te,
            pendingActions: q
          };
          return [Ne.parse({
            ...x,
            ...O,
            roomMessageId: z.roomMessageId ?? x.roomMessageId,
            content: z.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: k?.turnId ?? x.messageId,
              state: k?.state ?? "done",
              toolCalls: k?.toolCalls ?? [],
              ...R,
              actionExecution: me
            }
          })];
        }
      }
      const j = Ra(N, x.content);
      if (!j) return [];
      const V = !!(k && (u || k.state === "working"));
      return [Ne.parse({
        ...x,
        ...O,
        ...j,
        ...V ? { turnTrace: { ...k, ...R } } : {}
      })];
    });
    if (t.length === 0) return;
    const a = ({ senderType: k, senderId: x, content: N, turnTrace: u }) => ss(k, x, u?.actionExecution?.pendingActions?.length ? JSON.stringify([N, u.actionExecution.pendingActions]) : N), i = ({ senderType: k, senderId: x, content: N }) => ss(k, x, N), n = ({ senderType: k, senderId: x, roomMessageId: N }) => N && `${k}:${x}:${N.toLowerCase()}`, r = this.getCollaborationRoom(), c = new Map(r.messages.map((k) => [k.messageId, k])), d = new Set(r.messages.map(({ messageId: k }) => k)), h = new Set(r.messages.map(n)), p = new Set(r.messages.map(a)), f = new Set(r.messages.map(i)), g = new Set(
      r.messages.flatMap((k) => {
        if (k.roomMessageId && !k.readOnlySideChat) return [];
        const x = [a(k)];
        return k.readOnlySideChat && x.push(i(k)), x;
      })
    ), C = /* @__PURE__ */ new Map(), v = t.filter((k) => {
      const x = c.get(k.messageId);
      if (x)
        return (x.turnTrace?.state !== k.turnTrace?.state || x.content !== k.content || x.orcaChatId !== k.orcaChatId) && C.set(k.messageId, k), !1;
      const N = n(k), u = a(k), O = i(k);
      return d.has(k.messageId) || (N ? h.has(N) || g.has(u) || g.has(O) : p.has(u) || k.readOnlySideChat && f.has(O)) ? !1 : (d.add(k.messageId), h.add(N), p.add(u), f.add(O), (!N || k.readOnlySideChat) && (g.add(u), k.readOnlySideChat && g.add(O)), !0);
    }), M = this.getAuthoritativeProject().id, E = this.projectLoadEpoch;
    if (v.length || C.size > 0) {
      const k = this.allocateNextRevision(), x = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((N) => {
        if (N.id !== M) return N;
        const u = N.collaborationRoom ?? Pe(
          ze(N.defaultResponderBotId),
          [],
          N.defaultResponderBotId
        ), R = [...C.size > 0 ? u.messages.map(($) => C.get($.messageId) ?? $) : u.messages, ...v].map(($) => ({
          message: $,
          timestamp: Date.parse($.createdAtIso) || 0
        }));
        return R.sort(($, j) => $.timestamp - j.timestamp), {
          ...N,
          revision: k,
          updatedAt: x,
          collaborationRoom: { ...u, messages: R.map(({ message: $ }) => $) }
        };
      }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const D = () => this.isCurrentProject(M, E) && (o.isCurrent?.() ?? !0);
    for (const { messageId: k, turnTrace: x, readOnlySideChat: N } of t) {
      if (!D()) break;
      if (N || x?.turnId?.startsWith("side_") || !x?.actionExecution?.pendingActions?.some(({ type: $ }) => $ === "import_local_media")) continue;
      const u = this.getCollaborationRoom(), O = u.messages.find(($) => $.messageId === k);
      if (!O) continue;
      const R = O.turnTrace?.actionExecution;
      !R?.pendingActions?.some(({ type: $ }) => $ === "import_local_media") || u.executedActionBatchKeys?.includes(R.batchKey) || await this.applyChatActions(O, R, R.pendingActions, void 0, o.prepareMedia, !0, D);
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: a, actions: i, warnings: n } = xa(e.content);
    if (!i.length && !n.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const r = this.getAuthoritativeProject(), c = vs(e.turnTrace.turnId, e.messageId);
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
    i && n?.pendingActions && $s(n) && this.chatBatchReceipts.get(a.id, n.batchKey) !== "settled" && await this.applyChatActions(i, n, n.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, a, i, n) {
    const r = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = r.collaborationRoom?.messages.find((N) => N.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((N) => N.requestId === o);
    if (!a || !n || !d || !h || !p) return;
    const f = JSON.stringify([r.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(f)) return;
    this.chatBatchesInFlight.add(f);
    const { filePath: g, targetTrack: C, startFrame: v, startSec: M, title: E } = p, D = { type: "import_local_media", filePath: g, targetTrack: C, startFrame: v, startSec: M, title: E }, k = () => this.isCurrentChatSession(r.id, c), x = async (N, u) => {
      const O = u ? await bs([D], i, h.batchKey) : void 0;
      if (!k()) return;
      const R = O ? h.pendingMediaAuthorizations.filter((V) => V.requestId !== o).concat(O.pending) : h.pendingMediaAuthorizations, $ = [...h.pendingActions ?? [], ...O?.ready ?? []], j = $.length + (R?.length ?? 0);
      this.commitChatActions(this.getAuthoritativeProject(), d, {
        ...h,
        pendingMediaAuthorizations: R,
        pendingActions: $,
        proposalCount: j,
        status: j ? "proposed" : "skipped",
        skippedCount: h.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...h.warnings ?? [], N, ...O?.warnings ?? []])]
      });
    };
    try {
      const N = Jn(r, p);
      if (N) return await x(N);
      const u = await n({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
      if (!k()) return;
      if (!u.ok) return await x(u.error, u.refresh);
      const O = this.getAuthoritativeProject(), R = ks(O, [{ action: D, media: u.media }], o), $ = Ie(R.project);
      if (!R.appliedCount || !$.valid)
        return await x(R.warnings[0] ?? $.issues[0]?.message ?? "无法插入目标轨道。");
      const j = h.pendingMediaAuthorizations.filter((q) => q.requestId !== o), V = (h.pendingActions?.length ?? 0) + j.length;
      let z;
      this.commitChatActions(R.project, d, {
        ...h,
        pendingMediaAuthorizations: j,
        proposalCount: V,
        appliedCount: h.appliedCount + R.appliedCount,
        summaryZh: R.summaryZh,
        status: "applied"
      }, () => {
        const q = a({ requestId: o, authorizeDirectory: t });
        return q.ok ? !0 : (z = q, !1);
      }), z && await x(z.error, z.refresh);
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
      const { ready: p, pending: f, warnings: g } = await bs(t, i, o.batchKey);
      if (!r()) return !1;
      const { edits: C, warnings: v } = n ? { edits: [], warnings: [] } : await Qn(p, a);
      if (!r() || !this.isCurrentChatSession(c.id, d)) return !1;
      const M = this.getAuthoritativeProject(), E = ks(M, C, o.batchKey), D = n ? p : p.filter((N) => N.type === "propose_ai_generation"), k = [...o.pendingMediaAuthorizations ?? [], ...f], x = D.length + k.length;
      return this.commitChatActions(E.project, e, {
        ...o,
        appliedCount: o.appliedCount + E.appliedCount,
        proposalCount: x,
        pendingActions: D,
        pendingMediaAuthorizations: k,
        skippedCount: o.skippedCount + g.length + v.length + E.warnings.length,
        warnings: [...o.warnings ?? [], ...g, ...v, ...E.warnings],
        summaryZh: E.appliedCount ? E.summaryZh : x ? "待确认提案" : "未应用时间轴动作",
        status: E.appliedCount ? "applied" : x ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(h);
    }
  }
  commitChatActions(e, o, t, a) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const g = Ie(e);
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
          messages: v.messages.some((E) => E.messageId === o.messageId) ? v.messages.map((E) => E.messageId === o.messageId ? M : E) : [...v.messages, M]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, p = d(i, h), f = Ze.parse(d(e, t));
    if (!(a && !a())) {
      if (this.chatBatchReceipts.remember(f), this.history.patchSnapshots((g) => d(g, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => f }, p), this.publishedRevision = r, this.selectedClipId = f.selectedClipId ?? null, this.playhead = { ...f.playhead }, t.status === "applied") {
        const g = Jt(i, f);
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
    ), a = Ts(e.content), i = Ct(a), n = i ? Pe() : this.getCollaborationRoom(t), r = !i && n.roomMode === "local_builtin_studio", c = Ta(n, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${ao(`${n.messages.length}:${e.content}:${d}`).slice(0, 10)}`, f = Ne.parse({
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
      const $ = r ? _a : "消息未发送，请通过 Orca 对话连接发送。", j = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: $,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: h,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([f, j], t), {
        ok: !0,
        statusCode: 200,
        userMessage: f,
        replyMessage: j,
        routedToBotIds: f.routedToBotIds,
        summaryZh: $
      };
    }
    const g = c.routedToBotIds[0], v = t.find(($) => $.botId === g)?.displayName ?? "分镜导演", M = Date.now();
    let E, D = "", k = "ovs.timeline.inspect", x = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const $ = this.runDemoCostApprovalScenario();
      k = "ovs_plan_execution", x = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${$.proposal.totalEstimatedCostUsd.toFixed(2)}`, D = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${$.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const $ = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), j = c.slashCommand === "/grade" ? $ || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? $ || "副歌重拍再卡紧一点" : $ || "优化当前片段节奏与画面表现", V = this.dispatchNaturalLanguageInstruction(j);
      E = V.patch?.patchId, k = V.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", x = V.summaryZh, D = V.summaryZh;
    }
    const N = Math.max(4, Date.now() - M), u = `msg_b_${ao(`${p}:${g}:${d}`).slice(0, 10)}`, O = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, R = Ne.parse({
      messageId: u,
      senderType: "bot",
      senderId: g,
      senderName: v,
      content: c.isOfflineBuiltin ? `本地预览：${D}` : D,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: h,
      ...E ? { linkedProposalId: E } : {},
      turnTrace: {
        turnId: `turn_${u}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${v}」（默认负责人保持不变）${O > 0 ? `，读取 ${O} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${v}」生成本地预览供你确认${O > 0 ? `，已关联 ${O} 个本地文件` : ""}。` : `已路由至默认负责人「${v}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${u}`,
            toolName: k,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: O,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: N,
            status: "succeeded",
            outputSummary: x
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([f, R], t), {
      ok: !0,
      statusCode: 200,
      userMessage: f,
      replyMessage: R,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: D,
      ...E ? { linkedPatchId: E } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Fa(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ua(e, this.getAuthoritativeProject());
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
function Cs(m, e) {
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
async function pr(m) {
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
      statusMessage: Pt(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Pt(c)
    };
  }
}
const so = 10 * 6e4, hr = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, io = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Aa,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Ss({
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
  initialDiscoveredBots: E = null,
  initialRoomMessages: D,
  initialTheme: k = "dark",
  botClockNowMs: x
} = {}) {
  const N = _.useMemo(
    () => Ma(o),
    [o]
  ), u = _.useMemo(
    () => m ?? new ur(),
    [m]
  ), O = _.useRef(null), [R, $] = _.useState(
    () => u.getSnapshot()
  ), [j, V] = _.useState(t), [z, q] = _.useState(k), [te, he] = _.useState(
    n
  ), [me, $e] = _.useState(0), A = wn(O, {
    leftHubActive: N.embedBotChat,
    rightDrawerOpen: te
  }), [w, K] = _.useState(
    r
  ), [Re, We] = _.useState(
    c
  ), [ct, qe] = _.useState(!1), [lt, Qe] = _.useState(
    v
  ), [xt, go] = _.useState(
    h
  ), [Gs, ne] = _.useState(null), [Hs, ge] = _.useState("info"), [Zs, xe] = _.useState(null), [Tt, fo] = _.useState(
    p
  ), [Vs, zs] = _.useState(f), [ye, _t] = _.useState(g), [vo, bo] = _.useState(() => C ?? []), [Ks, yo] = _.useState(!1), [Ws, Oe] = _.useState(!1), [Mt, qs] = _.useState(null), Je = _.useRef(0), dt = (s) => {
    Je.current++, qs(s);
  }, [Qs, re] = _.useState(null), [Js, fe] = _.useState("info"), [Xs, At] = _.useState(!1), [Ys, Bt] = _.useState(!1), [ei, ce] = _.useState(null), [ko, Et] = _.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [Co, So] = _.useState(), De = _.useRef(), [ti, oi] = _.useState(
    null
  );
  _.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((l) => {
        !s && l && typeof l.healthy == "boolean" && oi(l);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [si, ii] = _.useState(null), [Io, Po] = _.useState({}), ve = _.useRef(/* @__PURE__ */ new Map()), ut = _.useRef(() => {
  });
  _.useEffect(() => {
    const s = ve.current;
    return () => {
      s.clear(), ve.current = /* @__PURE__ */ new Map();
    };
  }, [R.project.id, R.projectChatEpoch, u]);
  const [ai, ni] = _.useState([]), [ee, pt] = _.useState(
    () => E && E.length > 0 ? E : ze(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [ri, Ro] = _.useState(
    void 0
  ), [wt, Nt] = _.useState(
    a
  ), [Xe, ht] = _.useState(
    i
  ), [ci, li] = _.useState(null), [di, xo] = _.useState("otio"), [Le, ui] = _.useState(!1), [le, ie] = _.useState(
    d
  ), [pi, hi] = _.useState(50), [Te, be] = _.useState(null), [Ye, _e] = _.useState(null), [$t, mt] = _.useState(!1), [Ot, To] = _.useState(!1), [_o, Mo] = _.useState(!1), [mi, Dt] = _.useState({}), [Ao, Bo] = _.useState(), je = _.useRef(!1);
  _.useEffect(() => {
    if (Xe) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((l) => {
      s && To(l);
    }).catch(() => {
      s && To(!1);
    }), () => {
      s = !1;
    };
  }, [e, Xe]);
  const [gi, Eo] = _.useState(!1), [fi, H] = _.useState(null), [vi, Y] = _.useState(null), [et, Me] = _.useState(
    M
  ), [wo, ke] = _.useState(!1), [J, Ae] = _.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [bi, yi] = _.useState(null), [ki, Fe] = _.useState(null), [Ci, gt] = _.useState(!1), [Si, Be] = _.useState(
    null
  );
  _.useEffect(() => ($(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    $(s);
    const l = s.project.orcaConnection?.boundProjectPath ?? null;
    l && Ae((b) => b === l ? b : l);
  })), [u]), _.useEffect(() => {
    if (!e) return;
    let s = !0;
    const l = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), b = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && Ae(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), Fe(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), S = e.onThemeChange((y) => {
      q(y);
    });
    return e.discoverStudioBots && !E ? (ke(!0), e.discoverStudioBots({ activeProjectPath: J }).then((y) => {
      if (!s) return;
      De.current = y.groupBindingSignature;
      const P = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      Me(y), pt(P), Ro(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: P.filter(is).map((I) => I.botId)
      }, !1), u.syncDiscoveredStudioBots(P);
    }).catch(() => {
      s && Me(io);
    }).finally(() => {
      s && ke(!1);
    })) : e.probeOrcaHost && !M && (ke(!0), e.probeOrcaHost().then((y) => {
      s && (Me(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      s && Me(io);
    }).finally(() => {
      s && ke(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (yi(y), y.boundProjectPath && Ae(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, l(), b?.(), S();
    };
  }, [e, u, M]), _.useEffect(() => {
    if (typeof window > "u") return;
    const s = (l) => {
      const b = l.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "z" ? (l.preventDefault(), l.shiftKey ? u.redo() : u.undo()) : (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "y" && (l.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), _.useEffect(() => {
    if (typeof window > "u" || A.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', l = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', b = (I) => {
      if (!I || typeof HTMLElement > "u" || !(I instanceof HTMLElement)) return !1;
      const L = I.tagName;
      return L === "INPUT" || L === "TEXTAREA" || L === "SELECT" || I.isContentEditable ? !0 : !!I.closest?.('[contenteditable="true"]');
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
    }, y = () => {
      if (typeof document > "u") return !1;
      const I = O.current ? [O.current, document] : [document];
      for (const L of I) {
        if (L.querySelector(l))
          return !0;
        try {
          if (L.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, P = (I) => {
      I.key === "Escape" && (I.defaultPrevented || wt || Xe || xt || Tt || w || Re || ct || lt || b(I.target) || S(I.target) || typeof document < "u" && (b(document.activeElement) || S(document.activeElement)) || y() || (I.preventDefault(), A.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", P, !1), () => window.removeEventListener("keydown", P, !1);
  }, [
    A.expandedZone,
    A.restoreExpandedZone,
    wt,
    Xe,
    xt,
    Tt,
    w,
    Re,
    ct,
    lt
  ]), _.useEffect(() => {
    if (!$t) return;
    const s = R.project.settings.fps, l = Nn(R.project, 15), b = setInterval(() => {
      const S = u.getSnapshot().project.playhead.value, y = S + 2 >= l ? 0 : S + 2;
      u.scrubPlayhead(G(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(b);
  }, [$t, R.project.settings.fps, u]);
  const { project: B } = R, Ce = at(B), Lt = Ce?.id === Ao?.clipId ? Ce?.takes.find((s) => s.id === Ao?.takeId) : void 0, Ii = Ce && Lt ? { ...Ce, mediaRef: Lt.mediaRef } : Ce, No = B.nodeGraphs.find((s) => s.id === Ce?.nodeGraphId) ?? B.nodeGraphs[0] ?? null, tt = B.pendingBotPatches ?? [], $o = async (s) => {
    if (!(_o || !e?.importMediaFiles)) {
      Mo(!0);
      try {
        const l = await e.importMediaFiles(s);
        if (!l.length || u.getSnapshot().project.id !== B.id) return;
        if (u.importMediaFiles(l)) {
          Dt((S) => ({ ...S, ...Object.fromEntries(l.map((y) => [y.filePath, y.playbackUrl])) }));
          const b = at(u.getSnapshot().project);
          b && u.scrubPlayhead(b.timelineStart), H(`已导入 ${l.length} 个素材。`);
        }
      } catch (l) {
        Y(l instanceof Error ? l.message : "无法导入素材。");
      } finally {
        Mo(!1);
      }
    }
  }, Oo = (s, l) => {
    const b = s.takeCandidates ?? [];
    u.addFalTakeCandidates(b, l), Dt((S) => ({
      ...S,
      ...Object.fromEntries(b.flatMap((y) => {
        const P = s.playbackUrls?.[y.id];
        return P ? [[y.mediaRef.uri, P]] : [];
      }))
    }));
  }, Pi = async (s) => {
    if (!Ot || !e?.falRunQueue || je.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    je.current = !0;
    try {
      const l = await e.falRunQueue(s);
      return l.ok && u.getSnapshot().project.id === s.projectId && (l.ledgerEntry && u.recordExternalGenerationCost(l.ledgerEntry), Oo(l, s.durationSec ?? 5)), l;
    } finally {
      je.current = !1;
    }
  }, Ri = async () => {
    if (je.current) return;
    const l = u.getSnapshot().activeExecutionPlan?.steps.some((I) => I.enabledByUser && !I.cacheHit && I.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Ot || !l) {
      const I = await u.executeActivePlanDemo();
      I && H(`离线演示 · ${I.messageZh}`);
      return;
    }
    const b = B.modelPoolConfig ?? no, S = Da(b.customFalEndpoints).filter((I) => I.modality === "video" && b.enabledModelIds.includes(I.modelId));
    je.current = !0;
    const y = [];
    let P = "";
    try {
      H("正在生成真实候选镜头…");
      const I = await u.executeActivePlanWithFal(async (L, T) => {
        const F = S.find((de) => de.modelId === L.providerId) ?? S.find((de) => de.category === "text-to-video");
        if (!F)
          return P = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: P } };
        const Z = Math.min(45, Math.max(2, T?.clipDurationSec ?? 5)), U = T?.params, W = await e.falRunQueue({
          projectId: B.id,
          clipId: L.targetClipIds[0] ?? "new-shot",
          prompt: T?.prompt || L.labelZh,
          endpointIds: [F.modelId],
          durationSec: Z,
          resolution: "480p",
          confirmedMaxCostUsd: L.estimatedCostUsd,
          startImageUrl: typeof U?.startImageUrl == "string" ? U.startImageUrl : void 0,
          videoUrl: typeof U?.videoUrl == "string" ? U.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return W.ok ? y.push({ result: W, durationSec: Z }) : P = W.messageZh, {
          ledger: W.ledgerEntry,
          result: {
            ok: W.ok,
            actualCostUsd: W.settledCostUsd,
            outputUri: W.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: W.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== B.id) return;
      for (const L of y) Oo(L.result, L.durationSec);
      H(P || I?.messageZh || "生成任务未完成。");
    } catch (I) {
      Y(I instanceof Error ? I.message : "无法执行生成计划。");
    } finally {
      je.current = !1;
    }
  }, Ee = B.pendingNeedsMeCards ?? [], Do = B.conflictSessions ?? [], Lo = B.conflictAuditLog ?? [], ot = _.useMemo(
    () => $n(
      B.botPresence,
      R.ephemeralBotPresence
    ),
    [B.botPresence, R.ephemeralBotPresence]
  ), xi = B.botActions ?? [];
  _.useEffect(() => (u.setCursorsPaused(Le), () => {
    u.setCursorsPaused(!0);
  }), [u, Le]);
  const [Ti, jo] = _.useState(
    () => x ?? Date.now()
  ), jt = x ?? Ti;
  _.useEffect(() => {
    if (x !== void 0 || Le || ot.length === 0) return;
    jo(Date.now());
    const s = setInterval(() => {
      jo(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [x, Le, ot]);
  const _i = ot.filter(
    (s) => On(s, jt)
  ).length, Ft = Ye?.patch ?? (Te ? tt.find((s) => s.patchId === Te) : tt.find((s) => !!s.gradeParams)) ?? null;
  _.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Ee)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Ee]);
  const Ut = _.useMemo(() => {
    const s = B.collaborationRoom ?? Pe(
      ee,
      D ?? [],
      B.defaultResponderBotId
    );
    return s.messages.length === 0 && D && D.length > 0 ? { ...s, messages: [...D] } : s;
  }, [
    B.collaborationRoom,
    B.defaultResponderBotId,
    ee,
    D
  ]), we = Ut.defaultResponderBotId ?? B.defaultResponderBotId ?? ee.find((s) => s.isDefaultLead)?.botId ?? ee[0]?.botId ?? null, Mi = ee.find((s) => s.botId === we) ?? null, oe = _.useMemo(
    () => ee.filter(is),
    [ee]
  );
  _.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, l = B.id;
    return So(void 0), Cs(async (b) => {
      const S = u.getSnapshot().projectLoadEpoch, y = De.current, P = Je.current, I = await s({ projectId: l }), L = () => b() && u.isCurrentProject(l, S) && P === Je.current;
      if (L() && !I.stale && !I.error && y === De.current) {
        De.current = I.bindingSignature, So(I.groupTitle);
        const T = ve.current;
        for (const F of I.messages) {
          if (F.senderType !== "bot" || !F.content.trim() || F.turnTrace && F.turnTrace.state !== "done") continue;
          const Z = F.turnTrace ? `msg_orca_${F.turnTrace.turnId}` : F.messageId, U = T.get(Z);
          !U || U.target.botId !== F.senderId || (T.delete(Z), u.updateCollaborationMessageTurnState(Z, "done", {
            recordHistory: !1,
            content: F.messageId === Z ? F.content : `「${U.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(I.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          isCurrent: () => L() && I.bindingSignature === De.current
        });
      }
    }, 3e3);
  }, [e, u, B.id, R.projectChatEpoch, Mt]);
  const Fo = oe.length > 0;
  _.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Fo))
      return Cs(async (l) => {
        const b = u.getSnapshot().projectLoadEpoch, S = Je.current, y = await s({ projectId: B.id });
        l() && !y.stale && S === Je.current && u.isCurrentProject(B.id, b) && u.setTeamLiveStatus(y.members);
      }, 2e3);
  }, [e, u, B.id, R.projectChatEpoch, Fo, Mt]), _.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, l = ve.current;
    let b = !1, S = !1, y, P = 1 / 0;
    const I = () => !b && u.isCurrentChatSession(B.id, R.projectChatEpoch), L = async (Z, U, W = !1) => {
      if (!I()) return;
      const { turnTag: de, botName: ue } = Z.target, Q = U.status === "working";
      if (U.interimText?.trim() && (Z.interimText = U.interimText), U.status === "failed") {
        if (!W && !hr.test(U.error ?? "") && ++Z.failures < 3) return;
        Z.blocked = !0;
      } else
        Z.failures = 0, Q && (Z.expiresAt = Math.min(Z.maxWallClockAt, Date.now() + so));
      const Se = U.activitySteps?.length ? U.activitySteps : void 0, He = Se?.map((pe) => pe.kind === "tool" && pe.state === "running").lastIndexOf(!0) ?? -1, Ui = U.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : He >= 0 ? `正在运行：${Se?.[He]?.label}（第 ${He + 1} 步）` : `正在思考下一步…${Se?.length ? `（已记录 ${Se.length} 步）` : ""}`, Kt = `msg_orca_${de}`, ft = {
        recordHistory: !1,
        content: Q ? Z.interimText : U.status === "done" ? U.replyText || `「${ue}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : [Z.interimText, `无法获取「${ue}」的回复：${U.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Se ? { activitySteps: Se } : {},
          thinkingSummary: Q ? Ui : void 0,
          agentStatusDetail: U.agentStatusDetail ?? (Q ? "thinking" : U.status),
          completedAtMs: Q ? void 0 : Date.now()
        },
        toolCalls: U.toolCalls.length ? U.toolCalls.map(({ name: pe, state: vt }, Wt) => ({
          callId: `${de}_${Wt}`,
          toolName: pe,
          argsPreview: "",
          outputSummary: vt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(vt) ? "failed" : /done|success|complete|finish/i.test(vt) ? "succeeded" : Q ? "running" : "interrupted"
        })) : void 0
      };
      if (U.status === "done") {
        const pe = u.getCollaborationRoom().messages.find((Wt) => Wt.messageId === Kt);
        (!pe?.turnTrace || await u.receiveChatActionReply({
          ...pe,
          content: ft.content ?? pe.content,
          turnTrace: { ...pe.turnTrace, ...ft.trace, state: "done", toolCalls: ft.toolCalls ?? pe.turnTrace.toolCalls }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && I() && l.delete(Kt);
      } else u.updateCollaborationMessageTurnState(Kt, Q ? "working" : "blocked", ft);
    }, T = (Z) => {
      if (!I() || S || ![...l.values()].some((W) => !W.blocked)) return;
      const U = Date.now() + Z;
      U >= P || (clearTimeout(y), P = U, y = setTimeout(() => {
        P = 1 / 0, F();
      }, Z));
    }, F = async () => {
      if (!(S || !I())) {
        S = !0;
        try {
          const Z = [...l.values()].filter((W) => W.blocked ? !1 : Date.now() < W.expiresAt ? !0 : (L(W, { ...W.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }, !0), !1)), U = (W) => l.has(`msg_orca_${W.turnTag}`);
          for (let W = 0; W < Z.length && I(); W += 5) {
            const de = Z.slice(W, W + 5).filter(({ target: Q }) => U(Q));
            if (!de.length) continue;
            const ue = await s.call(e, { targets: de.map(({ target: Q }) => Q) }).catch((Q) => ({
              ok: !1,
              error: Q instanceof Error ? Q.message : String(Q)
            }));
            if (!I()) return;
            for (const Q of de) {
              if (!U(Q.target)) continue;
              const Se = ue.ok ? ue.replies.find((He) => He.requestId === Q.target.requestId && He.botId === Q.target.botId) : void 0;
              await L(
                Q,
                Se ?? {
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
          S = !1, T(1e3);
        }
      }
    };
    return ut.current = T, T(500), () => {
      b = !0, clearTimeout(y), ut.current = () => {
      };
    };
  }, [e, B.id, R.projectChatEpoch, u]);
  const Ai = _.useMemo(
    () => Ba({
      roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!et?.runtimeReachable,
      linkedBotCount: oe.length
    }),
    [oe.length, et?.runtimeReachable]
  );
  _.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: J,
      activeProjectRevision: B.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: we,
      linkedStudioBots: oe.map((s) => s.botId),
      permissionMode: B.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Ee.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    J,
    B.revision,
    o,
    we,
    oe,
    B.permissionMode,
    Ee
  ]);
  const Ue = () => {
    if (e?.discoverStudioBots) {
      ke(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: J
      }).then((s) => {
        De.current = s.groupBindingSignature;
        const l = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Me(s), pt(l), Ro(s?.probeDurationMs), u.syncDiscoveredStudioBots(l), ne(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ke(!1);
      });
      return;
    }
    Vt();
  }, Bi = (s, l, b) => {
    const y = ee.find((P) => P.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: J,
        action: l,
        attachVideoStudioMcp: b
      }).then((P) => {
        xe(null), ge(P.ok ? "success" : "error"), ne(P.messageZh), P.ok && Ue();
      });
      return;
    }
    pt(
      (P) => P.map((I) => {
        if (I.botId !== s) return I;
        const L = l === "bind", T = L && (I.signals.hasVideoStudioMcp || !!b);
        return {
          ...I,
          linkState: L ? T ? "linked_ready" : "needs_mcp_setup" : I.signals.hasVideoStudioMcp || I.signals.installedOvsSkills.length > 0 || I.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...I.signals,
            hasVideoStudioMcp: T,
            explicitProjectBinding: L
          }
        };
      })
    ), xe(null), ge("success"), ne(
      l === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, Uo = () => {
    const s = ee.filter(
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
    }), y = [];
    return l.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ye,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: l.map(S)
    }), b.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ye,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(S)
    }), y;
  }, Go = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      yo(!0), ce(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ye),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, l]) => {
        _t(s), bo(
          l.length > 0 ? l : Uo()
        );
      }).catch((s) => {
        ce(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        yo(!1);
      });
      return;
    }
    C || bo(Uo());
  }, Gt = (s) => {
    zs(s), ce(null), re(null), fo(!0), Go();
  }, Ei = (s) => {
    if (ce(null), e?.importOrcaGroupToProject) {
      Oe(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: J
      }).then((T) => {
        dt(T), Et(T.groupName), fe("success"), re(
          T.messageZh ?? `已成功接入并绑定团队「${T.groupName}」。`
        ), T.defaultResponderBotId && u.setDefaultResponderBotId(T.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: T.linkedBotIds
        }), Ue();
      }).catch((T) => {
        ce(
          T instanceof Error ? T.message : "接入团队失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    const l = vo.find((T) => T.groupId === s.groupId), b = [
      ...l?.members ?? [],
      ...ee.filter((T) => T.origin === "orca_real_bot").map((T) => ({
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
    ], S = new Map(b.map((T) => [T.botId, T])), y = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((T) => S.get(T)).filter((T) => !!T) : l?.members ?? [];
    if (y.length === 0) {
      ce("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const P = y.find((T) => T.botId === s.defaultResponderBotId) ?? y[0], I = s.groupName ?? l?.name ?? "Orca 协作群", L = y.map((T) => T.displayName);
    Et(I), P && u.setDefaultResponderBotId(P.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((T) => T.botId)
    }), dt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ye,
      groupName: I,
      linkedBotIds: y.map((T) => T.botId),
      defaultResponderBotId: P?.botId ?? null,
      memberStatuses: y.map((T, F) => ({
        roleKey: `group-member-${F + 1}`,
        requestedName: T.displayName,
        displayName: T.displayName,
        botId: T.botId,
        state: T.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: T.botId === P?.botId,
        hasVideoStudioMcp: T.hasVideoStudioMcp
      })),
      ...ye === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: as(
          I,
          L,
          J
        )
      } : {},
      messageZh: `已接入团队「${I}」（共 ${y.length} 位成员：${L.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    }), fe("success"), re(
      `已接入团队「${I}」（共 ${y.length} 位成员：${L.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    );
  }, Ho = async (s) => {
    dt(s), _t(s.modeUsed), Et(s.groupName);
    const l = s.linkedBotIds.length, b = s.memberStatuses.length > 0 && l === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || b) {
      At(!1), fe("success"), re(
        s.messageZh ?? `团队「${s.groupName}」全部 ${l} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Ue();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await Ge(S) : !1) ? (At(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (fe("info"), re(
      s.targetHintZh ?? s.messageZh ?? bt
    )) : (fe("warning"), re(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (fe("info"), re(
      s.targetHintZh ?? s.messageZh ?? bt
    ))) : (At(!0), fe("warning"), re(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Ue();
  }, wi = (s) => {
    if (ce(null), e?.provisionTeamFromTemplate) {
      Oe(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: J
      }).then((F) => Ho(F)).catch((F) => {
        ce(
          F instanceof Error ? F.message : "生成建队指令失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    const l = Na(s.templateId);
    if (!l) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? l.members.filter((F) => s.selectedRoleKeys.includes(F.roleKey)) : l.members, S = s.groupName?.trim() || l.defaultGroupName, y = b.map((F, Z) => {
      const U = s.memberNameOverrides?.[F.roleKey]?.trim() || F.defaultName;
      return {
        roleKey: F.roleKey,
        requestedName: U,
        displayName: U,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? F.roleKey === s.defaultLeadRoleKey : Z === 0,
        hasVideoStudioMcp: !1
      };
    }), P = b.map((F, Z) => ({
      name: s.memberNameOverrides?.[F.roleKey]?.trim() || F.defaultName,
      purpose: F.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? F.roleKey === s.defaultLeadRoleKey : Z === 0
    })), I = $a({
      groupName: S,
      members: P,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), L = P.map(
      (F) => Oa({
        name: F.name,
        purpose: F.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), T = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: I,
      targetHintZh: bt,
      offerCommands: L,
      modeUsed: ye,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...ye === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: as(
          S,
          y.map((F) => F.displayName),
          J
        )
      } : {},
      messageZh: bt
    };
    Ho(T);
  }, Ni = (s) => {
    if (ce(null), e?.refreshTemplateProvisioningStatus) {
      Oe(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: J
      }).then((l) => {
        dt(l), _t(l.modeUsed);
        const b = l.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        fe(b > 0 ? "success" : "info"), re(
          l.messageZh ?? `已刷新：当前已就绪 ${b} / ${l.memberStatuses.length}。`
        ), l.linkedBotIds.length > 0 && Ue();
      }).catch((l) => {
        ce(
          l instanceof Error ? l.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    fe("info"), re(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, $i = (s, l) => {
    const b = async (S) => {
      if (!S.ok) {
        xe(S.botPromptText || null), ge("error"), ne(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        Bt(!1), xe(null), ge("success"), ne(S.messageZh);
        return;
      }
      if (xe(S.botPromptText), !await Ge(S.botPromptText)) {
        Bt(!0), ge("warning"), ne(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Bt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ge("warning"), ne(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ge("info"), ne(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: l }).then((S) => b(S)).catch((S) => {
        xe(null), ge("error"), ne(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = Ea({ name: s, purpose: l }), y = wa(s);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: y,
        messageZh: y
      });
    } catch (S) {
      xe(null), ge("error"), ne(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Zo = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: oe.map((b) => b.botId)
    }), pt(
      (b) => b.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const l = ee.find((b) => b.botId === s);
    H(
      `已将「${l?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Ht = async (s) => {
    let l = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        l = (await e.continueInOrca({
          projectPath: J ?? B.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        l = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      l = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return ii(l), l;
  }, Vo = async (s, l) => {
    const b = ve.current, S = () => ve.current === b && u.isCurrentChatSession(B.id, R.projectChatEpoch);
    if (!S()) return;
    Po(({ [s]: P, ...I }) => I);
    let y;
    try {
      const P = B.tracks.flatMap((L) => L.clips), I = await e?.sendRoomMessage?.({
        ...l,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: B.name.slice(0, 256),
          width: B.settings.width,
          height: B.settings.height,
          fps: B.settings.fps,
          clipCount: P.length,
          durationSec: P.reduce((L, T) => Math.max(
            L,
            Ke(T.timelineStart) + Ke(T.sourceRange.duration)
          ), 0),
          defaultResponderBotId: we ?? void 0,
          liveProject: B
        }
      });
      if (!S()) return;
      if (I?.dispatchedTargets?.length) {
        const L = Date.now();
        for (const T of I.dispatchedTargets)
          b.set(`msg_orca_${T.turnTag}`, {
            target: T,
            expiresAt: L + so,
            maxWallClockAt: L + 60 * 6e4,
            failures: 0,
            blocked: !1
          });
        u.appendCollaborationMessages(I.dispatchedTargets.map((T) => ({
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
        })), ee, !1), ut.current(500);
      }
      I?.failedTargets?.length ? y = { error: I.error || I.messageZh, botIds: I.failedTargets.map(({ botId: L }) => L) } : !I?.ok || !I.messageId ? y = { error: I?.error ?? I?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : I.dispatchedTargets?.length || (y = { messageId: I.messageId });
    } catch (P) {
      y = { error: P instanceof Error ? P.message : String(P), botIds: l.explicitMentions };
    }
    if (y && S()) {
      const P = y;
      Po((I) => ({ ...I, [s]: P }));
    }
  }, zo = _.useRef(/* @__PURE__ */ new Set()), Ko = B.name && B.name.trim() && B.name.trim() !== "未命名工程" ? B.name.trim().toLowerCase().slice(0, 48) : "commercial-video", Zt = async (s) => {
    Y(null);
    const l = Ts(s.content);
    if (l === "/handoff-orca") {
      await Ht();
      return;
    }
    const b = `${B.id}:${R.projectChatEpoch}`, S = B.tracks.every((L) => L.clips.length === 0), y = Ut.messages.length > 0;
    let P = s.content;
    if (!Ct(l) && S && !y && !zo.current.has(b) && (zo.current.add(b), e?.manageAestheticSim))
      try {
        const L = await e.manageAestheticSim({
          action: "query",
          scopeTag: Ko,
          limit: 5
        });
        if (!u.isCurrentChatSession(B.id, R.projectChatEpoch))
          return;
        if (L.ok && L.rules.length > 0) {
          const T = Ja(L.rules);
          T && !P.includes("[OVS-Aesthetic-SIM]") && (P = `${T}

${P}`);
        }
      } catch {
      }
    if (!Ct(l) && oe.length > 0) {
      const L = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: L,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], ee, !1), await Vo(L, { ...s, content: P });
      return;
    }
    const I = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      ze(we)
    );
    if (!I.ok) {
      Y(I.messageZh);
      return;
    }
    Ct(l) && H(I.summaryZh), I.linkedPatchId && be(I.linkedPatchId);
  }, Vt = () => {
    if (!e?.probeOrcaHost) {
      Me(io);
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
  }, Oi = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Vt();
    });
  }, zt = async () => {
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
  }, Di = async () => {
    gt(!0), Be(null);
    try {
      const s = await zt();
      if (!s)
        return Be(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const l = s.split(/[/\\]/).pop() ?? s;
      return Be(
        `已保存到独立工程目录（${l}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Be(Pt(s)), null;
    } finally {
      gt(!1);
    }
  }, Wo = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), Ae(s.filePath), Fe(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((l) => {
        u.setGitHubBinding(l);
      }));
    });
  }, qo = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, J, s).then((l) => {
      l.ok && l.filePath && (l.filePath !== J && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: l.filePath, liveSyncPhase: "watching" }), Ae(l.filePath), Fe(`已保存：${l.filePath.split(/[/\\]/).pop()}`));
    });
  }, Li = (s) => {
    Eo(!0), Y(null), u.runFourBotDemoPipeline({ templateId: s }).then((l) => {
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
      u.appendCollaborationMessages([S], ee), H(
        `${l.messageZh}（耗时 ${(l.elapsedMs / 1e3).toFixed(2)}s）`
      ), l.patchIds[0] && be(l.patchIds[0]);
    }).finally(() => {
      Eo(!1);
    });
  }, ji = (s, l) => {
    gt(!0), Be(null), pr({
      action: s,
      options: l,
      store: u,
      hostAdapter: e,
      boundProjectPath: J,
      bindProject: zt
    }).then((b) => {
      Be(b.statusMessage);
    }).catch((b) => {
      Be(Pt(b));
    }).finally(() => {
      gt(!1);
    });
  }, Qo = (s) => {
    Y(null);
    const l = u.acceptBotPatch(s);
    if (!l.ok) {
      Y(l.error ?? "采纳提案失败");
      return;
    }
    Te === s && be(null), H("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, st = (s, l, b) => {
    if (Y(null), l.actionType === "apply_conflict_candidate" && s.conflictId) {
      const S = typeof l.payload?.candidateId == "string" ? l.payload.candidateId : void 0, y = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: S
      });
      y.ok ? (_e(null), H(
        `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : Y(y.messageZh);
      return;
    }
    if (l.actionType === "approve_plan" || l.actionType === "downgrade_local" || l.actionType === "raise_cap" || l.actionType === "cancel") {
      const S = typeof l.payload?.timelineProposalId == "string" ? l.payload.timelineProposalId : null;
      if (S) {
        if (l.actionType === "cancel")
          u.rejectTimelineEditProposal(S), H("已取消本次时间线提案，原镜头保持不变。");
        else if (l.actionType === "approve_plan") {
          const P = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          P.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Y(P.messageZh);
        } else {
          const P = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          P.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Y(P.messageZh);
        }
        return;
      }
      const y = u.getSnapshot().activeExecutionPlan;
      if (y && (!s.planId || y.planId === s.planId)) {
        const P = typeof l.payload?.runCostCapUsd == "number" ? l.payload.runCostCapUsd : void 0, I = u.approveExecutionPlan({
          plan: y,
          action: l.actionType,
          ...b ? { stepOverrides: b } : {},
          ...P !== void 0 ? { raisedRunCostCapUsd: P } : {}
        });
        if (!I.ok) {
          Y(I.messageZh);
          return;
        }
        if (I.cancelled) {
          H(I.messageZh);
          return;
        }
        Ri();
        return;
      }
      if (l.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), H("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), H("已按你的选择处理待决策项。");
    }
  }, Jo = (s, l) => {
    const b = l.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const y = s.options.find((P) => P.actionType === "downgrade_local");
      if (y) {
        st(s, y);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const y = s.options.find((P) => P.actionType === "cancel");
      if (y) {
        st(s, y);
        return;
      }
    }
    const S = s.options.find((y) => y.recommended) ?? s.options[0];
    S && (st(s, S), H(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, Xo = (s) => {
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
  }, Fi = async (s, l) => {
    let b = l?.overlayAssets;
    if (s === "local-render" && !b && e?.captureOverlayAssets) {
      const y = u.getSnapshot().project, P = u.exportProvider.createDefaultLocalRenderSpec(y, l?.localRender);
      b = await e.captureOverlayAssets(y, P, {
        outputDir: l?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(s, { ...l, overlayAssets: b });
    const S = u.getSnapshot().lastExportPreview;
    if (e && S) {
      const y = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${S.fileName}.txt` : S.fileName,
        mimeType: S.mimeType,
        ...y ? { bytes: y.encode(S.content) } : {}
      });
    }
  }, Ge = async (s) => {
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
      ref: O,
      className: `workbench-root aio-workbench-root ${N.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: A.layoutStyle,
      "data-theme": z,
      "data-locale": j,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(N.embedBotChat),
      "data-resizing": String(A.isResizing),
      "data-expanded-zone": A.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ X.jsx(
          Dn,
          {
            projectName: B.name,
            locale: j,
            carrierMode: o,
            linkedGroupLabel: ko ?? (oe.length > 0 ? `Orca 协作群 · ${oe.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Mi?.displayName ?? null,
            splitCompareOpen: le,
            pluginProposalsOpen: lt,
            orcaConnection: B.orcaConnection,
            orcaHostProbe: et,
            activeBotCount: _i,
            pendingProposalCount: tt.length,
            pendingNeedsMeCount: Ee.length,
            githubBinding: B.githubBinding,
            orcaPopoverOpen: w,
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
              xo("otio"), Nt(!0);
            },
            onToggleLocale: () => V((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              K(!1), We(!1), Qe(!1), qe((s) => !s);
            }
          }
        ),
        !N.embedBotChat && /* @__PURE__ */ X.jsx(
          Ga,
          {
            open: lt,
            locale: j,
            pendingPatches: tt,
            pendingNeedsMeCards: Ee,
            activeExecutionPlan: R.activeExecutionPlan,
            conflictSessions: Do,
            autoApprovePolicy: B.autoApprovePolicy,
            conflictAuditLog: Lo,
            rolledBackAuditIds: B.rolledBackAuditIds ?? [],
            activeComparePatchId: le ? Ft?.patchId ?? null : null,
            activeCompareCandidateId: le ? Ye?.candidateId ?? null : null,
            onClose: () => Qe(!1),
            onAcceptPatch: Qo,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), Te === s && be(null);
            },
            onToggleComparePatch: (s) => {
              _e(null), le && Te === s ? ie(!1) : (be(s), ie(!0));
            },
            onSelectNeedsMeOption: st,
            onFreeformNeedsMeReply: Jo,
            onToggleSplitCompareCandidate: (s, l) => {
              le && Ye?.candidateId === s ? (ie(!1), _e(null)) : (be(null), _e({ candidateId: s, patch: l }), ie(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Xo
          }
        ),
        /* @__PURE__ */ X.jsx(
          Ha,
          {
            open: w,
            locale: j,
            projectName: B.name,
            orcaHostProbe: et,
            orcaConnection: B.orcaConnection,
            orcaGroupTitle: Co,
            discoveredBots: ee,
            boundProjectPath: J,
            probing: wo,
            onClose: () => K(!1),
            onRecheckHost: Vt,
            onOpenOrcaApp: Ht,
            onImportTeam: () => {
              K(!1), Gt("import-group");
            },
            onBindAndWatchProject: zt,
            onCopyText: Ge
          }
        ),
        /* @__PURE__ */ X.jsx(
          Za,
          {
            open: Re,
            locale: j,
            githubBinding: B.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(J) ? null : J,
            busy: Ci,
            statusMessage: Si,
            onClose: () => We(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Di : void 0,
            onRunAction: ji
          }
        ),
        /* @__PURE__ */ X.jsx(
          Va,
          {
            open: ct,
            locale: j,
            revision: B.revision,
            invariantsValid: R.invariants.valid,
            boundProjectPath: J,
            diagnostics: bi,
            statusNote: ki,
            onClose: () => qe(!1),
            onOpenProjectFile: e?.openProjectFile ? Wo : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                mt(!1), Bo(void 0), Dt({}), ie(!1), H(null), Y(null), Ae(s.orcaConnection?.boundProjectPath ?? null), Fe("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                Fe(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => qo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => qo(!0) : void 0,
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
                Ln,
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
                  teamLiveStatus: R.teamLiveStatus,
                  locale: j,
                  demoBusy: gi,
                  demoStatusMessage: fi,
                  pendingPatches: tt,
                  takeProposals: R.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: le ? Ft?.patchId ?? null : null,
                  activeCompareCandidateId: le ? Ye?.candidateId ?? null : null,
                  guardrailMessage: vi,
                  permissionMode: B.permissionMode,
                  budgetGuard: B.budgetGuard,
                  costLedger: B.costLedger,
                  activeExecutionPlan: R.activeExecutionPlan,
                  pendingNeedsMeCards: Ee,
                  conflictSessions: Do,
                  autoApprovePolicy: B.autoApprovePolicy,
                  conflictAuditLog: Lo,
                  rolledBackAuditIds: B.rolledBackAuditIds,
                  roomTitle: ko,
                  orcaGroupTitle: Co,
                  roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!et?.runtimeReachable,
                  discoveredBots: ee,
                  defaultResponderBotId: we,
                  roomMessages: Ut.messages,
                  harnessManifest: Ai,
                  continueInOrcaNote: si,
                  orcaDispatchFeedback: Io,
                  queuedFollowUps: ai,
                  nativeFollowUp: oe.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Zo,
                  onOpenManageBotsDrawer: () => go(!0),
                  onOpenImportOrcaGroupWizard: () => Gt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Gt("create-template"),
                  onContinueInOrca: Ht,
                  canRetryOrcaReply: (s) => !!ve.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const l = ve.current.get(s);
                    if (!l?.blocked) return;
                    l.blocked = !1, l.failures = 0;
                    const b = Date.now();
                    l.expiresAt = b + so, l.maxWallClockAt = Math.max(l.maxWallClockAt, b + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: l.interimText ?? `正在重新获取「${l.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), ut.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const l = Io[s.messageId];
                    l && "error" in l && Vo(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: l.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Zt,
                  onInterruptTurn: (s) => {
                    const l = ve.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !l }), H(l ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    ni((l) => [...l, s]), H(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Li,
                  onSendInstruction: (s) => void Zt({ content: s }),
                  defaultAestheticScopeTag: Ko,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? async ({ videoPath: s, contactSheetPngPath: l }) => !s || !e.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
                    videoPath: s,
                    ...l ? { outputPngPath: l } : {},
                    includePreviewDataUrl: !0
                  })).previewDataUrl : void 0,
                  onSubmitTasteCorrection: async (s) => {
                    let l;
                    return e?.manageAestheticSim && (l = await e.manageAestheticSim({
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
                    }), !l.ok) || await Zt({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), l;
                  },
                  onDirectExportFromAesthetic: () => {
                    xo("local-render"), Nt(!0);
                  },
                  onAcceptPatch: Qo,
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
                    const b = B.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(b, l);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: l,
                      cycleCostCapUsd: S
                    }), H(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${l.toFixed(2)} / 周期上限 $${S.toFixed(2)}。`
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
                  onFreeformNeedsMeReply: Jo,
                  onToggleSplitCompareCandidate: (s, l) => {
                    le && Ye?.candidateId === s ? (ie(!1), _e(null)) : (be(null), _e({ candidateId: s, patch: l }), ie(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Xo,
                  shotRoutingPreview: ci,
                  onOpenModelSettings: () => ht(!0),
                  onTriggerShotRoutingPreview: () => {
                    Y(null);
                    const s = u.previewShotModelRouting(!0);
                    li(s);
                    const l = s.filter(
                      (S) => S.chosenChannel === "local_motion_graphic_ae"
                    ).length, b = s.reduce(
                      (S, y) => S + y.estimatedCostUsd,
                      0
                    );
                    H(
                      `智能选模完成：${l} 个镜头使用本地动效 $0.00，${s.length - l} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${s.some((S) => S.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              N.embedBotChat && A.expandedZone === "none" && /* @__PURE__ */ X.jsx(
                Yt,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: j === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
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
                jn,
                {
                  locale: j,
                  embedBotChat: N.embedBotChat,
                  project: B,
                  activeClip: Ii,
                  auditioning: !!Lt,
                  activeGraph: No,
                  playbackUrls: mi,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: J,
                  luts: B.luts,
                  playhead: B.playhead,
                  isPlaying: $t,
                  canUndo: R.canUndo,
                  canRedo: R.canRedo,
                  cursorsHidden: Le,
                  splitCompareOpen: le,
                  splitPositionPct: pi,
                  comparePatch: Ft,
                  isExpanded: A.expandedZone === "preview",
                  onToggleExpand: A.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void $o(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Wo : void 0,
                  onGenerateFirstShot: () => {
                    A.restoreExpandedZone(), he(!0), $e((s) => s + 1);
                  },
                  onTogglePlay: () => mt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => ui((s) => !s),
                  onToggleSplitCompare: () => ie((s) => !s),
                  onChangeSplitPosition: hi
                }
              ),
              te && A.expandedZone === "none" && /* @__PURE__ */ X.jsx(
                Yt,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: j === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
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
                za,
                {
                  generationCard: /* @__PURE__ */ X.jsx(
                    Fn,
                    {
                      project: B,
                      clip: Ce,
                      focusPrompt: me,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Ot,
                      quote: e?.falQuote,
                      run: Pi,
                      adopt: (s) => {
                        const l = u.adoptFalTake(s);
                        return l && mt(!1), l;
                      },
                      audition: (s, l) => {
                        mt(!1), Bo({ clipId: s, takeId: l }), u.selectClip(s);
                        const b = at(u.getSnapshot().project);
                        b && u.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => ht(!0)
                    }
                  ),
                  locale: j,
                  connectedMemberCount: oe.filter((s) => !s.paused).length,
                  open: te,
                  project: B,
                  activeClip: Ce,
                  activeGraph: No,
                  luts: B.luts,
                  onToggleOpen: () => he((s) => !s),
                  onUpdateColorGrade: (s, l, b) => u.updateColorGrade(s, l, b),
                  onUpdateLut3d: (s, l, b, S) => u.updateLut3d(s, l, b, S),
                  onUpdateAudioMix: (s, l, b) => {
                    const S = B.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: l,
                        attenuationDb: b,
                        bgmTrackIds: S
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
                  manimProbe: ti,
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
          Yt,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: j === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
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
          Un,
          {
            onImportMedia: e?.importMediaFiles ? () => void $o() : void 0,
            importingMedia: _o,
            locale: j,
            project: B,
            tracks: B.tracks,
            playhead: B.playhead,
            selectedClipId: B.selectedClipId ?? null,
            botPresence: ot,
            botActions: xi,
            choreoEnteringTargets: R.choreoEnteringTargets,
            canUndo: R.canUndo,
            canRedo: R.canRedo,
            lastTimelineError: R.lastTimelineError,
            nowMs: jt,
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
          Gn,
          {
            presence: ot,
            containerRef: O,
            hidden: Le,
            nowMs: jt
          }
        ),
        /* @__PURE__ */ X.jsx(
          Ka,
          {
            hostAdapter: e,
            project: B,
            open: wt,
            initialFormat: di,
            manifests: B.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => Nt(!1),
            onPlanExport: Fi
          }
        ),
        /* @__PURE__ */ X.jsx(
          Wa,
          {
            open: Xe,
            locale: j,
            modelPoolConfig: B.modelPoolConfig,
            budgetGuard: B.budgetGuard,
            costLedger: B.costLedger,
            cycleSpentUsd: B.cycleSpentUsd,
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
            onCopyText: Ge,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        N.embedBotChat && /* @__PURE__ */ X.jsx(
          qa,
          {
            open: xt,
            locale: j,
            discoveredBots: ee,
            defaultResponderBotId: we,
            probeDurationMs: ri,
            refreshing: wo,
            statusMessage: Gs,
            statusTone: Hs,
            handoffPromptText: Zs,
            autoExpandPrompt: Ys,
            onClose: () => go(!1),
            onRefresh: Ue,
            onAuthorizeBot: Bi,
            onSetDefaultLead: Zo,
            onProposeNewBot: $i,
            onCopyPrompt: Ge
          }
        ),
        N.embedBotChat && /* @__PURE__ */ X.jsx(
          Qa,
          {
            open: Tt,
            initialTab: Vs,
            locale: j,
            provisioningMode: ye,
            existingGroups: vo,
            discoveredBots: ee,
            loadingGroups: Ks,
            busy: Ws,
            provisioningResult: Mt,
            statusMessage: Qs,
            statusTone: Js,
            errorMessage: ei,
            autoExpandPrompt: Xs,
            onClose: () => fo(!1),
            onRefreshGroups: Go,
            onImportGroup: Ei,
            onProvisionTemplate: wi,
            onRefreshTemplateStatus: Ni,
            onCopyGuidedSetup: Ge,
            onOpenOrcaApp: Oi
          }
        )
      ]
    }
  );
}
const yr = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "5ca5eb4efe173fb2ae0727c2acf8ad6dd751238e",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: La
});
function kr(m, e) {
  const o = Gi.createRoot(m);
  return o.render(Yo.createElement(Ss, e)), {
    rerender(t) {
      o.render(Yo.createElement(Ss, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Ir as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Pr as ActiveStudioSessionPointerSchema,
  Cc as AestheticScoreBadge,
  uc as AestheticTasteFeedbackPopover,
  Rr as BANNED_TEAM_JARGON_TOKENS,
  ae as BOT_ROLE_DEFAULTS,
  xr as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  aa as BotActionEventSchema,
  Tr as BotDrivenParameterPatchSchema,
  ia as BotPresenceStateSchema,
  _r as CLIP_TRANSITION_PRESET_IDS,
  hc as COMMERCIAL_MOTION_TEMPLATES,
  mc as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Mr as ClipTransitionPresetIdSchema,
  Rs as ClipTransitionSchema,
  Ar as CollaborationRoomStateSchema,
  Es as CommercialMotionBaseParamsSchema,
  Bs as CommercialMotionTemplateIdSchema,
  Br as DEFAULT_FAL_MODEL_CATALOG,
  no as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Er as DEFAULT_POSTPROCESSING_STACK,
  ra as GitHubBindingStateSchema,
  wr as GitHubBotActionRequestSchema,
  Nr as MATH_EXPLAINER_TEMPLATES,
  $r as MATH_EXPLAINER_TEMPLATE_IDS,
  Or as MIT_GL_TRANSITION_MANIFEST,
  gc as MOTION_3D_PRESETS,
  Dr as MOTION_3D_PRESET_IDS,
  Yi as MathExplainerSceneSchema,
  Zi as Motion3DPresetIdSchema,
  Is as Motion3DSceneSchema,
  Gn as MultiBotCursorLayer,
  Lr as NeedsMeDecisionCardSchema,
  Aa as ORCA_PLUGIN_INSTALL_COMMAND,
  La as OVS_CORE_SCHEMA_VERSION,
  jr as OrcaBotServerInfoSchema,
  Fr as OrcaHostProbeResultSchema,
  Ur as OrcaHostProbeResultV2Schema,
  Gr as PRESET_VIDEO_TEAM_TEMPLATES,
  fc as PROGRAMMATIC_MOTION_TEMPLATES,
  Hr as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Zr as PluginSidebarCockpitStateSchema,
  Vr as PostprocessingStackSchema,
  ta as ProgrammaticMotionParamsSchema,
  zr as ProgrammaticMotionSceneSchema,
  ea as ProgrammaticMotionTemplateIdSchema,
  Ze as ProjectDocumentSchema,
  Kr as ProposeNewStudioBotResultSchema,
  Wr as StudioBotCapabilityRecordSchema,
  qr as StudioCarrierModeSchema,
  Qr as StudioHostCapabilitiesSchema,
  bt as TEAM_CREATION_HANDOFF_HINT_ZH,
  Jr as TeamProvisioningError,
  Xr as TeamProvisioningResultSchema,
  yr as VENDOR_PROVENANCE,
  Sc as VisualTreatmentCard,
  Ss as WorkbenchApp,
  ur as WorkbenchStore,
  sa as applyConfirmedBotPatchToProject,
  ua as applyTimelineEditProposalInProject,
  Yr as assertSafeCliBotRef,
  as as buildGuidedGroupSetupPayload,
  ec as buildMultiBotCollabPrompt,
  Oa as buildSanitizedOfferCommand,
  Ea as buildSingleBotCreationPromptZh,
  wa as buildSingleBotCreationTargetHintZh,
  $a as buildTeamCreationBotPromptZh,
  tc as classifyStudioBotLinkState,
  ze as createBuiltinLocalPerspectiveBots,
  Pe as createDefaultCollaborationRoomState,
  Ba as createDefaultHarnessManifest,
  oc as createDefaultPostprocessingStack,
  sc as createInitialProject,
  G as createRationalTime,
  Ma as createStudioHostCapabilities,
  se as createTimeRange,
  oa as fromBridgeV1ApplyBotPatch,
  ic as fromBridgeV1GitHubSyncAction,
  ac as getMitTransitionManifestEntry,
  hn as getMotion3DPreset,
  Tn as getProgrammaticMotionTemplate,
  la as inspectTimelineForProject,
  On as isBotPresenceActive,
  vc as listCommercialMotionTemplates,
  nc as listMitTransitionPresets,
  bc as listMotion3DPresets,
  yc as listProgrammaticMotionTemplates,
  kr as mountWorkbenchUi,
  da as proposeTimelineEditInProject,
  Ic as resolveActiveClipTransitionAtPlayhead,
  Pc as resolveClipCommercialMotion,
  Ta as routeRoomMessage,
  rc as sanitizeSafeCliBotRef,
  cc as searchOfflineFalModels,
  fa as selectModelForShot,
  lc as toBridgeV1Snapshot,
  Ie as validateProjectInvariants
};
