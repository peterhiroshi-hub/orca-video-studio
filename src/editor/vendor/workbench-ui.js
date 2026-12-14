/* Bundled offline from IcestoneTech/video-studio-core@30de15c1d2111a61b8717701b60e622a391baa54 (@ovs/workbench-ui) */
import { r as x, j as W, c as Mi, R as zo } from "./react-vendor.js";
import { aA as Jt, J as so, h as te, U as it, S as Bi, E as He, aB as Ei, M as ds, i as G, aC as us, aD as ps, v as Ae, aE as Ie, u as hs, x as Ai, aF as wi, createBlankStudioProject as Ni, ProjectDocumentSchema as Fe, n as $i, o as Di, aG as Oi, aH as ji, aI as Li, MathExplainerSceneSchema as Fi, e as Gi, d as Ui, aJ as Hi, a5 as ie, ah as Zi, aK as Vi, aL as zi, aM as Ki, aN as Wi, a as qi, aO as Qi, aP as Ji, aQ as Xi, aR as Yi, aa as Ko, ay as ea, ae as ta, aS as oa, au as Xt, aT as sa, aU as ia, a9 as aa, aV as na, aW as Wo, aX as ra, aY as Ht, aZ as ca, a_ as la, a$ as da, b0 as ua, ac as Ue, b1 as et, b2 as pa, parseOvsActionsFromReply as ha, b3 as ms, routeRoomMessage as ma, af as ga, orcaHistoryFingerprint as fa, b4 as Yt, b5 as va, ab as qo, aj as ba, ad as ya, b6 as ka, b7 as Ia, b8 as Sa, b9 as Ca, ba as Pa, bb as Qo, at as Ra, bc as ft, O as xa } from "./core-schema.js";
import { bd as rr, be as cr, bf as lr, bg as dr, bh as ur, _ as pr, bi as hr, bj as mr, ap as gr, bk as fr, bl as vr, MATH_EXPLAINER_TEMPLATES as br, MATH_EXPLAINER_TEMPLATE_IDS as yr, D as kr, bm as Ir, bn as Sr, bo as Cr, bp as Pr, bq as Rr, az as xr, br as Tr, bs as _r, c as Mr, bt as Br, bu as Er, bv as Ar, bw as wr, bx as Nr, by as $r, bz as Dr, bA as Or, ak as jr, bB as Lr, bC as Fr, createInitialProject as Gr, bD as Ur, I as Hr, bE as Zr, bF as Vr, ao as zr, a1 as Kr } from "./core-schema.js";
import { D as Ta, q as _a, s as Ma, v as Ba, t as Ea, u as Aa, w as wa, x as Na, y as $a, A as Da, B as Oa, z as ja, E as La, F as Fa, G as gs, H as St, I as eo, J as fs, K as yt, m as Ga, d as vs, f as bs, g as ys, T as Ge, L as ks, O as Ua, Q as Jo, R as Xo, S as Ha, U as kt, V as Yo, X as es, Y as ts, Z as os, _ as Za, $ as Va, a0 as za, a1 as Ka, a2 as Wa, a3 as qa, a4 as Qa, a5 as Zt, a6 as Ja, a7 as Xa, a8 as Ya, a9 as en, n as tn } from "./ovs-engines.js";
import { o as qr, aa as Qr, M as Jr, P as Xr, ab as Yr, ac as ec, ad as tc } from "./ovs-engines.js";
import { r as on, p as sn, b as to, g as an, I as nn, W as Is, B as Vt, D as vt, s as ss, f as ot, c as rn, a as cn, e as ln, u as dn, d as un, i as pn, A as hn, P as mn, O as gn, G as fn, S as vn, h as bn, j as zt, k as yn, l as kn, F as In, m as Sn, M as Cn, E as Pn, n as Rn, o as xn, T as Tn, q as It } from "./workbench-components.js";
import { t as sc, v as ic } from "./workbench-components.js";
const is = "ovs.webgpu-compositor", as = "ovs.export-interop", ns = Ta.id, io = {
  serializeProjectToOtio: wa,
  validateOtioDocument: Aa,
  exportProjectToFcpxml: Ea,
  validateFcpxmlDocument: Ba,
  createDefaultLocalRenderSpec: Ma,
  planFfmpegRender: _a
}, _n = [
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
function rs(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), a = _n.filter(
    (d) => e.some(
      (g) => !g.isMock && g.capabilities.includes(d)
    )
  ), i = o.length, n = i > 0 ? "external_enhanced" : "builtin_ready", r = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Fa;
  return {
    mode: n,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: r,
    notice: c,
    coveredCapabilities: a
  };
}
function Mn() {
  return {
    manifest: {
      id: is,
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
      const m = Date.now(), e = await sn(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: is,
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
      return on(m);
    }
  };
}
function Bn(m = io) {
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
      return to(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function En(m = {}, e = {}) {
  const o = e.exportProvider ?? io, t = new Na(m);
  return t.register(Mn()), t.register(Bn(o)), $a(t, e.aiProviders), t.register(new Da(e.aeBridge)), t.register(new Oa()), t.register(new ja()), t.register(La()), t;
}
function An(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new gs(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function wn(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new gs(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Nn(m, e) {
  return JSON.stringify([m, e]);
}
function Ss(m) {
  return m?.status === "proposed" && m.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
class $n {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const n = i.turnTrace?.actionExecution;
      return n && Ss(n) ? [n.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      a.get(i) !== "settled" && a.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Dn(m, e) {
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
function Kt(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function cs(m, e, o) {
  return ps.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function Cs(m, e) {
  const o = (r) => so(r, e), t = (r, c) => {
    const d = Math.round((He(r) + He(c)) * e);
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
function On(m, { action: e, media: o }, t) {
  const a = m.settings.fps, i = (f) => G(f, a), n = (f) => Math.round(He(f) * a), r = (f, C, E = 0) => f ?? (C === void 0 ? E : Math.round(C * a)), c = (f, C) => {
    const E = C ? m.tracks.find((w) => w.id === C) : m.tracks.find((w) => w.kind === f);
    if (E && (!C || E.kind === f)) return { track: E, project: m };
    if (C) throw new Error("目标轨道不存在或类型不符。");
    const A = us.parse({ kind: f, id: `${t}_track`, name: f === "subtitle" ? "S1 字幕" : f });
    return { track: A, project: { ...m, tracks: [...m.tracks, A] } };
  };
  if (e.type === "set_project_meta") {
    const { title: f, width: C = m.settings.width, height: E = m.settings.height, fps: A = a } = e, w = A === a ? m : Cs(m, A);
    return { project: { ...w, name: f ?? m.name, settings: { ...w.settings, width: C, height: E, fps: A } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const f = e.type === "add_shot_clip" ? e : void 0, C = f?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), E = f?.trackKind ?? (C && f ? m.tracks.find(($) => $.id === C)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), A = c(E, C), w = A.track.clips.reduce(($, B) => Math.max($, n(B.timelineStart) + n(B.sourceRange.duration)), 0), N = o ? Math.floor(o.durationSeconds * a + 1e-6) : r(f?.durationFrames, f?.durationSec, 3 * a), F = te(i(0), i(Math.max(1, Math.round(N)))), h = it.parse({
      id: t,
      name: e.title ?? f?.label ?? o?.name ?? "分镜",
      timelineStart: i(r(e.startFrame, e.startSec, w)),
      sourceRange: F,
      nodeGraphId: m.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: F,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: f ? { storyboard: !0, label: f.label, notes: f.notes, prompt: f.prompt, colorTag: f.colorTag } : void 0,
      transitionIn: f?.transitionIn ? cs(f.transitionIn, Math.min(0.5, N / a), `${t}_in`) : void 0
    });
    return { project: St(A.project, A.track.id, h), primary: h };
  }
  if (e.type === "upsert_subtitle") {
    const f = c("subtitle"), C = e.subtitleId ?? `${t}_cue`, E = f.track.clips.find((D) => D.subtitleCues.some((j) => j.id === C)), A = E?.subtitleCues.find((D) => D.id === C), w = r(e.startFrame, e.startSec, n(A ? A.range.startTime : m.playhead)), N = r(e.endFrame, e.endSec, A ? w + n(A.range.duration) : w + Math.round(2 * a));
    if (N <= w) throw new Error("字幕结束时间必须晚于开始时间。");
    const F = Bi.parse({ id: C, text: e.text, range: te(i(w), i(N - w)), style: e.style ?? A?.style }), h = E ?? f.track.clips.find((D) => D.metadata?.chatSubtitleCarrier === !0), $ = h ?? it.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: te(i(0), i(N)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), B = {
      ...$,
      subtitleCues: [...$.subtitleCues.filter((D) => D.id !== C), F],
      sourceRange: { ...$.sourceRange, duration: i(Math.max(N, n($.sourceRange.duration))) }
    };
    return { project: Kt(f.project, f.track, h ? f.track.clips.map((D) => D.id === $.id ? B : D) : [...f.track.clips, B]), primary: { ...B, timelineStart: i(w) } };
  }
  if (e.type === "update_color_grade") {
    const f = m.nodeGraphs.find((B) => B.nodes.some((D) => D.kind === "color_grade"));
    if (!f) throw new Error("未找到调色节点。");
    const C = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, E = C && an(m.luts).find((B) => B.id === C || B.title === C), A = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !E && A === void 0) throw new Error("未找到调色预设。");
    const { warmth: w } = e;
    let N = e.temperature;
    N === void 0 && w !== void 0 && (N = Math.abs(w) <= 1 ? w * 100 : w);
    const F = N === void 0 ? A : Math.max(-100, Math.min(100, N)), h = f.nodes.map((B) => {
      if (B.kind === "lut_3d" && E) return { ...B, params: { ...B.params, lutId: E.id } };
      if (B.kind !== "color_grade") return B;
      const { exposure: D = B.params.exposure, contrast: j = B.params.contrast, saturation: q = B.params.saturation } = e, oe = F ?? B.params.temperature;
      return { ...B, params: { ...B.params, exposure: D, contrast: j, saturation: q, temperature: oe } };
    }), $ = E && h.some((B) => B.kind === "lut_3d") && !m.luts.some((B) => B.id === E.id);
    return { project: {
      ...m,
      luts: $ ? [...m.luts, E] : m.luts,
      nodeGraphs: m.nodeGraphs.map((B) => B.id === f.id ? { ...f, nodes: h } : B)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, g = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (g === void 0 ? m.selectedClipId : void 0), p = m.tracks.find((f) => d ? f.id === d : u ? f.clips.some((C) => C.id === u) : f.kind === "video"), b = u ? p?.clips.find((f) => f.id === u) : p?.clips[g ?? -1];
  if (!p || !b) throw new Error("未找到目标片段。");
  if (p.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Kt(m, p, p.clips.filter((f) => f.id !== b.id)) };
  if (e.type === "split_clip") {
    const f = i(r(e.atFrame, e.atSec, n(m.playhead))), C = eo(m, b.id, f), E = C.tracks.find((A) => A.id === p.id)?.clips.find((A) => n(A.timelineStart) === f.value);
    return { project: C, primary: E };
  }
  if (e.type === "move_clip") {
    const f = i(r(e.startFrame, e.startSec, n(b.timelineStart)));
    return { project: fs(m, b.id, e.targetTrackId ?? p.id, f), primary: { ...b, timelineStart: f } };
  }
  if (e.type === "trim_clip") {
    const f = n(b.sourceRange.startTime), C = e.inFrame ?? f, E = f + n(b.sourceRange.duration), A = e.outFrame ?? r(e.durationFrames, e.durationSec, E - C) + C;
    if (A <= C) throw new Error("修剪后的片段必须大于零帧。");
    let w = m;
    return A > E && (w = yt(w, b.id, "out", i(A - E))), C !== f && (w = yt(w, b.id, "in", i(C - f))), A < E && (w = yt(w, b.id, "out", i(A - E))), { project: w, primary: w.tracks.find((N) => N.id === p.id)?.clips.find((N) => N.id === b.id) };
  }
  let k;
  if (e.type === "set_transition") {
    const f = Math.min(30, He(b.sourceRange.duration), r(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    k = { ...b, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: cs(e.transitionType ?? e.typeName ?? "fade", f, t) };
  } else if (e.type === "apply_motion_3d") {
    const f = Ei.parse(e.preset), C = ds.parse({ ...Ga(f).defaultScene, ...e.params, presetId: f });
    k = { ...b, motion3D: C, postprocessing: C.postprocessing };
  } else {
    const f = vs.parse(e.preset), C = bs.parse({ ...ys(f).defaultParams, ...e.params });
    k = { ...b, metadata: { ...b.metadata, commercialMotion: { templateId: f, params: C, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Kt(m, p, p.clips.map((f) => f.id === b.id ? k : f)), primary: k };
}
function jn(m, e, o) {
  let t = m, a;
  const i = [], n = [];
  e.forEach((u, p) => {
    try {
      const b = On(t, u, `chat_${Jt(o).slice(0, 14)}_${p}`);
      if (b.project === t) return;
      t = b.project, a ??= b.primary, a && a.timelineStart.rate !== t.settings.fps && (a = { ...a, timelineStart: so(a.timelineStart, t.settings.fps) }), n.push(u.action.type);
    } catch (b) {
      i.push(`${u.action.type}：${b instanceof Error ? b.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && t.tracks.some((u) => u.clips.some((p) => p.id === a?.id)) ? t = { ...t, selectedClipId: a.id, playhead: a.timelineStart } : t.selectedClipId && !t.tracks.some((u) => u.clips.some((p) => p.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const r = n.filter((u) => u === "add_shot_clip").length, c = n.filter((u) => u === "upsert_subtitle").length, d = n.includes("update_color_grade"), g = [r ? `+${r} 分镜` : "", c ? `+${c} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: n.length, warnings: i, summaryZh: `已同步时间轴：${g || `${n.length} 项编辑`}` };
}
const st = (m) => m !== null && typeof m == "object" && !Array.isArray(m), tt = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Wt = (m) => st(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function Ln(m, e) {
  const o = ({ revision: t, updatedAt: a, ...i }) => i;
  return !tt(o(m), o(e));
}
function qt(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = st(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function oo(m, e, o, t) {
  if (tt(e, m) || tt(e, o)) return o;
  if (tt(o, m)) return e;
  if (t && Wt(m) && Wt(e) && Wt(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return tt(so(m, o.rate), o) ? e : o;
  if (st(e) && st(o) && (m === void 0 || st(m))) {
    const a = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...a].map((i) => [i, oo(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const a = qt(m ?? []), i = qt(e), n = qt(o);
    if (a && i && n)
      return [.../* @__PURE__ */ new Set([...n.keys(), ...i.keys()])].map((c) => oo(a.get(c), i.get(c), n.get(c), t)).filter((c) => c !== void 0);
  }
  return o;
}
function bt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Ps(m, e, o, t = !1) {
  const a = e.collaborationRoom, i = o.collaborationRoom, n = m.collaborationRoom ?? (t ? void 0 : a), r = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...a?.executedActionBatchKeys ?? []])];
  if (!n && !r.length && !a?.messages.length) return m;
  const c = new Map(n?.messages.map((g) => [g.messageId, g])), d = new Map(i?.messages.map((g) => [g.messageId, g]));
  for (const g of a?.messages ?? []) {
    const u = d.get(g.messageId), p = g.turnTrace?.actionExecution, b = u?.turnTrace?.actionExecution;
    p && (!b || !t || b.status === "proposed" && p.status !== "proposed" || b.status === "applied" && p.status === "undone") || !u && (t || g.turnTrace) || bt(g) && !bt(u) && (!t || !b) ? c.set(g.messageId, g) : u && bt(u) && !bt(g) && c.set(g.messageId, u);
  }
  return {
    ...m,
    collaborationRoom: {
      ...n ?? Ie(),
      messages: [...c.values()],
      ...r.length ? { executedActionBatchKeys: r } : {}
    }
  };
}
function Rs(m, e) {
  const o = Ps(e, m, e, !0);
  return Ae(o).valid ? o : e;
}
function Fn(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const a = Ps(oo(m, e, o, t), e, o), i = t ? Cs(a, a.settings.fps) : a;
    if (Ae(i).valid) return i;
  } catch {
  }
  return Rs(e, o);
}
function ao(m, e, o, t) {
  const a = m.tracks.find((n) => n.id === o && n.kind === e) ?? m.tracks.find((n) => n.kind === e);
  if (a) return { project: m, track: a };
  const i = us.parse({ id: m.tracks.some((n) => n.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function no(m, e) {
  return m.clips.reduce((o, t) => {
    const a = Ai(te(t.timelineStart, t.sourceRange.duration));
    return hs(a, o) > 0 ? a : o;
  }, G(0, e));
}
function xs(m, e) {
  return G(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Gn(m, e) {
  let o = m;
  const t = m.settings.fps;
  let a;
  for (const [i, n] of e.entries()) {
    const r = n.kind === "audio", c = ao(o, r ? "audio" : "video", r ? "trk_a1" : "trk_v1", r ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, g = xs(n.durationSeconds, t), u = te(G(0, t), g);
    o = St(c.project, c.track.id, it.parse({
      id: d,
      name: n.name,
      timelineStart: no(c.track, t),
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
function Ts(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return xs(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Un(m, e, o) {
  const t = m.settings.fps, a = ao(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const n = `clip_${i.id}`;
  if (a.track.clips.some((c) => c.id === n)) return m;
  const r = m.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === i.clipId);
  return St(a.project, a.track.id, it.parse({
    id: n,
    name: "AI 生成候选",
    timelineStart: r?.timelineStart ?? no(a.track, t),
    sourceRange: te(G(0, t), Ts(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: n })),
    metadata: { generationTargetClipId: r?.id }
  }));
}
function Hn(m, e) {
  const o = m.tracks.find((k) => k.kind === "take-candidates"), t = o?.clips.find((k) => k.takes.some((f) => f.id === e)), a = t?.takes.find((k) => k.id === e);
  if (!t || !a || !o) return m;
  const { track: i, project: n } = ao(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new Ge("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const r = m.settings.fps, c = i.clips.find((k) => k.id === t.metadata?.generationTargetClipId), d = Ts(a, t.sourceRange.duration.value / r, r), g = te(
    G(0, r),
    c && hs(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), u = {
    ...c ?? t,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? no(i, r),
    sourceRange: g,
    nodeGraphId: c?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, p = t.takes.filter((k) => k.id !== e), b = {
    ...n,
    selectedClipId: u.id,
    tracks: n.tracks.map((k) => k.id === i.id ? { ...k, clips: c ? k.clips.map((f) => f.id === u.id ? u : f) : [...k.clips, u] } : k.id !== o.id ? k : { ...k, clips: k.clips.flatMap((f) => f.id !== t.id ? [f] : p.length ? [{ ...f, takes: p, mediaRef: p[0].mediaRef }] : []) })
  };
  return ks(b, u.id, e);
}
const Zn = "ovs.ae.v1";
function Vn(m) {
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
function zn(m, e) {
  const o = Is.find(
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
function Kn(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Wn(m) {
  const e = m.audioMixSpec ?? kt(-14), o = m.voiceProfiles?.[0] ?? null;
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
function qn(m) {
  const e = m.settings.fps, o = m.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), a = m.avSyncAnchors ?? [], i = a.filter((c) => c.kind === "beat_cut"), n = m.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), r = a.reduce((c, d) => {
    const g = d.provenance?.measuredDriftMs ?? 0;
    return g > c ? g : c;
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
function Qn(m) {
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
class Jn {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new $n();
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
  aeHostDiagnostics = nn;
  aeSelectedTemplateId = Is[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Ni(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new wi(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? io, this.connectorRegistry = o.connectorRegistry ?? En(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new Ua({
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
    return rs(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e) {
    const o = Fe.parse(e);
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
    const t = Fe.safeParse(e);
    if (!t.success || !Ae(t.data).valid) return;
    const a = t.data, i = Fn(this.liveProjectBaseline, o, a), n = Ae(i).valid ? i : Rs(o, a);
    this.liveProjectBaseline = a, this.replaceProjectDocument(n, !0);
  }
  needsLiveProjectSave(e) {
    return Ln(e, this.liveProjectBaseline);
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
      invariants: Ae(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: rs(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Kn(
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
      audioQc: Wn(e),
      syncQc: qn(e),
      botProposals: Qn(e),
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
    const t = $i.parse(e), a = Di.parse(o), i = this.getAuthoritativeProject(), n = [
      ...(i.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], r = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== a.id),
      a
    ], c = Jo(n, r, {
      clipId: i.selectedClipId ?? void 0
    }), d = c.valid ? Xo(c, { tier: "builtin_baseline" }) : null, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${a.scope})`,
      apply: (u) => ({
        ...u,
        revision: g,
        assetReferences: n,
        consistencyLocks: r
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Ha(e), a = [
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
    const t = kt(e, o), a = this.allocateNextRevision();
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
    const t = Oi.parse(e), a = ji.parse(o), i = this.getAuthoritativeProject(), n = t.fps, r = Math.max(1, Math.round(n)), c = i.nodeGraphs[0]?.id ?? null, d = Vt.find(
      (_) => _.id === t.recommendedLutId
    ), g = d && !i.luts.some((_) => _.id === d.id) ? [...i.luts, d] : [...i.luts], u = g.some(
      (_) => _.id === t.recommendedLutId
    ) ? t.recommendedLutId : g[0]?.id ?? null, p = i.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (V) => V.kind === "lut_3d" ? { ...V, params: { ...V.params, lutId: u } } : V
      )
    })), b = vt[0], k = /* @__PURE__ */ new Map();
    for (const _ of [...b.assets, ...i.assetReferences ?? []])
      k.set(_.id, _);
    const f = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && k.set(f, {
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
      k.has(_) || k.set(_, {
        id: _,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${_})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${_}.png`],
        framingAnchor: "product_hero"
      });
    const C = [...k.values()], E = /* @__PURE__ */ new Map();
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
    t.dominantPaletteHex.length > 0 && E.set(`lock_${f}`, {
      id: `lock_${f}`,
      assetId: f,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const A = [...E.values()], w = Yo({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), N = [
      ...(i.voiceProfiles ?? []).filter((_) => _.id !== w.id),
      w
    ], F = kt(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let h = 0;
    const $ = t.shots.map((_) => {
      const V = Math.max(1, Math.round(_.durationSec * r)), Ze = {
        id: `clip_rep_${_.shotIndex + 1}`,
        name: `${String(_.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${_.framing} (${_.cameraMotion})`,
        sourceRange: te(
          G(0, n),
          G(V, n)
        ),
        timelineStart: G(h, n),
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
      return h += V, Ze;
    }), B = Math.max(
      r,
      h > 0 ? h : Math.round(t.durationSec * r)
    ), D = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * r)
    ), j = [];
    let q = 0;
    for (let _ = 0; _ < B; _ += D)
      j.push({
        id: `beat_rep_${q + 1}`,
        time: G(_, n),
        strength: q % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(q / 4),
        beatIndex: q % 4,
        isDownbeat: q % 4 === 0
      }), q += 1;
    let oe = 0;
    const me = t.shots.map((_) => {
      const V = Math.max(1, Math.round(_.durationSec * r)), Ce = {
        id: `cue_rep_${_.shotIndex + 1}`,
        range: te(
          G(oe, n),
          G(V, n)
        ),
        text: _.onScreenText ?? _.voiceoverLine ?? _.visualSummary
      };
      return oe += V, Ce;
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
              timelineStart: G(0, n),
              sourceRange: te(
                G(0, n),
                G(B, n)
              ),
              beatMarkers: j
            }
          ]
        };
      }
      return _.kind === "subtitle" && me.length > 0 ? {
        ..._,
        clips: [
          it.parse({
            ..._.clips[0] ?? {
              id: `clip_captions_${_.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: G(0, n),
            sourceRange: te(
              G(0, n),
              G(B, n)
            ),
            subtitleCues: me
          })
        ]
      } : _;
    }), fe = Jo(C, A, {
      clipId: $[0]?.id
    }), Se = fe.valid ? Xo(fe, { tier: "builtin_baseline" }) : null, we = this.allocateNextRevision(), T = {
      ...i,
      name: `${a.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: we,
      settings: {
        ...i.settings,
        fps: n
      },
      luts: g,
      nodeGraphs: p,
      tracks: ge,
      selectedClipId: $[0]?.id ?? i.selectedClipId,
      playhead: G(0, n),
      assetReferences: C,
      consistencyLocks: A,
      voiceProfiles: N,
      audioMixSpec: {
        ...F,
        ducking: {
          ...F.ducking,
          dialogueTrackIds: [...F.ducking.dialogueTrackIds],
          bgmTrackIds: [...F.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => T
    }), this.publishedRevision = we, this.playhead = T.playhead, this.selectedClipId = T.selectedClipId ?? null, this.lastCompiledReferencePack = Se, this.lastTimelineError = null, this.emit(), {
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
    const o = this.getAuthoritativeProject(), t = vt.find((T) => T.id === e.assetPackId) ?? vt[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, r = /* @__PURE__ */ new Map();
    for (const T of [...t.assets, ...o.assetReferences ?? []])
      r.set(T.id, T);
    const c = /* @__PURE__ */ new Map();
    for (const T of [...t.locks, ...o.consistencyLocks ?? []])
      c.set(T.id, T);
    const d = [...r.values()], g = [...c.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: g,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), p = Yo({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), b = [
      ...(o.voiceProfiles ?? []).filter((T) => T.id !== p.id),
      p
    ], k = kt(a, {
      sampleRateHz: 48e3
    }), f = e.lutId ?? o.luts[0]?.id ?? null, C = f !== null ? Vt.find((T) => T.id === f) : void 0, E = C && !o.luts.some((T) => T.id === C.id) ? [...o.luts, C] : [...o.luts], A = f !== null && E.some((T) => T.id === f) ? o.nodeGraphs.map((T) => ({
      ...T,
      nodes: T.nodes.map(
        (_) => _.kind === "lut_3d" ? { ..._, params: { ..._.params, lutId: f } } : _
      )
    })) : o.nodeGraphs, w = o.settings.fps, N = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), F = ss(N, n, 48e3), h = es({
      samples: F,
      sampleRateHz: 48e3,
      fps: w
    }), $ = o.tracks.map((T) => {
      if (T.kind !== "audio" || T.locked || T.clips.length === 0)
        return T;
      const _ = T.clips[0];
      return {
        ...T,
        clips: [
          {
            ..._,
            beatMarkers: [...h.markers]
          },
          ...T.clips.slice(1)
        ]
      };
    }), B = e.creativeBrief.trim() || o.name;
    let D = {
      ...o,
      luts: E,
      nodeGraphs: A,
      tracks: $,
      assetReferences: d,
      consistencyLocks: g,
      voiceProfiles: b,
      audioMixSpec: {
        ...k,
        ducking: {
          ...k.ducking,
          dialogueTrackIds: [...k.ducking.dialogueTrackIds],
          bgmTrackIds: [...k.ducking.bgmTrackIds]
        }
      }
    };
    const j = D.tracks.find((T) => T.kind === "video");
    let q = 0;
    j && !j.locked && j.clips.length > 0 && (q = ts(D, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w))
    }).cuts.length, D = os(D, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w)),
      tier: u.tier
    }));
    const oe = D.tracks.find((T) => T.kind === "subtitle"), me = D.tracks.find((T) => T.kind === "audio");
    if (oe && !oe.locked && oe.clips[0] && me?.clips[0]) {
      const T = B.split(/[.!?。\n]+/).map((V) => V.trim()).filter((V) => V.length > 0), _ = Za({
        scriptLines: T.length > 0 ? T : [B],
        audioDurationSec: N,
        fps: w,
        videoTrackId: j?.id ?? "trk_v1",
        videoClipId: j?.clips[0]?.id ?? "clip_hook",
        audioTrackId: me.id,
        audioClipId: me.clips[0].id
      });
      _.ok && (D = Va(D, {
        trackId: oe.id,
        clipId: oe.clips[0].id,
        alignment: _
      }));
    }
    const ge = this.allocateNextRevision(), fe = {
      ...D,
      revision: ge
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${a} LUFS)`,
      apply: () => fe
    }), this.publishedRevision = ge, this.lastCompiledReferencePack = u.pack;
    const Se = {
      detectedBeats: h.markers.length,
      estimatedBpm: Math.round(h.estimatedBpm || n),
      snappedCuts: q,
      elapsedMs: Number(h.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = Se, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const we = Ae(fe);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: Se,
      targetLufs: a,
      voiceProfileId: p.id,
      invariantsValid: we.valid,
      message: `Rough-cut ready via ${u.tier} (${h.markers.length} beats, ${q} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((N) => N.kind === "video"), n = o.tracks.filter((N) => N.kind === "audio"), r = n[0], c = n.find((N) => N.locked), d = n.reduce(
      (N, F) => N + F.clips.reduce((h, $) => h + $.beatMarkers.length, 0),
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
    const g = !!r?.clips.some((N) => N.beatMarkers.length > 0);
    let u = o, p = d, b = a, k = 0;
    if (!g || e.redetect) {
      const N = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), F = ss(N, a, 48e3), h = es({
        samples: F,
        sampleRateHz: 48e3,
        fps: t
      });
      p = h.markers.length, b = Math.round(h.estimatedBpm || a), k = Number(h.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map(($) => {
          if ($.kind !== "audio" || $.locked || $.clips.length === 0)
            return $;
          const B = $.clips[0];
          return {
            ...$,
            clips: [
              { ...B, beatMarkers: [...h.markers] },
              ...$.clips.slice(1)
            ]
          };
        })
      };
    }
    const f = u.tracks.find((N) => N.kind === "video");
    let C = 0;
    f && !f.locked && f.clips.length > 0 && (C = ts(u, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = os(u, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const E = this.allocateNextRevision(), A = {
      ...u,
      revision: E
    };
    this.history.execute({
      label: `Snap ${C} cuts to ${b} BPM beats`,
      apply: () => A
    }), this.publishedRevision = E;
    const w = {
      detectedBeats: p,
      estimatedBpm: b,
      snappedCuts: C,
      elapsedMs: k,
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
    const o = this.getAuthoritativeProject(), t = ot(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = vt[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...a.assets], n = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...a.locks], r = await this.consistencyEngine.compile({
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
${r.pack.promptConstraintBlock}` : c, g = `take_locked_${t.id}_${this.publishedRevision + 1}`, u = {
      id: g,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${r.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${g}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: r.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (b) => ({
        ...b,
        revision: p,
        assetReferences: i,
        consistencyLocks: n,
        tracks: b.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (f) => f.id !== t.id ? f : {
              ...f,
              takes: [...f.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = p, this.lastCompiledReferencePack = r.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: g,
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
    const o = An(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = wn(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[ns];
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
    const a = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : a.selectedClipId ?? null, n = t.targetTrackId ?? a.tracks.find((p) => p.clips.some((b) => b.id === i))?.id ?? a.tracks.find((p) => p.kind === "video")?.id, c = await new za({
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
    }), d = [], g = {
      ...this.aiVariantTelemetry
    };
    for (const p of c.results) {
      const b = `take_${p.variant.id}`;
      if (g[p.variant.id] = {
        isMock: p.isMock,
        takeId: b,
        ...p.resolution ? {
          resolution: `${p.resolution.width}x${p.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: p.fallbackUsed
      }, p.variant.status === "succeeded" && i) {
        const k = Ka(p, c.batch, {
          takeId: b
        });
        d.push(
          Wa({
            take: k,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${o.join(", ")})`,
      apply: (p) => ({
        ...p,
        revision: u,
        generationBatches: [c.batch, ...p.generationBatches],
        tracks: i && d.length > 0 ? p.tracks.map((b) => ({
          ...b,
          clips: b.clips.map(
            (k) => k.id !== i ? k : {
              ...k,
              takes: [...k.takes, ...d]
            }
          )
        })) : p.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = g, this.lastTimelineError = null, this.emit(), c;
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
    return qa({
      template: e,
      hostDiscovery: Vn(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const a = this.getAuthoritativeProject(), i = typeof o == "string" ? zn(o, a) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const r = (await this.connectorRegistry.invokeWithPolicy(
        ns,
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
          onProgress: (g) => {
            this.aeRenderProgress = g.progress;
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
        const g = r.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || r.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? r.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: g,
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
    const o = this.getAuthoritativeProject(), t = Qa({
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
                aeBridgeSchemaVersion: Zn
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
      if (r instanceof Ge)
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
      (o) => Zt(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Zt(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Zt(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => ks(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Gn(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Un(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Hn(t, e));
    if (o) {
      const t = ot(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => eo(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, a = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => eo(i, e, G(a, t))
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
        const g = [...d.tracks];
        return g.splice(r, 0, n), {
          ...d,
          revision: c,
          tracks: g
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
        const g = [...d.tracks];
        return g.splice(r, 0, n), {
          ...d,
          revision: c,
          tracks: g
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), n;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const a = t.settings.fps, i = t.tracks.find((k) => k.id === e);
        if (!i)
          throw new Ge(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Ge(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new Ge(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new Ge(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const n = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(o.durationFrames)
        );
        let r = Math.max(0, Math.round(o.atFrame)), c = t;
        if (o.mode === "append") {
          let k = 0;
          for (const f of i.clips)
            k = Math.max(
              k,
              f.timelineStart.value + f.sourceRange.duration.value
            );
          r = k;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((f) => {
          const C = f.timelineStart.value, E = C + f.sourceRange.duration.value;
          return C < r + n && E > r;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (f) => f.id !== e ? f : {
              ...f,
              clips: f.clips.map((C) => C.timelineStart.value + C.sourceRange.duration.value > r ? {
                ...C,
                timelineStart: G(
                  C.timelineStart.value + n,
                  a
                )
              } : C)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const k of c.tracks)
          for (const f of k.clips) d.add(f.id);
        const g = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = g, p = 2;
        for (; d.has(u); )
          u = `${g}_${p}`, p += 1;
        const b = {
          id: u,
          name: o.label,
          sourceRange: te(
            G(0, a),
            G(n, a)
          ),
          timelineStart: G(r, a),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: te(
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
        return St(c, e, b);
      }
    );
  }
  moveClip(e, o, t, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => fs(i, e, o, t, a)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (a) => yt(a, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Ja(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Xa(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (a) => Ya(a, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (a) => en(a, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const a = Li.parse(t), n = this.history.current.nodeGraphs.find((d) => d.id === e), r = n?.nodes.find(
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
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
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
    const n = t ? ps.parse(t) : void 0, r = this.allocateNextRevision();
    return this.history.execute({
      label: n ? `Set ${o} transition (${n.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: r,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((g) => {
            if (g.id !== e) return g;
            const u = { ...g };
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
    if (!this.history.current.tracks.flatMap((g) => g.clips).find((g) => g.id === e)) return !1;
    const n = vs.parse(o), r = ys(n), c = bs.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${n} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((p) => p.id !== e ? p : {
            ...p,
            metadata: {
              ...p.metadata ?? {},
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
    const i = ds.parse(o), n = this.allocateNextRevision();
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
    const i = Fi.parse(o), n = this.allocateNextRevision();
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
    if (!this.history.current.tracks.flatMap((g) => g.clips).find((g) => g.id === e)) return !1;
    const n = Gi.parse(o), r = tn(n), c = Ui.parse({
      ...r.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${n} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((p) => p.id !== e ? p : {
            ...p,
            metadata: {
              ...p.metadata ?? {},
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
    const d = t !== null && !n.luts.some((u) => u.id === t) ? Vt.find((u) => u.id === t) : void 0;
    if (t !== null && !n.luts.some((u) => u.id === t) && !d)
      return !1;
    const g = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: g,
        luts: d && !u.luts.some((p) => p.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (p) => p.id !== e ? p : {
            ...p,
            nodes: p.nodes.map(
              (b) => b.id === o && b.kind === "lut_3d" ? {
                ...b,
                params: { lutId: t, intensity: i }
              } : b
            )
          }
        )
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), !0;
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
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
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
    return to(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, n = rn(
      { ...t, revision: a },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), r = to(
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
    const o = this.getAuthoritativeProject(), t = Hi(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, n = (/* @__PURE__ */ new Date()).toISOString(), r = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", c = ie[r], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: r,
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      summaryZh: i.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: n,
      proposalId: i.patchId
    }, g = {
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
      apply: (p) => {
        const b = (p.pendingBotPatches ?? []).filter(
          (C) => C.patchId !== i.patchId
        ), k = (p.botPresence ?? []).filter(
          (C) => C.botId !== g.botId
        ), f = (p.botActions ?? []).slice(-49);
        return {
          ...p,
          revision: u,
          updatedAt: n,
          pendingBotPatches: [...b, i],
          botPresence: [...k, g],
          botActions: [...f, d],
          ...p.orcaConnection ? {
            orcaConnection: {
              ...p.orcaConnection,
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
      (b) => b.patchId === e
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
      n = Zi(o, i, {
        timestamp: a
      });
    } catch (b) {
      const k = b instanceof Error ? b.message : String(b);
      return this.lastTimelineError = k, this.emit(), { ok: !1, error: k };
    }
    const r = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = ie[r], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: r,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, g = this.allocateNextRevision(), u = n.pendingBotPatches ?? [], p = {
      ...n,
      revision: g,
      updatedAt: a,
      botPresence: (n.botPresence ?? []).map(
        (b) => b.botId === t.authorBotId ? {
          ...b,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: a
        } : b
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
      apply: () => p
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), { ok: !0 };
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
      (r) => Vi.parse(r)
    ), a = o ? zi.parse(o) : void 0, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, a = Ki.parse({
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
    const o = Wi.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), n = (/* @__PURE__ */ new Date()).toISOString(), r = i.tracks.find((k) => k.kind === "video")?.clips ?? [], c = r[1]?.id ?? r[0]?.id ?? "clip_hero", d = r[0]?.id ?? "clip_hook", g = [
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
        updatedAtIso: n,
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
        updatedAtIso: n,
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
        updatedAtIso: n,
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
    ], p = this.allocateNextRevision(), b = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: p,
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
        expectedRevision: p,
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
        expectedRevision: p,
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
      apply: (k) => ({
        ...k,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: p,
        updatedAt: n,
        botPresence: g,
        botActions: [...(k.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: b
      })
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: b.map((k) => k.patchId),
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
      schemaVersion: qi,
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
    const o = Fe.parse(e);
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
    for (const p of t.pendingBotPatches ?? [])
      a.set(p.patchId, p);
    for (const p of e.pendingBotPatches ?? [])
      a.set(p.patchId, p);
    const i = /* @__PURE__ */ new Map();
    for (const p of t.botPresence ?? [])
      i.set(p.botId, p);
    for (const p of e.botPresence ?? [])
      i.set(p.botId, p);
    const n = /* @__PURE__ */ new Map();
    for (const p of t.botActions ?? [])
      n.set(p.id, p);
    for (const p of e.botActions ?? [])
      n.set(p.id, p);
    const r = new Map(
      (t.pendingTimelineProposals ?? []).map((p) => [p.proposalId, p])
    );
    for (const p of e.pendingTimelineProposals ?? [])
      r.set(p.proposalId, p);
    const c = new Map(
      (t.pendingNeedsMeCards ?? []).map((p) => [p.decisionId, p])
    );
    for (const p of e.pendingNeedsMeCards ?? [])
      c.set(p.decisionId, p);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((p) => {
      const b = t.tracks.find((C) => C.id === p.id);
      if (!b) return p;
      const k = new Set(p.clips.map((C) => C.id)), f = b.clips.filter(
        (C) => !k.has(C.id)
      );
      return f.length === 0 ? p : {
        ...p,
        clips: [...p.clips, ...f]
      };
    }), g = Math.max(e.revision, this.publishedRevision) + 1, u = Fe.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: g,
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
      label: `Live Sync 合并外部修订 #${g}`,
      apply: () => u
    }), this.publishedRevision = g, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = u, this.projectLoadEpoch++, this.projectChatEpoch++), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Qi(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Ji(o, e);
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
    }, i = Xi(t, {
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
    const o = Yi.parse(e), t = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Ko(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = ea.parse({
      ...o.budgetGuard ?? ta,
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
    const o = this.getAuthoritativeProject(), t = oa.parse({
      ...o.modelPoolConfig ?? Xt,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Xt;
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
      (i) => sa({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = ia.parse({
      ...o.autoApprovePolicy ?? aa,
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
    const o = this.getAuthoritativeProject(), t = na(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const a = t.needsMeCard, i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), r = Fe.parse({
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
    const o = this.getAuthoritativeProject(), t = Wo(o, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (p) => ({
            ...p,
            revision: u,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(p.pendingNeedsMeCards ?? []).filter(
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
        apply: (p) => ({
          ...p,
          revision: u,
          updatedAt: a,
          pendingNeedsMeCards: (p.pendingNeedsMeCards ?? []).filter(
            (b) => b.planId !== e.plan.planId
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
    }, c = Wo(n, {
      plan: r,
      action: "approve_plan",
      timestampIso: a
    }), d = c.ok && !c.cancelled ? c.approvedPlan : r, g = c.ok && !c.cancelled ? c.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = g, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => n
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
    const t = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await ra(a, t, {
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
    ), g = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: n,
        updatedAt: r,
        permissionMode: i.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...i.newLedgerEntries.map((p) => o?.get(p.stepId) ?? p)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            Ko(u.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: g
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
        fingerprintSha256: Ht({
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
        fingerprintSha256: Ht({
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
        fingerprintSha256: Ht({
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
    ), i = a && e.length === 1 ? ca(t, a, e[0], o) : la(t, e, o), n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    ], g = [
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
        pendingNeedsMeCards: g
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
    const o = this.getAuthoritativeProject(), t = da(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (g) => ({
            ...g,
            revision: c,
            updatedAt: d,
            conflictSessions: (g.conflictSessions ?? []).map(
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: c,
                sourcePatches: u.sourcePatches.map((p) => ({
                  ...p,
                  expectedRevision: c
                })),
                candidates: u.candidates.map((p) => ({
                  ...p,
                  patchPayload: {
                    ...p.patchPayload,
                    expectedRevision: c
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
    const o = this.getAuthoritativeProject(), t = ua(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Ie(
      e.length > 0 ? e : Ue(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), a = t.collaborationRoom ?? Ie(
      Ue(t.defaultResponderBotId),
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
    const o = Array.isArray(e) ? e : [], t = this.getAuthoritativeProject(), a = t.collaborationRoom, i = { ...Ie(
      o,
      a?.messages,
      a?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: a?.executedActionBatchKeys }, { linkedBotIds: n, defaultResponderBotId: r } = i, c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((g) => g.id === t.id ? {
      ...g,
      revision: c,
      updatedAt: d,
      linkedBotIds: n,
      defaultResponderBotId: r,
      collaborationRoom: {
        ...i,
        messages: g.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: g.collaborationRoom?.executedActionBatchKeys
      }
    } : g), this.publishedRevision = c, this.emit(), i;
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const a = e.map((d) => et.parse(d)), i = this.getCollaborationRoom(o), n = {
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
      this.history.patchSnapshots((g) => {
        if (g.id !== d) return g;
        const u = g.collaborationRoom ?? Ie(o, [], g.defaultResponderBotId);
        return {
          ...g,
          updatedAt: c,
          revision: r,
          collaborationRoom: { ...u, messages: [...u.messages, ...a] }
        };
      });
    }
    return this.publishedRevision = r, this.emit(), n;
  }
  mergeOrcaGroupHistory(e) {
    const o = e.flatMap(({ turnTrace: b, ...k }) => {
      const f = k.senderType === "bot" ? "assistant" : k.senderType, C = pa(f, k.content);
      return C ? [et.parse({ ...k, ...C })] : [];
    });
    if (o.length === 0) return;
    const t = ({ senderType: b, senderId: k, content: f }) => fa(b, k, f), a = ({ senderType: b, roomMessageId: k }) => k && `${b}:${k.toLowerCase()}`, i = this.getCollaborationRoom(), n = new Set(i.messages.map(({ messageId: b }) => b)), r = new Set(i.messages.map(a)), c = new Set(i.messages.map(t)), d = o.filter((b) => {
      const k = a(b), f = t(b);
      return n.has(b.messageId) || (k ? r.has(k) : c.has(f)) ? !1 : (n.add(b.messageId), r.add(k), c.add(f), !0);
    });
    if (d.length === 0) return;
    const g = this.getAuthoritativeProject().id, u = this.allocateNextRevision(), p = (/* @__PURE__ */ new Date()).toISOString();
    this.history.patchSnapshots((b) => {
      if (b.id !== g) return b;
      const k = b.collaborationRoom ?? Ie(
        Ue(b.defaultResponderBotId),
        [],
        b.defaultResponderBotId
      ), f = [...k.messages, ...d].map((C) => ({
        message: C,
        timestamp: Date.parse(C.createdAtIso) || 0
      }));
      return f.sort((C, E) => C.timestamp - E.timestamp), {
        ...b,
        revision: u,
        updatedAt: p,
        collaborationRoom: { ...k, messages: f.map(({ message: C }) => C) }
      };
    }), this.publishedRevision = u, this.emit();
  }
  async receiveChatActionReply(e, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: t, actions: a, warnings: i } = ha(e.content);
    if (!a.length && !i.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const n = this.getAuthoritativeProject(), r = Nn(e.turnTrace.turnId, e.messageId);
    if (this.chatBatchReceipts.get(n.id, r) || n.collaborationRoom?.executedActionBatchKeys?.includes(r)) return !0;
    const c = n.permissionMode === "plan_only", d = c ? a : a.filter((p) => p.type === "propose_ai_generation"), g = {
      batchKey: r,
      appliedCount: 0,
      skippedCount: i.length,
      proposalCount: d.length,
      summaryZh: d.length ? "待确认提案" : "未应用时间轴动作",
      status: d.length ? "proposed" : "skipped",
      warnings: i,
      pendingActions: d
    }, u = { ...e, content: t || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: g } };
    return c ? (this.commitChatActions(n, u, g), !0) : this.applyChatActions(u, g, a, o);
  }
  async adoptChatActions(e, o) {
    const t = this.history.current, a = t.collaborationRoom?.messages.find((n) => n.messageId === e), i = a?.turnTrace?.actionExecution;
    a && i?.pendingActions && Ss(i) && this.chatBatchReceipts.get(t.id, i.batchKey) !== "settled" && await this.applyChatActions(a, i, i.pendingActions, o);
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
      const { edits: c, warnings: d } = await Dn(t, a);
      if (!this.isCurrentChatSession(i.id, n)) return !1;
      const g = this.getAuthoritativeProject(), u = jn(g, c, o.batchKey), p = t.filter((b) => b.type === "propose_ai_generation");
      return this.commitChatActions(u.project, e, {
        ...o,
        appliedCount: u.appliedCount,
        proposalCount: p.length,
        pendingActions: p,
        skippedCount: o.skippedCount + d.length + u.warnings.length,
        warnings: [...o.warnings ?? [], ...d, ...u.warnings],
        summaryZh: u.appliedCount ? u.summaryZh : p.length ? "待确认提案" : "未应用时间轴动作",
        status: u.appliedCount ? "applied" : p.length ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(r);
    }
  }
  commitChatActions(e, o, t) {
    const a = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const p = Ae(e);
      p.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...p.issues.map(({ code: b, message: k }) => `${b}: ${k}`)]
      }, e = a);
    }
    const i = this.getCollaborationRoom(), n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = (p, b) => {
      if (p.id !== e.id) return p;
      const k = p.collaborationRoom ?? { ...i, messages: [] }, f = { ...o, turnTrace: { ...o.turnTrace, actionExecution: b } };
      return {
        ...p,
        revision: n,
        updatedAt: r,
        collaborationRoom: {
          ...k,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...k.executedActionBatchKeys ?? [], t.batchKey])],
          messages: k.messages.some((C) => C.messageId === o.messageId) ? k.messages.map((C) => C.messageId === o.messageId ? f : C) : [...k.messages, f]
        }
      };
    }, d = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, g = c(a, d), u = Fe.parse(c(e, t));
    this.chatBatchReceipts.remember(u), this.history.patchSnapshots((p) => c(p, d)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => u }, g), this.publishedRevision = n, this.selectedClipId = u.selectedClipId ?? null, this.playhead = { ...u.playhead }, this.emit();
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
    const r = et.parse(n), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), g = (u) => {
      const p = u.collaborationRoom;
      return u.id !== a.id || !p?.messages.some((b) => b.messageId === e) ? u : {
        ...u,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...p, messages: p.messages.map((b) => b.messageId === e ? r : b) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(g) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: g }), this.publishedRevision = c, this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ue(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = ms(e.content), i = Yt(a), n = i ? Ie() : this.getCollaborationRoom(t), r = !i && n.roomMode === "local_builtin_studio", c = ma(n, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), g = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${Jt(`${n.messages.length}:${e.content}:${d}`).slice(0, 10)}`, p = et.parse({
      messageId: u,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: r ? [] : [...c.routedToBotIds],
      sourceCarrier: g,
      createdAtIso: d
    });
    if (!i) {
      const D = r ? ga : "消息未发送，请通过 Orca 对话连接发送。", j = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: D,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: g,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([p, j], t), {
        ok: !0,
        statusCode: 200,
        userMessage: p,
        replyMessage: j,
        routedToBotIds: p.routedToBotIds,
        summaryZh: D
      };
    }
    const b = c.routedToBotIds[0], f = t.find((D) => D.botId === b)?.displayName ?? "分镜导演", C = Date.now();
    let E, A = "", w = "ovs.timeline.inspect", N = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const D = this.runDemoCostApprovalScenario();
      w = "ovs_plan_execution", N = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${D.proposal.totalEstimatedCostUsd.toFixed(2)}`, A = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${D.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const D = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), j = c.slashCommand === "/grade" ? D || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? D || "副歌重拍再卡紧一点" : D || "优化当前片段节奏与画面表现", q = this.dispatchNaturalLanguageInstruction(j);
      E = q.patch?.patchId, w = q.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", N = q.summaryZh, A = q.summaryZh;
    }
    const F = Math.max(4, Date.now() - C), h = `msg_b_${Jt(`${u}:${b}:${d}`).slice(0, 10)}`, $ = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, B = et.parse({
      messageId: h,
      senderType: "bot",
      senderId: b,
      senderName: f,
      content: c.isOfflineBuiltin ? `本地预览：${A}` : A,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: g,
      ...E ? { linkedProposalId: E } : {},
      turnTrace: {
        turnId: `turn_${h}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${f}」（默认负责人保持不变）${$ > 0 ? `，读取 ${$} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${f}」生成本地预览供你确认${$ > 0 ? `，已关联 ${$} 个本地文件` : ""}。` : `已路由至默认负责人「${f}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${h}`,
            toolName: w,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: $,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: F,
            status: "succeeded",
            outputSummary: N
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([p, B], t), {
      ok: !0,
      statusCode: 200,
      userMessage: p,
      replyMessage: B,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: A,
      ...E ? { linkedPatchId: E } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return cn(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return ln(e, this.getAuthoritativeProject());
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
async function Xn(m) {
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
      const g = [];
      return d.repoUrl && g.push(d.repoUrl), d.commitSha && g.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && g.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? g.length > 0 && !g.every((p) => d.message.includes(p)) ? `${d.message}（${g.join(" · ")}）` : d.message : g.length > 0 ? `GitHub 版本同步成功（${g.join(" · ")}）` : "GitHub 版本同步成功。"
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
const Qt = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: ba,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function ls({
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
  initialManageBotsDrawerOpen: g = !1,
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: p = "import-group",
  initialProvisioningMode: b = "safe_bridge_guided",
  initialExistingGroups: k,
  initialPluginProposalsPopoverOpen: f = !1,
  initialOrcaHostProbe: C = null,
  initialDiscoveredBots: E = null,
  initialRoomMessages: A,
  initialTheme: w = "dark",
  botClockNowMs: N
} = {}) {
  const F = x.useMemo(
    () => va(o),
    [o]
  ), h = x.useMemo(
    () => m ?? new Jn(),
    [m]
  ), $ = x.useRef(null), [B, D] = x.useState(
    () => h.getSnapshot()
  ), [j, q] = x.useState(t), [oe, me] = x.useState(w), [ge, fe] = x.useState(
    n
  ), [Se, we] = x.useState(0), T = dn($, {
    leftHubActive: F.embedBotChat,
    rightDrawerOpen: ge
  }), [_, V] = x.useState(
    r
  ), [Ce, Ze] = x.useState(
    c
  ), [at, Ve] = x.useState(!1), [nt, ze] = x.useState(
    f
  ), [Ct, ro] = x.useState(
    g
  ), [_s, ae] = x.useState(null), [Ms, de] = x.useState("info"), [Bs, Pe] = x.useState(null), [Pt, co] = x.useState(
    u
  ), [Es, As] = x.useState(p), [ve, Rt] = x.useState(b), [lo, uo] = x.useState(() => k ?? []), [ws, po] = x.useState(!1), [Ns, Ne] = x.useState(!1), [ho, $s] = x.useState(null), xt = x.useRef(0), rt = (s) => {
    xt.current++, $s(s);
  }, [Ds, ne] = x.useState(null), [Os, ue] = x.useState("info"), [js, Tt] = x.useState(!1), [Ls, _t] = x.useState(!1), [Fs, re] = x.useState(null), [mo, Mt] = x.useState(() => h.getSnapshot().project.linkedGroupLabel ?? null), [Gs, go] = x.useState(), Ke = x.useRef(), [Us, Hs] = x.useState(
    null
  );
  x.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((l) => {
        !s && l && typeof l.healthy == "boolean" && Hs(l);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Zs, Vs] = x.useState(null), [fo, vo] = x.useState({}), be = x.useRef(/* @__PURE__ */ new Map()), ct = x.useRef(() => {
  });
  x.useEffect(() => {
    const s = be.current;
    return () => {
      s.clear(), be.current = /* @__PURE__ */ new Map();
    };
  }, [B.project.id, B.projectChatEpoch, h]);
  const [zs, Ks] = x.useState([]), [J, lt] = x.useState(
    () => E && E.length > 0 ? E : Ue(
      h.getSnapshot().project.defaultResponderBotId
    )
  ), [Ws, bo] = x.useState(
    void 0
  ), [Bt, yo] = x.useState(
    a
  ), [We, dt] = x.useState(
    i
  ), [qs, Qs] = x.useState(null), [Js, Xs] = x.useState("otio"), [ko, Ys] = x.useState(!1), [ce, se] = x.useState(
    d
  ), [ei, ti] = x.useState(50), [Re, pe] = x.useState(null), [qe, xe] = x.useState(null), [Et, ut] = x.useState(!1), [At, Io] = x.useState(!1), [So, Co] = x.useState(!1), [oi, wt] = x.useState({}), [Po, Ro] = x.useState(), $e = x.useRef(!1);
  x.useEffect(() => {
    if (We) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((l) => {
      s && Io(l);
    }).catch(() => {
      s && Io(!1);
    }), () => {
      s = !1;
    };
  }, [e, We]);
  const [si, xo] = x.useState(!1), [ii, U] = x.useState(null), [ai, Q] = x.useState(null), [Qe, Te] = x.useState(
    C
  ), [To, ye] = x.useState(!1), [K, _e] = x.useState(
    () => h.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [ni, ri] = x.useState(null), [ci, De] = x.useState(null), [li, pt] = x.useState(!1), [di, Me] = x.useState(
    null
  );
  x.useEffect(() => (D(h.getSnapshot()), h.subscribe(() => {
    const s = h.getSnapshot();
    D(s);
    const l = s.project.orcaConnection?.boundProjectPath ?? null;
    l && _e((v) => v === l ? v : l);
  })), [h]), x.useEffect(() => {
    if (!e) return;
    let s = !0;
    const l = e.subscribeProjectSync((y) => {
      h.mergeExternalProjectDocument(y);
    }), v = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && _e(y.filePath), y.project ? (y.liveSession ? h.applyLiveProjectDocument(y.project) : h.mergeExternalProjectDocument(y.project), De(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && h.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      });
    }), I = e.onThemeChange((y) => {
      me(y);
    });
    return e.discoverStudioBots && !E ? (ye(!0), e.discoverStudioBots({ activeProjectPath: K }).then((y) => {
      if (!s) return;
      Ke.current = y.groupBindingSignature;
      const S = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      Te(y), lt(S), bo(y?.probeDurationMs), h.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: S.filter(qo).map((P) => P.botId)
      }), h.syncDiscoveredStudioBots(S);
    }).catch(() => {
      s && Te(Qt);
    }).finally(() => {
      s && ye(!1);
    })) : e.probeOrcaHost && !C && (ye(!0), e.probeOrcaHost().then((y) => {
      s && (Te(y), h.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }));
    }).catch(() => {
      s && Te(Qt);
    }).finally(() => {
      s && ye(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (ri(y), y.boundProjectPath && _e(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, l(), v?.(), I();
    };
  }, [e, h, C]), x.useEffect(() => {
    if (typeof window > "u") return;
    const s = (l) => {
      const v = l.target;
      v && (v.tagName === "INPUT" || v.tagName === "TEXTAREA" || v.isContentEditable) || ((l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "z" ? (l.preventDefault(), l.shiftKey ? h.redo() : h.undo()) : (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "y" && (l.preventDefault(), h.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [h]), x.useEffect(() => {
    if (typeof window > "u" || T.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', l = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', v = (P) => {
      if (!P || typeof HTMLElement > "u" || !(P instanceof HTMLElement)) return !1;
      const O = P.tagName;
      return O === "INPUT" || O === "TEXTAREA" || O === "SELECT" || P.isContentEditable ? !0 : !!P.closest?.('[contenteditable="true"]');
    }, I = (P) => {
      if (!P || typeof Element > "u" || !(P instanceof Element)) return !1;
      if (P.closest?.(s))
        return !0;
      try {
        if (P.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, y = () => {
      if (typeof document > "u") return !1;
      const P = $.current ? [$.current, document] : [document];
      for (const O of P) {
        if (O.querySelector(l))
          return !0;
        try {
          if (O.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, S = (P) => {
      P.key === "Escape" && (P.defaultPrevented || Bt || We || Ct || Pt || _ || Ce || at || nt || v(P.target) || I(P.target) || typeof document < "u" && (v(document.activeElement) || I(document.activeElement)) || y() || (P.preventDefault(), T.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", S, !1), () => window.removeEventListener("keydown", S, !1);
  }, [
    T.expandedZone,
    T.restoreExpandedZone,
    Bt,
    We,
    Ct,
    Pt,
    _,
    Ce,
    at,
    nt
  ]), x.useEffect(() => {
    if (!Et) return;
    const s = B.project.settings.fps, l = un(B.project, 15), v = setInterval(() => {
      const I = h.getSnapshot().project.playhead.value, y = I + 2 >= l ? 0 : I + 2;
      h.scrubPlayhead(G(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(v);
  }, [Et, B.project.settings.fps, h]);
  const { project: M } = B, ke = ot(M), Nt = ke?.id === Po?.clipId ? ke?.takes.find((s) => s.id === Po?.takeId) : void 0, ui = ke && Nt ? { ...ke, mediaRef: Nt.mediaRef } : ke, _o = M.nodeGraphs.find((s) => s.id === ke?.nodeGraphId) ?? M.nodeGraphs[0] ?? null, Je = M.pendingBotPatches ?? [], Mo = async (s) => {
    if (!(So || !e?.importMediaFiles)) {
      Co(!0);
      try {
        const l = await e.importMediaFiles(s);
        if (!l.length || h.getSnapshot().project.id !== M.id) return;
        if (h.importMediaFiles(l)) {
          wt((I) => ({ ...I, ...Object.fromEntries(l.map((y) => [y.filePath, y.playbackUrl])) }));
          const v = ot(h.getSnapshot().project);
          v && h.scrubPlayhead(v.timelineStart), U(`已导入 ${l.length} 个素材。`);
        }
      } catch (l) {
        Q(l instanceof Error ? l.message : "无法导入素材。");
      } finally {
        Co(!1);
      }
    }
  }, Bo = (s, l) => {
    const v = s.takeCandidates ?? [];
    h.addFalTakeCandidates(v, l), wt((I) => ({
      ...I,
      ...Object.fromEntries(v.flatMap((y) => {
        const S = s.playbackUrls?.[y.id];
        return S ? [[y.mediaRef.uri, S]] : [];
      }))
    }));
  }, pi = async (s) => {
    if (!At || !e?.falRunQueue || $e.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    $e.current = !0;
    try {
      const l = await e.falRunQueue(s);
      return l.ok && h.getSnapshot().project.id === s.projectId && (l.ledgerEntry && h.recordExternalGenerationCost(l.ledgerEntry), Bo(l, s.durationSec ?? 5)), l;
    } finally {
      $e.current = !1;
    }
  }, hi = async () => {
    if ($e.current) return;
    const l = h.getSnapshot().activeExecutionPlan?.steps.some((P) => P.enabledByUser && !P.cacheHit && P.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !At || !l) {
      const P = await h.executeActivePlanDemo();
      P && U(`离线演示 · ${P.messageZh}`);
      return;
    }
    const v = M.modelPoolConfig ?? Xt, I = Ra(v.customFalEndpoints).filter((P) => P.modality === "video" && v.enabledModelIds.includes(P.modelId));
    $e.current = !0;
    const y = [];
    let S = "";
    try {
      U("正在生成真实候选镜头…");
      const P = await h.executeActivePlanWithFal(async (O, R) => {
        const L = I.find((le) => le.modelId === O.providerId) ?? I.find((le) => le.category === "text-to-video");
        if (!L)
          return S = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: S } };
        const X = Math.min(45, Math.max(2, R?.clipDurationSec ?? 5)), H = R?.params, Z = await e.falRunQueue({
          projectId: M.id,
          clipId: O.targetClipIds[0] ?? "new-shot",
          prompt: R?.prompt || O.labelZh,
          endpointIds: [L.modelId],
          durationSec: X,
          resolution: "480p",
          confirmedMaxCostUsd: O.estimatedCostUsd,
          startImageUrl: typeof H?.startImageUrl == "string" ? H.startImageUrl : void 0,
          videoUrl: typeof H?.videoUrl == "string" ? H.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return Z.ok ? y.push({ result: Z, durationSec: X }) : S = Z.messageZh, {
          ledger: Z.ledgerEntry,
          result: {
            ok: Z.ok,
            actualCostUsd: Z.settledCostUsd,
            outputUri: Z.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: Z.messageZh
          }
        };
      });
      if (h.getSnapshot().project.id !== M.id) return;
      for (const O of y) Bo(O.result, O.durationSec);
      U(S || P?.messageZh || "生成任务未完成。");
    } catch (P) {
      Q(P instanceof Error ? P.message : "无法执行生成计划。");
    } finally {
      $e.current = !1;
    }
  }, Be = M.pendingNeedsMeCards ?? [], Eo = M.conflictSessions ?? [], Ao = M.conflictAuditLog ?? [], Xe = M.botPresence ?? [], mi = M.botActions ?? [], [gi, wo] = x.useState(
    () => N ?? Date.now()
  ), $t = N ?? gi;
  x.useEffect(() => {
    if (N !== void 0 || Xe.length === 0) return;
    wo(Date.now());
    const s = setInterval(() => {
      wo(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [N, Xe]);
  const fi = Xe.filter(
    (s) => pn(s, $t)
  ).length, Dt = qe?.patch ?? (Re ? Je.find((s) => s.patchId === Re) : Je.find((s) => !!s.gradeParams)) ?? null;
  x.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Be)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Be]);
  const No = x.useMemo(() => {
    const s = M.collaborationRoom ?? Ie(
      J,
      A ?? [],
      M.defaultResponderBotId
    );
    return s.messages.length === 0 && A && A.length > 0 ? { ...s, messages: [...A] } : s;
  }, [
    M.collaborationRoom,
    M.defaultResponderBotId,
    J,
    A
  ]), Ee = No.defaultResponderBotId ?? M.defaultResponderBotId ?? J.find((s) => s.isDefaultLead)?.botId ?? J[0]?.botId ?? null, vi = J.find((s) => s.botId === Ee) ?? null, Y = x.useMemo(
    () => J.filter(qo),
    [J]
  );
  x.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, l = M.id, v = B.projectChatEpoch;
    let I = !1, y = !1;
    go(void 0);
    const S = async () => {
      if (y || I) return;
      y = !0;
      const O = Ke.current, R = xt.current;
      try {
        const L = await s({ projectId: l });
        !I && !L.stale && !L.error && h.isCurrentChatSession(l, v) && O === Ke.current && R === xt.current && (Ke.current = L.bindingSignature, go(L.groupTitle), h.mergeOrcaGroupHistory(L.messages));
      } catch {
      } finally {
        y = !1;
      }
    };
    S();
    const P = window.setInterval(() => {
      document.hidden || S();
    }, 3e3);
    return window.addEventListener("focus", S), () => {
      I = !0, window.clearInterval(P), window.removeEventListener("focus", S);
    };
  }, [e, h, M.id, B.projectChatEpoch, ho]), x.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, l = be.current;
    let v = !1, I = !1, y, S = 1 / 0;
    const P = () => !v && h.isCurrentChatSession(M.id, B.projectChatEpoch), O = async (X, H) => {
      if (!P()) return;
      const { turnTag: Z, botName: le } = X.target, ee = H.status === "working";
      H.status !== "done" && !ee && (X.blocked = !0);
      const z = H.activitySteps, Le = z?.map((he) => he.kind === "tool" && he.state === "running").lastIndexOf(!0) ?? -1, ht = H.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Le >= 0 ? `正在运行：${z?.[Le]?.label}（第 ${Le + 1} 步）` : `正在思考下一步…${z?.length ? `（已记录 ${z.length} 步）` : ""}`, Gt = `msg_orca_${Z}`, mt = {
        recordHistory: !1,
        content: ee ? H.interimText : H.status === "done" ? H.replyText || `「${le}」已完成处理（未返回文本回复，可从「团队」菜单在 Orca 中查看详情）` : `无法获取「${le}」的回复：${H.error ?? "Orca 对话未完成。"}`,
        trace: {
          ...z ? { activitySteps: z } : {},
          thinkingSummary: ee ? ht : void 0,
          agentStatusDetail: H.agentStatusDetail ?? (ee ? "thinking" : H.status),
          completedAtMs: ee ? void 0 : Date.now()
        },
        toolCalls: ee && !z && !H.toolCalls.length ? void 0 : H.toolCalls.map(({ name: he, state: gt }, Ut) => ({
          callId: `${Z}_${Ut}`,
          toolName: he,
          argsPreview: "",
          outputSummary: gt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(gt) ? "failed" : /done|success|complete|finish/i.test(gt) ? "succeeded" : ee ? "running" : "interrupted"
        }))
      };
      if (H.status === "done") {
        const he = h.getCollaborationRoom().messages.find((Ut) => Ut.messageId === Gt);
        (!he?.turnTrace || await h.receiveChatActionReply({
          ...he,
          content: mt.content ?? he.content,
          turnTrace: { ...he.turnTrace, ...mt.trace, state: "done", toolCalls: mt.toolCalls ?? [] }
        }, e.importActionLocalMedia)) && P() && l.delete(Gt);
      } else h.updateCollaborationMessageTurnState(Gt, ee ? "working" : "blocked", mt);
    }, R = (X) => {
      if (!P() || I || ![...l.values()].some((Z) => !Z.blocked)) return;
      const H = Date.now() + X;
      H >= S || (clearTimeout(y), S = H, y = setTimeout(() => {
        S = 1 / 0, L();
      }, X));
    }, L = async () => {
      if (!(I || !P())) {
        I = !0;
        try {
          const X = [...l.values()].filter((Z) => Z.blocked ? !1 : Date.now() < Z.expiresAt ? !0 : (O(Z, { ...Z.target, status: "failed", error: "等待回复超时，请在 Orca 中查看。", toolCalls: [] }), !1)), H = (Z) => l.has(`msg_orca_${Z.turnTag}`);
          for (let Z = 0; Z < X.length && P(); Z += 5) {
            const le = X.slice(Z, Z + 5).filter(({ target: z }) => H(z));
            if (!le.length) continue;
            const ee = await s.call(e, { targets: le.map(({ target: z }) => z) }).catch((z) => ({
              ok: !1,
              error: z instanceof Error ? z.message : String(z)
            }));
            if (!P()) return;
            for (const z of le) {
              if (!H(z.target)) continue;
              const Le = ee.ok ? ee.replies.find((ht) => ht.requestId === z.target.requestId && ht.botId === z.target.botId) : void 0;
              Le ? (z.failures = 0, await O(z, Le)) : ++z.failures >= 3 && O(z, {
                ...z.target,
                status: "failed",
                toolCalls: [],
                error: ee.ok ? "Orca 未返回对应回执。" : ee.error
              });
            }
          }
        } finally {
          I = !1, R(1e3);
        }
      }
    };
    return ct.current = R, R(500), () => {
      v = !0, clearTimeout(y), ct.current = () => {
      };
    };
  }, [e, M.id, B.projectChatEpoch, h]);
  const bi = x.useMemo(
    () => ya({
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Qe?.runtimeReachable,
      linkedBotCount: Y.length
    }),
    [Y.length, Qe?.runtimeReachable]
  );
  x.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: K,
      activeProjectRevision: M.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Ee,
      linkedStudioBots: Y.map((s) => s.botId),
      permissionMode: M.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Be.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    K,
    M.revision,
    o,
    Ee,
    Y,
    M.permissionMode,
    Be
  ]);
  const Oe = () => {
    if (e?.discoverStudioBots) {
      ye(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: K
      }).then((s) => {
        Ke.current = s.groupBindingSignature;
        const l = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Te(s), lt(l), bo(s?.probeDurationMs), h.syncDiscoveredStudioBots(l), ae(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ye(!1);
      });
      return;
    }
    Lt();
  }, yi = (s, l, v) => {
    const y = J.find((S) => S.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: K,
        action: l,
        attachVideoStudioMcp: v
      }).then((S) => {
        Pe(null), de(S.ok ? "success" : "error"), ae(S.messageZh), S.ok && Oe();
      });
      return;
    }
    lt(
      (S) => S.map((P) => {
        if (P.botId !== s) return P;
        const O = l === "bind", R = O && (P.signals.hasVideoStudioMcp || !!v);
        return {
          ...P,
          linkState: O ? R ? "linked_ready" : "needs_mcp_setup" : P.signals.hasVideoStudioMcp || P.signals.installedOvsSkills.length > 0 || P.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...P.signals,
            hasVideoStudioMcp: R,
            explicitProjectBinding: O
          }
        };
      })
    ), Pe(null), de("success"), ae(
      l === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, $o = () => {
    const s = J.filter(
      (S) => S.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const l = s.filter((S) => S.linkState !== "unrelated_hidden"), v = s.filter((S) => S.linkState === "unrelated_hidden"), I = (S) => ({
      botId: S.botId,
      displayName: S.displayName,
      agent: S.agent,
      specialtySummary: S.specialtySummary,
      hasVideoStudioMcp: S.signals.hasVideoStudioMcp,
      installedOvsSkills: [...S.signals.installedOvsSkills],
      soulCapabilityTag: S.signals.soulCapabilityTag,
      paused: S.paused,
      linkState: S.linkState,
      ...S.hostLabel !== void 0 ? { hostLabel: S.hostLabel } : {},
      ...S.isRemoteHost !== void 0 ? { isRemoteHost: S.isRemoteHost } : {},
      ...S.server !== void 0 ? { server: S.server } : {}
    }), y = [];
    return l.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: l.map(I)
    }), v.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ve,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: v.map(I)
    }), y;
  }, Do = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      po(!0), re(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ve),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, l]) => {
        Rt(s), uo(
          l.length > 0 ? l : $o()
        );
      }).catch((s) => {
        re(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        po(!1);
      });
      return;
    }
    k || uo($o());
  }, Ot = (s) => {
    As(s), re(null), ne(null), co(!0), Do();
  }, ki = (s) => {
    if (re(null), e?.importOrcaGroupToProject) {
      Ne(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: K
      }).then((R) => {
        rt(R), Mt(R.groupName), ue("success"), ne(
          R.messageZh ?? `已成功接入并绑定团队「${R.groupName}」。`
        ), R.defaultResponderBotId && h.setDefaultResponderBotId(R.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: R.linkedBotIds
        }), Oe();
      }).catch((R) => {
        re(
          R instanceof Error ? R.message : "接入团队失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    const l = lo.find((R) => R.groupId === s.groupId), v = [
      ...l?.members ?? [],
      ...J.filter((R) => R.origin === "orca_real_bot").map((R) => ({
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
      }))
    ], I = new Map(v.map((R) => [R.botId, R])), y = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((R) => I.get(R)).filter((R) => !!R) : l?.members ?? [];
    if (y.length === 0) {
      re("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const S = y.find((R) => R.botId === s.defaultResponderBotId) ?? y[0], P = s.groupName ?? l?.name ?? "Orca 协作群", O = y.map((R) => R.displayName);
    Mt(P), S && h.setDefaultResponderBotId(S.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((R) => R.botId)
    }), rt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ve,
      groupName: P,
      linkedBotIds: y.map((R) => R.botId),
      defaultResponderBotId: S?.botId ?? null,
      memberStatuses: y.map((R, L) => ({
        roleKey: `group-member-${L + 1}`,
        requestedName: R.displayName,
        displayName: R.displayName,
        botId: R.botId,
        state: R.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: R.botId === S?.botId,
        hasVideoStudioMcp: R.hasVideoStudioMcp
      })),
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Qo(
          P,
          O,
          K
        )
      } : {},
      messageZh: `已接入团队「${P}」（共 ${y.length} 位成员：${O.join("、")}），默认负责人已设为「${S?.displayName ?? "默认负责人"}」。`
    }), ue("success"), ne(
      `已接入团队「${P}」（共 ${y.length} 位成员：${O.join("、")}），默认负责人已设为「${S?.displayName ?? "默认负责人"}」。`
    );
  }, Oo = async (s) => {
    rt(s), Rt(s.modeUsed), Mt(s.groupName);
    const l = s.linkedBotIds.length, v = s.memberStatuses.length > 0 && l === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || v) {
      Tt(!1), ue("success"), ne(
        s.messageZh ?? `团队「${s.groupName}」全部 ${l} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Oe();
      return;
    }
    const I = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await je(I) : !1) ? (Tt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ue("info"), ne(
      s.targetHintZh ?? s.messageZh ?? ft
    )) : (ue("warning"), ne(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ue("info"), ne(
      s.targetHintZh ?? s.messageZh ?? ft
    ))) : (Tt(!0), ue("warning"), ne(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Oe();
  }, Ii = (s) => {
    if (re(null), e?.provisionTeamFromTemplate) {
      Ne(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: K
      }).then((L) => Oo(L)).catch((L) => {
        re(
          L instanceof Error ? L.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    const l = Sa(s.templateId);
    if (!l) return;
    const v = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? l.members.filter((L) => s.selectedRoleKeys.includes(L.roleKey)) : l.members, I = s.groupName?.trim() || l.defaultGroupName, y = v.map((L, X) => {
      const H = s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName;
      return {
        roleKey: L.roleKey,
        requestedName: H,
        displayName: H,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : X === 0,
        hasVideoStudioMcp: !1
      };
    }), S = v.map((L, X) => ({
      name: s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName,
      purpose: L.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : X === 0
    })), P = Ca({
      groupName: I,
      members: S,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), O = S.map(
      (L) => Pa({
        name: L.name,
        purpose: L.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), R = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: P,
      targetHintZh: ft,
      offerCommands: O,
      modeUsed: ve,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...ve === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Qo(
          I,
          y.map((L) => L.displayName),
          K
        )
      } : {},
      messageZh: ft
    };
    Oo(R);
  }, Si = (s) => {
    if (re(null), e?.refreshTemplateProvisioningStatus) {
      Ne(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: K
      }).then((l) => {
        rt(l), Rt(l.modeUsed);
        const v = l.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        ue(v > 0 ? "success" : "info"), ne(
          l.messageZh ?? `已刷新：当前已就绪 ${v} / ${l.memberStatuses.length}。`
        ), l.linkedBotIds.length > 0 && Oe();
      }).catch((l) => {
        re(
          l instanceof Error ? l.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ne(!1);
      });
      return;
    }
    ue("info"), ne(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Ci = (s, l) => {
    const v = async (I) => {
      if (!I.ok) {
        Pe(I.botPromptText || null), de("error"), ae(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        _t(!1), Pe(null), de("success"), ae(I.messageZh);
        return;
      }
      if (Pe(I.botPromptText), !await je(I.botPromptText)) {
        _t(!0), de("warning"), ae(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (_t(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        de("warning"), ae(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      de("info"), ae(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: l }).then((I) => v(I)).catch((I) => {
        Pe(null), de("error"), ae(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = ka({ name: s, purpose: l }), y = Ia(s);
      v({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: y,
        messageZh: y
      });
    } catch (I) {
      Pe(null), de("error"), ae(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, jo = (s) => {
    h.setDefaultResponderBotId(s, {
      roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Y.map((v) => v.botId)
    }), lt(
      (v) => v.map((I) => ({ ...I, isDefaultLead: I.botId === s }))
    );
    const l = J.find((v) => v.botId === s);
    U(
      `已将「${l?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, jt = async (s) => {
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
    return Vs(l), l;
  }, Lo = async (s, l) => {
    const v = be.current, I = () => be.current === v && h.isCurrentChatSession(M.id, B.projectChatEpoch);
    if (!I()) return;
    vo(({ [s]: S, ...P }) => P);
    let y;
    try {
      const S = M.tracks.flatMap((O) => O.clips), P = await e?.sendRoomMessage?.({
        ...l,
        sourceCarrier: o,
        requireOrca: !0,
        projectContext: {
          name: M.name.slice(0, 256),
          width: M.settings.width,
          height: M.settings.height,
          fps: M.settings.fps,
          clipCount: S.length,
          durationSec: S.reduce((O, R) => Math.max(
            O,
            He(R.timelineStart) + He(R.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Ee ?? void 0,
          liveProject: M
        }
      });
      if (!I()) return;
      if (P?.dispatchedTargets?.length) {
        const O = Date.now() + 6e5;
        for (const R of P.dispatchedTargets)
          v.set(`msg_orca_${R.turnTag}`, { target: R, expiresAt: O, failures: 0, blocked: !1 });
        h.appendCollaborationMessages(P.dispatchedTargets.map((R) => ({
          messageId: `msg_orca_${R.turnTag}`,
          senderType: "bot",
          senderId: R.botId,
          senderName: R.botName,
          content: `已发送给「${R.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [R.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: R.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: R.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: R.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), J, !1), ct.current(500);
      }
      P?.failedTargets?.length ? y = { error: P.error || P.messageZh, botIds: P.failedTargets.map(({ botId: O }) => O) } : !P?.ok || !P.messageId ? y = { error: P?.error ?? P?.messageZh ?? "当前工作台无法发送 Orca 消息。" } : P.dispatchedTargets?.length || (y = { messageId: P.messageId });
    } catch (S) {
      y = { error: S instanceof Error ? S.message : String(S), botIds: l.explicitMentions };
    }
    if (y && I()) {
      const S = y;
      vo((P) => ({ ...P, [s]: S }));
    }
  }, Fo = async (s) => {
    Q(null);
    const l = ms(s.content);
    if (l === "/handoff-orca") {
      await jt();
      return;
    }
    if (!Yt(l) && Y.length > 0) {
      const I = `msg_u_${crypto.randomUUID()}`;
      h.appendCollaborationMessages([{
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
      }], J, !1), await Lo(I, s);
      return;
    }
    const v = h.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Ue(Ee)
    );
    if (!v.ok) {
      Q(v.messageZh);
      return;
    }
    Yt(l) && U(v.summaryZh), v.linkedPatchId && pe(v.linkedPatchId);
  }, Lt = () => {
    if (!e?.probeOrcaHost) {
      Te(Qt);
      return;
    }
    ye(!0), e.probeOrcaHost().then((s) => {
      Te(s), h.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      ye(!1);
    });
  }, Pi = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Lt();
    });
  }, Ft = async () => {
    const s = K ?? h.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const l = await e.bindAndWatchProjectFile(
        h.getSnapshot().project,
        s
      );
      return l.ok && l.filePath ? (_e(l.filePath), h.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: l.filePath,
        liveSyncPhase: "watching"
      }), De(`已绑定 Live Sync：${l.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(l.filePath).then((v) => {
        h.setGitHubBinding(v);
      }).catch(() => {
      }), l.filePath) : null;
    }
    return s;
  }, Ri = async () => {
    pt(!0), Me(null);
    try {
      const s = await Ft();
      if (!s)
        return Me(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const l = s.split(/[/\\]/).pop() ?? s;
      return Me(
        `已保存到独立工程目录（${l}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Me(It(s)), null;
    } finally {
      pt(!1);
    }
  }, Go = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (h.applyExternalProjectDocument(s.project), h.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), _e(s.filePath), De(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((l) => {
        h.setGitHubBinding(l);
      }));
    });
  }, Uo = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(h.getSnapshot().project, K, s).then((l) => {
      l.ok && l.filePath && (l.filePath !== K && h.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: l.filePath, liveSyncPhase: "watching" }), _e(l.filePath), De(`已保存：${l.filePath.split(/[/\\]/).pop()}`));
    });
  }, xi = (s) => {
    xo(!0), Q(null), h.runFourBotDemoPipeline({ templateId: s }).then((l) => {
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
      h.appendCollaborationMessages([I], J), U(
        `${l.messageZh}（耗时 ${(l.elapsedMs / 1e3).toFixed(2)}s）`
      ), l.patchIds[0] && pe(l.patchIds[0]);
    }).finally(() => {
      xo(!1);
    });
  }, Ti = (s, l) => {
    pt(!0), Me(null), Xn({
      action: s,
      options: l,
      store: h,
      hostAdapter: e,
      boundProjectPath: K,
      bindProject: Ft
    }).then((v) => {
      Me(v.statusMessage);
    }).catch((v) => {
      Me(It(v));
    }).finally(() => {
      pt(!1);
    });
  }, Ho = (s) => {
    Q(null);
    const l = h.acceptBotPatch(s);
    if (!l.ok) {
      Q(l.error ?? "采纳提案失败");
      return;
    }
    Re === s && pe(null), U("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Ye = (s, l, v) => {
    if (Q(null), l.actionType === "apply_conflict_candidate" && s.conflictId) {
      const I = typeof l.payload?.candidateId == "string" ? l.payload.candidateId : void 0, y = h.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: h.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: I
      });
      y.ok ? (xe(null), U(
        `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : Q(y.messageZh);
      return;
    }
    if (l.actionType === "approve_plan" || l.actionType === "downgrade_local" || l.actionType === "raise_cap" || l.actionType === "cancel") {
      const I = typeof l.payload?.timelineProposalId == "string" ? l.payload.timelineProposalId : null;
      if (I) {
        if (l.actionType === "cancel")
          h.rejectTimelineEditProposal(I), U("已取消本次时间线提案，原镜头保持不变。");
        else if (l.actionType === "approve_plan") {
          const S = h.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          S.ok ? U("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(S.messageZh);
        } else {
          const S = h.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          S.ok ? U("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(S.messageZh);
        }
        return;
      }
      const y = h.getSnapshot().activeExecutionPlan;
      if (y && (!s.planId || y.planId === s.planId)) {
        const S = typeof l.payload?.runCostCapUsd == "number" ? l.payload.runCostCapUsd : void 0, P = h.approveExecutionPlan({
          plan: y,
          action: l.actionType,
          ...v ? { stepOverrides: v } : {},
          ...S !== void 0 ? { raisedRunCostCapUsd: S } : {}
        });
        if (!P.ok) {
          Q(P.messageZh);
          return;
        }
        if (P.cancelled) {
          U(P.messageZh);
          return;
        }
        hi();
        return;
      }
      if (l.payload?.redoBots) {
        h.dismissNeedsMeCard(s.decisionId), U("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      h.dismissNeedsMeCard(s.decisionId), U("已按你的选择处理待决策项。");
    }
  }, Zo = (s, l) => {
    const v = l.trim();
    if (!v) return;
    if (v.includes("本地") || v.includes("免费") || v.includes("0")) {
      const y = s.options.find((S) => S.actionType === "downgrade_local");
      if (y) {
        Ye(s, y);
        return;
      }
    }
    if (v.includes("取消") || v.includes("停止") || v.includes("保留")) {
      const y = s.options.find((S) => S.actionType === "cancel");
      if (y) {
        Ye(s, y);
        return;
      }
    }
    const I = s.options.find((y) => y.recommended) ?? s.options[0];
    I && (Ye(s, I), U(`已收到自由回复「${v}」，按推荐路径继续执行。`));
  }, Vo = (s) => {
    const l = h.rollbackConflictResolution({
      auditId: s,
      expectedRevision: h.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!l.ok) {
      Q(l.messageZh);
      return;
    }
    Q(null), U(
      `已一键撤销合并（耗时 ${l.elapsedMs}ms），原有时间线与 ${l.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, _i = async (s, l) => {
    let v = l?.overlayAssets;
    if (s === "local-render" && !v && e?.captureOverlayAssets) {
      const y = h.getSnapshot().project, S = h.exportProvider.createDefaultLocalRenderSpec(y, l?.localRender);
      v = await e.captureOverlayAssets(y, S, {
        outputDir: l?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    h.planExport(s, { ...l, overlayAssets: v });
    const I = h.getSnapshot().lastExportPreview;
    if (e && I) {
      const y = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${I.fileName}.txt` : I.fileName,
        mimeType: I.mimeType,
        ...y ? { bytes: y.encode(I.content) } : {}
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
      className: `workbench-root aio-workbench-root ${F.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: T.layoutStyle,
      "data-theme": oe,
      "data-locale": j,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(F.embedBotChat),
      "data-resizing": String(T.isResizing),
      "data-expanded-zone": T.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ W.jsx(
          hn,
          {
            projectName: M.name,
            locale: j,
            carrierMode: o,
            linkedGroupLabel: mo ?? (Y.length > 0 ? `Orca 协作群 · ${Y.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: vi?.displayName ?? null,
            splitCompareOpen: ce,
            pluginProposalsOpen: nt,
            orcaConnection: M.orcaConnection,
            orcaHostProbe: Qe,
            activeBotCount: fi,
            pendingProposalCount: Je.length,
            pendingNeedsMeCount: Be.length,
            githubBinding: M.githubBinding,
            orcaPopoverOpen: _,
            githubPopoverOpen: Ce,
            systemPopoverOpen: at,
            onRenameProject: (s) => h.renameProject(s),
            onToggleOrcaPopover: () => {
              Ve(!1), ze(!1), V((s) => !s);
            },
            onToggleGitHubPopover: () => {
              Ve(!1), ze(!1), Ze((s) => !s);
            },
            onToggleSplitCompare: () => se((s) => !s),
            onTogglePluginProposals: () => {
              Ve(!1), ze((s) => !s);
            },
            onOpenExportModal: () => {
              Xs("otio"), yo(!0);
            },
            onToggleLocale: () => q((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              V(!1), Ze(!1), ze(!1), Ve((s) => !s);
            }
          }
        ),
        !F.embedBotChat && /* @__PURE__ */ W.jsx(
          mn,
          {
            open: nt,
            locale: j,
            pendingPatches: Je,
            pendingNeedsMeCards: Be,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: Eo,
            autoApprovePolicy: M.autoApprovePolicy,
            conflictAuditLog: Ao,
            rolledBackAuditIds: M.rolledBackAuditIds ?? [],
            activeComparePatchId: ce ? Dt?.patchId ?? null : null,
            activeCompareCandidateId: ce ? qe?.candidateId ?? null : null,
            onClose: () => ze(!1),
            onAcceptPatch: Ho,
            onRejectPatch: (s) => {
              h.rejectBotPatch(s), Re === s && pe(null);
            },
            onToggleComparePatch: (s) => {
              xe(null), ce && Re === s ? se(!1) : (pe(s), se(!0));
            },
            onSelectNeedsMeOption: Ye,
            onFreeformNeedsMeReply: Zo,
            onToggleSplitCompareCandidate: (s, l) => {
              ce && qe?.candidateId === s ? (se(!1), xe(null)) : (pe(null), xe({ candidateId: s, patch: l }), se(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              h.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Vo
          }
        ),
        /* @__PURE__ */ W.jsx(
          gn,
          {
            open: _,
            locale: j,
            projectName: M.name,
            orcaHostProbe: Qe,
            orcaConnection: M.orcaConnection,
            discoveredBots: J,
            boundProjectPath: K,
            probing: To,
            onClose: () => V(!1),
            onRecheckHost: Lt,
            onOpenOrcaApp: jt,
            onImportTeam: () => {
              V(!1), Ot("import-group");
            },
            onBindAndWatchProject: Ft,
            onCopyText: je
          }
        ),
        /* @__PURE__ */ W.jsx(
          fn,
          {
            open: Ce,
            locale: j,
            githubBinding: M.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(K) ? null : K,
            busy: li,
            statusMessage: di,
            onClose: () => Ze(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Ri : void 0,
            onRunAction: Ti
          }
        ),
        /* @__PURE__ */ W.jsx(
          vn,
          {
            open: at,
            locale: j,
            revision: M.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: K,
            diagnostics: ni,
            statusNote: ci,
            onClose: () => Ve(!1),
            onOpenProjectFile: e?.openProjectFile ? Go : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                ut(!1), Ro(void 0), wt({}), se(!1), U(null), Q(null), _e(s.orcaConnection?.boundProjectPath ?? null), De("已新建工程"), h.applyExternalProjectDocument(s);
              }).catch((s) => {
                De(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Uo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Uo(!0) : void 0,
            onOpenModelSettings: () => dt(!0)
          }
        ),
        /* @__PURE__ */ W.jsxs(
          "div",
          {
            className: `aio-main-stage ${F.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              F.embedBotChat && /* @__PURE__ */ W.jsx(
                bn,
                {
                  canUndoChatActions: (s) => h.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    h.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    h.adoptChatActions(s, e?.importActionLocalMedia);
                  },
                  locale: j,
                  demoBusy: si,
                  demoStatusMessage: ii,
                  pendingPatches: Je,
                  takeProposals: B.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: ce ? Dt?.patchId ?? null : null,
                  activeCompareCandidateId: ce ? qe?.candidateId ?? null : null,
                  guardrailMessage: ai,
                  permissionMode: M.permissionMode,
                  budgetGuard: M.budgetGuard,
                  costLedger: M.costLedger,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: Be,
                  conflictSessions: Eo,
                  autoApprovePolicy: M.autoApprovePolicy,
                  conflictAuditLog: Ao,
                  rolledBackAuditIds: M.rolledBackAuditIds,
                  roomTitle: mo,
                  orcaGroupTitle: Gs,
                  roomMode: Y.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Qe?.runtimeReachable,
                  discoveredBots: J,
                  defaultResponderBotId: Ee,
                  roomMessages: No.messages,
                  harnessManifest: bi,
                  continueInOrcaNote: Zs,
                  orcaDispatchFeedback: fo,
                  queuedFollowUps: zs,
                  nativeFollowUp: Y.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: jo,
                  onOpenManageBotsDrawer: () => ro(!0),
                  onOpenImportOrcaGroupWizard: () => Ot("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Ot("create-template"),
                  onContinueInOrca: jt,
                  canRetryOrcaReply: (s) => !!be.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const l = be.current.get(s);
                    l?.blocked && (l.blocked = !1, l.failures = 0, l.expiresAt = Date.now() + 2 * 6e4, h.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: `正在重新获取「${l.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), ct.current(0));
                  },
                  onRetryOrcaDispatch: (s) => {
                    const l = fo[s.messageId];
                    l && "error" in l && Lo(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: l.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Fo,
                  onInterruptTurn: (s) => {
                    const l = be.current.delete(s);
                    h.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !l }), U(l ? "已停止获取此轮回复，可在 Orca 中查看执行状态。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Ks((l) => [...l, s]), U(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: xi,
                  onSendInstruction: (s) => void Fo({ content: s }),
                  onAcceptPatch: Ho,
                  onRetryPatch: (s) => {
                    h.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    h.rejectBotPatch(s), Re === s && pe(null);
                  },
                  onToggleComparePatch: (s) => {
                    xe(null), ce && Re === s ? se(!1) : (pe(s), se(!0));
                  },
                  onPromoteTakeProposal: (s, l) => {
                    h.promoteTake(s, l);
                  },
                  onChangePermissionMode: (s) => {
                    h.setExecutionPermissionMode(s), U({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, l) => {
                    const v = M.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(v, l);
                    h.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: l,
                      cycleCostCapUsd: I
                    }), U(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${l.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    Q(null);
                    const s = h.runDemoCostApprovalScenario();
                    U(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    Q(null);
                    const s = h.runDemoMultiBotConflictScenario();
                    U(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    Q(null), h.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && U(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Ye,
                  onFreeformNeedsMeReply: Zo,
                  onToggleSplitCompareCandidate: (s, l) => {
                    ce && qe?.candidateId === s ? (se(!1), xe(null)) : (pe(null), xe({ candidateId: s, patch: l }), se(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    h.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Vo,
                  shotRoutingPreview: qs,
                  onOpenModelSettings: () => dt(!0),
                  onTriggerShotRoutingPreview: () => {
                    Q(null);
                    const s = h.previewShotModelRouting(!0);
                    Qs(s);
                    const l = s.filter(
                      (I) => I.chosenChannel === "local_motion_graphic_ae"
                    ).length, v = s.reduce(
                      (I, y) => I + y.estimatedCostUsd,
                      0
                    );
                    U(
                      `智能选模完成：${l} 个镜头使用本地动效 $0.00，${s.length - l} 个镜头选用已勾选的 fal 模型（预估 $${v.toFixed(2)}）。${s.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              F.embedBotChat && T.expandedZone === "none" && /* @__PURE__ */ W.jsx(
                zt,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: j === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: T.leftHubWidth,
                  min: T.bounds.leftMin,
                  max: T.bounds.leftMax,
                  onResizeStart: () => T.setIsResizing(!0),
                  onResize: T.setLeftHubWidth,
                  onResizeEnd: () => T.setIsResizing(!1),
                  onReset: T.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ W.jsx(
                yn,
                {
                  locale: j,
                  embedBotChat: F.embedBotChat,
                  project: M,
                  activeClip: ui,
                  auditioning: !!Nt,
                  activeGraph: _o,
                  playbackUrls: oi,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: K,
                  luts: M.luts,
                  playhead: M.playhead,
                  isPlaying: Et,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: ko,
                  splitCompareOpen: ce,
                  splitPositionPct: ei,
                  comparePatch: Dt,
                  isExpanded: T.expandedZone === "preview",
                  onToggleExpand: T.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Mo(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Go : void 0,
                  onGenerateFirstShot: () => {
                    T.restoreExpandedZone(), fe(!0), we((s) => s + 1);
                  },
                  onTogglePlay: () => ut((s) => !s),
                  onUndo: () => h.undo(),
                  onRedo: () => h.redo(),
                  onToggleCursorsHidden: () => Ys((s) => !s),
                  onToggleSplitCompare: () => se((s) => !s),
                  onChangeSplitPosition: ti
                }
              ),
              ge && T.expandedZone === "none" && /* @__PURE__ */ W.jsx(
                zt,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: j === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: T.rightDrawerWidth,
                  min: T.bounds.rightMin,
                  max: T.bounds.rightMax,
                  onResizeStart: () => T.setIsResizing(!0),
                  onResize: T.setRightDrawerWidth,
                  onResizeEnd: () => T.setIsResizing(!1),
                  onReset: T.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ W.jsx(
                kn,
                {
                  generationCard: /* @__PURE__ */ W.jsx(
                    In,
                    {
                      project: M,
                      clip: ke,
                      focusPrompt: Se,
                      queueAvailable: !!e?.falRunQueue,
                      ready: At,
                      quote: e?.falQuote,
                      run: pi,
                      adopt: (s) => {
                        const l = h.adoptFalTake(s);
                        return l && ut(!1), l;
                      },
                      audition: (s, l) => {
                        ut(!1), Ro({ clipId: s, takeId: l }), h.selectClip(s);
                        const v = ot(h.getSnapshot().project);
                        v && h.scrubPlayhead(v.timelineStart);
                      },
                      openSettings: () => dt(!0)
                    }
                  ),
                  locale: j,
                  connectedMemberCount: Y.filter((s) => !s.paused).length,
                  open: ge,
                  project: M,
                  activeClip: ke,
                  activeGraph: _o,
                  luts: M.luts,
                  onToggleOpen: () => fe((s) => !s),
                  onUpdateColorGrade: (s, l, v) => h.updateColorGrade(s, l, v),
                  onUpdateLut3d: (s, l, v, I) => h.updateLut3d(s, l, v, I),
                  onUpdateAudioMix: (s, l, v) => {
                    const I = M.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
                    h.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: l,
                        attenuationDb: v,
                        bgmTrackIds: I
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    h.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, l) => {
                    h.renderAeMotionLayer(s, l);
                  },
                  onSetClipTransition: (s, l, v) => {
                    h.setClipTransition(s, l, v);
                  },
                  onApplyCommercialMotion: (s, l, v) => {
                    h.applyCommercialMotionTemplate(s, l, v);
                  },
                  onClearCommercialMotion: (s) => {
                    h.clearCommercialMotionTemplate(s);
                  },
                  onApplyMotion3D: (s, l) => {
                    h.applyMotion3DScene(s, l);
                  },
                  onClearMotion3D: (s) => {
                    h.clearMotion3DScene(s);
                  },
                  onApplyProgrammaticMotion: (s, l, v) => {
                    h.applyProgrammaticMotionTemplate(s, l, v);
                  },
                  onClearProgrammaticMotion: (s) => {
                    h.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: Us,
                  onApplyMathExplainer: (s, l) => {
                    h.applyMathExplainerScene(s, l);
                  },
                  onClearMathExplainer: (s) => {
                    h.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, l, v) => {
                    h.upsertSubtitleCue(s, l, v);
                  }
                }
              )
            ]
          }
        ),
        T.expandedZone === "none" && /* @__PURE__ */ W.jsx(
          zt,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: j === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: T.timelineHeight,
            min: T.bounds.timelineMin,
            max: T.bounds.timelineMax,
            onResizeStart: () => T.setIsResizing(!0),
            onResize: T.setTimelineHeight,
            onResizeEnd: () => T.setIsResizing(!1),
            onReset: T.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ W.jsx(
          Sn,
          {
            onImportMedia: e?.importMediaFiles ? () => void Mo() : void 0,
            importingMedia: So,
            locale: j,
            project: M,
            tracks: M.tracks,
            playhead: M.playhead,
            selectedClipId: M.selectedClipId ?? null,
            botPresence: Xe,
            botActions: mi,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: $t,
            trackDensity: T.trackDensity,
            onChangeTrackDensity: T.setTrackDensity,
            isExpanded: T.expandedZone === "timeline",
            onToggleExpand: T.toggleExpandTimeline,
            onSelectClip: (s) => h.selectClip(s),
            onScrubPlayhead: (s) => h.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => h.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, l) => h.splitClipAtFrame(s, l),
            onMoveClip: (s, l, v) => h.moveClip(s, l, v),
            onTrimClip: (s, l, v) => h.trimClip(s, l, v),
            onRippleDeleteClip: (s) => h.rippleDeleteClip(s),
            onCloseTrackGaps: (s) => h.closeTrackGaps(s),
            onSnapCutsToBeats: () => {
              h.snapCutsToBeats({ redetect: !0 });
            },
            onToggleTrackSolo: (s) => h.toggleTrackSolo(s),
            onToggleTrackMute: (s) => h.toggleTrackMute(s),
            onToggleTrackLock: (s) => h.toggleTrackLock(s),
            onAddVideoTrack: () => {
              h.addVideoTrack();
            },
            onAddAudioTrack: () => {
              h.addAudioTrack();
            },
            onInsertMediaClip: (s, l) => {
              h.insertMediaClip(s, l);
            },
            onUpsertSubtitleCue: (s, l, v) => {
              h.upsertSubtitleCue(s, l, v);
            },
            onUndo: () => h.undo(),
            onRedo: () => h.redo(),
            onBeginTimelineTransaction: () => h.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              h.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ W.jsx(
          Cn,
          {
            presence: Xe,
            containerRef: $,
            hidden: ko,
            nowMs: $t
          }
        ),
        /* @__PURE__ */ W.jsx(
          Pn,
          {
            hostAdapter: e,
            project: M,
            open: Bt,
            initialFormat: Js,
            manifests: M.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: h.exportProvider,
            onClose: () => yo(!1),
            onPlanExport: _i
          }
        ),
        /* @__PURE__ */ W.jsx(
          Rn,
          {
            open: We,
            locale: j,
            modelPoolConfig: M.modelPoolConfig,
            budgetGuard: M.budgetGuard,
            costLedger: M.costLedger,
            cycleSpentUsd: M.cycleSpentUsd,
            onClose: () => dt(!1),
            onUpdateModelPool: (s) => {
              const l = h.updateModelPoolConfig(s);
              U(
                `已更新模型池配置：共勾选 ${l.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const l = h.updateBudgetGuard(s);
              U(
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
        F.embedBotChat && /* @__PURE__ */ W.jsx(
          xn,
          {
            open: Ct,
            locale: j,
            discoveredBots: J,
            defaultResponderBotId: Ee,
            probeDurationMs: Ws,
            refreshing: To,
            statusMessage: _s,
            statusTone: Ms,
            handoffPromptText: Bs,
            autoExpandPrompt: Ls,
            onClose: () => ro(!1),
            onRefresh: Oe,
            onAuthorizeBot: yi,
            onSetDefaultLead: jo,
            onProposeNewBot: Ci,
            onCopyPrompt: je
          }
        ),
        F.embedBotChat && /* @__PURE__ */ W.jsx(
          Tn,
          {
            open: Pt,
            initialTab: Es,
            locale: j,
            provisioningMode: ve,
            existingGroups: lo,
            discoveredBots: J,
            loadingGroups: ws,
            busy: Ns,
            provisioningResult: ho,
            statusMessage: Ds,
            statusTone: Os,
            errorMessage: Fs,
            autoExpandPrompt: js,
            onClose: () => co(!1),
            onRefreshGroups: Do,
            onImportGroup: ki,
            onProvisionTemplate: Ii,
            onRefreshTemplateStatus: Si,
            onCopyGuidedSetup: je,
            onOpenOrcaApp: Pi
          }
        )
      ]
    }
  );
}
const sr = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "30de15c1d2111a61b8717701b60e622a391baa54",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: xa
});
function ir(m, e) {
  const o = Mi.createRoot(m);
  return o.render(zo.createElement(ls, e)), {
    rerender(t) {
      o.render(zo.createElement(ls, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  rr as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  cr as ActiveStudioSessionPointerSchema,
  lr as BANNED_TEAM_JARGON_TOKENS,
  ie as BOT_ROLE_DEFAULTS,
  dr as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  zi as BotActionEventSchema,
  ur as BotDrivenParameterPatchSchema,
  Vi as BotPresenceStateSchema,
  pr as CLIP_TRANSITION_PRESET_IDS,
  qr as COMMERCIAL_MOTION_TEMPLATES,
  Qr as COMMERCIAL_MOTION_TEMPLATE_IDS,
  hr as ClipTransitionPresetIdSchema,
  ps as ClipTransitionSchema,
  mr as CollaborationRoomStateSchema,
  bs as CommercialMotionBaseParamsSchema,
  vs as CommercialMotionTemplateIdSchema,
  gr as DEFAULT_FAL_MODEL_CATALOG,
  Xt as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  fr as DEFAULT_POSTPROCESSING_STACK,
  Wi as GitHubBindingStateSchema,
  vr as GitHubBotActionRequestSchema,
  br as MATH_EXPLAINER_TEMPLATES,
  yr as MATH_EXPLAINER_TEMPLATE_IDS,
  kr as MIT_GL_TRANSITION_MANIFEST,
  Jr as MOTION_3D_PRESETS,
  Ir as MOTION_3D_PRESET_IDS,
  Fi as MathExplainerSceneSchema,
  Ei as Motion3DPresetIdSchema,
  ds as Motion3DSceneSchema,
  Cn as MultiBotCursorLayer,
  Sr as NeedsMeDecisionCardSchema,
  ba as ORCA_PLUGIN_INSTALL_COMMAND,
  xa as OVS_CORE_SCHEMA_VERSION,
  Cr as OrcaBotServerInfoSchema,
  Pr as OrcaHostProbeResultSchema,
  Rr as OrcaHostProbeResultV2Schema,
  xr as PRESET_VIDEO_TEAM_TEMPLATES,
  Xr as PROGRAMMATIC_MOTION_TEMPLATES,
  Tr as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  _r as PluginSidebarCockpitStateSchema,
  Mr as PostprocessingStackSchema,
  Ui as ProgrammaticMotionParamsSchema,
  Br as ProgrammaticMotionSceneSchema,
  Gi as ProgrammaticMotionTemplateIdSchema,
  Fe as ProjectDocumentSchema,
  Er as ProposeNewStudioBotResultSchema,
  Ar as StudioBotCapabilityRecordSchema,
  wr as StudioCarrierModeSchema,
  Nr as StudioHostCapabilitiesSchema,
  ft as TEAM_CREATION_HANDOFF_HINT_ZH,
  $r as TeamProvisioningError,
  Dr as TeamProvisioningResultSchema,
  sr as VENDOR_PROVENANCE,
  ls as WorkbenchApp,
  Jn as WorkbenchStore,
  Zi as applyConfirmedBotPatchToProject,
  Xi as applyTimelineEditProposalInProject,
  Or as assertSafeCliBotRef,
  Qo as buildGuidedGroupSetupPayload,
  jr as buildMultiBotCollabPrompt,
  Pa as buildSanitizedOfferCommand,
  ka as buildSingleBotCreationPromptZh,
  Ia as buildSingleBotCreationTargetHintZh,
  Ca as buildTeamCreationBotPromptZh,
  Lr as classifyStudioBotLinkState,
  Ue as createBuiltinLocalPerspectiveBots,
  Ie as createDefaultCollaborationRoomState,
  ya as createDefaultHarnessManifest,
  Fr as createDefaultPostprocessingStack,
  Gr as createInitialProject,
  G as createRationalTime,
  va as createStudioHostCapabilities,
  te as createTimeRange,
  Hi as fromBridgeV1ApplyBotPatch,
  Ur as fromBridgeV1GitHubSyncAction,
  Hr as getMitTransitionManifestEntry,
  Ga as getMotion3DPreset,
  tn as getProgrammaticMotionTemplate,
  Qi as inspectTimelineForProject,
  pn as isBotPresenceActive,
  Yr as listCommercialMotionTemplates,
  Zr as listMitTransitionPresets,
  ec as listMotion3DPresets,
  tc as listProgrammaticMotionTemplates,
  ir as mountWorkbenchUi,
  Ji as proposeTimelineEditInProject,
  sc as resolveActiveClipTransitionAtPlayhead,
  ic as resolveClipCommercialMotion,
  ma as routeRoomMessage,
  Vr as sanitizeSafeCliBotRef,
  zr as searchOfflineFalModels,
  sa as selectModelForShot,
  Kr as toBridgeV1Snapshot,
  Ae as validateProjectInvariants
};
