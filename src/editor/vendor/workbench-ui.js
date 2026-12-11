/* Bundled offline from IcestoneTech/video-studio-core@48db6addaa65e69af57f9b2125ba73499c8cba0e (@ovs/workbench-ui) */
import { r as T, j as W, c as ki, R as Fo } from "./react-vendor.js";
import { aA as Wt, J as is, h as te, U as Ye, S as Ii, E as Ue, aB as Si, M as as, aC as ns, i as F, aD as rs, u as cs, x as Ci, aE as Pi, createBlankStudioProject as Ri, ProjectDocumentSchema as Ee, v as Ft, n as xi, o as Ti, aF as _i, aG as Mi, aH as Bi, MathExplainerSceneSchema as Ei, e as Ai, d as wi, aI as Ni, a5 as se, ah as $i, aJ as Di, aK as Oi, aL as Li, aM as ji, a as Fi, aN as Ui, aO as Gi, aP as Hi, aQ as Zi, aa as Uo, ay as Vi, ae as zi, aR as Ki, au as qt, aS as Wi, aT as qi, a9 as Qi, aU as Ji, aV as Go, aW as Xi, aX as Ut, aY as Yi, aZ as ea, a_ as ta, a$ as oa, b0 as je, ac as Je, b1 as ut, parseOvsActionsFromReply as sa, b2 as ls, routeRoomMessage as ia, af as aa, b3 as Qt, b4 as na, ab as Ho, aj as ra, ad as ca, b5 as la, b6 as da, b7 as ua, b8 as pa, b9 as ha, ba as Zo, at as ma, bb as pt, O as ga } from "./core-schema.js";
import { bc as Jn, bd as Xn, be as Yn, bf as er, bg as tr, _ as or, bh as sr, bi as ir, ap as ar, bj as nr, bk as rr, MATH_EXPLAINER_TEMPLATES as cr, MATH_EXPLAINER_TEMPLATE_IDS as lr, D as dr, bl as ur, bm as pr, bn as hr, bo as mr, bp as gr, az as fr, bq as vr, br, c as yr, bs as kr, bt as Ir, bu as Sr, bv as Cr, bw as Pr, bx as Rr, by as xr, bz as Tr, ak as _r, bA as Mr, bB as Br, createInitialProject as Er, bC as Ar, I as wr, bD as Nr, bE as $r, ao as Dr, a1 as Or } from "./core-schema.js";
import { D as fa, q as va, s as ba, v as ya, t as ka, u as Ia, w as Sa, x as Ca, y as Pa, A as Ra, B as xa, z as Ta, E as _a, F as Ma, G as ds, H as kt, I as Jt, J as us, K as gt, m as Ba, d as ps, f as hs, g as ms, T as Fe, L as gs, O as Ea, Q as Vo, R as zo, S as Aa, U as ft, V as Ko, X as Wo, Y as qo, Z as Qo, _ as wa, $ as Na, a0 as $a, a1 as Da, a2 as Oa, a3 as La, a4 as ja, a5 as Gt, a6 as Fa, a7 as Ua, a8 as Ga, a9 as Ha, n as Za } from "./ovs-engines.js";
import { o as jr, aa as Fr, M as Ur, P as Gr, ab as Hr, ac as Zr, ad as Vr } from "./ovs-engines.js";
import { r as Va, p as za, b as Xt, g as Ka, I as Wa, W as fs, B as Ht, D as ht, s as Jo, f as Xe, c as qa, a as Qa, e as Ja, u as Xa, d as Ya, i as en, A as tn, P as on, O as sn, G as an, S as nn, h as rn, j as Zt, k as cn, l as ln, F as dn, m as un, M as pn, E as hn, n as mn, o as gn, T as fn, q as yt } from "./workbench-components.js";
import { t as Kr, v as Wr } from "./workbench-components.js";
const Xo = "ovs.webgpu-compositor", Yo = "ovs.export-interop", es = fa.id, eo = {
  serializeProjectToOtio: Sa,
  validateOtioDocument: Ia,
  exportProjectToFcpxml: ka,
  validateFcpxmlDocument: ya,
  createDefaultLocalRenderSpec: ba,
  planFfmpegRender: va
}, vn = [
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
function ts(g) {
  const e = g.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = vn.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", r = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Ma;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: r,
    notice: c,
    coveredCapabilities: a
  };
}
function bn() {
  return {
    manifest: {
      id: Xo,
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
      const g = Date.now(), e = await za(), o = Math.max(0, Date.now() - g);
      return {
        connectorId: Xo,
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
      return Va(g);
    }
  };
}
function yn(g = eo) {
  return {
    manifest: {
      id: Yo,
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
        connectorId: Yo,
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
      return Xt(e.project, e.format, {
        ...e.options,
        provider: g
      });
    }
  };
}
function kn(g = {}, e = {}) {
  const o = e.exportProvider ?? eo, t = new Ca(g);
  return t.register(bn()), t.register(yn(o)), Pa(t, e.aiProviders), t.register(new Ra(e.aeBridge)), t.register(new xa()), t.register(new Ta()), t.register(_a()), t;
}
function In(g, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new ds(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return g.register(e);
}
function Sn(g, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new ds(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return g.register(e);
}
function Cn(g, e) {
  return JSON.stringify([g, e]);
}
function vs(g) {
  return g?.status === "proposed" && g.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
class Pn {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const n = i.turnTrace?.actionExecution;
      return n && vs(n) ? [n.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      a.get(i) !== "settled" && a.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Rn(g, e) {
  const o = [], t = [];
  for (const a of g) {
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
function Vt(g, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...g, tracks: g.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function os(g, e, o) {
  return rs.parse({ id: o, presetId: g === "cross_dissolve" ? "fade" : g, durationSec: e });
}
function xn(g, e) {
  const o = (r) => is(r, e), t = (r, c) => {
    const d = Math.round((Ue(r) + Ue(c)) * e);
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
function Tn(g, { action: e, media: o }, t) {
  const a = g.settings.fps, i = (f) => F(f, a), n = (f) => Math.round(Ue(f) * a), r = (f, R, B = 0) => f ?? (R === void 0 ? B : Math.round(R * a)), c = (f, R) => {
    const B = R ? g.tracks.find((w) => w.id === R) : g.tracks.find((w) => w.kind === f);
    if (B && (!R || B.kind === f)) return { track: B, project: g };
    if (R) throw new Error("目标轨道不存在或类型不符。");
    const A = ns.parse({ kind: f, id: `${t}_track`, name: f === "subtitle" ? "S1 字幕" : f });
    return { track: A, project: { ...g, tracks: [...g.tracks, A] } };
  };
  if (e.type === "set_project_meta") {
    const { title: f, width: R = g.settings.width, height: B = g.settings.height, fps: A = a } = e, w = A === a ? g : xn(g, A);
    return { project: { ...w, name: f ?? g.name, settings: { ...w.settings, width: R, height: B, fps: A } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const f = e.type === "add_shot_clip" ? e : void 0, R = f?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = f?.trackKind ?? (R && f ? g.tracks.find(($) => $.id === R)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), A = c(B, R), w = A.track.clips.reduce(($, D) => Math.max($, n(D.timelineStart) + n(D.sourceRange.duration)), 0), N = o ? Math.floor(o.durationSeconds * a + 1e-6) : r(f?.durationFrames, f?.durationSec, 3 * a), E = te(i(0), i(Math.max(1, Math.round(N)))), p = Ye.parse({
      id: t,
      name: e.title ?? f?.label ?? o?.name ?? "分镜",
      timelineStart: i(r(e.startFrame, e.startSec, w)),
      sourceRange: E,
      nodeGraphId: g.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: E,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: f ? { storyboard: !0, label: f.label, notes: f.notes, prompt: f.prompt, colorTag: f.colorTag } : void 0,
      transitionIn: f?.transitionIn ? os(f.transitionIn, Math.min(0.5, N / a), `${t}_in`) : void 0
    });
    return { project: kt(A.project, A.track.id, p), primary: p };
  }
  if (e.type === "upsert_subtitle") {
    const f = c("subtitle"), R = e.subtitleId ?? `${t}_cue`, B = f.track.clips.find((O) => O.subtitleCues.some((j) => j.id === R)), A = B?.subtitleCues.find((O) => O.id === R), w = r(e.startFrame, e.startSec, n(A ? A.range.startTime : g.playhead)), N = r(e.endFrame, e.endSec, A ? w + n(A.range.duration) : w + Math.round(2 * a));
    if (N <= w) throw new Error("字幕结束时间必须晚于开始时间。");
    const E = Ii.parse({ id: R, text: e.text, range: te(i(w), i(N - w)), style: e.style ?? A?.style }), p = B ?? f.track.clips.find((O) => O.metadata?.chatSubtitleCarrier === !0), $ = p ?? Ye.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: te(i(0), i(N)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), D = {
      ...$,
      subtitleCues: [...$.subtitleCues.filter((O) => O.id !== R), E],
      sourceRange: { ...$.sourceRange, duration: i(Math.max(N, n($.sourceRange.duration))) }
    };
    return { project: Vt(f.project, f.track, p ? f.track.clips.map((O) => O.id === $.id ? D : O) : [...f.track.clips, D]), primary: { ...D, timelineStart: i(w) } };
  }
  if (e.type === "update_color_grade") {
    const f = g.nodeGraphs.find((E) => E.nodes.some((p) => p.kind === "color_grade"));
    if (!f) throw new Error("未找到调色节点。");
    const R = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, B = R && Ka(g.luts).find((E) => E.id === R || E.title === R), A = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !B && A === void 0) throw new Error("未找到调色预设。");
    const w = f.nodes.map((E) => {
      if (E.kind === "lut_3d" && B) return { ...E, params: { ...E.params, lutId: B.id } };
      if (E.kind !== "color_grade") return E;
      const { exposure: p = E.params.exposure, contrast: $ = E.params.contrast, saturation: D = E.params.saturation } = e, O = e.temperature ?? (e.warmth === void 0 ? A ?? E.params.temperature : e.warmth * 100);
      return { ...E, params: { ...E.params, exposure: p, contrast: $, saturation: D, temperature: O } };
    }), N = B && w.some((E) => E.kind === "lut_3d") && !g.luts.some((E) => E.id === B.id);
    return { project: {
      ...g,
      luts: N ? [...g.luts, B] : g.luts,
      nodeGraphs: g.nodeGraphs.map((E) => E.id === f.id ? { ...f, nodes: w } : E)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: g };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (m === void 0 ? g.selectedClipId : void 0), h = g.tracks.find((f) => d ? f.id === d : u ? f.clips.some((R) => R.id === u) : f.kind === "video"), k = u ? h?.clips.find((f) => f.id === u) : h?.clips[m ?? -1];
  if (!h || !k) throw new Error("未找到目标片段。");
  if (h.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Vt(g, h, h.clips.filter((f) => f.id !== k.id)) };
  if (e.type === "split_clip") {
    const f = i(r(e.atFrame, e.atSec, n(g.playhead))), R = Jt(g, k.id, f), B = R.tracks.find((A) => A.id === h.id)?.clips.find((A) => n(A.timelineStart) === f.value);
    return { project: R, primary: B };
  }
  if (e.type === "move_clip") {
    const f = i(r(e.startFrame, e.startSec, n(k.timelineStart)));
    return { project: us(g, k.id, e.targetTrackId ?? h.id, f), primary: { ...k, timelineStart: f } };
  }
  if (e.type === "trim_clip") {
    const f = n(k.sourceRange.startTime), R = e.inFrame ?? f, B = f + n(k.sourceRange.duration), A = e.outFrame ?? r(e.durationFrames, e.durationSec, B - R) + R;
    if (A <= R) throw new Error("修剪后的片段必须大于零帧。");
    let w = g;
    return A > B && (w = gt(w, k.id, "out", i(A - B))), R !== f && (w = gt(w, k.id, "in", i(R - f))), A < B && (w = gt(w, k.id, "out", i(A - B))), { project: w, primary: w.tracks.find((N) => N.id === h.id)?.clips.find((N) => N.id === k.id) };
  }
  let S;
  if (e.type === "set_transition") {
    const f = Math.min(30, Ue(k.sourceRange.duration), r(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    S = { ...k, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: os(e.transitionType ?? e.typeName ?? "fade", f, t) };
  } else if (e.type === "apply_motion_3d") {
    const f = Si.parse(e.preset), R = as.parse({ ...Ba(f).defaultScene, ...e.params, presetId: f });
    S = { ...k, motion3D: R, postprocessing: R.postprocessing };
  } else {
    const f = ps.parse(e.preset), R = hs.parse({ ...ms(f).defaultParams, ...e.params });
    S = { ...k, metadata: { ...k.metadata, commercialMotion: { templateId: f, params: R, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Vt(g, h, h.clips.map((f) => f.id === k.id ? S : f)), primary: S };
}
function _n(g, e, o) {
  let t = g, a;
  const i = [], n = [];
  e.forEach((u, h) => {
    try {
      const k = Tn(t, u, `chat_${Wt(o).slice(0, 14)}_${h}`);
      if (k.project === t) return;
      t = k.project, a ??= k.primary, a && a.timelineStart.rate !== t.settings.fps && (a = { ...a, timelineStart: is(a.timelineStart, t.settings.fps) }), n.push(u.action.type);
    } catch (k) {
      i.push(`${u.action.type}：${k instanceof Error ? k.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && t.tracks.some((u) => u.clips.some((h) => h.id === a?.id)) ? t = { ...t, selectedClipId: a.id, playhead: a.timelineStart } : t.selectedClipId && !t.tracks.some((u) => u.clips.some((h) => h.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const r = n.filter((u) => u === "add_shot_clip").length, c = n.filter((u) => u === "upsert_subtitle").length, d = n.includes("update_color_grade"), m = [r ? `+${r} 分镜` : "", c ? `+${c} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: n.length, warnings: i, summaryZh: `已同步时间轴：${m || `${n.length} 项编辑`}` };
}
const vt = (g) => g !== null && typeof g == "object" && !Array.isArray(g), bt = (g, e) => g === e || JSON.stringify(g) === JSON.stringify(e);
function Mn(g, e) {
  const o = ({ revision: t, updatedAt: a, ...i }) => i;
  return !bt(o(g), o(e));
}
function zt(g) {
  const e = /* @__PURE__ */ new Map();
  for (const o of g) {
    const t = vt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function Yt(g, e, o) {
  if (bt(e, g) || bt(e, o)) return o;
  if (bt(o, g)) return e;
  if (vt(e) && vt(o) && (g === void 0 || vt(g))) {
    const t = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...t].map((a) => [a, Yt(g?.[a], e[a], o[a])]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (g === void 0 || Array.isArray(g))) {
    const t = zt(g ?? []), a = zt(e), i = zt(o);
    if (t && a && i)
      return [.../* @__PURE__ */ new Set([...i.keys(), ...a.keys()])].map((r) => Yt(t.get(r), a.get(r), i.get(r))).filter((r) => r !== void 0);
  }
  return o;
}
function mt(g) {
  const e = g?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Bn(g, e, o) {
  const t = Yt(g, e, o), a = e.collaborationRoom, i = o.collaborationRoom, n = t.collaborationRoom ?? a;
  if (!n) return t;
  const r = new Map(n.messages.map((m) => [m.messageId, m])), c = new Map(i?.messages.map((m) => [m.messageId, m]));
  for (const m of a?.messages ?? []) {
    const u = c.get(m.messageId);
    m.turnTrace?.actionExecution || m.turnTrace && !u || mt(m) && !mt(u) ? r.set(m.messageId, m) : u && mt(u) && !mt(m) && r.set(m.messageId, u);
  }
  const d = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...a?.executedActionBatchKeys ?? []])];
  return {
    ...t,
    collaborationRoom: {
      ...n,
      messages: [...r.values()],
      ...d.length ? { executedActionBatchKeys: d } : {}
    }
  };
}
function to(g, e, o, t) {
  const a = g.tracks.find((n) => n.id === o && n.kind === e) ?? g.tracks.find((n) => n.kind === e);
  if (a) return { project: g, track: a };
  const i = ns.parse({ id: g.tracks.some((n) => n.id === o) ? `${o}_${g.revision}` : o, name: t, kind: e });
  return { project: { ...g, tracks: [...g.tracks, i] }, track: i };
}
function oo(g, e) {
  return g.clips.reduce((o, t) => {
    const a = Ci(te(t.timelineStart, t.sourceRange.duration));
    return cs(a, o) > 0 ? a : o;
  }, F(0, e));
}
function bs(g, e) {
  return F(Math.max(1, Math.floor(g * e + 1e-6)), e);
}
function En(g, e) {
  let o = g;
  const t = g.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const r = n.kind === "audio", c = to(o, r ? "audio" : "video", r ? "trk_a1" : "trk_v1", r ? "A1 音频" : "V1 主轨"), d = `clip_import_${g.revision}_${i}`, m = bs(n.durationSeconds, t), u = te(F(0, t), m);
    o = kt(c.project, c.track.id, Ye.parse({
      id: d,
      name: n.name,
      timelineStart: oo(c.track, t),
      sourceRange: u,
      nodeGraphId: r ? void 0 : g.nodeGraphs[0]?.id,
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
function ys(g, e, o) {
  const t = g.mediaRef.metadata?.duration;
  return bs(g.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function An(g, e, o) {
  const t = g.settings.fps, a = to(g, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return g;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((c) => c.id === n)) return g;
  const r = g.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === i.clipId);
  return kt(a.project, a.track.id, Ye.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: r?.timelineStart ?? oo(a.track, t),
    sourceRange: te(F(0, t), ys(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: n })),
    metadata: { generationTargetClipId: r?.id }
  }));
}
function wn(g, e) {
  const o = g.tracks.find((S) => S.kind === "take-candidates"), t = o?.clips.find((S) => S.takes.some((f) => f.id === e)), a = t?.takes.find((S) => S.id === e);
  if (!t || !a || !o) return g;
  const { track: i, project: n } = to(g, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new Fe("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const r = g.settings.fps, c = i.clips.find((S) => S.id === t.metadata?.generationTargetClipId), d = ys(a, t.sourceRange.duration.value / r, r), m = te(
    F(0, r),
    c && cs(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), u = {
    ...c ?? t,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? oo(i, r),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? g.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, h = t.takes.filter((S) => S.id !== e), k = {
    ...n,
    selectedClipId: u.id,
    tracks: n.tracks.map((S) => S.id === i.id ? { ...S, clips: c ? S.clips.map((f) => f.id === u.id ? u : f) : [...S.clips, u] } : S.id !== o.id ? S : { ...S, clips: S.clips.flatMap((f) => f.id !== t.id ? [f] : h.length ? [{ ...f, takes: h, mediaRef: h[0].mediaRef }] : []) })
  };
  return gs(k, u.id, e);
}
const Nn = "ovs.ae.v1";
function $n(g) {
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
function Dn(g, e) {
  const o = fs.find(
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
function On(g, e) {
  const o = {};
  for (const t of g.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Ln(g) {
  const e = g.audioMixSpec ?? ft(-14), o = g.voiceProfiles?.[0] ?? null;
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
function jn(g) {
  const e = g.settings.fps, o = g.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = g.avSyncAnchors ?? [], i = a.filter((c) => c.kind === "beat_cut"), n = g.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), r = a.reduce((c, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > c ? m : c;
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
function Fn(g) {
  const e = [];
  for (const o of g.tracks)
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
class Un {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Pn();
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
  activeStage;
  exportStatusMessage = null;
  lastExportPreview = null;
  lastTimelineError = null;
  aiVariantTelemetry = {};
  aeHostDiagnostics = Wa;
  aeSelectedTemplateId = fs[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Ri(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Pi(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? eo, this.connectorRegistry = o.connectorRegistry ?? kn(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new Ea({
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
    return ts(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = Ee.parse(e);
    this.liveProjectBaseline = o, this.replaceProjectDocument(o, !1);
  }
  replaceProjectDocument(e, o) {
    this.chatBatchReceipts.remember(e);
    const t = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), a = {
      ...e,
      revision: t
    };
    this.history.execute({
      label: `Sync external project revision ${t}`,
      apply: () => a
    }), this.publishedRevision = t, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, this.projectLoadEpoch++, o || this.projectChatEpoch++, this.emit();
  }
  applyLiveProjectDocument(e) {
    const o = this.getAuthoritativeProject();
    if (e.id !== o.id) return;
    const t = Ee.parse(e), a = Ee.parse(Bn(this.liveProjectBaseline, o, t));
    this.liveProjectBaseline = t, this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return Mn(e, this.liveProjectBaseline);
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
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: o[o.length - 1] ?? null,
      invariants: Ft(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: ts(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: On(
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
      audioQc: Ln(e),
      syncQc: jn(e),
      botProposals: Fn(e),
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
    const t = xi.parse(e), a = Ti.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], r = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== a.id),
      a
    ], c = Vo(n, r, {
      clipId: i.selectedClipId ?? void 0
    }), d = c.valid ? zo(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (u) => ({
        ...u,
        revision: m,
        assetReferences: n,
        consistencyLocks: r
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Aa(e), a = [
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
    const t = ft(e, o), a = this.allocateNextRevision();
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
    const t = _i.parse(e), a = Mi.parse(o), i = this.getAuthoritativeProject(), n = t.fps, r = Math.max(1, Math.round(n)), c = i.nodeGraphs[0]?.id ?? null, d = Ht.find(
      (_) => _.id === t.recommendedLutId
    ), m = d && !i.luts.some((_) => _.id === d.id) ? [...i.luts, d] : [...i.luts], u = m.some(
      (_) => _.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, h = i.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (V) => V.kind === "lut_3d" ? { ...V, params: { ...V.params, lutId: u } } : V
      )
    })), k = ht[0], S = /* @__PURE__ */ new Map();
    for (const _ of [...k.assets, ...i.assetReferences ?? []])
      S.set(_.id, _);
    const f = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && S.set(f, {
      id: f,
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
      S.has(_) || S.set(_, {
        id: _,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${_})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${_}.png`],
        framingAnchor: "product_hero"
      });
    const R = [...S.values()], B = /* @__PURE__ */ new Map();
    for (const _ of i.consistencyLocks ?? [])
      B.set(_.id, _);
    for (const _ of a.targetAssetIds) {
      const V = `lock_brand_${_}`;
      B.set(V, {
        id: V,
        assetId: _,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && B.set(`lock_${f}`, {
      id: `lock_${f}`,
      assetId: f,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const A = [...B.values()], w = Ko({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), N = [
      ...(i.voiceProfiles ?? []).filter((_) => _.id !== w.id),
      w
    ], E = ft(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let p = 0;
    const $ = t.shots.map((_) => {
      const V = Math.max(1, Math.round(_.durationSec * r)), Ge = {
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
        nodeGraphId: c,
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
      return p += V, Ge;
    }), D = Math.max(
      r,
      p > 0 ? p : Math.round(t.durationSec * r)
    ), O = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * r)
    ), j = [];
    let J = 0;
    for (let _ = 0; _ < D; _ += O)
      j.push({
        id: `beat_rep_${J + 1}`,
        time: F(_, n),
        strength: J % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(J / 4),
        beatIndex: J % 4,
        isDownbeat: J % 4 === 0
      }), J += 1;
    let ie = 0;
    const me = t.shots.map((_) => {
      const V = Math.max(1, Math.round(_.durationSec * r)), Se = {
        id: `cue_rep_${_.shotIndex + 1}`,
        range: te(
          F(ie, n),
          F(V, n)
        ),
        text: _.onScreenText ?? _.voiceoverLine ?? _.visualSummary
      };
      return ie += V, Se;
    }), ge = i.tracks.map((_) => {
      if (_.id === "trk_v1" && $.length > 0)
        return { ..._, clips: $ };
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
                F(D, n)
              ),
              beatMarkers: j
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
              F(D, n)
            ),
            subtitleCues: me
          })
        ]
      } : _;
    }), fe = Vo(R, A, {
      clipId: $[0]?.id
    }), Ie = fe.valid ? zo(fe, { tier: "builtin_baseline" }) : null, Ae = this.allocateNextRevision(), x = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Ae,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: m,
      nodeGraphs: h,
      tracks: ge,
      selectedClipId: $[0]?.id ?? i.selectedClipId,
      playhead: F(0, n),
      assetReferences: R,
      consistencyLocks: A,
      voiceProfiles: N,
      audioMixSpec: {
        ...E,
        ducking: {
          ...E.ducking,
          dialogueTrackIds: [...E.ducking.dialogueTrackIds],
          bgmTrackIds: [...E.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => x
    }), this.publishedRevision = Ae, this.playhead = x.playhead, this.selectedClipId = x.selectedClipId ?? null, this.lastCompiledReferencePack = Ie, this.lastTimelineError = null, this.emit(), {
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
    const o = this.getAuthoritativeProject(), t = ht.find((x) => x.id === e.assetPackId) ?? ht[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, r = /* @__PURE__ */ new Map();
    for (const x of [...t.assets, ...o.assetReferences ?? []])
      r.set(x.id, x);
    const c = /* @__PURE__ */ new Map();
    for (const x of [...t.locks, ...o.consistencyLocks ?? []])
      c.set(x.id, x);
    const d = [...r.values()], m = [...c.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), h = Ko({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), k = [
      ...(o.voiceProfiles ?? []).filter((x) => x.id !== h.id),
      h
    ], S = ft(a, {
      sampleRateHz: 48e3
    }), f = e.lutId ?? o.luts[0]?.id ?? null, R = f !== null ? Ht.find((x) => x.id === f) : void 0, B = R && !o.luts.some((x) => x.id === R.id) ? [...o.luts, R] : [...o.luts], A = f !== null && B.some((x) => x.id === f) ? o.nodeGraphs.map((x) => ({
      ...x,
      nodes: x.nodes.map(
        (_) => _.kind === "lut_3d" ? { ..._, params: { ..._.params, lutId: f } } : _
      )
    })) : o.nodeGraphs, w = o.settings.fps, N = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), E = Jo(N, n, 48e3), p = Wo({
      samples: E,
      sampleRateHz: 48e3,
      fps: w
    }), $ = o.tracks.map((x) => {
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
    }), D = e.creativeBrief.trim() || o.name;
    let O = {
      ...o,
      luts: B,
      nodeGraphs: A,
      tracks: $,
      assetReferences: d,
      consistencyLocks: m,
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
    const j = O.tracks.find((x) => x.kind === "video");
    let J = 0;
    j && !j.locked && j.clips.length > 0 && (J = qo(O, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w))
    }).cuts.length, O = Qo(O, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w)),
      tier: u.tier
    }));
    const ie = O.tracks.find((x) => x.kind === "subtitle"), me = O.tracks.find((x) => x.kind === "audio");
    if (ie && !ie.locked && ie.clips[0] && me?.clips[0]) {
      const x = D.split(/[.!?。\n]+/).map((V) => V.trim()).filter((V) => V.length > 0), _ = wa({
        scriptLines: x.length > 0 ? x : [D],
        audioDurationSec: N,
        fps: w,
        videoTrackId: j?.id ?? "trk_v1",
        videoClipId: j?.clips[0]?.id ?? "clip_hook",
        audioTrackId: me.id,
        audioClipId: me.clips[0].id
      });
      _.ok && (O = Na(O, {
        trackId: ie.id,
        clipId: ie.clips[0].id,
        alignment: _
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
      snappedCuts: J,
      elapsedMs: Number(p.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = Ie, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ae = Ft(fe);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: Ie,
      targetLufs: a,
      voiceProfileId: h.id,
      invariantsValid: Ae.valid,
      message: `Rough-cut ready via ${u.tier} (${p.markers.length} beats, ${J} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((N) => N.kind === "video"), n = o.tracks.filter((N) => N.kind === "audio"), r = n[0], c = n.find((N) => N.locked), d = n.reduce(
      (N, E) => N + E.clips.reduce((p, $) => p + $.beatMarkers.length, 0),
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
    const m = !!r?.clips.some((N) => N.beatMarkers.length > 0);
    let u = o, h = d, k = a, S = 0;
    if (!m || e.redetect) {
      const N = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), E = Jo(N, a, 48e3), p = Wo({
        samples: E,
        sampleRateHz: 48e3,
        fps: t
      });
      h = p.markers.length, k = Math.round(p.estimatedBpm || a), S = Number(p.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map(($) => {
          if ($.kind !== "audio" || $.locked || $.clips.length === 0)
            return $;
          const D = $.clips[0];
          return {
            ...$,
            clips: [
              { ...D, beatMarkers: [...p.markers] },
              ...$.clips.slice(1)
            ]
          };
        })
      };
    }
    const f = u.tracks.find((N) => N.kind === "video");
    let R = 0;
    f && !f.locked && f.clips.length > 0 && (R = qo(u, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = Qo(u, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), A = {
      ...u,
      revision: B
    };
    this.history.execute({
      label: `Snap ${R} cuts to ${k} BPM beats`,
      apply: () => A
    }), this.publishedRevision = B;
    const w = {
      detectedBeats: h,
      estimatedBpm: k,
      snappedCuts: R,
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
    const o = this.getAuthoritativeProject(), t = Xe(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = ht[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], r = await this.consistencyEngine.compile({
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
${r.pack.promptConstraintBlock}` : c, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, u = {
      id: m,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${r.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${m}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: r.pack.seedAnchor ?? 4201,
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
    }), this.publishedRevision = h, this.lastCompiledReferencePack = r.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: m,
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
    const o = In(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Sn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[es];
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((h) => h.clips.some((k) => k.id === i))?.id ?? a.tracks.find((h) => h.kind === "video")?.id, c = await new $a({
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
    }), d = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const h of c.results) {
      const k = `take_${h.variant.id}`;
      if (m[h.variant.id] = {
        isMock: h.isMock,
        takeId: k,
        ...h.resolution ? {
          resolution: `${h.resolution.width}x${h.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: h.fallbackUsed
      }, h.variant.status === "succeeded" && i) {
        const S = Da(h, c.batch, {
          takeId: k
        });
        d.push(
          Oa({
            take: S,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${o.join(", ")})`,
      apply: (h) => ({
        ...h,
        revision: u,
        generationBatches: [c.batch, ...h.generationBatches],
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
    }), this.publishedRevision = u, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), c;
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
    return La({
      template: e,
      hostDiscovery: $n(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? Dn(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const r = (await this.connectorRegistry.invokeWithPolicy(
        es,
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
        status: r.hostDiscovery.status,
        platform: r.hostDiscovery.platform,
        version: r.hostDiscovery.version,
        aerenderPath: r.hostDiscovery.aerenderPath,
        installedPlugins: [...r.hostDiscovery.installedPlugins],
        activeTier: r.route.selectedMode ?? (r.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !r.executed || !r.provenance) {
        const m = r.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || r.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? r.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: m,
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
    const o = this.getAuthoritativeProject(), t = ja({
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
                aeBridgeSchemaVersion: Nn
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
      if (r instanceof Fe)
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
      (o) => Gt(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Gt(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Gt(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => gs(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => En(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => An(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => wn(t, e));
    if (o) {
      const t = Xe(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Jt(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => Jt(i, e, F(a, t))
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
        const m = [...d.tracks];
        return m.splice(r, 0, n), {
          ...d,
          revision: c,
          tracks: m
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
        const m = [...d.tracks];
        return m.splice(r, 0, n), {
          ...d,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), n;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const a = t.settings.fps, i = t.tracks.find((S) => S.id === e);
        if (!i)
          throw new Fe(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Fe(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Fe(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Fe(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let r = Math.max(0, Math.round(o.atFrame)), c = t;
        if (o.mode === "append") {
          let S = 0;
          for (const f of i.clips)
            S = Math.max(
              S,
              f.timelineStart.value + f.sourceRange.duration.value
            );
          r = S;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((f) => {
          const R = f.timelineStart.value, B = R + f.sourceRange.duration.value;
          return R < r + n && B > r;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (f) => f.id !== e ? f : {
              ...f,
              clips: f.clips.map((R) => R.timelineStart.value + R.sourceRange.duration.value > r ? {
                ...R,
                timelineStart: F(
                  R.timelineStart.value + n,
                  a
                )
              } : R)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const S of c.tracks)
          for (const f of S.clips) d.add(f.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = m, h = 2;
        for (; d.has(u); )
          u = `${m}_${h}`, h += 1;
        const k = {
          id: u,
          name: o.label,
          sourceRange: te(
            F(0, a),
            F(n, a)
          ),
          timelineStart: F(r, a),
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
        return kt(c, e, k);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => us(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => gt(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Fa(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Ua(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => Ga(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => Ha(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = Bi.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), r = n?.nodes.find(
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
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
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
    const n = t ? rs.parse(t) : void 0, r = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: r,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const u = { ...m };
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
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const n = ps.parse(o), r = ms(n), c = hs.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((h) => h.id !== e ? h : {
            ...h,
            metadata: {
              ...h.metadata ?? {},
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
    const i = as.parse(o), n = this.allocateNextRevision();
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
    const i = Ei.parse(o), n = this.allocateNextRevision();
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
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const n = Ai.parse(o), r = Za(n), c = wi.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((h) => h.id !== e ? h : {
            ...h,
            metadata: {
              ...h.metadata ?? {},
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
    const d = t !== null && !n.luts.some((u) => u.id === t) ? Ht.find((u) => u.id === t) : void 0;
    if (t !== null && !n.luts.some((u) => u.id === t) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: m,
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
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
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
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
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
    return Xt(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = qa(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), r = Xt(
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
    const o = this.getAuthoritativeProject(), t = Ni(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), r = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", c = se[r], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: r,
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      summaryZh: i.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: i.patchId
    }, m = {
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
      apply: (h) => {
        const k = (h.pendingBotPatches ?? []).filter(
          (R) => R.patchId !== i.patchId
        ), S = (h.botPresence ?? []).filter(
          (R) => R.botId !== m.botId
        ), f = (h.botActions ?? []).slice(-49);
        return {
          ...h,
          revision: u,
          updatedAt: n,
          pendingBotPatches: [...k, i],
          botPresence: [...S, m],
          botActions: [...f, d],
          ...h.orcaConnection ? {
            orcaConnection: {
              ...h.orcaConnection,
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
      n = $i(o, i, {
        timestamp: a
      });
    } catch (k) {
      const S = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = S, this.emit(), { ok: !1, error: S };
    }
    const r = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = se[r], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: r,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, m = this.allocateNextRevision(), u = n.pendingBotPatches ?? [], h = {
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
      (r) => Di.parse(r)
    ), a = o ? Oi.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
  setOrcaConnection(e) {
    const t = this.getAuthoritativeProject().orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, a = Li.parse({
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
    const o = ji.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), r = i.tracks.find((S) => S.kind === "video")?.clips ?? [], c = r[1]?.id ?? r[0]?.id ?? "clip_hero", d = r[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: se["director-bot"].displayNameZh,
        colorHex: se["director-bot"].colorHex,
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
      apply: (S) => ({
        ...S,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: h,
        updatedAt: n,
        botPresence: m,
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
      schemaVersion: Fi,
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
    const o = Ee.parse(e);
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
    const r = new Map(
      (t.pendingTimelineProposals ?? []).map((h) => [h.proposalId, h])
    );
    for (const h of e.pendingTimelineProposals ?? [])
      r.set(h.proposalId, h);
    const c = new Map(
      (t.pendingNeedsMeCards ?? []).map((h) => [h.decisionId, h])
    );
    for (const h of e.pendingNeedsMeCards ?? [])
      c.set(h.decisionId, h);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((h) => {
      const k = t.tracks.find((R) => R.id === h.id);
      if (!k) return h;
      const S = new Set(h.clips.map((R) => R.id)), f = k.clips.filter(
        (R) => !S.has(R.id)
      );
      return f.length === 0 ? h : {
        ...h,
        clips: [...h.clips, ...f]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, u = Ee.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: m,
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
      label: `Live Sync 合并外部修订 #${m}`,
      apply: () => u
    }), this.publishedRevision = m, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = u, this.projectLoadEpoch++, this.projectChatEpoch++), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Ui(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Gi(o, e);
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
    }, i = Hi(t, {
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
    const o = Zi.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Uo(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = Vi.parse({
      ...o.budgetGuard ?? zi,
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
    const o = this.getAuthoritativeProject(), t = Ki.parse({
      ...o.modelPoolConfig ?? qt,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? qt;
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
      (i) => Wi({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = qi.parse({
      ...o.autoApprovePolicy ?? Qi,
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
    const o = this.getAuthoritativeProject(), t = Ji(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), r = Ee.parse({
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
    const o = this.getAuthoritativeProject(), t = Go(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (h) => ({
            ...h,
            revision: u,
            updatedAt: a,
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
          updatedAt: a,
          pendingNeedsMeCards: (h.pendingNeedsMeCards ?? []).filter(
            (k) => k.planId !== e.plan.planId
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
    }, c = Go(n, {
      plan: r,
      action: "approve_plan",
      timestampIso: a
    }), d = c.ok && !c.cancelled ? c.approvedPlan : r, m = c.ok && !c.cancelled ? c.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => n
    }), this.publishedRevision = i, this.emit(), {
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
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await Xi(a, t, {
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
    ), m = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: n,
        updatedAt: r,
        permissionMode: i.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...i.newLedgerEntries.map((h) => o?.get(h.stepId) ?? h)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            Uo(u.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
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
        fingerprintSha256: Ut({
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
        fingerprintSha256: Ut({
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
        fingerprintSha256: Ut({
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
    ), i = a && e.length === 1 ? Yi(t, a, e[0], o) : ea(t, e, o), n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    ], m = [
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
        pendingNeedsMeCards: m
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
    const o = this.getAuthoritativeProject(), t = ta(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: c,
            updatedAt: d,
            conflictSessions: (m.conflictSessions ?? []).map(
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: c,
                sourcePatches: u.sourcePatches.map((h) => ({
                  ...h,
                  expectedRevision: c
                })),
                candidates: u.candidates.map((h) => ({
                  ...h,
                  patchPayload: {
                    ...h.patchPayload,
                    expectedRevision: c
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
    const o = this.getAuthoritativeProject(), t = oa(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : je(
      e.length > 0 ? e : Je(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? je(
      Je(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...a,
      roomMode: o?.roomMode ?? a.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : a.linkedBotIds,
      defaultResponderBotId: e
    }, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `切换默认负责人 (${e ?? "未指定"})`,
      apply: (c) => ({
        ...c,
        revision: n,
        updatedAt: r,
        defaultResponderBotId: e,
        linkedBotIds: i.linkedBotIds,
        collaborationRoom: i
      })
    }), this.publishedRevision = n, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = { ...je(
      o,
      a?.messages,
      a?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: a?.executedActionBatchKeys }, { linkedBotIds: n, defaultResponderBotId: r } = i, c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: "同步可联动 Bots 列表",
      apply: (m) => ({
        ...m,
        revision: c,
        updatedAt: d,
        linkedBotIds: n,
        defaultResponderBotId: r,
        collaborationRoom: i
      })
    }), this.publishedRevision = c, this.emit(), i;
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const a = e.map((d) => ut.parse(d)), i = this.getCollaborationRoom(o), n = {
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
      this.history.patchSnapshots((m) => {
        if (m.id !== d) return m;
        const u = m.collaborationRoom ?? je(o, [], m.defaultResponderBotId);
        return {
          ...m,
          updatedAt: c,
          revision: r,
          collaborationRoom: { ...u, messages: [...u.messages, ...a] }
        };
      });
    }
    return this.publishedRevision = r, this.emit(), n;
  }
  async receiveChatActionReply(e, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: t, actions: a, warnings: i } = sa(e.content);
    if (!a.length && !i.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const n = this.getAuthoritativeProject(), r = Cn(e.turnTrace.turnId, e.messageId);
    if (this.chatBatchReceipts.get(n.id, r) || n.collaborationRoom?.executedActionBatchKeys?.includes(r)) return !0;
    const c = n.permissionMode === "plan_only", d = c ? a : a.filter((h) => h.type === "propose_ai_generation"), m = {
      batchKey: r,
      appliedCount: 0,
      skippedCount: i.length,
      proposalCount: d.length,
      summaryZh: d.length ? "待确认提案" : "未应用时间轴动作",
      status: d.length ? "proposed" : "skipped",
      warnings: i,
      pendingActions: d
    }, u = { ...e, content: t || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: m } };
    return c ? (this.commitChatActions(n, u, m), !0) : this.applyChatActions(u, m, a, o);
  }
  async adoptChatActions(e, o) {
    const t = this.history.current, a = t.collaborationRoom?.messages.find((n) => n.messageId === e), i = a?.turnTrace?.actionExecution;
    a && i?.pendingActions && vs(i) && this.chatBatchReceipts.get(t.id, i.batchKey) !== "settled" && await this.applyChatActions(a, i, i.pendingActions, o);
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const o = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return o !== void 0 && this.canUndoChatActions(o) && this.undo();
  }
  async applyChatActions(e, o, t, a) {
    const i = this.getAuthoritativeProject(), n = this.projectChatEpoch, r = JSON.stringify([i.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(r)) return !1;
    this.chatBatchesInFlight.add(r);
    try {
      const { edits: c, warnings: d } = await Rn(t, a);
      if (!this.isCurrentChatSession(i.id, n)) return !1;
      const m = this.getAuthoritativeProject(), u = _n(m, c, o.batchKey), h = t.filter((k) => k.type === "propose_ai_generation");
      return this.commitChatActions(u.project, e, {
        ...o,
        appliedCount: u.appliedCount,
        proposalCount: h.length,
        pendingActions: h,
        skippedCount: o.skippedCount + d.length + u.warnings.length,
        warnings: [...o.warnings ?? [], ...d, ...u.warnings],
        summaryZh: u.appliedCount ? u.summaryZh : h.length ? "待确认提案" : "未应用时间轴动作",
        status: u.appliedCount ? "applied" : h.length ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(r);
    }
  }
  commitChatActions(e, o, t) {
    const a = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const h = Ft(e);
      h.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...h.issues.map(({ code: k, message: S }) => `${k}: ${S}`)]
      }, e = a);
    }
    const i = this.getCollaborationRoom(), n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = (h, k) => {
      if (h.id !== e.id) return h;
      const S = h.collaborationRoom ?? { ...i, messages: [] }, f = { ...o, turnTrace: { ...o.turnTrace, actionExecution: k } };
      return {
        ...h,
        revision: n,
        updatedAt: r,
        collaborationRoom: {
          ...S,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...S.executedActionBatchKeys ?? [], t.batchKey])],
          messages: S.messages.some((R) => R.messageId === o.messageId) ? S.messages.map((R) => R.messageId === o.messageId ? f : R) : [...S.messages, f]
        }
      };
    }, d = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, m = c(a, d), u = Ee.parse(c(e, t));
    this.chatBatchReceipts.remember(u), this.history.patchSnapshots((h) => c(h, d)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => u }, m), this.publishedRevision = n, this.selectedClipId = u.selectedClipId ?? null, this.playhead = { ...u.playhead }, this.emit();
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
    const r = ut.parse(n), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (u) => {
      const h = u.collaborationRoom;
      return u.id !== a.id || !h?.messages.some((k) => k.messageId === e) ? u : {
        ...u,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...h, messages: h.messages.map((k) => k.messageId === e ? r : k) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: m }), this.publishedRevision = c, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Je(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = ls(e.content), i = Qt(a), n = i ? je() : this.getCollaborationRoom(t), r = !i && n.roomMode === "local_builtin_studio", c = ia(n, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${Wt(`${n.messages.length}:${e.content}:${d}`).slice(0, 10)}`, h = ut.parse({
      messageId: u,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: r ? [] : [...c.routedToBotIds],
      sourceCarrier: m,
      createdAtIso: d
    });
    if (!i) {
      const O = r ? aa : "消息未发送，请通过 Orca 对话连接发送。", j = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: O,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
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
    const k = c.routedToBotIds[0], f = t.find((O) => O.botId === k)?.displayName ?? "分镜导演", R = Date.now();
    let B, A = "", w = "ovs.timeline.inspect", N = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      w = "ovs_plan_execution", N = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, A = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), j = c.slashCommand === "/grade" ? O || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", J = this.dispatchNaturalLanguageInstruction(j);
      B = J.patch?.patchId, w = J.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", N = J.summaryZh, A = J.summaryZh;
    }
    const E = Math.max(4, Date.now() - R), p = `msg_b_${Wt(`${u}:${k}:${d}`).slice(0, 10)}`, $ = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, D = ut.parse({
      messageId: p,
      senderType: "bot",
      senderId: k,
      senderName: f,
      content: c.isOfflineBuiltin ? `本地预览：${A}` : A,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...B ? { linkedProposalId: B } : {},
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
            durationMs: E,
            status: "succeeded",
            outputSummary: N
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([h, D], t), {
      ok: !0,
      statusCode: 200,
      userMessage: h,
      replyMessage: D,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: A,
      ...B ? { linkedPatchId: B } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Qa(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ja(e, this.getAuthoritativeProject());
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
async function Gn(g) {
  const { action: e, options: o, store: t, hostAdapter: a, boundProjectPath: i, bindProject: n } = g;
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
      const m = [];
      return d.repoUrl && m.push(d.repoUrl), d.commitSha && m.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && m.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((h) => d.message.includes(h)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: yt(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: yt(c)
    };
  }
}
const Kt = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: ra,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function ss({
  store: g,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: r = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: h = "import-group",
  initialProvisioningMode: k = "safe_bridge_guided",
  initialExistingGroups: S,
  initialPluginProposalsPopoverOpen: f = !1,
  initialOrcaHostProbe: R = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: A,
  initialTheme: w = "dark",
  botClockNowMs: N
} = {}) {
  const E = T.useMemo(
    () => na(o),
    [o]
  ), p = T.useMemo(
    () => g ?? new Un(),
    [g]
  ), $ = T.useRef(null), [D, O] = T.useState(
    () => p.getSnapshot()
  ), [j, J] = T.useState(t), [ie, me] = T.useState(w), [ge, fe] = T.useState(
    n
  ), [Ie, Ae] = T.useState(0), x = Xa($, {
    leftHubActive: E.embedBotChat,
    rightDrawerOpen: ge
  }), [_, V] = T.useState(
    r
  ), [Se, Ge] = T.useState(
    c
  ), [et, He] = T.useState(!1), [tt, Ze] = T.useState(
    f
  ), [It, so] = T.useState(
    m
  ), [ks, ae] = T.useState(null), [Is, de] = T.useState("info"), [Ss, Ce] = T.useState(null), [St, io] = T.useState(
    u
  ), [Cs, Ps] = T.useState(h), [ve, Ct] = T.useState(k), [ao, no] = T.useState(() => S ?? []), [Rs, ro] = T.useState(!1), [xs, we] = T.useState(!1), [Ts, ot] = T.useState(null), [_s, ne] = T.useState(null), [Ms, ue] = T.useState("info"), [Bs, Pt] = T.useState(!1), [Es, Rt] = T.useState(!1), [As, re] = T.useState(null), [co, xt] = T.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [ws, Ns] = T.useState(
    null
  );
  T.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((l) => {
        !s && l && typeof l.healthy == "boolean" && Ns(l);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [$s, Ds] = T.useState(null), [lo, uo] = T.useState({}), be = T.useRef(/* @__PURE__ */ new Map()), st = T.useRef(() => {
  });
  T.useEffect(() => {
    const s = be.current;
    return () => {
      s.clear(), be.current = /* @__PURE__ */ new Map();
    };
  }, [D.project.id, D.projectChatEpoch, p]);
  const [Os, Ls] = T.useState([]), [Q, it] = T.useState(
    () => B && B.length > 0 ? B : Je(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [js, po] = T.useState(
    void 0
  ), [Tt, ho] = T.useState(
    a
  ), [Ve, at] = T.useState(
    i
  ), [Fs, Us] = T.useState(null), [Gs, Hs] = T.useState("otio"), [mo, Zs] = T.useState(!1), [ce, oe] = T.useState(
    d
  ), [Vs, zs] = T.useState(50), [Pe, pe] = T.useState(null), [ze, Re] = T.useState(null), [_t, nt] = T.useState(!1), [Mt, go] = T.useState(!1), [fo, vo] = T.useState(!1), [Ks, Bt] = T.useState({}), [bo, yo] = T.useState(), Ne = T.useRef(!1);
  T.useEffect(() => {
    if (Ve) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((l) => {
      s && go(l);
    }).catch(() => {
      s && go(!1);
    }), () => {
      s = !1;
    };
  }, [e, Ve]);
  const [Ws, ko] = T.useState(!1), [qs, U] = T.useState(null), [Qs, q] = T.useState(null), [Ke, xe] = T.useState(
    R
  ), [Io, ye] = T.useState(!1), [K, Te] = T.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Js, Xs] = T.useState(null), [Ys, $e] = T.useState(null), [ei, rt] = T.useState(!1), [ti, _e] = T.useState(
    null
  );
  T.useEffect(() => (O(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    O(s);
    const l = s.project.orcaConnection?.boundProjectPath ?? null;
    l && Te((v) => v === l ? v : l);
  })), [p]), T.useEffect(() => {
    if (!e) return;
    let s = !0;
    const l = e.subscribeProjectSync((b) => {
      p.mergeExternalProjectDocument(b);
    }), v = e.subscribeProjectFileChanges?.((b) => {
      b.filePath && Te(b.filePath), b.project ? (b.liveSession ? p.applyLiveProjectDocument(b.project) : p.mergeExternalProjectDocument(b.project), $e(`已同步外部更新：${b.filePath.split(/[/\\]/).pop()}`)) : b.error && p.setOrcaConnection({
        liveSyncPhase: b.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: b.error
      });
    }), y = e.onThemeChange((b) => {
      me(b);
    });
    return e.discoverStudioBots && !B ? (ye(!0), e.discoverStudioBots({ activeProjectPath: K }).then((b) => {
      if (!s) return;
      const I = Array.isArray(b?.discoveredBots) ? b.discoveredBots : [];
      xe(b), it(I), po(b?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!b?.runtimeReachable,
        connectedBotNames: I.filter(Ho).map((C) => C.botId)
      }), p.syncDiscoveredStudioBots(I);
    }).catch(() => {
      s && xe(Kt);
    }).finally(() => {
      s && ye(!1);
    })) : e.probeOrcaHost && !R && (ye(!0), e.probeOrcaHost().then((b) => {
      s && (xe(b), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: b.runtimeReachable
      }));
    }).catch(() => {
      s && xe(Kt);
    }).finally(() => {
      s && ye(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((b) => {
      s && (Xs(b), b.boundProjectPath && Te(b.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, l(), v?.(), y();
    };
  }, [e, p, R]), T.useEffect(() => {
    if (typeof window > "u") return;
    const s = (l) => {
      const v = l.target;
      v && (v.tagName === "INPUT" || v.tagName === "TEXTAREA" || v.isContentEditable) || ((l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "z" ? (l.preventDefault(), l.shiftKey ? p.redo() : p.undo()) : (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "y" && (l.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), T.useEffect(() => {
    if (typeof window > "u" || x.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', l = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', v = (C) => {
      if (!C || typeof HTMLElement > "u" || !(C instanceof HTMLElement)) return !1;
      const L = C.tagName;
      return L === "INPUT" || L === "TEXTAREA" || L === "SELECT" || C.isContentEditable ? !0 : !!C.closest?.('[contenteditable="true"]');
    }, y = (C) => {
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
    }, I = (C) => {
      C.key === "Escape" && (C.defaultPrevented || Tt || Ve || It || St || _ || Se || et || tt || v(C.target) || y(C.target) || typeof document < "u" && (v(document.activeElement) || y(document.activeElement)) || b() || (C.preventDefault(), x.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", I, !1), () => window.removeEventListener("keydown", I, !1);
  }, [
    x.expandedZone,
    x.restoreExpandedZone,
    Tt,
    Ve,
    It,
    St,
    _,
    Se,
    et,
    tt
  ]), T.useEffect(() => {
    if (!_t) return;
    const s = D.project.settings.fps, l = Ya(D.project, 15), v = setInterval(() => {
      const y = p.getSnapshot().project.playhead.value, b = y + 2 >= l ? 0 : y + 2;
      p.scrubPlayhead(F(b, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(v);
  }, [_t, D.project.settings.fps, p]);
  const { project: M } = D, ke = Xe(M), Et = ke?.id === bo?.clipId ? ke?.takes.find((s) => s.id === bo?.takeId) : void 0, oi = ke && Et ? { ...ke, mediaRef: Et.mediaRef } : ke, So = M.nodeGraphs.find((s) => s.id === ke?.nodeGraphId) ?? M.nodeGraphs[0] ?? null, We = M.pendingBotPatches ?? [], Co = async (s) => {
    if (!(fo || !e?.importMediaFiles)) {
      vo(!0);
      try {
        const l = await e.importMediaFiles(s);
        if (!l.length || p.getSnapshot().project.id !== M.id) return;
        if (p.importMediaFiles(l)) {
          Bt((y) => ({ ...y, ...Object.fromEntries(l.map((b) => [b.filePath, b.playbackUrl])) }));
          const v = Xe(p.getSnapshot().project);
          v && p.scrubPlayhead(v.timelineStart), U(`已导入 ${l.length} 个素材。`);
        }
      } catch (l) {
        q(l instanceof Error ? l.message : "无法导入素材。");
      } finally {
        vo(!1);
      }
    }
  }, Po = (s, l) => {
    const v = s.takeCandidates ?? [];
    p.addFalTakeCandidates(v, l), Bt((y) => ({
      ...y,
      ...Object.fromEntries(v.flatMap((b) => {
        const I = s.playbackUrls?.[b.id];
        return I ? [[b.mediaRef.uri, I]] : [];
      }))
    }));
  }, si = async (s) => {
    if (!Mt || !e?.falRunQueue || Ne.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Ne.current = !0;
    try {
      const l = await e.falRunQueue(s);
      return l.ok && p.getSnapshot().project.id === s.projectId && (l.ledgerEntry && p.recordExternalGenerationCost(l.ledgerEntry), Po(l, s.durationSec ?? 5)), l;
    } finally {
      Ne.current = !1;
    }
  }, ii = async () => {
    if (Ne.current) return;
    const l = p.getSnapshot().activeExecutionPlan?.steps.some((C) => C.enabledByUser && !C.cacheHit && C.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Mt || !l) {
      const C = await p.executeActivePlanDemo();
      C && U(`离线演示 · ${C.messageZh}`);
      return;
    }
    const v = M.modelPoolConfig ?? qt, y = ma(v.customFalEndpoints).filter((C) => C.modality === "video" && v.enabledModelIds.includes(C.modelId));
    Ne.current = !0;
    const b = [];
    let I = "";
    try {
      U("正在生成真实候选镜头…");
      const C = await p.executeActivePlanWithFal(async (L, P) => {
        const G = y.find((le) => le.modelId === L.providerId) ?? y.find((le) => le.category === "text-to-video");
        if (!G)
          return I = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: I } };
        const X = Math.min(45, Math.max(2, P?.clipDurationSec ?? 5)), H = P?.params, Z = await e.falRunQueue({
          projectId: M.id,
          clipId: L.targetClipIds[0] ?? "new-shot",
          prompt: P?.prompt || L.labelZh,
          endpointIds: [G.modelId],
          durationSec: X,
          resolution: "480p",
          confirmedMaxCostUsd: L.estimatedCostUsd,
          startImageUrl: typeof H?.startImageUrl == "string" ? H.startImageUrl : void 0,
          videoUrl: typeof H?.videoUrl == "string" ? H.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return Z.ok ? b.push({ result: Z, durationSec: X }) : I = Z.messageZh, {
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
      for (const L of b) Po(L.result, L.durationSec);
      U(I || C?.messageZh || "生成任务未完成。");
    } catch (C) {
      q(C instanceof Error ? C.message : "无法执行生成计划。");
    } finally {
      Ne.current = !1;
    }
  }, Me = M.pendingNeedsMeCards ?? [], Ro = M.conflictSessions ?? [], xo = M.conflictAuditLog ?? [], qe = M.botPresence ?? [], ai = M.botActions ?? [], [ni, To] = T.useState(
    () => N ?? Date.now()
  ), At = N ?? ni;
  T.useEffect(() => {
    if (N !== void 0 || qe.length === 0) return;
    To(Date.now());
    const s = setInterval(() => {
      To(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [N, qe]);
  const ri = qe.filter(
    (s) => en(s, At)
  ).length, wt = ze?.patch ?? (Pe ? We.find((s) => s.patchId === Pe) : We.find((s) => !!s.gradeParams)) ?? null;
  T.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Me)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Me]);
  const _o = T.useMemo(() => {
    const s = M.collaborationRoom ?? je(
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
  ]), Be = _o.defaultResponderBotId ?? M.defaultResponderBotId ?? Q.find((s) => s.isDefaultLead)?.botId ?? Q[0]?.botId ?? null, ci = Q.find((s) => s.botId === Be) ?? null, Y = T.useMemo(
    () => Q.filter(Ho),
    [Q]
  );
  T.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, l = be.current;
    let v = !1, y = !1, b, I = 1 / 0;
    const C = () => !v && p.isCurrentChatSession(M.id, D.projectChatEpoch), L = async (X, H) => {
      if (!C()) return;
      const { turnTag: Z, botName: le } = X.target, ee = H.status === "working";
      H.status !== "done" && !ee && (X.blocked = !0);
      const z = H.activitySteps, Le = z?.map((he) => he.kind === "tool" && he.state === "running").lastIndexOf(!0) ?? -1, ct = H.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Le >= 0 ? `正在运行：${z?.[Le]?.label}（第 ${Le + 1} 步）` : `正在思考下一步…${z?.length ? `（已记录 ${z.length} 步）` : ""}`, Lt = `msg_orca_${Z}`, lt = {
        recordHistory: !1,
        content: ee ? H.interimText : H.status === "done" ? H.replyText || `「${le}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : `无法获取「${le}」的回复：${H.error ?? "Orca 对话未完成。"}`,
        trace: {
          ...z ? { activitySteps: z } : {},
          thinkingSummary: ee ? ct : void 0,
          agentStatusDetail: H.agentStatusDetail ?? (ee ? "thinking" : H.status),
          completedAtMs: ee ? void 0 : Date.now()
        },
        toolCalls: ee && !z && !H.toolCalls.length ? void 0 : H.toolCalls.map(({ name: he, state: dt }, jt) => ({
          callId: `${Z}_${jt}`,
          toolName: he,
          argsPreview: "",
          outputSummary: dt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(dt) ? "failed" : /done|success|complete|finish/i.test(dt) ? "succeeded" : ee ? "running" : "interrupted"
        }))
      };
      if (H.status === "done") {
        const he = p.getCollaborationRoom().messages.find((jt) => jt.messageId === Lt);
        (!he?.turnTrace || await p.receiveChatActionReply({
          ...he,
          content: lt.content ?? he.content,
          turnTrace: { ...he.turnTrace, ...lt.trace, state: "done", toolCalls: lt.toolCalls ?? [] }
        }, e.importActionLocalMedia)) && C() && l.delete(Lt);
      } else p.updateCollaborationMessageTurnState(Lt, ee ? "working" : "blocked", lt);
    }, P = (X) => {
      if (!C() || y || ![...l.values()].some((Z) => !Z.blocked)) return;
      const H = Date.now() + X;
      H >= I || (clearTimeout(b), I = H, b = setTimeout(() => {
        I = 1 / 0, G();
      }, X));
    }, G = async () => {
      if (!(y || !C())) {
        y = !0;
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
              const Le = ee.ok ? ee.replies.find((ct) => ct.requestId === z.target.requestId && ct.botId === z.target.botId) : void 0;
              Le ? (z.failures = 0, await L(z, Le)) : ++z.failures >= 3 && L(z, {
                ...z.target,
                status: "failed",
                toolCalls: [],
                error: ee.ok ? "Orca 未返回对应回执。" : ee.error
              });
            }
          }
        } finally {
          y = !1, P(1e3);
        }
      }
    };
    return st.current = P, P(500), () => {
      v = !0, clearTimeout(b), st.current = () => {
      };
    };
  }, [e, M.id, D.projectChatEpoch, p]);
  const li = T.useMemo(
    () => ca({
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ke?.runtimeReachable,
      linkedBotCount: Y.length
    }),
    [Y.length, Ke?.runtimeReachable]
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
  const De = () => {
    if (e?.discoverStudioBots) {
      ye(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: K
      }).then((s) => {
        const l = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        xe(s), it(l), po(s?.probeDurationMs), p.syncDiscoveredStudioBots(l), ae(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ye(!1);
      });
      return;
    }
    Dt();
  }, di = (s, l, v) => {
    const b = Q.find((I) => I.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: b,
        projectPath: K,
        action: l,
        attachVideoStudioMcp: v
      }).then((I) => {
        Ce(null), de(I.ok ? "success" : "error"), ae(I.messageZh), I.ok && De();
      });
      return;
    }
    it(
      (I) => I.map((C) => {
        if (C.botId !== s) return C;
        const L = l === "bind", P = L && (C.signals.hasVideoStudioMcp || !!v);
        return {
          ...C,
          linkState: L ? P ? "linked_ready" : "needs_mcp_setup" : C.signals.hasVideoStudioMcp || C.signals.installedOvsSkills.length > 0 || C.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...C.signals,
            hasVideoStudioMcp: P,
            explicitProjectBinding: L
          }
        };
      })
    ), Ce(null), de("success"), ae(
      l === "bind" ? `已将「${b}」加入当前工程协作绑定。` : `已将「${b}」移出当前工程协作绑定。`
    );
  }, Mo = () => {
    const s = Q.filter(
      (I) => I.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const l = s.filter((I) => I.linkState !== "unrelated_hidden"), v = s.filter((I) => I.linkState === "unrelated_hidden"), y = (I) => ({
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
    return l.length > 0 && b.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: l.map(y)
    }), v.length > 0 && b.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: v.map(y)
    }), b;
  }, Bo = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      ro(!0), re(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ve),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, l]) => {
        Ct(s), no(
          l.length > 0 ? l : Mo()
        );
      }).catch((s) => {
        re(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        ro(!1);
      });
      return;
    }
    S || no(Mo());
  }, Nt = (s) => {
    Ps(s), re(null), ne(null), io(!0), Bo();
  }, ui = (s) => {
    if (re(null), e?.importOrcaGroupToProject) {
      we(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: K
      }).then((P) => {
        ot(P), xt(P.groupName), ue("success"), ne(
          P.messageZh ?? `已成功接入并绑定团队「${P.groupName}」。`
        ), P.defaultResponderBotId && p.setDefaultResponderBotId(P.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: P.linkedBotIds
        }), De();
      }).catch((P) => {
        re(
          P instanceof Error ? P.message : "接入团队失败"
        );
      }).finally(() => {
        we(!1);
      });
      return;
    }
    const l = ao.find((P) => P.groupId === s.groupId), v = [
      ...l?.members ?? [],
      ...Q.filter((P) => P.origin === "orca_real_bot").map((P) => ({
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
      }))
    ], y = new Map(v.map((P) => [P.botId, P])), b = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((P) => y.get(P)).filter((P) => !!P) : l?.members ?? [];
    if (b.length === 0) {
      re("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const I = b.find((P) => P.botId === s.defaultResponderBotId) ?? b[0], C = s.groupName ?? l?.name ?? "Orca 协作群", L = b.map((P) => P.displayName);
    xt(C), I && p.setDefaultResponderBotId(I.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: b.map((P) => P.botId)
    }), ot({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ve,
      groupName: C,
      linkedBotIds: b.map((P) => P.botId),
      defaultResponderBotId: I?.botId ?? null,
      memberStatuses: b.map((P, G) => ({
        roleKey: `group-member-${G + 1}`,
        requestedName: P.displayName,
        displayName: P.displayName,
        botId: P.botId,
        state: P.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: P.botId === I?.botId,
        hasVideoStudioMcp: P.hasVideoStudioMcp
      })),
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Zo(
          C,
          L,
          K
        )
      } : {},
      messageZh: `已接入团队「${C}」（共 ${b.length} 位成员：${L.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    }), ue("success"), ne(
      `已接入团队「${C}」（共 ${b.length} 位成员：${L.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    );
  }, Eo = async (s) => {
    ot(s), Ct(s.modeUsed), xt(s.groupName);
    const l = s.linkedBotIds.length, v = s.memberStatuses.length > 0 && l === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || v) {
      Pt(!1), ue("success"), ne(
        s.messageZh ?? `团队「${s.groupName}」全部 ${l} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && De();
      return;
    }
    const y = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (y ? await Oe(y) : !1) ? (Pt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ue("info"), ne(
      s.targetHintZh ?? s.messageZh ?? pt
    )) : (ue("warning"), ne(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ue("info"), ne(
      s.targetHintZh ?? s.messageZh ?? pt
    ))) : (Pt(!0), ue("warning"), ne(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && De();
  }, pi = (s) => {
    if (re(null), e?.provisionTeamFromTemplate) {
      we(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: K
      }).then((G) => Eo(G)).catch((G) => {
        re(
          G instanceof Error ? G.message : "生成建队指令失败"
        );
      }).finally(() => {
        we(!1);
      });
      return;
    }
    const l = ua(s.templateId);
    if (!l) return;
    const v = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? l.members.filter((G) => s.selectedRoleKeys.includes(G.roleKey)) : l.members, y = s.groupName?.trim() || l.defaultGroupName, b = v.map((G, X) => {
      const H = s.memberNameOverrides?.[G.roleKey]?.trim() || G.defaultName;
      return {
        roleKey: G.roleKey,
        requestedName: H,
        displayName: H,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? G.roleKey === s.defaultLeadRoleKey : X === 0,
        hasVideoStudioMcp: !1
      };
    }), I = v.map((G, X) => ({
      name: s.memberNameOverrides?.[G.roleKey]?.trim() || G.defaultName,
      purpose: G.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? G.roleKey === s.defaultLeadRoleKey : X === 0
    })), C = pa({
      groupName: y,
      members: I,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), L = I.map(
      (G) => ha({
        name: G.name,
        purpose: G.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), P = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: C,
      targetHintZh: pt,
      offerCommands: L,
      modeUsed: ve,
      groupName: y,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: b,
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Zo(
          y,
          b.map((G) => G.displayName),
          K
        )
      } : {},
      messageZh: pt
    };
    Eo(P);
  }, hi = (s) => {
    if (re(null), e?.refreshTemplateProvisioningStatus) {
      we(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: K
      }).then((l) => {
        ot(l), Ct(l.modeUsed);
        const v = l.memberStatuses.filter(
          (y) => y.state === "ready_linked"
        ).length;
        ue(v > 0 ? "success" : "info"), ne(
          l.messageZh ?? `已刷新：当前已就绪 ${v} / ${l.memberStatuses.length}。`
        ), l.linkedBotIds.length > 0 && De();
      }).catch((l) => {
        re(
          l instanceof Error ? l.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        we(!1);
      });
      return;
    }
    ue("info"), ne(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, mi = (s, l) => {
    const v = async (y) => {
      if (!y.ok) {
        Ce(y.botPromptText || null), de("error"), ae(y.messageZh);
        return;
      }
      if (y.cardPoppedInOrca === !0) {
        Rt(!1), Ce(null), de("success"), ae(y.messageZh);
        return;
      }
      if (Ce(y.botPromptText), !await Oe(y.botPromptText)) {
        Rt(!0), de("warning"), ae(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Rt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        de("warning"), ae(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      de("info"), ae(y.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: l }).then((y) => v(y)).catch((y) => {
        Ce(null), de("error"), ae(
          y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const y = la({ name: s, purpose: l }), b = da(s);
      v({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: y,
        targetHintZh: b,
        messageZh: b
      });
    } catch (y) {
      Ce(null), de("error"), ae(
        y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Ao = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Y.map((v) => v.botId)
    }), it(
      (v) => v.map((y) => ({ ...y, isDefaultLead: y.botId === s }))
    );
    const l = Q.find((v) => v.botId === s);
    U(
      `已将「${l?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, $t = async (s) => {
    let l = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        l = (await e.continueInOrca({
          projectPath: K ?? M.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const v = await e.openOrcaApp();
        l = v.ok ? "已打开 Orca 桌面端。" : v.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (v) {
      l = `无法打开 Orca：${v instanceof Error ? v.message : String(v)}`;
    }
    return Ds(l), l;
  }, wo = async (s, l) => {
    const v = be.current, y = () => be.current === v && p.isCurrentChatSession(M.id, D.projectChatEpoch);
    if (!y()) return;
    uo(({ [s]: I, ...C }) => C);
    let b;
    try {
      const I = M.tracks.flatMap((L) => L.clips), C = await e?.sendRoomMessage?.({
        ...l,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: M.name.slice(0, 256),
          width: M.settings.width,
          height: M.settings.height,
          fps: M.settings.fps,
          clipCount: I.length,
          durationSec: I.reduce((L, P) => Math.max(
            L,
            Ue(P.timelineStart) + Ue(P.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Be ?? void 0,
          liveProject: M
        }
      });
      if (!y()) return;
      if (C?.dispatchedTargets?.length) {
        const L = Date.now() + 6e5;
        for (const P of C.dispatchedTargets)
          v.set(`msg_orca_${P.turnTag}`, { target: P, expiresAt: L, failures: 0, blocked: !1 });
        p.appendCollaborationMessages(C.dispatchedTargets.map((P) => ({
          messageId: `msg_orca_${P.turnTag}`,
          senderType: "bot",
          senderId: P.botId,
          senderName: P.botName,
          content: `已发送给「${P.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [P.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: P.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: P.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: P.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), Q, !1), st.current(500);
      }
      C?.failedTargets?.length ? b = { error: C.error || C.messageZh, botIds: C.failedTargets.map(({ botId: L }) => L) } : !C?.ok || !C.messageId ? b = { error: C?.error ?? C?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : C.dispatchedTargets?.length || (b = { messageId: C.messageId });
    } catch (I) {
      b = { error: I instanceof Error ? I.message : String(I), botIds: l.explicitMentions };
    }
    if (b && y()) {
      const I = b;
      uo((C) => ({ ...C, [s]: I }));
    }
  }, No = async (s) => {
    q(null);
    const l = ls(s.content);
    if (l === "/handoff-orca") {
      await $t();
      return;
    }
    if (!Qt(l) && Y.length > 0) {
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
      }], Q, !1), await wo(y, s);
      return;
    }
    const v = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Je(Be)
    );
    if (!v.ok) {
      q(v.messageZh);
      return;
    }
    Qt(l) && U(v.summaryZh), v.linkedPatchId && pe(v.linkedPatchId);
  }, Dt = () => {
    if (!e?.probeOrcaHost) {
      xe(Kt);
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
  }, gi = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Dt();
    });
  }, Ot = async () => {
    const s = K ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const l = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return l.ok && l.filePath ? (Te(l.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: l.filePath,
        liveSyncPhase: "watching"
      }), $e(`已绑定 Live Sync：${l.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(l.filePath).then((v) => {
        p.setGitHubBinding(v);
      }).catch(() => {
      }), l.filePath) : null;
    }
    return s;
  }, fi = async () => {
    rt(!0), _e(null);
    try {
      const s = await Ot();
      if (!s)
        return _e(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const l = s.split(/[/\\]/).pop() ?? s;
      return _e(
        `已保存到独立工程目录（${l}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return _e(yt(s)), null;
    } finally {
      rt(!1);
    }
  }, $o = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), Te(s.filePath), $e(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((l) => {
        p.setGitHubBinding(l);
      }));
    });
  }, Do = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, K, s).then((l) => {
      l.ok && l.filePath && (l.filePath !== K && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: l.filePath, liveSyncPhase: "watching" }), Te(l.filePath), $e(`已保存：${l.filePath.split(/[/\\]/).pop()}`));
    });
  }, vi = (s) => {
    ko(!0), q(null), p.runFourBotDemoPipeline({ templateId: s }).then((l) => {
      const v = (/* @__PURE__ */ new Date()).toISOString(), y = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: se["director-bot"].displayNameZh,
        content: l.messageZh,
        mentions: [],
        routedToBotIds: [...l.activeBotRoles],
        sourceCarrier: o,
        ...l.patchIds[0] ? { linkedProposalId: l.patchIds[0] } : {},
        createdAtIso: v
      };
      p.appendCollaborationMessages([y], Q), U(
        `${l.messageZh}（耗时 ${(l.elapsedMs / 1e3).toFixed(2)}s）`
      ), l.patchIds[0] && pe(l.patchIds[0]);
    }).finally(() => {
      ko(!1);
    });
  }, bi = (s, l) => {
    rt(!0), _e(null), Gn({
      action: s,
      options: l,
      store: p,
      hostAdapter: e,
      boundProjectPath: K,
      bindProject: Ot
    }).then((v) => {
      _e(v.statusMessage);
    }).catch((v) => {
      _e(yt(v));
    }).finally(() => {
      rt(!1);
    });
  }, Oo = (s) => {
    q(null);
    const l = p.acceptBotPatch(s);
    if (!l.ok) {
      q(l.error ?? "采纳提案失败");
      return;
    }
    Pe === s && pe(null), U("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Qe = (s, l, v) => {
    if (q(null), l.actionType === "apply_conflict_candidate" && s.conflictId) {
      const y = typeof l.payload?.candidateId == "string" ? l.payload.candidateId : void 0, b = p.resolveConflict({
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
    if (l.actionType === "approve_plan" || l.actionType === "downgrade_local" || l.actionType === "raise_cap" || l.actionType === "cancel") {
      const y = typeof l.payload?.timelineProposalId == "string" ? l.payload.timelineProposalId : null;
      if (y) {
        if (l.actionType === "cancel")
          p.rejectTimelineEditProposal(y), U("已取消本次时间线提案，原镜头保持不变。");
        else if (l.actionType === "approve_plan") {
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
        const I = typeof l.payload?.runCostCapUsd == "number" ? l.payload.runCostCapUsd : void 0, C = p.approveExecutionPlan({
          plan: b,
          action: l.actionType,
          ...v ? { stepOverrides: v } : {},
          ...I !== void 0 ? { raisedRunCostCapUsd: I } : {}
        });
        if (!C.ok) {
          q(C.messageZh);
          return;
        }
        if (C.cancelled) {
          U(C.messageZh);
          return;
        }
        ii();
        return;
      }
      if (l.payload?.redoBots) {
        p.dismissNeedsMeCard(s.decisionId), U("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      p.dismissNeedsMeCard(s.decisionId), U("已按你的选择处理待决策项。");
    }
  }, Lo = (s, l) => {
    const v = l.trim();
    if (!v) return;
    if (v.includes("本地") || v.includes("免费") || v.includes("0")) {
      const b = s.options.find((I) => I.actionType === "downgrade_local");
      if (b) {
        Qe(s, b);
        return;
      }
    }
    if (v.includes("取消") || v.includes("停止") || v.includes("保留")) {
      const b = s.options.find((I) => I.actionType === "cancel");
      if (b) {
        Qe(s, b);
        return;
      }
    }
    const y = s.options.find((b) => b.recommended) ?? s.options[0];
    y && (Qe(s, y), U(`已收到自由回复「${v}」，按推荐路径继续执行。`));
  }, jo = (s) => {
    const l = p.rollbackConflictResolution({
      auditId: s,
      expectedRevision: p.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!l.ok) {
      q(l.messageZh);
      return;
    }
    q(null), U(
      `已一键撤销合并（耗时 ${l.elapsedMs}ms），原有时间线与 ${l.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, yi = async (s, l) => {
    let v = l?.overlayAssets;
    if (s === "local-render" && !v && e?.captureOverlayAssets) {
      const b = p.getSnapshot().project, I = p.exportProvider.createDefaultLocalRenderSpec(b, l?.localRender);
      v = await e.captureOverlayAssets(b, I, {
        outputDir: l?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...l, overlayAssets: v });
    const y = p.getSnapshot().lastExportPreview;
    if (e && y) {
      const b = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${y.fileName}.txt` : y.fileName,
        mimeType: y.mimeType,
        ...b ? { bytes: b.encode(y.content) } : {}
      });
    }
  }, Oe = async (s) => {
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
      className: `workbench-root aio-workbench-root ${E.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: x.layoutStyle,
      "data-theme": ie,
      "data-locale": j,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(E.embedBotChat),
      "data-resizing": String(x.isResizing),
      "data-expanded-zone": x.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ W.jsx(
          tn,
          {
            projectName: M.name,
            locale: j,
            carrierMode: o,
            linkedGroupLabel: co ?? (Y.length > 0 ? `Orca 协作群 · ${Y.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: ci?.displayName ?? null,
            splitCompareOpen: ce,
            pluginProposalsOpen: tt,
            orcaConnection: M.orcaConnection,
            orcaHostProbe: Ke,
            activeBotCount: ri,
            pendingProposalCount: We.length,
            pendingNeedsMeCount: Me.length,
            githubBinding: M.githubBinding,
            orcaPopoverOpen: _,
            githubPopoverOpen: Se,
            systemPopoverOpen: et,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              He(!1), Ze(!1), V((s) => !s);
            },
            onToggleGitHubPopover: () => {
              He(!1), Ze(!1), Ge((s) => !s);
            },
            onToggleSplitCompare: () => oe((s) => !s),
            onTogglePluginProposals: () => {
              He(!1), Ze((s) => !s);
            },
            onOpenExportModal: () => {
              Hs("otio"), ho(!0);
            },
            onToggleLocale: () => J((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              V(!1), Ge(!1), Ze(!1), He((s) => !s);
            }
          }
        ),
        !E.embedBotChat && /* @__PURE__ */ W.jsx(
          on,
          {
            open: tt,
            locale: j,
            pendingPatches: We,
            pendingNeedsMeCards: Me,
            activeExecutionPlan: D.activeExecutionPlan,
            conflictSessions: Ro,
            autoApprovePolicy: M.autoApprovePolicy,
            conflictAuditLog: xo,
            rolledBackAuditIds: M.rolledBackAuditIds ?? [],
            activeComparePatchId: ce ? wt?.patchId ?? null : null,
            activeCompareCandidateId: ce ? ze?.candidateId ?? null : null,
            onClose: () => Ze(!1),
            onAcceptPatch: Oo,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), Pe === s && pe(null);
            },
            onToggleComparePatch: (s) => {
              Re(null), ce && Pe === s ? oe(!1) : (pe(s), oe(!0));
            },
            onSelectNeedsMeOption: Qe,
            onFreeformNeedsMeReply: Lo,
            onToggleSplitCompareCandidate: (s, l) => {
              ce && ze?.candidateId === s ? (oe(!1), Re(null)) : (pe(null), Re({ candidateId: s, patch: l }), oe(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: jo
          }
        ),
        /* @__PURE__ */ W.jsx(
          sn,
          {
            open: _,
            locale: j,
            projectName: M.name,
            orcaHostProbe: Ke,
            orcaConnection: M.orcaConnection,
            discoveredBots: Q,
            boundProjectPath: K,
            probing: Io,
            onClose: () => V(!1),
            onRecheckHost: Dt,
            onOpenOrcaApp: $t,
            onImportTeam: () => {
              V(!1), Nt("import-group");
            },
            onBindAndWatchProject: Ot,
            onCopyText: Oe
          }
        ),
        /* @__PURE__ */ W.jsx(
          an,
          {
            open: Se,
            locale: j,
            githubBinding: M.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(K) ? null : K,
            busy: ei,
            statusMessage: ti,
            onClose: () => Ge(!1),
            onBindProject: e?.bindAndWatchProjectFile ? fi : void 0,
            onRunAction: bi
          }
        ),
        /* @__PURE__ */ W.jsx(
          nn,
          {
            open: et,
            locale: j,
            revision: M.revision,
            invariantsValid: D.invariants.valid,
            boundProjectPath: K,
            diagnostics: Js,
            statusNote: Ys,
            onClose: () => He(!1),
            onOpenProjectFile: e?.openProjectFile ? $o : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                nt(!1), yo(void 0), Bt({}), oe(!1), U(null), q(null), Te(s.orcaConnection?.boundProjectPath ?? null), $e("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                $e(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Do() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Do(!0) : void 0,
            onOpenModelSettings: () => at(!0)
          }
        ),
        /* @__PURE__ */ W.jsxs(
          "div",
          {
            className: `aio-main-stage ${E.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              E.embedBotChat && /* @__PURE__ */ W.jsx(
                rn,
                {
                  canUndoChatActions: (s) => p.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    p.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    p.adoptChatActions(s, e?.importActionLocalMedia);
                  },
                  locale: j,
                  demoBusy: Ws,
                  demoStatusMessage: qs,
                  pendingPatches: We,
                  takeProposals: D.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: ce ? wt?.patchId ?? null : null,
                  activeCompareCandidateId: ce ? ze?.candidateId ?? null : null,
                  guardrailMessage: Qs,
                  permissionMode: M.permissionMode,
                  budgetGuard: M.budgetGuard,
                  costLedger: M.costLedger,
                  activeExecutionPlan: D.activeExecutionPlan,
                  pendingNeedsMeCards: Me,
                  conflictSessions: Ro,
                  autoApprovePolicy: M.autoApprovePolicy,
                  conflictAuditLog: xo,
                  rolledBackAuditIds: M.rolledBackAuditIds,
                  roomTitle: co,
                  roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ke?.runtimeReachable,
                  discoveredBots: Q,
                  defaultResponderBotId: Be,
                  roomMessages: _o.messages,
                  harnessManifest: li,
                  continueInOrcaNote: $s,
                  orcaDispatchFeedback: lo,
                  queuedFollowUps: Os,
                  nativeFollowUp: Y.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Ao,
                  onOpenManageBotsDrawer: () => so(!0),
                  onOpenImportOrcaGroupWizard: () => Nt("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Nt("create-template"),
                  onContinueInOrca: $t,
                  canRetryOrcaReply: (s) => !!be.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const l = be.current.get(s);
                    l?.blocked && (l.blocked = !1, l.failures = 0, l.expiresAt = Date.now() + 2 * 6e4, p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: `正在重新获取「${l.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), st.current(0));
                  },
                  onRetryOrcaDispatch: (s) => {
                    const l = lo[s.messageId];
                    l && "error" in l && wo(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: l.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: No,
                  onInterruptTurn: (s) => {
                    const l = be.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !l }), U(l ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Ls((l) => [...l, s]), U(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: vi,
                  onSendInstruction: (s) => void No({ content: s }),
                  onAcceptPatch: Oo,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), Pe === s && pe(null);
                  },
                  onToggleComparePatch: (s) => {
                    Re(null), ce && Pe === s ? oe(!1) : (pe(s), oe(!0));
                  },
                  onPromoteTakeProposal: (s, l) => {
                    p.promoteTake(s, l);
                  },
                  onChangePermissionMode: (s) => {
                    p.setExecutionPermissionMode(s), U(
                      s === "ask_before_generating" ? "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。" : "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    );
                  },
                  onUpdateBudgetCap: (s, l) => {
                    const v = M.budgetGuard?.cycleCostCapUsd ?? 20, y = Math.max(v, l);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: l,
                      cycleCostCapUsd: y
                    }), U(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${l.toFixed(2)} / 周期上限 $${y.toFixed(2)}。`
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
                  onSelectNeedsMeOption: Qe,
                  onFreeformNeedsMeReply: Lo,
                  onToggleSplitCompareCandidate: (s, l) => {
                    ce && ze?.candidateId === s ? (oe(!1), Re(null)) : (pe(null), Re({ candidateId: s, patch: l }), oe(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: jo,
                  shotRoutingPreview: Fs,
                  onOpenModelSettings: () => at(!0),
                  onTriggerShotRoutingPreview: () => {
                    q(null);
                    const s = p.previewShotModelRouting(!0);
                    Us(s);
                    const l = s.filter(
                      (y) => y.chosenChannel === "local_motion_graphic_ae"
                    ).length, v = s.reduce(
                      (y, b) => y + b.estimatedCostUsd,
                      0
                    );
                    U(
                      `智能选模完成：${l} 个镜头使用本地动效 $0.00，${s.length - l} 个镜头选用已勾选的 fal 模型（预估 $${v.toFixed(2)}）。${s.some((y) => y.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              E.embedBotChat && x.expandedZone === "none" && /* @__PURE__ */ W.jsx(
                Zt,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: j === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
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
                cn,
                {
                  locale: j,
                  embedBotChat: E.embedBotChat,
                  project: M,
                  activeClip: oi,
                  auditioning: !!Et,
                  activeGraph: So,
                  playbackUrls: Ks,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: K,
                  luts: M.luts,
                  playhead: M.playhead,
                  isPlaying: _t,
                  canUndo: D.canUndo,
                  canRedo: D.canRedo,
                  cursorsHidden: mo,
                  splitCompareOpen: ce,
                  splitPositionPct: Vs,
                  comparePatch: wt,
                  isExpanded: x.expandedZone === "preview",
                  onToggleExpand: x.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Co(s) : void 0,
                  onOpenProject: e?.openProjectFile ? $o : void 0,
                  onGenerateFirstShot: () => {
                    x.restoreExpandedZone(), fe(!0), Ae((s) => s + 1);
                  },
                  onTogglePlay: () => nt((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Zs((s) => !s),
                  onToggleSplitCompare: () => oe((s) => !s),
                  onChangeSplitPosition: zs
                }
              ),
              ge && x.expandedZone === "none" && /* @__PURE__ */ W.jsx(
                Zt,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: j === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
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
                ln,
                {
                  generationCard: /* @__PURE__ */ W.jsx(
                    dn,
                    {
                      project: M,
                      clip: ke,
                      focusPrompt: Ie,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Mt,
                      quote: e?.falQuote,
                      run: si,
                      adopt: (s) => {
                        const l = p.adoptFalTake(s);
                        return l && nt(!1), l;
                      },
                      audition: (s, l) => {
                        nt(!1), yo({ clipId: s, takeId: l }), p.selectClip(s);
                        const v = Xe(p.getSnapshot().project);
                        v && p.scrubPlayhead(v.timelineStart);
                      },
                      openSettings: () => at(!0)
                    }
                  ),
                  locale: j,
                  connectedMemberCount: Y.filter((s) => !s.paused).length,
                  open: ge,
                  project: M,
                  activeClip: ke,
                  activeGraph: So,
                  luts: M.luts,
                  onToggleOpen: () => fe((s) => !s),
                  onUpdateColorGrade: (s, l, v) => p.updateColorGrade(s, l, v),
                  onUpdateLut3d: (s, l, v, y) => p.updateLut3d(s, l, v, y),
                  onUpdateAudioMix: (s, l, v) => {
                    const y = M.tracks.filter((b) => b.kind === "audio").map((b) => b.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: l,
                        attenuationDb: v,
                        bgmTrackIds: y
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
                  manimProbe: ws,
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
        x.expandedZone === "none" && /* @__PURE__ */ W.jsx(
          Zt,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: j === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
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
          un,
          {
            onImportMedia: e?.importMediaFiles ? () => void Co() : void 0,
            importingMedia: fo,
            locale: j,
            project: M,
            tracks: M.tracks,
            playhead: M.playhead,
            selectedClipId: M.selectedClipId ?? null,
            botPresence: qe,
            botActions: ai,
            canUndo: D.canUndo,
            canRedo: D.canRedo,
            lastTimelineError: D.lastTimelineError,
            nowMs: At,
            trackDensity: x.trackDensity,
            onChangeTrackDensity: x.setTrackDensity,
            isExpanded: x.expandedZone === "timeline",
            onToggleExpand: x.toggleExpandTimeline,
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
          pn,
          {
            presence: qe,
            containerRef: $,
            hidden: mo,
            nowMs: At
          }
        ),
        /* @__PURE__ */ W.jsx(
          hn,
          {
            hostAdapter: e,
            project: M,
            open: Tt,
            initialFormat: Gs,
            manifests: M.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => ho(!1),
            onPlanExport: yi
          }
        ),
        /* @__PURE__ */ W.jsx(
          mn,
          {
            open: Ve,
            locale: j,
            modelPoolConfig: M.modelPoolConfig,
            budgetGuard: M.budgetGuard,
            costLedger: M.costLedger,
            cycleSpentUsd: M.cycleSpentUsd,
            onClose: () => at(!1),
            onUpdateModelPool: (s) => {
              const l = p.updateModelPoolConfig(s);
              U(
                `已更新模型池配置：共勾选 ${l.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const l = p.updateBudgetGuard(s);
              U(
                `已保存三档额度上限：单次 $${l.runCostCapUsd.toFixed(2)} / 工程 $${l.projectCostCapUsd.toFixed(2)} / 周期 $${l.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Oe,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret
          }
        ),
        E.embedBotChat && /* @__PURE__ */ W.jsx(
          gn,
          {
            open: It,
            locale: j,
            discoveredBots: Q,
            defaultResponderBotId: Be,
            probeDurationMs: js,
            refreshing: Io,
            statusMessage: ks,
            statusTone: Is,
            handoffPromptText: Ss,
            autoExpandPrompt: Es,
            onClose: () => so(!1),
            onRefresh: De,
            onAuthorizeBot: di,
            onSetDefaultLead: Ao,
            onProposeNewBot: mi,
            onCopyPrompt: Oe
          }
        ),
        E.embedBotChat && /* @__PURE__ */ W.jsx(
          fn,
          {
            open: St,
            initialTab: Cs,
            locale: j,
            provisioningMode: ve,
            existingGroups: ao,
            discoveredBots: Q,
            loadingGroups: Rs,
            busy: xs,
            provisioningResult: Ts,
            statusMessage: _s,
            statusTone: Ms,
            errorMessage: As,
            autoExpandPrompt: Bs,
            onClose: () => io(!1),
            onRefreshGroups: Bo,
            onImportGroup: ui,
            onProvisionTemplate: pi,
            onRefreshTemplateStatus: hi,
            onCopyGuidedSetup: Oe,
            onOpenOrcaApp: gi
          }
        )
      ]
    }
  );
}
const Kn = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "48db6addaa65e69af57f9b2125ba73499c8cba0e",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: ga
});
function Wn(g, e) {
  const o = ki.createRoot(g);
  return o.render(Fo.createElement(ss, e)), {
    rerender(t) {
      o.render(Fo.createElement(ss, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Jn as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Xn as ActiveStudioSessionPointerSchema,
  Yn as BANNED_TEAM_JARGON_TOKENS,
  se as BOT_ROLE_DEFAULTS,
  er as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Oi as BotActionEventSchema,
  tr as BotDrivenParameterPatchSchema,
  Di as BotPresenceStateSchema,
  or as CLIP_TRANSITION_PRESET_IDS,
  jr as COMMERCIAL_MOTION_TEMPLATES,
  Fr as COMMERCIAL_MOTION_TEMPLATE_IDS,
  sr as ClipTransitionPresetIdSchema,
  rs as ClipTransitionSchema,
  ir as CollaborationRoomStateSchema,
  hs as CommercialMotionBaseParamsSchema,
  ps as CommercialMotionTemplateIdSchema,
  ar as DEFAULT_FAL_MODEL_CATALOG,
  qt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  nr as DEFAULT_POSTPROCESSING_STACK,
  ji as GitHubBindingStateSchema,
  rr as GitHubBotActionRequestSchema,
  cr as MATH_EXPLAINER_TEMPLATES,
  lr as MATH_EXPLAINER_TEMPLATE_IDS,
  dr as MIT_GL_TRANSITION_MANIFEST,
  Ur as MOTION_3D_PRESETS,
  ur as MOTION_3D_PRESET_IDS,
  Ei as MathExplainerSceneSchema,
  Si as Motion3DPresetIdSchema,
  as as Motion3DSceneSchema,
  pn as MultiBotCursorLayer,
  pr as NeedsMeDecisionCardSchema,
  ra as ORCA_PLUGIN_INSTALL_COMMAND,
  ga as OVS_CORE_SCHEMA_VERSION,
  hr as OrcaBotServerInfoSchema,
  mr as OrcaHostProbeResultSchema,
  gr as OrcaHostProbeResultV2Schema,
  fr as PRESET_VIDEO_TEAM_TEMPLATES,
  Gr as PROGRAMMATIC_MOTION_TEMPLATES,
  vr as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  br as PluginSidebarCockpitStateSchema,
  yr as PostprocessingStackSchema,
  wi as ProgrammaticMotionParamsSchema,
  kr as ProgrammaticMotionSceneSchema,
  Ai as ProgrammaticMotionTemplateIdSchema,
  Ee as ProjectDocumentSchema,
  Ir as ProposeNewStudioBotResultSchema,
  Sr as StudioBotCapabilityRecordSchema,
  Cr as StudioCarrierModeSchema,
  Pr as StudioHostCapabilitiesSchema,
  pt as TEAM_CREATION_HANDOFF_HINT_ZH,
  Rr as TeamProvisioningError,
  xr as TeamProvisioningResultSchema,
  Kn as VENDOR_PROVENANCE,
  ss as WorkbenchApp,
  Un as WorkbenchStore,
  $i as applyConfirmedBotPatchToProject,
  Hi as applyTimelineEditProposalInProject,
  Tr as assertSafeCliBotRef,
  Zo as buildGuidedGroupSetupPayload,
  _r as buildMultiBotCollabPrompt,
  ha as buildSanitizedOfferCommand,
  la as buildSingleBotCreationPromptZh,
  da as buildSingleBotCreationTargetHintZh,
  pa as buildTeamCreationBotPromptZh,
  Mr as classifyStudioBotLinkState,
  Je as createBuiltinLocalPerspectiveBots,
  je as createDefaultCollaborationRoomState,
  ca as createDefaultHarnessManifest,
  Br as createDefaultPostprocessingStack,
  Er as createInitialProject,
  F as createRationalTime,
  na as createStudioHostCapabilities,
  te as createTimeRange,
  Ni as fromBridgeV1ApplyBotPatch,
  Ar as fromBridgeV1GitHubSyncAction,
  wr as getMitTransitionManifestEntry,
  Ba as getMotion3DPreset,
  Za as getProgrammaticMotionTemplate,
  Ui as inspectTimelineForProject,
  en as isBotPresenceActive,
  Hr as listCommercialMotionTemplates,
  Nr as listMitTransitionPresets,
  Zr as listMotion3DPresets,
  Vr as listProgrammaticMotionTemplates,
  Wn as mountWorkbenchUi,
  Gi as proposeTimelineEditInProject,
  Kr as resolveActiveClipTransitionAtPlayhead,
  Wr as resolveClipCommercialMotion,
  ia as routeRoomMessage,
  $r as sanitizeSafeCliBotRef,
  Dr as searchOfflineFalModels,
  Wi as selectModelForShot,
  Or as toBridgeV1Snapshot,
  Ft as validateProjectInvariants
};
