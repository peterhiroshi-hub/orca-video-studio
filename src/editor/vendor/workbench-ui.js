/* Bundled offline from IcestoneTech/video-studio-core@4611eaff8287f9e44083ac586769f0a9b02ee555 (@ovs/workbench-ui) */
import { r as C, j as Y, c as En, R as As } from "./react-vendor.js";
import { aJ as Eo, K as Do, h as ae, Y as bt, U as Bn, J as st, aK as wn, M as ei, i as V, aL as ti, aM as oi, v as _e, aN as Ae, u as si, x as On, aO as Nn, createBlankStudioProject as $n, ProjectDocumentSchema as tt, n as Dn, o as Ln, aP as jn, aQ as Fn, aR as Un, MathExplainerSceneSchema as Gn, e as Hn, d as Zn, aS as Vn, a3 as pe, ak as zn, aT as Kn, aU as Wn, aV as qn, aW as Qn, a as Jn, aX as Xn, aY as Yn, aZ as ea, a_ as ta, ac as Es, aH as oa, ag as sa, a$ as ia, am as Bo, b0 as na, b1 as aa, a9 as ra, b2 as ca, b3 as Bs, b4 as la, b5 as Co, b6 as da, b7 as ua, b8 as pa, b9 as ha, ae as Ue, ba as Fe, bb as ws, bc as ma, parseOvsActionsFromReply as ga, bd as wo, routeRoomMessage as fa, ah as va, orcaHistoryFingerprint as Os, be as Dt, bf as ba, ad as Ns, au as ya, af as Sa, bg as Ia, bh as Ca, bi as ka, bj as Pa, bk as Ra, bl as $s, an as xa, extractRawMentionHandles as Ta, bm as wt, O as Ma } from "./core-schema.js";
import { bn as hc, bo as mc, bp as gc, bq as fc, br as vc, a0 as bc, bs as yc, bt as Sc, aA as Ic, bu as Cc, bv as kc, MATH_EXPLAINER_TEMPLATES as Pc, MATH_EXPLAINER_TEMPLATE_IDS as Rc, D as xc, bw as Tc, bx as Mc, by as _c, bz as Ac, bA as Ec, aI as Bc, bB as wc, bC as Oc, c as Nc, bD as $c, bE as Dc, bF as Lc, bG as jc, bH as Fc, bI as Uc, bJ as Gc, bK as Hc, av as Zc, bL as Vc, bM as zc, createInitialProject as Kc, bN as Wc, N as qc, bO as Qc, bP as Jc, az as Xc, ar as Yc } from "./core-schema.js";
import { I as _a, W as ii, D as Ot, d as Ds, e as Aa, f as Ea, P as Ba, O as wa, G as Oa, S as Na, g as $a, E as Da, h as La, i as ja, T as Fa, j as Ua, k as Ft, l as Ga } from "./workbench-modals.js";
import { A as tl } from "./workbench-modals.js";
import { D as Ha, q as Za, s as Va, v as za, t as Ka, u as Wa, w as qa, x as Qa, y as Ja, A as Xa, B as Ya, z as er, E as tr, F as or, G as ni, H as Ut, I as Oo, J as ai, K as Lt, m as sr, d as ri, f as ci, g as li, T as ot, L as di, O as ir, Q as Ls, R as js, S as nr, U as jt, V as Fs, X as Us, Y as Gs, Z as Hs, _ as ar, $ as rr, a0 as cr, a1 as lr, a2 as dr, a3 as ur, a4 as pr, a5 as ko, a6 as hr, a7 as mr, a8 as gr, a9 as fr, n as vr } from "./ovs-engines.js";
import { o as sl, aa as il, M as nl, P as al, ab as rl, ac as cl, ad as ll } from "./ovs-engines.js";
import { r as br, p as yr, b as No, g as Sr, B as Ir, d as Po, c as Ro, f as ft, e as Cr, h as kr, i as Pr, m as Rr, j as xr, A as Tr, k as Mr, l as xo, P as _r, F as Ar, n as Er, M as Br } from "./workbench-components.js";
import { o as ul, V as pl, q as hl, s as ml } from "./workbench-components.js";
const Zs = "ovs.webgpu-compositor", Vs = "ovs.export-interop", zs = Ha.id, Lo = {
  serializeProjectToOtio: qa,
  validateOtioDocument: Wa,
  exportProjectToFcpxml: Ka,
  validateFcpxmlDocument: za,
  createDefaultLocalRenderSpec: Va,
  planFfmpegRender: Za
}, wr = [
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
function Ks(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = wr.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, r = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : or;
  return {
    mode: r,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function Or() {
  return {
    manifest: {
      id: Zs,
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
      const m = Date.now(), e = await yr(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: Zs,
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
      return br(m);
    }
  };
}
function Nr(m = Lo) {
  return {
    manifest: {
      id: Vs,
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
        connectorId: Vs,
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
      return No(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function $r(m = {}, e = {}) {
  const o = e.exportProvider ?? Lo, t = new Qa(m);
  return t.register(Or()), t.register(Nr(o)), Ja(t, e.aiProviders), t.register(new Xa(e.aeBridge)), t.register(new Ya()), t.register(new er()), t.register(tr()), t;
}
function Dr(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new ni(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Lr(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new ni(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Ws(m, e) {
  return JSON.stringify([m, e]);
}
function ui(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function qs(m, e, o) {
  const t = [], n = [], i = [], r = /* @__PURE__ */ new Set();
  for (const c of m) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: h, title: p } = c, v = (A) => JSON.stringify([
      A.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? h : void 0,
      p
    ]), g = v(c.filePath);
    if (r.has(g)) continue;
    const P = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in P) {
      i.push(P.error);
      continue;
    }
    const b = v("pending" in P ? P.pending.filePath : P.filePath);
    r.has(b) || ("pending" in P ? n.push(P.pending) : t.push({ ...c, filePath: P.filePath })), r.add(g), r.add(b);
  }
  return { ready: t, pending: n, warnings: i };
}
class jr {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const r = i.turnTrace?.actionExecution;
      return r && (ui(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      n.get(i) !== "settled" && n.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Fr(m, e) {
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
function To(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function Qs(m, e, o) {
  return oi.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function pi(m, e) {
  const o = (c) => Do(c, e), t = (c, l) => {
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
  }), r = (c) => ({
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
        mediaRef: r(l.mediaRef),
        takes: l.takes.map((d) => ({ ...d, mediaRef: r(d.mediaRef) })),
        markers: l.markers.map(i),
        subtitleCues: l.subtitleCues.map((d) => ({ ...d, range: n(d.range) })),
        beatMarkers: l.beatMarkers.map((d) => ({ ...d, time: o(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function hi(m, e, o) {
  const t = o ? m.tracks.find((n) => n.id === o) : m.tracks.find((n) => n.kind === e);
  if (o && t?.kind !== e) throw new Error("目标轨道不存在或类型不符。");
  return t;
}
function Ur(m, e) {
  try {
    if (hi(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function Gr(m, { action: e, media: o }, t) {
  const n = m.settings.fps, i = (b) => V(b, n), r = (b) => Math.round(st(b) * n), c = (b, A, B = 0) => b ?? (A === void 0 ? B : Math.round(A * n)), l = (b, A) => {
    const B = hi(m, b, A);
    if (B) return { track: B, project: m };
    const D = ti.parse({ kind: b, id: `${t}_track`, name: b === "subtitle" ? "S1 字幕" : b });
    return { track: D, project: { ...m, tracks: [...m.tracks, D] } };
  };
  if (e.type === "set_project_meta") {
    const { title: b, width: A = m.settings.width, height: B = m.settings.height, fps: D = n } = e, k = D === n ? m : pi(m, D);
    return { project: { ...k, name: b ?? m.name, settings: { ...k.settings, width: A, height: B, fps: D } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const b = e.type === "add_shot_clip" ? e : void 0, A = b?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = b?.trackKind ?? (A && b ? m.tracks.find((u) => u.id === A)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), D = l(B, A), k = D.track.clips.reduce((u, O) => Math.max(u, r(O.timelineStart) + r(O.sourceRange.duration)), 0), M = o ? Math.floor(o.durationSeconds * n + 1e-6) : c(b?.durationFrames, b?.durationSec, 3 * n), N = ae(i(0), i(Math.max(1, Math.round(M)))), w = bt.parse({
      id: t,
      name: e.title ?? b?.label ?? o?.name ?? "分镜",
      timelineStart: i(c(e.startFrame, e.startSec, k)),
      sourceRange: N,
      nodeGraphId: m.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: N,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: b ? { storyboard: !0, label: b.label, notes: b.notes, prompt: b.prompt, colorTag: b.colorTag } : void 0,
      transitionIn: b?.transitionIn ? Qs(b.transitionIn, Math.min(0.5, M / n), `${t}_in`) : void 0
    });
    return { project: Ut(D.project, D.track.id, w), primary: w };
  }
  if (e.type === "upsert_subtitle") {
    const b = l("subtitle"), A = e.subtitleId ?? `${t}_cue`, B = b.track.clips.find((T) => T.subtitleCues.some((G) => G.id === A)), D = B?.subtitleCues.find((T) => T.id === A), k = c(e.startFrame, e.startSec, r(D ? D.range.startTime : m.playhead)), M = c(e.endFrame, e.endSec, D ? k + r(D.range.duration) : k + Math.round(2 * n));
    if (M <= k) throw new Error("字幕结束时间必须晚于开始时间。");
    const N = Bn.parse({ id: A, text: e.text, range: ae(i(k), i(M - k)), style: e.style ?? D?.style }), w = B ?? b.track.clips.find((T) => T.metadata?.chatSubtitleCarrier === !0), u = w ?? bt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: ae(i(0), i(M)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), O = {
      ...u,
      subtitleCues: [...u.subtitleCues.filter((T) => T.id !== A), N],
      sourceRange: { ...u.sourceRange, duration: i(Math.max(M, r(u.sourceRange.duration))) }
    };
    return { project: To(b.project, b.track, w ? b.track.clips.map((T) => T.id === u.id ? O : T) : [...b.track.clips, O]), primary: { ...O, timelineStart: i(k) } };
  }
  if (e.type === "update_color_grade") {
    const b = m.nodeGraphs.find((O) => O.nodes.some((T) => T.kind === "color_grade"));
    if (!b) throw new Error("未找到调色节点。");
    const A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, B = A && Sr(m.luts).find((O) => O.id === A || O.title === A), D = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !B && D === void 0) throw new Error("未找到调色预设。");
    const { warmth: k } = e;
    let M = e.temperature;
    M === void 0 && k !== void 0 && (M = Math.abs(k) <= 1 ? k * 100 : k);
    const N = M === void 0 ? D : Math.max(-100, Math.min(100, M)), w = b.nodes.map((O) => {
      if (O.kind === "lut_3d" && B) return { ...O, params: { ...O.params, lutId: B.id } };
      if (O.kind !== "color_grade") return O;
      const { exposure: T = O.params.exposure, contrast: G = O.params.contrast, saturation: j = O.params.saturation } = e, K = N ?? O.params.temperature;
      return { ...O, params: { ...O.params, exposure: T, contrast: G, saturation: j, temperature: K } };
    }), u = B && w.some((O) => O.kind === "lut_3d") && !m.luts.some((O) => O.id === B.id);
    return { project: {
      ...m,
      luts: u ? [...m.luts, B] : m.luts,
      nodeGraphs: m.nodeGraphs.map((O) => O.id === b.id ? { ...b, nodes: w } : O)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), v = m.tracks.find((b) => d ? b.id === d : p ? b.clips.some((A) => A.id === p) : b.kind === "video"), g = p ? v?.clips.find((b) => b.id === p) : v?.clips[h ?? -1];
  if (!v || !g) throw new Error("未找到目标片段。");
  if (v.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: To(m, v, v.clips.filter((b) => b.id !== g.id)) };
  if (e.type === "split_clip") {
    const b = i(c(e.atFrame, e.atSec, r(m.playhead))), A = Oo(m, g.id, b), B = A.tracks.find((D) => D.id === v.id)?.clips.find((D) => r(D.timelineStart) === b.value);
    return { project: A, primary: B };
  }
  if (e.type === "move_clip") {
    const b = i(c(e.startFrame, e.startSec, r(g.timelineStart)));
    return { project: ai(m, g.id, e.targetTrackId ?? v.id, b), primary: { ...g, timelineStart: b } };
  }
  if (e.type === "trim_clip") {
    const b = r(g.sourceRange.startTime), A = e.inFrame ?? b, B = b + r(g.sourceRange.duration), D = e.outFrame ?? c(e.durationFrames, e.durationSec, B - A) + A;
    if (D <= A) throw new Error("修剪后的片段必须大于零帧。");
    let k = m;
    return D > B && (k = Lt(k, g.id, "out", i(D - B))), A !== b && (k = Lt(k, g.id, "in", i(A - b))), D < B && (k = Lt(k, g.id, "out", i(D - B))), { project: k, primary: k.tracks.find((M) => M.id === v.id)?.clips.find((M) => M.id === g.id) };
  }
  let P;
  if (e.type === "set_transition") {
    const b = Math.min(30, st(g.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    P = { ...g, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Qs(e.transitionType ?? e.typeName ?? "fade", b, t) };
  } else if (e.type === "apply_motion_3d") {
    const b = wn.parse(e.preset), A = ei.parse({ ...sr(b).defaultScene, ...e.params, presetId: b });
    P = { ...g, motion3D: A, postprocessing: A.postprocessing };
  } else {
    const b = ri.parse(e.preset), A = ci.parse({ ...li(b).defaultParams, ...e.params });
    P = { ...g, metadata: { ...g.metadata, commercialMotion: { templateId: b, params: A, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: To(m, v, v.clips.map((b) => b.id === g.id ? P : b)), primary: P };
}
function Js(m, e, o) {
  let t = m, n;
  const i = [], r = [];
  e.forEach((p, v) => {
    try {
      const g = Gr(t, p, `chat_${Eo(o).slice(0, 14)}_${v}`);
      if (g.project === t) return;
      t = g.project, n ??= g.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: Do(n.timelineStart, t.settings.fps) }), r.push(p.action.type);
    } catch (g) {
      i.push(`${p.action.type}：${g instanceof Error ? g.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((p) => p.clips.some((v) => v.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((p) => p.clips.some((v) => v.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const c = r.filter((p) => p === "add_shot_clip").length, l = r.filter((p) => p === "upsert_subtitle").length, d = r.includes("update_color_grade"), h = [c ? `+${c} 分镜` : "", l ? `+${l} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: r.length, warnings: i, summaryZh: `已同步时间轴：${h || `${r.length} 项编辑`}` };
}
const vt = (m) => m !== null && typeof m == "object" && !Array.isArray(m), gt = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Mo = (m) => vt(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function Hr(m, e) {
  const o = ({ revision: t, updatedAt: n, ...i }) => i;
  return !gt(o(m), o(e));
}
function _o(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = vt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function $o(m, e, o, t) {
  if (gt(e, m) || gt(e, o)) return o;
  if (gt(o, m)) return e;
  if (t && Mo(m) && Mo(e) && Mo(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return gt(Do(m, o.rate), o) ? e : o;
  if (vt(e) && vt(o) && (m === void 0 || vt(m))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, $o(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const n = _o(m ?? []), i = _o(e), r = _o(o);
    if (n && i && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...i.keys()])].map((l) => $o(n.get(l), i.get(l), r.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function Nt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function mi(m, e, o, t = !1) {
  const n = e.collaborationRoom, i = o.collaborationRoom, r = m.collaborationRoom ?? (t ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!r && !c.length && !n?.messages.length) return m;
  const l = new Map(r?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of n?.messages ?? []) {
    const p = d.get(h.messageId), v = h.turnTrace?.actionExecution, g = p?.turnTrace?.actionExecution;
    v && (!g || !t || g.status === "proposed" && v.status !== "proposed" || g.status === "applied" && v.status === "undone") || !p && (t || h.turnTrace) || Nt(h) && !Nt(p) && (!t || !g) ? l.set(h.messageId, h) : p && Nt(p) && !Nt(h) && l.set(h.messageId, p);
  }
  return {
    ...m,
    collaborationRoom: {
      ...r ?? Ae(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function gi(m, e) {
  const o = mi(e, m, e, !0);
  return _e(o).valid ? o : e;
}
function Zr(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const n = mi($o(m, e, o, t), e, o), i = t ? pi(n, n.settings.fps) : n;
    if (_e(i).valid) return i;
  } catch {
  }
  return gi(e, o);
}
function jo(m, e, o, t) {
  const n = m.tracks.find((r) => r.id === o && r.kind === e) ?? m.tracks.find((r) => r.kind === e);
  if (n) return { project: m, track: n };
  const i = ti.parse({ id: m.tracks.some((r) => r.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function Fo(m, e) {
  return m.clips.reduce((o, t) => {
    const n = On(ae(t.timelineStart, t.sourceRange.duration));
    return si(n, o) > 0 ? n : o;
  }, V(0, e));
}
function fi(m, e) {
  return V(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Vr(m, e) {
  let o = m;
  const t = m.settings.fps;
  let n;
  for (const [i, r] of e.entries()) {
    const c = r.kind === "audio", l = jo(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = fi(r.durationSeconds, t), p = ae(V(0, t), h);
    o = Ut(l.project, l.track.id, bt.parse({
      id: d,
      name: r.name,
      timelineStart: Fo(l.track, t),
      sourceRange: p,
      nodeGraphId: c ? void 0 : m.nodeGraphs[0]?.id,
      mediaRef: {
        uri: r.filePath,
        kind: r.kind,
        mimeType: r.mimeType,
        availableRange: p,
        metadata: { hasAudio: r.hasAudio, width: r.width, height: r.height, fps: r.fps }
      }
    })), n ??= d;
  }
  return n ? { ...o, selectedClipId: n } : o;
}
function vi(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return fi(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function zr(m, e, o) {
  const t = m.settings.fps, n = jo(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const r = `clip_${i.id}`;
  if (n.track.clips.some((l) => l.id === r)) return m;
  const c = m.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return Ut(n.project, n.track.id, bt.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Fo(n.track, t),
    sourceRange: ae(V(0, t), vi(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: r })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Kr(m, e) {
  const o = m.tracks.find((P) => P.kind === "take-candidates"), t = o?.clips.find((P) => P.takes.some((b) => b.id === e)), n = t?.takes.find((P) => P.id === e);
  if (!t || !n || !o) return m;
  const { track: i, project: r } = jo(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new ot("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = m.settings.fps, l = i.clips.find((P) => P.id === t.metadata?.generationTargetClipId), d = vi(n, t.sourceRange.duration.value / c, c), h = ae(
    V(0, c),
    l && si(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? Fo(i, c),
    sourceRange: h,
    nodeGraphId: l?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, v = t.takes.filter((P) => P.id !== e), g = {
    ...r,
    selectedClipId: p.id,
    tracks: r.tracks.map((P) => P.id === i.id ? { ...P, clips: l ? P.clips.map((b) => b.id === p.id ? p : b) : [...P.clips, p] } : P.id !== o.id ? P : { ...P, clips: P.clips.flatMap((b) => b.id !== t.id ? [b] : v.length ? [{ ...b, takes: v, mediaRef: v[0].mediaRef }] : []) })
  };
  return di(g, p.id, e);
}
const Wr = "ovs.ae.v1";
function qr(m) {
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
function Qr(m, e) {
  const o = ii.find(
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
function Jr(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Xr(m) {
  const e = m.audioMixSpec ?? jt(-14), o = m.voiceProfiles?.[0] ?? null;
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
function Yr(m) {
  const e = m.settings.fps, o = m.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), n = m.avSyncAnchors ?? [], i = n.filter((l) => l.kind === "beat_cut"), r = m.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = n.reduce((l, d) => {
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
    alignedCueCount: r.length
  };
}
function ec(m) {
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
class tc {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new jr();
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
  aeHostDiagnostics = _a;
  aeSelectedTemplateId = ii[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = $n(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Nn(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Lo, this.connectorRegistry = o.connectorRegistry ?? $r(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new ir({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Ir(() => this.emit(!0));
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
    return Ks(this.connectorRegistry);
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
    const i = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), r = {
      ...e,
      revision: i
    };
    this.history.execute({
      label: `Sync external project revision ${i}`,
      apply: () => r
    }), this.publishedRevision = i, this.selectedClipId = r.selectedClipId ?? null, this.playhead = { ...r.playhead }, this.lastTimelineError = null, t && this.projectLoadEpoch++, o || this.projectChatEpoch++, this.syncChoreographerLiveState(r), this.emit();
  }
  applyLiveProjectDocument(e) {
    const o = this.getAuthoritativeProject();
    if (e.id !== o.id) return;
    const t = tt.safeParse(e);
    if (!t.success || !_e(t.data).valid) return;
    const n = t.data, i = Zr(this.liveProjectBaseline, o, n), r = _e(i).valid ? i : gi(o, n);
    this.liveProjectBaseline = n;
    const c = Po(o, r);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(r, !0);
  }
  needsLiveProjectSave(e) {
    return Hr(e, this.liveProjectBaseline);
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
      progressiveEngineStatus: Ks(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Jr(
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
      audioQc: Xr(e),
      syncQc: Yr(e),
      botProposals: ec(e),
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
    const t = Dn.parse(e), n = Ln.parse(o), i = this.getAuthoritativeProject(), r = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== n.id),
      n
    ], l = Ls(r, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? js(l, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${n.scope})`,
      apply: (p) => ({
        ...p,
        revision: h,
        assetReferences: r,
        consistencyLocks: c
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = nr(e), n = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((r) => r.id !== o.id),
      o
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${o.displayName}`,
      apply: (r) => ({
        ...r,
        revision: i,
        voiceProfiles: n
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), o;
  }
  updateAudioMixSpec(e = -14, o = {}) {
    const t = jt(e, o), n = this.allocateNextRevision();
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
    const t = jn.parse(e), n = Fn.parse(o), i = this.getAuthoritativeProject(), r = t.fps, c = Math.max(1, Math.round(r)), l = i.nodeGraphs[0]?.id ?? null, d = Ro.find(
      (I) => I.id === t.recommendedLutId
    ), h = d && !i.luts.some((I) => I.id === d.id) ? [...i.luts, d] : [...i.luts], p = h.some(
      (I) => I.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, v = i.nodeGraphs.map((I) => ({
      ...I,
      nodes: I.nodes.map(
        (W) => W.kind === "lut_3d" ? { ...W, params: { ...W.params, lutId: p } } : W
      )
    })), g = Ot[0], P = /* @__PURE__ */ new Map();
    for (const I of [...g.assets, ...i.assetReferences ?? []])
      P.set(I.id, I);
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
    for (const I of n.targetAssetIds)
      P.has(I) || P.set(I, {
        id: I,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${I})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${I}.png`],
        framingAnchor: "product_hero"
      });
    const A = [...P.values()], B = /* @__PURE__ */ new Map();
    for (const I of i.consistencyLocks ?? [])
      B.set(I.id, I);
    for (const I of n.targetAssetIds) {
      const W = `lock_brand_${I}`;
      B.set(W, {
        id: W,
        assetId: I,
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
    const D = [...B.values()], k = Fs({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), M = [
      ...(i.voiceProfiles ?? []).filter((I) => I.id !== k.id),
      k
    ], N = jt(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let w = 0;
    const u = t.shots.map((I) => {
      const W = Math.max(1, Math.round(I.durationSec * c)), He = {
        id: `clip_rep_${I.shotIndex + 1}`,
        name: `${String(I.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${I.framing} (${I.cameraMotion})`,
        sourceRange: ae(
          V(0, r),
          V(W, r)
        ),
        timelineStart: V(w, r),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${I.shotIndex + 1}.mov`,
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
          framing: I.framing,
          cameraMotion: I.cameraMotion,
          visualSummary: I.visualSummary,
          cutOnBeat: I.cutOnBeat,
          breakdownId: t.id
        }
      };
      return w += W, He;
    }), O = Math.max(
      c,
      w > 0 ? w : Math.round(t.durationSec * c)
    ), T = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), G = [];
    let j = 0;
    for (let I = 0; I < O; I += T)
      G.push({
        id: `beat_rep_${j + 1}`,
        time: V(I, r),
        strength: j % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(j / 4),
        beatIndex: j % 4,
        isDownbeat: j % 4 === 0
      }), j += 1;
    let K = 0;
    const Q = t.shots.map((I) => {
      const W = Math.max(1, Math.round(I.durationSec * c)), Ee = {
        id: `cue_rep_${I.shotIndex + 1}`,
        range: ae(
          V(K, r),
          V(W, r)
        ),
        text: I.onScreenText ?? I.voiceoverLine ?? I.visualSummary
      };
      return K += W, Ee;
    }), ie = i.tracks.map((I) => {
      if (I.id === "trk_v1" && u.length > 0)
        return { ...I, clips: u };
      if (I.kind === "audio" && I.clips.length > 0) {
        const W = I.clips[0];
        return {
          ...I,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...W,
              timelineStart: V(0, r),
              sourceRange: ae(
                V(0, r),
                V(O, r)
              ),
              beatMarkers: G
            }
          ]
        };
      }
      return I.kind === "subtitle" && Q.length > 0 ? {
        ...I,
        clips: [
          bt.parse({
            ...I.clips[0] ?? {
              id: `clip_captions_${I.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: V(0, r),
            sourceRange: ae(
              V(0, r),
              V(O, r)
            ),
            subtitleCues: Q
          })
        ]
      } : I;
    }), he = Ls(A, D, {
      clipId: u[0]?.id
    }), me = he.valid ? js(he, { tier: "builtin_baseline" }) : null, Ge = this.allocateNextRevision(), F = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Ge,
      settings: {
        ...i.settings,
        fps: r
      },
      luts: h,
      nodeGraphs: v,
      tracks: ie,
      selectedClipId: u[0]?.id ?? i.selectedClipId,
      playhead: V(0, r),
      assetReferences: A,
      consistencyLocks: D,
      voiceProfiles: M,
      audioMixSpec: {
        ...N,
        ducking: {
          ...N.ducking,
          dialogueTrackIds: [...N.ducking.dialogueTrackIds],
          bgmTrackIds: [...N.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: n
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${n.targetBrandName})`,
      apply: () => F
    }), this.publishedRevision = Ge, this.playhead = F.playhead, this.selectedClipId = F.selectedClipId ?? null, this.lastCompiledReferencePack = me, this.lastTimelineError = null, this.emit(), {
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
    const o = this.getAuthoritativeProject(), t = Ot.find((F) => F.id === e.assetPackId) ?? Ot[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", r = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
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
    }), v = Fs({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), g = [
      ...(o.voiceProfiles ?? []).filter((F) => F.id !== v.id),
      v
    ], P = jt(n, {
      sampleRateHz: 48e3
    }), b = e.lutId ?? o.luts[0]?.id ?? null, A = b !== null ? Ro.find((F) => F.id === b) : void 0, B = A && !o.luts.some((F) => F.id === A.id) ? [...o.luts, A] : [...o.luts], D = b !== null && B.some((F) => F.id === b) ? o.nodeGraphs.map((F) => ({
      ...F,
      nodes: F.nodes.map(
        (I) => I.kind === "lut_3d" ? { ...I, params: { ...I.params, lutId: b } } : I
      )
    })) : o.nodeGraphs, k = o.settings.fps, M = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), N = Ds(M, r, 48e3), w = Us({
      samples: N,
      sampleRateHz: 48e3,
      fps: k
    }), u = o.tracks.map((F) => {
      if (F.kind !== "audio" || F.locked || F.clips.length === 0)
        return F;
      const I = F.clips[0];
      return {
        ...F,
        clips: [
          {
            ...I,
            beatMarkers: [...w.markers]
          },
          ...F.clips.slice(1)
        ]
      };
    }), O = e.creativeBrief.trim() || o.name;
    let T = {
      ...o,
      luts: B,
      nodeGraphs: D,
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
    const G = T.tracks.find((F) => F.kind === "video");
    let j = 0;
    G && !G.locked && G.clips.length > 0 && (j = Gs(T, {
      trackId: G.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k))
    }).cuts.length, T = Hs(T, {
      trackId: G.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k)),
      tier: p.tier
    }));
    const K = T.tracks.find((F) => F.kind === "subtitle"), Q = T.tracks.find((F) => F.kind === "audio");
    if (K && !K.locked && K.clips[0] && Q?.clips[0]) {
      const F = O.split(/[.!?。\n]+/).map((W) => W.trim()).filter((W) => W.length > 0), I = ar({
        scriptLines: F.length > 0 ? F : [O],
        audioDurationSec: M,
        fps: k,
        videoTrackId: G?.id ?? "trk_v1",
        videoClipId: G?.clips[0]?.id ?? "clip_hook",
        audioTrackId: Q.id,
        audioClipId: Q.clips[0].id
      });
      I.ok && (T = rr(T, {
        trackId: K.id,
        clipId: K.clips[0].id,
        alignment: I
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
      estimatedBpm: Math.round(w.estimatedBpm || r),
      snappedCuts: j,
      elapsedMs: Number(w.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = me, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ge = _e(he);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: me,
      targetLufs: n,
      voiceProfileId: v.id,
      invariantsValid: Ge.valid,
      message: `Rough-cut ready via ${p.tier} (${w.markers.length} beats, ${j} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((M) => M.kind === "video"), r = o.tracks.filter((M) => M.kind === "audio"), c = r[0], l = r.find((M) => M.locked), d = r.reduce(
      (M, N) => M + N.clips.reduce((w, u) => w + u.beatMarkers.length, 0),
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
      const M = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), N = Ds(M, n, 48e3), w = Us({
        samples: N,
        sampleRateHz: 48e3,
        fps: t
      });
      v = w.markers.length, g = Math.round(w.estimatedBpm || n), P = Number(w.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((u) => {
          if (u.kind !== "audio" || u.locked || u.clips.length === 0)
            return u;
          const O = u.clips[0];
          return {
            ...u,
            clips: [
              { ...O, beatMarkers: [...w.markers] },
              ...u.clips.slice(1)
            ]
          };
        })
      };
    }
    const b = p.tracks.find((M) => M.kind === "video");
    let A = 0;
    b && !b.locked && b.clips.length > 0 && (A = Gs(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Hs(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), D = {
      ...p,
      revision: B
    };
    this.history.execute({
      label: `Snap ${A} cuts to ${g} BPM beats`,
      apply: () => D
    }), this.publishedRevision = B;
    const k = {
      detectedBeats: v,
      estimatedBpm: g,
      snappedCuts: A,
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
    const n = Ot[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], r = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
      assets: i,
      locks: r,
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
        consistencyLocks: r,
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
    const o = Dr(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Lr(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[zs];
    if (t) {
      const n = t.diagnostics.hostStatus, i = t.diagnostics.platform, r = t.diagnostics.version, c = t.diagnostics.aerenderPath, l = t.diagnostics.remoteNodeHealthy, d = n === "ready" || n === "not_installed" || n === "binary_not_executable" || n === "unsupported_platform" ? n : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof r == "string" ? r : null,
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, r = t.targetTrackId ?? n.tracks.find((v) => v.clips.some((g) => g.id === i))?.id ?? n.tracks.find((v) => v.kind === "video")?.id, l = await new cr({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: n.id,
      request: e,
      providers: o,
      ...r ? { targetTrackId: r } : {},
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
        const P = lr(v, l.batch, {
          takeId: g
        });
        d.push(
          dr({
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
    return ur({
      template: e,
      hostDiscovery: qr(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? Qr(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        zs,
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
    } catch (r) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: r instanceof Error ? r.message : String(r)
      };
    }
  }
  commitAeRoundTrip(e) {
    const o = this.getAuthoritativeProject(), t = pr({
      ...e,
      project: o
    });
    if (!t.ok || !t.applied)
      return t;
    const n = this.allocateNextRevision(), i = {
      ...t.project,
      revision: n,
      tracks: t.project.tracks.map(
        (r) => r.id !== t.trackId ? r : {
          ...r,
          clips: r.clips.map(
            (c) => c.id !== t.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: Wr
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
    const i = this.allocateNextRevision(), r = {
      ...n,
      revision: i
    };
    return this.history.execute({
      label: e,
      apply: () => r
    }), this.publishedRevision = i, r.selectedClipId !== t.selectedClipId && (this.selectedClipId = r.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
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
      (o) => ko(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => ko(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => ko(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => di(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Vr(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => zr(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Kr(t, e));
    if (o) {
      const t = ft(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Oo(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => Oo(i, e, V(n, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "video").length + 1;
    let n = `trk_v${t}`, i = t;
    for (; e.tracks.some((d) => d.id === n); )
      i += 1, n = `trk_v${i}`;
    const r = {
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
      label: `Add video track ${r.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(c, 0, r), {
          ...d,
          revision: l,
          tracks: h
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), r;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let n = `trk_a${t}`, i = t;
    for (; e.tracks.some((d) => d.id === n); )
      i += 1, n = `trk_a${i}`;
    const r = {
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
      label: `Add audio track ${r.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(c, 0, r), {
          ...d,
          revision: l,
          tracks: h
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), r;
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
        const r = Math.max(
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
          const A = b.timelineStart.value, B = A + b.sourceRange.duration.value;
          return A < c + r && B > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (b) => b.id !== e ? b : {
              ...b,
              clips: b.clips.map((A) => A.timelineStart.value + A.sourceRange.duration.value > c ? {
                ...A,
                timelineStart: V(
                  A.timelineStart.value + r,
                  n
                )
              } : A)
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
            V(r, n)
          ),
          timelineStart: V(c, n),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: ae(
              V(0, n),
              V(r, n)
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
            mediaDurationFrames: r
          }
        };
        return Ut(l, e, g);
      }
    );
  }
  moveClip(e, o, t, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => ai(i, e, o, t, n)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (n) => Lt(n, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => hr(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => mr(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (n) => gr(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => fr(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = Un.parse(t), r = this.history.current.nodeGraphs.find((d) => d.id === e), c = r?.nodes.find(
      (d) => d.id === o && d.kind === "color_grade"
    );
    if (!r || !c || c.kind !== "color_grade")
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
    const r = t ? oi.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: r ? `Set ${o} transition (${r.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => {
            if (h.id !== e) return h;
            const p = { ...h };
            return o === "in" ? r ? p.transitionIn = r : delete p.transitionIn : r ? p.transitionOut = r : delete p.transitionOut, p;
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
    const r = ri.parse(o), c = li(r), l = ci.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${r} on ${e}`,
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
                templateId: r,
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
        tracks: i.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((c) => {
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
    const i = ei.parse(o), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: r,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: i,
            postprocessing: i.postprocessing
          })
        }))
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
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
        tracks: i.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((c) => {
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
    const i = Gn.parse(o), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: r,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: i
          })
        }))
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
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
        tracks: i.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((c) => {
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
    const r = Hn.parse(o), c = vr(r), l = Zn.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${r} on ${e}`,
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
                templateId: r,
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
        tracks: i.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((c) => {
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
    ), r = this.history.current, c = r.nodeGraphs.find((p) => p.id === e), l = c?.nodes.find((p) => p.id === o && p.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = t !== null && !r.luts.some((p) => p.id === t) ? Ro.find((p) => p.id === t) : void 0;
    if (t !== null && !r.luts.some((p) => p.id === t) && !d)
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
    const i = this.history.current.nodeGraphs.find((d) => d.id === e), r = i?.nodes.find((d) => d.id === o);
    if (!i || !r)
      return !1;
    const c = t ?? !r.enabled;
    if (c === r.enabled)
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
    return No(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, r = Cr(
      { ...t, revision: n },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = No(
      {
        ...t,
        revision: n,
        exportManifests: [...t.exportManifests, r]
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
        exportManifests: [...l.exportManifests, r]
      })
    }), this.publishedRevision = n, this.lastExportPreview = c, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${c.fileName}）。` : `Validated ${e.toUpperCase()} export (${i} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), r;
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
    const o = this.getAuthoritativeProject(), t = Vn(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = pe[c], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: c,
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      summaryZh: i.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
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
      updatedAtIso: r,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (v) => {
        const g = (v.pendingBotPatches ?? []).filter(
          (A) => A.patchId !== i.patchId
        ), P = (v.botPresence ?? []).filter(
          (A) => A.botId !== h.botId
        ), b = (v.botActions ?? []).slice(-49);
        return {
          ...v,
          revision: p,
          updatedAt: r,
          pendingBotPatches: [...g, i],
          botPresence: [...P, h],
          botActions: [...b, d],
          ...v.orcaConnection ? {
            orcaConnection: {
              ...v.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: r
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
    let r;
    try {
      r = zn(o, i, {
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
    }, h = this.allocateNextRevision(), p = r.pendingBotPatches ?? [], v = {
      ...r,
      revision: h,
      updatedAt: n,
      botPresence: (r.botPresence ?? []).map(
        (g) => g.botId === t.authorBotId ? {
          ...g,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: n
        } : g
      ),
      botActions: [...(r.botActions ?? []).slice(-49), d],
      ...r.orcaConnection ? {
        orcaConnection: {
          ...r.orcaConnection,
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
          (r) => r.patchId !== e
        )
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (l) => l.patchId === e
    );
    if (!t) return null;
    const n = (/* @__PURE__ */ new Date()).toISOString(), i = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, r = {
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
          r
        ]
      })
    }), this.publishedRevision = c, this.emit(), r;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (c) => Kn.parse(c)
    ), n = o ? Wn.parse(o) : void 0, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: n ? `Bot 动态：${n.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: i,
        updatedAt: r,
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
    }, i = qn.parse({
      ...n,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), r = this.allocateNextRevision(), c = (l) => l.id === t.id ? { ...l, revision: r, orcaConnection: {
      ...i,
      ...l.orcaConnection,
      ...e,
      lastSyncAtIso: i.lastSyncAtIso
    } } : l;
    o ? this.history.execute({ label: `更新 Orca 协同状态 (${i.liveSyncPhase})`, apply: c }) : this.history.patchSnapshots(c), this.publishedRevision = r, this.emit();
  }
  setGitHubBinding(e) {
    const o = Qn.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((P) => P.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", h = [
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
        updatedAtIso: r,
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
        updatedAtIso: r,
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
        updatedAtIso: r,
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
        updatedAtIso: r,
        ttlMs: 8e3
      }
    ], p = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${d}`,
        summaryZh: "完成 15s 品牌大片三段分镜编排与主镜头锁定",
        timestampIso: r
      },
      {
        id: `act_demo_vis_${Date.now() + 1}`,
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        targetAnchor: "zone:preview",
        summaryZh: "提交温暖电影质感调色提案（支持分屏对比）",
        timestampIso: r,
        proposalId: "patch_demo_visual_grade"
      },
      {
        id: `act_demo_aud_${Date.now() + 2}`,
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        targetAnchor: "track:A1",
        summaryZh: "提交副歌重拍卡点与旁白清晰度优化提案",
        timestampIso: r,
        proposalId: "patch_demo_audio_beat"
      },
      {
        id: `act_demo_edt_${Date.now() + 3}`,
        botId: "edit-export-bot",
        role: "edit-export-bot",
        targetAnchor: "track:S1",
        summaryZh: "提交品牌中文主字幕与片尾动态标版提案",
        timestampIso: r,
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
        updatedAt: r,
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
    let r;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const l = o.includes("冷") || t.includes("cool"), d = o.includes("亮") || t.includes("bright");
      r = {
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
      r = {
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
      r = {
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
      r = {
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
      schemaVersion: Jn,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: n.id,
      expectedRevision: n.revision,
      patch: r
    });
    return c.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: r,
      summaryZh: `已提交提案：${r.summaryZh ?? r.patchId}`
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
    const r = /* @__PURE__ */ new Map();
    for (const g of t.botActions ?? [])
      r.set(g.id, g);
    for (const g of e.botActions ?? [])
      r.set(g.id, g);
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
      const b = new Set(g.clips.map((B) => B.id)), A = P.clips.filter(
        (B) => !b.has(B.id)
      );
      return A.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ...A]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, p = tt.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: h,
      tracks: d,
      botPresence: Array.from(i.values()),
      botActions: Array.from(r.values()).slice(-50),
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
    const v = Po(t, p);
    v && this.choreographer.startChoreography(v, void 0, !1), this.syncChoreographerLiveState(p), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Xn(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Yn(o, e);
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
    }, i = ea(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: n.actor,
      needsMeApproved: n.needsMeApproved,
      ...n.approvedDecisionId !== void 0 ? { approvedDecisionId: n.approvedDecisionId } : {}
    });
    if (!i.ok)
      return this.lastTimelineError = i.messageZh, this.emit(), i;
    const r = this.allocateNextRevision(), c = {
      ...i.project,
      revision: r
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = r, c.selectedClipId !== t.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...i,
      appliedRevision: r,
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
          (r) => r.proposalId !== e
        ),
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
          (r) => r.decisionId !== t.needsMeDecisionId && r.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = n, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e) {
    const o = ta.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Es(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = oa.parse({
      ...o.budgetGuard ?? sa,
      ...e,
      autoFallbackToAskOnCap: !0
    }), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${t.runCostCapUsd.toFixed(2)} / $${t.projectCostCapUsd.toFixed(2)} / $${t.cycleCostCapUsd.toFixed(2)})`,
      apply: (r) => ({
        ...r,
        revision: n,
        updatedAt: i,
        budgetGuard: t
      })
    }), this.publishedRevision = n, this.emit(), t;
  }
  updateModelPoolConfig(e) {
    const o = this.getAuthoritativeProject(), t = ia.parse({
      ...o.modelPoolConfig ?? Bo,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${t.enabledModelIds.length} 个云端模型）`,
      apply: (r) => ({
        ...r,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Bo;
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
      (i) => na({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = aa.parse({
      ...o.autoApprovePolicy ?? ra,
      ...e
    }), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: t.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (r) => ({
        ...r,
        revision: n,
        updatedAt: i,
        autoApprovePolicy: t
      })
    }), this.publishedRevision = n, this.emit(), t;
  }
  planExecution(e) {
    const o = this.getAuthoritativeProject(), t = ca(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = tt.parse({
        ...o,
        revision: i,
        updatedAt: r,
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
    const o = this.getAuthoritativeProject(), t = Bs(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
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
    const i = this.allocateNextRevision(), r = {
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
    }, l = Bs(r, {
      plan: c,
      action: "approve_plan",
      timestampIso: n
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, h = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = h, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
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
      const r = t.get(i.stepId) ?? e(i, o.find((d) => d.stepId === i.stepId));
      t.set(i.stepId, r);
      const { result: c, ledger: l } = await r;
      return l && n.set(i.stepId, l), c;
    }, n);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await la(n, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== n.id) return i;
    const r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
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
        revision: r,
        updatedAt: c,
        permissionMode: i.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...i.newLedgerEntries.map((v) => o?.get(v.stepId) ?? v)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            Es(p.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: h
      })
    }), this.publishedRevision = r, i.ok && (this.activeExecutionPlan = null), this.emit(), i;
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
        fingerprintSha256: Co({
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
        fingerprintSha256: Co({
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
        fingerprintSha256: Co({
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
    ), i = n && e.length === 1 ? da(t, n, e[0], o) : ua(t, e, o), r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...i.session,
      baseRevision: r,
      sourcePatches: i.session.sourcePatches.map((p) => ({
        ...p,
        expectedRevision: r
      })),
      candidates: i.session.candidates.map((p) => ({
        ...p,
        patchPayload: {
          ...p.patchPayload,
          expectedRevision: r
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
        revision: r,
        updatedAt: c,
        conflictSessions: d,
        pendingNeedsMeCards: h
      })
    }), this.publishedRevision = r, this.emit(), {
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
    const o = this.getAuthoritativeProject(), t = pa(o, e);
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
    ), r = {
      ...t.project,
      revision: n,
      conflictAuditLog: i
    }, c = i?.[i.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => r
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: c,
      project: r
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = ha(o, e);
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
          (r) => r.decisionId !== e
        )
      })
    }), this.publishedRevision = t, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const o = this.getAuthoritativeProject();
    return o.collaborationRoom ? o.collaborationRoom : Ae(
      e.length > 0 ? e : Ue(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? Ae(
      Ue(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), i = {
      ...n,
      roomMode: o?.roomMode ?? n.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : n.linkedBotIds,
      defaultResponderBotId: e
    }, r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((l) => l.id === t.id ? {
      ...l,
      revision: r,
      updatedAt: c,
      defaultResponderBotId: e,
      linkedBotIds: i.linkedBotIds,
      collaborationRoom: {
        ...i,
        messages: l.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: l.collaborationRoom?.executedActionBatchKeys
      }
    } : l), this.publishedRevision = r, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [];
    this.discoveredBots = o;
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom, i = { ...Ae(
      o,
      n?.messages,
      n?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: n?.executedActionBatchKeys }, { linkedBotIds: r, defaultResponderBotId: c } = i, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((h) => h.id === t.id ? {
      ...h,
      revision: l,
      updatedAt: d,
      linkedBotIds: r,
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
    const n = e.map((d) => Fe.parse(d)), i = this.getCollaborationRoom(o), r = {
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
          collaborationRoom: r
        })
      });
    else {
      const d = this.getAuthoritativeProject().id;
      this.history.patchSnapshots((h) => {
        if (h.id !== d) return h;
        const p = h.collaborationRoom ?? Ae(o, [], h.defaultResponderBotId);
        return {
          ...h,
          updatedAt: l,
          revision: c,
          collaborationRoom: { ...p, messages: [...p.messages, ...n] }
        };
      });
    }
    return this.publishedRevision = c, this.syncChoreographerLiveState(this.getAuthoritativeProject(), o), this.emit(), r;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = e.flatMap(({ turnTrace: k, ...M }) => {
      const N = M.senderType === "bot" ? "assistant" : M.senderType, w = M.orcaChatId ?? k?.orcaChatId, u = w ? { orcaChatId: w } : {}, O = {
        ...w ? { orcaChatId: w } : {},
        ...k?.orcaChatEnvironment ? { orcaChatEnvironment: k.orcaChatEnvironment } : {}
      };
      if (!!(M.readOnlySideChat || k?.turnId?.startsWith("side_"))) {
        const Q = ws(N, M.content)?.content?.trim();
        if (!Q) return [];
        const ie = k ? {
          turnId: k.turnId,
          state: k.state,
          toolCalls: k.toolCalls,
          ...O
        } : void 0;
        return [Fe.parse({
          ...M,
          ...u,
          readOnlySideChat: !0,
          content: Q,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (N === "assistant" && o?.proposeActions) {
        const K = ws(N, M.content), Q = k?.actionExecution?.pendingActions ?? K?.actions ?? [], ie = k?.actionExecution?.warnings ?? K?.warnings ?? [];
        if (K && (Q.length || ie.length)) {
          const me = {
            batchKey: Ws(M.messageId, M.messageId),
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
              ...O,
              actionExecution: me
            }
          })];
        }
      }
      const G = ma(N, M.content);
      if (!G) return [];
      const j = !!(k && (w || k.state === "working"));
      return [Fe.parse({
        ...M,
        ...u,
        ...G,
        ...j ? { turnTrace: { ...k, ...O } } : {}
      })];
    });
    if (t.length === 0) return;
    const n = ({ senderType: k, senderId: M, content: N, turnTrace: w }) => Os(k, M, w?.actionExecution?.pendingActions?.length ? JSON.stringify([N, w.actionExecution.pendingActions]) : N), i = ({ senderType: k, senderId: M, content: N }) => Os(k, M, N), r = ({ senderType: k, senderId: M, roomMessageId: N }) => N && `${k}:${M}:${N.toLowerCase()}`, c = this.getCollaborationRoom(), l = new Map(c.messages.map((k) => [k.messageId, k])), d = new Set(c.messages.map(({ messageId: k }) => k)), h = new Set(c.messages.map(r)), p = new Set(c.messages.map(n)), v = new Set(c.messages.map(i)), g = new Set(
      c.messages.flatMap((k) => {
        if (k.roomMessageId && !k.readOnlySideChat) return [];
        const M = [n(k)];
        return k.readOnlySideChat && M.push(i(k)), M;
      })
    ), P = /* @__PURE__ */ new Map(), b = t.filter((k) => {
      const M = l.get(k.messageId);
      if (M)
        return (M.turnTrace?.state !== k.turnTrace?.state || M.content !== k.content || M.orcaChatId !== k.orcaChatId) && P.set(k.messageId, k), !1;
      const N = r(k), w = n(k), u = i(k);
      return d.has(k.messageId) || (N ? h.has(N) || g.has(w) || g.has(u) : p.has(w) || k.readOnlySideChat && v.has(u)) ? !1 : (d.add(k.messageId), h.add(N), p.add(w), v.add(u), (!N || k.readOnlySideChat) && (g.add(w), k.readOnlySideChat && g.add(u)), !0);
    }), A = this.getAuthoritativeProject().id, B = this.projectLoadEpoch;
    if (b.length || P.size > 0) {
      const k = this.allocateNextRevision(), M = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((N) => {
        if (N.id !== A) return N;
        const w = N.collaborationRoom ?? Ae(
          Ue(N.defaultResponderBotId),
          [],
          N.defaultResponderBotId
        ), O = [...P.size > 0 ? w.messages.map((T) => P.get(T.messageId) ?? T) : w.messages, ...b].map((T) => ({
          message: T,
          timestamp: Date.parse(T.createdAtIso) || 0
        }));
        return O.sort((T, G) => T.timestamp - G.timestamp), {
          ...N,
          revision: k,
          updatedAt: M,
          collaborationRoom: { ...w, messages: O.map(({ message: T }) => T) }
        };
      }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const D = () => this.isCurrentProject(A, B) && (o.isCurrent?.() ?? !0);
    for (const { messageId: k, turnTrace: M, readOnlySideChat: N } of t) {
      if (!D()) break;
      if (N || M?.turnId?.startsWith("side_") || !M?.actionExecution?.pendingActions?.some(({ type: T }) => T === "import_local_media")) continue;
      const w = this.getCollaborationRoom(), u = w.messages.find((T) => T.messageId === k);
      if (!u) continue;
      const O = u.turnTrace?.actionExecution;
      !O?.pendingActions?.some(({ type: T }) => T === "import_local_media") || w.executedActionBatchKeys?.includes(O.batchKey) || await this.applyChatActions(u, O, O.pendingActions, void 0, o.prepareMedia, !0, D);
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: n, actions: i, warnings: r } = ga(e.content);
    if (!i.length && !r.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const c = this.getAuthoritativeProject(), l = Ws(e.turnTrace.turnId, e.messageId);
    if (this.chatBatchReceipts.get(c.id, l) || c.collaborationRoom?.executedActionBatchKeys?.includes(l)) return !0;
    const d = c.permissionMode === "plan_only", h = d ? i : i.filter((g) => g.type === "propose_ai_generation"), p = {
      batchKey: l,
      appliedCount: 0,
      skippedCount: r.length,
      proposalCount: h.length,
      summaryZh: h.length ? "待确认提案" : "未应用时间轴动作",
      status: h.length ? "proposed" : "skipped",
      warnings: r,
      pendingActions: h
    }, v = { ...e, content: n || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: p } };
    return !d || t ? this.applyChatActions(v, p, i, o, t, d) : (this.commitChatActions(c, v, p), !0);
  }
  async adoptChatActions(e, o, t) {
    const n = this.history.current, i = n.collaborationRoom?.messages.find((c) => c.messageId === e), r = i?.turnTrace?.actionExecution;
    i && r?.pendingActions && ui(r) && this.chatBatchReceipts.get(n.id, r.batchKey) !== "settled" && await this.applyChatActions(i, r, r.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, n, i, r) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((N) => N.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((N) => N.requestId === o);
    if (!n || !r || !d || !h || !p) return;
    const v = JSON.stringify([c.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(v)) return;
    this.chatBatchesInFlight.add(v);
    const { filePath: g, targetTrack: P, startFrame: b, startSec: A, title: B } = p, D = { type: "import_local_media", filePath: g, targetTrack: P, startFrame: b, startSec: A, title: B }, k = () => this.isCurrentChatSession(c.id, l), M = async (N, w) => {
      const u = w ? await qs([D], i, h.batchKey) : void 0;
      if (!k()) return;
      const O = u ? h.pendingMediaAuthorizations.filter((j) => j.requestId !== o).concat(u.pending) : h.pendingMediaAuthorizations, T = [...h.pendingActions ?? [], ...u?.ready ?? []], G = T.length + (O?.length ?? 0);
      this.commitChatActions(this.getAuthoritativeProject(), d, {
        ...h,
        pendingMediaAuthorizations: O,
        pendingActions: T,
        proposalCount: G,
        status: G ? "proposed" : "skipped",
        skippedCount: h.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...h.warnings ?? [], N, ...u?.warnings ?? []])]
      });
    };
    try {
      const N = Ur(c, p);
      if (N) return await M(N);
      const w = await r({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
      if (!k()) return;
      if (!w.ok) return await M(w.error, w.refresh);
      const u = this.getAuthoritativeProject(), O = Js(u, [{ action: D, media: w.media }], o), T = _e(O.project);
      if (!O.appliedCount || !T.valid)
        return await M(O.warnings[0] ?? T.issues[0]?.message ?? "无法插入目标轨道。");
      const G = h.pendingMediaAuthorizations.filter((Q) => Q.requestId !== o), j = (h.pendingActions?.length ?? 0) + G.length;
      let K;
      this.commitChatActions(O.project, d, {
        ...h,
        pendingMediaAuthorizations: G,
        proposalCount: j,
        appliedCount: h.appliedCount + O.appliedCount,
        summaryZh: O.summaryZh,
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
  async applyChatActions(e, o, t, n, i, r = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, h = JSON.stringify([l.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(h)) return !1;
    this.chatBatchesInFlight.add(h);
    try {
      const { ready: p, pending: v, warnings: g } = await qs(t, i, o.batchKey);
      if (!c()) return !1;
      const { edits: P, warnings: b } = r ? { edits: [], warnings: [] } : await Fr(p, n);
      if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
      const A = this.getAuthoritativeProject(), B = Js(A, P, o.batchKey), D = r ? p : p.filter((N) => N.type === "propose_ai_generation"), k = [...o.pendingMediaAuthorizations ?? [], ...v], M = D.length + k.length;
      return this.commitChatActions(B.project, e, {
        ...o,
        appliedCount: o.appliedCount + B.appliedCount,
        proposalCount: M,
        pendingActions: D,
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
    const r = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = (g, P) => {
      if (g.id !== e.id) return g;
      const b = g.collaborationRoom ?? { ...r, messages: [] }, A = { ...o, turnTrace: { ...o.turnTrace, actionExecution: P } };
      return {
        ...g,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...b,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...b.executedActionBatchKeys ?? [], t.batchKey])],
          messages: b.messages.some((B) => B.messageId === o.messageId) ? b.messages.map((B) => B.messageId === o.messageId ? A : B) : [...b.messages, A]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, p = d(i, h), v = tt.parse(d(e, t));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(v), this.history.patchSnapshots((g) => d(g, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => v }, p), this.publishedRevision = c, this.selectedClipId = v.selectedClipId ?? null, this.playhead = { ...v.playhead }, t.status === "applied") {
        const g = Po(i, v);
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
    const r = {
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
    if (r.content === i.content && JSON.stringify(r.turnTrace) === JSON.stringify(i.turnTrace)) return;
    const c = Fe.parse(r), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (p) => {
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
    const t = o.length > 0 ? o : Ue(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = wo(e.content), i = Dt(n), r = i ? Ae() : this.getCollaborationRoom(t), c = !i && r.roomMode === "local_builtin_studio", l = fa(r, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${Eo(`${r.messages.length}:${e.content}:${d}`).slice(0, 10)}`, v = Fe.parse({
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
      const T = c ? va : "消息未发送，请通过 Orca 对话连接发送。", G = {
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
      return this.appendCollaborationMessages([v, G], t), {
        ok: !0,
        statusCode: 200,
        userMessage: v,
        replyMessage: G,
        routedToBotIds: v.routedToBotIds,
        summaryZh: T
      };
    }
    const g = l.routedToBotIds[0], b = t.find((T) => T.botId === g)?.displayName ?? "分镜导演", A = Date.now();
    let B, D = "", k = "ovs.timeline.inspect", M = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const T = this.runDemoCostApprovalScenario();
      k = "ovs_plan_execution", M = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${T.proposal.totalEstimatedCostUsd.toFixed(2)}`, D = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${T.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const T = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), G = l.slashCommand === "/grade" ? T || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? T || "副歌重拍再卡紧一点" : T || "优化当前片段节奏与画面表现", j = this.dispatchNaturalLanguageInstruction(G);
      B = j.patch?.patchId, k = j.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", M = j.summaryZh, D = j.summaryZh;
    }
    const N = Math.max(4, Date.now() - A), w = `msg_b_${Eo(`${p}:${g}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, O = Fe.parse({
      messageId: w,
      senderType: "bot",
      senderId: g,
      senderName: b,
      content: l.isOfflineBuiltin ? `本地预览：${D}` : D,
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
            durationMs: N,
            status: "succeeded",
            outputSummary: M
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([v, O], t), {
      ok: !0,
      statusCode: 200,
      userMessage: v,
      replyMessage: O,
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
    return Aa(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ea(e, this.getAuthoritativeProject());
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
function Xs(m, e) {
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
async function oc(m) {
  const { action: e, options: o, store: t, hostAdapter: n, boundProjectPath: i, bindProject: r } = m;
  let c = i ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (n?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && n?.bindAndWatchProjectFile && (c = await r(), !c))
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
      statusMessage: Ft(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Ft(l)
    };
  }
}
const $t = 10 * 6e4, sc = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Ao = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: ya,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Ys({
  store: m,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: n = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: r = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: v = "import-group",
  initialProvisioningMode: g = "safe_bridge_guided",
  initialExistingGroups: P,
  initialPluginProposalsPopoverOpen: b = !1,
  initialOrcaHostProbe: A = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: D,
  initialVirtualGroupRelayStatus: k = null,
  initialTheme: M = "dark",
  botClockNowMs: N
} = {}) {
  const w = C.useMemo(
    () => ba(o),
    [o]
  ), u = C.useMemo(
    () => m ?? new tc(),
    [m]
  ), O = C.useRef(null), [T, G] = C.useState(
    () => u.getSnapshot()
  ), [j, K] = C.useState(t), [Q, ie] = C.useState(M), [he, me] = C.useState(
    r
  ), [Ge, F] = C.useState(0), I = kr(O, {
    leftHubActive: w.embedBotChat,
    rightDrawerOpen: he
  }), [W, Ee] = C.useState(
    c
  ), [He, Gt] = C.useState(
    l
  ), [yt, it] = C.useState(!1), [St, nt] = C.useState(
    b
  ), [Ht, Zt] = C.useState(
    h
  ), [bi, ge] = C.useState(null), [yi, Ie] = C.useState("info"), [Si, Be] = C.useState(null), [Vt, Uo] = C.useState(
    p
  ), [Ii, Ci] = C.useState(v), [xe, zt] = C.useState(g), [Go, Ho] = C.useState(() => P ?? []), [ki, Zo] = C.useState(!1), [Pi, Ze] = C.useState(!1), [Kt, Ri] = C.useState(null), at = C.useRef(0), It = (s) => {
    at.current++, Ri(s);
  }, [xi, fe] = C.useState(null), [Ti, Ce] = C.useState("info"), [Mi, Wt] = C.useState(!1), [_i, qt] = C.useState(!1), [Ai, ve] = C.useState(null), [Vo, Qt] = C.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [zo, Ko] = C.useState(), Ve = C.useRef(), [Ei, Bi] = C.useState(
    null
  );
  C.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((a) => {
        !s && a && typeof a.healthy == "boolean" && Bi(a);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [wi, Oi] = C.useState(null), [Jt, Wo] = C.useState({}), [Ni, $i] = C.useState([]), [ce, Di] = C.useState("local"), [Xt, Yt] = C.useState([]), [Li, qo] = C.useState(!1), [eo, Ct] = C.useState([]), [ji, Qo] = C.useState(!1), [ke, to] = C.useState(null), [we, ze] = C.useState(null), [rt, Ke] = C.useState(null), [Fi, We] = C.useState(!1), [Ui, kt] = C.useState([]), [Gi, Pt] = C.useState({}), [Hi, Jo] = C.useState(!1), [oo, Zi] = C.useState(!1), [Vi, so] = C.useState(!1), [zi, Xo] = C.useState("soul"), [Ki, Yo] = C.useState(null), [io, no] = C.useState(k), le = C.useRef(/* @__PURE__ */ new Map()), Rt = C.useRef(() => {
  });
  C.useEffect(() => {
    const s = le.current;
    return () => {
      s.clear(), le.current = /* @__PURE__ */ new Map();
    };
  }, [T.project.id, T.projectChatEpoch, u]);
  const [Wi, qi] = C.useState([]), [X, xt] = C.useState(
    () => B && B.length > 0 ? B : Ue(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Qi, es] = C.useState(
    void 0
  ), [ao, ro] = C.useState(
    n
  ), [ct, Tt] = C.useState(
    i
  ), [Ji, Xi] = C.useState(null), [Yi, ts] = C.useState("otio"), [qe, en] = C.useState(!1), [be, de] = C.useState(
    d
  ), [tn, on] = C.useState(50), [Oe, Pe] = C.useState(null), [lt, Ne] = C.useState(null), [co, Mt] = C.useState(!1), [lo, os] = C.useState(!1), [ss, is] = C.useState(!1), [sn, uo] = C.useState({}), [ns, as] = C.useState(), Qe = C.useRef(!1);
  C.useEffect(() => {
    if (ct) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((a) => {
      s && os(a);
    }).catch(() => {
      s && os(!1);
    }), () => {
      s = !1;
    };
  }, [e, ct]);
  const [nn, rs] = C.useState(!1), [an, H] = C.useState(null), [rn, J] = C.useState(null), [ue, $e] = C.useState(
    A
  ), [cs, Te] = C.useState(!1), [ee, De] = C.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [cn, ln] = C.useState(null), [dn, Je] = C.useState(null), [un, _t] = C.useState(!1), [pn, Le] = C.useState(
    null
  );
  C.useEffect(() => (G(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    G(s);
    const a = s.project.orcaConnection?.boundProjectPath ?? null;
    a && De((f) => f === a ? f : a);
  })), [u]), C.useEffect(() => {
    if (!e) return;
    let s = !0;
    const a = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), f = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && De(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), Je(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), S = e.onThemeChange((y) => {
      ie(y);
    });
    return e.discoverStudioBots && !B ? (Te(!0), e.discoverStudioBots({ activeProjectPath: ee }).then((y) => {
      if (!s) return;
      Ve.current = y.groupBindingSignature;
      const R = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      $e(y), xt(R), es(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: R.filter(Ns).map((x) => x.botId)
      }, !1), u.syncDiscoveredStudioBots(R);
    }).catch(() => {
      s && $e(Ao);
    }).finally(() => {
      s && Te(!1);
    })) : e.probeOrcaHost && !A && (Te(!0), e.probeOrcaHost().then((y) => {
      s && ($e(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      s && $e(Ao);
    }).finally(() => {
      s && Te(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (ln(y), y.boundProjectPath && De(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, a(), f?.(), S();
    };
  }, [e, u, A]), C.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && ue?.runtimeReachable && e.listOrchestrationEnvironments().then((a) => {
      s && Array.isArray(a) && $i(a);
    }).catch(() => {
    }), e.listInstalledAgentEngines && ue?.runtimeReachable ? (qo(!0), e.listInstalledAgentEngines({ environmentId: ce }).then((a) => {
      !s || !Array.isArray(a) || (Yt(a), a.length > 0 && to(
        (f) => f && a.some((S) => S.agentId === f) ? f : a.find((S) => S.isDefault)?.agentId ?? a[0].agentId
      ));
    }).catch(() => {
      s && Yt([]);
    }).finally(() => {
      s && qo(!1);
    })) : ue?.runtimeReachable || (Yt([]), Ct([])), () => {
      s = !1;
    };
  }, [e, ue?.runtimeReachable, ce]), C.useEffect(() => {
    if (!e?.listAgentEngineModels || !ue?.runtimeReachable || !ke) {
      Ct([]);
      return;
    }
    let s = !0;
    return Qo(!0), e.listAgentEngineModels({
      environmentId: ce,
      agentId: ke
    }).then((a) => {
      if (!s || !Array.isArray(a)) return;
      Ct(a);
      const f = a.find((S) => S.modelId === we) ?? a.find((S) => S.isDefault) ?? a[0];
      f ? (ze(f.modelId), Ke(
        (S) => S && f.efforts.includes(S) ? S : f.defaultEffort ?? f.efforts[0] ?? null
      )) : (ze(null), Ke(null));
    }).catch(() => {
      s && Ct([]);
    }).finally(() => {
      s && Qo(!1);
    }), () => {
      s = !1;
    };
  }, [e, ue?.runtimeReachable, ce, ke]), C.useEffect(() => {
    if (typeof window > "u") return;
    const s = (a) => {
      const f = a.target;
      f && (f.tagName === "INPUT" || f.tagName === "TEXTAREA" || f.isContentEditable) || ((a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "z" ? (a.preventDefault(), a.shiftKey ? u.redo() : u.undo()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "y" && (a.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), C.useEffect(() => {
    if (typeof window > "u" || I.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', a = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', f = (x) => {
      if (!x || typeof HTMLElement > "u" || !(x instanceof HTMLElement)) return !1;
      const $ = x.tagName;
      return $ === "INPUT" || $ === "TEXTAREA" || $ === "SELECT" || x.isContentEditable ? !0 : !!x.closest?.('[contenteditable="true"]');
    }, S = (x) => {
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
      const x = O.current ? [O.current, document] : [document];
      for (const $ of x) {
        if ($.querySelector(a))
          return !0;
        try {
          if ($.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, R = (x) => {
      x.key === "Escape" && (x.defaultPrevented || ao || ct || Ht || Vt || W || He || yt || St || f(x.target) || S(x.target) || typeof document < "u" && (f(document.activeElement) || S(document.activeElement)) || y() || (x.preventDefault(), I.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", R, !1), () => window.removeEventListener("keydown", R, !1);
  }, [
    I.expandedZone,
    I.restoreExpandedZone,
    ao,
    ct,
    Ht,
    Vt,
    W,
    He,
    yt,
    St
  ]), C.useEffect(() => {
    if (!co) return;
    const s = T.project.settings.fps, a = Pr(T.project, 15), f = setInterval(() => {
      const S = u.getSnapshot().project.playhead.value, y = S + 2 >= a ? 0 : S + 2;
      u.scrubPlayhead(V(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(f);
  }, [co, T.project.settings.fps, u]);
  const { project: E } = T, Me = ft(E), po = Me?.id === ns?.clipId ? Me?.takes.find((s) => s.id === ns?.takeId) : void 0, hn = Me && po ? { ...Me, mediaRef: po.mediaRef } : Me, ls = E.nodeGraphs.find((s) => s.id === Me?.nodeGraphId) ?? E.nodeGraphs[0] ?? null, dt = E.pendingBotPatches ?? [], ds = async (s) => {
    if (!(ss || !e?.importMediaFiles)) {
      is(!0);
      try {
        const a = await e.importMediaFiles(s);
        if (!a.length || u.getSnapshot().project.id !== E.id) return;
        if (u.importMediaFiles(a)) {
          uo((S) => ({ ...S, ...Object.fromEntries(a.map((y) => [y.filePath, y.playbackUrl])) }));
          const f = ft(u.getSnapshot().project);
          f && u.scrubPlayhead(f.timelineStart), H(`已导入 ${a.length} 个素材。`);
        }
      } catch (a) {
        J(a instanceof Error ? a.message : "无法导入素材。");
      } finally {
        is(!1);
      }
    }
  }, us = (s, a) => {
    const f = s.takeCandidates ?? [];
    u.addFalTakeCandidates(f, a), uo((S) => ({
      ...S,
      ...Object.fromEntries(f.flatMap((y) => {
        const R = s.playbackUrls?.[y.id];
        return R ? [[y.mediaRef.uri, R]] : [];
      }))
    }));
  }, mn = async (s) => {
    if (!lo || !e?.falRunQueue || Qe.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Qe.current = !0;
    try {
      const a = await e.falRunQueue(s);
      return a.ok && u.getSnapshot().project.id === s.projectId && (a.ledgerEntry && u.recordExternalGenerationCost(a.ledgerEntry), us(a, s.durationSec ?? 5)), a;
    } finally {
      Qe.current = !1;
    }
  }, gn = async () => {
    if (Qe.current) return;
    const a = u.getSnapshot().activeExecutionPlan?.steps.some((x) => x.enabledByUser && !x.cacheHit && x.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !lo || !a) {
      const x = await u.executeActivePlanDemo();
      x && H(`离线演示 · ${x.messageZh}`);
      return;
    }
    const f = E.modelPoolConfig ?? Bo, S = xa(f.customFalEndpoints).filter((x) => x.modality === "video" && f.enabledModelIds.includes(x.modelId));
    Qe.current = !0;
    const y = [];
    let R = "";
    try {
      H("正在生成真实候选镜头…");
      const x = await u.executeActivePlanWithFal(async ($, _) => {
        const L = S.find((ye) => ye.modelId === $.providerId) ?? S.find((ye) => ye.category === "text-to-video");
        if (!L)
          return R = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: R } };
        const Z = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), U = _?.params, q = await e.falRunQueue({
          projectId: E.id,
          clipId: $.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || $.labelZh,
          endpointIds: [L.modelId],
          durationSec: Z,
          resolution: "480p",
          confirmedMaxCostUsd: $.estimatedCostUsd,
          startImageUrl: typeof U?.startImageUrl == "string" ? U.startImageUrl : void 0,
          videoUrl: typeof U?.videoUrl == "string" ? U.videoUrl : void 0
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
      if (u.getSnapshot().project.id !== E.id) return;
      for (const $ of y) us($.result, $.durationSec);
      H(R || x?.messageZh || "生成任务未完成。");
    } catch (x) {
      J(x instanceof Error ? x.message : "无法执行生成计划。");
    } finally {
      Qe.current = !1;
    }
  }, je = E.pendingNeedsMeCards ?? [], ps = E.conflictSessions ?? [], hs = E.conflictAuditLog ?? [], ut = C.useMemo(
    () => Rr(
      E.botPresence,
      T.ephemeralBotPresence
    ),
    [E.botPresence, T.ephemeralBotPresence]
  ), fn = E.botActions ?? [];
  C.useEffect(() => (u.setCursorsPaused(qe), () => {
    u.setCursorsPaused(!0);
  }), [u, qe]);
  const [vn, ms] = C.useState(
    () => N ?? Date.now()
  ), ho = N ?? vn;
  C.useEffect(() => {
    if (N !== void 0 || qe || ut.length === 0) return;
    ms(Date.now());
    const s = setInterval(() => {
      ms(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [N, qe, ut]);
  const bn = ut.filter(
    (s) => xr(s, ho)
  ).length, mo = lt?.patch ?? (Oe ? dt.find((s) => s.patchId === Oe) : dt.find((s) => !!s.gradeParams)) ?? null;
  C.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of je)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, je]);
  const go = C.useMemo(() => {
    const s = E.collaborationRoom ?? Ae(
      X,
      D ?? [],
      E.defaultResponderBotId
    );
    return s.messages.length === 0 && D && D.length > 0 ? { ...s, messages: [...D] } : s;
  }, [
    E.collaborationRoom,
    E.defaultResponderBotId,
    X,
    D
  ]), ne = go.defaultResponderBotId ?? E.defaultResponderBotId ?? X.find((s) => s.isDefaultLead)?.botId ?? X[0]?.botId ?? null, yn = X.find((s) => s.botId === ne) ?? null, oe = C.useMemo(
    () => X.filter(Ns),
    [X]
  ), Re = ne ?? oe[0]?.botId ?? null, Xe = Re ? Gi[Re] ?? null : null;
  C.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, a = E.id;
    return Ko(void 0), Xs(async (f) => {
      const S = u.getSnapshot().projectLoadEpoch, y = Ve.current, R = at.current, x = await s({ projectId: a }), $ = () => f() && u.isCurrentProject(a, S) && R === at.current;
      if ($() && !x.stale && !x.error && y === Ve.current) {
        Ve.current = x.bindingSignature, Ko(x.groupTitle);
        const _ = le.current;
        for (const L of x.messages) {
          if (L.senderType !== "bot" || !L.content.trim() || L.turnTrace && L.turnTrace.state !== "done") continue;
          const Z = L.turnTrace ? `msg_orca_${L.turnTrace.turnId}` : L.messageId, U = _.get(Z);
          !U || U.target.botId !== L.senderId || (_.delete(Z), u.updateCollaborationMessageTurnState(Z, "done", {
            recordHistory: !1,
            content: L.messageId === Z ? L.content : `「${U.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(x.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          isCurrent: () => $() && x.bindingSignature === Ve.current
        });
      }
    }, 3e3);
  }, [e, u, E.id, T.projectChatEpoch, Kt]);
  const gs = oe.length > 0;
  C.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !gs))
      return Xs(async (a) => {
        const f = u.getSnapshot().projectLoadEpoch, S = at.current, y = await s({ projectId: E.id });
        a() && !y.stale && S === at.current && u.isCurrentProject(E.id, f) && u.setTeamLiveStatus(y.members);
      }, 2e3);
  }, [e, u, E.id, T.projectChatEpoch, gs, Kt]), C.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, a = le.current;
    let f = !1, S = !1, y, R = 1 / 0;
    const x = () => !f && u.isCurrentChatSession(E.id, T.projectChatEpoch), $ = async (Z, U, q = !1) => {
      if (!x()) return;
      const { turnTag: ye, botName: se } = Z.target, z = U.status === "working";
      if (U.interimText?.trim() && (Z.interimText = U.interimText), U.status === "failed") {
        if (!q && !sc.test(U.error ?? "") && ++Z.failures < 3) return;
        Z.blocked = !0;
      } else
        Z.failures = 0, z && (Z.expiresAt = Math.min(Z.maxWallClockAt, Date.now() + $t));
      const re = U.activitySteps?.length ? U.activitySteps : void 0, te = re?.map((Se) => Se.kind === "tool" && Se.state === "running").lastIndexOf(!0) ?? -1, mt = U.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : te >= 0 ? `正在运行：${re?.[te]?.label}（第 ${te + 1} 步）` : `正在思考下一步…${re?.length ? `（已记录 ${re.length} 步）` : ""}`, So = `msg_orca_${ye}`, Et = {
        recordHistory: !1,
        content: z ? Z.interimText : U.status === "done" ? U.replyText || `「${se}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [Z.interimText, `无法获取「${se}」的回复：${U.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...re ? { activitySteps: re } : {},
          thinkingSummary: z ? mt : void 0,
          agentStatusDetail: U.agentStatusDetail ?? (z ? "thinking" : U.status),
          completedAtMs: z ? void 0 : Date.now()
        },
        toolCalls: U.toolCalls.length ? U.toolCalls.map(({ name: Se, state: Bt }, Io) => ({
          callId: `${ye}_${Io}`,
          toolName: Se,
          argsPreview: "",
          outputSummary: Bt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Bt) ? "failed" : /done|success|complete|finish/i.test(Bt) ? "succeeded" : z ? "running" : "interrupted"
        })) : void 0
      };
      if (U.status === "done") {
        const Se = u.getCollaborationRoom().messages.find((Io) => Io.messageId === So);
        (!Se?.turnTrace || await u.receiveChatActionReply({
          ...Se,
          content: Et.content ?? Se.content,
          turnTrace: { ...Se.turnTrace, ...Et.trace, state: "done", toolCalls: Et.toolCalls ?? Se.turnTrace.toolCalls }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && x() && a.delete(So);
      } else u.updateCollaborationMessageTurnState(So, z ? "working" : "blocked", Et);
    }, _ = (Z) => {
      if (!x() || S || ![...a.values()].some((q) => !q.blocked)) return;
      const U = Date.now() + Z;
      U >= R || (clearTimeout(y), R = U, y = setTimeout(() => {
        R = 1 / 0, L();
      }, Z));
    }, L = async () => {
      if (!(S || !x())) {
        S = !0;
        try {
          const Z = [...a.values()].filter((q) => q.blocked ? !1 : Date.now() < q.expiresAt ? !0 : ($(q, { ...q.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), U = (q) => a.has(`msg_orca_${q.turnTag}`);
          for (let q = 0; q < Z.length && x(); q += 5) {
            const ye = Z.slice(q, q + 5).filter(({ target: z }) => U(z));
            if (!ye.length) continue;
            const se = await s.call(e, { targets: ye.map(({ target: z }) => z) }).catch((z) => ({
              ok: !1,
              error: z instanceof Error ? z.message : String(z)
            }));
            if (!x()) return;
            for (const z of ye) {
              if (!U(z.target)) continue;
              const re = se.ok ? se.replies.find((te) => te.requestId === z.target.requestId && te.botId === z.target.botId) : void 0;
              await $(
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
            if (se.ok && x() && (se.relayStatus && no(se.relayStatus), se.relayedTargets?.length)) {
              const z = Date.now(), re = [];
              for (const te of se.relayedTargets) {
                const mt = `msg_orca_${te.turnTag}`;
                a.has(mt) || (a.set(mt, {
                  target: te,
                  expiresAt: z + $t,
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
              re.length > 0 && (u.appendCollaborationMessages(re, X, !1), _(500));
            }
          }
        } finally {
          S = !1, _(1e3);
        }
      }
    };
    return Rt.current = _, _(500), () => {
      f = !0, clearTimeout(y), Rt.current = () => {
      };
    };
  }, [e, E.id, T.projectChatEpoch, u]);
  const Sn = C.useMemo(
    () => Sa({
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
      activeProjectRevision: E.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: ne,
      linkedStudioBots: oe.map((s) => s.botId),
      permissionMode: E.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: je.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ee,
    E.revision,
    o,
    ne,
    oe,
    E.permissionMode,
    je
  ]);
  const Ye = () => {
    if (e?.discoverStudioBots) {
      Te(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ee
      }).then((s) => {
        Ve.current = s.groupBindingSignature;
        const a = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        $e(s), xt(a), es(s?.probeDurationMs), u.syncDiscoveredStudioBots(a), ge(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Te(!1);
      });
      return;
    }
    bo();
  }, In = (s, a, f) => {
    const y = X.find((R) => R.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: ee,
        action: a,
        attachVideoStudioMcp: f
      }).then((R) => {
        Be(null), Ie(R.ok ? "success" : "error"), ge(R.messageZh), R.ok && Ye();
      });
      return;
    }
    xt(
      (R) => R.map((x) => {
        if (x.botId !== s) return x;
        const $ = a === "bind", _ = $ && (x.signals.hasVideoStudioMcp || !!f);
        return {
          ...x,
          linkState: $ ? _ ? "linked_ready" : "needs_mcp_setup" : x.signals.hasVideoStudioMcp || x.signals.installedOvsSkills.length > 0 || x.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...x.signals,
            hasVideoStudioMcp: _,
            explicitProjectBinding: $
          }
        };
      })
    ), Be(null), Ie("success"), ge(
      a === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, fs = () => {
    const s = X.filter(
      (R) => R.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const a = s.filter((R) => R.linkState !== "unrelated_hidden"), f = s.filter((R) => R.linkState === "unrelated_hidden"), S = (R) => ({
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
    return a.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: xe,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: a.map(S)
    }), f.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: xe,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: f.map(S)
    }), y;
  }, vs = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Zo(!0), ve(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(xe),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, a]) => {
        zt(s), Ho(
          a.length > 0 ? a : fs()
        );
      }).catch((s) => {
        ve(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Zo(!1);
      });
      return;
    }
    P || Ho(fs());
  }, fo = (s) => {
    Ci(s), ve(null), fe(null), Uo(!0), vs();
  }, Cn = (s) => {
    if (ve(null), e?.importOrcaGroupToProject) {
      Ze(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: ee
      }).then((_) => {
        It(_), Qt(_.groupName), Ce("success"), fe(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && u.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), Ye();
      }).catch((_) => {
        ve(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        Ze(!1);
      });
      return;
    }
    const a = Go.find((_) => _.groupId === s.groupId), f = [
      ...a?.members ?? [],
      ...X.filter((_) => _.origin === "orca_real_bot").map((_) => ({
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
    ], S = new Map(f.map((_) => [_.botId, _])), y = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((_) => S.get(_)).filter((_) => !!_) : a?.members ?? [];
    if (y.length === 0) {
      ve("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const R = y.find((_) => _.botId === s.defaultResponderBotId) ?? y[0], x = s.groupName ?? a?.name ?? "Orca 协作群", $ = y.map((_) => _.displayName);
    Qt(x), R && u.setDefaultResponderBotId(R.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((_) => _.botId)
    }), It({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: xe,
      groupName: x,
      linkedBotIds: y.map((_) => _.botId),
      defaultResponderBotId: R?.botId ?? null,
      memberStatuses: y.map((_, L) => ({
        roleKey: `group-member-${L + 1}`,
        requestedName: _.displayName,
        displayName: _.displayName,
        botId: _.botId,
        state: _.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: _.botId === R?.botId,
        hasVideoStudioMcp: _.hasVideoStudioMcp
      })),
      ...xe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: $s(
          x,
          $,
          ee
        )
      } : {},
      messageZh: `已接入团队「${x}」（共 ${y.length} 位成员：${$.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    }), Ce("success"), fe(
      `已接入团队「${x}」（共 ${y.length} 位成员：${$.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    );
  }, bs = async (s) => {
    It(s), zt(s.modeUsed), Qt(s.groupName);
    const a = s.linkedBotIds.length, f = s.memberStatuses.length > 0 && a === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || f) {
      Wt(!1), Ce("success"), fe(
        s.messageZh ?? `团队「${s.groupName}」全部 ${a} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Ye();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await et(S) : !1) ? (Wt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (Ce("info"), fe(
      s.targetHintZh ?? s.messageZh ?? wt
    )) : (Ce("warning"), fe(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (Ce("info"), fe(
      s.targetHintZh ?? s.messageZh ?? wt
    ))) : (Wt(!0), Ce("warning"), fe(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Ye();
  }, kn = (s) => {
    if (ve(null), e?.provisionTeamFromTemplate) {
      Ze(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: ee
      }).then((L) => bs(L)).catch((L) => {
        ve(
          L instanceof Error ? L.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ze(!1);
      });
      return;
    }
    const a = ka(s.templateId);
    if (!a) return;
    const f = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? a.members.filter((L) => s.selectedRoleKeys.includes(L.roleKey)) : a.members, S = s.groupName?.trim() || a.defaultGroupName, y = f.map((L, Z) => {
      const U = s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName;
      return {
        roleKey: L.roleKey,
        requestedName: U,
        displayName: U,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : Z === 0,
        hasVideoStudioMcp: !1
      };
    }), R = f.map((L, Z) => ({
      name: s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName,
      purpose: L.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : Z === 0
    })), x = Pa({
      groupName: S,
      members: R,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), $ = R.map(
      (L) => Ra({
        name: L.name,
        purpose: L.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), _ = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: x,
      targetHintZh: wt,
      offerCommands: $,
      modeUsed: xe,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...xe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: $s(
          S,
          y.map((L) => L.displayName),
          ee
        )
      } : {},
      messageZh: wt
    };
    bs(_);
  }, Pn = (s) => {
    if (ve(null), e?.refreshTemplateProvisioningStatus) {
      Ze(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: ee
      }).then((a) => {
        It(a), zt(a.modeUsed);
        const f = a.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        Ce(f > 0 ? "success" : "info"), fe(
          a.messageZh ?? `已刷新：当前已就绪 ${f} / ${a.memberStatuses.length}。`
        ), a.linkedBotIds.length > 0 && Ye();
      }).catch((a) => {
        ve(
          a instanceof Error ? a.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ze(!1);
      });
      return;
    }
    Ce("info"), fe(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Rn = (s, a) => {
    const f = async (S) => {
      if (!S.ok) {
        Be(S.botPromptText || null), Ie("error"), ge(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        qt(!1), Be(null), Ie("success"), ge(S.messageZh);
        return;
      }
      if (Be(S.botPromptText), !await et(S.botPromptText)) {
        qt(!0), Ie("warning"), ge(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (qt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ie("warning"), ge(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ie("info"), ge(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: a }).then((S) => f(S)).catch((S) => {
        Be(null), Ie("error"), ge(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = Ia({ name: s, purpose: a }), y = Ca(s);
      f({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: y,
        messageZh: y
      });
    } catch (S) {
      Be(null), Ie("error"), ge(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, ys = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: oe.map((f) => f.botId)
    }), xt(
      (f) => f.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const a = X.find((f) => f.botId === s);
    H(
      `已将「${a?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, vo = async (s) => {
    let a = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        a = (await e.continueInOrca({
          projectPath: ee ?? E.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const f = await e.openOrcaApp();
        a = f.ok ? "已打开 Orca 桌面端。" : f.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (f) {
      a = `无法打开 Orca：${f instanceof Error ? f.message : String(f)}`;
    }
    return Oi(a), a;
  }, Ss = (s, a) => {
    if (!oo || wo(s) || a && a.length > 0) return !1;
    const f = [
      ...X,
      ...Ue(ne)
    ].flatMap(
      (S) => [S.botId, S.displayName, S.displayName.replace(/\s+/g, ""), S.alias, S.mentionHandle].filter((y) => !!y).map((y) => y.trim().replace(/^@/, "").toLowerCase())
    );
    return Ta(s, f).length === 0;
  }, Is = j === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", pt = async (s, a) => {
    if (Ss(a.content, a.explicitMentions)) {
      J(Is);
      return;
    }
    const f = le.current, S = () => le.current === f && u.isCurrentChatSession(E.id, T.projectChatEpoch);
    if (!S()) return;
    Wo(({ [s]: R, ...x }) => x);
    let y;
    try {
      const R = E.tracks.flatMap((_) => _.clips), x = a.rotateOnModelChange ?? Fi, $ = await e?.sendRoomMessage?.({
        ...a,
        sourceCarrier: o,
        requireOrca: !0,
        ...ce && !a.environmentId ? { environmentId: ce } : {},
        ...Xe && !x && !a.preferredSessionId && Re ? {
          preferredSessionId: Xe,
          preferredSessionBotId: Re
        } : {},
        ...ke && !a.agentId ? { agentId: ke } : {},
        ...we && !a.modelId ? { modelId: we } : {},
        ...rt && !a.effort ? { effort: rt } : {},
        ...x ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: E.name.slice(0, 256),
          width: E.settings.width,
          height: E.settings.height,
          fps: E.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((_, L) => Math.max(
            _,
            st(L.timelineStart) + st(L.sourceRange.duration)
          ), 0),
          defaultResponderBotId: oo ? void 0 : ne ?? void 0,
          liveProject: E
        }
      });
      if (!S()) return;
      if (x && $?.ok && We(!1), $?.dispatchedTargets?.length) {
        const _ = Date.now();
        Pt((L) => {
          const Z = { ...L };
          for (const U of $.dispatchedTargets)
            U.botId && U.chatId && (Z[U.botId] = U.chatId);
          return Z;
        });
        for (const L of $.dispatchedTargets)
          f.set(`msg_orca_${L.turnTag}`, {
            target: L,
            expiresAt: _ + $t,
            maxWallClockAt: _ + 60 * 6e4,
            failures: 0,
            blocked: !1
          });
        u.appendCollaborationMessages($.dispatchedTargets.map((L) => ({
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
        })), X, !1), Rt.current(500);
      }
      $?.failedTargets?.length ? y = {
        error: $.error || $.messageZh,
        errorCode: $.errorCode,
        recoverableActions: $.recoverableActions,
        botIds: $.failedTargets.map(({ botId: _ }) => _)
      } : !$?.ok || !$.messageId ? y = {
        error: $?.error ?? $?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: $?.errorCode,
        recoverableActions: $?.recoverableActions
      } : $.dispatchedTargets?.length || (y = { messageId: $.messageId });
    } catch (R) {
      y = { error: R instanceof Error ? R.message : String(R), botIds: a.explicitMentions };
    }
    if (y && S()) {
      const R = y;
      Wo((x) => ({ ...x, [s]: R }));
    }
  }, xn = async () => {
    for (const [s] of le.current)
      u.updateCollaborationMessageTurnState(s, "interrupted", {
        recordHistory: !1
      });
    if (le.current.clear(), no(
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
        projectId: E.id,
        ...io?.activeChainId ? { rootUserMessageId: io.activeChainId } : {}
      }).catch(() => {
      });
      s?.relayStatus && no(s.relayStatus);
    }
    H("已停止团队协作，后续接力已取消。");
  }, Cs = C.useRef(/* @__PURE__ */ new Set()), ks = E.name && E.name.trim() && E.name.trim() !== "未命名工程" ? E.name.trim().toLowerCase().slice(0, 48) : "commercial-video", At = async (s) => {
    J(null);
    const a = wo(s.content);
    if (a === "/handoff-orca") {
      await vo();
      return;
    }
    if (Ss(s.content)) {
      J(Is);
      return;
    }
    const f = `${E.id}:${T.projectChatEpoch}`, S = E.tracks.every(($) => $.clips.length === 0), y = go.messages.length > 0;
    let R = s.content;
    if (!Dt(a) && S && !y && !Cs.current.has(f) && (Cs.current.add(f), e?.manageAestheticSim))
      try {
        const $ = await e.manageAestheticSim({
          action: "query",
          scopeTag: ks,
          limit: 5
        });
        if (!u.isCurrentChatSession(E.id, T.projectChatEpoch))
          return;
        if ($.ok && $.rules.length > 0) {
          const _ = Ga($.rules);
          _ && !R.includes("[OVS-Aesthetic-SIM]") && (R = `${_}

${R}`);
        }
      } catch {
      }
    if (!Dt(a) && oe.length > 0) {
      const $ = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: $,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], X, !1), await pt($, { ...s, content: R });
      return;
    }
    const x = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Ue(ne)
    );
    if (!x.ok) {
      J(x.messageZh);
      return;
    }
    Dt(a) && H(x.summaryZh), x.linkedPatchId && Pe(x.linkedPatchId);
  }, bo = () => {
    if (!e?.probeOrcaHost) {
      $e(Ao);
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
  }, Ps = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && bo();
    });
  }, yo = async () => {
    const s = ee ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const a = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return a.ok && a.filePath ? (De(a.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: a.filePath,
        liveSyncPhase: "watching"
      }), Je(`已绑定 Live Sync：${a.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(a.filePath).then((f) => {
        u.setGitHubBinding(f);
      }).catch(() => {
      }), a.filePath) : null;
    }
    return s;
  }, Tn = async () => {
    _t(!0), Le(null);
    try {
      const s = await yo();
      if (!s)
        return Le(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const a = s.split(/[/\\]/).pop() ?? s;
      return Le(
        `已保存到独立工程目录（${a}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Le(Ft(s)), null;
    } finally {
      _t(!1);
    }
  }, Rs = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), De(s.filePath), Je(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((a) => {
        u.setGitHubBinding(a);
      }));
    });
  }, xs = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, ee, s).then((a) => {
      a.ok && a.filePath && (a.filePath !== ee && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: a.filePath, liveSyncPhase: "watching" }), De(a.filePath), Je(`已保存：${a.filePath.split(/[/\\]/).pop()}`));
    });
  }, Mn = (s) => {
    rs(!0), J(null), u.runFourBotDemoPipeline({ templateId: s }).then((a) => {
      const f = (/* @__PURE__ */ new Date()).toISOString(), S = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: pe["director-bot"].displayNameZh,
        content: a.messageZh,
        mentions: [],
        routedToBotIds: [...a.activeBotRoles],
        sourceCarrier: o,
        ...a.patchIds[0] ? { linkedProposalId: a.patchIds[0] } : {},
        createdAtIso: f
      };
      u.appendCollaborationMessages([S], X), H(
        `${a.messageZh}（耗时 ${(a.elapsedMs / 1e3).toFixed(2)}s）`
      ), a.patchIds[0] && Pe(a.patchIds[0]);
    }).finally(() => {
      rs(!1);
    });
  }, _n = (s, a) => {
    _t(!0), Le(null), oc({
      action: s,
      options: a,
      store: u,
      hostAdapter: e,
      boundProjectPath: ee,
      bindProject: yo
    }).then((f) => {
      Le(f.statusMessage);
    }).catch((f) => {
      Le(Ft(f));
    }).finally(() => {
      _t(!1);
    });
  }, Ts = (s) => {
    J(null);
    const a = u.acceptBotPatch(s);
    if (!a.ok) {
      J(a.error ?? "采纳提案失败");
      return;
    }
    Oe === s && Pe(null), H("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, ht = (s, a, f) => {
    if (J(null), a.actionType === "apply_conflict_candidate" && s.conflictId) {
      const S = typeof a.payload?.candidateId == "string" ? a.payload.candidateId : void 0, y = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: S
      });
      y.ok ? (Ne(null), H(
        `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : J(y.messageZh);
      return;
    }
    if (a.actionType === "approve_plan" || a.actionType === "downgrade_local" || a.actionType === "raise_cap" || a.actionType === "cancel") {
      const S = typeof a.payload?.timelineProposalId == "string" ? a.payload.timelineProposalId : null;
      if (S) {
        if (a.actionType === "cancel")
          u.rejectTimelineEditProposal(S), H("已取消本次时间线提案，原镜头保持不变。");
        else if (a.actionType === "approve_plan") {
          const R = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          R.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : J(R.messageZh);
        } else {
          const R = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          R.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : J(R.messageZh);
        }
        return;
      }
      const y = u.getSnapshot().activeExecutionPlan;
      if (y && (!s.planId || y.planId === s.planId)) {
        const R = typeof a.payload?.runCostCapUsd == "number" ? a.payload.runCostCapUsd : void 0, x = u.approveExecutionPlan({
          plan: y,
          action: a.actionType,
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
        gn();
        return;
      }
      if (a.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), H("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), H("已按你的选择处理待决策项。");
    }
  }, Ms = (s, a) => {
    const f = a.trim();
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
    const S = s.options.find((y) => y.recommended) ?? s.options[0];
    S && (ht(s, S), H(`已收到自由回复「${f}」，按推荐路径继续执行。`));
  }, _s = (s) => {
    const a = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!a.ok) {
      J(a.messageZh);
      return;
    }
    J(null), H(
      `已一键撤销合并（耗时 ${a.elapsedMs}ms），原有时间线与 ${a.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, An = async (s, a) => {
    let f = a?.overlayAssets;
    if (s === "local-render" && !f && e?.captureOverlayAssets) {
      const y = u.getSnapshot().project, R = u.exportProvider.createDefaultLocalRenderSpec(y, a?.localRender);
      f = await e.captureOverlayAssets(y, R, {
        outputDir: a?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(s, { ...a, overlayAssets: f });
    const S = u.getSnapshot().lastExportPreview;
    if (e && S) {
      const y = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${S.fileName}.txt` : S.fileName,
        mimeType: S.mimeType,
        ...y ? { bytes: y.encode(S.content) } : {}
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
      const a = document.createElement("textarea");
      a.value = s, a.setAttribute("readonly", ""), a.style.position = "fixed", a.style.top = "-9999px", a.style.left = "-9999px", a.style.opacity = "0", document.body.appendChild(a);
      try {
        if (a.focus(), a.select(), a.setSelectionRange(0, s.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        a.parentNode && a.parentNode.removeChild(a);
      }
    }
    return !1;
  };
  return /* @__PURE__ */ Y.jsxs(
    "div",
    {
      ref: O,
      className: `workbench-root aio-workbench-root ${w.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: I.layoutStyle,
      "data-theme": Q,
      "data-locale": j,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(w.embedBotChat),
      "data-resizing": String(I.isResizing),
      "data-expanded-zone": I.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ Y.jsx(
          Tr,
          {
            projectName: E.name,
            locale: j,
            carrierMode: o,
            linkedGroupLabel: Vo ?? (oe.length > 0 ? `Orca 协作群 · ${oe.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: yn?.displayName ?? null,
            splitCompareOpen: be,
            pluginProposalsOpen: St,
            orcaConnection: E.orcaConnection,
            orcaHostProbe: ue,
            activeBotCount: bn,
            pendingProposalCount: dt.length,
            pendingNeedsMeCount: je.length,
            githubBinding: E.githubBinding,
            orcaPopoverOpen: W,
            githubPopoverOpen: He,
            systemPopoverOpen: yt,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              it(!1), nt(!1), Ee((s) => !s);
            },
            onToggleGitHubPopover: () => {
              it(!1), nt(!1), Gt((s) => !s);
            },
            onToggleSplitCompare: () => de((s) => !s),
            onTogglePluginProposals: () => {
              it(!1), nt((s) => !s);
            },
            onOpenExportModal: () => {
              ts("otio"), ro(!0);
            },
            onToggleLocale: () => K((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              Ee(!1), Gt(!1), nt(!1), it((s) => !s);
            }
          }
        ),
        !w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Ba,
          {
            open: St,
            locale: j,
            pendingPatches: dt,
            pendingNeedsMeCards: je,
            activeExecutionPlan: T.activeExecutionPlan,
            conflictSessions: ps,
            autoApprovePolicy: E.autoApprovePolicy,
            conflictAuditLog: hs,
            rolledBackAuditIds: E.rolledBackAuditIds ?? [],
            activeComparePatchId: be ? mo?.patchId ?? null : null,
            activeCompareCandidateId: be ? lt?.candidateId ?? null : null,
            onClose: () => nt(!1),
            onAcceptPatch: Ts,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), Oe === s && Pe(null);
            },
            onToggleComparePatch: (s) => {
              Ne(null), be && Oe === s ? de(!1) : (Pe(s), de(!0));
            },
            onSelectNeedsMeOption: ht,
            onFreeformNeedsMeReply: Ms,
            onToggleSplitCompareCandidate: (s, a) => {
              be && lt?.candidateId === s ? (de(!1), Ne(null)) : (Pe(null), Ne({ candidateId: s, patch: a }), de(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: _s
          }
        ),
        /* @__PURE__ */ Y.jsx(
          wa,
          {
            open: W,
            locale: j,
            projectName: E.name,
            orcaHostProbe: ue,
            orcaConnection: E.orcaConnection,
            orcaGroupTitle: zo,
            discoveredBots: X,
            boundProjectPath: ee,
            probing: cs,
            onClose: () => Ee(!1),
            onRecheckHost: bo,
            onOpenOrcaApp: vo,
            onImportTeam: () => {
              Ee(!1), fo("import-group");
            },
            onBindAndWatchProject: yo,
            onCopyText: et
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Oa,
          {
            open: He,
            locale: j,
            githubBinding: E.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ee) ? null : ee,
            busy: un,
            statusMessage: pn,
            onClose: () => Gt(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Tn : void 0,
            onRunAction: _n
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Na,
          {
            open: yt,
            locale: j,
            revision: E.revision,
            invariantsValid: T.invariants.valid,
            boundProjectPath: ee,
            diagnostics: cn,
            statusNote: dn,
            onClose: () => it(!1),
            onOpenProjectFile: e?.openProjectFile ? Rs : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                Mt(!1), as(void 0), uo({}), de(!1), H(null), J(null), De(s.orcaConnection?.boundProjectPath ?? null), Je("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                Je(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => xs() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => xs(!0) : void 0,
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
                Mr,
                {
                  canUndoChatActions: (s) => u.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    u.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    u.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, a, f) => {
                    u.confirmChatMedia(
                      s,
                      a,
                      f,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  teamLiveStatus: T.teamLiveStatus,
                  locale: j,
                  demoBusy: nn,
                  demoStatusMessage: an,
                  pendingPatches: dt,
                  takeProposals: T.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: be ? mo?.patchId ?? null : null,
                  activeCompareCandidateId: be ? lt?.candidateId ?? null : null,
                  guardrailMessage: rn,
                  permissionMode: E.permissionMode,
                  budgetGuard: E.budgetGuard,
                  costLedger: E.costLedger,
                  activeExecutionPlan: T.activeExecutionPlan,
                  pendingNeedsMeCards: je,
                  conflictSessions: ps,
                  autoApprovePolicy: E.autoApprovePolicy,
                  conflictAuditLog: hs,
                  rolledBackAuditIds: E.rolledBackAuditIds,
                  roomTitle: Vo,
                  orcaGroupTitle: zo,
                  roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!ue?.runtimeReachable,
                  discoveredBots: X,
                  defaultResponderBotId: ne,
                  roomMessages: go.messages,
                  harnessManifest: Sn,
                  continueInOrcaNote: wi,
                  orcaDispatchFeedback: Jt,
                  projectName: E.name,
                  environments: Ni,
                  activeEnvironmentId: ce,
                  onSelectEnvironment: (s) => {
                    Di(s), ze(null), Ke(null);
                  },
                  installedEngines: Xt,
                  loadingEngines: Li,
                  engineModels: eo,
                  loadingModels: ji,
                  selectedAgentId: ke,
                  selectedModelId: we,
                  selectedEffort: rt,
                  onSelectEngine: (s) => {
                    to(s), ze(null), Ke(null), Xe && We(!0);
                  },
                  onSelectModel: (s, a) => {
                    ze(s), a && Ke(a), Xe && We(!0);
                  },
                  onSelectEffort: (s) => {
                    Ke(s), Xe && We(!0);
                  },
                  memberSessions: Ui,
                  activeSessionId: Xe,
                  loadingSessions: Hi,
                  onOpenSessionsPopover: () => {
                    const s = ne ?? oe[0]?.botId;
                    !s || !e?.listMemberSessions || (Jo(!0), e.listMemberSessions({ environmentId: ce, memberId: s }).then((a) => kt(a)).catch(() => kt([])).finally(() => Jo(!1)));
                  },
                  onSelectSession: (s) => {
                    Re && Pt((a) => ({
                      ...a,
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
                    }).then((a) => {
                      a.ok ? (Pt((f) => ({
                        ...f,
                        [s]: a.session.sessionId
                      })), kt((f) => [a.session, ...f]), We(!1), H(`已为成员开启新对话：${a.session.title}`)) : J(a.error);
                    });
                  },
                  onRenameSession: (s, a) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: ce,
                      sessionId: s,
                      title: a
                    }).then((f) => {
                      f.ok && kt(
                        (S) => S.map((y) => y.sessionId === s ? { ...y, title: f.title } : y)
                      );
                    });
                  },
                  mentionOnlyMode: oo,
                  onToggleMentionOnlyMode: (s) => Zi(s),
                  onSteerNowMessage: (s) => {
                    At({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const a = await e.resolveRuntimeApproval(s);
                    return H(a.messageZh), a;
                  },
                  onRecoverFailedMessage: (s, a) => {
                    const f = Jt[s.messageId], S = f && "error" in f ? f.botIds : void 0;
                    if (a.kind === "cold_launch")
                      Pt((y) => {
                        const R = { ...y };
                        for (const x of S ?? (Re ? [Re] : []))
                          delete R[x];
                        return R;
                      }), pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        rotateOnModelChange: !0
                      });
                    else if (a.kind === "switch_fallback_model") {
                      const y = eo.find((x) => x.modelId !== we) ?? eo[0], R = Xt.find((x) => x.agentId !== ke) ?? Xt[0];
                      y && ze(y.modelId), R && to(R.agentId), pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        agentId: a.agentId ?? R?.agentId,
                        modelId: a.modelId ?? y?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S
                      });
                  },
                  onOpenRoleSoulEditor: (s, a) => {
                    Yo(s ?? ne ?? null), Xo(a ?? "soul"), so(!0);
                  },
                  queuedFollowUps: Wi,
                  nativeFollowUp: oe.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: ys,
                  onOpenManageBotsDrawer: () => Zt(!0),
                  onOpenImportOrcaGroupWizard: () => fo("import-group"),
                  onOpenCreateTeamTemplateWizard: () => fo("create-template"),
                  onContinueInOrca: vo,
                  canRetryOrcaReply: (s) => !!le.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const a = le.current.get(s);
                    if (!a?.blocked) return;
                    a.blocked = !1, a.failures = 0;
                    const f = Date.now();
                    a.expiresAt = f + $t, a.maxWallClockAt = Math.max(a.maxWallClockAt, f + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: a.interimText ?? `正在重新获取「${a.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), Rt.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const a = Jt[s.messageId];
                    a && "error" in a && pt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: a.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: At,
                  onInterruptTurn: (s) => {
                    const a = le.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !a }), H(a ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    qi((a) => [...a, s]), H(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Mn,
                  onSendInstruction: (s) => void At({ content: s }),
                  defaultAestheticScopeTag: ks,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? async ({ videoPath: s, contactSheetPngPath: a }) => !s || !e.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
                    videoPath: s,
                    ...a ? { outputPngPath: a } : {},
                    includePreviewDataUrl: !0
                  })).previewDataUrl : void 0,
                  onSubmitTasteCorrection: async (s) => {
                    let a;
                    return e?.manageAestheticSim && (a = await e.manageAestheticSim({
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
                    }), !a.ok) || await At({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), a;
                  },
                  onDirectExportFromAesthetic: () => {
                    ts("local-render"), ro(!0);
                  },
                  onAcceptPatch: Ts,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), Oe === s && Pe(null);
                  },
                  onToggleComparePatch: (s) => {
                    Ne(null), be && Oe === s ? de(!1) : (Pe(s), de(!0));
                  },
                  onPromoteTakeProposal: (s, a) => {
                    u.promoteTake(s, a);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), H({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, a) => {
                    const f = E.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(f, a);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: a,
                      cycleCostCapUsd: S
                    }), H(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${a.toFixed(2)} / 周期上限 $${S.toFixed(2)}。`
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
                  onFreeformNeedsMeReply: Ms,
                  onToggleSplitCompareCandidate: (s, a) => {
                    be && lt?.candidateId === s ? (de(!1), Ne(null)) : (Pe(null), Ne({ candidateId: s, patch: a }), de(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: _s,
                  shotRoutingPreview: Ji,
                  onOpenModelSettings: () => Tt(!0),
                  virtualGroupRelayStatus: io,
                  onStopTeamCollaboration: () => {
                    xn();
                  },
                  onTriggerShotRoutingPreview: () => {
                    J(null);
                    const s = u.previewShotModelRouting(!0);
                    Xi(s);
                    const a = s.filter(
                      (S) => S.chosenChannel === "local_motion_graphic_ae"
                    ).length, f = s.reduce(
                      (S, y) => S + y.estimatedCostUsd,
                      0
                    );
                    H(
                      `智能选模完成：${a} 个镜头使用本地动效 $0.00，${s.length - a} 个镜头选用已勾选的 fal 模型（预估 $${f.toFixed(2)}）。${s.some((S) => S.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              w.embedBotChat && I.expandedZone === "none" && /* @__PURE__ */ Y.jsx(
                xo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: j === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: I.leftHubWidth,
                  min: I.bounds.leftMin,
                  max: I.bounds.leftMax,
                  onResizeStart: () => I.setIsResizing(!0),
                  onResize: I.setLeftHubWidth,
                  onResizeEnd: () => I.setIsResizing(!1),
                  onReset: I.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ Y.jsx(
                _r,
                {
                  locale: j,
                  embedBotChat: w.embedBotChat,
                  project: E,
                  activeClip: hn,
                  auditioning: !!po,
                  activeGraph: ls,
                  playbackUrls: sn,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ee,
                  luts: E.luts,
                  playhead: E.playhead,
                  isPlaying: co,
                  canUndo: T.canUndo,
                  canRedo: T.canRedo,
                  cursorsHidden: qe,
                  splitCompareOpen: be,
                  splitPositionPct: tn,
                  comparePatch: mo,
                  isExpanded: I.expandedZone === "preview",
                  onToggleExpand: I.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void ds(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Rs : void 0,
                  onGenerateFirstShot: () => {
                    I.restoreExpandedZone(), me(!0), F((s) => s + 1);
                  },
                  onTogglePlay: () => Mt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => en((s) => !s),
                  onToggleSplitCompare: () => de((s) => !s),
                  onChangeSplitPosition: on
                }
              ),
              he && I.expandedZone === "none" && /* @__PURE__ */ Y.jsx(
                xo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: j === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: I.rightDrawerWidth,
                  min: I.bounds.rightMin,
                  max: I.bounds.rightMax,
                  onResizeStart: () => I.setIsResizing(!0),
                  onResize: I.setRightDrawerWidth,
                  onResizeEnd: () => I.setIsResizing(!1),
                  onReset: I.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ Y.jsx(
                $a,
                {
                  generationCard: /* @__PURE__ */ Y.jsx(
                    Ar,
                    {
                      project: E,
                      clip: Me,
                      focusPrompt: Ge,
                      queueAvailable: !!e?.falRunQueue,
                      ready: lo,
                      quote: e?.falQuote,
                      run: mn,
                      adopt: (s) => {
                        const a = u.adoptFalTake(s);
                        return a && Mt(!1), a;
                      },
                      audition: (s, a) => {
                        Mt(!1), as({ clipId: s, takeId: a }), u.selectClip(s);
                        const f = ft(u.getSnapshot().project);
                        f && u.scrubPlayhead(f.timelineStart);
                      },
                      openSettings: () => Tt(!0)
                    }
                  ),
                  locale: j,
                  connectedMemberCount: oe.filter((s) => !s.paused).length,
                  open: he,
                  project: E,
                  activeClip: Me,
                  activeGraph: ls,
                  luts: E.luts,
                  onToggleOpen: () => me((s) => !s),
                  onUpdateColorGrade: (s, a, f) => u.updateColorGrade(s, a, f),
                  onUpdateLut3d: (s, a, f, S) => u.updateLut3d(s, a, f, S),
                  onUpdateAudioMix: (s, a, f) => {
                    const S = E.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: a,
                        attenuationDb: f,
                        bgmTrackIds: S
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, a) => {
                    u.renderAeMotionLayer(s, a);
                  },
                  onSetClipTransition: (s, a, f) => {
                    u.setClipTransition(s, a, f);
                  },
                  onApplyCommercialMotion: (s, a, f) => {
                    u.applyCommercialMotionTemplate(s, a, f);
                  },
                  onClearCommercialMotion: (s) => {
                    u.clearCommercialMotionTemplate(s);
                  },
                  onApplyMotion3D: (s, a) => {
                    u.applyMotion3DScene(s, a);
                  },
                  onClearMotion3D: (s) => {
                    u.clearMotion3DScene(s);
                  },
                  onApplyProgrammaticMotion: (s, a, f) => {
                    u.applyProgrammaticMotionTemplate(s, a, f);
                  },
                  onClearProgrammaticMotion: (s) => {
                    u.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: Ei,
                  onApplyMathExplainer: (s, a) => {
                    u.applyMathExplainerScene(s, a);
                  },
                  onClearMathExplainer: (s) => {
                    u.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, a, f) => {
                    u.upsertSubtitleCue(s, a, f);
                  }
                }
              )
            ]
          }
        ),
        I.expandedZone === "none" && /* @__PURE__ */ Y.jsx(
          xo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: j === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: I.timelineHeight,
            min: I.bounds.timelineMin,
            max: I.bounds.timelineMax,
            onResizeStart: () => I.setIsResizing(!0),
            onResize: I.setTimelineHeight,
            onResizeEnd: () => I.setIsResizing(!1),
            onReset: I.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Er,
          {
            onImportMedia: e?.importMediaFiles ? () => void ds() : void 0,
            importingMedia: ss,
            locale: j,
            project: E,
            tracks: E.tracks,
            playhead: E.playhead,
            selectedClipId: E.selectedClipId ?? null,
            botPresence: ut,
            botActions: fn,
            choreoEnteringTargets: T.choreoEnteringTargets,
            canUndo: T.canUndo,
            canRedo: T.canRedo,
            lastTimelineError: T.lastTimelineError,
            nowMs: ho,
            trackDensity: I.trackDensity,
            onChangeTrackDensity: I.setTrackDensity,
            isExpanded: I.expandedZone === "timeline",
            onToggleExpand: I.toggleExpandTimeline,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, a) => u.splitClipAtFrame(s, a),
            onMoveClip: (s, a, f) => u.moveClip(s, a, f),
            onTrimClip: (s, a, f) => u.trimClip(s, a, f),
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
            onInsertMediaClip: (s, a) => {
              u.insertMediaClip(s, a);
            },
            onUpsertSubtitleCue: (s, a, f) => {
              u.upsertSubtitleCue(s, a, f);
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
          Br,
          {
            presence: ut,
            containerRef: O,
            hidden: qe,
            nowMs: ho
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Da,
          {
            hostAdapter: e,
            project: E,
            open: ao,
            initialFormat: Yi,
            manifests: E.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => ro(!1),
            onPlanExport: An
          }
        ),
        /* @__PURE__ */ Y.jsx(
          La,
          {
            open: ct,
            locale: j,
            modelPoolConfig: E.modelPoolConfig,
            budgetGuard: E.budgetGuard,
            costLedger: E.costLedger,
            cycleSpentUsd: E.cycleSpentUsd,
            onClose: () => Tt(!1),
            onUpdateModelPool: (s) => {
              const a = u.updateModelPoolConfig(s);
              H(
                `已更新模型池配置：共勾选 ${a.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const a = u.updateBudgetGuard(s);
              H(
                `已保存三档额度上限：单次 $${a.runCostCapUsd.toFixed(2)} / 工程 $${a.projectCostCapUsd.toFixed(2)} / 周期 $${a.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: et,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Ps : void 0
          }
        ),
        w.embedBotChat && /* @__PURE__ */ Y.jsx(
          ja,
          {
            open: Ht,
            locale: j,
            discoveredBots: X,
            defaultResponderBotId: ne,
            probeDurationMs: Qi,
            refreshing: cs,
            statusMessage: bi,
            statusTone: yi,
            handoffPromptText: Si,
            autoExpandPrompt: _i,
            onClose: () => Zt(!1),
            onRefresh: Ye,
            onAuthorizeBot: In,
            onSetDefaultLead: ys,
            onProposeNewBot: Rn,
            onCopyPrompt: et,
            onOpenRoleSoulEditor: (s, a) => {
              Zt(!1), Yo(s ?? ne ?? null), Xo(a ?? "soul"), so(!0);
            }
          }
        ),
        w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Fa,
          {
            open: Vi,
            locale: j,
            initialTab: zi,
            bots: X.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: Ki ?? ne,
            environmentId: ce,
            onClose: () => so(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Ua,
          {
            open: Vt,
            initialTab: Ii,
            locale: j,
            provisioningMode: xe,
            existingGroups: Go,
            discoveredBots: X,
            loadingGroups: ki,
            busy: Pi,
            provisioningResult: Kt,
            statusMessage: xi,
            statusTone: Ti,
            errorMessage: Ai,
            autoExpandPrompt: Mi,
            onClose: () => Uo(!1),
            onRefreshGroups: vs,
            onImportGroup: Cn,
            onProvisionTemplate: kn,
            onRefreshTemplateStatus: Pn,
            onCopyGuidedSetup: et,
            onOpenOrcaApp: Ps
          }
        )
      ]
    }
  );
}
const lc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "4611eaff8287f9e44083ac586769f0a9b02ee555",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Ma
});
function dc(m, e) {
  const o = En.createRoot(m);
  return o.render(As.createElement(Ys, e)), {
    rerender(t) {
      o.render(As.createElement(Ys, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  hc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  mc as ActiveStudioSessionPointerSchema,
  ul as AestheticScoreBadge,
  tl as AestheticTasteFeedbackPopover,
  gc as BANNED_TEAM_JARGON_TOKENS,
  pe as BOT_ROLE_DEFAULTS,
  fc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Wn as BotActionEventSchema,
  vc as BotDrivenParameterPatchSchema,
  Kn as BotPresenceStateSchema,
  bc as CLIP_TRANSITION_PRESET_IDS,
  sl as COMMERCIAL_MOTION_TEMPLATES,
  il as COMMERCIAL_MOTION_TEMPLATE_IDS,
  yc as ClipTransitionPresetIdSchema,
  oi as ClipTransitionSchema,
  Sc as CollaborationRoomStateSchema,
  ci as CommercialMotionBaseParamsSchema,
  ri as CommercialMotionTemplateIdSchema,
  Ic as DEFAULT_FAL_MODEL_CATALOG,
  Bo as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Cc as DEFAULT_POSTPROCESSING_STACK,
  Qn as GitHubBindingStateSchema,
  kc as GitHubBotActionRequestSchema,
  Pc as MATH_EXPLAINER_TEMPLATES,
  Rc as MATH_EXPLAINER_TEMPLATE_IDS,
  xc as MIT_GL_TRANSITION_MANIFEST,
  nl as MOTION_3D_PRESETS,
  Tc as MOTION_3D_PRESET_IDS,
  Gn as MathExplainerSceneSchema,
  wn as Motion3DPresetIdSchema,
  ei as Motion3DSceneSchema,
  Br as MultiBotCursorLayer,
  Mc as NeedsMeDecisionCardSchema,
  ya as ORCA_PLUGIN_INSTALL_COMMAND,
  Ma as OVS_CORE_SCHEMA_VERSION,
  _c as OrcaBotServerInfoSchema,
  Ac as OrcaHostProbeResultSchema,
  Ec as OrcaHostProbeResultV2Schema,
  Bc as PRESET_VIDEO_TEAM_TEMPLATES,
  al as PROGRAMMATIC_MOTION_TEMPLATES,
  wc as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Oc as PluginSidebarCockpitStateSchema,
  Nc as PostprocessingStackSchema,
  Zn as ProgrammaticMotionParamsSchema,
  $c as ProgrammaticMotionSceneSchema,
  Hn as ProgrammaticMotionTemplateIdSchema,
  tt as ProjectDocumentSchema,
  Dc as ProposeNewStudioBotResultSchema,
  Lc as StudioBotCapabilityRecordSchema,
  jc as StudioCarrierModeSchema,
  Fc as StudioHostCapabilitiesSchema,
  wt as TEAM_CREATION_HANDOFF_HINT_ZH,
  Uc as TeamProvisioningError,
  Gc as TeamProvisioningResultSchema,
  lc as VENDOR_PROVENANCE,
  pl as VisualTreatmentCard,
  Ys as WorkbenchApp,
  tc as WorkbenchStore,
  zn as applyConfirmedBotPatchToProject,
  ea as applyTimelineEditProposalInProject,
  Hc as assertSafeCliBotRef,
  $s as buildGuidedGroupSetupPayload,
  Zc as buildMultiBotCollabPrompt,
  Ra as buildSanitizedOfferCommand,
  Ia as buildSingleBotCreationPromptZh,
  Ca as buildSingleBotCreationTargetHintZh,
  Pa as buildTeamCreationBotPromptZh,
  Vc as classifyStudioBotLinkState,
  Ue as createBuiltinLocalPerspectiveBots,
  Ae as createDefaultCollaborationRoomState,
  Sa as createDefaultHarnessManifest,
  zc as createDefaultPostprocessingStack,
  Kc as createInitialProject,
  V as createRationalTime,
  ba as createStudioHostCapabilities,
  ae as createTimeRange,
  Vn as fromBridgeV1ApplyBotPatch,
  Wc as fromBridgeV1GitHubSyncAction,
  qc as getMitTransitionManifestEntry,
  sr as getMotion3DPreset,
  vr as getProgrammaticMotionTemplate,
  Xn as inspectTimelineForProject,
  xr as isBotPresenceActive,
  rl as listCommercialMotionTemplates,
  Qc as listMitTransitionPresets,
  cl as listMotion3DPresets,
  ll as listProgrammaticMotionTemplates,
  dc as mountWorkbenchUi,
  Yn as proposeTimelineEditInProject,
  hl as resolveActiveClipTransitionAtPlayhead,
  ml as resolveClipCommercialMotion,
  fa as routeRoomMessage,
  Jc as sanitizeSafeCliBotRef,
  Xc as searchOfflineFalModels,
  na as selectModelForShot,
  Yc as toBridgeV1Snapshot,
  _e as validateProjectInvariants
};
