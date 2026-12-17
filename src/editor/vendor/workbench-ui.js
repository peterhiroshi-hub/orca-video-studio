/* Bundled offline from IcestoneTech/video-studio-core@60be825403cb2dbb44aafaf380bba91adc8bda16 (@ovs/workbench-ui) */
import { r as S, j as X, c as Rn, R as Cs } from "./react-vendor.js";
import { aE as Po, K as Bo, h as ie, Y as vt, U as xn, J as ot, aF as Mn, M as Ks, i as Z, aG as Ws, aH as qs, v as Te, aI as _e, u as Qs, x as Tn, aJ as _n, createBlankStudioProject as En, ProjectDocumentSchema as et, n as Bn, o as An, aK as wn, aL as On, aM as Nn, MathExplainerSceneSchema as $n, e as Dn, d as Ln, aN as jn, a3 as ce, ai as Fn, aO as Gn, aP as Un, aQ as Hn, aR as Zn, a as Vn, aS as zn, aT as Kn, aU as Wn, aV as qn, aa as Ps, aC as Qn, ae as Jn, aW as Xn, ak as Ro, aX as Yn, aY as ea, a9 as ta, aZ as oa, a_ as Rs, a$ as sa, b0 as mo, b1 as ia, b2 as na, b3 as aa, b4 as ra, ac as Fe, b5 as je, b6 as xs, b7 as ca, parseOvsActionsFromReply as la, b8 as xo, routeRoomMessage as da, af as ua, orcaHistoryFingerprint as Ms, b9 as Mo, ba as pa, ab as Ts, ap as ha, ad as ma, bb as ga, bc as fa, bd as va, be as ba, bf as ya, bg as _s, al as Ia, extractRawMentionHandles as Sa, bh as Bt, O as ka } from "./core-schema.js";
import { bi as ac, bj as rc, bk as cc, bl as lc, bm as dc, a0 as uc, bn as pc, bo as hc, av as mc, bp as gc, bq as fc, MATH_EXPLAINER_TEMPLATES as vc, MATH_EXPLAINER_TEMPLATE_IDS as bc, D as yc, br as Ic, bs as Sc, bt as kc, bu as Cc, bv as Pc, aD as Rc, bw as xc, bx as Mc, c as Tc, by as _c, bz as Ec, bA as Bc, bB as Ac, bC as wc, bD as Oc, bE as Nc, bF as $c, aq as Dc, bG as Lc, bH as jc, createInitialProject as Fc, bI as Gc, N as Uc, bJ as Hc, bK as Zc, au as Vc, am as zc } from "./core-schema.js";
import { D as Ca, q as Pa, s as Ra, v as xa, t as Ma, u as Ta, w as _a, x as Ea, y as Ba, A as Aa, B as wa, z as Oa, E as Na, F as $a, G as Js, H as Dt, I as To, J as Xs, K as Ot, m as Da, d as Ys, f as ei, g as ti, T as tt, L as oi, O as La, Q as Es, R as Bs, S as ja, U as Nt, V as As, X as ws, Y as Os, Z as Ns, _ as Fa, $ as Ga, a0 as Ua, a1 as Ha, a2 as Za, a3 as Va, a4 as za, a5 as go, a6 as Ka, a7 as Wa, a8 as qa, a9 as Qa, n as Ja } from "./ovs-engines.js";
import { o as Wc, aa as qc, M as Qc, P as Jc, ab as Xc, ac as Yc, ad as el } from "./ovs-engines.js";
import { r as Xa, p as Ya, b as _o, g as er, B as tr, d as fo, c as vo, f as gt, e as or, h as sr, i as ir, m as nr, j as ar, A as rr, k as cr, l as bo, P as lr, F as dr, n as ur, M as pr } from "./workbench-components.js";
import { o as ol, q as sl } from "./workbench-components.js";
import { I as hr, W as si, D as At, s as $s, d as mr, e as gr, P as fr, O as vr, G as br, S as yr, f as Ir, E as Sr, g as kr, h as Cr, T as Pr, i as Rr, j as $t } from "./workbench-modals.js";
const Ds = "ovs.webgpu-compositor", Ls = "ovs.export-interop", js = Ca.id, Ao = {
  serializeProjectToOtio: _a,
  validateOtioDocument: Ta,
  exportProjectToFcpxml: Ma,
  validateFcpxmlDocument: xa,
  createDefaultLocalRenderSpec: Ra,
  planFfmpegRender: Pa
}, xr = [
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
function Fs(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = xr.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, a = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : $a;
  return {
    mode: a,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function Mr() {
  return {
    manifest: {
      id: Ds,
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
      const m = Date.now(), e = await Ya(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: Ds,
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
      return Xa(m);
    }
  };
}
function Tr(m = Ao) {
  return {
    manifest: {
      id: Ls,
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
        connectorId: Ls,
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
      return _o(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function _r(m = {}, e = {}) {
  const o = e.exportProvider ?? Ao, t = new Ea(m);
  return t.register(Mr()), t.register(Tr(o)), Ba(t, e.aiProviders), t.register(new Aa(e.aeBridge)), t.register(new wa()), t.register(new Oa()), t.register(Na()), t;
}
function Er(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Js(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Br(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Js(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Gs(m, e) {
  return JSON.stringify([m, e]);
}
function ii(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Us(m, e, o) {
  const t = [], n = [], i = [], a = /* @__PURE__ */ new Set();
  for (const c of m) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: h, title: p } = c, v = (T) => JSON.stringify([
      T.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? h : void 0,
      p
    ]), g = v(c.filePath);
    if (a.has(g)) continue;
    const C = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in C) {
      i.push(C.error);
      continue;
    }
    const b = v("pending" in C ? C.pending.filePath : C.filePath);
    a.has(b) || ("pending" in C ? n.push(C.pending) : t.push({ ...c, filePath: C.filePath })), a.add(g), a.add(b);
  }
  return { ready: t, pending: n, warnings: i };
}
class Ar {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const a = i.turnTrace?.actionExecution;
      return a && (ii(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      n.get(i) !== "settled" && n.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function wr(m, e) {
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
function yo(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function Hs(m, e, o) {
  return qs.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function ni(m, e) {
  const o = (c) => Bo(c, e), t = (c, l) => {
    const d = Math.round((ot(c) + ot(l)) * e);
    return Z(Math.max(l.value > 0 ? 1 : 0, d - o(c).value), e);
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
function ai(m, e, o) {
  const t = o ? m.tracks.find((n) => n.id === o) : m.tracks.find((n) => n.kind === e);
  if (o && t?.kind !== e) throw new Error("目标轨道不存在或类型不符。");
  return t;
}
function Or(m, e) {
  try {
    if (ai(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function Nr(m, { action: e, media: o }, t) {
  const n = m.settings.fps, i = (b) => Z(b, n), a = (b) => Math.round(ot(b) * n), c = (b, T, B = 0) => b ?? (T === void 0 ? B : Math.round(T * n)), l = (b, T) => {
    const B = ai(m, b, T);
    if (B) return { track: B, project: m };
    const D = Ws.parse({ kind: b, id: `${t}_track`, name: b === "subtitle" ? "S1 字幕" : b });
    return { track: D, project: { ...m, tracks: [...m.tracks, D] } };
  };
  if (e.type === "set_project_meta") {
    const { title: b, width: T = m.settings.width, height: B = m.settings.height, fps: D = n } = e, k = D === n ? m : ni(m, D);
    return { project: { ...k, name: b ?? m.name, settings: { ...k.settings, width: T, height: B, fps: D } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const b = e.type === "add_shot_clip" ? e : void 0, T = b?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = b?.trackKind ?? (T && b ? m.tracks.find(($) => $.id === T)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), D = l(B, T), k = D.track.clips.reduce(($, R) => Math.max($, a(R.timelineStart) + a(R.sourceRange.duration)), 0), x = o ? Math.floor(o.durationSeconds * n + 1e-6) : c(b?.durationFrames, b?.durationSec, 3 * n), O = ie(i(0), i(Math.max(1, Math.round(x)))), u = vt.parse({
      id: t,
      name: e.title ?? b?.label ?? o?.name ?? "分镜",
      timelineStart: i(c(e.startFrame, e.startSec, k)),
      sourceRange: O,
      nodeGraphId: m.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: O,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: b ? { storyboard: !0, label: b.label, notes: b.notes, prompt: b.prompt, colorTag: b.colorTag } : void 0,
      transitionIn: b?.transitionIn ? Hs(b.transitionIn, Math.min(0.5, x / n), `${t}_in`) : void 0
    });
    return { project: Dt(D.project, D.track.id, u), primary: u };
  }
  if (e.type === "upsert_subtitle") {
    const b = l("subtitle"), T = e.subtitleId ?? `${t}_cue`, B = b.track.clips.find((N) => N.subtitleCues.some((F) => F.id === T)), D = B?.subtitleCues.find((N) => N.id === T), k = c(e.startFrame, e.startSec, a(D ? D.range.startTime : m.playhead)), x = c(e.endFrame, e.endSec, D ? k + a(D.range.duration) : k + Math.round(2 * n));
    if (x <= k) throw new Error("字幕结束时间必须晚于开始时间。");
    const O = xn.parse({ id: T, text: e.text, range: ie(i(k), i(x - k)), style: e.style ?? D?.style }), u = B ?? b.track.clips.find((N) => N.metadata?.chatSubtitleCarrier === !0), $ = u ?? vt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: ie(i(0), i(x)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), R = {
      ...$,
      subtitleCues: [...$.subtitleCues.filter((N) => N.id !== T), O],
      sourceRange: { ...$.sourceRange, duration: i(Math.max(x, a($.sourceRange.duration))) }
    };
    return { project: yo(b.project, b.track, u ? b.track.clips.map((N) => N.id === $.id ? R : N) : [...b.track.clips, R]), primary: { ...R, timelineStart: i(k) } };
  }
  if (e.type === "update_color_grade") {
    const b = m.nodeGraphs.find((R) => R.nodes.some((N) => N.kind === "color_grade"));
    if (!b) throw new Error("未找到调色节点。");
    const T = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, B = T && er(m.luts).find((R) => R.id === T || R.title === T), D = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !B && D === void 0) throw new Error("未找到调色预设。");
    const { warmth: k } = e;
    let x = e.temperature;
    x === void 0 && k !== void 0 && (x = Math.abs(k) <= 1 ? k * 100 : k);
    const O = x === void 0 ? D : Math.max(-100, Math.min(100, x)), u = b.nodes.map((R) => {
      if (R.kind === "lut_3d" && B) return { ...R, params: { ...R.params, lutId: B.id } };
      if (R.kind !== "color_grade") return R;
      const { exposure: N = R.params.exposure, contrast: F = R.params.contrast, saturation: V = R.params.saturation } = e, z = O ?? R.params.temperature;
      return { ...R, params: { ...R.params, exposure: N, contrast: F, saturation: V, temperature: z } };
    }), $ = B && u.some((R) => R.kind === "lut_3d") && !m.luts.some((R) => R.id === B.id);
    return { project: {
      ...m,
      luts: $ ? [...m.luts, B] : m.luts,
      nodeGraphs: m.nodeGraphs.map((R) => R.id === b.id ? { ...b, nodes: u } : R)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), v = m.tracks.find((b) => d ? b.id === d : p ? b.clips.some((T) => T.id === p) : b.kind === "video"), g = p ? v?.clips.find((b) => b.id === p) : v?.clips[h ?? -1];
  if (!v || !g) throw new Error("未找到目标片段。");
  if (v.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: yo(m, v, v.clips.filter((b) => b.id !== g.id)) };
  if (e.type === "split_clip") {
    const b = i(c(e.atFrame, e.atSec, a(m.playhead))), T = To(m, g.id, b), B = T.tracks.find((D) => D.id === v.id)?.clips.find((D) => a(D.timelineStart) === b.value);
    return { project: T, primary: B };
  }
  if (e.type === "move_clip") {
    const b = i(c(e.startFrame, e.startSec, a(g.timelineStart)));
    return { project: Xs(m, g.id, e.targetTrackId ?? v.id, b), primary: { ...g, timelineStart: b } };
  }
  if (e.type === "trim_clip") {
    const b = a(g.sourceRange.startTime), T = e.inFrame ?? b, B = b + a(g.sourceRange.duration), D = e.outFrame ?? c(e.durationFrames, e.durationSec, B - T) + T;
    if (D <= T) throw new Error("修剪后的片段必须大于零帧。");
    let k = m;
    return D > B && (k = Ot(k, g.id, "out", i(D - B))), T !== b && (k = Ot(k, g.id, "in", i(T - b))), D < B && (k = Ot(k, g.id, "out", i(D - B))), { project: k, primary: k.tracks.find((x) => x.id === v.id)?.clips.find((x) => x.id === g.id) };
  }
  let C;
  if (e.type === "set_transition") {
    const b = Math.min(30, ot(g.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    C = { ...g, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Hs(e.transitionType ?? e.typeName ?? "fade", b, t) };
  } else if (e.type === "apply_motion_3d") {
    const b = Mn.parse(e.preset), T = Ks.parse({ ...Da(b).defaultScene, ...e.params, presetId: b });
    C = { ...g, motion3D: T, postprocessing: T.postprocessing };
  } else {
    const b = Ys.parse(e.preset), T = ei.parse({ ...ti(b).defaultParams, ...e.params });
    C = { ...g, metadata: { ...g.metadata, commercialMotion: { templateId: b, params: T, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: yo(m, v, v.clips.map((b) => b.id === g.id ? C : b)), primary: C };
}
function Zs(m, e, o) {
  let t = m, n;
  const i = [], a = [];
  e.forEach((p, v) => {
    try {
      const g = Nr(t, p, `chat_${Po(o).slice(0, 14)}_${v}`);
      if (g.project === t) return;
      t = g.project, n ??= g.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: Bo(n.timelineStart, t.settings.fps) }), a.push(p.action.type);
    } catch (g) {
      i.push(`${p.action.type}：${g instanceof Error ? g.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((p) => p.clips.some((v) => v.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((p) => p.clips.some((v) => v.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const c = a.filter((p) => p === "add_shot_clip").length, l = a.filter((p) => p === "upsert_subtitle").length, d = a.includes("update_color_grade"), h = [c ? `+${c} 分镜` : "", l ? `+${l} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, warnings: i, summaryZh: `已同步时间轴：${h || `${a.length} 项编辑`}` };
}
const ft = (m) => m !== null && typeof m == "object" && !Array.isArray(m), mt = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Io = (m) => ft(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function $r(m, e) {
  const o = ({ revision: t, updatedAt: n, ...i }) => i;
  return !mt(o(m), o(e));
}
function So(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = ft(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function Eo(m, e, o, t) {
  if (mt(e, m) || mt(e, o)) return o;
  if (mt(o, m)) return e;
  if (t && Io(m) && Io(e) && Io(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return mt(Bo(m, o.rate), o) ? e : o;
  if (ft(e) && ft(o) && (m === void 0 || ft(m))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, Eo(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const n = So(m ?? []), i = So(e), a = So(o);
    if (n && i && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...i.keys()])].map((l) => Eo(n.get(l), i.get(l), a.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function wt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function ri(m, e, o, t = !1) {
  const n = e.collaborationRoom, i = o.collaborationRoom, a = m.collaborationRoom ?? (t ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !n?.messages.length) return m;
  const l = new Map(a?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of n?.messages ?? []) {
    const p = d.get(h.messageId), v = h.turnTrace?.actionExecution, g = p?.turnTrace?.actionExecution;
    v && (!g || !t || g.status === "proposed" && v.status !== "proposed" || g.status === "applied" && v.status === "undone") || !p && (t || h.turnTrace) || wt(h) && !wt(p) && (!t || !g) ? l.set(h.messageId, h) : p && wt(p) && !wt(h) && l.set(h.messageId, p);
  }
  return {
    ...m,
    collaborationRoom: {
      ...a ?? _e(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function ci(m, e) {
  const o = ri(e, m, e, !0);
  return Te(o).valid ? o : e;
}
function Dr(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const n = ri(Eo(m, e, o, t), e, o), i = t ? ni(n, n.settings.fps) : n;
    if (Te(i).valid) return i;
  } catch {
  }
  return ci(e, o);
}
function wo(m, e, o, t) {
  const n = m.tracks.find((a) => a.id === o && a.kind === e) ?? m.tracks.find((a) => a.kind === e);
  if (n) return { project: m, track: n };
  const i = Ws.parse({ id: m.tracks.some((a) => a.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function Oo(m, e) {
  return m.clips.reduce((o, t) => {
    const n = Tn(ie(t.timelineStart, t.sourceRange.duration));
    return Qs(n, o) > 0 ? n : o;
  }, Z(0, e));
}
function li(m, e) {
  return Z(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Lr(m, e) {
  let o = m;
  const t = m.settings.fps;
  let n;
  for (const [i, a] of e.entries()) {
    const c = a.kind === "audio", l = wo(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = li(a.durationSeconds, t), p = ie(Z(0, t), h);
    o = Dt(l.project, l.track.id, vt.parse({
      id: d,
      name: a.name,
      timelineStart: Oo(l.track, t),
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
function di(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return li(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function jr(m, e, o) {
  const t = m.settings.fps, n = wo(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const a = `clip_${i.id}`;
  if (n.track.clips.some((l) => l.id === a)) return m;
  const c = m.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return Dt(n.project, n.track.id, vt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Oo(n.track, t),
    sourceRange: ie(Z(0, t), di(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Fr(m, e) {
  const o = m.tracks.find((C) => C.kind === "take-candidates"), t = o?.clips.find((C) => C.takes.some((b) => b.id === e)), n = t?.takes.find((C) => C.id === e);
  if (!t || !n || !o) return m;
  const { track: i, project: a } = wo(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new tt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = m.settings.fps, l = i.clips.find((C) => C.id === t.metadata?.generationTargetClipId), d = di(n, t.sourceRange.duration.value / c, c), h = ie(
    Z(0, c),
    l && Qs(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? Oo(i, c),
    sourceRange: h,
    nodeGraphId: l?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, v = t.takes.filter((C) => C.id !== e), g = {
    ...a,
    selectedClipId: p.id,
    tracks: a.tracks.map((C) => C.id === i.id ? { ...C, clips: l ? C.clips.map((b) => b.id === p.id ? p : b) : [...C.clips, p] } : C.id !== o.id ? C : { ...C, clips: C.clips.flatMap((b) => b.id !== t.id ? [b] : v.length ? [{ ...b, takes: v, mediaRef: v[0].mediaRef }] : []) })
  };
  return oi(g, p.id, e);
}
const Gr = "ovs.ae.v1";
function Ur(m) {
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
function Hr(m, e) {
  const o = si.find(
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
function Zr(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Vr(m) {
  const e = m.audioMixSpec ?? Nt(-14), o = m.voiceProfiles?.[0] ?? null;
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
function zr(m) {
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
function Kr(m) {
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
class Wr {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Ar();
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
  aeHostDiagnostics = hr;
  aeSelectedTemplateId = si[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = En(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new _n(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Ao, this.connectorRegistry = o.connectorRegistry ?? _r(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new La({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new tr(() => this.emit(!0));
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
    return Fs(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = et.parse(e), n = t.id !== this.history.current.id, i = o && !n;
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
    const t = et.safeParse(e);
    if (!t.success || !Te(t.data).valid) return;
    const n = t.data, i = Dr(this.liveProjectBaseline, o, n), a = Te(i).valid ? i : ci(o, n);
    this.liveProjectBaseline = n;
    const c = fo(o, a);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return $r(e, this.liveProjectBaseline);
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
      invariants: Te(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Fs(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Zr(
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
      audioQc: Vr(e),
      syncQc: zr(e),
      botProposals: Kr(e),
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
    const t = Bn.parse(e), n = An.parse(o), i = this.getAuthoritativeProject(), a = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== n.id),
      n
    ], l = Es(a, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? Bs(l, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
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
    const o = ja(e), n = [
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
    const t = Nt(e, o), n = this.allocateNextRevision();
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
    const t = wn.parse(e), n = On.parse(o), i = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), l = i.nodeGraphs[0]?.id ?? null, d = vo.find(
      (A) => A.id === t.recommendedLutId
    ), h = d && !i.luts.some((A) => A.id === d.id) ? [...i.luts, d] : [...i.luts], p = h.some(
      (A) => A.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, v = i.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (K) => K.kind === "lut_3d" ? { ...K, params: { ...K.params, lutId: p } } : K
      )
    })), g = At[0], C = /* @__PURE__ */ new Map();
    for (const A of [...g.assets, ...i.assetReferences ?? []])
      C.set(A.id, A);
    const b = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && C.set(b, {
      id: b,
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
      C.has(A) || C.set(A, {
        id: A,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${A})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${A}.png`],
        framingAnchor: "product_hero"
      });
    const T = [...C.values()], B = /* @__PURE__ */ new Map();
    for (const A of i.consistencyLocks ?? [])
      B.set(A.id, A);
    for (const A of n.targetAssetIds) {
      const K = `lock_brand_${A}`;
      B.set(K, {
        id: K,
        assetId: A,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && B.set(`lock_${b}`, {
      id: `lock_${b}`,
      assetId: b,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const D = [...B.values()], k = As({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), x = [
      ...(i.voiceProfiles ?? []).filter((A) => A.id !== k.id),
      k
    ], O = Nt(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const $ = t.shots.map((A) => {
      const K = Math.max(1, Math.round(A.durationSec * c)), st = {
        id: `clip_rep_${A.shotIndex + 1}`,
        name: `${String(A.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${A.framing} (${A.cameraMotion})`,
        sourceRange: ie(
          Z(0, a),
          Z(K, a)
        ),
        timelineStart: Z(u, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${A.shotIndex + 1}.mov`,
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
          framing: A.framing,
          cameraMotion: A.cameraMotion,
          visualSummary: A.visualSummary,
          cutOnBeat: A.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += K, st;
    }), R = Math.max(
      c,
      u > 0 ? u : Math.round(t.durationSec * c)
    ), N = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), F = [];
    let V = 0;
    for (let A = 0; A < R; A += N)
      F.push({
        id: `beat_rep_${V + 1}`,
        time: Z(A, a),
        strength: V % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(V / 4),
        beatIndex: V % 4,
        isDownbeat: V % 4 === 0
      }), V += 1;
    let z = 0;
    const q = t.shots.map((A) => {
      const K = Math.max(1, Math.round(A.durationSec * c)), Ee = {
        id: `cue_rep_${A.shotIndex + 1}`,
        range: ie(
          Z(z, a),
          Z(K, a)
        ),
        text: A.onScreenText ?? A.voiceoverLine ?? A.visualSummary
      };
      return z += K, Ee;
    }), oe = i.tracks.map((A) => {
      if (A.id === "trk_v1" && $.length > 0)
        return { ...A, clips: $ };
      if (A.kind === "audio" && A.clips.length > 0) {
        const K = A.clips[0];
        return {
          ...A,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...K,
              timelineStart: Z(0, a),
              sourceRange: ie(
                Z(0, a),
                Z(R, a)
              ),
              beatMarkers: F
            }
          ]
        };
      }
      return A.kind === "subtitle" && q.length > 0 ? {
        ...A,
        clips: [
          vt.parse({
            ...A.clips[0] ?? {
              id: `clip_captions_${A.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: Z(0, a),
            sourceRange: ie(
              Z(0, a),
              Z(R, a)
            ),
            subtitleCues: q
          })
        ]
      } : A;
    }), fe = Es(T, D, {
      clipId: $[0]?.id
    }), ve = fe.valid ? Bs(fe, { tier: "builtin_baseline" }) : null, Ge = this.allocateNextRevision(), _ = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Ge,
      settings: {
        ...i.settings,
        fps: a
      },
      luts: h,
      nodeGraphs: v,
      tracks: oe,
      selectedClipId: $[0]?.id ?? i.selectedClipId,
      playhead: Z(0, a),
      assetReferences: T,
      consistencyLocks: D,
      voiceProfiles: x,
      audioMixSpec: {
        ...O,
        ducking: {
          ...O.ducking,
          dialogueTrackIds: [...O.ducking.dialogueTrackIds],
          bgmTrackIds: [...O.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: n
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${n.targetBrandName})`,
      apply: () => _
    }), this.publishedRevision = Ge, this.playhead = _.playhead, this.selectedClipId = _.selectedClipId ?? null, this.lastCompiledReferencePack = ve, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ve,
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
    const o = this.getAuthoritativeProject(), t = At.find((_) => _.id === e.assetPackId) ?? At[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const _ of [...t.assets, ...o.assetReferences ?? []])
      c.set(_.id, _);
    const l = /* @__PURE__ */ new Map();
    for (const _ of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(_.id, _);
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
    }), v = As({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), g = [
      ...(o.voiceProfiles ?? []).filter((_) => _.id !== v.id),
      v
    ], C = Nt(n, {
      sampleRateHz: 48e3
    }), b = e.lutId ?? o.luts[0]?.id ?? null, T = b !== null ? vo.find((_) => _.id === b) : void 0, B = T && !o.luts.some((_) => _.id === T.id) ? [...o.luts, T] : [...o.luts], D = b !== null && B.some((_) => _.id === b) ? o.nodeGraphs.map((_) => ({
      ..._,
      nodes: _.nodes.map(
        (A) => A.kind === "lut_3d" ? { ...A, params: { ...A.params, lutId: b } } : A
      )
    })) : o.nodeGraphs, k = o.settings.fps, x = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), O = $s(x, a, 48e3), u = ws({
      samples: O,
      sampleRateHz: 48e3,
      fps: k
    }), $ = o.tracks.map((_) => {
      if (_.kind !== "audio" || _.locked || _.clips.length === 0)
        return _;
      const A = _.clips[0];
      return {
        ..._,
        clips: [
          {
            ...A,
            beatMarkers: [...u.markers]
          },
          ..._.clips.slice(1)
        ]
      };
    }), R = e.creativeBrief.trim() || o.name;
    let N = {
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
    const F = N.tracks.find((_) => _.kind === "video");
    let V = 0;
    F && !F.locked && F.clips.length > 0 && (V = Os(N, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k))
    }).cuts.length, N = Ns(N, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k)),
      tier: p.tier
    }));
    const z = N.tracks.find((_) => _.kind === "subtitle"), q = N.tracks.find((_) => _.kind === "audio");
    if (z && !z.locked && z.clips[0] && q?.clips[0]) {
      const _ = R.split(/[.!?。\n]+/).map((K) => K.trim()).filter((K) => K.length > 0), A = Fa({
        scriptLines: _.length > 0 ? _ : [R],
        audioDurationSec: x,
        fps: k,
        videoTrackId: F?.id ?? "trk_v1",
        videoClipId: F?.clips[0]?.id ?? "clip_hook",
        audioTrackId: q.id,
        audioClipId: q.clips[0].id
      });
      A.ok && (N = Ga(N, {
        trackId: z.id,
        clipId: z.clips[0].id,
        alignment: A
      }));
    }
    const oe = this.allocateNextRevision(), fe = {
      ...N,
      revision: oe
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${n} LUFS)`,
      apply: () => fe
    }), this.publishedRevision = oe, this.lastCompiledReferencePack = p.pack;
    const ve = {
      detectedBeats: u.markers.length,
      estimatedBpm: Math.round(u.estimatedBpm || a),
      snappedCuts: V,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = ve, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ge = Te(fe);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: ve,
      targetLufs: n,
      voiceProfileId: v.id,
      invariantsValid: Ge.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${V} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((x) => x.kind === "video"), a = o.tracks.filter((x) => x.kind === "audio"), c = a[0], l = a.find((x) => x.locked), d = a.reduce(
      (x, O) => x + O.clips.reduce((u, $) => u + $.beatMarkers.length, 0),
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
    const h = !!c?.clips.some((x) => x.beatMarkers.length > 0);
    let p = o, v = d, g = n, C = 0;
    if (!h || e.redetect) {
      const x = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), O = $s(x, n, 48e3), u = ws({
        samples: O,
        sampleRateHz: 48e3,
        fps: t
      });
      v = u.markers.length, g = Math.round(u.estimatedBpm || n), C = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map(($) => {
          if ($.kind !== "audio" || $.locked || $.clips.length === 0)
            return $;
          const R = $.clips[0];
          return {
            ...$,
            clips: [
              { ...R, beatMarkers: [...u.markers] },
              ...$.clips.slice(1)
            ]
          };
        })
      };
    }
    const b = p.tracks.find((x) => x.kind === "video");
    let T = 0;
    b && !b.locked && b.clips.length > 0 && (T = Os(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Ns(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), D = {
      ...p,
      revision: B
    };
    this.history.execute({
      label: `Snap ${T} cuts to ${g} BPM beats`,
      apply: () => D
    }), this.publishedRevision = B;
    const k = {
      detectedBeats: v,
      estimatedBpm: g,
      snappedCuts: T,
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
    const o = this.getAuthoritativeProject(), t = gt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = At[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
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
    }, v = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (g) => ({
        ...g,
        revision: v,
        assetReferences: i,
        consistencyLocks: a,
        tracks: g.tracks.map((C) => ({
          ...C,
          clips: C.clips.map(
            (b) => b.id !== t.id ? b : {
              ...b,
              takes: [...b.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = v, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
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
    const o = Er(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Br(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[js];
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, a = t.targetTrackId ?? n.tracks.find((v) => v.clips.some((g) => g.id === i))?.id ?? n.tracks.find((v) => v.kind === "video")?.id, l = await new Ua({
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
    for (const v of l.results) {
      const g = `take_${v.variant.id}`;
      if (h[v.variant.id] = {
        isMock: v.isMock,
        takeId: g,
        ...v.resolution ? {
          resolution: `${v.resolution.width}x${v.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: v.fallbackUsed
      }, v.variant.status === "succeeded" && i) {
        const C = Ha(v, l.batch, {
          takeId: g
        });
        d.push(
          Za({
            take: C,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (v) => ({
        ...v,
        revision: p,
        generationBatches: [l.batch, ...v.generationBatches],
        tracks: i && d.length > 0 ? v.tracks.map((g) => ({
          ...g,
          clips: g.clips.map(
            (C) => C.id !== i ? C : {
              ...C,
              takes: [...C.takes, ...d]
            }
          )
        })) : v.tracks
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
    return Va({
      template: e,
      hostDiscovery: Ur(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? Hr(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        js,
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
    const o = this.getAuthoritativeProject(), t = za({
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
                aeBridgeSchemaVersion: Gr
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
      if (c instanceof tt)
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
    const o = Z(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => go(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => go(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => go(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => oi(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Lr(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => jr(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Fr(t, e));
    if (o) {
      const t = gt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => To(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => To(i, e, Z(n, t))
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
        const n = t.settings.fps, i = t.tracks.find((C) => C.id === e);
        if (!i)
          throw new tt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new tt(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new tt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new tt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * n)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let C = 0;
          for (const b of i.clips)
            C = Math.max(
              C,
              b.timelineStart.value + b.sourceRange.duration.value
            );
          c = C;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((b) => {
          const T = b.timelineStart.value, B = T + b.sourceRange.duration.value;
          return T < c + a && B > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (b) => b.id !== e ? b : {
              ...b,
              clips: b.clips.map((T) => T.timelineStart.value + T.sourceRange.duration.value > c ? {
                ...T,
                timelineStart: Z(
                  T.timelineStart.value + a,
                  n
                )
              } : T)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const C of l.tracks)
          for (const b of C.clips) d.add(b.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = h, v = 2;
        for (; d.has(p); )
          p = `${h}_${v}`, v += 1;
        const g = {
          id: p,
          name: o.label,
          sourceRange: ie(
            Z(0, n),
            Z(a, n)
          ),
          timelineStart: Z(c, n),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: ie(
              Z(0, n),
              Z(a, n)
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
        return Dt(l, e, g);
      }
    );
  }
  moveClip(e, o, t, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => Xs(i, e, o, t, n)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (n) => Ot(n, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Ka(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Wa(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (n) => qa(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => Qa(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = Nn.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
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
    const a = t ? qs.parse(t) : void 0, c = this.allocateNextRevision();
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
    const a = Ys.parse(o), c = ti(a), l = ei.parse({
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
          clips: p.clips.map((v) => v.id !== e ? v : {
            ...v,
            metadata: {
              ...v.metadata ?? {},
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
    const i = Ks.parse(o), a = this.allocateNextRevision();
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
    const i = $n.parse(o), a = this.allocateNextRevision();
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
    const a = Dn.parse(o), c = Ja(a), l = Ln.parse({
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
          clips: p.clips.map((v) => v.id !== e ? v : {
            ...v,
            metadata: {
              ...v.metadata ?? {},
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
    const d = t !== null && !a.luts.some((p) => p.id === t) ? vo.find((p) => p.id === t) : void 0;
    if (t !== null && !a.luts.some((p) => p.id === t) && !d)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (p) => ({
        ...p,
        revision: h,
        luts: d && !p.luts.some((v) => v.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (v) => v.id !== e ? v : {
            ...v,
            nodes: v.nodes.map(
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
    return _o(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, a = or(
      { ...t, revision: n },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = _o(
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
    const o = this.getAuthoritativeProject(), t = jn(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = ce[c], d = {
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
      apply: (v) => {
        const g = (v.pendingBotPatches ?? []).filter(
          (T) => T.patchId !== i.patchId
        ), C = (v.botPresence ?? []).filter(
          (T) => T.botId !== h.botId
        ), b = (v.botActions ?? []).slice(-49);
        return {
          ...v,
          revision: p,
          updatedAt: a,
          pendingBotPatches: [...g, i],
          botPresence: [...C, h],
          botActions: [...b, d],
          ...v.orcaConnection ? {
            orcaConnection: {
              ...v.orcaConnection,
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
      a = Fn(o, i, {
        timestamp: n
      });
    } catch (g) {
      const C = g instanceof Error ? g.message : String(g);
      return this.lastTimelineError = C, this.emit(), { ok: !1, error: C };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = ce[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: n,
      proposalId: e
    }, h = this.allocateNextRevision(), p = a.pendingBotPatches ?? [], v = {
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
      apply: () => v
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
      (c) => Gn.parse(c)
    ), n = o ? Un.parse(o) : void 0, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, i = Hn.parse({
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
    const o = Zn.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((C) => C.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: ce["director-bot"].displayNameZh,
        colorHex: ce["director-bot"].colorHex,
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
        displayNameZh: ce["visual-grade-bot"].displayNameZh,
        colorHex: ce["visual-grade-bot"].colorHex,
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
        displayNameZh: ce["audio-beat-bot"].displayNameZh,
        colorHex: ce["audio-beat-bot"].colorHex,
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
        displayNameZh: ce["edit-export-bot"].displayNameZh,
        colorHex: ce["edit-export-bot"].colorHex,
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
    ], v = this.allocateNextRevision(), g = [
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
      apply: (C) => ({
        ...C,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: v,
        updatedAt: a,
        botPresence: h,
        botActions: [...(C.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: g
      })
    }), this.publishedRevision = v, this.lastTimelineError = null, this.emit(), {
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
      schemaVersion: Vn,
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
    const o = et.parse(e);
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
      const C = t.tracks.find((B) => B.id === g.id);
      if (!C) return g;
      const b = new Set(g.clips.map((B) => B.id)), T = C.clips.filter(
        (B) => !b.has(B.id)
      );
      return T.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ...T]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, p = et.parse({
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
    const v = fo(t, p);
    v && this.choreographer.startChoreography(v, void 0, !1), this.syncChoreographerLiveState(p), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return zn(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Kn(o, e);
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
    }, i = Wn(t, {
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
    const o = qn.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Ps(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = Qn.parse({
      ...o.budgetGuard ?? Jn,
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
    const o = this.getAuthoritativeProject(), t = Xn.parse({
      ...o.modelPoolConfig ?? Ro,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Ro;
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
      (i) => Yn({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = ea.parse({
      ...o.autoApprovePolicy ?? ta,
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
    const o = this.getAuthoritativeProject(), t = oa(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = et.parse({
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
    const o = this.getAuthoritativeProject(), t = Rs(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (v) => ({
            ...v,
            revision: p,
            updatedAt: n,
            pendingNeedsMeCards: [
              ...(v.pendingNeedsMeCards ?? []).filter(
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
        apply: (v) => ({
          ...v,
          revision: p,
          updatedAt: n,
          pendingNeedsMeCards: (v.pendingNeedsMeCards ?? []).filter(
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
    }, l = Rs(a, {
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
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await sa(n, t, {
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
        costLedger: [...p.costLedger ?? [], ...i.newLedgerEntries.map((v) => o?.get(v.stepId) ?? v)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            Ps(p.costLedger)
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
        fingerprintSha256: mo({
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
        fingerprintSha256: mo({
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
        fingerprintSha256: mo({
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
    ), i = n && e.length === 1 ? ia(t, n, e[0], o) : na(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
    const o = this.getAuthoritativeProject(), t = aa(o, e);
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
                sourcePatches: p.sourcePatches.map((v) => ({
                  ...v,
                  expectedRevision: l
                })),
                candidates: p.candidates.map((v) => ({
                  ...v,
                  patchPayload: {
                    ...v.patchPayload,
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
    const o = this.getAuthoritativeProject(), t = ra(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : _e(
      e.length > 0 ? e : Fe(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? _e(
      Fe(t.defaultResponderBotId),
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
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom, i = { ..._e(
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
    const n = e.map((d) => je.parse(d)), i = this.getCollaborationRoom(o), a = {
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
        const p = h.collaborationRoom ?? _e(o, [], h.defaultResponderBotId);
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
    const t = e.flatMap(({ turnTrace: k, ...x }) => {
      const O = x.senderType === "bot" ? "assistant" : x.senderType, u = x.orcaChatId ?? k?.orcaChatId, $ = u ? { orcaChatId: u } : {}, R = {
        ...u ? { orcaChatId: u } : {},
        ...k?.orcaChatEnvironment ? { orcaChatEnvironment: k.orcaChatEnvironment } : {}
      };
      if (!!(x.readOnlySideChat || k?.turnId?.startsWith("side_"))) {
        const q = xs(O, x.content)?.content?.trim();
        if (!q) return [];
        const oe = k ? {
          turnId: k.turnId,
          state: k.state,
          toolCalls: k.toolCalls,
          ...R
        } : void 0;
        return [je.parse({
          ...x,
          ...$,
          readOnlySideChat: !0,
          content: q,
          ...oe ? { turnTrace: oe } : {}
        })];
      }
      if (O === "assistant" && o?.proposeActions) {
        const z = xs(O, x.content), q = k?.actionExecution?.pendingActions ?? z?.actions ?? [], oe = k?.actionExecution?.warnings ?? z?.warnings ?? [];
        if (z && (q.length || oe.length)) {
          const ve = {
            batchKey: Gs(x.messageId, x.messageId),
            appliedCount: 0,
            skippedCount: oe.length,
            proposalCount: q.length,
            summaryZh: q.length ? "待确认提案" : "未应用时间轴动作",
            status: q.length ? "proposed" : "skipped",
            warnings: oe,
            pendingActions: q
          };
          return [je.parse({
            ...x,
            ...$,
            roomMessageId: z.roomMessageId ?? x.roomMessageId,
            content: z.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: k?.turnId ?? x.messageId,
              state: k?.state ?? "done",
              toolCalls: k?.toolCalls ?? [],
              ...R,
              actionExecution: ve
            }
          })];
        }
      }
      const F = ca(O, x.content);
      if (!F) return [];
      const V = !!(k && (u || k.state === "working"));
      return [je.parse({
        ...x,
        ...$,
        ...F,
        ...V ? { turnTrace: { ...k, ...R } } : {}
      })];
    });
    if (t.length === 0) return;
    const n = ({ senderType: k, senderId: x, content: O, turnTrace: u }) => Ms(k, x, u?.actionExecution?.pendingActions?.length ? JSON.stringify([O, u.actionExecution.pendingActions]) : O), i = ({ senderType: k, senderId: x, content: O }) => Ms(k, x, O), a = ({ senderType: k, senderId: x, roomMessageId: O }) => O && `${k}:${x}:${O.toLowerCase()}`, c = this.getCollaborationRoom(), l = new Map(c.messages.map((k) => [k.messageId, k])), d = new Set(c.messages.map(({ messageId: k }) => k)), h = new Set(c.messages.map(a)), p = new Set(c.messages.map(n)), v = new Set(c.messages.map(i)), g = new Set(
      c.messages.flatMap((k) => {
        if (k.roomMessageId && !k.readOnlySideChat) return [];
        const x = [n(k)];
        return k.readOnlySideChat && x.push(i(k)), x;
      })
    ), C = /* @__PURE__ */ new Map(), b = t.filter((k) => {
      const x = l.get(k.messageId);
      if (x)
        return (x.turnTrace?.state !== k.turnTrace?.state || x.content !== k.content || x.orcaChatId !== k.orcaChatId) && C.set(k.messageId, k), !1;
      const O = a(k), u = n(k), $ = i(k);
      return d.has(k.messageId) || (O ? h.has(O) || g.has(u) || g.has($) : p.has(u) || k.readOnlySideChat && v.has($)) ? !1 : (d.add(k.messageId), h.add(O), p.add(u), v.add($), (!O || k.readOnlySideChat) && (g.add(u), k.readOnlySideChat && g.add($)), !0);
    }), T = this.getAuthoritativeProject().id, B = this.projectLoadEpoch;
    if (b.length || C.size > 0) {
      const k = this.allocateNextRevision(), x = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((O) => {
        if (O.id !== T) return O;
        const u = O.collaborationRoom ?? _e(
          Fe(O.defaultResponderBotId),
          [],
          O.defaultResponderBotId
        ), R = [...C.size > 0 ? u.messages.map((N) => C.get(N.messageId) ?? N) : u.messages, ...b].map((N) => ({
          message: N,
          timestamp: Date.parse(N.createdAtIso) || 0
        }));
        return R.sort((N, F) => N.timestamp - F.timestamp), {
          ...O,
          revision: k,
          updatedAt: x,
          collaborationRoom: { ...u, messages: R.map(({ message: N }) => N) }
        };
      }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const D = () => this.isCurrentProject(T, B) && (o.isCurrent?.() ?? !0);
    for (const { messageId: k, turnTrace: x, readOnlySideChat: O } of t) {
      if (!D()) break;
      if (O || x?.turnId?.startsWith("side_") || !x?.actionExecution?.pendingActions?.some(({ type: N }) => N === "import_local_media")) continue;
      const u = this.getCollaborationRoom(), $ = u.messages.find((N) => N.messageId === k);
      if (!$) continue;
      const R = $.turnTrace?.actionExecution;
      !R?.pendingActions?.some(({ type: N }) => N === "import_local_media") || u.executedActionBatchKeys?.includes(R.batchKey) || await this.applyChatActions($, R, R.pendingActions, void 0, o.prepareMedia, !0, D);
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: n, actions: i, warnings: a } = la(e.content);
    if (!i.length && !a.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const c = this.getAuthoritativeProject(), l = Gs(e.turnTrace.turnId, e.messageId);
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
    }, v = { ...e, content: n || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: p } };
    return !d || t ? this.applyChatActions(v, p, i, o, t, d) : (this.commitChatActions(c, v, p), !0);
  }
  async adoptChatActions(e, o, t) {
    const n = this.history.current, i = n.collaborationRoom?.messages.find((c) => c.messageId === e), a = i?.turnTrace?.actionExecution;
    i && a?.pendingActions && ii(a) && this.chatBatchReceipts.get(n.id, a.batchKey) !== "settled" && await this.applyChatActions(i, a, a.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((O) => O.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((O) => O.requestId === o);
    if (!n || !a || !d || !h || !p) return;
    const v = JSON.stringify([c.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(v)) return;
    this.chatBatchesInFlight.add(v);
    const { filePath: g, targetTrack: C, startFrame: b, startSec: T, title: B } = p, D = { type: "import_local_media", filePath: g, targetTrack: C, startFrame: b, startSec: T, title: B }, k = () => this.isCurrentChatSession(c.id, l), x = async (O, u) => {
      const $ = u ? await Us([D], i, h.batchKey) : void 0;
      if (!k()) return;
      const R = $ ? h.pendingMediaAuthorizations.filter((V) => V.requestId !== o).concat($.pending) : h.pendingMediaAuthorizations, N = [...h.pendingActions ?? [], ...$?.ready ?? []], F = N.length + (R?.length ?? 0);
      this.commitChatActions(this.getAuthoritativeProject(), d, {
        ...h,
        pendingMediaAuthorizations: R,
        pendingActions: N,
        proposalCount: F,
        status: F ? "proposed" : "skipped",
        skippedCount: h.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...h.warnings ?? [], O, ...$?.warnings ?? []])]
      });
    };
    try {
      const O = Or(c, p);
      if (O) return await x(O);
      const u = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
      if (!k()) return;
      if (!u.ok) return await x(u.error, u.refresh);
      const $ = this.getAuthoritativeProject(), R = Zs($, [{ action: D, media: u.media }], o), N = Te(R.project);
      if (!R.appliedCount || !N.valid)
        return await x(R.warnings[0] ?? N.issues[0]?.message ?? "无法插入目标轨道。");
      const F = h.pendingMediaAuthorizations.filter((q) => q.requestId !== o), V = (h.pendingActions?.length ?? 0) + F.length;
      let z;
      this.commitChatActions(R.project, d, {
        ...h,
        pendingMediaAuthorizations: F,
        proposalCount: V,
        appliedCount: h.appliedCount + R.appliedCount,
        summaryZh: R.summaryZh,
        status: "applied"
      }, () => {
        const q = n({ requestId: o, authorizeDirectory: t });
        return q.ok ? !0 : (z = q, !1);
      }), z && await x(z.error, z.refresh);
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
  async applyChatActions(e, o, t, n, i, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, h = JSON.stringify([l.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(h)) return !1;
    this.chatBatchesInFlight.add(h);
    try {
      const { ready: p, pending: v, warnings: g } = await Us(t, i, o.batchKey);
      if (!c()) return !1;
      const { edits: C, warnings: b } = a ? { edits: [], warnings: [] } : await wr(p, n);
      if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
      const T = this.getAuthoritativeProject(), B = Zs(T, C, o.batchKey), D = a ? p : p.filter((O) => O.type === "propose_ai_generation"), k = [...o.pendingMediaAuthorizations ?? [], ...v], x = D.length + k.length;
      return this.commitChatActions(B.project, e, {
        ...o,
        appliedCount: o.appliedCount + B.appliedCount,
        proposalCount: x,
        pendingActions: D,
        pendingMediaAuthorizations: k,
        skippedCount: o.skippedCount + g.length + b.length + B.warnings.length,
        warnings: [...o.warnings ?? [], ...g, ...b, ...B.warnings],
        summaryZh: B.appliedCount ? B.summaryZh : x ? "待确认提案" : "未应用时间轴动作",
        status: B.appliedCount ? "applied" : x ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(h);
    }
  }
  commitChatActions(e, o, t, n) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const g = Te(e);
      g.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...g.issues.map(({ code: C, message: b }) => `${C}: ${b}`)]
      }, e = i);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = (g, C) => {
      if (g.id !== e.id) return g;
      const b = g.collaborationRoom ?? { ...a, messages: [] }, T = { ...o, turnTrace: { ...o.turnTrace, actionExecution: C } };
      return {
        ...g,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...b,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...b.executedActionBatchKeys ?? [], t.batchKey])],
          messages: b.messages.some((B) => B.messageId === o.messageId) ? b.messages.map((B) => B.messageId === o.messageId ? T : B) : [...b.messages, T]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, p = d(i, h), v = et.parse(d(e, t));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(v), this.history.patchSnapshots((g) => d(g, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => v }, p), this.publishedRevision = c, this.selectedClipId = v.selectedClipId ?? null, this.playhead = { ...v.playhead }, t.status === "applied") {
        const g = fo(i, v);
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
      this.syncChoreographerLiveState(v), this.emit();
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
    const c = je.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (p) => {
      const v = p.collaborationRoom;
      return p.id !== n.id || !v?.messages.some((g) => g.messageId === e) ? p : {
        ...p,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...v, messages: v.messages.map((g) => g.messageId === e ? c : g) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(h) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: h }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Fe(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = xo(e.content), i = Mo(n), a = i ? _e() : this.getCollaborationRoom(t), c = !i && a.roomMode === "local_builtin_studio", l = da(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${Po(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, v = je.parse({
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
      const N = c ? ua : "消息未发送，请通过 Orca 对话连接发送。", F = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: N,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: h,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([v, F], t), {
        ok: !0,
        statusCode: 200,
        userMessage: v,
        replyMessage: F,
        routedToBotIds: v.routedToBotIds,
        summaryZh: N
      };
    }
    const g = l.routedToBotIds[0], b = t.find((N) => N.botId === g)?.displayName ?? "分镜导演", T = Date.now();
    let B, D = "", k = "ovs.timeline.inspect", x = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const N = this.runDemoCostApprovalScenario();
      k = "ovs_plan_execution", x = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}`, D = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const N = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), F = l.slashCommand === "/grade" ? N || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? N || "副歌重拍再卡紧一点" : N || "优化当前片段节奏与画面表现", V = this.dispatchNaturalLanguageInstruction(F);
      B = V.patch?.patchId, k = V.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", x = V.summaryZh, D = V.summaryZh;
    }
    const O = Math.max(4, Date.now() - T), u = `msg_b_${Po(`${p}:${g}:${d}`).slice(0, 10)}`, $ = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, R = je.parse({
      messageId: u,
      senderType: "bot",
      senderId: g,
      senderName: b,
      content: l.isOfflineBuiltin ? `本地预览：${D}` : D,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: h,
      ...B ? { linkedProposalId: B } : {},
      turnTrace: {
        turnId: `turn_${u}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${b}」（默认负责人保持不变）${$ > 0 ? `，读取 ${$} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${b}」生成本地预览供你确认${$ > 0 ? `，已关联 ${$} 个本地文件` : ""}。` : `已路由至默认负责人「${b}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${u}`,
            toolName: k,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: $,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: O,
            status: "succeeded",
            outputSummary: x
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([v, R], t), {
      ok: !0,
      statusCode: 200,
      userMessage: v,
      replyMessage: R,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: D,
      ...B ? { linkedPatchId: B } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return mr(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return gr(e, this.getAuthoritativeProject());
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
function Vs(m, e) {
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
async function qr(m) {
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
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? h.length > 0 && !h.every((v) => d.message.includes(v)) ? `${d.message}（${h.join(" · ")}）` : d.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: $t(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: $t(l)
    };
  }
}
const ko = 10 * 6e4, Qr = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Co = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: ha,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function zs({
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
  initialTeamWizardTab: v = "import-group",
  initialProvisioningMode: g = "safe_bridge_guided",
  initialExistingGroups: C,
  initialPluginProposalsPopoverOpen: b = !1,
  initialOrcaHostProbe: T = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: D,
  initialTheme: k = "dark",
  botClockNowMs: x
} = {}) {
  const O = S.useMemo(
    () => pa(o),
    [o]
  ), u = S.useMemo(
    () => m ?? new Wr(),
    [m]
  ), $ = S.useRef(null), [R, N] = S.useState(
    () => u.getSnapshot()
  ), [F, V] = S.useState(t), [z, q] = S.useState(k), [oe, fe] = S.useState(
    a
  ), [ve, Ge] = S.useState(0), _ = sr($, {
    leftHubActive: O.embedBotChat,
    rightDrawerOpen: oe
  }), [A, K] = S.useState(
    c
  ), [Ee, st] = S.useState(
    l
  ), [bt, it] = S.useState(!1), [yt, nt] = S.useState(
    b
  ), [Lt, jt] = S.useState(
    h
  ), [ui, le] = S.useState(null), [pi, be] = S.useState("info"), [hi, Be] = S.useState(null), [Ft, No] = S.useState(
    p
  ), [mi, gi] = S.useState(v), [Pe, Gt] = S.useState(g), [$o, Do] = S.useState(() => C ?? []), [fi, Lo] = S.useState(!1), [vi, Ue] = S.useState(!1), [Ut, bi] = S.useState(null), at = S.useRef(0), It = (s) => {
    at.current++, bi(s);
  }, [yi, de] = S.useState(null), [Ii, ye] = S.useState("info"), [Si, Ht] = S.useState(!1), [ki, Zt] = S.useState(!1), [Ci, ue] = S.useState(null), [jo, Vt] = S.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [Fo, Go] = S.useState(), He = S.useRef(), [Pi, Ri] = S.useState(
    null
  );
  S.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && Ri(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [xi, Mi] = S.useState(null), [zt, Uo] = S.useState({}), [Ti, _i] = S.useState([]), [ne, Ei] = S.useState("local"), [Kt, Wt] = S.useState([]), [Bi, Ho] = S.useState(!1), [qt, St] = S.useState([]), [Ai, Zo] = S.useState(!1), [Ie, Qt] = S.useState(null), [Ae, Ze] = S.useState(null), [rt, Ve] = S.useState(null), [wi, ze] = S.useState(!1), [Oi, kt] = S.useState([]), [Ni, Ct] = S.useState({}), [$i, Vo] = S.useState(!1), [Jt, Di] = S.useState(!1), [Li, Xt] = S.useState(!1), [ji, zo] = S.useState("soul"), [Fi, Ko] = S.useState(null), Se = S.useRef(/* @__PURE__ */ new Map()), Pt = S.useRef(() => {
  });
  S.useEffect(() => {
    const s = Se.current;
    return () => {
      s.clear(), Se.current = /* @__PURE__ */ new Map();
    };
  }, [R.project.id, R.projectChatEpoch, u]);
  const [Gi, Ui] = S.useState([]), [Y, Rt] = S.useState(
    () => B && B.length > 0 ? B : Fe(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Hi, Wo] = S.useState(
    void 0
  ), [Yt, qo] = S.useState(
    n
  ), [ct, xt] = S.useState(
    i
  ), [Zi, Vi] = S.useState(null), [zi, Ki] = S.useState("otio"), [Ke, Wi] = S.useState(!1), [pe, ae] = S.useState(
    d
  ), [qi, Qi] = S.useState(50), [we, ke] = S.useState(null), [lt, Oe] = S.useState(null), [eo, Mt] = S.useState(!1), [to, Qo] = S.useState(!1), [Jo, Xo] = S.useState(!1), [Ji, oo] = S.useState({}), [Yo, es] = S.useState(), We = S.useRef(!1);
  S.useEffect(() => {
    if (ct) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && Qo(r);
    }).catch(() => {
      s && Qo(!1);
    }), () => {
      s = !1;
    };
  }, [e, ct]);
  const [Xi, ts] = S.useState(!1), [Yi, U] = S.useState(null), [en, Q] = S.useState(null), [re, Ne] = S.useState(
    T
  ), [os, Re] = S.useState(!1), [ee, $e] = S.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [tn, on] = S.useState(null), [sn, qe] = S.useState(null), [nn, Tt] = S.useState(!1), [an, De] = S.useState(
    null
  );
  S.useEffect(() => (N(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    N(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && $e((f) => f === r ? f : r);
  })), [u]), S.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), f = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && $e(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), qe(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), I = e.onThemeChange((y) => {
      q(y);
    });
    return e.discoverStudioBots && !B ? (Re(!0), e.discoverStudioBots({ activeProjectPath: ee }).then((y) => {
      if (!s) return;
      He.current = y.groupBindingSignature;
      const P = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      Ne(y), Rt(P), Wo(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: P.filter(Ts).map((M) => M.botId)
      }, !1), u.syncDiscoveredStudioBots(P);
    }).catch(() => {
      s && Ne(Co);
    }).finally(() => {
      s && Re(!1);
    })) : e.probeOrcaHost && !T && (Re(!0), e.probeOrcaHost().then((y) => {
      s && (Ne(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      s && Ne(Co);
    }).finally(() => {
      s && Re(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (on(y), y.boundProjectPath && $e(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), f?.(), I();
    };
  }, [e, u, T]), S.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && re?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && _i(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && re?.runtimeReachable ? (Ho(!0), e.listInstalledAgentEngines({ environmentId: ne }).then((r) => {
      !s || !Array.isArray(r) || (Wt(r), r.length > 0 && Qt(
        (f) => f && r.some((I) => I.agentId === f) ? f : r.find((I) => I.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && Wt([]);
    }).finally(() => {
      s && Ho(!1);
    })) : re?.runtimeReachable || (Wt([]), St([])), () => {
      s = !1;
    };
  }, [e, re?.runtimeReachable, ne]), S.useEffect(() => {
    if (!e?.listAgentEngineModels || !re?.runtimeReachable || !Ie) {
      St([]);
      return;
    }
    let s = !0;
    return Zo(!0), e.listAgentEngineModels({
      environmentId: ne,
      agentId: Ie
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      St(r);
      const f = r.find((I) => I.modelId === Ae) ?? r.find((I) => I.isDefault) ?? r[0];
      f ? (Ze(f.modelId), Ve(
        (I) => I && f.efforts.includes(I) ? I : f.defaultEffort ?? f.efforts[0] ?? null
      )) : (Ze(null), Ve(null));
    }).catch(() => {
      s && St([]);
    }).finally(() => {
      s && Zo(!1);
    }), () => {
      s = !1;
    };
  }, [e, re?.runtimeReachable, ne, Ie]), S.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const f = r.target;
      f && (f.tagName === "INPUT" || f.tagName === "TEXTAREA" || f.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), S.useEffect(() => {
    if (typeof window > "u" || _.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', f = (M) => {
      if (!M || typeof HTMLElement > "u" || !(M instanceof HTMLElement)) return !1;
      const j = M.tagName;
      return j === "INPUT" || j === "TEXTAREA" || j === "SELECT" || M.isContentEditable ? !0 : !!M.closest?.('[contenteditable="true"]');
    }, I = (M) => {
      if (!M || typeof Element > "u" || !(M instanceof Element)) return !1;
      if (M.closest?.(s))
        return !0;
      try {
        if (M.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, y = () => {
      if (typeof document > "u") return !1;
      const M = $.current ? [$.current, document] : [document];
      for (const j of M) {
        if (j.querySelector(r))
          return !0;
        try {
          if (j.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, P = (M) => {
      M.key === "Escape" && (M.defaultPrevented || Yt || ct || Lt || Ft || A || Ee || bt || yt || f(M.target) || I(M.target) || typeof document < "u" && (f(document.activeElement) || I(document.activeElement)) || y() || (M.preventDefault(), _.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", P, !1), () => window.removeEventListener("keydown", P, !1);
  }, [
    _.expandedZone,
    _.restoreExpandedZone,
    Yt,
    ct,
    Lt,
    Ft,
    A,
    Ee,
    bt,
    yt
  ]), S.useEffect(() => {
    if (!eo) return;
    const s = R.project.settings.fps, r = ir(R.project, 15), f = setInterval(() => {
      const I = u.getSnapshot().project.playhead.value, y = I + 2 >= r ? 0 : I + 2;
      u.scrubPlayhead(Z(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(f);
  }, [eo, R.project.settings.fps, u]);
  const { project: w } = R, xe = gt(w), so = xe?.id === Yo?.clipId ? xe?.takes.find((s) => s.id === Yo?.takeId) : void 0, rn = xe && so ? { ...xe, mediaRef: so.mediaRef } : xe, ss = w.nodeGraphs.find((s) => s.id === xe?.nodeGraphId) ?? w.nodeGraphs[0] ?? null, dt = w.pendingBotPatches ?? [], is = async (s) => {
    if (!(Jo || !e?.importMediaFiles)) {
      Xo(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || u.getSnapshot().project.id !== w.id) return;
        if (u.importMediaFiles(r)) {
          oo((I) => ({ ...I, ...Object.fromEntries(r.map((y) => [y.filePath, y.playbackUrl])) }));
          const f = gt(u.getSnapshot().project);
          f && u.scrubPlayhead(f.timelineStart), U(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        Q(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        Xo(!1);
      }
    }
  }, ns = (s, r) => {
    const f = s.takeCandidates ?? [];
    u.addFalTakeCandidates(f, r), oo((I) => ({
      ...I,
      ...Object.fromEntries(f.flatMap((y) => {
        const P = s.playbackUrls?.[y.id];
        return P ? [[y.mediaRef.uri, P]] : [];
      }))
    }));
  }, cn = async (s) => {
    if (!to || !e?.falRunQueue || We.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    We.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && u.getSnapshot().project.id === s.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), ns(r, s.durationSec ?? 5)), r;
    } finally {
      We.current = !1;
    }
  }, ln = async () => {
    if (We.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((M) => M.enabledByUser && !M.cacheHit && M.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !to || !r) {
      const M = await u.executeActivePlanDemo();
      M && U(`离线演示 · ${M.messageZh}`);
      return;
    }
    const f = w.modelPoolConfig ?? Ro, I = Ia(f.customFalEndpoints).filter((M) => M.modality === "video" && f.enabledModelIds.includes(M.modelId));
    We.current = !0;
    const y = [];
    let P = "";
    try {
      U("正在生成真实候选镜头…");
      const M = await u.executeActivePlanWithFal(async (j, E) => {
        const L = I.find((he) => he.modelId === j.providerId) ?? I.find((he) => he.category === "text-to-video");
        if (!L)
          return P = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: P } };
        const H = Math.min(45, Math.max(2, E?.clipDurationSec ?? 5)), G = E?.params, W = await e.falRunQueue({
          projectId: w.id,
          clipId: j.targetClipIds[0] ?? "new-shot",
          prompt: E?.prompt || j.labelZh,
          endpointIds: [L.modelId],
          durationSec: H,
          resolution: "480p",
          confirmedMaxCostUsd: j.estimatedCostUsd,
          startImageUrl: typeof G?.startImageUrl == "string" ? G.startImageUrl : void 0,
          videoUrl: typeof G?.videoUrl == "string" ? G.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return W.ok ? y.push({ result: W, durationSec: H }) : P = W.messageZh, {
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
      for (const j of y) ns(j.result, j.durationSec);
      U(P || M?.messageZh || "生成任务未完成。");
    } catch (M) {
      Q(M instanceof Error ? M.message : "无法执行生成计划。");
    } finally {
      We.current = !1;
    }
  }, Le = w.pendingNeedsMeCards ?? [], as = w.conflictSessions ?? [], rs = w.conflictAuditLog ?? [], ut = S.useMemo(
    () => nr(
      w.botPresence,
      R.ephemeralBotPresence
    ),
    [w.botPresence, R.ephemeralBotPresence]
  ), dn = w.botActions ?? [];
  S.useEffect(() => (u.setCursorsPaused(Ke), () => {
    u.setCursorsPaused(!0);
  }), [u, Ke]);
  const [un, cs] = S.useState(
    () => x ?? Date.now()
  ), io = x ?? un;
  S.useEffect(() => {
    if (x !== void 0 || Ke || ut.length === 0) return;
    cs(Date.now());
    const s = setInterval(() => {
      cs(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [x, Ke, ut]);
  const pn = ut.filter(
    (s) => ar(s, io)
  ).length, no = lt?.patch ?? (we ? dt.find((s) => s.patchId === we) : dt.find((s) => !!s.gradeParams)) ?? null;
  S.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Le)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Le]);
  const ls = S.useMemo(() => {
    const s = w.collaborationRoom ?? _e(
      Y,
      D ?? [],
      w.defaultResponderBotId
    );
    return s.messages.length === 0 && D && D.length > 0 ? { ...s, messages: [...D] } : s;
  }, [
    w.collaborationRoom,
    w.defaultResponderBotId,
    Y,
    D
  ]), se = ls.defaultResponderBotId ?? w.defaultResponderBotId ?? Y.find((s) => s.isDefaultLead)?.botId ?? Y[0]?.botId ?? null, hn = Y.find((s) => s.botId === se) ?? null, te = S.useMemo(
    () => Y.filter(Ts),
    [Y]
  ), Ce = se ?? te[0]?.botId ?? null, Qe = Ce ? Ni[Ce] ?? null : null;
  S.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = w.id;
    return Go(void 0), Vs(async (f) => {
      const I = u.getSnapshot().projectLoadEpoch, y = He.current, P = at.current, M = await s({ projectId: r }), j = () => f() && u.isCurrentProject(r, I) && P === at.current;
      if (j() && !M.stale && !M.error && y === He.current) {
        He.current = M.bindingSignature, Go(M.groupTitle);
        const E = Se.current;
        for (const L of M.messages) {
          if (L.senderType !== "bot" || !L.content.trim() || L.turnTrace && L.turnTrace.state !== "done") continue;
          const H = L.turnTrace ? `msg_orca_${L.turnTrace.turnId}` : L.messageId, G = E.get(H);
          !G || G.target.botId !== L.senderId || (E.delete(H), u.updateCollaborationMessageTurnState(H, "done", {
            recordHistory: !1,
            content: L.messageId === H ? L.content : `「${G.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(M.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          isCurrent: () => j() && M.bindingSignature === He.current
        });
      }
    }, 3e3);
  }, [e, u, w.id, R.projectChatEpoch, Ut]);
  const ds = te.length > 0;
  S.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !ds))
      return Vs(async (r) => {
        const f = u.getSnapshot().projectLoadEpoch, I = at.current, y = await s({ projectId: w.id });
        r() && !y.stale && I === at.current && u.isCurrentProject(w.id, f) && u.setTeamLiveStatus(y.members);
      }, 2e3);
  }, [e, u, w.id, R.projectChatEpoch, ds, Ut]), S.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = Se.current;
    let f = !1, I = !1, y, P = 1 / 0;
    const M = () => !f && u.isCurrentChatSession(w.id, R.projectChatEpoch), j = async (H, G, W = !1) => {
      if (!M()) return;
      const { turnTag: he, botName: me } = H.target, J = G.status === "working";
      if (G.interimText?.trim() && (H.interimText = G.interimText), G.status === "failed") {
        if (!W && !Qr.test(G.error ?? "") && ++H.failures < 3) return;
        H.blocked = !0;
      } else
        H.failures = 0, J && (H.expiresAt = Math.min(H.maxWallClockAt, Date.now() + ko));
      const Me = G.activitySteps?.length ? G.activitySteps : void 0, Ye = Me?.map((ge) => ge.kind === "tool" && ge.state === "running").lastIndexOf(!0) ?? -1, Pn = G.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Ye >= 0 ? `正在运行：${Me?.[Ye]?.label}（第 ${Ye + 1} 步）` : `正在思考下一步…${Me?.length ? `（已记录 ${Me.length} 步）` : ""}`, po = `msg_orca_${he}`, _t = {
        recordHistory: !1,
        content: J ? H.interimText : G.status === "done" ? G.replyText || `「${me}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [H.interimText, `无法获取「${me}」的回复：${G.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Me ? { activitySteps: Me } : {},
          thinkingSummary: J ? Pn : void 0,
          agentStatusDetail: G.agentStatusDetail ?? (J ? "thinking" : G.status),
          completedAtMs: J ? void 0 : Date.now()
        },
        toolCalls: G.toolCalls.length ? G.toolCalls.map(({ name: ge, state: Et }, ho) => ({
          callId: `${he}_${ho}`,
          toolName: ge,
          argsPreview: "",
          outputSummary: Et,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Et) ? "failed" : /done|success|complete|finish/i.test(Et) ? "succeeded" : J ? "running" : "interrupted"
        })) : void 0
      };
      if (G.status === "done") {
        const ge = u.getCollaborationRoom().messages.find((ho) => ho.messageId === po);
        (!ge?.turnTrace || await u.receiveChatActionReply({
          ...ge,
          content: _t.content ?? ge.content,
          turnTrace: { ...ge.turnTrace, ..._t.trace, state: "done", toolCalls: _t.toolCalls ?? ge.turnTrace.toolCalls }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && M() && r.delete(po);
      } else u.updateCollaborationMessageTurnState(po, J ? "working" : "blocked", _t);
    }, E = (H) => {
      if (!M() || I || ![...r.values()].some((W) => !W.blocked)) return;
      const G = Date.now() + H;
      G >= P || (clearTimeout(y), P = G, y = setTimeout(() => {
        P = 1 / 0, L();
      }, H));
    }, L = async () => {
      if (!(I || !M())) {
        I = !0;
        try {
          const H = [...r.values()].filter((W) => W.blocked ? !1 : Date.now() < W.expiresAt ? !0 : (j(W, { ...W.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), G = (W) => r.has(`msg_orca_${W.turnTag}`);
          for (let W = 0; W < H.length && M(); W += 5) {
            const he = H.slice(W, W + 5).filter(({ target: J }) => G(J));
            if (!he.length) continue;
            const me = await s.call(e, { targets: he.map(({ target: J }) => J) }).catch((J) => ({
              ok: !1,
              error: J instanceof Error ? J.message : String(J)
            }));
            if (!M()) return;
            for (const J of he) {
              if (!G(J.target)) continue;
              const Me = me.ok ? me.replies.find((Ye) => Ye.requestId === J.target.requestId && Ye.botId === J.target.botId) : void 0;
              await j(
                J,
                Me ?? {
                  ...J.target,
                  status: "failed",
                  toolCalls: [],
                  error: me.ok ? "Orca 未返回对应回执。" : me.error
                },
                !me.ok && "stale" in me && me.stale
              );
            }
          }
        } finally {
          I = !1, E(1e3);
        }
      }
    };
    return Pt.current = E, E(500), () => {
      f = !0, clearTimeout(y), Pt.current = () => {
      };
    };
  }, [e, w.id, R.projectChatEpoch, u]);
  const mn = S.useMemo(
    () => ma({
      roomMode: te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!re?.runtimeReachable,
      linkedBotCount: te.length
    }),
    [te.length, re?.runtimeReachable]
  );
  S.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ee,
      activeProjectRevision: w.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: se,
      linkedStudioBots: te.map((s) => s.botId),
      permissionMode: w.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Le.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ee,
    w.revision,
    o,
    se,
    te,
    w.permissionMode,
    Le
  ]);
  const Je = () => {
    if (e?.discoverStudioBots) {
      Re(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ee
      }).then((s) => {
        He.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Ne(s), Rt(r), Wo(s?.probeDurationMs), u.syncDiscoveredStudioBots(r), le(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Re(!1);
      });
      return;
    }
    lo();
  }, gn = (s, r, f) => {
    const y = Y.find((P) => P.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: ee,
        action: r,
        attachVideoStudioMcp: f
      }).then((P) => {
        Be(null), be(P.ok ? "success" : "error"), le(P.messageZh), P.ok && Je();
      });
      return;
    }
    Rt(
      (P) => P.map((M) => {
        if (M.botId !== s) return M;
        const j = r === "bind", E = j && (M.signals.hasVideoStudioMcp || !!f);
        return {
          ...M,
          linkState: j ? E ? "linked_ready" : "needs_mcp_setup" : M.signals.hasVideoStudioMcp || M.signals.installedOvsSkills.length > 0 || M.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...M.signals,
            hasVideoStudioMcp: E,
            explicitProjectBinding: j
          }
        };
      })
    ), Be(null), be("success"), le(
      r === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, us = () => {
    const s = Y.filter(
      (P) => P.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((P) => P.linkState !== "unrelated_hidden"), f = s.filter((P) => P.linkState === "unrelated_hidden"), I = (P) => ({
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
    return r.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Pe,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(I)
    }), f.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Pe,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: f.map(I)
    }), y;
  }, ps = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Lo(!0), ue(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Pe),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        Gt(s), Do(
          r.length > 0 ? r : us()
        );
      }).catch((s) => {
        ue(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Lo(!1);
      });
      return;
    }
    C || Do(us());
  }, ao = (s) => {
    gi(s), ue(null), de(null), No(!0), ps();
  }, fn = (s) => {
    if (ue(null), e?.importOrcaGroupToProject) {
      Ue(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: ee
      }).then((E) => {
        It(E), Vt(E.groupName), ye("success"), de(
          E.messageZh ?? `已成功接入并绑定团队「${E.groupName}」。`
        ), E.defaultResponderBotId && u.setDefaultResponderBotId(E.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: E.linkedBotIds
        }), Je();
      }).catch((E) => {
        ue(
          E instanceof Error ? E.message : "接入团队失败"
        );
      }).finally(() => {
        Ue(!1);
      });
      return;
    }
    const r = $o.find((E) => E.groupId === s.groupId), f = [
      ...r?.members ?? [],
      ...Y.filter((E) => E.origin === "orca_real_bot").map((E) => ({
        botId: E.botId,
        displayName: E.displayName,
        agent: E.agent,
        specialtySummary: E.specialtySummary,
        hasVideoStudioMcp: E.signals.hasVideoStudioMcp,
        installedOvsSkills: [...E.signals.installedOvsSkills],
        soulCapabilityTag: E.signals.soulCapabilityTag,
        paused: E.paused,
        linkState: E.linkState,
        ...E.hostLabel !== void 0 ? { hostLabel: E.hostLabel } : {},
        ...E.isRemoteHost !== void 0 ? { isRemoteHost: E.isRemoteHost } : {},
        ...E.server !== void 0 ? { server: E.server } : {}
      }))
    ], I = new Map(f.map((E) => [E.botId, E])), y = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((E) => I.get(E)).filter((E) => !!E) : r?.members ?? [];
    if (y.length === 0) {
      ue("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const P = y.find((E) => E.botId === s.defaultResponderBotId) ?? y[0], M = s.groupName ?? r?.name ?? "Orca 协作群", j = y.map((E) => E.displayName);
    Vt(M), P && u.setDefaultResponderBotId(P.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((E) => E.botId)
    }), It({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Pe,
      groupName: M,
      linkedBotIds: y.map((E) => E.botId),
      defaultResponderBotId: P?.botId ?? null,
      memberStatuses: y.map((E, L) => ({
        roleKey: `group-member-${L + 1}`,
        requestedName: E.displayName,
        displayName: E.displayName,
        botId: E.botId,
        state: E.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: E.botId === P?.botId,
        hasVideoStudioMcp: E.hasVideoStudioMcp
      })),
      ...Pe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: _s(
          M,
          j,
          ee
        )
      } : {},
      messageZh: `已接入团队「${M}」（共 ${y.length} 位成员：${j.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    }), ye("success"), de(
      `已接入团队「${M}」（共 ${y.length} 位成员：${j.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    );
  }, hs = async (s) => {
    It(s), Gt(s.modeUsed), Vt(s.groupName);
    const r = s.linkedBotIds.length, f = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || f) {
      Ht(!1), ye("success"), de(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Je();
      return;
    }
    const I = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await Xe(I) : !1) ? (Ht(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ye("info"), de(
      s.targetHintZh ?? s.messageZh ?? Bt
    )) : (ye("warning"), de(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ye("info"), de(
      s.targetHintZh ?? s.messageZh ?? Bt
    ))) : (Ht(!0), ye("warning"), de(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Je();
  }, vn = (s) => {
    if (ue(null), e?.provisionTeamFromTemplate) {
      Ue(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: ee
      }).then((L) => hs(L)).catch((L) => {
        ue(
          L instanceof Error ? L.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ue(!1);
      });
      return;
    }
    const r = va(s.templateId);
    if (!r) return;
    const f = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((L) => s.selectedRoleKeys.includes(L.roleKey)) : r.members, I = s.groupName?.trim() || r.defaultGroupName, y = f.map((L, H) => {
      const G = s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName;
      return {
        roleKey: L.roleKey,
        requestedName: G,
        displayName: G,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : H === 0,
        hasVideoStudioMcp: !1
      };
    }), P = f.map((L, H) => ({
      name: s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName,
      purpose: L.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : H === 0
    })), M = ba({
      groupName: I,
      members: P,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), j = P.map(
      (L) => ya({
        name: L.name,
        purpose: L.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), E = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: M,
      targetHintZh: Bt,
      offerCommands: j,
      modeUsed: Pe,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...Pe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: _s(
          I,
          y.map((L) => L.displayName),
          ee
        )
      } : {},
      messageZh: Bt
    };
    hs(E);
  }, bn = (s) => {
    if (ue(null), e?.refreshTemplateProvisioningStatus) {
      Ue(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: ee
      }).then((r) => {
        It(r), Gt(r.modeUsed);
        const f = r.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        ye(f > 0 ? "success" : "info"), de(
          r.messageZh ?? `已刷新：当前已就绪 ${f} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Je();
      }).catch((r) => {
        ue(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ue(!1);
      });
      return;
    }
    ye("info"), de(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, yn = (s, r) => {
    const f = async (I) => {
      if (!I.ok) {
        Be(I.botPromptText || null), be("error"), le(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        Zt(!1), Be(null), be("success"), le(I.messageZh);
        return;
      }
      if (Be(I.botPromptText), !await Xe(I.botPromptText)) {
        Zt(!0), be("warning"), le(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Zt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        be("warning"), le(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      be("info"), le(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((I) => f(I)).catch((I) => {
        Be(null), be("error"), le(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = ga({ name: s, purpose: r }), y = fa(s);
      f({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: y,
        messageZh: y
      });
    } catch (I) {
      Be(null), be("error"), le(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, ms = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: te.map((f) => f.botId)
    }), Rt(
      (f) => f.map((I) => ({ ...I, isDefaultLead: I.botId === s }))
    );
    const r = Y.find((f) => f.botId === s);
    U(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, ro = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: ee ?? w.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const f = await e.openOrcaApp();
        r = f.ok ? "已打开 Orca 桌面端。" : f.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (f) {
      r = `无法打开 Orca：${f instanceof Error ? f.message : String(f)}`;
    }
    return Mi(r), r;
  }, gs = (s, r) => {
    if (!Jt || xo(s) || r && r.length > 0) return !1;
    const f = [
      ...Y,
      ...Fe(se)
    ].flatMap(
      (I) => [I.botId, I.displayName, I.displayName.replace(/\s+/g, ""), I.alias, I.mentionHandle].filter((y) => !!y).map((y) => y.trim().replace(/^@/, "").toLowerCase())
    );
    return Sa(s, f).length === 0;
  }, fs = F === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", pt = async (s, r) => {
    if (gs(r.content, r.explicitMentions)) {
      Q(fs);
      return;
    }
    const f = Se.current, I = () => Se.current === f && u.isCurrentChatSession(w.id, R.projectChatEpoch);
    if (!I()) return;
    Uo(({ [s]: P, ...M }) => M);
    let y;
    try {
      const P = w.tracks.flatMap((E) => E.clips), M = r.rotateOnModelChange ?? wi, j = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        ...ne && !r.environmentId ? { environmentId: ne } : {},
        ...Qe && !M && !r.preferredSessionId && Ce ? {
          preferredSessionId: Qe,
          preferredSessionBotId: Ce
        } : {},
        ...Ie && !r.agentId ? { agentId: Ie } : {},
        ...Ae && !r.modelId ? { modelId: Ae } : {},
        ...rt && !r.effort ? { effort: rt } : {},
        ...M ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: w.name.slice(0, 256),
          width: w.settings.width,
          height: w.settings.height,
          fps: w.settings.fps,
          clipCount: P.length,
          durationSec: P.reduce((E, L) => Math.max(
            E,
            ot(L.timelineStart) + ot(L.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Jt ? void 0 : se ?? void 0,
          liveProject: w
        }
      });
      if (!I()) return;
      if (M && j?.ok && ze(!1), j?.dispatchedTargets?.length) {
        const E = Date.now();
        Ct((L) => {
          const H = { ...L };
          for (const G of j.dispatchedTargets)
            G.botId && G.chatId && (H[G.botId] = G.chatId);
          return H;
        });
        for (const L of j.dispatchedTargets)
          f.set(`msg_orca_${L.turnTag}`, {
            target: L,
            expiresAt: E + ko,
            maxWallClockAt: E + 60 * 6e4,
            failures: 0,
            blocked: !1
          });
        u.appendCollaborationMessages(j.dispatchedTargets.map((L) => ({
          messageId: `msg_orca_${L.turnTag}`,
          senderType: "bot",
          senderId: L.botId,
          senderName: L.botName,
          content: `已发送给「${L.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [L.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: L.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: L.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: L.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), Y, !1), Pt.current(500);
      }
      j?.failedTargets?.length ? y = {
        error: j.error || j.messageZh,
        errorCode: j.errorCode,
        recoverableActions: j.recoverableActions,
        botIds: j.failedTargets.map(({ botId: E }) => E)
      } : !j?.ok || !j.messageId ? y = {
        error: j?.error ?? j?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: j?.errorCode,
        recoverableActions: j?.recoverableActions
      } : j.dispatchedTargets?.length || (y = { messageId: j.messageId });
    } catch (P) {
      y = { error: P instanceof Error ? P.message : String(P), botIds: r.explicitMentions };
    }
    if (y && I()) {
      const P = y;
      Uo((M) => ({ ...M, [s]: P }));
    }
  }, co = async (s) => {
    Q(null);
    const r = xo(s.content);
    if (r === "/handoff-orca") {
      await ro();
      return;
    }
    if (gs(s.content)) {
      Q(fs);
      return;
    }
    if (!Mo(r) && te.length > 0) {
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
      }], Y, !1), await pt(I, s);
      return;
    }
    const f = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Fe(se)
    );
    if (!f.ok) {
      Q(f.messageZh);
      return;
    }
    Mo(r) && U(f.summaryZh), f.linkedPatchId && ke(f.linkedPatchId);
  }, lo = () => {
    if (!e?.probeOrcaHost) {
      Ne(Co);
      return;
    }
    Re(!0), e.probeOrcaHost().then((s) => {
      Ne(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      Re(!1);
    });
  }, vs = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && lo();
    });
  }, uo = async () => {
    const s = ee ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? ($e(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), qe(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((f) => {
        u.setGitHubBinding(f);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, In = async () => {
    Tt(!0), De(null);
    try {
      const s = await uo();
      if (!s)
        return De(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return De(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return De($t(s)), null;
    } finally {
      Tt(!1);
    }
  }, bs = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), $e(s.filePath), qe(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, ys = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, ee, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== ee && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), $e(r.filePath), qe(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, Sn = (s) => {
    ts(!0), Q(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const f = (/* @__PURE__ */ new Date()).toISOString(), I = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: ce["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: f
      };
      u.appendCollaborationMessages([I], Y), U(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && ke(r.patchIds[0]);
    }).finally(() => {
      ts(!1);
    });
  }, kn = (s, r) => {
    Tt(!0), De(null), qr({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: ee,
      bindProject: uo
    }).then((f) => {
      De(f.statusMessage);
    }).catch((f) => {
      De($t(f));
    }).finally(() => {
      Tt(!1);
    });
  }, Is = (s) => {
    Q(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      Q(r.error ?? "采纳提案失败");
      return;
    }
    we === s && ke(null), U("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, ht = (s, r, f) => {
    if (Q(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const I = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, y = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: I
      });
      y.ok ? (Oe(null), U(
        `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : Q(y.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const I = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (I) {
        if (r.actionType === "cancel")
          u.rejectTimelineEditProposal(I), U("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const P = u.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          P.ok ? U("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(P.messageZh);
        } else {
          const P = u.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          P.ok ? U("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(P.messageZh);
        }
        return;
      }
      const y = u.getSnapshot().activeExecutionPlan;
      if (y && (!s.planId || y.planId === s.planId)) {
        const P = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, M = u.approveExecutionPlan({
          plan: y,
          action: r.actionType,
          ...f ? { stepOverrides: f } : {},
          ...P !== void 0 ? { raisedRunCostCapUsd: P } : {}
        });
        if (!M.ok) {
          Q(M.messageZh);
          return;
        }
        if (M.cancelled) {
          U(M.messageZh);
          return;
        }
        ln();
        return;
      }
      if (r.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), U("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), U("已按你的选择处理待决策项。");
    }
  }, Ss = (s, r) => {
    const f = r.trim();
    if (!f) return;
    if (f.includes("本地") || f.includes("免费") || f.includes("0")) {
      const y = s.options.find((P) => P.actionType === "downgrade_local");
      if (y) {
        ht(s, y);
        return;
      }
    }
    if (f.includes("取消") || f.includes("停止") || f.includes("保留")) {
      const y = s.options.find((P) => P.actionType === "cancel");
      if (y) {
        ht(s, y);
        return;
      }
    }
    const I = s.options.find((y) => y.recommended) ?? s.options[0];
    I && (ht(s, I), U(`已收到自由回复「${f}」，按推荐路径继续执行。`));
  }, ks = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      Q(r.messageZh);
      return;
    }
    Q(null), U(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Cn = async (s, r) => {
    let f = r?.overlayAssets;
    if (s === "local-render" && !f && e?.captureOverlayAssets) {
      const y = u.getSnapshot().project, P = u.exportProvider.createDefaultLocalRenderSpec(y, r?.localRender);
      f = await e.captureOverlayAssets(y, P, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(s, { ...r, overlayAssets: f });
    const I = u.getSnapshot().lastExportPreview;
    if (e && I) {
      const y = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${I.fileName}.txt` : I.fileName,
        mimeType: I.mimeType,
        ...y ? { bytes: y.encode(I.content) } : {}
      });
    }
  }, Xe = async (s) => {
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
  return /* @__PURE__ */ X.jsxs(
    "div",
    {
      ref: $,
      className: `workbench-root aio-workbench-root ${O.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: _.layoutStyle,
      "data-theme": z,
      "data-locale": F,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(O.embedBotChat),
      "data-resizing": String(_.isResizing),
      "data-expanded-zone": _.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ X.jsx(
          rr,
          {
            projectName: w.name,
            locale: F,
            carrierMode: o,
            linkedGroupLabel: jo ?? (te.length > 0 ? `Orca 协作群 · ${te.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: hn?.displayName ?? null,
            splitCompareOpen: pe,
            pluginProposalsOpen: yt,
            orcaConnection: w.orcaConnection,
            orcaHostProbe: re,
            activeBotCount: pn,
            pendingProposalCount: dt.length,
            pendingNeedsMeCount: Le.length,
            githubBinding: w.githubBinding,
            orcaPopoverOpen: A,
            githubPopoverOpen: Ee,
            systemPopoverOpen: bt,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              it(!1), nt(!1), K((s) => !s);
            },
            onToggleGitHubPopover: () => {
              it(!1), nt(!1), st((s) => !s);
            },
            onToggleSplitCompare: () => ae((s) => !s),
            onTogglePluginProposals: () => {
              it(!1), nt((s) => !s);
            },
            onOpenExportModal: () => {
              Ki("otio"), qo(!0);
            },
            onToggleLocale: () => V((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              K(!1), st(!1), nt(!1), it((s) => !s);
            }
          }
        ),
        !O.embedBotChat && /* @__PURE__ */ X.jsx(
          fr,
          {
            open: yt,
            locale: F,
            pendingPatches: dt,
            pendingNeedsMeCards: Le,
            activeExecutionPlan: R.activeExecutionPlan,
            conflictSessions: as,
            autoApprovePolicy: w.autoApprovePolicy,
            conflictAuditLog: rs,
            rolledBackAuditIds: w.rolledBackAuditIds ?? [],
            activeComparePatchId: pe ? no?.patchId ?? null : null,
            activeCompareCandidateId: pe ? lt?.candidateId ?? null : null,
            onClose: () => nt(!1),
            onAcceptPatch: Is,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), we === s && ke(null);
            },
            onToggleComparePatch: (s) => {
              Oe(null), pe && we === s ? ae(!1) : (ke(s), ae(!0));
            },
            onSelectNeedsMeOption: ht,
            onFreeformNeedsMeReply: Ss,
            onToggleSplitCompareCandidate: (s, r) => {
              pe && lt?.candidateId === s ? (ae(!1), Oe(null)) : (ke(null), Oe({ candidateId: s, patch: r }), ae(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: ks
          }
        ),
        /* @__PURE__ */ X.jsx(
          vr,
          {
            open: A,
            locale: F,
            projectName: w.name,
            orcaHostProbe: re,
            orcaConnection: w.orcaConnection,
            orcaGroupTitle: Fo,
            discoveredBots: Y,
            boundProjectPath: ee,
            probing: os,
            onClose: () => K(!1),
            onRecheckHost: lo,
            onOpenOrcaApp: ro,
            onImportTeam: () => {
              K(!1), ao("import-group");
            },
            onBindAndWatchProject: uo,
            onCopyText: Xe
          }
        ),
        /* @__PURE__ */ X.jsx(
          br,
          {
            open: Ee,
            locale: F,
            githubBinding: w.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ee) ? null : ee,
            busy: nn,
            statusMessage: an,
            onClose: () => st(!1),
            onBindProject: e?.bindAndWatchProjectFile ? In : void 0,
            onRunAction: kn
          }
        ),
        /* @__PURE__ */ X.jsx(
          yr,
          {
            open: bt,
            locale: F,
            revision: w.revision,
            invariantsValid: R.invariants.valid,
            boundProjectPath: ee,
            diagnostics: tn,
            statusNote: sn,
            onClose: () => it(!1),
            onOpenProjectFile: e?.openProjectFile ? bs : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                Mt(!1), es(void 0), oo({}), ae(!1), U(null), Q(null), $e(s.orcaConnection?.boundProjectPath ?? null), qe("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                qe(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => ys() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => ys(!0) : void 0,
            onOpenModelSettings: () => xt(!0)
          }
        ),
        /* @__PURE__ */ X.jsxs(
          "div",
          {
            className: `aio-main-stage ${O.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              O.embedBotChat && /* @__PURE__ */ X.jsx(
                cr,
                {
                  canUndoChatActions: (s) => u.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    u.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    u.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, r, f) => {
                    u.confirmChatMedia(
                      s,
                      r,
                      f,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  teamLiveStatus: R.teamLiveStatus,
                  locale: F,
                  demoBusy: Xi,
                  demoStatusMessage: Yi,
                  pendingPatches: dt,
                  takeProposals: R.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: pe ? no?.patchId ?? null : null,
                  activeCompareCandidateId: pe ? lt?.candidateId ?? null : null,
                  guardrailMessage: en,
                  permissionMode: w.permissionMode,
                  budgetGuard: w.budgetGuard,
                  costLedger: w.costLedger,
                  activeExecutionPlan: R.activeExecutionPlan,
                  pendingNeedsMeCards: Le,
                  conflictSessions: as,
                  autoApprovePolicy: w.autoApprovePolicy,
                  conflictAuditLog: rs,
                  rolledBackAuditIds: w.rolledBackAuditIds,
                  roomTitle: jo,
                  orcaGroupTitle: Fo,
                  roomMode: te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!re?.runtimeReachable,
                  discoveredBots: Y,
                  defaultResponderBotId: se,
                  roomMessages: ls.messages,
                  harnessManifest: mn,
                  continueInOrcaNote: xi,
                  orcaDispatchFeedback: zt,
                  projectName: w.name,
                  environments: Ti,
                  activeEnvironmentId: ne,
                  onSelectEnvironment: (s) => {
                    Ei(s), Ze(null), Ve(null);
                  },
                  installedEngines: Kt,
                  loadingEngines: Bi,
                  engineModels: qt,
                  loadingModels: Ai,
                  selectedAgentId: Ie,
                  selectedModelId: Ae,
                  selectedEffort: rt,
                  onSelectEngine: (s) => {
                    Qt(s), Ze(null), Ve(null), Qe && ze(!0);
                  },
                  onSelectModel: (s, r) => {
                    Ze(s), r && Ve(r), Qe && ze(!0);
                  },
                  onSelectEffort: (s) => {
                    Ve(s), Qe && ze(!0);
                  },
                  memberSessions: Oi,
                  activeSessionId: Qe,
                  loadingSessions: $i,
                  onOpenSessionsPopover: () => {
                    const s = se ?? te[0]?.botId;
                    !s || !e?.listMemberSessions || (Vo(!0), e.listMemberSessions({ environmentId: ne, memberId: s }).then((r) => kt(r)).catch(() => kt([])).finally(() => Vo(!1)));
                  },
                  onSelectSession: (s) => {
                    Ce && Ct((r) => ({
                      ...r,
                      [Ce]: s
                    })), ze(!1);
                  },
                  onCreateNewSession: () => {
                    const s = Ce;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: ne,
                      memberId: s,
                      ...Ie ? { agentId: Ie } : {},
                      ...Ae ? { modelId: Ae } : {},
                      ...rt ? { effort: rt } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (Ct((f) => ({
                        ...f,
                        [s]: r.session.sessionId
                      })), kt((f) => [r.session, ...f]), ze(!1), U(`已为成员开启新对话：${r.session.title}`)) : Q(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: ne,
                      sessionId: s,
                      title: r
                    }).then((f) => {
                      f.ok && kt(
                        (I) => I.map((y) => y.sessionId === s ? { ...y, title: f.title } : y)
                      );
                    });
                  },
                  mentionOnlyMode: Jt,
                  onToggleMentionOnlyMode: (s) => Di(s),
                  onSteerNowMessage: (s) => {
                    co({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return U(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const f = zt[s.messageId], I = f && "error" in f ? f.botIds : void 0;
                    if (r.kind === "cold_launch")
                      Ct((y) => {
                        const P = { ...y };
                        for (const M of I ?? (Ce ? [Ce] : []))
                          delete P[M];
                        return P;
                      }), pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const y = qt.find((M) => M.modelId !== Ae) ?? qt[0], P = Kt.find((M) => M.agentId !== Ie) ?? Kt[0];
                      y && Ze(y.modelId), P && Qt(P.agentId), pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        agentId: r.agentId ?? P?.agentId,
                        modelId: r.modelId ?? y?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    Ko(s ?? se ?? null), zo(r ?? "soul"), Xt(!0);
                  },
                  queuedFollowUps: Gi,
                  nativeFollowUp: te.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: ms,
                  onOpenManageBotsDrawer: () => jt(!0),
                  onOpenImportOrcaGroupWizard: () => ao("import-group"),
                  onOpenCreateTeamTemplateWizard: () => ao("create-template"),
                  onContinueInOrca: ro,
                  canRetryOrcaReply: (s) => !!Se.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = Se.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const f = Date.now();
                    r.expiresAt = f + ko, r.maxWallClockAt = Math.max(r.maxWallClockAt, f + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), Pt.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = zt[s.messageId];
                    r && "error" in r && pt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: co,
                  onInterruptTurn: (s) => {
                    const r = Se.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), U(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Ui((r) => [...r, s]), U(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Sn,
                  onSendInstruction: (s) => void co({ content: s }),
                  onAcceptPatch: Is,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), we === s && ke(null);
                  },
                  onToggleComparePatch: (s) => {
                    Oe(null), pe && we === s ? ae(!1) : (ke(s), ae(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), U({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const f = w.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(f, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: I
                    }), U(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    Q(null);
                    const s = u.runDemoCostApprovalScenario();
                    U(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    Q(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    U(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    Q(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && U(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: ht,
                  onFreeformNeedsMeReply: Ss,
                  onToggleSplitCompareCandidate: (s, r) => {
                    pe && lt?.candidateId === s ? (ae(!1), Oe(null)) : (ke(null), Oe({ candidateId: s, patch: r }), ae(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: ks,
                  shotRoutingPreview: Zi,
                  onOpenModelSettings: () => xt(!0),
                  onTriggerShotRoutingPreview: () => {
                    Q(null);
                    const s = u.previewShotModelRouting(!0);
                    Vi(s);
                    const r = s.filter(
                      (I) => I.chosenChannel === "local_motion_graphic_ae"
                    ).length, f = s.reduce(
                      (I, y) => I + y.estimatedCostUsd,
                      0
                    );
                    U(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${f.toFixed(2)}）。${s.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              O.embedBotChat && _.expandedZone === "none" && /* @__PURE__ */ X.jsx(
                bo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: F === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: _.leftHubWidth,
                  min: _.bounds.leftMin,
                  max: _.bounds.leftMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setLeftHubWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ X.jsx(
                lr,
                {
                  locale: F,
                  embedBotChat: O.embedBotChat,
                  project: w,
                  activeClip: rn,
                  auditioning: !!so,
                  activeGraph: ss,
                  playbackUrls: Ji,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ee,
                  luts: w.luts,
                  playhead: w.playhead,
                  isPlaying: eo,
                  canUndo: R.canUndo,
                  canRedo: R.canRedo,
                  cursorsHidden: Ke,
                  splitCompareOpen: pe,
                  splitPositionPct: qi,
                  comparePatch: no,
                  isExpanded: _.expandedZone === "preview",
                  onToggleExpand: _.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void is(s) : void 0,
                  onOpenProject: e?.openProjectFile ? bs : void 0,
                  onGenerateFirstShot: () => {
                    _.restoreExpandedZone(), fe(!0), Ge((s) => s + 1);
                  },
                  onTogglePlay: () => Mt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => Wi((s) => !s),
                  onToggleSplitCompare: () => ae((s) => !s),
                  onChangeSplitPosition: Qi
                }
              ),
              oe && _.expandedZone === "none" && /* @__PURE__ */ X.jsx(
                bo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: F === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: _.rightDrawerWidth,
                  min: _.bounds.rightMin,
                  max: _.bounds.rightMax,
                  onResizeStart: () => _.setIsResizing(!0),
                  onResize: _.setRightDrawerWidth,
                  onResizeEnd: () => _.setIsResizing(!1),
                  onReset: _.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ X.jsx(
                Ir,
                {
                  generationCard: /* @__PURE__ */ X.jsx(
                    dr,
                    {
                      project: w,
                      clip: xe,
                      focusPrompt: ve,
                      queueAvailable: !!e?.falRunQueue,
                      ready: to,
                      quote: e?.falQuote,
                      run: cn,
                      adopt: (s) => {
                        const r = u.adoptFalTake(s);
                        return r && Mt(!1), r;
                      },
                      audition: (s, r) => {
                        Mt(!1), es({ clipId: s, takeId: r }), u.selectClip(s);
                        const f = gt(u.getSnapshot().project);
                        f && u.scrubPlayhead(f.timelineStart);
                      },
                      openSettings: () => xt(!0)
                    }
                  ),
                  locale: F,
                  connectedMemberCount: te.filter((s) => !s.paused).length,
                  open: oe,
                  project: w,
                  activeClip: xe,
                  activeGraph: ss,
                  luts: w.luts,
                  onToggleOpen: () => fe((s) => !s),
                  onUpdateColorGrade: (s, r, f) => u.updateColorGrade(s, r, f),
                  onUpdateLut3d: (s, r, f, I) => u.updateLut3d(s, r, f, I),
                  onUpdateAudioMix: (s, r, f) => {
                    const I = w.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: f,
                        bgmTrackIds: I
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    u.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, f) => {
                    u.setClipTransition(s, r, f);
                  },
                  onApplyCommercialMotion: (s, r, f) => {
                    u.applyCommercialMotionTemplate(s, r, f);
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
                  onApplyProgrammaticMotion: (s, r, f) => {
                    u.applyProgrammaticMotionTemplate(s, r, f);
                  },
                  onClearProgrammaticMotion: (s) => {
                    u.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: Pi,
                  onApplyMathExplainer: (s, r) => {
                    u.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    u.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, f) => {
                    u.upsertSubtitleCue(s, r, f);
                  }
                }
              )
            ]
          }
        ),
        _.expandedZone === "none" && /* @__PURE__ */ X.jsx(
          bo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: F === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: _.timelineHeight,
            min: _.bounds.timelineMin,
            max: _.bounds.timelineMax,
            onResizeStart: () => _.setIsResizing(!0),
            onResize: _.setTimelineHeight,
            onResizeEnd: () => _.setIsResizing(!1),
            onReset: _.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ X.jsx(
          ur,
          {
            onImportMedia: e?.importMediaFiles ? () => void is() : void 0,
            importingMedia: Jo,
            locale: F,
            project: w,
            tracks: w.tracks,
            playhead: w.playhead,
            selectedClipId: w.selectedClipId ?? null,
            botPresence: ut,
            botActions: dn,
            choreoEnteringTargets: R.choreoEnteringTargets,
            canUndo: R.canUndo,
            canRedo: R.canRedo,
            lastTimelineError: R.lastTimelineError,
            nowMs: io,
            trackDensity: _.trackDensity,
            onChangeTrackDensity: _.setTrackDensity,
            isExpanded: _.expandedZone === "timeline",
            onToggleExpand: _.toggleExpandTimeline,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => u.splitClipAtFrame(s, r),
            onMoveClip: (s, r, f) => u.moveClip(s, r, f),
            onTrimClip: (s, r, f) => u.trimClip(s, r, f),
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
            onUpsertSubtitleCue: (s, r, f) => {
              u.upsertSubtitleCue(s, r, f);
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
          pr,
          {
            presence: ut,
            containerRef: $,
            hidden: Ke,
            nowMs: io
          }
        ),
        /* @__PURE__ */ X.jsx(
          Sr,
          {
            hostAdapter: e,
            project: w,
            open: Yt,
            initialFormat: zi,
            manifests: w.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => qo(!1),
            onPlanExport: Cn
          }
        ),
        /* @__PURE__ */ X.jsx(
          kr,
          {
            open: ct,
            locale: F,
            modelPoolConfig: w.modelPoolConfig,
            budgetGuard: w.budgetGuard,
            costLedger: w.costLedger,
            cycleSpentUsd: w.cycleSpentUsd,
            onClose: () => xt(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              U(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              U(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Xe,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? vs : void 0
          }
        ),
        O.embedBotChat && /* @__PURE__ */ X.jsx(
          Cr,
          {
            open: Lt,
            locale: F,
            discoveredBots: Y,
            defaultResponderBotId: se,
            probeDurationMs: Hi,
            refreshing: os,
            statusMessage: ui,
            statusTone: pi,
            handoffPromptText: hi,
            autoExpandPrompt: ki,
            onClose: () => jt(!1),
            onRefresh: Je,
            onAuthorizeBot: gn,
            onSetDefaultLead: ms,
            onProposeNewBot: yn,
            onCopyPrompt: Xe,
            onOpenRoleSoulEditor: (s, r) => {
              jt(!1), Ko(s ?? se ?? null), zo(r ?? "soul"), Xt(!0);
            }
          }
        ),
        O.embedBotChat && /* @__PURE__ */ X.jsx(
          Pr,
          {
            open: Li,
            locale: F,
            initialTab: ji,
            bots: Y.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: Fi ?? se,
            environmentId: ne,
            onClose: () => Xt(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        O.embedBotChat && /* @__PURE__ */ X.jsx(
          Rr,
          {
            open: Ft,
            initialTab: mi,
            locale: F,
            provisioningMode: Pe,
            existingGroups: $o,
            discoveredBots: Y,
            loadingGroups: fi,
            busy: vi,
            provisioningResult: Ut,
            statusMessage: yi,
            statusTone: Ii,
            errorMessage: Ci,
            autoExpandPrompt: Si,
            onClose: () => No(!1),
            onRefreshGroups: ps,
            onImportGroup: fn,
            onProvisionTemplate: vn,
            onRefreshTemplateStatus: bn,
            onCopyGuidedSetup: Xe,
            onOpenOrcaApp: vs
          }
        )
      ]
    }
  );
}
const oc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "60be825403cb2dbb44aafaf380bba91adc8bda16",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: ka
});
function sc(m, e) {
  const o = Rn.createRoot(m);
  return o.render(Cs.createElement(zs, e)), {
    rerender(t) {
      o.render(Cs.createElement(zs, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  ac as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  rc as ActiveStudioSessionPointerSchema,
  cc as BANNED_TEAM_JARGON_TOKENS,
  ce as BOT_ROLE_DEFAULTS,
  lc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Un as BotActionEventSchema,
  dc as BotDrivenParameterPatchSchema,
  Gn as BotPresenceStateSchema,
  uc as CLIP_TRANSITION_PRESET_IDS,
  Wc as COMMERCIAL_MOTION_TEMPLATES,
  qc as COMMERCIAL_MOTION_TEMPLATE_IDS,
  pc as ClipTransitionPresetIdSchema,
  qs as ClipTransitionSchema,
  hc as CollaborationRoomStateSchema,
  ei as CommercialMotionBaseParamsSchema,
  Ys as CommercialMotionTemplateIdSchema,
  mc as DEFAULT_FAL_MODEL_CATALOG,
  Ro as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  gc as DEFAULT_POSTPROCESSING_STACK,
  Zn as GitHubBindingStateSchema,
  fc as GitHubBotActionRequestSchema,
  vc as MATH_EXPLAINER_TEMPLATES,
  bc as MATH_EXPLAINER_TEMPLATE_IDS,
  yc as MIT_GL_TRANSITION_MANIFEST,
  Qc as MOTION_3D_PRESETS,
  Ic as MOTION_3D_PRESET_IDS,
  $n as MathExplainerSceneSchema,
  Mn as Motion3DPresetIdSchema,
  Ks as Motion3DSceneSchema,
  pr as MultiBotCursorLayer,
  Sc as NeedsMeDecisionCardSchema,
  ha as ORCA_PLUGIN_INSTALL_COMMAND,
  ka as OVS_CORE_SCHEMA_VERSION,
  kc as OrcaBotServerInfoSchema,
  Cc as OrcaHostProbeResultSchema,
  Pc as OrcaHostProbeResultV2Schema,
  Rc as PRESET_VIDEO_TEAM_TEMPLATES,
  Jc as PROGRAMMATIC_MOTION_TEMPLATES,
  xc as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Mc as PluginSidebarCockpitStateSchema,
  Tc as PostprocessingStackSchema,
  Ln as ProgrammaticMotionParamsSchema,
  _c as ProgrammaticMotionSceneSchema,
  Dn as ProgrammaticMotionTemplateIdSchema,
  et as ProjectDocumentSchema,
  Ec as ProposeNewStudioBotResultSchema,
  Bc as StudioBotCapabilityRecordSchema,
  Ac as StudioCarrierModeSchema,
  wc as StudioHostCapabilitiesSchema,
  Bt as TEAM_CREATION_HANDOFF_HINT_ZH,
  Oc as TeamProvisioningError,
  Nc as TeamProvisioningResultSchema,
  oc as VENDOR_PROVENANCE,
  zs as WorkbenchApp,
  Wr as WorkbenchStore,
  Fn as applyConfirmedBotPatchToProject,
  Wn as applyTimelineEditProposalInProject,
  $c as assertSafeCliBotRef,
  _s as buildGuidedGroupSetupPayload,
  Dc as buildMultiBotCollabPrompt,
  ya as buildSanitizedOfferCommand,
  ga as buildSingleBotCreationPromptZh,
  fa as buildSingleBotCreationTargetHintZh,
  ba as buildTeamCreationBotPromptZh,
  Lc as classifyStudioBotLinkState,
  Fe as createBuiltinLocalPerspectiveBots,
  _e as createDefaultCollaborationRoomState,
  ma as createDefaultHarnessManifest,
  jc as createDefaultPostprocessingStack,
  Fc as createInitialProject,
  Z as createRationalTime,
  pa as createStudioHostCapabilities,
  ie as createTimeRange,
  jn as fromBridgeV1ApplyBotPatch,
  Gc as fromBridgeV1GitHubSyncAction,
  Uc as getMitTransitionManifestEntry,
  Da as getMotion3DPreset,
  Ja as getProgrammaticMotionTemplate,
  zn as inspectTimelineForProject,
  ar as isBotPresenceActive,
  Xc as listCommercialMotionTemplates,
  Hc as listMitTransitionPresets,
  Yc as listMotion3DPresets,
  el as listProgrammaticMotionTemplates,
  sc as mountWorkbenchUi,
  Kn as proposeTimelineEditInProject,
  ol as resolveActiveClipTransitionAtPlayhead,
  sl as resolveClipCommercialMotion,
  da as routeRoomMessage,
  Zc as sanitizeSafeCliBotRef,
  Vc as searchOfflineFalModels,
  Yn as selectModelForShot,
  zc as toBridgeV1Snapshot,
  Te as validateProjectInvariants
};
