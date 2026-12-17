/* Bundled offline from IcestoneTech/video-studio-core@b01aabd6aa7560f72a03190ffa77d1a19cc3850c (@ovs/workbench-ui) */
import { r as C, j as Y, c as _n, R as Ts } from "./react-vendor.js";
import { aE as Mo, K as Oo, h as ae, Y as bt, U as En, J as st, aF as Bn, M as Js, i as V, aG as Xs, aH as Ys, v as _e, aI as Ee, u as ei, x as An, aJ as wn, createBlankStudioProject as Nn, ProjectDocumentSchema as tt, n as On, o as $n, aK as Dn, aL as Ln, aM as jn, MathExplainerSceneSchema as Fn, e as Gn, d as Un, aN as Hn, a3 as pe, ai as Zn, aO as Vn, aP as zn, aQ as Kn, aR as Wn, a as qn, aS as Qn, aT as Jn, aU as Xn, aV as Yn, aa as Ms, aC as ea, ae as ta, aW as oa, ak as _o, aX as sa, aY as ia, a9 as na, aZ as aa, a_ as _s, a$ as ra, b0 as yo, b1 as ca, b2 as la, b3 as da, b4 as ua, ac as Ge, b5 as Fe, b6 as Es, b7 as pa, parseOvsActionsFromReply as ha, b8 as Eo, routeRoomMessage as ma, af as ga, orcaHistoryFingerprint as Bs, b9 as Bo, ba as fa, ab as As, ap as va, ad as ba, bb as ya, bc as Ia, bd as Sa, be as Ca, bf as ka, bg as ws, al as Pa, extractRawMentionHandles as Ra, bh as At, O as xa } from "./core-schema.js";
import { bi as dc, bj as uc, bk as pc, bl as hc, bm as mc, a0 as gc, bn as fc, bo as vc, av as bc, bp as yc, bq as Ic, MATH_EXPLAINER_TEMPLATES as Sc, MATH_EXPLAINER_TEMPLATE_IDS as Cc, D as kc, br as Pc, bs as Rc, bt as xc, bu as Tc, bv as Mc, aD as _c, bw as Ec, bx as Bc, c as Ac, by as wc, bz as Nc, bA as Oc, bB as $c, bC as Dc, bD as Lc, bE as jc, bF as Fc, aq as Gc, bG as Uc, bH as Hc, createInitialProject as Zc, bI as Vc, N as zc, bJ as Kc, bK as Wc, au as qc, am as Qc } from "./core-schema.js";
import { D as Ta, q as Ma, s as _a, v as Ea, t as Ba, u as Aa, w as wa, x as Na, y as Oa, A as $a, B as Da, z as La, E as ja, F as Fa, G as ti, H as jt, I as Ao, J as oi, K as $t, m as Ga, d as si, f as ii, g as ni, T as ot, L as ai, O as Ua, Q as Ns, R as Os, S as Ha, U as Dt, V as $s, X as Ds, Y as Ls, Z as js, _ as Za, $ as Va, a0 as za, a1 as Ka, a2 as Wa, a3 as qa, a4 as Qa, a5 as Io, a6 as Ja, a7 as Xa, a8 as Ya, a9 as er, n as tr } from "./ovs-engines.js";
import { o as Xc, aa as Yc, M as el, P as tl, ab as ol, ac as sl, ad as il } from "./ovs-engines.js";
import { r as or, p as sr, b as wo, g as ir, B as nr, d as So, c as Co, f as ft, e as ar, h as rr, i as cr, m as lr, j as dr, A as ur, k as pr, l as ko, P as hr, F as mr, n as gr, M as fr } from "./workbench-components.js";
import { o as al, q as rl } from "./workbench-components.js";
import { I as vr, W as ri, D as wt, s as Fs, d as br, e as yr, P as Ir, O as Sr, G as Cr, S as kr, f as Pr, E as Rr, g as xr, h as Tr, T as Mr, i as _r, j as Lt } from "./workbench-modals.js";
const Gs = "ovs.webgpu-compositor", Us = "ovs.export-interop", Hs = Ta.id, $o = {
  serializeProjectToOtio: wa,
  validateOtioDocument: Aa,
  exportProjectToFcpxml: Ba,
  validateFcpxmlDocument: Ea,
  createDefaultLocalRenderSpec: _a,
  planFfmpegRender: Ma
}, Er = [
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
function Zs(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = Er.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, a = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Fa;
  return {
    mode: a,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function Br() {
  return {
    manifest: {
      id: Gs,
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
      const m = Date.now(), e = await sr(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: Gs,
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
      return or(m);
    }
  };
}
function Ar(m = $o) {
  return {
    manifest: {
      id: Us,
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
        connectorId: Us,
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
      return wo(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function wr(m = {}, e = {}) {
  const o = e.exportProvider ?? $o, t = new Na(m);
  return t.register(Br()), t.register(Ar(o)), Oa(t, e.aiProviders), t.register(new $a(e.aeBridge)), t.register(new Da()), t.register(new La()), t.register(ja()), t;
}
function Nr(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new ti(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Or(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new ti(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Vs(m, e) {
  return JSON.stringify([m, e]);
}
function ci(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function zs(m, e, o) {
  const t = [], n = [], i = [], a = /* @__PURE__ */ new Set();
  for (const c of m) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: h, title: p } = c, v = (_) => JSON.stringify([
      _.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? h : void 0,
      p
    ]), g = v(c.filePath);
    if (a.has(g)) continue;
    const P = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in P) {
      i.push(P.error);
      continue;
    }
    const b = v("pending" in P ? P.pending.filePath : P.filePath);
    a.has(b) || ("pending" in P ? n.push(P.pending) : t.push({ ...c, filePath: P.filePath })), a.add(g), a.add(b);
  }
  return { ready: t, pending: n, warnings: i };
}
class $r {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const a = i.turnTrace?.actionExecution;
      return a && (ci(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      n.get(i) !== "settled" && n.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Dr(m, e) {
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
function Po(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function Ks(m, e, o) {
  return Ys.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function li(m, e) {
  const o = (c) => Oo(c, e), t = (c, l) => {
    const d = Math.round((st(c) + st(l)) * e);
    return V(Math.max(l.value > 0 ? 1 : 0, d - o(c).value), e);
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
function di(m, e, o) {
  const t = o ? m.tracks.find((n) => n.id === o) : m.tracks.find((n) => n.kind === e);
  if (o && t?.kind !== e) throw new Error("目标轨道不存在或类型不符。");
  return t;
}
function Lr(m, e) {
  try {
    if (di(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function jr(m, { action: e, media: o }, t) {
  const n = m.settings.fps, i = (b) => V(b, n), a = (b) => Math.round(st(b) * n), c = (b, _, B = 0) => b ?? (_ === void 0 ? B : Math.round(_ * n)), l = (b, _) => {
    const B = di(m, b, _);
    if (B) return { track: B, project: m };
    const $ = Xs.parse({ kind: b, id: `${t}_track`, name: b === "subtitle" ? "S1 字幕" : b });
    return { track: $, project: { ...m, tracks: [...m.tracks, $] } };
  };
  if (e.type === "set_project_meta") {
    const { title: b, width: _ = m.settings.width, height: B = m.settings.height, fps: $ = n } = e, k = $ === n ? m : li(m, $);
    return { project: { ...k, name: b ?? m.name, settings: { ...k.settings, width: _, height: B, fps: $ } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const b = e.type === "add_shot_clip" ? e : void 0, _ = b?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = b?.trackKind ?? (_ && b ? m.tracks.find((u) => u.id === _)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), $ = l(B, _), k = $.track.clips.reduce((u, N) => Math.max(u, a(N.timelineStart) + a(N.sourceRange.duration)), 0), M = o ? Math.floor(o.durationSeconds * n + 1e-6) : c(b?.durationFrames, b?.durationSec, 3 * n), O = ae(i(0), i(Math.max(1, Math.round(M)))), w = bt.parse({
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
      transitionIn: b?.transitionIn ? Ks(b.transitionIn, Math.min(0.5, M / n), `${t}_in`) : void 0
    });
    return { project: jt($.project, $.track.id, w), primary: w };
  }
  if (e.type === "upsert_subtitle") {
    const b = l("subtitle"), _ = e.subtitleId ?? `${t}_cue`, B = b.track.clips.find((T) => T.subtitleCues.some((U) => U.id === _)), $ = B?.subtitleCues.find((T) => T.id === _), k = c(e.startFrame, e.startSec, a($ ? $.range.startTime : m.playhead)), M = c(e.endFrame, e.endSec, $ ? k + a($.range.duration) : k + Math.round(2 * n));
    if (M <= k) throw new Error("字幕结束时间必须晚于开始时间。");
    const O = En.parse({ id: _, text: e.text, range: ae(i(k), i(M - k)), style: e.style ?? $?.style }), w = B ?? b.track.clips.find((T) => T.metadata?.chatSubtitleCarrier === !0), u = w ?? bt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: ae(i(0), i(M)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), N = {
      ...u,
      subtitleCues: [...u.subtitleCues.filter((T) => T.id !== _), O],
      sourceRange: { ...u.sourceRange, duration: i(Math.max(M, a(u.sourceRange.duration))) }
    };
    return { project: Po(b.project, b.track, w ? b.track.clips.map((T) => T.id === u.id ? N : T) : [...b.track.clips, N]), primary: { ...N, timelineStart: i(k) } };
  }
  if (e.type === "update_color_grade") {
    const b = m.nodeGraphs.find((N) => N.nodes.some((T) => T.kind === "color_grade"));
    if (!b) throw new Error("未找到调色节点。");
    const _ = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, B = _ && ir(m.luts).find((N) => N.id === _ || N.title === _), $ = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !B && $ === void 0) throw new Error("未找到调色预设。");
    const { warmth: k } = e;
    let M = e.temperature;
    M === void 0 && k !== void 0 && (M = Math.abs(k) <= 1 ? k * 100 : k);
    const O = M === void 0 ? $ : Math.max(-100, Math.min(100, M)), w = b.nodes.map((N) => {
      if (N.kind === "lut_3d" && B) return { ...N, params: { ...N.params, lutId: B.id } };
      if (N.kind !== "color_grade") return N;
      const { exposure: T = N.params.exposure, contrast: U = N.params.contrast, saturation: j = N.params.saturation } = e, K = O ?? N.params.temperature;
      return { ...N, params: { ...N.params, exposure: T, contrast: U, saturation: j, temperature: K } };
    }), u = B && w.some((N) => N.kind === "lut_3d") && !m.luts.some((N) => N.id === B.id);
    return { project: {
      ...m,
      luts: u ? [...m.luts, B] : m.luts,
      nodeGraphs: m.nodeGraphs.map((N) => N.id === b.id ? { ...b, nodes: w } : N)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), v = m.tracks.find((b) => d ? b.id === d : p ? b.clips.some((_) => _.id === p) : b.kind === "video"), g = p ? v?.clips.find((b) => b.id === p) : v?.clips[h ?? -1];
  if (!v || !g) throw new Error("未找到目标片段。");
  if (v.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Po(m, v, v.clips.filter((b) => b.id !== g.id)) };
  if (e.type === "split_clip") {
    const b = i(c(e.atFrame, e.atSec, a(m.playhead))), _ = Ao(m, g.id, b), B = _.tracks.find(($) => $.id === v.id)?.clips.find(($) => a($.timelineStart) === b.value);
    return { project: _, primary: B };
  }
  if (e.type === "move_clip") {
    const b = i(c(e.startFrame, e.startSec, a(g.timelineStart)));
    return { project: oi(m, g.id, e.targetTrackId ?? v.id, b), primary: { ...g, timelineStart: b } };
  }
  if (e.type === "trim_clip") {
    const b = a(g.sourceRange.startTime), _ = e.inFrame ?? b, B = b + a(g.sourceRange.duration), $ = e.outFrame ?? c(e.durationFrames, e.durationSec, B - _) + _;
    if ($ <= _) throw new Error("修剪后的片段必须大于零帧。");
    let k = m;
    return $ > B && (k = $t(k, g.id, "out", i($ - B))), _ !== b && (k = $t(k, g.id, "in", i(_ - b))), $ < B && (k = $t(k, g.id, "out", i($ - B))), { project: k, primary: k.tracks.find((M) => M.id === v.id)?.clips.find((M) => M.id === g.id) };
  }
  let P;
  if (e.type === "set_transition") {
    const b = Math.min(30, st(g.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    P = { ...g, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Ks(e.transitionType ?? e.typeName ?? "fade", b, t) };
  } else if (e.type === "apply_motion_3d") {
    const b = Bn.parse(e.preset), _ = Js.parse({ ...Ga(b).defaultScene, ...e.params, presetId: b });
    P = { ...g, motion3D: _, postprocessing: _.postprocessing };
  } else {
    const b = si.parse(e.preset), _ = ii.parse({ ...ni(b).defaultParams, ...e.params });
    P = { ...g, metadata: { ...g.metadata, commercialMotion: { templateId: b, params: _, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Po(m, v, v.clips.map((b) => b.id === g.id ? P : b)), primary: P };
}
function Ws(m, e, o) {
  let t = m, n;
  const i = [], a = [];
  e.forEach((p, v) => {
    try {
      const g = jr(t, p, `chat_${Mo(o).slice(0, 14)}_${v}`);
      if (g.project === t) return;
      t = g.project, n ??= g.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: Oo(n.timelineStart, t.settings.fps) }), a.push(p.action.type);
    } catch (g) {
      i.push(`${p.action.type}：${g instanceof Error ? g.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((p) => p.clips.some((v) => v.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((p) => p.clips.some((v) => v.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const c = a.filter((p) => p === "add_shot_clip").length, l = a.filter((p) => p === "upsert_subtitle").length, d = a.includes("update_color_grade"), h = [c ? `+${c} 分镜` : "", l ? `+${l} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, warnings: i, summaryZh: `已同步时间轴：${h || `${a.length} 项编辑`}` };
}
const vt = (m) => m !== null && typeof m == "object" && !Array.isArray(m), gt = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Ro = (m) => vt(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function Fr(m, e) {
  const o = ({ revision: t, updatedAt: n, ...i }) => i;
  return !gt(o(m), o(e));
}
function xo(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = vt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function No(m, e, o, t) {
  if (gt(e, m) || gt(e, o)) return o;
  if (gt(o, m)) return e;
  if (t && Ro(m) && Ro(e) && Ro(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return gt(Oo(m, o.rate), o) ? e : o;
  if (vt(e) && vt(o) && (m === void 0 || vt(m))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, No(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const n = xo(m ?? []), i = xo(e), a = xo(o);
    if (n && i && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...i.keys()])].map((l) => No(n.get(l), i.get(l), a.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function Nt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function ui(m, e, o, t = !1) {
  const n = e.collaborationRoom, i = o.collaborationRoom, a = m.collaborationRoom ?? (t ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !n?.messages.length) return m;
  const l = new Map(a?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of n?.messages ?? []) {
    const p = d.get(h.messageId), v = h.turnTrace?.actionExecution, g = p?.turnTrace?.actionExecution;
    v && (!g || !t || g.status === "proposed" && v.status !== "proposed" || g.status === "applied" && v.status === "undone") || !p && (t || h.turnTrace) || Nt(h) && !Nt(p) && (!t || !g) ? l.set(h.messageId, h) : p && Nt(p) && !Nt(h) && l.set(h.messageId, p);
  }
  return {
    ...m,
    collaborationRoom: {
      ...a ?? Ee(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function pi(m, e) {
  const o = ui(e, m, e, !0);
  return _e(o).valid ? o : e;
}
function Gr(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const n = ui(No(m, e, o, t), e, o), i = t ? li(n, n.settings.fps) : n;
    if (_e(i).valid) return i;
  } catch {
  }
  return pi(e, o);
}
function Do(m, e, o, t) {
  const n = m.tracks.find((a) => a.id === o && a.kind === e) ?? m.tracks.find((a) => a.kind === e);
  if (n) return { project: m, track: n };
  const i = Xs.parse({ id: m.tracks.some((a) => a.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function Lo(m, e) {
  return m.clips.reduce((o, t) => {
    const n = An(ae(t.timelineStart, t.sourceRange.duration));
    return ei(n, o) > 0 ? n : o;
  }, V(0, e));
}
function hi(m, e) {
  return V(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Ur(m, e) {
  let o = m;
  const t = m.settings.fps;
  let n;
  for (const [i, a] of e.entries()) {
    const c = a.kind === "audio", l = Do(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = hi(a.durationSeconds, t), p = ae(V(0, t), h);
    o = jt(l.project, l.track.id, bt.parse({
      id: d,
      name: a.name,
      timelineStart: Lo(l.track, t),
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
function mi(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return hi(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Hr(m, e, o) {
  const t = m.settings.fps, n = Do(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const a = `clip_${i.id}`;
  if (n.track.clips.some((l) => l.id === a)) return m;
  const c = m.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return jt(n.project, n.track.id, bt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Lo(n.track, t),
    sourceRange: ae(V(0, t), mi(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Zr(m, e) {
  const o = m.tracks.find((P) => P.kind === "take-candidates"), t = o?.clips.find((P) => P.takes.some((b) => b.id === e)), n = t?.takes.find((P) => P.id === e);
  if (!t || !n || !o) return m;
  const { track: i, project: a } = Do(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new ot("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = m.settings.fps, l = i.clips.find((P) => P.id === t.metadata?.generationTargetClipId), d = mi(n, t.sourceRange.duration.value / c, c), h = ae(
    V(0, c),
    l && ei(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? Lo(i, c),
    sourceRange: h,
    nodeGraphId: l?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, v = t.takes.filter((P) => P.id !== e), g = {
    ...a,
    selectedClipId: p.id,
    tracks: a.tracks.map((P) => P.id === i.id ? { ...P, clips: l ? P.clips.map((b) => b.id === p.id ? p : b) : [...P.clips, p] } : P.id !== o.id ? P : { ...P, clips: P.clips.flatMap((b) => b.id !== t.id ? [b] : v.length ? [{ ...b, takes: v, mediaRef: v[0].mediaRef }] : []) })
  };
  return ai(g, p.id, e);
}
const Vr = "ovs.ae.v1";
function zr(m) {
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
function Kr(m, e) {
  const o = ri.find(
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
function Wr(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function qr(m) {
  const e = m.audioMixSpec ?? Dt(-14), o = m.voiceProfiles?.[0] ?? null;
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
function Qr(m) {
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
function Jr(m) {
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
class Xr {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new $r();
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
  aeHostDiagnostics = vr;
  aeSelectedTemplateId = ri[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Nn(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new wn(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? $o, this.connectorRegistry = o.connectorRegistry ?? wr(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new Ua({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new nr(() => this.emit(!0));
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
    return Zs(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = tt.parse(e), n = t.id !== this.history.current.id, i = o && !n;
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
    const t = tt.safeParse(e);
    if (!t.success || !_e(t.data).valid) return;
    const n = t.data, i = Gr(this.liveProjectBaseline, o, n), a = _e(i).valid ? i : pi(o, n);
    this.liveProjectBaseline = n;
    const c = So(o, a);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return Fr(e, this.liveProjectBaseline);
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
      invariants: _e(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Zs(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Wr(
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
      audioQc: qr(e),
      syncQc: Qr(e),
      botProposals: Jr(e),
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
    const t = On.parse(e), n = $n.parse(o), i = this.getAuthoritativeProject(), a = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== n.id),
      n
    ], l = Ns(a, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? Os(l, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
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
    const o = Ha(e), n = [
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
    const t = Dt(e, o), n = this.allocateNextRevision();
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
    const t = Dn.parse(e), n = Ln.parse(o), i = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), l = i.nodeGraphs[0]?.id ?? null, d = Co.find(
      (S) => S.id === t.recommendedLutId
    ), h = d && !i.luts.some((S) => S.id === d.id) ? [...i.luts, d] : [...i.luts], p = h.some(
      (S) => S.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, v = i.nodeGraphs.map((S) => ({
      ...S,
      nodes: S.nodes.map(
        (W) => W.kind === "lut_3d" ? { ...W, params: { ...W.params, lutId: p } } : W
      )
    })), g = wt[0], P = /* @__PURE__ */ new Map();
    for (const S of [...g.assets, ...i.assetReferences ?? []])
      P.set(S.id, S);
    const b = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && P.set(b, {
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
    for (const S of n.targetAssetIds)
      P.has(S) || P.set(S, {
        id: S,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${S})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${S}.png`],
        framingAnchor: "product_hero"
      });
    const _ = [...P.values()], B = /* @__PURE__ */ new Map();
    for (const S of i.consistencyLocks ?? [])
      B.set(S.id, S);
    for (const S of n.targetAssetIds) {
      const W = `lock_brand_${S}`;
      B.set(W, {
        id: W,
        assetId: S,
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
    const $ = [...B.values()], k = $s({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), M = [
      ...(i.voiceProfiles ?? []).filter((S) => S.id !== k.id),
      k
    ], O = Dt(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let w = 0;
    const u = t.shots.map((S) => {
      const W = Math.max(1, Math.round(S.durationSec * c)), He = {
        id: `clip_rep_${S.shotIndex + 1}`,
        name: `${String(S.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${S.framing} (${S.cameraMotion})`,
        sourceRange: ae(
          V(0, a),
          V(W, a)
        ),
        timelineStart: V(w, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${S.shotIndex + 1}.mov`,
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
          framing: S.framing,
          cameraMotion: S.cameraMotion,
          visualSummary: S.visualSummary,
          cutOnBeat: S.cutOnBeat,
          breakdownId: t.id
        }
      };
      return w += W, He;
    }), N = Math.max(
      c,
      w > 0 ? w : Math.round(t.durationSec * c)
    ), T = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), U = [];
    let j = 0;
    for (let S = 0; S < N; S += T)
      U.push({
        id: `beat_rep_${j + 1}`,
        time: V(S, a),
        strength: j % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(j / 4),
        beatIndex: j % 4,
        isDownbeat: j % 4 === 0
      }), j += 1;
    let K = 0;
    const Q = t.shots.map((S) => {
      const W = Math.max(1, Math.round(S.durationSec * c)), Be = {
        id: `cue_rep_${S.shotIndex + 1}`,
        range: ae(
          V(K, a),
          V(W, a)
        ),
        text: S.onScreenText ?? S.voiceoverLine ?? S.visualSummary
      };
      return K += W, Be;
    }), ie = i.tracks.map((S) => {
      if (S.id === "trk_v1" && u.length > 0)
        return { ...S, clips: u };
      if (S.kind === "audio" && S.clips.length > 0) {
        const W = S.clips[0];
        return {
          ...S,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...W,
              timelineStart: V(0, a),
              sourceRange: ae(
                V(0, a),
                V(N, a)
              ),
              beatMarkers: U
            }
          ]
        };
      }
      return S.kind === "subtitle" && Q.length > 0 ? {
        ...S,
        clips: [
          bt.parse({
            ...S.clips[0] ?? {
              id: `clip_captions_${S.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: V(0, a),
            sourceRange: ae(
              V(0, a),
              V(N, a)
            ),
            subtitleCues: Q
          })
        ]
      } : S;
    }), he = Ns(_, $, {
      clipId: u[0]?.id
    }), me = he.valid ? Os(he, { tier: "builtin_baseline" }) : null, Ue = this.allocateNextRevision(), F = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Ue,
      settings: {
        ...i.settings,
        fps: a
      },
      luts: h,
      nodeGraphs: v,
      tracks: ie,
      selectedClipId: u[0]?.id ?? i.selectedClipId,
      playhead: V(0, a),
      assetReferences: _,
      consistencyLocks: $,
      voiceProfiles: M,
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
      apply: () => F
    }), this.publishedRevision = Ue, this.playhead = F.playhead, this.selectedClipId = F.selectedClipId ?? null, this.lastCompiledReferencePack = me, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: me,
      shotCount: u.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = wt.find((F) => F.id === e.assetPackId) ?? wt[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const F of [...t.assets, ...o.assetReferences ?? []])
      c.set(F.id, F);
    const l = /* @__PURE__ */ new Map();
    for (const F of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(F.id, F);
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
    }), v = $s({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), g = [
      ...(o.voiceProfiles ?? []).filter((F) => F.id !== v.id),
      v
    ], P = Dt(n, {
      sampleRateHz: 48e3
    }), b = e.lutId ?? o.luts[0]?.id ?? null, _ = b !== null ? Co.find((F) => F.id === b) : void 0, B = _ && !o.luts.some((F) => F.id === _.id) ? [...o.luts, _] : [...o.luts], $ = b !== null && B.some((F) => F.id === b) ? o.nodeGraphs.map((F) => ({
      ...F,
      nodes: F.nodes.map(
        (S) => S.kind === "lut_3d" ? { ...S, params: { ...S.params, lutId: b } } : S
      )
    })) : o.nodeGraphs, k = o.settings.fps, M = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), O = Fs(M, a, 48e3), w = Ds({
      samples: O,
      sampleRateHz: 48e3,
      fps: k
    }), u = o.tracks.map((F) => {
      if (F.kind !== "audio" || F.locked || F.clips.length === 0)
        return F;
      const S = F.clips[0];
      return {
        ...F,
        clips: [
          {
            ...S,
            beatMarkers: [...w.markers]
          },
          ...F.clips.slice(1)
        ]
      };
    }), N = e.creativeBrief.trim() || o.name;
    let T = {
      ...o,
      luts: B,
      nodeGraphs: $,
      tracks: u,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: g,
      audioMixSpec: {
        ...P,
        ducking: {
          ...P.ducking,
          dialogueTrackIds: [...P.ducking.dialogueTrackIds],
          bgmTrackIds: [...P.ducking.bgmTrackIds]
        }
      }
    };
    const U = T.tracks.find((F) => F.kind === "video");
    let j = 0;
    U && !U.locked && U.clips.length > 0 && (j = Ls(T, {
      trackId: U.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k))
    }).cuts.length, T = js(T, {
      trackId: U.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k)),
      tier: p.tier
    }));
    const K = T.tracks.find((F) => F.kind === "subtitle"), Q = T.tracks.find((F) => F.kind === "audio");
    if (K && !K.locked && K.clips[0] && Q?.clips[0]) {
      const F = N.split(/[.!?。\n]+/).map((W) => W.trim()).filter((W) => W.length > 0), S = Za({
        scriptLines: F.length > 0 ? F : [N],
        audioDurationSec: M,
        fps: k,
        videoTrackId: U?.id ?? "trk_v1",
        videoClipId: U?.clips[0]?.id ?? "clip_hook",
        audioTrackId: Q.id,
        audioClipId: Q.clips[0].id
      });
      S.ok && (T = Va(T, {
        trackId: K.id,
        clipId: K.clips[0].id,
        alignment: S
      }));
    }
    const ie = this.allocateNextRevision(), he = {
      ...T,
      revision: ie
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${n} LUFS)`,
      apply: () => he
    }), this.publishedRevision = ie, this.lastCompiledReferencePack = p.pack;
    const me = {
      detectedBeats: w.markers.length,
      estimatedBpm: Math.round(w.estimatedBpm || a),
      snappedCuts: j,
      elapsedMs: Number(w.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = me, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ue = _e(he);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: me,
      targetLufs: n,
      voiceProfileId: v.id,
      invariantsValid: Ue.valid,
      message: `Rough-cut ready via ${p.tier} (${w.markers.length} beats, ${j} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((M) => M.kind === "video"), a = o.tracks.filter((M) => M.kind === "audio"), c = a[0], l = a.find((M) => M.locked), d = a.reduce(
      (M, O) => M + O.clips.reduce((w, u) => w + u.beatMarkers.length, 0),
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
    const h = !!c?.clips.some((M) => M.beatMarkers.length > 0);
    let p = o, v = d, g = n, P = 0;
    if (!h || e.redetect) {
      const M = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), O = Fs(M, n, 48e3), w = Ds({
        samples: O,
        sampleRateHz: 48e3,
        fps: t
      });
      v = w.markers.length, g = Math.round(w.estimatedBpm || n), P = Number(w.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((u) => {
          if (u.kind !== "audio" || u.locked || u.clips.length === 0)
            return u;
          const N = u.clips[0];
          return {
            ...u,
            clips: [
              { ...N, beatMarkers: [...w.markers] },
              ...u.clips.slice(1)
            ]
          };
        })
      };
    }
    const b = p.tracks.find((M) => M.kind === "video");
    let _ = 0;
    b && !b.locked && b.clips.length > 0 && (_ = Ls(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = js(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), $ = {
      ...p,
      revision: B
    };
    this.history.execute({
      label: `Snap ${_} cuts to ${g} BPM beats`,
      apply: () => $
    }), this.publishedRevision = B;
    const k = {
      detectedBeats: v,
      estimatedBpm: g,
      snappedCuts: _,
      elapsedMs: P,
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
    const o = this.getAuthoritativeProject(), t = ft(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = wt[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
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
        tracks: g.tracks.map((P) => ({
          ...P,
          clips: P.clips.map(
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
    const o = Nr(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Or(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[Hs];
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, a = t.targetTrackId ?? n.tracks.find((v) => v.clips.some((g) => g.id === i))?.id ?? n.tracks.find((v) => v.kind === "video")?.id, l = await new za({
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
        const P = Ka(v, l.batch, {
          takeId: g
        });
        d.push(
          Wa({
            take: P,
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
            (P) => P.id !== i ? P : {
              ...P,
              takes: [...P.takes, ...d]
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
    return qa({
      template: e,
      hostDiscovery: zr(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? Kr(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Hs,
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
    const o = this.getAuthoritativeProject(), t = Qa({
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
                aeBridgeSchemaVersion: Vr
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
      if (c instanceof ot)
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
    const o = V(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Io(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Io(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Io(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => ai(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Ur(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Hr(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Zr(t, e));
    if (o) {
      const t = ft(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Ao(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => Ao(i, e, V(n, t))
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
        const n = t.settings.fps, i = t.tracks.find((P) => P.id === e);
        if (!i)
          throw new ot(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new ot(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new ot(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new ot(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * n)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let P = 0;
          for (const b of i.clips)
            P = Math.max(
              P,
              b.timelineStart.value + b.sourceRange.duration.value
            );
          c = P;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((b) => {
          const _ = b.timelineStart.value, B = _ + b.sourceRange.duration.value;
          return _ < c + a && B > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (b) => b.id !== e ? b : {
              ...b,
              clips: b.clips.map((_) => _.timelineStart.value + _.sourceRange.duration.value > c ? {
                ..._,
                timelineStart: V(
                  _.timelineStart.value + a,
                  n
                )
              } : _)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const P of l.tracks)
          for (const b of P.clips) d.add(b.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = h, v = 2;
        for (; d.has(p); )
          p = `${h}_${v}`, v += 1;
        const g = {
          id: p,
          name: o.label,
          sourceRange: ae(
            V(0, n),
            V(a, n)
          ),
          timelineStart: V(c, n),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: ae(
              V(0, n),
              V(a, n)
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
        return jt(l, e, g);
      }
    );
  }
  moveClip(e, o, t, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => oi(i, e, o, t, n)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (n) => $t(n, e, o, t)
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
      (n) => Ya(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => er(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = jn.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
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
    const a = t ? Ys.parse(t) : void 0, c = this.allocateNextRevision();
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
    const a = si.parse(o), c = ni(a), l = ii.parse({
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
    const i = Js.parse(o), a = this.allocateNextRevision();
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
    const i = Fn.parse(o), a = this.allocateNextRevision();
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
    const a = Gn.parse(o), c = tr(a), l = Un.parse({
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
    const d = t !== null && !a.luts.some((p) => p.id === t) ? Co.find((p) => p.id === t) : void 0;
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
    return wo(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, a = ar(
      { ...t, revision: n },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = wo(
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
    const o = this.getAuthoritativeProject(), t = Hn(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = pe[c], d = {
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
          (_) => _.patchId !== i.patchId
        ), P = (v.botPresence ?? []).filter(
          (_) => _.botId !== h.botId
        ), b = (v.botActions ?? []).slice(-49);
        return {
          ...v,
          revision: p,
          updatedAt: a,
          pendingBotPatches: [...g, i],
          botPresence: [...P, h],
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
      a = Zn(o, i, {
        timestamp: n
      });
    } catch (g) {
      const P = g instanceof Error ? g.message : String(g);
      return this.lastTimelineError = P, this.emit(), { ok: !1, error: P };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = pe[c], d = {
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
      (c) => Vn.parse(c)
    ), n = o ? zn.parse(o) : void 0, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, i = Kn.parse({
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
    const o = Wn.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((P) => P.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: pe["director-bot"].displayNameZh,
        colorHex: pe["director-bot"].colorHex,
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
        displayNameZh: pe["visual-grade-bot"].displayNameZh,
        colorHex: pe["visual-grade-bot"].colorHex,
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
        displayNameZh: pe["audio-beat-bot"].displayNameZh,
        colorHex: pe["audio-beat-bot"].colorHex,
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
        displayNameZh: pe["edit-export-bot"].displayNameZh,
        colorHex: pe["edit-export-bot"].colorHex,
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
      apply: (P) => ({
        ...P,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: v,
        updatedAt: a,
        botPresence: h,
        botActions: [...(P.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: g
      })
    }), this.publishedRevision = v, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: g.map((P) => P.patchId),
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
      schemaVersion: qn,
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
    const o = tt.parse(e);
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
      const P = t.tracks.find((B) => B.id === g.id);
      if (!P) return g;
      const b = new Set(g.clips.map((B) => B.id)), _ = P.clips.filter(
        (B) => !b.has(B.id)
      );
      return _.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ..._]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, p = tt.parse({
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
    const v = So(t, p);
    v && this.choreographer.startChoreography(v, void 0, !1), this.syncChoreographerLiveState(p), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Qn(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Jn(o, e);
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
    }, i = Xn(t, {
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
    const o = Yn.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Ms(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = ea.parse({
      ...o.budgetGuard ?? ta,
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
    const o = this.getAuthoritativeProject(), t = oa.parse({
      ...o.modelPoolConfig ?? _o,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? _o;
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
      ...o.autoApprovePolicy ?? na,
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
    const o = this.getAuthoritativeProject(), t = aa(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = tt.parse({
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
    const o = this.getAuthoritativeProject(), t = _s(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, l = _s(a, {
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
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await ra(n, t, {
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
            Ms(p.costLedger)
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
        fingerprintSha256: yo({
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
        fingerprintSha256: yo({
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
        fingerprintSha256: yo({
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
    ), i = n && e.length === 1 ? ca(t, n, e[0], o) : la(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
    const o = this.getAuthoritativeProject(), t = da(o, e);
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
    const o = this.getAuthoritativeProject(), t = ua(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Ee(
      e.length > 0 ? e : Ge(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? Ee(
      Ge(t.defaultResponderBotId),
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
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom, i = { ...Ee(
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
    const n = e.map((d) => Fe.parse(d)), i = this.getCollaborationRoom(o), a = {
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
        const p = h.collaborationRoom ?? Ee(o, [], h.defaultResponderBotId);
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
    const t = e.flatMap(({ turnTrace: k, ...M }) => {
      const O = M.senderType === "bot" ? "assistant" : M.senderType, w = M.orcaChatId ?? k?.orcaChatId, u = w ? { orcaChatId: w } : {}, N = {
        ...w ? { orcaChatId: w } : {},
        ...k?.orcaChatEnvironment ? { orcaChatEnvironment: k.orcaChatEnvironment } : {}
      };
      if (!!(M.readOnlySideChat || k?.turnId?.startsWith("side_"))) {
        const Q = Es(O, M.content)?.content?.trim();
        if (!Q) return [];
        const ie = k ? {
          turnId: k.turnId,
          state: k.state,
          toolCalls: k.toolCalls,
          ...N
        } : void 0;
        return [Fe.parse({
          ...M,
          ...u,
          readOnlySideChat: !0,
          content: Q,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (O === "assistant" && o?.proposeActions) {
        const K = Es(O, M.content), Q = k?.actionExecution?.pendingActions ?? K?.actions ?? [], ie = k?.actionExecution?.warnings ?? K?.warnings ?? [];
        if (K && (Q.length || ie.length)) {
          const me = {
            batchKey: Vs(M.messageId, M.messageId),
            appliedCount: 0,
            skippedCount: ie.length,
            proposalCount: Q.length,
            summaryZh: Q.length ? "待确认提案" : "未应用时间轴动作",
            status: Q.length ? "proposed" : "skipped",
            warnings: ie,
            pendingActions: Q
          };
          return [Fe.parse({
            ...M,
            ...u,
            roomMessageId: K.roomMessageId ?? M.roomMessageId,
            content: K.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: k?.turnId ?? M.messageId,
              state: k?.state ?? "done",
              toolCalls: k?.toolCalls ?? [],
              ...N,
              actionExecution: me
            }
          })];
        }
      }
      const U = pa(O, M.content);
      if (!U) return [];
      const j = !!(k && (w || k.state === "working"));
      return [Fe.parse({
        ...M,
        ...u,
        ...U,
        ...j ? { turnTrace: { ...k, ...N } } : {}
      })];
    });
    if (t.length === 0) return;
    const n = ({ senderType: k, senderId: M, content: O, turnTrace: w }) => Bs(k, M, w?.actionExecution?.pendingActions?.length ? JSON.stringify([O, w.actionExecution.pendingActions]) : O), i = ({ senderType: k, senderId: M, content: O }) => Bs(k, M, O), a = ({ senderType: k, senderId: M, roomMessageId: O }) => O && `${k}:${M}:${O.toLowerCase()}`, c = this.getCollaborationRoom(), l = new Map(c.messages.map((k) => [k.messageId, k])), d = new Set(c.messages.map(({ messageId: k }) => k)), h = new Set(c.messages.map(a)), p = new Set(c.messages.map(n)), v = new Set(c.messages.map(i)), g = new Set(
      c.messages.flatMap((k) => {
        if (k.roomMessageId && !k.readOnlySideChat) return [];
        const M = [n(k)];
        return k.readOnlySideChat && M.push(i(k)), M;
      })
    ), P = /* @__PURE__ */ new Map(), b = t.filter((k) => {
      const M = l.get(k.messageId);
      if (M)
        return (M.turnTrace?.state !== k.turnTrace?.state || M.content !== k.content || M.orcaChatId !== k.orcaChatId) && P.set(k.messageId, k), !1;
      const O = a(k), w = n(k), u = i(k);
      return d.has(k.messageId) || (O ? h.has(O) || g.has(w) || g.has(u) : p.has(w) || k.readOnlySideChat && v.has(u)) ? !1 : (d.add(k.messageId), h.add(O), p.add(w), v.add(u), (!O || k.readOnlySideChat) && (g.add(w), k.readOnlySideChat && g.add(u)), !0);
    }), _ = this.getAuthoritativeProject().id, B = this.projectLoadEpoch;
    if (b.length || P.size > 0) {
      const k = this.allocateNextRevision(), M = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((O) => {
        if (O.id !== _) return O;
        const w = O.collaborationRoom ?? Ee(
          Ge(O.defaultResponderBotId),
          [],
          O.defaultResponderBotId
        ), N = [...P.size > 0 ? w.messages.map((T) => P.get(T.messageId) ?? T) : w.messages, ...b].map((T) => ({
          message: T,
          timestamp: Date.parse(T.createdAtIso) || 0
        }));
        return N.sort((T, U) => T.timestamp - U.timestamp), {
          ...O,
          revision: k,
          updatedAt: M,
          collaborationRoom: { ...w, messages: N.map(({ message: T }) => T) }
        };
      }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const $ = () => this.isCurrentProject(_, B) && (o.isCurrent?.() ?? !0);
    for (const { messageId: k, turnTrace: M, readOnlySideChat: O } of t) {
      if (!$()) break;
      if (O || M?.turnId?.startsWith("side_") || !M?.actionExecution?.pendingActions?.some(({ type: T }) => T === "import_local_media")) continue;
      const w = this.getCollaborationRoom(), u = w.messages.find((T) => T.messageId === k);
      if (!u) continue;
      const N = u.turnTrace?.actionExecution;
      !N?.pendingActions?.some(({ type: T }) => T === "import_local_media") || w.executedActionBatchKeys?.includes(N.batchKey) || await this.applyChatActions(u, N, N.pendingActions, void 0, o.prepareMedia, !0, $);
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: n, actions: i, warnings: a } = ha(e.content);
    if (!i.length && !a.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const c = this.getAuthoritativeProject(), l = Vs(e.turnTrace.turnId, e.messageId);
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
    i && a?.pendingActions && ci(a) && this.chatBatchReceipts.get(n.id, a.batchKey) !== "settled" && await this.applyChatActions(i, a, a.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((O) => O.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((O) => O.requestId === o);
    if (!n || !a || !d || !h || !p) return;
    const v = JSON.stringify([c.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(v)) return;
    this.chatBatchesInFlight.add(v);
    const { filePath: g, targetTrack: P, startFrame: b, startSec: _, title: B } = p, $ = { type: "import_local_media", filePath: g, targetTrack: P, startFrame: b, startSec: _, title: B }, k = () => this.isCurrentChatSession(c.id, l), M = async (O, w) => {
      const u = w ? await zs([$], i, h.batchKey) : void 0;
      if (!k()) return;
      const N = u ? h.pendingMediaAuthorizations.filter((j) => j.requestId !== o).concat(u.pending) : h.pendingMediaAuthorizations, T = [...h.pendingActions ?? [], ...u?.ready ?? []], U = T.length + (N?.length ?? 0);
      this.commitChatActions(this.getAuthoritativeProject(), d, {
        ...h,
        pendingMediaAuthorizations: N,
        pendingActions: T,
        proposalCount: U,
        status: U ? "proposed" : "skipped",
        skippedCount: h.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...h.warnings ?? [], O, ...u?.warnings ?? []])]
      });
    };
    try {
      const O = Lr(c, p);
      if (O) return await M(O);
      const w = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
      if (!k()) return;
      if (!w.ok) return await M(w.error, w.refresh);
      const u = this.getAuthoritativeProject(), N = Ws(u, [{ action: $, media: w.media }], o), T = _e(N.project);
      if (!N.appliedCount || !T.valid)
        return await M(N.warnings[0] ?? T.issues[0]?.message ?? "无法插入目标轨道。");
      const U = h.pendingMediaAuthorizations.filter((Q) => Q.requestId !== o), j = (h.pendingActions?.length ?? 0) + U.length;
      let K;
      this.commitChatActions(N.project, d, {
        ...h,
        pendingMediaAuthorizations: U,
        proposalCount: j,
        appliedCount: h.appliedCount + N.appliedCount,
        summaryZh: N.summaryZh,
        status: "applied"
      }, () => {
        const Q = n({ requestId: o, authorizeDirectory: t });
        return Q.ok ? !0 : (K = Q, !1);
      }), K && await M(K.error, K.refresh);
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
      const { ready: p, pending: v, warnings: g } = await zs(t, i, o.batchKey);
      if (!c()) return !1;
      const { edits: P, warnings: b } = a ? { edits: [], warnings: [] } : await Dr(p, n);
      if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
      const _ = this.getAuthoritativeProject(), B = Ws(_, P, o.batchKey), $ = a ? p : p.filter((O) => O.type === "propose_ai_generation"), k = [...o.pendingMediaAuthorizations ?? [], ...v], M = $.length + k.length;
      return this.commitChatActions(B.project, e, {
        ...o,
        appliedCount: o.appliedCount + B.appliedCount,
        proposalCount: M,
        pendingActions: $,
        pendingMediaAuthorizations: k,
        skippedCount: o.skippedCount + g.length + b.length + B.warnings.length,
        warnings: [...o.warnings ?? [], ...g, ...b, ...B.warnings],
        summaryZh: B.appliedCount ? B.summaryZh : M ? "待确认提案" : "未应用时间轴动作",
        status: B.appliedCount ? "applied" : M ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(h);
    }
  }
  commitChatActions(e, o, t, n) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const g = _e(e);
      g.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...g.issues.map(({ code: P, message: b }) => `${P}: ${b}`)]
      }, e = i);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = (g, P) => {
      if (g.id !== e.id) return g;
      const b = g.collaborationRoom ?? { ...a, messages: [] }, _ = { ...o, turnTrace: { ...o.turnTrace, actionExecution: P } };
      return {
        ...g,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...b,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...b.executedActionBatchKeys ?? [], t.batchKey])],
          messages: b.messages.some((B) => B.messageId === o.messageId) ? b.messages.map((B) => B.messageId === o.messageId ? _ : B) : [...b.messages, _]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, p = d(i, h), v = tt.parse(d(e, t));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(v), this.history.patchSnapshots((g) => d(g, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => v }, p), this.publishedRevision = c, this.selectedClipId = v.selectedClipId ?? null, this.playhead = { ...v.playhead }, t.status === "applied") {
        const g = So(i, v);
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
    const c = Fe.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (p) => {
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
    const t = o.length > 0 ? o : Ge(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = Eo(e.content), i = Bo(n), a = i ? Ee() : this.getCollaborationRoom(t), c = !i && a.roomMode === "local_builtin_studio", l = ma(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${Mo(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, v = Fe.parse({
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
      const T = c ? ga : "消息未发送，请通过 Orca 对话连接发送。", U = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: T,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: h,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([v, U], t), {
        ok: !0,
        statusCode: 200,
        userMessage: v,
        replyMessage: U,
        routedToBotIds: v.routedToBotIds,
        summaryZh: T
      };
    }
    const g = l.routedToBotIds[0], b = t.find((T) => T.botId === g)?.displayName ?? "分镜导演", _ = Date.now();
    let B, $ = "", k = "ovs.timeline.inspect", M = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const T = this.runDemoCostApprovalScenario();
      k = "ovs_plan_execution", M = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${T.proposal.totalEstimatedCostUsd.toFixed(2)}`, $ = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${T.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const T = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), U = l.slashCommand === "/grade" ? T || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? T || "副歌重拍再卡紧一点" : T || "优化当前片段节奏与画面表现", j = this.dispatchNaturalLanguageInstruction(U);
      B = j.patch?.patchId, k = j.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", M = j.summaryZh, $ = j.summaryZh;
    }
    const O = Math.max(4, Date.now() - _), w = `msg_b_${Mo(`${p}:${g}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, N = Fe.parse({
      messageId: w,
      senderType: "bot",
      senderId: g,
      senderName: b,
      content: l.isOfflineBuiltin ? `本地预览：${$}` : $,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: h,
      ...B ? { linkedProposalId: B } : {},
      turnTrace: {
        turnId: `turn_${w}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${b}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${b}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${b}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${w}`,
            toolName: k,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: u,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: O,
            status: "succeeded",
            outputSummary: M
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([v, N], t), {
      ok: !0,
      statusCode: 200,
      userMessage: v,
      replyMessage: N,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: $,
      ...B ? { linkedPatchId: B } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return br(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return yr(e, this.getAuthoritativeProject());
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
function qs(m, e) {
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
async function Yr(m) {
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
      statusMessage: Lt(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Lt(l)
    };
  }
}
const Ot = 10 * 6e4, ec = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, To = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: va,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Qs({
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
  initialExistingGroups: P,
  initialPluginProposalsPopoverOpen: b = !1,
  initialOrcaHostProbe: _ = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: $,
  initialVirtualGroupRelayStatus: k = null,
  initialTheme: M = "dark",
  botClockNowMs: O
} = {}) {
  const w = C.useMemo(
    () => fa(o),
    [o]
  ), u = C.useMemo(
    () => m ?? new Xr(),
    [m]
  ), N = C.useRef(null), [T, U] = C.useState(
    () => u.getSnapshot()
  ), [j, K] = C.useState(t), [Q, ie] = C.useState(M), [he, me] = C.useState(
    a
  ), [Ue, F] = C.useState(0), S = rr(N, {
    leftHubActive: w.embedBotChat,
    rightDrawerOpen: he
  }), [W, Be] = C.useState(
    c
  ), [He, Ft] = C.useState(
    l
  ), [yt, it] = C.useState(!1), [It, nt] = C.useState(
    b
  ), [Gt, Ut] = C.useState(
    h
  ), [gi, ge] = C.useState(null), [fi, Se] = C.useState("info"), [vi, Ae] = C.useState(null), [Ht, jo] = C.useState(
    p
  ), [bi, yi] = C.useState(v), [xe, Zt] = C.useState(g), [Fo, Go] = C.useState(() => P ?? []), [Ii, Uo] = C.useState(!1), [Si, Ze] = C.useState(!1), [Vt, Ci] = C.useState(null), at = C.useRef(0), St = (s) => {
    at.current++, Ci(s);
  }, [ki, fe] = C.useState(null), [Pi, Ce] = C.useState("info"), [Ri, zt] = C.useState(!1), [xi, Kt] = C.useState(!1), [Ti, ve] = C.useState(null), [Ho, Wt] = C.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [Zo, Vo] = C.useState(), Ve = C.useRef(), [Mi, _i] = C.useState(
    null
  );
  C.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && _i(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Ei, Bi] = C.useState(null), [qt, zo] = C.useState({}), [Ai, wi] = C.useState([]), [ce, Ni] = C.useState("local"), [Qt, Jt] = C.useState([]), [Oi, Ko] = C.useState(!1), [Xt, Ct] = C.useState([]), [$i, Wo] = C.useState(!1), [ke, Yt] = C.useState(null), [we, ze] = C.useState(null), [rt, Ke] = C.useState(null), [Di, We] = C.useState(!1), [Li, kt] = C.useState([]), [ji, Pt] = C.useState({}), [Fi, qo] = C.useState(!1), [eo, Gi] = C.useState(!1), [Ui, to] = C.useState(!1), [Hi, Qo] = C.useState("soul"), [Zi, Jo] = C.useState(null), [oo, so] = C.useState(k), le = C.useRef(/* @__PURE__ */ new Map()), Rt = C.useRef(() => {
  });
  C.useEffect(() => {
    const s = le.current;
    return () => {
      s.clear(), le.current = /* @__PURE__ */ new Map();
    };
  }, [T.project.id, T.projectChatEpoch, u]);
  const [Vi, zi] = C.useState([]), [X, xt] = C.useState(
    () => B && B.length > 0 ? B : Ge(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Ki, Xo] = C.useState(
    void 0
  ), [io, Yo] = C.useState(
    n
  ), [ct, Tt] = C.useState(
    i
  ), [Wi, qi] = C.useState(null), [Qi, Ji] = C.useState("otio"), [qe, Xi] = C.useState(!1), [be, de] = C.useState(
    d
  ), [Yi, en] = C.useState(50), [Ne, Pe] = C.useState(null), [lt, Oe] = C.useState(null), [no, Mt] = C.useState(!1), [ao, es] = C.useState(!1), [ts, os] = C.useState(!1), [tn, ro] = C.useState({}), [ss, is] = C.useState(), Qe = C.useRef(!1);
  C.useEffect(() => {
    if (ct) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && es(r);
    }).catch(() => {
      s && es(!1);
    }), () => {
      s = !1;
    };
  }, [e, ct]);
  const [on, ns] = C.useState(!1), [sn, H] = C.useState(null), [nn, J] = C.useState(null), [ue, $e] = C.useState(
    _
  ), [as, Te] = C.useState(!1), [ee, De] = C.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [an, rn] = C.useState(null), [cn, Je] = C.useState(null), [ln, _t] = C.useState(!1), [dn, Le] = C.useState(
    null
  );
  C.useEffect(() => (U(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    U(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && De((f) => f === r ? f : r);
  })), [u]), C.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), f = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && De(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), Je(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), I = e.onThemeChange((y) => {
      ie(y);
    });
    return e.discoverStudioBots && !B ? (Te(!0), e.discoverStudioBots({ activeProjectPath: ee }).then((y) => {
      if (!s) return;
      Ve.current = y.groupBindingSignature;
      const R = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      $e(y), xt(R), Xo(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: R.filter(As).map((x) => x.botId)
      }, !1), u.syncDiscoveredStudioBots(R);
    }).catch(() => {
      s && $e(To);
    }).finally(() => {
      s && Te(!1);
    })) : e.probeOrcaHost && !_ && (Te(!0), e.probeOrcaHost().then((y) => {
      s && ($e(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      s && $e(To);
    }).finally(() => {
      s && Te(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (rn(y), y.boundProjectPath && De(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), f?.(), I();
    };
  }, [e, u, _]), C.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && ue?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && wi(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && ue?.runtimeReachable ? (Ko(!0), e.listInstalledAgentEngines({ environmentId: ce }).then((r) => {
      !s || !Array.isArray(r) || (Jt(r), r.length > 0 && Yt(
        (f) => f && r.some((I) => I.agentId === f) ? f : r.find((I) => I.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && Jt([]);
    }).finally(() => {
      s && Ko(!1);
    })) : ue?.runtimeReachable || (Jt([]), Ct([])), () => {
      s = !1;
    };
  }, [e, ue?.runtimeReachable, ce]), C.useEffect(() => {
    if (!e?.listAgentEngineModels || !ue?.runtimeReachable || !ke) {
      Ct([]);
      return;
    }
    let s = !0;
    return Wo(!0), e.listAgentEngineModels({
      environmentId: ce,
      agentId: ke
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      Ct(r);
      const f = r.find((I) => I.modelId === we) ?? r.find((I) => I.isDefault) ?? r[0];
      f ? (ze(f.modelId), Ke(
        (I) => I && f.efforts.includes(I) ? I : f.defaultEffort ?? f.efforts[0] ?? null
      )) : (ze(null), Ke(null));
    }).catch(() => {
      s && Ct([]);
    }).finally(() => {
      s && Wo(!1);
    }), () => {
      s = !1;
    };
  }, [e, ue?.runtimeReachable, ce, ke]), C.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const f = r.target;
      f && (f.tagName === "INPUT" || f.tagName === "TEXTAREA" || f.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), C.useEffect(() => {
    if (typeof window > "u" || S.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', f = (x) => {
      if (!x || typeof HTMLElement > "u" || !(x instanceof HTMLElement)) return !1;
      const L = x.tagName;
      return L === "INPUT" || L === "TEXTAREA" || L === "SELECT" || x.isContentEditable ? !0 : !!x.closest?.('[contenteditable="true"]');
    }, I = (x) => {
      if (!x || typeof Element > "u" || !(x instanceof Element)) return !1;
      if (x.closest?.(s))
        return !0;
      try {
        if (x.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, y = () => {
      if (typeof document > "u") return !1;
      const x = N.current ? [N.current, document] : [document];
      for (const L of x) {
        if (L.querySelector(r))
          return !0;
        try {
          if (L.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, R = (x) => {
      x.key === "Escape" && (x.defaultPrevented || io || ct || Gt || Ht || W || He || yt || It || f(x.target) || I(x.target) || typeof document < "u" && (f(document.activeElement) || I(document.activeElement)) || y() || (x.preventDefault(), S.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", R, !1), () => window.removeEventListener("keydown", R, !1);
  }, [
    S.expandedZone,
    S.restoreExpandedZone,
    io,
    ct,
    Gt,
    Ht,
    W,
    He,
    yt,
    It
  ]), C.useEffect(() => {
    if (!no) return;
    const s = T.project.settings.fps, r = cr(T.project, 15), f = setInterval(() => {
      const I = u.getSnapshot().project.playhead.value, y = I + 2 >= r ? 0 : I + 2;
      u.scrubPlayhead(V(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(f);
  }, [no, T.project.settings.fps, u]);
  const { project: A } = T, Me = ft(A), co = Me?.id === ss?.clipId ? Me?.takes.find((s) => s.id === ss?.takeId) : void 0, un = Me && co ? { ...Me, mediaRef: co.mediaRef } : Me, rs = A.nodeGraphs.find((s) => s.id === Me?.nodeGraphId) ?? A.nodeGraphs[0] ?? null, dt = A.pendingBotPatches ?? [], cs = async (s) => {
    if (!(ts || !e?.importMediaFiles)) {
      os(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || u.getSnapshot().project.id !== A.id) return;
        if (u.importMediaFiles(r)) {
          ro((I) => ({ ...I, ...Object.fromEntries(r.map((y) => [y.filePath, y.playbackUrl])) }));
          const f = ft(u.getSnapshot().project);
          f && u.scrubPlayhead(f.timelineStart), H(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        J(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        os(!1);
      }
    }
  }, ls = (s, r) => {
    const f = s.takeCandidates ?? [];
    u.addFalTakeCandidates(f, r), ro((I) => ({
      ...I,
      ...Object.fromEntries(f.flatMap((y) => {
        const R = s.playbackUrls?.[y.id];
        return R ? [[y.mediaRef.uri, R]] : [];
      }))
    }));
  }, pn = async (s) => {
    if (!ao || !e?.falRunQueue || Qe.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Qe.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && u.getSnapshot().project.id === s.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), ls(r, s.durationSec ?? 5)), r;
    } finally {
      Qe.current = !1;
    }
  }, hn = async () => {
    if (Qe.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((x) => x.enabledByUser && !x.cacheHit && x.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !ao || !r) {
      const x = await u.executeActivePlanDemo();
      x && H(`离线演示 · ${x.messageZh}`);
      return;
    }
    const f = A.modelPoolConfig ?? _o, I = Pa(f.customFalEndpoints).filter((x) => x.modality === "video" && f.enabledModelIds.includes(x.modelId));
    Qe.current = !0;
    const y = [];
    let R = "";
    try {
      H("正在生成真实候选镜头…");
      const x = await u.executeActivePlanWithFal(async (L, E) => {
        const D = I.find((ye) => ye.modelId === L.providerId) ?? I.find((ye) => ye.category === "text-to-video");
        if (!D)
          return R = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: R } };
        const Z = Math.min(45, Math.max(2, E?.clipDurationSec ?? 5)), G = E?.params, q = await e.falRunQueue({
          projectId: A.id,
          clipId: L.targetClipIds[0] ?? "new-shot",
          prompt: E?.prompt || L.labelZh,
          endpointIds: [D.modelId],
          durationSec: Z,
          resolution: "480p",
          confirmedMaxCostUsd: L.estimatedCostUsd,
          startImageUrl: typeof G?.startImageUrl == "string" ? G.startImageUrl : void 0,
          videoUrl: typeof G?.videoUrl == "string" ? G.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return q.ok ? y.push({ result: q, durationSec: Z }) : R = q.messageZh, {
          ledger: q.ledgerEntry,
          result: {
            ok: q.ok,
            actualCostUsd: q.settledCostUsd,
            outputUri: q.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: q.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== A.id) return;
      for (const L of y) ls(L.result, L.durationSec);
      H(R || x?.messageZh || "生成任务未完成。");
    } catch (x) {
      J(x instanceof Error ? x.message : "无法执行生成计划。");
    } finally {
      Qe.current = !1;
    }
  }, je = A.pendingNeedsMeCards ?? [], ds = A.conflictSessions ?? [], us = A.conflictAuditLog ?? [], ut = C.useMemo(
    () => lr(
      A.botPresence,
      T.ephemeralBotPresence
    ),
    [A.botPresence, T.ephemeralBotPresence]
  ), mn = A.botActions ?? [];
  C.useEffect(() => (u.setCursorsPaused(qe), () => {
    u.setCursorsPaused(!0);
  }), [u, qe]);
  const [gn, ps] = C.useState(
    () => O ?? Date.now()
  ), lo = O ?? gn;
  C.useEffect(() => {
    if (O !== void 0 || qe || ut.length === 0) return;
    ps(Date.now());
    const s = setInterval(() => {
      ps(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [O, qe, ut]);
  const fn = ut.filter(
    (s) => dr(s, lo)
  ).length, uo = lt?.patch ?? (Ne ? dt.find((s) => s.patchId === Ne) : dt.find((s) => !!s.gradeParams)) ?? null;
  C.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of je)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, je]);
  const hs = C.useMemo(() => {
    const s = A.collaborationRoom ?? Ee(
      X,
      $ ?? [],
      A.defaultResponderBotId
    );
    return s.messages.length === 0 && $ && $.length > 0 ? { ...s, messages: [...$] } : s;
  }, [
    A.collaborationRoom,
    A.defaultResponderBotId,
    X,
    $
  ]), ne = hs.defaultResponderBotId ?? A.defaultResponderBotId ?? X.find((s) => s.isDefaultLead)?.botId ?? X[0]?.botId ?? null, vn = X.find((s) => s.botId === ne) ?? null, oe = C.useMemo(
    () => X.filter(As),
    [X]
  ), Re = ne ?? oe[0]?.botId ?? null, Xe = Re ? ji[Re] ?? null : null;
  C.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = A.id;
    return Vo(void 0), qs(async (f) => {
      const I = u.getSnapshot().projectLoadEpoch, y = Ve.current, R = at.current, x = await s({ projectId: r }), L = () => f() && u.isCurrentProject(r, I) && R === at.current;
      if (L() && !x.stale && !x.error && y === Ve.current) {
        Ve.current = x.bindingSignature, Vo(x.groupTitle);
        const E = le.current;
        for (const D of x.messages) {
          if (D.senderType !== "bot" || !D.content.trim() || D.turnTrace && D.turnTrace.state !== "done") continue;
          const Z = D.turnTrace ? `msg_orca_${D.turnTrace.turnId}` : D.messageId, G = E.get(Z);
          !G || G.target.botId !== D.senderId || (E.delete(Z), u.updateCollaborationMessageTurnState(Z, "done", {
            recordHistory: !1,
            content: D.messageId === Z ? D.content : `「${G.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(x.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          isCurrent: () => L() && x.bindingSignature === Ve.current
        });
      }
    }, 3e3);
  }, [e, u, A.id, T.projectChatEpoch, Vt]);
  const ms = oe.length > 0;
  C.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !ms))
      return qs(async (r) => {
        const f = u.getSnapshot().projectLoadEpoch, I = at.current, y = await s({ projectId: A.id });
        r() && !y.stale && I === at.current && u.isCurrentProject(A.id, f) && u.setTeamLiveStatus(y.members);
      }, 2e3);
  }, [e, u, A.id, T.projectChatEpoch, ms, Vt]), C.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = le.current;
    let f = !1, I = !1, y, R = 1 / 0;
    const x = () => !f && u.isCurrentChatSession(A.id, T.projectChatEpoch), L = async (Z, G, q = !1) => {
      if (!x()) return;
      const { turnTag: ye, botName: se } = Z.target, z = G.status === "working";
      if (G.interimText?.trim() && (Z.interimText = G.interimText), G.status === "failed") {
        if (!q && !ec.test(G.error ?? "") && ++Z.failures < 3) return;
        Z.blocked = !0;
      } else
        Z.failures = 0, z && (Z.expiresAt = Math.min(Z.maxWallClockAt, Date.now() + Ot));
      const re = G.activitySteps?.length ? G.activitySteps : void 0, te = re?.map((Ie) => Ie.kind === "tool" && Ie.state === "running").lastIndexOf(!0) ?? -1, mt = G.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : te >= 0 ? `正在运行：${re?.[te]?.label}（第 ${te + 1} 步）` : `正在思考下一步…${re?.length ? `（已记录 ${re.length} 步）` : ""}`, vo = `msg_orca_${ye}`, Et = {
        recordHistory: !1,
        content: z ? Z.interimText : G.status === "done" ? G.replyText || `「${se}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [Z.interimText, `无法获取「${se}」的回复：${G.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...re ? { activitySteps: re } : {},
          thinkingSummary: z ? mt : void 0,
          agentStatusDetail: G.agentStatusDetail ?? (z ? "thinking" : G.status),
          completedAtMs: z ? void 0 : Date.now()
        },
        toolCalls: G.toolCalls.length ? G.toolCalls.map(({ name: Ie, state: Bt }, bo) => ({
          callId: `${ye}_${bo}`,
          toolName: Ie,
          argsPreview: "",
          outputSummary: Bt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Bt) ? "failed" : /done|success|complete|finish/i.test(Bt) ? "succeeded" : z ? "running" : "interrupted"
        })) : void 0
      };
      if (G.status === "done") {
        const Ie = u.getCollaborationRoom().messages.find((bo) => bo.messageId === vo);
        (!Ie?.turnTrace || await u.receiveChatActionReply({
          ...Ie,
          content: Et.content ?? Ie.content,
          turnTrace: { ...Ie.turnTrace, ...Et.trace, state: "done", toolCalls: Et.toolCalls ?? Ie.turnTrace.toolCalls }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && x() && r.delete(vo);
      } else u.updateCollaborationMessageTurnState(vo, z ? "working" : "blocked", Et);
    }, E = (Z) => {
      if (!x() || I || ![...r.values()].some((q) => !q.blocked)) return;
      const G = Date.now() + Z;
      G >= R || (clearTimeout(y), R = G, y = setTimeout(() => {
        R = 1 / 0, D();
      }, Z));
    }, D = async () => {
      if (!(I || !x())) {
        I = !0;
        try {
          const Z = [...r.values()].filter((q) => q.blocked ? !1 : Date.now() < q.expiresAt ? !0 : (L(q, { ...q.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), G = (q) => r.has(`msg_orca_${q.turnTag}`);
          for (let q = 0; q < Z.length && x(); q += 5) {
            const ye = Z.slice(q, q + 5).filter(({ target: z }) => G(z));
            if (!ye.length) continue;
            const se = await s.call(e, { targets: ye.map(({ target: z }) => z) }).catch((z) => ({
              ok: !1,
              error: z instanceof Error ? z.message : String(z)
            }));
            if (!x()) return;
            for (const z of ye) {
              if (!G(z.target)) continue;
              const re = se.ok ? se.replies.find((te) => te.requestId === z.target.requestId && te.botId === z.target.botId) : void 0;
              await L(
                z,
                re ?? {
                  ...z.target,
                  status: "failed",
                  toolCalls: [],
                  error: se.ok ? "Orca 未返回对应回执。" : se.error
                },
                !se.ok && "stale" in se && se.stale
              );
            }
            if (se.ok && x() && (se.relayStatus && so(se.relayStatus), se.relayedTargets?.length)) {
              const z = Date.now(), re = [];
              for (const te of se.relayedTargets) {
                const mt = `msg_orca_${te.turnTag}`;
                r.has(mt) || (r.set(mt, {
                  target: te,
                  expiresAt: z + Ot,
                  maxWallClockAt: z + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), re.push({
                  messageId: mt,
                  senderType: "bot",
                  senderId: te.botId,
                  senderName: te.botName,
                  content: `已接力发送给「${te.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [te.botId],
                  sourceCarrier: o,
                  turnTrace: {
                    turnId: te.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: te.chatId,
                    startedAtMs: z,
                    ...te.environment ? { orcaChatEnvironment: te.environment } : {}
                  },
                  createdAtIso: new Date(z).toISOString()
                }));
              }
              re.length > 0 && (u.appendCollaborationMessages(re, X, !1), E(500));
            }
          }
        } finally {
          I = !1, E(1e3);
        }
      }
    };
    return Rt.current = E, E(500), () => {
      f = !0, clearTimeout(y), Rt.current = () => {
      };
    };
  }, [e, A.id, T.projectChatEpoch, u]);
  const bn = C.useMemo(
    () => ba({
      roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!ue?.runtimeReachable,
      linkedBotCount: oe.length
    }),
    [oe.length, ue?.runtimeReachable]
  );
  C.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ee,
      activeProjectRevision: A.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: ne,
      linkedStudioBots: oe.map((s) => s.botId),
      permissionMode: A.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: je.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ee,
    A.revision,
    o,
    ne,
    oe,
    A.permissionMode,
    je
  ]);
  const Ye = () => {
    if (e?.discoverStudioBots) {
      Te(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ee
      }).then((s) => {
        Ve.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        $e(s), xt(r), Xo(s?.probeDurationMs), u.syncDiscoveredStudioBots(r), ge(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Te(!1);
      });
      return;
    }
    go();
  }, yn = (s, r, f) => {
    const y = X.find((R) => R.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: ee,
        action: r,
        attachVideoStudioMcp: f
      }).then((R) => {
        Ae(null), Se(R.ok ? "success" : "error"), ge(R.messageZh), R.ok && Ye();
      });
      return;
    }
    xt(
      (R) => R.map((x) => {
        if (x.botId !== s) return x;
        const L = r === "bind", E = L && (x.signals.hasVideoStudioMcp || !!f);
        return {
          ...x,
          linkState: L ? E ? "linked_ready" : "needs_mcp_setup" : x.signals.hasVideoStudioMcp || x.signals.installedOvsSkills.length > 0 || x.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...x.signals,
            hasVideoStudioMcp: E,
            explicitProjectBinding: L
          }
        };
      })
    ), Ae(null), Se("success"), ge(
      r === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, gs = () => {
    const s = X.filter(
      (R) => R.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((R) => R.linkState !== "unrelated_hidden"), f = s.filter((R) => R.linkState === "unrelated_hidden"), I = (R) => ({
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
    }), y = [];
    return r.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: xe,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(I)
    }), f.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: xe,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: f.map(I)
    }), y;
  }, fs = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Uo(!0), ve(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(xe),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        Zt(s), Go(
          r.length > 0 ? r : gs()
        );
      }).catch((s) => {
        ve(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Uo(!1);
      });
      return;
    }
    P || Go(gs());
  }, po = (s) => {
    yi(s), ve(null), fe(null), jo(!0), fs();
  }, In = (s) => {
    if (ve(null), e?.importOrcaGroupToProject) {
      Ze(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: ee
      }).then((E) => {
        St(E), Wt(E.groupName), Ce("success"), fe(
          E.messageZh ?? `已成功接入并绑定团队「${E.groupName}」。`
        ), E.defaultResponderBotId && u.setDefaultResponderBotId(E.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: E.linkedBotIds
        }), Ye();
      }).catch((E) => {
        ve(
          E instanceof Error ? E.message : "接入团队失败"
        );
      }).finally(() => {
        Ze(!1);
      });
      return;
    }
    const r = Fo.find((E) => E.groupId === s.groupId), f = [
      ...r?.members ?? [],
      ...X.filter((E) => E.origin === "orca_real_bot").map((E) => ({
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
      ve("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const R = y.find((E) => E.botId === s.defaultResponderBotId) ?? y[0], x = s.groupName ?? r?.name ?? "Orca 协作群", L = y.map((E) => E.displayName);
    Wt(x), R && u.setDefaultResponderBotId(R.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((E) => E.botId)
    }), St({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: xe,
      groupName: x,
      linkedBotIds: y.map((E) => E.botId),
      defaultResponderBotId: R?.botId ?? null,
      memberStatuses: y.map((E, D) => ({
        roleKey: `group-member-${D + 1}`,
        requestedName: E.displayName,
        displayName: E.displayName,
        botId: E.botId,
        state: E.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: E.botId === R?.botId,
        hasVideoStudioMcp: E.hasVideoStudioMcp
      })),
      ...xe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: ws(
          x,
          L,
          ee
        )
      } : {},
      messageZh: `已接入团队「${x}」（共 ${y.length} 位成员：${L.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    }), Ce("success"), fe(
      `已接入团队「${x}」（共 ${y.length} 位成员：${L.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    );
  }, vs = async (s) => {
    St(s), Zt(s.modeUsed), Wt(s.groupName);
    const r = s.linkedBotIds.length, f = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || f) {
      zt(!1), Ce("success"), fe(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Ye();
      return;
    }
    const I = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await et(I) : !1) ? (zt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (Ce("info"), fe(
      s.targetHintZh ?? s.messageZh ?? At
    )) : (Ce("warning"), fe(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (Ce("info"), fe(
      s.targetHintZh ?? s.messageZh ?? At
    ))) : (zt(!0), Ce("warning"), fe(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Ye();
  }, Sn = (s) => {
    if (ve(null), e?.provisionTeamFromTemplate) {
      Ze(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: ee
      }).then((D) => vs(D)).catch((D) => {
        ve(
          D instanceof Error ? D.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ze(!1);
      });
      return;
    }
    const r = Sa(s.templateId);
    if (!r) return;
    const f = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((D) => s.selectedRoleKeys.includes(D.roleKey)) : r.members, I = s.groupName?.trim() || r.defaultGroupName, y = f.map((D, Z) => {
      const G = s.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName;
      return {
        roleKey: D.roleKey,
        requestedName: G,
        displayName: G,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? D.roleKey === s.defaultLeadRoleKey : Z === 0,
        hasVideoStudioMcp: !1
      };
    }), R = f.map((D, Z) => ({
      name: s.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName,
      purpose: D.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? D.roleKey === s.defaultLeadRoleKey : Z === 0
    })), x = Ca({
      groupName: I,
      members: R,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), L = R.map(
      (D) => ka({
        name: D.name,
        purpose: D.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), E = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: x,
      targetHintZh: At,
      offerCommands: L,
      modeUsed: xe,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...xe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: ws(
          I,
          y.map((D) => D.displayName),
          ee
        )
      } : {},
      messageZh: At
    };
    vs(E);
  }, Cn = (s) => {
    if (ve(null), e?.refreshTemplateProvisioningStatus) {
      Ze(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: ee
      }).then((r) => {
        St(r), Zt(r.modeUsed);
        const f = r.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        Ce(f > 0 ? "success" : "info"), fe(
          r.messageZh ?? `已刷新：当前已就绪 ${f} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Ye();
      }).catch((r) => {
        ve(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ze(!1);
      });
      return;
    }
    Ce("info"), fe(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, kn = (s, r) => {
    const f = async (I) => {
      if (!I.ok) {
        Ae(I.botPromptText || null), Se("error"), ge(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        Kt(!1), Ae(null), Se("success"), ge(I.messageZh);
        return;
      }
      if (Ae(I.botPromptText), !await et(I.botPromptText)) {
        Kt(!0), Se("warning"), ge(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Kt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Se("warning"), ge(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Se("info"), ge(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((I) => f(I)).catch((I) => {
        Ae(null), Se("error"), ge(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = ya({ name: s, purpose: r }), y = Ia(s);
      f({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: y,
        messageZh: y
      });
    } catch (I) {
      Ae(null), Se("error"), ge(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, bs = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: oe.map((f) => f.botId)
    }), xt(
      (f) => f.map((I) => ({ ...I, isDefaultLead: I.botId === s }))
    );
    const r = X.find((f) => f.botId === s);
    H(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, ho = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: ee ?? A.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const f = await e.openOrcaApp();
        r = f.ok ? "已打开 Orca 桌面端。" : f.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (f) {
      r = `无法打开 Orca：${f instanceof Error ? f.message : String(f)}`;
    }
    return Bi(r), r;
  }, ys = (s, r) => {
    if (!eo || Eo(s) || r && r.length > 0) return !1;
    const f = [
      ...X,
      ...Ge(ne)
    ].flatMap(
      (I) => [I.botId, I.displayName, I.displayName.replace(/\s+/g, ""), I.alias, I.mentionHandle].filter((y) => !!y).map((y) => y.trim().replace(/^@/, "").toLowerCase())
    );
    return Ra(s, f).length === 0;
  }, Is = j === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", pt = async (s, r) => {
    if (ys(r.content, r.explicitMentions)) {
      J(Is);
      return;
    }
    const f = le.current, I = () => le.current === f && u.isCurrentChatSession(A.id, T.projectChatEpoch);
    if (!I()) return;
    zo(({ [s]: R, ...x }) => x);
    let y;
    try {
      const R = A.tracks.flatMap((E) => E.clips), x = r.rotateOnModelChange ?? Di, L = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        ...ce && !r.environmentId ? { environmentId: ce } : {},
        ...Xe && !x && !r.preferredSessionId && Re ? {
          preferredSessionId: Xe,
          preferredSessionBotId: Re
        } : {},
        ...ke && !r.agentId ? { agentId: ke } : {},
        ...we && !r.modelId ? { modelId: we } : {},
        ...rt && !r.effort ? { effort: rt } : {},
        ...x ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: A.name.slice(0, 256),
          width: A.settings.width,
          height: A.settings.height,
          fps: A.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((E, D) => Math.max(
            E,
            st(D.timelineStart) + st(D.sourceRange.duration)
          ), 0),
          defaultResponderBotId: eo ? void 0 : ne ?? void 0,
          liveProject: A
        }
      });
      if (!I()) return;
      if (x && L?.ok && We(!1), L?.dispatchedTargets?.length) {
        const E = Date.now();
        Pt((D) => {
          const Z = { ...D };
          for (const G of L.dispatchedTargets)
            G.botId && G.chatId && (Z[G.botId] = G.chatId);
          return Z;
        });
        for (const D of L.dispatchedTargets)
          f.set(`msg_orca_${D.turnTag}`, {
            target: D,
            expiresAt: E + Ot,
            maxWallClockAt: E + 60 * 6e4,
            failures: 0,
            blocked: !1
          });
        u.appendCollaborationMessages(L.dispatchedTargets.map((D) => ({
          messageId: `msg_orca_${D.turnTag}`,
          senderType: "bot",
          senderId: D.botId,
          senderName: D.botName,
          content: `已发送给「${D.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [D.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: D.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: D.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: D.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), X, !1), Rt.current(500);
      }
      L?.failedTargets?.length ? y = {
        error: L.error || L.messageZh,
        errorCode: L.errorCode,
        recoverableActions: L.recoverableActions,
        botIds: L.failedTargets.map(({ botId: E }) => E)
      } : !L?.ok || !L.messageId ? y = {
        error: L?.error ?? L?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: L?.errorCode,
        recoverableActions: L?.recoverableActions
      } : L.dispatchedTargets?.length || (y = { messageId: L.messageId });
    } catch (R) {
      y = { error: R instanceof Error ? R.message : String(R), botIds: r.explicitMentions };
    }
    if (y && I()) {
      const R = y;
      zo((x) => ({ ...x, [s]: R }));
    }
  }, Pn = async () => {
    for (const [s] of le.current)
      u.updateCollaborationMessageTurnState(s, "interrupted", {
        recordHistory: !1
      });
    if (le.current.clear(), so(
      (s) => s ? {
        ...s,
        cancelled: !0,
        queuedTargets: [],
        activeRelays: [],
        stoppedReason: "user_stopped",
        updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
      } : null
    ), e?.stopTeamCollaboration) {
      const s = await e.stopTeamCollaboration({
        projectId: A.id,
        ...oo?.activeChainId ? { rootUserMessageId: oo.activeChainId } : {}
      }).catch(() => {
      });
      s?.relayStatus && so(s.relayStatus);
    }
    H("已停止团队协作，后续接力已取消。");
  }, mo = async (s) => {
    J(null);
    const r = Eo(s.content);
    if (r === "/handoff-orca") {
      await ho();
      return;
    }
    if (ys(s.content)) {
      J(Is);
      return;
    }
    if (!Bo(r) && oe.length > 0) {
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
      }], X, !1), await pt(I, s);
      return;
    }
    const f = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Ge(ne)
    );
    if (!f.ok) {
      J(f.messageZh);
      return;
    }
    Bo(r) && H(f.summaryZh), f.linkedPatchId && Pe(f.linkedPatchId);
  }, go = () => {
    if (!e?.probeOrcaHost) {
      $e(To);
      return;
    }
    Te(!0), e.probeOrcaHost().then((s) => {
      $e(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      Te(!1);
    });
  }, Ss = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && go();
    });
  }, fo = async () => {
    const s = ee ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (De(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), Je(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((f) => {
        u.setGitHubBinding(f);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, Rn = async () => {
    _t(!0), Le(null);
    try {
      const s = await fo();
      if (!s)
        return Le(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return Le(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Le(Lt(s)), null;
    } finally {
      _t(!1);
    }
  }, Cs = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), De(s.filePath), Je(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, ks = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, ee, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== ee && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), De(r.filePath), Je(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, xn = (s) => {
    ns(!0), J(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const f = (/* @__PURE__ */ new Date()).toISOString(), I = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: pe["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: f
      };
      u.appendCollaborationMessages([I], X), H(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && Pe(r.patchIds[0]);
    }).finally(() => {
      ns(!1);
    });
  }, Tn = (s, r) => {
    _t(!0), Le(null), Yr({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: ee,
      bindProject: fo
    }).then((f) => {
      Le(f.statusMessage);
    }).catch((f) => {
      Le(Lt(f));
    }).finally(() => {
      _t(!1);
    });
  }, Ps = (s) => {
    J(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      J(r.error ?? "采纳提案失败");
      return;
    }
    Ne === s && Pe(null), H("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, ht = (s, r, f) => {
    if (J(null), r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const I = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, y = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: I
      });
      y.ok ? (Oe(null), H(
        `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : J(y.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const I = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (I) {
        if (r.actionType === "cancel")
          u.rejectTimelineEditProposal(I), H("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const R = u.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          R.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : J(R.messageZh);
        } else {
          const R = u.applyTimelineEditProposal(I, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          R.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : J(R.messageZh);
        }
        return;
      }
      const y = u.getSnapshot().activeExecutionPlan;
      if (y && (!s.planId || y.planId === s.planId)) {
        const R = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, x = u.approveExecutionPlan({
          plan: y,
          action: r.actionType,
          ...f ? { stepOverrides: f } : {},
          ...R !== void 0 ? { raisedRunCostCapUsd: R } : {}
        });
        if (!x.ok) {
          J(x.messageZh);
          return;
        }
        if (x.cancelled) {
          H(x.messageZh);
          return;
        }
        hn();
        return;
      }
      if (r.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), H("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), H("已按你的选择处理待决策项。");
    }
  }, Rs = (s, r) => {
    const f = r.trim();
    if (!f) return;
    if (f.includes("本地") || f.includes("免费") || f.includes("0")) {
      const y = s.options.find((R) => R.actionType === "downgrade_local");
      if (y) {
        ht(s, y);
        return;
      }
    }
    if (f.includes("取消") || f.includes("停止") || f.includes("保留")) {
      const y = s.options.find((R) => R.actionType === "cancel");
      if (y) {
        ht(s, y);
        return;
      }
    }
    const I = s.options.find((y) => y.recommended) ?? s.options[0];
    I && (ht(s, I), H(`已收到自由回复「${f}」，按推荐路径继续执行。`));
  }, xs = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      J(r.messageZh);
      return;
    }
    J(null), H(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Mn = async (s, r) => {
    let f = r?.overlayAssets;
    if (s === "local-render" && !f && e?.captureOverlayAssets) {
      const y = u.getSnapshot().project, R = u.exportProvider.createDefaultLocalRenderSpec(y, r?.localRender);
      f = await e.captureOverlayAssets(y, R, {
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
  }, et = async (s) => {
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
  return /* @__PURE__ */ Y.jsxs(
    "div",
    {
      ref: N,
      className: `workbench-root aio-workbench-root ${w.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: S.layoutStyle,
      "data-theme": Q,
      "data-locale": j,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(w.embedBotChat),
      "data-resizing": String(S.isResizing),
      "data-expanded-zone": S.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ Y.jsx(
          ur,
          {
            projectName: A.name,
            locale: j,
            carrierMode: o,
            linkedGroupLabel: Ho ?? (oe.length > 0 ? `Orca 协作群 · ${oe.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: vn?.displayName ?? null,
            splitCompareOpen: be,
            pluginProposalsOpen: It,
            orcaConnection: A.orcaConnection,
            orcaHostProbe: ue,
            activeBotCount: fn,
            pendingProposalCount: dt.length,
            pendingNeedsMeCount: je.length,
            githubBinding: A.githubBinding,
            orcaPopoverOpen: W,
            githubPopoverOpen: He,
            systemPopoverOpen: yt,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              it(!1), nt(!1), Be((s) => !s);
            },
            onToggleGitHubPopover: () => {
              it(!1), nt(!1), Ft((s) => !s);
            },
            onToggleSplitCompare: () => de((s) => !s),
            onTogglePluginProposals: () => {
              it(!1), nt((s) => !s);
            },
            onOpenExportModal: () => {
              Ji("otio"), Yo(!0);
            },
            onToggleLocale: () => K((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              Be(!1), Ft(!1), nt(!1), it((s) => !s);
            }
          }
        ),
        !w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Ir,
          {
            open: It,
            locale: j,
            pendingPatches: dt,
            pendingNeedsMeCards: je,
            activeExecutionPlan: T.activeExecutionPlan,
            conflictSessions: ds,
            autoApprovePolicy: A.autoApprovePolicy,
            conflictAuditLog: us,
            rolledBackAuditIds: A.rolledBackAuditIds ?? [],
            activeComparePatchId: be ? uo?.patchId ?? null : null,
            activeCompareCandidateId: be ? lt?.candidateId ?? null : null,
            onClose: () => nt(!1),
            onAcceptPatch: Ps,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), Ne === s && Pe(null);
            },
            onToggleComparePatch: (s) => {
              Oe(null), be && Ne === s ? de(!1) : (Pe(s), de(!0));
            },
            onSelectNeedsMeOption: ht,
            onFreeformNeedsMeReply: Rs,
            onToggleSplitCompareCandidate: (s, r) => {
              be && lt?.candidateId === s ? (de(!1), Oe(null)) : (Pe(null), Oe({ candidateId: s, patch: r }), de(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: xs
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Sr,
          {
            open: W,
            locale: j,
            projectName: A.name,
            orcaHostProbe: ue,
            orcaConnection: A.orcaConnection,
            orcaGroupTitle: Zo,
            discoveredBots: X,
            boundProjectPath: ee,
            probing: as,
            onClose: () => Be(!1),
            onRecheckHost: go,
            onOpenOrcaApp: ho,
            onImportTeam: () => {
              Be(!1), po("import-group");
            },
            onBindAndWatchProject: fo,
            onCopyText: et
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Cr,
          {
            open: He,
            locale: j,
            githubBinding: A.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ee) ? null : ee,
            busy: ln,
            statusMessage: dn,
            onClose: () => Ft(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Rn : void 0,
            onRunAction: Tn
          }
        ),
        /* @__PURE__ */ Y.jsx(
          kr,
          {
            open: yt,
            locale: j,
            revision: A.revision,
            invariantsValid: T.invariants.valid,
            boundProjectPath: ee,
            diagnostics: an,
            statusNote: cn,
            onClose: () => it(!1),
            onOpenProjectFile: e?.openProjectFile ? Cs : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                Mt(!1), is(void 0), ro({}), de(!1), H(null), J(null), De(s.orcaConnection?.boundProjectPath ?? null), Je("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                Je(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => ks() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => ks(!0) : void 0,
            onOpenModelSettings: () => Tt(!0)
          }
        ),
        /* @__PURE__ */ Y.jsxs(
          "div",
          {
            className: `aio-main-stage ${w.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              w.embedBotChat && /* @__PURE__ */ Y.jsx(
                pr,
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
                  teamLiveStatus: T.teamLiveStatus,
                  locale: j,
                  demoBusy: on,
                  demoStatusMessage: sn,
                  pendingPatches: dt,
                  takeProposals: T.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: be ? uo?.patchId ?? null : null,
                  activeCompareCandidateId: be ? lt?.candidateId ?? null : null,
                  guardrailMessage: nn,
                  permissionMode: A.permissionMode,
                  budgetGuard: A.budgetGuard,
                  costLedger: A.costLedger,
                  activeExecutionPlan: T.activeExecutionPlan,
                  pendingNeedsMeCards: je,
                  conflictSessions: ds,
                  autoApprovePolicy: A.autoApprovePolicy,
                  conflictAuditLog: us,
                  rolledBackAuditIds: A.rolledBackAuditIds,
                  roomTitle: Ho,
                  orcaGroupTitle: Zo,
                  roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!ue?.runtimeReachable,
                  discoveredBots: X,
                  defaultResponderBotId: ne,
                  roomMessages: hs.messages,
                  harnessManifest: bn,
                  continueInOrcaNote: Ei,
                  orcaDispatchFeedback: qt,
                  projectName: A.name,
                  environments: Ai,
                  activeEnvironmentId: ce,
                  onSelectEnvironment: (s) => {
                    Ni(s), ze(null), Ke(null);
                  },
                  installedEngines: Qt,
                  loadingEngines: Oi,
                  engineModels: Xt,
                  loadingModels: $i,
                  selectedAgentId: ke,
                  selectedModelId: we,
                  selectedEffort: rt,
                  onSelectEngine: (s) => {
                    Yt(s), ze(null), Ke(null), Xe && We(!0);
                  },
                  onSelectModel: (s, r) => {
                    ze(s), r && Ke(r), Xe && We(!0);
                  },
                  onSelectEffort: (s) => {
                    Ke(s), Xe && We(!0);
                  },
                  memberSessions: Li,
                  activeSessionId: Xe,
                  loadingSessions: Fi,
                  onOpenSessionsPopover: () => {
                    const s = ne ?? oe[0]?.botId;
                    !s || !e?.listMemberSessions || (qo(!0), e.listMemberSessions({ environmentId: ce, memberId: s }).then((r) => kt(r)).catch(() => kt([])).finally(() => qo(!1)));
                  },
                  onSelectSession: (s) => {
                    Re && Pt((r) => ({
                      ...r,
                      [Re]: s
                    })), We(!1);
                  },
                  onCreateNewSession: () => {
                    const s = Re;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: ce,
                      memberId: s,
                      ...ke ? { agentId: ke } : {},
                      ...we ? { modelId: we } : {},
                      ...rt ? { effort: rt } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (Pt((f) => ({
                        ...f,
                        [s]: r.session.sessionId
                      })), kt((f) => [r.session, ...f]), We(!1), H(`已为成员开启新对话：${r.session.title}`)) : J(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: ce,
                      sessionId: s,
                      title: r
                    }).then((f) => {
                      f.ok && kt(
                        (I) => I.map((y) => y.sessionId === s ? { ...y, title: f.title } : y)
                      );
                    });
                  },
                  mentionOnlyMode: eo,
                  onToggleMentionOnlyMode: (s) => Gi(s),
                  onSteerNowMessage: (s) => {
                    mo({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return H(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const f = qt[s.messageId], I = f && "error" in f ? f.botIds : void 0;
                    if (r.kind === "cold_launch")
                      Pt((y) => {
                        const R = { ...y };
                        for (const x of I ?? (Re ? [Re] : []))
                          delete R[x];
                        return R;
                      }), pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const y = Xt.find((x) => x.modelId !== we) ?? Xt[0], R = Qt.find((x) => x.agentId !== ke) ?? Qt[0];
                      y && ze(y.modelId), R && Yt(R.agentId), pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        agentId: r.agentId ?? R?.agentId,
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
                    Jo(s ?? ne ?? null), Qo(r ?? "soul"), to(!0);
                  },
                  queuedFollowUps: Vi,
                  nativeFollowUp: oe.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: bs,
                  onOpenManageBotsDrawer: () => Ut(!0),
                  onOpenImportOrcaGroupWizard: () => po("import-group"),
                  onOpenCreateTeamTemplateWizard: () => po("create-template"),
                  onContinueInOrca: ho,
                  canRetryOrcaReply: (s) => !!le.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = le.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const f = Date.now();
                    r.expiresAt = f + Ot, r.maxWallClockAt = Math.max(r.maxWallClockAt, f + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), Rt.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = qt[s.messageId];
                    r && "error" in r && pt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: mo,
                  onInterruptTurn: (s) => {
                    const r = le.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), H(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    zi((r) => [...r, s]), H(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: xn,
                  onSendInstruction: (s) => void mo({ content: s }),
                  onAcceptPatch: Ps,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), Ne === s && Pe(null);
                  },
                  onToggleComparePatch: (s) => {
                    Oe(null), be && Ne === s ? de(!1) : (Pe(s), de(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), H({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const f = A.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(f, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: I
                    }), H(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    J(null);
                    const s = u.runDemoCostApprovalScenario();
                    H(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    J(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    H(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    J(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && H(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: ht,
                  onFreeformNeedsMeReply: Rs,
                  onToggleSplitCompareCandidate: (s, r) => {
                    be && lt?.candidateId === s ? (de(!1), Oe(null)) : (Pe(null), Oe({ candidateId: s, patch: r }), de(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: xs,
                  shotRoutingPreview: Wi,
                  onOpenModelSettings: () => Tt(!0),
                  virtualGroupRelayStatus: oo,
                  onStopTeamCollaboration: () => {
                    Pn();
                  },
                  onTriggerShotRoutingPreview: () => {
                    J(null);
                    const s = u.previewShotModelRouting(!0);
                    qi(s);
                    const r = s.filter(
                      (I) => I.chosenChannel === "local_motion_graphic_ae"
                    ).length, f = s.reduce(
                      (I, y) => I + y.estimatedCostUsd,
                      0
                    );
                    H(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${f.toFixed(2)}）。${s.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              w.embedBotChat && S.expandedZone === "none" && /* @__PURE__ */ Y.jsx(
                ko,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: j === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: S.leftHubWidth,
                  min: S.bounds.leftMin,
                  max: S.bounds.leftMax,
                  onResizeStart: () => S.setIsResizing(!0),
                  onResize: S.setLeftHubWidth,
                  onResizeEnd: () => S.setIsResizing(!1),
                  onReset: S.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ Y.jsx(
                hr,
                {
                  locale: j,
                  embedBotChat: w.embedBotChat,
                  project: A,
                  activeClip: un,
                  auditioning: !!co,
                  activeGraph: rs,
                  playbackUrls: tn,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ee,
                  luts: A.luts,
                  playhead: A.playhead,
                  isPlaying: no,
                  canUndo: T.canUndo,
                  canRedo: T.canRedo,
                  cursorsHidden: qe,
                  splitCompareOpen: be,
                  splitPositionPct: Yi,
                  comparePatch: uo,
                  isExpanded: S.expandedZone === "preview",
                  onToggleExpand: S.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void cs(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Cs : void 0,
                  onGenerateFirstShot: () => {
                    S.restoreExpandedZone(), me(!0), F((s) => s + 1);
                  },
                  onTogglePlay: () => Mt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => Xi((s) => !s),
                  onToggleSplitCompare: () => de((s) => !s),
                  onChangeSplitPosition: en
                }
              ),
              he && S.expandedZone === "none" && /* @__PURE__ */ Y.jsx(
                ko,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: j === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: S.rightDrawerWidth,
                  min: S.bounds.rightMin,
                  max: S.bounds.rightMax,
                  onResizeStart: () => S.setIsResizing(!0),
                  onResize: S.setRightDrawerWidth,
                  onResizeEnd: () => S.setIsResizing(!1),
                  onReset: S.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ Y.jsx(
                Pr,
                {
                  generationCard: /* @__PURE__ */ Y.jsx(
                    mr,
                    {
                      project: A,
                      clip: Me,
                      focusPrompt: Ue,
                      queueAvailable: !!e?.falRunQueue,
                      ready: ao,
                      quote: e?.falQuote,
                      run: pn,
                      adopt: (s) => {
                        const r = u.adoptFalTake(s);
                        return r && Mt(!1), r;
                      },
                      audition: (s, r) => {
                        Mt(!1), is({ clipId: s, takeId: r }), u.selectClip(s);
                        const f = ft(u.getSnapshot().project);
                        f && u.scrubPlayhead(f.timelineStart);
                      },
                      openSettings: () => Tt(!0)
                    }
                  ),
                  locale: j,
                  connectedMemberCount: oe.filter((s) => !s.paused).length,
                  open: he,
                  project: A,
                  activeClip: Me,
                  activeGraph: rs,
                  luts: A.luts,
                  onToggleOpen: () => me((s) => !s),
                  onUpdateColorGrade: (s, r, f) => u.updateColorGrade(s, r, f),
                  onUpdateLut3d: (s, r, f, I) => u.updateLut3d(s, r, f, I),
                  onUpdateAudioMix: (s, r, f) => {
                    const I = A.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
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
                  manimProbe: Mi,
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
        S.expandedZone === "none" && /* @__PURE__ */ Y.jsx(
          ko,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: j === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: S.timelineHeight,
            min: S.bounds.timelineMin,
            max: S.bounds.timelineMax,
            onResizeStart: () => S.setIsResizing(!0),
            onResize: S.setTimelineHeight,
            onResizeEnd: () => S.setIsResizing(!1),
            onReset: S.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ Y.jsx(
          gr,
          {
            onImportMedia: e?.importMediaFiles ? () => void cs() : void 0,
            importingMedia: ts,
            locale: j,
            project: A,
            tracks: A.tracks,
            playhead: A.playhead,
            selectedClipId: A.selectedClipId ?? null,
            botPresence: ut,
            botActions: mn,
            choreoEnteringTargets: T.choreoEnteringTargets,
            canUndo: T.canUndo,
            canRedo: T.canRedo,
            lastTimelineError: T.lastTimelineError,
            nowMs: lo,
            trackDensity: S.trackDensity,
            onChangeTrackDensity: S.setTrackDensity,
            isExpanded: S.expandedZone === "timeline",
            onToggleExpand: S.toggleExpandTimeline,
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
        /* @__PURE__ */ Y.jsx(
          fr,
          {
            presence: ut,
            containerRef: N,
            hidden: qe,
            nowMs: lo
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Rr,
          {
            hostAdapter: e,
            project: A,
            open: io,
            initialFormat: Qi,
            manifests: A.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => Yo(!1),
            onPlanExport: Mn
          }
        ),
        /* @__PURE__ */ Y.jsx(
          xr,
          {
            open: ct,
            locale: j,
            modelPoolConfig: A.modelPoolConfig,
            budgetGuard: A.budgetGuard,
            costLedger: A.costLedger,
            cycleSpentUsd: A.cycleSpentUsd,
            onClose: () => Tt(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              H(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              H(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: et,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Ss : void 0
          }
        ),
        w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Tr,
          {
            open: Gt,
            locale: j,
            discoveredBots: X,
            defaultResponderBotId: ne,
            probeDurationMs: Ki,
            refreshing: as,
            statusMessage: gi,
            statusTone: fi,
            handoffPromptText: vi,
            autoExpandPrompt: xi,
            onClose: () => Ut(!1),
            onRefresh: Ye,
            onAuthorizeBot: yn,
            onSetDefaultLead: bs,
            onProposeNewBot: kn,
            onCopyPrompt: et,
            onOpenRoleSoulEditor: (s, r) => {
              Ut(!1), Jo(s ?? ne ?? null), Qo(r ?? "soul"), to(!0);
            }
          }
        ),
        w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Mr,
          {
            open: Ui,
            locale: j,
            initialTab: Hi,
            bots: X.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: Zi ?? ne,
            environmentId: ce,
            onClose: () => to(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        w.embedBotChat && /* @__PURE__ */ Y.jsx(
          _r,
          {
            open: Ht,
            initialTab: bi,
            locale: j,
            provisioningMode: xe,
            existingGroups: Fo,
            discoveredBots: X,
            loadingGroups: Ii,
            busy: Si,
            provisioningResult: Vt,
            statusMessage: ki,
            statusTone: Pi,
            errorMessage: Ti,
            autoExpandPrompt: Ri,
            onClose: () => jo(!1),
            onRefreshGroups: fs,
            onImportGroup: In,
            onProvisionTemplate: Sn,
            onRefreshTemplateStatus: Cn,
            onCopyGuidedSetup: et,
            onOpenOrcaApp: Ss
          }
        )
      ]
    }
  );
}
const ac = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "b01aabd6aa7560f72a03190ffa77d1a19cc3850c",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: xa
});
function rc(m, e) {
  const o = _n.createRoot(m);
  return o.render(Ts.createElement(Qs, e)), {
    rerender(t) {
      o.render(Ts.createElement(Qs, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  dc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  uc as ActiveStudioSessionPointerSchema,
  pc as BANNED_TEAM_JARGON_TOKENS,
  pe as BOT_ROLE_DEFAULTS,
  hc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  zn as BotActionEventSchema,
  mc as BotDrivenParameterPatchSchema,
  Vn as BotPresenceStateSchema,
  gc as CLIP_TRANSITION_PRESET_IDS,
  Xc as COMMERCIAL_MOTION_TEMPLATES,
  Yc as COMMERCIAL_MOTION_TEMPLATE_IDS,
  fc as ClipTransitionPresetIdSchema,
  Ys as ClipTransitionSchema,
  vc as CollaborationRoomStateSchema,
  ii as CommercialMotionBaseParamsSchema,
  si as CommercialMotionTemplateIdSchema,
  bc as DEFAULT_FAL_MODEL_CATALOG,
  _o as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  yc as DEFAULT_POSTPROCESSING_STACK,
  Wn as GitHubBindingStateSchema,
  Ic as GitHubBotActionRequestSchema,
  Sc as MATH_EXPLAINER_TEMPLATES,
  Cc as MATH_EXPLAINER_TEMPLATE_IDS,
  kc as MIT_GL_TRANSITION_MANIFEST,
  el as MOTION_3D_PRESETS,
  Pc as MOTION_3D_PRESET_IDS,
  Fn as MathExplainerSceneSchema,
  Bn as Motion3DPresetIdSchema,
  Js as Motion3DSceneSchema,
  fr as MultiBotCursorLayer,
  Rc as NeedsMeDecisionCardSchema,
  va as ORCA_PLUGIN_INSTALL_COMMAND,
  xa as OVS_CORE_SCHEMA_VERSION,
  xc as OrcaBotServerInfoSchema,
  Tc as OrcaHostProbeResultSchema,
  Mc as OrcaHostProbeResultV2Schema,
  _c as PRESET_VIDEO_TEAM_TEMPLATES,
  tl as PROGRAMMATIC_MOTION_TEMPLATES,
  Ec as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Bc as PluginSidebarCockpitStateSchema,
  Ac as PostprocessingStackSchema,
  Un as ProgrammaticMotionParamsSchema,
  wc as ProgrammaticMotionSceneSchema,
  Gn as ProgrammaticMotionTemplateIdSchema,
  tt as ProjectDocumentSchema,
  Nc as ProposeNewStudioBotResultSchema,
  Oc as StudioBotCapabilityRecordSchema,
  $c as StudioCarrierModeSchema,
  Dc as StudioHostCapabilitiesSchema,
  At as TEAM_CREATION_HANDOFF_HINT_ZH,
  Lc as TeamProvisioningError,
  jc as TeamProvisioningResultSchema,
  ac as VENDOR_PROVENANCE,
  Qs as WorkbenchApp,
  Xr as WorkbenchStore,
  Zn as applyConfirmedBotPatchToProject,
  Xn as applyTimelineEditProposalInProject,
  Fc as assertSafeCliBotRef,
  ws as buildGuidedGroupSetupPayload,
  Gc as buildMultiBotCollabPrompt,
  ka as buildSanitizedOfferCommand,
  ya as buildSingleBotCreationPromptZh,
  Ia as buildSingleBotCreationTargetHintZh,
  Ca as buildTeamCreationBotPromptZh,
  Uc as classifyStudioBotLinkState,
  Ge as createBuiltinLocalPerspectiveBots,
  Ee as createDefaultCollaborationRoomState,
  ba as createDefaultHarnessManifest,
  Hc as createDefaultPostprocessingStack,
  Zc as createInitialProject,
  V as createRationalTime,
  fa as createStudioHostCapabilities,
  ae as createTimeRange,
  Hn as fromBridgeV1ApplyBotPatch,
  Vc as fromBridgeV1GitHubSyncAction,
  zc as getMitTransitionManifestEntry,
  Ga as getMotion3DPreset,
  tr as getProgrammaticMotionTemplate,
  Qn as inspectTimelineForProject,
  dr as isBotPresenceActive,
  ol as listCommercialMotionTemplates,
  Kc as listMitTransitionPresets,
  sl as listMotion3DPresets,
  il as listProgrammaticMotionTemplates,
  rc as mountWorkbenchUi,
  Jn as proposeTimelineEditInProject,
  al as resolveActiveClipTransitionAtPlayhead,
  rl as resolveClipCommercialMotion,
  ma as routeRoomMessage,
  Wc as sanitizeSafeCliBotRef,
  qc as searchOfflineFalModels,
  sa as selectModelForShot,
  Qc as toBridgeV1Snapshot,
  _e as validateProjectInvariants
};
