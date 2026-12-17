/* Bundled offline from IcestoneTech/video-studio-core@8b5932d663bc0c5829cad6fa244ba8fb60a103b5 (@ovs/workbench-ui) */
import { r as I, j as X, c as Tn, R as xs } from "./react-vendor.js";
import { aJ as To, K as wo, h as ie, Y as vt, U as Mn, J as ot, aK as _n, M as Qs, i as Z, aL as Js, aM as Xs, v as Me, aN as _e, u as Ys, x as En, aO as An, createBlankStudioProject as Bn, ProjectDocumentSchema as et, n as wn, o as On, aP as Nn, aQ as Dn, aR as $n, MathExplainerSceneSchema as Ln, e as jn, d as Fn, aS as Un, a3 as ce, ak as Gn, aT as Hn, aU as Zn, aV as Vn, aW as zn, a as Kn, aX as Wn, aY as qn, aZ as Qn, a_ as Jn, ac as Ts, aH as Xn, ag as Yn, a$ as ea, am as Mo, b0 as ta, b1 as oa, a9 as sa, b2 as ia, b3 as Ms, b4 as na, b5 as vo, b6 as aa, b7 as ra, b8 as ca, b9 as la, ae as Fe, ba as je, bb as _s, bc as da, parseOvsActionsFromReply as ua, bd as _o, routeRoomMessage as pa, ah as ha, orcaHistoryFingerprint as Es, be as Nt, bf as ma, ad as As, au as ga, af as fa, bg as va, bh as ba, bi as ya, bj as Sa, bk as Ia, bl as Bs, an as ka, extractRawMentionHandles as Ca, bm as Bt, O as Pa } from "./core-schema.js";
import { bn as lc, bo as dc, bp as uc, BUILTIN_DIRECTOR_SKILL_IDS as pc, bq as hc, br as mc, BuiltinDirectorSkillIdSchema as gc, a0 as fc, bs as vc, bt as bc, aA as yc, bu as Sc, DIRECTOR_SKILLS_CATALOG as Ic, DIRECTOR_SKILLS_UPSTREAM_SOURCE as kc, DirectorSkillCatalogEntrySchema as Cc, DirectorSkillUpstreamSourceSchema as Pc, bv as Rc, MATH_EXPLAINER_TEMPLATES as xc, MATH_EXPLAINER_TEMPLATE_IDS as Tc, D as Mc, bw as _c, bx as Ec, by as Ac, bz as Bc, bA as wc, aI as Oc, bB as Nc, bC as Dc, c as $c, bD as Lc, bE as jc, bF as Fc, bG as Uc, bH as Gc, bI as Hc, bJ as Zc, bK as Vc, av as zc, bL as Kc, bM as Wc, createInitialProject as qc, bN as Qc, getDirectorSkillById as Jc, getDirectorSkillsForRole as Xc, N as Yc, isBuiltinDirectorSkillId as el, bO as tl, matchExplicitDirectorSkillIdInText as ol, bP as sl, az as il, ar as nl } from "./core-schema.js";
import { I as Ra, W as ei, D as wt, d as ws, e as xa, f as Ta, P as Ma, O as _a, G as Ea, S as Aa, g as Ba, E as wa, h as Oa, i as Na, T as Da, j as $a, k as Lt, l as La } from "./workbench-modals.js";
import { A as rl } from "./workbench-modals.js";
import { D as ja, q as Fa, s as Ua, v as Ga, t as Ha, u as Za, w as Va, x as za, y as Ka, A as Wa, B as qa, z as Qa, E as Ja, F as Xa, G as ti, H as jt, I as Eo, J as oi, K as Dt, m as Ya, d as si, f as ii, g as ni, T as tt, L as ai, O as er, Q as Os, R as Ns, S as tr, U as $t, V as Ds, X as $s, Y as Ls, Z as js, _ as or, $ as sr, a0 as ir, a1 as nr, a2 as ar, a3 as rr, a4 as cr, a5 as bo, a6 as lr, a7 as dr, a8 as ur, a9 as pr, n as hr } from "./ovs-engines.js";
import { o as ll, aa as dl, M as ul, P as pl, ab as hl, ac as ml, ad as gl } from "./ovs-engines.js";
import { r as mr, p as gr, b as Ao, g as fr, B as vr, d as yo, c as So, f as gt, e as br, h as yr, i as Sr, m as Ir, j as kr, A as Cr, k as Pr, l as Io, P as Rr, F as xr, n as Tr, M as Mr } from "./workbench-components.js";
import { o as vl, V as bl, q as yl, s as Sl } from "./workbench-components.js";
const Fs = "ovs.webgpu-compositor", Us = "ovs.export-interop", Gs = ja.id, Oo = {
  serializeProjectToOtio: Va,
  validateOtioDocument: Za,
  exportProjectToFcpxml: Ha,
  validateFcpxmlDocument: Ga,
  createDefaultLocalRenderSpec: Ua,
  planFfmpegRender: Fa
}, _r = [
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
function Hs(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = _r.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, r = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : Xa;
  return {
    mode: r,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function Er() {
  return {
    manifest: {
      id: Fs,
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
      const m = Date.now(), e = await gr(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: Fs,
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
      return mr(m);
    }
  };
}
function Ar(m = Oo) {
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
      return Ao(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function Br(m = {}, e = {}) {
  const o = e.exportProvider ?? Oo, t = new za(m);
  return t.register(Er()), t.register(Ar(o)), Ka(t, e.aiProviders), t.register(new Wa(e.aeBridge)), t.register(new qa()), t.register(new Qa()), t.register(Ja()), t;
}
function wr(m, e) {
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
function Zs(m, e) {
  return JSON.stringify([m, e]);
}
function ri(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Vs(m, e, o) {
  const t = [], n = [], i = [], r = /* @__PURE__ */ new Set();
  for (const c of m) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: h, title: p } = c, v = (M) => JSON.stringify([
      M.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? h : void 0,
      p
    ]), g = v(c.filePath);
    if (r.has(g)) continue;
    const C = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in C) {
      i.push(C.error);
      continue;
    }
    const b = v("pending" in C ? C.pending.filePath : C.filePath);
    r.has(b) || ("pending" in C ? n.push(C.pending) : t.push({ ...c, filePath: C.filePath })), r.add(g), r.add(b);
  }
  return { ready: t, pending: n, warnings: i };
}
class Nr {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const r = i.turnTrace?.actionExecution;
      return r && (ri(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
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
function ko(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function zs(m, e, o) {
  return Xs.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function ci(m, e) {
  const o = (c) => wo(c, e), t = (c, l) => {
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
function li(m, e, o) {
  const t = o ? m.tracks.find((n) => n.id === o) : m.tracks.find((n) => n.kind === e);
  if (o && t?.kind !== e) throw new Error("目标轨道不存在或类型不符。");
  return t;
}
function $r(m, e) {
  try {
    if (li(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function Lr(m, { action: e, media: o }, t) {
  const n = m.settings.fps, i = (b) => Z(b, n), r = (b) => Math.round(ot(b) * n), c = (b, M, B = 0) => b ?? (M === void 0 ? B : Math.round(M * n)), l = (b, M) => {
    const B = li(m, b, M);
    if (B) return { track: B, project: m };
    const L = Js.parse({ kind: b, id: `${t}_track`, name: b === "subtitle" ? "S1 字幕" : b });
    return { track: L, project: { ...m, tracks: [...m.tracks, L] } };
  };
  if (e.type === "set_project_meta") {
    const { title: b, width: M = m.settings.width, height: B = m.settings.height, fps: L = n } = e, k = L === n ? m : ci(m, L);
    return { project: { ...k, name: b ?? m.name, settings: { ...k.settings, width: M, height: B, fps: L } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const b = e.type === "add_shot_clip" ? e : void 0, M = b?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = b?.trackKind ?? (M && b ? m.tracks.find((D) => D.id === M)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), L = l(B, M), k = L.track.clips.reduce((D, x) => Math.max(D, r(x.timelineStart) + r(x.sourceRange.duration)), 0), T = o ? Math.floor(o.durationSeconds * n + 1e-6) : c(b?.durationFrames, b?.durationSec, 3 * n), O = ie(i(0), i(Math.max(1, Math.round(T)))), u = vt.parse({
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
      transitionIn: b?.transitionIn ? zs(b.transitionIn, Math.min(0.5, T / n), `${t}_in`) : void 0
    });
    return { project: jt(L.project, L.track.id, u), primary: u };
  }
  if (e.type === "upsert_subtitle") {
    const b = l("subtitle"), M = e.subtitleId ?? `${t}_cue`, B = b.track.clips.find((N) => N.subtitleCues.some((F) => F.id === M)), L = B?.subtitleCues.find((N) => N.id === M), k = c(e.startFrame, e.startSec, r(L ? L.range.startTime : m.playhead)), T = c(e.endFrame, e.endSec, L ? k + r(L.range.duration) : k + Math.round(2 * n));
    if (T <= k) throw new Error("字幕结束时间必须晚于开始时间。");
    const O = Mn.parse({ id: M, text: e.text, range: ie(i(k), i(T - k)), style: e.style ?? L?.style }), u = B ?? b.track.clips.find((N) => N.metadata?.chatSubtitleCarrier === !0), D = u ?? vt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: ie(i(0), i(T)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), x = {
      ...D,
      subtitleCues: [...D.subtitleCues.filter((N) => N.id !== M), O],
      sourceRange: { ...D.sourceRange, duration: i(Math.max(T, r(D.sourceRange.duration))) }
    };
    return { project: ko(b.project, b.track, u ? b.track.clips.map((N) => N.id === D.id ? x : N) : [...b.track.clips, x]), primary: { ...x, timelineStart: i(k) } };
  }
  if (e.type === "update_color_grade") {
    const b = m.nodeGraphs.find((x) => x.nodes.some((N) => N.kind === "color_grade"));
    if (!b) throw new Error("未找到调色节点。");
    const M = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, B = M && fr(m.luts).find((x) => x.id === M || x.title === M), L = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !B && L === void 0) throw new Error("未找到调色预设。");
    const { warmth: k } = e;
    let T = e.temperature;
    T === void 0 && k !== void 0 && (T = Math.abs(k) <= 1 ? k * 100 : k);
    const O = T === void 0 ? L : Math.max(-100, Math.min(100, T)), u = b.nodes.map((x) => {
      if (x.kind === "lut_3d" && B) return { ...x, params: { ...x.params, lutId: B.id } };
      if (x.kind !== "color_grade") return x;
      const { exposure: N = x.params.exposure, contrast: F = x.params.contrast, saturation: V = x.params.saturation } = e, z = O ?? x.params.temperature;
      return { ...x, params: { ...x.params, exposure: N, contrast: F, saturation: V, temperature: z } };
    }), D = B && u.some((x) => x.kind === "lut_3d") && !m.luts.some((x) => x.id === B.id);
    return { project: {
      ...m,
      luts: D ? [...m.luts, B] : m.luts,
      nodeGraphs: m.nodeGraphs.map((x) => x.id === b.id ? { ...b, nodes: u } : x)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), v = m.tracks.find((b) => d ? b.id === d : p ? b.clips.some((M) => M.id === p) : b.kind === "video"), g = p ? v?.clips.find((b) => b.id === p) : v?.clips[h ?? -1];
  if (!v || !g) throw new Error("未找到目标片段。");
  if (v.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: ko(m, v, v.clips.filter((b) => b.id !== g.id)) };
  if (e.type === "split_clip") {
    const b = i(c(e.atFrame, e.atSec, r(m.playhead))), M = Eo(m, g.id, b), B = M.tracks.find((L) => L.id === v.id)?.clips.find((L) => r(L.timelineStart) === b.value);
    return { project: M, primary: B };
  }
  if (e.type === "move_clip") {
    const b = i(c(e.startFrame, e.startSec, r(g.timelineStart)));
    return { project: oi(m, g.id, e.targetTrackId ?? v.id, b), primary: { ...g, timelineStart: b } };
  }
  if (e.type === "trim_clip") {
    const b = r(g.sourceRange.startTime), M = e.inFrame ?? b, B = b + r(g.sourceRange.duration), L = e.outFrame ?? c(e.durationFrames, e.durationSec, B - M) + M;
    if (L <= M) throw new Error("修剪后的片段必须大于零帧。");
    let k = m;
    return L > B && (k = Dt(k, g.id, "out", i(L - B))), M !== b && (k = Dt(k, g.id, "in", i(M - b))), L < B && (k = Dt(k, g.id, "out", i(L - B))), { project: k, primary: k.tracks.find((T) => T.id === v.id)?.clips.find((T) => T.id === g.id) };
  }
  let C;
  if (e.type === "set_transition") {
    const b = Math.min(30, ot(g.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    C = { ...g, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: zs(e.transitionType ?? e.typeName ?? "fade", b, t) };
  } else if (e.type === "apply_motion_3d") {
    const b = _n.parse(e.preset), M = Qs.parse({ ...Ya(b).defaultScene, ...e.params, presetId: b });
    C = { ...g, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const b = si.parse(e.preset), M = ii.parse({ ...ni(b).defaultParams, ...e.params });
    C = { ...g, metadata: { ...g.metadata, commercialMotion: { templateId: b, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: ko(m, v, v.clips.map((b) => b.id === g.id ? C : b)), primary: C };
}
function Ks(m, e, o) {
  let t = m, n;
  const i = [], r = [];
  e.forEach((p, v) => {
    try {
      const g = Lr(t, p, `chat_${To(o).slice(0, 14)}_${v}`);
      if (g.project === t) return;
      t = g.project, n ??= g.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: wo(n.timelineStart, t.settings.fps) }), r.push(p.action.type);
    } catch (g) {
      i.push(`${p.action.type}：${g instanceof Error ? g.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((p) => p.clips.some((v) => v.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((p) => p.clips.some((v) => v.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const c = r.filter((p) => p === "add_shot_clip").length, l = r.filter((p) => p === "upsert_subtitle").length, d = r.includes("update_color_grade"), h = [c ? `+${c} 分镜` : "", l ? `+${l} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: r.length, warnings: i, summaryZh: `已同步时间轴：${h || `${r.length} 项编辑`}` };
}
const ft = (m) => m !== null && typeof m == "object" && !Array.isArray(m), mt = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Co = (m) => ft(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function jr(m, e) {
  const o = ({ revision: t, updatedAt: n, ...i }) => i;
  return !mt(o(m), o(e));
}
function Po(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = ft(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function Bo(m, e, o, t) {
  if (mt(e, m) || mt(e, o)) return o;
  if (mt(o, m)) return e;
  if (t && Co(m) && Co(e) && Co(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return mt(wo(m, o.rate), o) ? e : o;
  if (ft(e) && ft(o) && (m === void 0 || ft(m))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, Bo(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const n = Po(m ?? []), i = Po(e), r = Po(o);
    if (n && i && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...i.keys()])].map((l) => Bo(n.get(l), i.get(l), r.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function Ot(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function di(m, e, o, t = !1) {
  const n = e.collaborationRoom, i = o.collaborationRoom, r = m.collaborationRoom ?? (t ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!r && !c.length && !n?.messages.length) return m;
  const l = new Map(r?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of n?.messages ?? []) {
    const p = d.get(h.messageId), v = h.turnTrace?.actionExecution, g = p?.turnTrace?.actionExecution;
    v && (!g || !t || g.status === "proposed" && v.status !== "proposed" || g.status === "applied" && v.status === "undone") || !p && (t || h.turnTrace) || Ot(h) && !Ot(p) && (!t || !g) ? l.set(h.messageId, h) : p && Ot(p) && !Ot(h) && l.set(h.messageId, p);
  }
  return {
    ...m,
    collaborationRoom: {
      ...r ?? _e(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function ui(m, e) {
  const o = di(e, m, e, !0);
  return Me(o).valid ? o : e;
}
function Fr(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const n = di(Bo(m, e, o, t), e, o), i = t ? ci(n, n.settings.fps) : n;
    if (Me(i).valid) return i;
  } catch {
  }
  return ui(e, o);
}
function No(m, e, o, t) {
  const n = m.tracks.find((r) => r.id === o && r.kind === e) ?? m.tracks.find((r) => r.kind === e);
  if (n) return { project: m, track: n };
  const i = Js.parse({ id: m.tracks.some((r) => r.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function Do(m, e) {
  return m.clips.reduce((o, t) => {
    const n = En(ie(t.timelineStart, t.sourceRange.duration));
    return Ys(n, o) > 0 ? n : o;
  }, Z(0, e));
}
function pi(m, e) {
  return Z(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Ur(m, e) {
  let o = m;
  const t = m.settings.fps;
  let n;
  for (const [i, r] of e.entries()) {
    const c = r.kind === "audio", l = No(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = pi(r.durationSeconds, t), p = ie(Z(0, t), h);
    o = jt(l.project, l.track.id, vt.parse({
      id: d,
      name: r.name,
      timelineStart: Do(l.track, t),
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
function hi(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return pi(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Gr(m, e, o) {
  const t = m.settings.fps, n = No(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const r = `clip_${i.id}`;
  if (n.track.clips.some((l) => l.id === r)) return m;
  const c = m.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return jt(n.project, n.track.id, vt.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Do(n.track, t),
    sourceRange: ie(Z(0, t), hi(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: r })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Hr(m, e) {
  const o = m.tracks.find((C) => C.kind === "take-candidates"), t = o?.clips.find((C) => C.takes.some((b) => b.id === e)), n = t?.takes.find((C) => C.id === e);
  if (!t || !n || !o) return m;
  const { track: i, project: r } = No(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new tt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = m.settings.fps, l = i.clips.find((C) => C.id === t.metadata?.generationTargetClipId), d = hi(n, t.sourceRange.duration.value / c, c), h = ie(
    Z(0, c),
    l && Ys(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? Do(i, c),
    sourceRange: h,
    nodeGraphId: l?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, v = t.takes.filter((C) => C.id !== e), g = {
    ...r,
    selectedClipId: p.id,
    tracks: r.tracks.map((C) => C.id === i.id ? { ...C, clips: l ? C.clips.map((b) => b.id === p.id ? p : b) : [...C.clips, p] } : C.id !== o.id ? C : { ...C, clips: C.clips.flatMap((b) => b.id !== t.id ? [b] : v.length ? [{ ...b, takes: v, mediaRef: v[0].mediaRef }] : []) })
  };
  return ai(g, p.id, e);
}
const Zr = "ovs.ae.v1";
function Vr(m) {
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
function zr(m, e) {
  const o = ei.find(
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
function Kr(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Wr(m) {
  const e = m.audioMixSpec ?? $t(-14), o = m.voiceProfiles?.[0] ?? null;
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
function qr(m) {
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
function Qr(m) {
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
class Jr {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Nr();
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
  aeHostDiagnostics = Ra;
  aeSelectedTemplateId = ei[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Bn(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new An(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Oo, this.connectorRegistry = o.connectorRegistry ?? Br(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new er({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new vr(() => this.emit(!0));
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
    return Hs(this.connectorRegistry);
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
    const t = et.safeParse(e);
    if (!t.success || !Me(t.data).valid) return;
    const n = t.data, i = Fr(this.liveProjectBaseline, o, n), r = Me(i).valid ? i : ui(o, n);
    this.liveProjectBaseline = n;
    const c = yo(o, r);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(r, !0);
  }
  needsLiveProjectSave(e) {
    return jr(e, this.liveProjectBaseline);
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
      invariants: Me(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Hs(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Kr(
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
      audioQc: Wr(e),
      syncQc: qr(e),
      botProposals: Qr(e),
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
    const t = wn.parse(e), n = On.parse(o), i = this.getAuthoritativeProject(), r = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== n.id),
      n
    ], l = Os(r, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? Ns(l, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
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
    const o = tr(e), n = [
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
    const t = $t(e, o), n = this.allocateNextRevision();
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
    const t = Nn.parse(e), n = Dn.parse(o), i = this.getAuthoritativeProject(), r = t.fps, c = Math.max(1, Math.round(r)), l = i.nodeGraphs[0]?.id ?? null, d = So.find(
      (w) => w.id === t.recommendedLutId
    ), h = d && !i.luts.some((w) => w.id === d.id) ? [...i.luts, d] : [...i.luts], p = h.some(
      (w) => w.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, v = i.nodeGraphs.map((w) => ({
      ...w,
      nodes: w.nodes.map(
        (K) => K.kind === "lut_3d" ? { ...K, params: { ...K.params, lutId: p } } : K
      )
    })), g = wt[0], C = /* @__PURE__ */ new Map();
    for (const w of [...g.assets, ...i.assetReferences ?? []])
      C.set(w.id, w);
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
    for (const w of n.targetAssetIds)
      C.has(w) || C.set(w, {
        id: w,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${w})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${w}.png`],
        framingAnchor: "product_hero"
      });
    const M = [...C.values()], B = /* @__PURE__ */ new Map();
    for (const w of i.consistencyLocks ?? [])
      B.set(w.id, w);
    for (const w of n.targetAssetIds) {
      const K = `lock_brand_${w}`;
      B.set(K, {
        id: K,
        assetId: w,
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
    const L = [...B.values()], k = Ds({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), T = [
      ...(i.voiceProfiles ?? []).filter((w) => w.id !== k.id),
      k
    ], O = $t(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let u = 0;
    const D = t.shots.map((w) => {
      const K = Math.max(1, Math.round(w.durationSec * c)), st = {
        id: `clip_rep_${w.shotIndex + 1}`,
        name: `${String(w.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${w.framing} (${w.cameraMotion})`,
        sourceRange: ie(
          Z(0, r),
          Z(K, r)
        ),
        timelineStart: Z(u, r),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${w.shotIndex + 1}.mov`,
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
          framing: w.framing,
          cameraMotion: w.cameraMotion,
          visualSummary: w.visualSummary,
          cutOnBeat: w.cutOnBeat,
          breakdownId: t.id
        }
      };
      return u += K, st;
    }), x = Math.max(
      c,
      u > 0 ? u : Math.round(t.durationSec * c)
    ), N = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), F = [];
    let V = 0;
    for (let w = 0; w < x; w += N)
      F.push({
        id: `beat_rep_${V + 1}`,
        time: Z(w, r),
        strength: V % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(V / 4),
        beatIndex: V % 4,
        isDownbeat: V % 4 === 0
      }), V += 1;
    let z = 0;
    const q = t.shots.map((w) => {
      const K = Math.max(1, Math.round(w.durationSec * c)), Ee = {
        id: `cue_rep_${w.shotIndex + 1}`,
        range: ie(
          Z(z, r),
          Z(K, r)
        ),
        text: w.onScreenText ?? w.voiceoverLine ?? w.visualSummary
      };
      return z += K, Ee;
    }), oe = i.tracks.map((w) => {
      if (w.id === "trk_v1" && D.length > 0)
        return { ...w, clips: D };
      if (w.kind === "audio" && w.clips.length > 0) {
        const K = w.clips[0];
        return {
          ...w,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...K,
              timelineStart: Z(0, r),
              sourceRange: ie(
                Z(0, r),
                Z(x, r)
              ),
              beatMarkers: F
            }
          ]
        };
      }
      return w.kind === "subtitle" && q.length > 0 ? {
        ...w,
        clips: [
          vt.parse({
            ...w.clips[0] ?? {
              id: `clip_captions_${w.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: Z(0, r),
            sourceRange: ie(
              Z(0, r),
              Z(x, r)
            ),
            subtitleCues: q
          })
        ]
      } : w;
    }), fe = Os(M, L, {
      clipId: D[0]?.id
    }), ve = fe.valid ? Ns(fe, { tier: "builtin_baseline" }) : null, Ue = this.allocateNextRevision(), E = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Ue,
      settings: {
        ...i.settings,
        fps: r
      },
      luts: h,
      nodeGraphs: v,
      tracks: oe,
      selectedClipId: D[0]?.id ?? i.selectedClipId,
      playhead: Z(0, r),
      assetReferences: M,
      consistencyLocks: L,
      voiceProfiles: T,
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
      apply: () => E
    }), this.publishedRevision = Ue, this.playhead = E.playhead, this.selectedClipId = E.selectedClipId ?? null, this.lastCompiledReferencePack = ve, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ve,
      shotCount: D.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = wt.find((E) => E.id === e.assetPackId) ?? wt[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", r = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const E of [...t.assets, ...o.assetReferences ?? []])
      c.set(E.id, E);
    const l = /* @__PURE__ */ new Map();
    for (const E of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(E.id, E);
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
    }), v = Ds({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), g = [
      ...(o.voiceProfiles ?? []).filter((E) => E.id !== v.id),
      v
    ], C = $t(n, {
      sampleRateHz: 48e3
    }), b = e.lutId ?? o.luts[0]?.id ?? null, M = b !== null ? So.find((E) => E.id === b) : void 0, B = M && !o.luts.some((E) => E.id === M.id) ? [...o.luts, M] : [...o.luts], L = b !== null && B.some((E) => E.id === b) ? o.nodeGraphs.map((E) => ({
      ...E,
      nodes: E.nodes.map(
        (w) => w.kind === "lut_3d" ? { ...w, params: { ...w.params, lutId: b } } : w
      )
    })) : o.nodeGraphs, k = o.settings.fps, T = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), O = ws(T, r, 48e3), u = $s({
      samples: O,
      sampleRateHz: 48e3,
      fps: k
    }), D = o.tracks.map((E) => {
      if (E.kind !== "audio" || E.locked || E.clips.length === 0)
        return E;
      const w = E.clips[0];
      return {
        ...E,
        clips: [
          {
            ...w,
            beatMarkers: [...u.markers]
          },
          ...E.clips.slice(1)
        ]
      };
    }), x = e.creativeBrief.trim() || o.name;
    let N = {
      ...o,
      luts: B,
      nodeGraphs: L,
      tracks: D,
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
    const F = N.tracks.find((E) => E.kind === "video");
    let V = 0;
    F && !F.locked && F.clips.length > 0 && (V = Ls(N, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k))
    }).cuts.length, N = js(N, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k)),
      tier: p.tier
    }));
    const z = N.tracks.find((E) => E.kind === "subtitle"), q = N.tracks.find((E) => E.kind === "audio");
    if (z && !z.locked && z.clips[0] && q?.clips[0]) {
      const E = x.split(/[.!?。\n]+/).map((K) => K.trim()).filter((K) => K.length > 0), w = or({
        scriptLines: E.length > 0 ? E : [x],
        audioDurationSec: T,
        fps: k,
        videoTrackId: F?.id ?? "trk_v1",
        videoClipId: F?.clips[0]?.id ?? "clip_hook",
        audioTrackId: q.id,
        audioClipId: q.clips[0].id
      });
      w.ok && (N = sr(N, {
        trackId: z.id,
        clipId: z.clips[0].id,
        alignment: w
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
      estimatedBpm: Math.round(u.estimatedBpm || r),
      snappedCuts: V,
      elapsedMs: Number(u.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = ve, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ue = Me(fe);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: ve,
      targetLufs: n,
      voiceProfileId: v.id,
      invariantsValid: Ue.valid,
      message: `Rough-cut ready via ${p.tier} (${u.markers.length} beats, ${V} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((T) => T.kind === "video"), r = o.tracks.filter((T) => T.kind === "audio"), c = r[0], l = r.find((T) => T.locked), d = r.reduce(
      (T, O) => T + O.clips.reduce((u, D) => u + D.beatMarkers.length, 0),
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
    const h = !!c?.clips.some((T) => T.beatMarkers.length > 0);
    let p = o, v = d, g = n, C = 0;
    if (!h || e.redetect) {
      const T = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), O = ws(T, n, 48e3), u = $s({
        samples: O,
        sampleRateHz: 48e3,
        fps: t
      });
      v = u.markers.length, g = Math.round(u.estimatedBpm || n), C = Number(u.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((D) => {
          if (D.kind !== "audio" || D.locked || D.clips.length === 0)
            return D;
          const x = D.clips[0];
          return {
            ...D,
            clips: [
              { ...x, beatMarkers: [...u.markers] },
              ...D.clips.slice(1)
            ]
          };
        })
      };
    }
    const b = p.tracks.find((T) => T.kind === "video");
    let M = 0;
    b && !b.locked && b.clips.length > 0 && (M = Ls(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = js(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), L = {
      ...p,
      revision: B
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${g} BPM beats`,
      apply: () => L
    }), this.publishedRevision = B;
    const k = {
      detectedBeats: v,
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
    const n = wt[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], r = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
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
    const o = wr(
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
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[Gs];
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, r = t.targetTrackId ?? n.tracks.find((v) => v.clips.some((g) => g.id === i))?.id ?? n.tracks.find((v) => v.kind === "video")?.id, l = await new ir({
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
        const C = nr(v, l.batch, {
          takeId: g
        });
        d.push(
          ar({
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
    return rr({
      template: e,
      hostDiscovery: Vr(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? zr(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Gs,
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
    const o = this.getAuthoritativeProject(), t = cr({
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
                aeBridgeSchemaVersion: Zr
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
    const o = Z(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => bo(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => bo(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => bo(o, e, "locked")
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
    return this.runTimelineMutation("添加生成候选", (t) => Gr(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Hr(t, e));
    if (o) {
      const t = gt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Eo(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => Eo(i, e, Z(n, t))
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
        const r = Math.max(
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
          const M = b.timelineStart.value, B = M + b.sourceRange.duration.value;
          return M < c + r && B > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (b) => b.id !== e ? b : {
              ...b,
              clips: b.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > c ? {
                ...M,
                timelineStart: Z(
                  M.timelineStart.value + r,
                  n
                )
              } : M)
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
            Z(r, n)
          ),
          timelineStart: Z(c, n),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: ie(
              Z(0, n),
              Z(r, n)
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
      (n) => Dt(n, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => lr(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => dr(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (n) => ur(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => pr(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = $n.parse(t), r = this.history.current.nodeGraphs.find((d) => d.id === e), c = r?.nodes.find(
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
    const r = t ? Xs.parse(t) : void 0, c = this.allocateNextRevision();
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
    const r = si.parse(o), c = ni(r), l = ii.parse({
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
    const i = Qs.parse(o), r = this.allocateNextRevision();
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
    const i = Ln.parse(o), r = this.allocateNextRevision();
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
    const r = jn.parse(o), c = hr(r), l = Fn.parse({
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
    const d = t !== null && !r.luts.some((p) => p.id === t) ? So.find((p) => p.id === t) : void 0;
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
    return Ao(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, r = br(
      { ...t, revision: n },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = Ao(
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
    const o = this.getAuthoritativeProject(), t = Un(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = ce[c], d = {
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
          (M) => M.patchId !== i.patchId
        ), C = (v.botPresence ?? []).filter(
          (M) => M.botId !== h.botId
        ), b = (v.botActions ?? []).slice(-49);
        return {
          ...v,
          revision: p,
          updatedAt: r,
          pendingBotPatches: [...g, i],
          botPresence: [...C, h],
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
      r = Gn(o, i, {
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
      (c) => Hn.parse(c)
    ), n = o ? Zn.parse(o) : void 0, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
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
    }, i = Vn.parse({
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
    const o = zn.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((C) => C.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", h = [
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
        updatedAtIso: r,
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
        updatedAtIso: r,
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
        updatedAtIso: r,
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
      apply: (C) => ({
        ...C,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: v,
        updatedAt: r,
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
      schemaVersion: Kn,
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
      const C = t.tracks.find((B) => B.id === g.id);
      if (!C) return g;
      const b = new Set(g.clips.map((B) => B.id)), M = C.clips.filter(
        (B) => !b.has(B.id)
      );
      return M.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ...M]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, p = et.parse({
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
    const v = yo(t, p);
    v && this.choreographer.startChoreography(v, void 0, !1), this.syncChoreographerLiveState(p), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Wn(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = qn(o, e);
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
    }, i = Qn(t, {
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
    const o = Jn.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Ts(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = Xn.parse({
      ...o.budgetGuard ?? Yn,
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
    const o = this.getAuthoritativeProject(), t = ea.parse({
      ...o.modelPoolConfig ?? Mo,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Mo;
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
      (i) => ta({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = oa.parse({
      ...o.autoApprovePolicy ?? sa,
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
    const o = this.getAuthoritativeProject(), t = ia(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = et.parse({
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
    const o = this.getAuthoritativeProject(), t = Ms(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, l = Ms(r, {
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
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await na(n, t, {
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
            Ts(p.costLedger)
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
        fingerprintSha256: vo({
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
        fingerprintSha256: vo({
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
        fingerprintSha256: vo({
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
    ), i = n && e.length === 1 ? aa(t, n, e[0], o) : ra(t, e, o), r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
    const o = this.getAuthoritativeProject(), t = ca(o, e);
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
    const o = this.getAuthoritativeProject(), t = la(o, e);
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
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom, i = { ..._e(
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
    const n = e.map((d) => je.parse(d)), i = this.getCollaborationRoom(o), r = {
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
        const p = h.collaborationRoom ?? _e(o, [], h.defaultResponderBotId);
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
    const t = e.flatMap(({ turnTrace: k, ...T }) => {
      const O = T.senderType === "bot" ? "assistant" : T.senderType, u = T.orcaChatId ?? k?.orcaChatId, D = u ? { orcaChatId: u } : {}, x = {
        ...u ? { orcaChatId: u } : {},
        ...k?.orcaChatEnvironment ? { orcaChatEnvironment: k.orcaChatEnvironment } : {}
      };
      if (!!(T.readOnlySideChat || k?.turnId?.startsWith("side_"))) {
        const q = _s(O, T.content)?.content?.trim();
        if (!q) return [];
        const oe = k ? {
          turnId: k.turnId,
          state: k.state,
          toolCalls: k.toolCalls,
          ...x
        } : void 0;
        return [je.parse({
          ...T,
          ...D,
          readOnlySideChat: !0,
          content: q,
          ...oe ? { turnTrace: oe } : {}
        })];
      }
      if (O === "assistant" && o?.proposeActions) {
        const z = _s(O, T.content), q = k?.actionExecution?.pendingActions ?? z?.actions ?? [], oe = k?.actionExecution?.warnings ?? z?.warnings ?? [];
        if (z && (q.length || oe.length)) {
          const ve = {
            batchKey: Zs(T.messageId, T.messageId),
            appliedCount: 0,
            skippedCount: oe.length,
            proposalCount: q.length,
            summaryZh: q.length ? "待确认提案" : "未应用时间轴动作",
            status: q.length ? "proposed" : "skipped",
            warnings: oe,
            pendingActions: q
          };
          return [je.parse({
            ...T,
            ...D,
            roomMessageId: z.roomMessageId ?? T.roomMessageId,
            content: z.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: k?.turnId ?? T.messageId,
              state: k?.state ?? "done",
              toolCalls: k?.toolCalls ?? [],
              ...x,
              actionExecution: ve
            }
          })];
        }
      }
      const F = da(O, T.content);
      if (!F) return [];
      const V = !!(k && (u || k.state === "working"));
      return [je.parse({
        ...T,
        ...D,
        ...F,
        ...V ? { turnTrace: { ...k, ...x } } : {}
      })];
    });
    if (t.length === 0) return;
    const n = ({ senderType: k, senderId: T, content: O, turnTrace: u }) => Es(k, T, u?.actionExecution?.pendingActions?.length ? JSON.stringify([O, u.actionExecution.pendingActions]) : O), i = ({ senderType: k, senderId: T, content: O }) => Es(k, T, O), r = ({ senderType: k, senderId: T, roomMessageId: O }) => O && `${k}:${T}:${O.toLowerCase()}`, c = this.getCollaborationRoom(), l = new Map(c.messages.map((k) => [k.messageId, k])), d = new Set(c.messages.map(({ messageId: k }) => k)), h = new Set(c.messages.map(r)), p = new Set(c.messages.map(n)), v = new Set(c.messages.map(i)), g = new Set(
      c.messages.flatMap((k) => {
        if (k.roomMessageId && !k.readOnlySideChat) return [];
        const T = [n(k)];
        return k.readOnlySideChat && T.push(i(k)), T;
      })
    ), C = /* @__PURE__ */ new Map(), b = t.filter((k) => {
      const T = l.get(k.messageId);
      if (T)
        return (T.turnTrace?.state !== k.turnTrace?.state || T.content !== k.content || T.orcaChatId !== k.orcaChatId) && C.set(k.messageId, k), !1;
      const O = r(k), u = n(k), D = i(k);
      return d.has(k.messageId) || (O ? h.has(O) || g.has(u) || g.has(D) : p.has(u) || k.readOnlySideChat && v.has(D)) ? !1 : (d.add(k.messageId), h.add(O), p.add(u), v.add(D), (!O || k.readOnlySideChat) && (g.add(u), k.readOnlySideChat && g.add(D)), !0);
    }), M = this.getAuthoritativeProject().id, B = this.projectLoadEpoch;
    if (b.length || C.size > 0) {
      const k = this.allocateNextRevision(), T = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((O) => {
        if (O.id !== M) return O;
        const u = O.collaborationRoom ?? _e(
          Fe(O.defaultResponderBotId),
          [],
          O.defaultResponderBotId
        ), x = [...C.size > 0 ? u.messages.map((N) => C.get(N.messageId) ?? N) : u.messages, ...b].map((N) => ({
          message: N,
          timestamp: Date.parse(N.createdAtIso) || 0
        }));
        return x.sort((N, F) => N.timestamp - F.timestamp), {
          ...O,
          revision: k,
          updatedAt: T,
          collaborationRoom: { ...u, messages: x.map(({ message: N }) => N) }
        };
      }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const L = () => this.isCurrentProject(M, B) && (o.isCurrent?.() ?? !0);
    for (const { messageId: k, turnTrace: T, readOnlySideChat: O } of t) {
      if (!L()) break;
      if (O || T?.turnId?.startsWith("side_") || !T?.actionExecution?.pendingActions?.some(({ type: N }) => N === "import_local_media")) continue;
      const u = this.getCollaborationRoom(), D = u.messages.find((N) => N.messageId === k);
      if (!D) continue;
      const x = D.turnTrace?.actionExecution;
      !x?.pendingActions?.some(({ type: N }) => N === "import_local_media") || u.executedActionBatchKeys?.includes(x.batchKey) || await this.applyChatActions(D, x, x.pendingActions, void 0, o.prepareMedia, !0, L);
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: n, actions: i, warnings: r } = ua(e.content);
    if (!i.length && !r.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const c = this.getAuthoritativeProject(), l = Zs(e.turnTrace.turnId, e.messageId);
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
    i && r?.pendingActions && ri(r) && this.chatBatchReceipts.get(n.id, r.batchKey) !== "settled" && await this.applyChatActions(i, r, r.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, n, i, r) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((O) => O.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((O) => O.requestId === o);
    if (!n || !r || !d || !h || !p) return;
    const v = JSON.stringify([c.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(v)) return;
    this.chatBatchesInFlight.add(v);
    const { filePath: g, targetTrack: C, startFrame: b, startSec: M, title: B } = p, L = { type: "import_local_media", filePath: g, targetTrack: C, startFrame: b, startSec: M, title: B }, k = () => this.isCurrentChatSession(c.id, l), T = async (O, u) => {
      const D = u ? await Vs([L], i, h.batchKey) : void 0;
      if (!k()) return;
      const x = D ? h.pendingMediaAuthorizations.filter((V) => V.requestId !== o).concat(D.pending) : h.pendingMediaAuthorizations, N = [...h.pendingActions ?? [], ...D?.ready ?? []], F = N.length + (x?.length ?? 0);
      this.commitChatActions(this.getAuthoritativeProject(), d, {
        ...h,
        pendingMediaAuthorizations: x,
        pendingActions: N,
        proposalCount: F,
        status: F ? "proposed" : "skipped",
        skippedCount: h.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...h.warnings ?? [], O, ...D?.warnings ?? []])]
      });
    };
    try {
      const O = $r(c, p);
      if (O) return await T(O);
      const u = await r({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
      if (!k()) return;
      if (!u.ok) return await T(u.error, u.refresh);
      const D = this.getAuthoritativeProject(), x = Ks(D, [{ action: L, media: u.media }], o), N = Me(x.project);
      if (!x.appliedCount || !N.valid)
        return await T(x.warnings[0] ?? N.issues[0]?.message ?? "无法插入目标轨道。");
      const F = h.pendingMediaAuthorizations.filter((q) => q.requestId !== o), V = (h.pendingActions?.length ?? 0) + F.length;
      let z;
      this.commitChatActions(x.project, d, {
        ...h,
        pendingMediaAuthorizations: F,
        proposalCount: V,
        appliedCount: h.appliedCount + x.appliedCount,
        summaryZh: x.summaryZh,
        status: "applied"
      }, () => {
        const q = n({ requestId: o, authorizeDirectory: t });
        return q.ok ? !0 : (z = q, !1);
      }), z && await T(z.error, z.refresh);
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
      const { ready: p, pending: v, warnings: g } = await Vs(t, i, o.batchKey);
      if (!c()) return !1;
      const { edits: C, warnings: b } = r ? { edits: [], warnings: [] } : await Dr(p, n);
      if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
      const M = this.getAuthoritativeProject(), B = Ks(M, C, o.batchKey), L = r ? p : p.filter((O) => O.type === "propose_ai_generation"), k = [...o.pendingMediaAuthorizations ?? [], ...v], T = L.length + k.length;
      return this.commitChatActions(B.project, e, {
        ...o,
        appliedCount: o.appliedCount + B.appliedCount,
        proposalCount: T,
        pendingActions: L,
        pendingMediaAuthorizations: k,
        skippedCount: o.skippedCount + g.length + b.length + B.warnings.length,
        warnings: [...o.warnings ?? [], ...g, ...b, ...B.warnings],
        summaryZh: B.appliedCount ? B.summaryZh : T ? "待确认提案" : "未应用时间轴动作",
        status: B.appliedCount ? "applied" : T ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(h);
    }
  }
  commitChatActions(e, o, t, n) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const g = Me(e);
      g.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...g.issues.map(({ code: C, message: b }) => `${C}: ${b}`)]
      }, e = i);
    }
    const r = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = (g, C) => {
      if (g.id !== e.id) return g;
      const b = g.collaborationRoom ?? { ...r, messages: [] }, M = { ...o, turnTrace: { ...o.turnTrace, actionExecution: C } };
      return {
        ...g,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...b,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...b.executedActionBatchKeys ?? [], t.batchKey])],
          messages: b.messages.some((B) => B.messageId === o.messageId) ? b.messages.map((B) => B.messageId === o.messageId ? M : B) : [...b.messages, M]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, p = d(i, h), v = et.parse(d(e, t));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(v), this.history.patchSnapshots((g) => d(g, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => v }, p), this.publishedRevision = c, this.selectedClipId = v.selectedClipId ?? null, this.playhead = { ...v.playhead }, t.status === "applied") {
        const g = yo(i, v);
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
    const c = je.parse(r), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (p) => {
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
    ), n = _o(e.content), i = Nt(n), r = i ? _e() : this.getCollaborationRoom(t), c = !i && r.roomMode === "local_builtin_studio", l = pa(r, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${To(`${r.messages.length}:${e.content}:${d}`).slice(0, 10)}`, v = je.parse({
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
      const N = c ? ha : "消息未发送，请通过 Orca 对话连接发送。", F = {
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
    const g = l.routedToBotIds[0], b = t.find((N) => N.botId === g)?.displayName ?? "分镜导演", M = Date.now();
    let B, L = "", k = "ovs.timeline.inspect", T = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const N = this.runDemoCostApprovalScenario();
      k = "ovs_plan_execution", T = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}`, L = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const N = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), F = l.slashCommand === "/grade" ? N || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? N || "副歌重拍再卡紧一点" : N || "优化当前片段节奏与画面表现", V = this.dispatchNaturalLanguageInstruction(F);
      B = V.patch?.patchId, k = V.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", T = V.summaryZh, L = V.summaryZh;
    }
    const O = Math.max(4, Date.now() - M), u = `msg_b_${To(`${p}:${g}:${d}`).slice(0, 10)}`, D = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, x = je.parse({
      messageId: u,
      senderType: "bot",
      senderId: g,
      senderName: b,
      content: l.isOfflineBuiltin ? `本地预览：${L}` : L,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: h,
      ...B ? { linkedProposalId: B } : {},
      turnTrace: {
        turnId: `turn_${u}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${b}」（默认负责人保持不变）${D > 0 ? `，读取 ${D} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${b}」生成本地预览供你确认${D > 0 ? `，已关联 ${D} 个本地文件` : ""}。` : `已路由至默认负责人「${b}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${u}`,
            toolName: k,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: D,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: O,
            status: "succeeded",
            outputSummary: T
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([v, x], t), {
      ok: !0,
      statusCode: 200,
      userMessage: v,
      replyMessage: x,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: L,
      ...B ? { linkedPatchId: B } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return xa(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ta(e, this.getAuthoritativeProject());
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
function Ws(m, e) {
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
async function Xr(m) {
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
const Ro = 10 * 6e4, Yr = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, xo = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: ga,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function qs({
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
  initialExistingGroups: C,
  initialPluginProposalsPopoverOpen: b = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: L,
  initialTheme: k = "dark",
  botClockNowMs: T
} = {}) {
  const O = I.useMemo(
    () => ma(o),
    [o]
  ), u = I.useMemo(
    () => m ?? new Jr(),
    [m]
  ), D = I.useRef(null), [x, N] = I.useState(
    () => u.getSnapshot()
  ), [F, V] = I.useState(t), [z, q] = I.useState(k), [oe, fe] = I.useState(
    r
  ), [ve, Ue] = I.useState(0), E = yr(D, {
    leftHubActive: O.embedBotChat,
    rightDrawerOpen: oe
  }), [w, K] = I.useState(
    c
  ), [Ee, st] = I.useState(
    l
  ), [bt, it] = I.useState(!1), [yt, nt] = I.useState(
    b
  ), [Ft, Ut] = I.useState(
    h
  ), [mi, le] = I.useState(null), [gi, be] = I.useState("info"), [fi, Ae] = I.useState(null), [Gt, $o] = I.useState(
    p
  ), [vi, bi] = I.useState(v), [Pe, Ht] = I.useState(g), [Lo, jo] = I.useState(() => C ?? []), [yi, Fo] = I.useState(!1), [Si, Ge] = I.useState(!1), [Zt, Ii] = I.useState(null), at = I.useRef(0), St = (s) => {
    at.current++, Ii(s);
  }, [ki, de] = I.useState(null), [Ci, ye] = I.useState("info"), [Pi, Vt] = I.useState(!1), [Ri, zt] = I.useState(!1), [xi, ue] = I.useState(null), [Uo, Kt] = I.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [Go, Ho] = I.useState(), He = I.useRef(), [Ti, Mi] = I.useState(
    null
  );
  I.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((a) => {
        !s && a && typeof a.healthy == "boolean" && Mi(a);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [_i, Ei] = I.useState(null), [Wt, Zo] = I.useState({}), [Ai, Bi] = I.useState([]), [ne, wi] = I.useState("local"), [qt, Qt] = I.useState([]), [Oi, Vo] = I.useState(!1), [Jt, It] = I.useState([]), [Ni, zo] = I.useState(!1), [Se, Xt] = I.useState(null), [Be, Ze] = I.useState(null), [rt, Ve] = I.useState(null), [Di, ze] = I.useState(!1), [$i, kt] = I.useState([]), [Li, Ct] = I.useState({}), [ji, Ko] = I.useState(!1), [Yt, Fi] = I.useState(!1), [Ui, eo] = I.useState(!1), [Gi, Wo] = I.useState("soul"), [Hi, qo] = I.useState(null), Ie = I.useRef(/* @__PURE__ */ new Map()), Pt = I.useRef(() => {
  });
  I.useEffect(() => {
    const s = Ie.current;
    return () => {
      s.clear(), Ie.current = /* @__PURE__ */ new Map();
    };
  }, [x.project.id, x.projectChatEpoch, u]);
  const [Zi, Vi] = I.useState([]), [Y, Rt] = I.useState(
    () => B && B.length > 0 ? B : Fe(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [zi, Qo] = I.useState(
    void 0
  ), [to, oo] = I.useState(
    n
  ), [ct, xt] = I.useState(
    i
  ), [Ki, Wi] = I.useState(null), [qi, Jo] = I.useState("otio"), [Ke, Qi] = I.useState(!1), [pe, ae] = I.useState(
    d
  ), [Ji, Xi] = I.useState(50), [we, ke] = I.useState(null), [lt, Oe] = I.useState(null), [so, Tt] = I.useState(!1), [io, Xo] = I.useState(!1), [Yo, es] = I.useState(!1), [Yi, no] = I.useState({}), [ts, os] = I.useState(), We = I.useRef(!1);
  I.useEffect(() => {
    if (ct) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((a) => {
      s && Xo(a);
    }).catch(() => {
      s && Xo(!1);
    }), () => {
      s = !1;
    };
  }, [e, ct]);
  const [en, ss] = I.useState(!1), [tn, G] = I.useState(null), [on, Q] = I.useState(null), [re, Ne] = I.useState(
    M
  ), [is, Re] = I.useState(!1), [ee, De] = I.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [sn, nn] = I.useState(null), [an, qe] = I.useState(null), [rn, Mt] = I.useState(!1), [cn, $e] = I.useState(
    null
  );
  I.useEffect(() => (N(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    N(s);
    const a = s.project.orcaConnection?.boundProjectPath ?? null;
    a && De((f) => f === a ? f : a);
  })), [u]), I.useEffect(() => {
    if (!e) return;
    let s = !0;
    const a = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), f = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && De(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), qe(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), S = e.onThemeChange((y) => {
      q(y);
    });
    return e.discoverStudioBots && !B ? (Re(!0), e.discoverStudioBots({ activeProjectPath: ee }).then((y) => {
      if (!s) return;
      He.current = y.groupBindingSignature;
      const P = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      Ne(y), Rt(P), Qo(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: P.filter(As).map((R) => R.botId)
      }, !1), u.syncDiscoveredStudioBots(P);
    }).catch(() => {
      s && Ne(xo);
    }).finally(() => {
      s && Re(!1);
    })) : e.probeOrcaHost && !M && (Re(!0), e.probeOrcaHost().then((y) => {
      s && (Ne(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      s && Ne(xo);
    }).finally(() => {
      s && Re(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (nn(y), y.boundProjectPath && De(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, a(), f?.(), S();
    };
  }, [e, u, M]), I.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && re?.runtimeReachable && e.listOrchestrationEnvironments().then((a) => {
      s && Array.isArray(a) && Bi(a);
    }).catch(() => {
    }), e.listInstalledAgentEngines && re?.runtimeReachable ? (Vo(!0), e.listInstalledAgentEngines({ environmentId: ne }).then((a) => {
      !s || !Array.isArray(a) || (Qt(a), a.length > 0 && Xt(
        (f) => f && a.some((S) => S.agentId === f) ? f : a.find((S) => S.isDefault)?.agentId ?? a[0].agentId
      ));
    }).catch(() => {
      s && Qt([]);
    }).finally(() => {
      s && Vo(!1);
    })) : re?.runtimeReachable || (Qt([]), It([])), () => {
      s = !1;
    };
  }, [e, re?.runtimeReachable, ne]), I.useEffect(() => {
    if (!e?.listAgentEngineModels || !re?.runtimeReachable || !Se) {
      It([]);
      return;
    }
    let s = !0;
    return zo(!0), e.listAgentEngineModels({
      environmentId: ne,
      agentId: Se
    }).then((a) => {
      if (!s || !Array.isArray(a)) return;
      It(a);
      const f = a.find((S) => S.modelId === Be) ?? a.find((S) => S.isDefault) ?? a[0];
      f ? (Ze(f.modelId), Ve(
        (S) => S && f.efforts.includes(S) ? S : f.defaultEffort ?? f.efforts[0] ?? null
      )) : (Ze(null), Ve(null));
    }).catch(() => {
      s && It([]);
    }).finally(() => {
      s && zo(!1);
    }), () => {
      s = !1;
    };
  }, [e, re?.runtimeReachable, ne, Se]), I.useEffect(() => {
    if (typeof window > "u") return;
    const s = (a) => {
      const f = a.target;
      f && (f.tagName === "INPUT" || f.tagName === "TEXTAREA" || f.isContentEditable) || ((a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "z" ? (a.preventDefault(), a.shiftKey ? u.redo() : u.undo()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "y" && (a.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), I.useEffect(() => {
    if (typeof window > "u" || E.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', a = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', f = (R) => {
      if (!R || typeof HTMLElement > "u" || !(R instanceof HTMLElement)) return !1;
      const $ = R.tagName;
      return $ === "INPUT" || $ === "TEXTAREA" || $ === "SELECT" || R.isContentEditable ? !0 : !!R.closest?.('[contenteditable="true"]');
    }, S = (R) => {
      if (!R || typeof Element > "u" || !(R instanceof Element)) return !1;
      if (R.closest?.(s))
        return !0;
      try {
        if (R.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, y = () => {
      if (typeof document > "u") return !1;
      const R = D.current ? [D.current, document] : [document];
      for (const $ of R) {
        if ($.querySelector(a))
          return !0;
        try {
          if ($.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, P = (R) => {
      R.key === "Escape" && (R.defaultPrevented || to || ct || Ft || Gt || w || Ee || bt || yt || f(R.target) || S(R.target) || typeof document < "u" && (f(document.activeElement) || S(document.activeElement)) || y() || (R.preventDefault(), E.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", P, !1), () => window.removeEventListener("keydown", P, !1);
  }, [
    E.expandedZone,
    E.restoreExpandedZone,
    to,
    ct,
    Ft,
    Gt,
    w,
    Ee,
    bt,
    yt
  ]), I.useEffect(() => {
    if (!so) return;
    const s = x.project.settings.fps, a = Sr(x.project, 15), f = setInterval(() => {
      const S = u.getSnapshot().project.playhead.value, y = S + 2 >= a ? 0 : S + 2;
      u.scrubPlayhead(Z(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(f);
  }, [so, x.project.settings.fps, u]);
  const { project: A } = x, xe = gt(A), ao = xe?.id === ts?.clipId ? xe?.takes.find((s) => s.id === ts?.takeId) : void 0, ln = xe && ao ? { ...xe, mediaRef: ao.mediaRef } : xe, ns = A.nodeGraphs.find((s) => s.id === xe?.nodeGraphId) ?? A.nodeGraphs[0] ?? null, dt = A.pendingBotPatches ?? [], as = async (s) => {
    if (!(Yo || !e?.importMediaFiles)) {
      es(!0);
      try {
        const a = await e.importMediaFiles(s);
        if (!a.length || u.getSnapshot().project.id !== A.id) return;
        if (u.importMediaFiles(a)) {
          no((S) => ({ ...S, ...Object.fromEntries(a.map((y) => [y.filePath, y.playbackUrl])) }));
          const f = gt(u.getSnapshot().project);
          f && u.scrubPlayhead(f.timelineStart), G(`已导入 ${a.length} 个素材。`);
        }
      } catch (a) {
        Q(a instanceof Error ? a.message : "无法导入素材。");
      } finally {
        es(!1);
      }
    }
  }, rs = (s, a) => {
    const f = s.takeCandidates ?? [];
    u.addFalTakeCandidates(f, a), no((S) => ({
      ...S,
      ...Object.fromEntries(f.flatMap((y) => {
        const P = s.playbackUrls?.[y.id];
        return P ? [[y.mediaRef.uri, P]] : [];
      }))
    }));
  }, dn = async (s) => {
    if (!io || !e?.falRunQueue || We.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    We.current = !0;
    try {
      const a = await e.falRunQueue(s);
      return a.ok && u.getSnapshot().project.id === s.projectId && (a.ledgerEntry && u.recordExternalGenerationCost(a.ledgerEntry), rs(a, s.durationSec ?? 5)), a;
    } finally {
      We.current = !1;
    }
  }, un = async () => {
    if (We.current) return;
    const a = u.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !io || !a) {
      const R = await u.executeActivePlanDemo();
      R && G(`离线演示 · ${R.messageZh}`);
      return;
    }
    const f = A.modelPoolConfig ?? Mo, S = ka(f.customFalEndpoints).filter((R) => R.modality === "video" && f.enabledModelIds.includes(R.modelId));
    We.current = !0;
    const y = [];
    let P = "";
    try {
      G("正在生成真实候选镜头…");
      const R = await u.executeActivePlanWithFal(async ($, _) => {
        const j = S.find((he) => he.modelId === $.providerId) ?? S.find((he) => he.category === "text-to-video");
        if (!j)
          return P = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: P } };
        const H = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), U = _?.params, W = await e.falRunQueue({
          projectId: A.id,
          clipId: $.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || $.labelZh,
          endpointIds: [j.modelId],
          durationSec: H,
          resolution: "480p",
          confirmedMaxCostUsd: $.estimatedCostUsd,
          startImageUrl: typeof U?.startImageUrl == "string" ? U.startImageUrl : void 0,
          videoUrl: typeof U?.videoUrl == "string" ? U.videoUrl : void 0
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
      if (u.getSnapshot().project.id !== A.id) return;
      for (const $ of y) rs($.result, $.durationSec);
      G(P || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      Q(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      We.current = !1;
    }
  }, Le = A.pendingNeedsMeCards ?? [], cs = A.conflictSessions ?? [], ls = A.conflictAuditLog ?? [], ut = I.useMemo(
    () => Ir(
      A.botPresence,
      x.ephemeralBotPresence
    ),
    [A.botPresence, x.ephemeralBotPresence]
  ), pn = A.botActions ?? [];
  I.useEffect(() => (u.setCursorsPaused(Ke), () => {
    u.setCursorsPaused(!0);
  }), [u, Ke]);
  const [hn, ds] = I.useState(
    () => T ?? Date.now()
  ), ro = T ?? hn;
  I.useEffect(() => {
    if (T !== void 0 || Ke || ut.length === 0) return;
    ds(Date.now());
    const s = setInterval(() => {
      ds(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [T, Ke, ut]);
  const mn = ut.filter(
    (s) => kr(s, ro)
  ).length, co = lt?.patch ?? (we ? dt.find((s) => s.patchId === we) : dt.find((s) => !!s.gradeParams)) ?? null;
  I.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Le)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Le]);
  const lo = I.useMemo(() => {
    const s = A.collaborationRoom ?? _e(
      Y,
      L ?? [],
      A.defaultResponderBotId
    );
    return s.messages.length === 0 && L && L.length > 0 ? { ...s, messages: [...L] } : s;
  }, [
    A.collaborationRoom,
    A.defaultResponderBotId,
    Y,
    L
  ]), se = lo.defaultResponderBotId ?? A.defaultResponderBotId ?? Y.find((s) => s.isDefaultLead)?.botId ?? Y[0]?.botId ?? null, gn = Y.find((s) => s.botId === se) ?? null, te = I.useMemo(
    () => Y.filter(As),
    [Y]
  ), Ce = se ?? te[0]?.botId ?? null, Qe = Ce ? Li[Ce] ?? null : null;
  I.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, a = A.id;
    return Ho(void 0), Ws(async (f) => {
      const S = u.getSnapshot().projectLoadEpoch, y = He.current, P = at.current, R = await s({ projectId: a }), $ = () => f() && u.isCurrentProject(a, S) && P === at.current;
      if ($() && !R.stale && !R.error && y === He.current) {
        He.current = R.bindingSignature, Ho(R.groupTitle);
        const _ = Ie.current;
        for (const j of R.messages) {
          if (j.senderType !== "bot" || !j.content.trim() || j.turnTrace && j.turnTrace.state !== "done") continue;
          const H = j.turnTrace ? `msg_orca_${j.turnTrace.turnId}` : j.messageId, U = _.get(H);
          !U || U.target.botId !== j.senderId || (_.delete(H), u.updateCollaborationMessageTurnState(H, "done", {
            recordHistory: !1,
            content: j.messageId === H ? j.content : `「${U.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          isCurrent: () => $() && R.bindingSignature === He.current
        });
      }
    }, 3e3);
  }, [e, u, A.id, x.projectChatEpoch, Zt]);
  const us = te.length > 0;
  I.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !us))
      return Ws(async (a) => {
        const f = u.getSnapshot().projectLoadEpoch, S = at.current, y = await s({ projectId: A.id });
        a() && !y.stale && S === at.current && u.isCurrentProject(A.id, f) && u.setTeamLiveStatus(y.members);
      }, 2e3);
  }, [e, u, A.id, x.projectChatEpoch, us, Zt]), I.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, a = Ie.current;
    let f = !1, S = !1, y, P = 1 / 0;
    const R = () => !f && u.isCurrentChatSession(A.id, x.projectChatEpoch), $ = async (H, U, W = !1) => {
      if (!R()) return;
      const { turnTag: he, botName: me } = H.target, J = U.status === "working";
      if (U.interimText?.trim() && (H.interimText = U.interimText), U.status === "failed") {
        if (!W && !Yr.test(U.error ?? "") && ++H.failures < 3) return;
        H.blocked = !0;
      } else
        H.failures = 0, J && (H.expiresAt = Math.min(H.maxWallClockAt, Date.now() + Ro));
      const Te = U.activitySteps?.length ? U.activitySteps : void 0, Ye = Te?.map((ge) => ge.kind === "tool" && ge.state === "running").lastIndexOf(!0) ?? -1, xn = U.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Ye >= 0 ? `正在运行：${Te?.[Ye]?.label}（第 ${Ye + 1} 步）` : `正在思考下一步…${Te?.length ? `（已记录 ${Te.length} 步）` : ""}`, go = `msg_orca_${he}`, Et = {
        recordHistory: !1,
        content: J ? H.interimText : U.status === "done" ? U.replyText || `「${me}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [H.interimText, `无法获取「${me}」的回复：${U.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Te ? { activitySteps: Te } : {},
          thinkingSummary: J ? xn : void 0,
          agentStatusDetail: U.agentStatusDetail ?? (J ? "thinking" : U.status),
          completedAtMs: J ? void 0 : Date.now()
        },
        toolCalls: U.toolCalls.length ? U.toolCalls.map(({ name: ge, state: At }, fo) => ({
          callId: `${he}_${fo}`,
          toolName: ge,
          argsPreview: "",
          outputSummary: At,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(At) ? "failed" : /done|success|complete|finish/i.test(At) ? "succeeded" : J ? "running" : "interrupted"
        })) : void 0
      };
      if (U.status === "done") {
        const ge = u.getCollaborationRoom().messages.find((fo) => fo.messageId === go);
        (!ge?.turnTrace || await u.receiveChatActionReply({
          ...ge,
          content: Et.content ?? ge.content,
          turnTrace: { ...ge.turnTrace, ...Et.trace, state: "done", toolCalls: Et.toolCalls ?? ge.turnTrace.toolCalls }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && a.delete(go);
      } else u.updateCollaborationMessageTurnState(go, J ? "working" : "blocked", Et);
    }, _ = (H) => {
      if (!R() || S || ![...a.values()].some((W) => !W.blocked)) return;
      const U = Date.now() + H;
      U >= P || (clearTimeout(y), P = U, y = setTimeout(() => {
        P = 1 / 0, j();
      }, H));
    }, j = async () => {
      if (!(S || !R())) {
        S = !0;
        try {
          const H = [...a.values()].filter((W) => W.blocked ? !1 : Date.now() < W.expiresAt ? !0 : ($(W, { ...W.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), U = (W) => a.has(`msg_orca_${W.turnTag}`);
          for (let W = 0; W < H.length && R(); W += 5) {
            const he = H.slice(W, W + 5).filter(({ target: J }) => U(J));
            if (!he.length) continue;
            const me = await s.call(e, { targets: he.map(({ target: J }) => J) }).catch((J) => ({
              ok: !1,
              error: J instanceof Error ? J.message : String(J)
            }));
            if (!R()) return;
            for (const J of he) {
              if (!U(J.target)) continue;
              const Te = me.ok ? me.replies.find((Ye) => Ye.requestId === J.target.requestId && Ye.botId === J.target.botId) : void 0;
              await $(
                J,
                Te ?? {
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
          S = !1, _(1e3);
        }
      }
    };
    return Pt.current = _, _(500), () => {
      f = !0, clearTimeout(y), Pt.current = () => {
      };
    };
  }, [e, A.id, x.projectChatEpoch, u]);
  const fn = I.useMemo(
    () => fa({
      roomMode: te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!re?.runtimeReachable,
      linkedBotCount: te.length
    }),
    [te.length, re?.runtimeReachable]
  );
  I.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ee,
      activeProjectRevision: A.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: se,
      linkedStudioBots: te.map((s) => s.botId),
      permissionMode: A.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Le.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ee,
    A.revision,
    o,
    se,
    te,
    A.permissionMode,
    Le
  ]);
  const Je = () => {
    if (e?.discoverStudioBots) {
      Re(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ee
      }).then((s) => {
        He.current = s.groupBindingSignature;
        const a = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Ne(s), Rt(a), Qo(s?.probeDurationMs), u.syncDiscoveredStudioBots(a), le(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Re(!1);
      });
      return;
    }
    ho();
  }, vn = (s, a, f) => {
    const y = Y.find((P) => P.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: ee,
        action: a,
        attachVideoStudioMcp: f
      }).then((P) => {
        Ae(null), be(P.ok ? "success" : "error"), le(P.messageZh), P.ok && Je();
      });
      return;
    }
    Rt(
      (P) => P.map((R) => {
        if (R.botId !== s) return R;
        const $ = a === "bind", _ = $ && (R.signals.hasVideoStudioMcp || !!f);
        return {
          ...R,
          linkState: $ ? _ ? "linked_ready" : "needs_mcp_setup" : R.signals.hasVideoStudioMcp || R.signals.installedOvsSkills.length > 0 || R.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...R.signals,
            hasVideoStudioMcp: _,
            explicitProjectBinding: $
          }
        };
      })
    ), Ae(null), be("success"), le(
      a === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, ps = () => {
    const s = Y.filter(
      (P) => P.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const a = s.filter((P) => P.linkState !== "unrelated_hidden"), f = s.filter((P) => P.linkState === "unrelated_hidden"), S = (P) => ({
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
    return a.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Pe,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: a.map(S)
    }), f.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Pe,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: f.map(S)
    }), y;
  }, hs = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Fo(!0), ue(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Pe),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, a]) => {
        Ht(s), jo(
          a.length > 0 ? a : ps()
        );
      }).catch((s) => {
        ue(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Fo(!1);
      });
      return;
    }
    C || jo(ps());
  }, uo = (s) => {
    bi(s), ue(null), de(null), $o(!0), hs();
  }, bn = (s) => {
    if (ue(null), e?.importOrcaGroupToProject) {
      Ge(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: ee
      }).then((_) => {
        St(_), Kt(_.groupName), ye("success"), de(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && u.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), Je();
      }).catch((_) => {
        ue(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        Ge(!1);
      });
      return;
    }
    const a = Lo.find((_) => _.groupId === s.groupId), f = [
      ...a?.members ?? [],
      ...Y.filter((_) => _.origin === "orca_real_bot").map((_) => ({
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
      ue("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const P = y.find((_) => _.botId === s.defaultResponderBotId) ?? y[0], R = s.groupName ?? a?.name ?? "Orca 协作群", $ = y.map((_) => _.displayName);
    Kt(R), P && u.setDefaultResponderBotId(P.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((_) => _.botId)
    }), St({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Pe,
      groupName: R,
      linkedBotIds: y.map((_) => _.botId),
      defaultResponderBotId: P?.botId ?? null,
      memberStatuses: y.map((_, j) => ({
        roleKey: `group-member-${j + 1}`,
        requestedName: _.displayName,
        displayName: _.displayName,
        botId: _.botId,
        state: _.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: _.botId === P?.botId,
        hasVideoStudioMcp: _.hasVideoStudioMcp
      })),
      ...Pe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Bs(
          R,
          $,
          ee
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${y.length} 位成员：${$.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    }), ye("success"), de(
      `已接入团队「${R}」（共 ${y.length} 位成员：${$.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    );
  }, ms = async (s) => {
    St(s), Ht(s.modeUsed), Kt(s.groupName);
    const a = s.linkedBotIds.length, f = s.memberStatuses.length > 0 && a === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || f) {
      Vt(!1), ye("success"), de(
        s.messageZh ?? `团队「${s.groupName}」全部 ${a} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Je();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await Xe(S) : !1) ? (Vt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ye("info"), de(
      s.targetHintZh ?? s.messageZh ?? Bt
    )) : (ye("warning"), de(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ye("info"), de(
      s.targetHintZh ?? s.messageZh ?? Bt
    ))) : (Vt(!0), ye("warning"), de(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Je();
  }, yn = (s) => {
    if (ue(null), e?.provisionTeamFromTemplate) {
      Ge(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: ee
      }).then((j) => ms(j)).catch((j) => {
        ue(
          j instanceof Error ? j.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ge(!1);
      });
      return;
    }
    const a = ya(s.templateId);
    if (!a) return;
    const f = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? a.members.filter((j) => s.selectedRoleKeys.includes(j.roleKey)) : a.members, S = s.groupName?.trim() || a.defaultGroupName, y = f.map((j, H) => {
      const U = s.memberNameOverrides?.[j.roleKey]?.trim() || j.defaultName;
      return {
        roleKey: j.roleKey,
        requestedName: U,
        displayName: U,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? j.roleKey === s.defaultLeadRoleKey : H === 0,
        hasVideoStudioMcp: !1
      };
    }), P = f.map((j, H) => ({
      name: s.memberNameOverrides?.[j.roleKey]?.trim() || j.defaultName,
      purpose: j.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? j.roleKey === s.defaultLeadRoleKey : H === 0
    })), R = Sa({
      groupName: S,
      members: P,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), $ = P.map(
      (j) => Ia({
        name: j.name,
        purpose: j.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), _ = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: Bt,
      offerCommands: $,
      modeUsed: Pe,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...Pe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Bs(
          S,
          y.map((j) => j.displayName),
          ee
        )
      } : {},
      messageZh: Bt
    };
    ms(_);
  }, Sn = (s) => {
    if (ue(null), e?.refreshTemplateProvisioningStatus) {
      Ge(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: ee
      }).then((a) => {
        St(a), Ht(a.modeUsed);
        const f = a.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        ye(f > 0 ? "success" : "info"), de(
          a.messageZh ?? `已刷新：当前已就绪 ${f} / ${a.memberStatuses.length}。`
        ), a.linkedBotIds.length > 0 && Je();
      }).catch((a) => {
        ue(
          a instanceof Error ? a.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ge(!1);
      });
      return;
    }
    ye("info"), de(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, In = (s, a) => {
    const f = async (S) => {
      if (!S.ok) {
        Ae(S.botPromptText || null), be("error"), le(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        zt(!1), Ae(null), be("success"), le(S.messageZh);
        return;
      }
      if (Ae(S.botPromptText), !await Xe(S.botPromptText)) {
        zt(!0), be("warning"), le(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (zt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        be("warning"), le(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      be("info"), le(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: a }).then((S) => f(S)).catch((S) => {
        Ae(null), be("error"), le(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = va({ name: s, purpose: a }), y = ba(s);
      f({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: y,
        messageZh: y
      });
    } catch (S) {
      Ae(null), be("error"), le(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, gs = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: te.map((f) => f.botId)
    }), Rt(
      (f) => f.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const a = Y.find((f) => f.botId === s);
    G(
      `已将「${a?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, po = async (s) => {
    let a = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        a = (await e.continueInOrca({
          projectPath: ee ?? A.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const f = await e.openOrcaApp();
        a = f.ok ? "已打开 Orca 桌面端。" : f.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (f) {
      a = `无法打开 Orca：${f instanceof Error ? f.message : String(f)}`;
    }
    return Ei(a), a;
  }, fs = (s, a) => {
    if (!Yt || _o(s) || a && a.length > 0) return !1;
    const f = [
      ...Y,
      ...Fe(se)
    ].flatMap(
      (S) => [S.botId, S.displayName, S.displayName.replace(/\s+/g, ""), S.alias, S.mentionHandle].filter((y) => !!y).map((y) => y.trim().replace(/^@/, "").toLowerCase())
    );
    return Ca(s, f).length === 0;
  }, vs = F === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", pt = async (s, a) => {
    if (fs(a.content, a.explicitMentions)) {
      Q(vs);
      return;
    }
    const f = Ie.current, S = () => Ie.current === f && u.isCurrentChatSession(A.id, x.projectChatEpoch);
    if (!S()) return;
    Zo(({ [s]: P, ...R }) => R);
    let y;
    try {
      const P = A.tracks.flatMap((_) => _.clips), R = a.rotateOnModelChange ?? Di, $ = await e?.sendRoomMessage?.({
        ...a,
        sourceCarrier: o,
        requireOrca: !0,
        ...ne && !a.environmentId ? { environmentId: ne } : {},
        ...Qe && !R && !a.preferredSessionId && Ce ? {
          preferredSessionId: Qe,
          preferredSessionBotId: Ce
        } : {},
        ...Se && !a.agentId ? { agentId: Se } : {},
        ...Be && !a.modelId ? { modelId: Be } : {},
        ...rt && !a.effort ? { effort: rt } : {},
        ...R ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: A.name.slice(0, 256),
          width: A.settings.width,
          height: A.settings.height,
          fps: A.settings.fps,
          clipCount: P.length,
          durationSec: P.reduce((_, j) => Math.max(
            _,
            ot(j.timelineStart) + ot(j.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Yt ? void 0 : se ?? void 0,
          liveProject: A
        }
      });
      if (!S()) return;
      if (R && $?.ok && ze(!1), $?.dispatchedTargets?.length) {
        const _ = Date.now();
        Ct((j) => {
          const H = { ...j };
          for (const U of $.dispatchedTargets)
            U.botId && U.chatId && (H[U.botId] = U.chatId);
          return H;
        });
        for (const j of $.dispatchedTargets)
          f.set(`msg_orca_${j.turnTag}`, {
            target: j,
            expiresAt: _ + Ro,
            maxWallClockAt: _ + 60 * 6e4,
            failures: 0,
            blocked: !1
          });
        u.appendCollaborationMessages($.dispatchedTargets.map((j) => ({
          messageId: `msg_orca_${j.turnTag}`,
          senderType: "bot",
          senderId: j.botId,
          senderName: j.botName,
          content: `已发送给「${j.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [j.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: j.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: j.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: j.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), Y, !1), Pt.current(500);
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
    } catch (P) {
      y = { error: P instanceof Error ? P.message : String(P), botIds: a.explicitMentions };
    }
    if (y && S()) {
      const P = y;
      Zo((R) => ({ ...R, [s]: P }));
    }
  }, bs = I.useRef(/* @__PURE__ */ new Set()), ys = A.name && A.name.trim() && A.name.trim() !== "未命名工程" ? A.name.trim().toLowerCase().slice(0, 48) : "commercial-video", _t = async (s) => {
    Q(null);
    const a = _o(s.content);
    if (a === "/handoff-orca") {
      await po();
      return;
    }
    if (fs(s.content)) {
      Q(vs);
      return;
    }
    const f = `${A.id}:${x.projectChatEpoch}`, S = A.tracks.every(($) => $.clips.length === 0), y = lo.messages.length > 0;
    let P = s.content;
    if (!Nt(a) && S && !y && !bs.current.has(f) && (bs.current.add(f), e?.manageAestheticSim))
      try {
        const $ = await e.manageAestheticSim({
          action: "query",
          scopeTag: ys,
          limit: 5
        });
        if (!u.isCurrentChatSession(A.id, x.projectChatEpoch))
          return;
        if ($.ok && $.rules.length > 0) {
          const _ = La($.rules);
          _ && !P.includes("[OVS-Aesthetic-SIM]") && (P = `${_}

${P}`);
        }
      } catch {
      }
    if (!Nt(a) && te.length > 0) {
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
      }], Y, !1), await pt($, { ...s, content: P });
      return;
    }
    const R = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Fe(se)
    );
    if (!R.ok) {
      Q(R.messageZh);
      return;
    }
    Nt(a) && G(R.summaryZh), R.linkedPatchId && ke(R.linkedPatchId);
  }, ho = () => {
    if (!e?.probeOrcaHost) {
      Ne(xo);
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
  }, Ss = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && ho();
    });
  }, mo = async () => {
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
      }), qe(`已绑定 Live Sync：${a.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(a.filePath).then((f) => {
        u.setGitHubBinding(f);
      }).catch(() => {
      }), a.filePath) : null;
    }
    return s;
  }, kn = async () => {
    Mt(!0), $e(null);
    try {
      const s = await mo();
      if (!s)
        return $e(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const a = s.split(/[/\\]/).pop() ?? s;
      return $e(
        `已保存到独立工程目录（${a}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return $e(Lt(s)), null;
    } finally {
      Mt(!1);
    }
  }, Is = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), De(s.filePath), qe(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((a) => {
        u.setGitHubBinding(a);
      }));
    });
  }, ks = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, ee, s).then((a) => {
      a.ok && a.filePath && (a.filePath !== ee && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: a.filePath, liveSyncPhase: "watching" }), De(a.filePath), qe(`已保存：${a.filePath.split(/[/\\]/).pop()}`));
    });
  }, Cn = (s) => {
    ss(!0), Q(null), u.runFourBotDemoPipeline({ templateId: s }).then((a) => {
      const f = (/* @__PURE__ */ new Date()).toISOString(), S = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: ce["director-bot"].displayNameZh,
        content: a.messageZh,
        mentions: [],
        routedToBotIds: [...a.activeBotRoles],
        sourceCarrier: o,
        ...a.patchIds[0] ? { linkedProposalId: a.patchIds[0] } : {},
        createdAtIso: f
      };
      u.appendCollaborationMessages([S], Y), G(
        `${a.messageZh}（耗时 ${(a.elapsedMs / 1e3).toFixed(2)}s）`
      ), a.patchIds[0] && ke(a.patchIds[0]);
    }).finally(() => {
      ss(!1);
    });
  }, Pn = (s, a) => {
    Mt(!0), $e(null), Xr({
      action: s,
      options: a,
      store: u,
      hostAdapter: e,
      boundProjectPath: ee,
      bindProject: mo
    }).then((f) => {
      $e(f.statusMessage);
    }).catch((f) => {
      $e(Lt(f));
    }).finally(() => {
      Mt(!1);
    });
  }, Cs = (s) => {
    Q(null);
    const a = u.acceptBotPatch(s);
    if (!a.ok) {
      Q(a.error ?? "采纳提案失败");
      return;
    }
    we === s && ke(null), G("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, ht = (s, a, f) => {
    if (Q(null), a.actionType === "apply_conflict_candidate" && s.conflictId) {
      const S = typeof a.payload?.candidateId == "string" ? a.payload.candidateId : void 0, y = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: S
      });
      y.ok ? (Oe(null), G(
        `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : Q(y.messageZh);
      return;
    }
    if (a.actionType === "approve_plan" || a.actionType === "downgrade_local" || a.actionType === "raise_cap" || a.actionType === "cancel") {
      const S = typeof a.payload?.timelineProposalId == "string" ? a.payload.timelineProposalId : null;
      if (S) {
        if (a.actionType === "cancel")
          u.rejectTimelineEditProposal(S), G("已取消本次时间线提案，原镜头保持不变。");
        else if (a.actionType === "approve_plan") {
          const P = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          P.ok ? G("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(P.messageZh);
        } else {
          const P = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          P.ok ? G("已应用时间线提案，可随时按 Cmd+Z 撤销。") : Q(P.messageZh);
        }
        return;
      }
      const y = u.getSnapshot().activeExecutionPlan;
      if (y && (!s.planId || y.planId === s.planId)) {
        const P = typeof a.payload?.runCostCapUsd == "number" ? a.payload.runCostCapUsd : void 0, R = u.approveExecutionPlan({
          plan: y,
          action: a.actionType,
          ...f ? { stepOverrides: f } : {},
          ...P !== void 0 ? { raisedRunCostCapUsd: P } : {}
        });
        if (!R.ok) {
          Q(R.messageZh);
          return;
        }
        if (R.cancelled) {
          G(R.messageZh);
          return;
        }
        un();
        return;
      }
      if (a.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), G("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), G("已按你的选择处理待决策项。");
    }
  }, Ps = (s, a) => {
    const f = a.trim();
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
    const S = s.options.find((y) => y.recommended) ?? s.options[0];
    S && (ht(s, S), G(`已收到自由回复「${f}」，按推荐路径继续执行。`));
  }, Rs = (s) => {
    const a = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!a.ok) {
      Q(a.messageZh);
      return;
    }
    Q(null), G(
      `已一键撤销合并（耗时 ${a.elapsedMs}ms），原有时间线与 ${a.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Rn = async (s, a) => {
    let f = a?.overlayAssets;
    if (s === "local-render" && !f && e?.captureOverlayAssets) {
      const y = u.getSnapshot().project, P = u.exportProvider.createDefaultLocalRenderSpec(y, a?.localRender);
      f = await e.captureOverlayAssets(y, P, {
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
  return /* @__PURE__ */ X.jsxs(
    "div",
    {
      ref: D,
      className: `workbench-root aio-workbench-root ${O.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: E.layoutStyle,
      "data-theme": z,
      "data-locale": F,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(O.embedBotChat),
      "data-resizing": String(E.isResizing),
      "data-expanded-zone": E.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ X.jsx(
          Cr,
          {
            projectName: A.name,
            locale: F,
            carrierMode: o,
            linkedGroupLabel: Uo ?? (te.length > 0 ? `Orca 协作群 · ${te.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: gn?.displayName ?? null,
            splitCompareOpen: pe,
            pluginProposalsOpen: yt,
            orcaConnection: A.orcaConnection,
            orcaHostProbe: re,
            activeBotCount: mn,
            pendingProposalCount: dt.length,
            pendingNeedsMeCount: Le.length,
            githubBinding: A.githubBinding,
            orcaPopoverOpen: w,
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
              Jo("otio"), oo(!0);
            },
            onToggleLocale: () => V((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              K(!1), st(!1), nt(!1), it((s) => !s);
            }
          }
        ),
        !O.embedBotChat && /* @__PURE__ */ X.jsx(
          Ma,
          {
            open: yt,
            locale: F,
            pendingPatches: dt,
            pendingNeedsMeCards: Le,
            activeExecutionPlan: x.activeExecutionPlan,
            conflictSessions: cs,
            autoApprovePolicy: A.autoApprovePolicy,
            conflictAuditLog: ls,
            rolledBackAuditIds: A.rolledBackAuditIds ?? [],
            activeComparePatchId: pe ? co?.patchId ?? null : null,
            activeCompareCandidateId: pe ? lt?.candidateId ?? null : null,
            onClose: () => nt(!1),
            onAcceptPatch: Cs,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), we === s && ke(null);
            },
            onToggleComparePatch: (s) => {
              Oe(null), pe && we === s ? ae(!1) : (ke(s), ae(!0));
            },
            onSelectNeedsMeOption: ht,
            onFreeformNeedsMeReply: Ps,
            onToggleSplitCompareCandidate: (s, a) => {
              pe && lt?.candidateId === s ? (ae(!1), Oe(null)) : (ke(null), Oe({ candidateId: s, patch: a }), ae(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Rs
          }
        ),
        /* @__PURE__ */ X.jsx(
          _a,
          {
            open: w,
            locale: F,
            projectName: A.name,
            orcaHostProbe: re,
            orcaConnection: A.orcaConnection,
            orcaGroupTitle: Go,
            discoveredBots: Y,
            boundProjectPath: ee,
            probing: is,
            onClose: () => K(!1),
            onRecheckHost: ho,
            onOpenOrcaApp: po,
            onImportTeam: () => {
              K(!1), uo("import-group");
            },
            onBindAndWatchProject: mo,
            onCopyText: Xe
          }
        ),
        /* @__PURE__ */ X.jsx(
          Ea,
          {
            open: Ee,
            locale: F,
            githubBinding: A.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ee) ? null : ee,
            busy: rn,
            statusMessage: cn,
            onClose: () => st(!1),
            onBindProject: e?.bindAndWatchProjectFile ? kn : void 0,
            onRunAction: Pn
          }
        ),
        /* @__PURE__ */ X.jsx(
          Aa,
          {
            open: bt,
            locale: F,
            revision: A.revision,
            invariantsValid: x.invariants.valid,
            boundProjectPath: ee,
            diagnostics: sn,
            statusNote: an,
            onClose: () => it(!1),
            onOpenProjectFile: e?.openProjectFile ? Is : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                Tt(!1), os(void 0), no({}), ae(!1), G(null), Q(null), De(s.orcaConnection?.boundProjectPath ?? null), qe("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                qe(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => ks() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => ks(!0) : void 0,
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
                Pr,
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
                  teamLiveStatus: x.teamLiveStatus,
                  locale: F,
                  demoBusy: en,
                  demoStatusMessage: tn,
                  pendingPatches: dt,
                  takeProposals: x.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: pe ? co?.patchId ?? null : null,
                  activeCompareCandidateId: pe ? lt?.candidateId ?? null : null,
                  guardrailMessage: on,
                  permissionMode: A.permissionMode,
                  budgetGuard: A.budgetGuard,
                  costLedger: A.costLedger,
                  activeExecutionPlan: x.activeExecutionPlan,
                  pendingNeedsMeCards: Le,
                  conflictSessions: cs,
                  autoApprovePolicy: A.autoApprovePolicy,
                  conflictAuditLog: ls,
                  rolledBackAuditIds: A.rolledBackAuditIds,
                  roomTitle: Uo,
                  orcaGroupTitle: Go,
                  roomMode: te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!re?.runtimeReachable,
                  discoveredBots: Y,
                  defaultResponderBotId: se,
                  roomMessages: lo.messages,
                  harnessManifest: fn,
                  continueInOrcaNote: _i,
                  orcaDispatchFeedback: Wt,
                  projectName: A.name,
                  environments: Ai,
                  activeEnvironmentId: ne,
                  onSelectEnvironment: (s) => {
                    wi(s), Ze(null), Ve(null);
                  },
                  installedEngines: qt,
                  loadingEngines: Oi,
                  engineModels: Jt,
                  loadingModels: Ni,
                  selectedAgentId: Se,
                  selectedModelId: Be,
                  selectedEffort: rt,
                  onSelectEngine: (s) => {
                    Xt(s), Ze(null), Ve(null), Qe && ze(!0);
                  },
                  onSelectModel: (s, a) => {
                    Ze(s), a && Ve(a), Qe && ze(!0);
                  },
                  onSelectEffort: (s) => {
                    Ve(s), Qe && ze(!0);
                  },
                  memberSessions: $i,
                  activeSessionId: Qe,
                  loadingSessions: ji,
                  onOpenSessionsPopover: () => {
                    const s = se ?? te[0]?.botId;
                    !s || !e?.listMemberSessions || (Ko(!0), e.listMemberSessions({ environmentId: ne, memberId: s }).then((a) => kt(a)).catch(() => kt([])).finally(() => Ko(!1)));
                  },
                  onSelectSession: (s) => {
                    Ce && Ct((a) => ({
                      ...a,
                      [Ce]: s
                    })), ze(!1);
                  },
                  onCreateNewSession: () => {
                    const s = Ce;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: ne,
                      memberId: s,
                      ...Se ? { agentId: Se } : {},
                      ...Be ? { modelId: Be } : {},
                      ...rt ? { effort: rt } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((a) => {
                      a.ok ? (Ct((f) => ({
                        ...f,
                        [s]: a.session.sessionId
                      })), kt((f) => [a.session, ...f]), ze(!1), G(`已为成员开启新对话：${a.session.title}`)) : Q(a.error);
                    });
                  },
                  onRenameSession: (s, a) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: ne,
                      sessionId: s,
                      title: a
                    }).then((f) => {
                      f.ok && kt(
                        (S) => S.map((y) => y.sessionId === s ? { ...y, title: f.title } : y)
                      );
                    });
                  },
                  mentionOnlyMode: Yt,
                  onToggleMentionOnlyMode: (s) => Fi(s),
                  onSteerNowMessage: (s) => {
                    _t({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const a = await e.resolveRuntimeApproval(s);
                    return G(a.messageZh), a;
                  },
                  onRecoverFailedMessage: (s, a) => {
                    const f = Wt[s.messageId], S = f && "error" in f ? f.botIds : void 0;
                    if (a.kind === "cold_launch")
                      Ct((y) => {
                        const P = { ...y };
                        for (const R of S ?? (Ce ? [Ce] : []))
                          delete P[R];
                        return P;
                      }), pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        rotateOnModelChange: !0
                      });
                    else if (a.kind === "switch_fallback_model") {
                      const y = Jt.find((R) => R.modelId !== Be) ?? Jt[0], P = qt.find((R) => R.agentId !== Se) ?? qt[0];
                      y && Ze(y.modelId), P && Xt(P.agentId), pt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        agentId: a.agentId ?? P?.agentId,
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
                    qo(s ?? se ?? null), Wo(a ?? "soul"), eo(!0);
                  },
                  queuedFollowUps: Zi,
                  nativeFollowUp: te.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: gs,
                  onOpenManageBotsDrawer: () => Ut(!0),
                  onOpenImportOrcaGroupWizard: () => uo("import-group"),
                  onOpenCreateTeamTemplateWizard: () => uo("create-template"),
                  onContinueInOrca: po,
                  canRetryOrcaReply: (s) => !!Ie.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const a = Ie.current.get(s);
                    if (!a?.blocked) return;
                    a.blocked = !1, a.failures = 0;
                    const f = Date.now();
                    a.expiresAt = f + Ro, a.maxWallClockAt = Math.max(a.maxWallClockAt, f + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: a.interimText ?? `正在重新获取「${a.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), Pt.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const a = Wt[s.messageId];
                    a && "error" in a && pt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: a.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: _t,
                  onInterruptTurn: (s) => {
                    const a = Ie.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !a }), G(a ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Vi((a) => [...a, s]), G(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Cn,
                  onSendInstruction: (s) => void _t({ content: s }),
                  defaultAestheticScopeTag: ys,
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
                    }), !a.ok) || await _t({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), a;
                  },
                  onDirectExportFromAesthetic: () => {
                    Jo("local-render"), oo(!0);
                  },
                  onAcceptPatch: Cs,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), we === s && ke(null);
                  },
                  onToggleComparePatch: (s) => {
                    Oe(null), pe && we === s ? ae(!1) : (ke(s), ae(!0));
                  },
                  onPromoteTakeProposal: (s, a) => {
                    u.promoteTake(s, a);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), G({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, a) => {
                    const f = A.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(f, a);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: a,
                      cycleCostCapUsd: S
                    }), G(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${a.toFixed(2)} / 周期上限 $${S.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    Q(null);
                    const s = u.runDemoCostApprovalScenario();
                    G(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    Q(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    G(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    Q(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && G(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: ht,
                  onFreeformNeedsMeReply: Ps,
                  onToggleSplitCompareCandidate: (s, a) => {
                    pe && lt?.candidateId === s ? (ae(!1), Oe(null)) : (ke(null), Oe({ candidateId: s, patch: a }), ae(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Rs,
                  shotRoutingPreview: Ki,
                  onOpenModelSettings: () => xt(!0),
                  onTriggerShotRoutingPreview: () => {
                    Q(null);
                    const s = u.previewShotModelRouting(!0);
                    Wi(s);
                    const a = s.filter(
                      (S) => S.chosenChannel === "local_motion_graphic_ae"
                    ).length, f = s.reduce(
                      (S, y) => S + y.estimatedCostUsd,
                      0
                    );
                    G(
                      `智能选模完成：${a} 个镜头使用本地动效 $0.00，${s.length - a} 个镜头选用已勾选的 fal 模型（预估 $${f.toFixed(2)}）。${s.some((S) => S.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              O.embedBotChat && E.expandedZone === "none" && /* @__PURE__ */ X.jsx(
                Io,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: F === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: E.leftHubWidth,
                  min: E.bounds.leftMin,
                  max: E.bounds.leftMax,
                  onResizeStart: () => E.setIsResizing(!0),
                  onResize: E.setLeftHubWidth,
                  onResizeEnd: () => E.setIsResizing(!1),
                  onReset: E.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ X.jsx(
                Rr,
                {
                  locale: F,
                  embedBotChat: O.embedBotChat,
                  project: A,
                  activeClip: ln,
                  auditioning: !!ao,
                  activeGraph: ns,
                  playbackUrls: Yi,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ee,
                  luts: A.luts,
                  playhead: A.playhead,
                  isPlaying: so,
                  canUndo: x.canUndo,
                  canRedo: x.canRedo,
                  cursorsHidden: Ke,
                  splitCompareOpen: pe,
                  splitPositionPct: Ji,
                  comparePatch: co,
                  isExpanded: E.expandedZone === "preview",
                  onToggleExpand: E.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void as(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Is : void 0,
                  onGenerateFirstShot: () => {
                    E.restoreExpandedZone(), fe(!0), Ue((s) => s + 1);
                  },
                  onTogglePlay: () => Tt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => Qi((s) => !s),
                  onToggleSplitCompare: () => ae((s) => !s),
                  onChangeSplitPosition: Xi
                }
              ),
              oe && E.expandedZone === "none" && /* @__PURE__ */ X.jsx(
                Io,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: F === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: E.rightDrawerWidth,
                  min: E.bounds.rightMin,
                  max: E.bounds.rightMax,
                  onResizeStart: () => E.setIsResizing(!0),
                  onResize: E.setRightDrawerWidth,
                  onResizeEnd: () => E.setIsResizing(!1),
                  onReset: E.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ X.jsx(
                Ba,
                {
                  generationCard: /* @__PURE__ */ X.jsx(
                    xr,
                    {
                      project: A,
                      clip: xe,
                      focusPrompt: ve,
                      queueAvailable: !!e?.falRunQueue,
                      ready: io,
                      quote: e?.falQuote,
                      run: dn,
                      adopt: (s) => {
                        const a = u.adoptFalTake(s);
                        return a && Tt(!1), a;
                      },
                      audition: (s, a) => {
                        Tt(!1), os({ clipId: s, takeId: a }), u.selectClip(s);
                        const f = gt(u.getSnapshot().project);
                        f && u.scrubPlayhead(f.timelineStart);
                      },
                      openSettings: () => xt(!0)
                    }
                  ),
                  locale: F,
                  connectedMemberCount: te.filter((s) => !s.paused).length,
                  open: oe,
                  project: A,
                  activeClip: xe,
                  activeGraph: ns,
                  luts: A.luts,
                  onToggleOpen: () => fe((s) => !s),
                  onUpdateColorGrade: (s, a, f) => u.updateColorGrade(s, a, f),
                  onUpdateLut3d: (s, a, f, S) => u.updateLut3d(s, a, f, S),
                  onUpdateAudioMix: (s, a, f) => {
                    const S = A.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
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
                  manimProbe: Ti,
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
        E.expandedZone === "none" && /* @__PURE__ */ X.jsx(
          Io,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: F === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: E.timelineHeight,
            min: E.bounds.timelineMin,
            max: E.bounds.timelineMax,
            onResizeStart: () => E.setIsResizing(!0),
            onResize: E.setTimelineHeight,
            onResizeEnd: () => E.setIsResizing(!1),
            onReset: E.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ X.jsx(
          Tr,
          {
            onImportMedia: e?.importMediaFiles ? () => void as() : void 0,
            importingMedia: Yo,
            locale: F,
            project: A,
            tracks: A.tracks,
            playhead: A.playhead,
            selectedClipId: A.selectedClipId ?? null,
            botPresence: ut,
            botActions: pn,
            choreoEnteringTargets: x.choreoEnteringTargets,
            canUndo: x.canUndo,
            canRedo: x.canRedo,
            lastTimelineError: x.lastTimelineError,
            nowMs: ro,
            trackDensity: E.trackDensity,
            onChangeTrackDensity: E.setTrackDensity,
            isExpanded: E.expandedZone === "timeline",
            onToggleExpand: E.toggleExpandTimeline,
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
        /* @__PURE__ */ X.jsx(
          Mr,
          {
            presence: ut,
            containerRef: D,
            hidden: Ke,
            nowMs: ro
          }
        ),
        /* @__PURE__ */ X.jsx(
          wa,
          {
            hostAdapter: e,
            project: A,
            open: to,
            initialFormat: qi,
            manifests: A.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => oo(!1),
            onPlanExport: Rn
          }
        ),
        /* @__PURE__ */ X.jsx(
          Oa,
          {
            open: ct,
            locale: F,
            modelPoolConfig: A.modelPoolConfig,
            budgetGuard: A.budgetGuard,
            costLedger: A.costLedger,
            cycleSpentUsd: A.cycleSpentUsd,
            onClose: () => xt(!1),
            onUpdateModelPool: (s) => {
              const a = u.updateModelPoolConfig(s);
              G(
                `已更新模型池配置：共勾选 ${a.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const a = u.updateBudgetGuard(s);
              G(
                `已保存三档额度上限：单次 $${a.runCostCapUsd.toFixed(2)} / 工程 $${a.projectCostCapUsd.toFixed(2)} / 周期 $${a.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Xe,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Ss : void 0
          }
        ),
        O.embedBotChat && /* @__PURE__ */ X.jsx(
          Na,
          {
            open: Ft,
            locale: F,
            discoveredBots: Y,
            defaultResponderBotId: se,
            probeDurationMs: zi,
            refreshing: is,
            statusMessage: mi,
            statusTone: gi,
            handoffPromptText: fi,
            autoExpandPrompt: Ri,
            onClose: () => Ut(!1),
            onRefresh: Je,
            onAuthorizeBot: vn,
            onSetDefaultLead: gs,
            onProposeNewBot: In,
            onCopyPrompt: Xe,
            onOpenRoleSoulEditor: (s, a) => {
              Ut(!1), qo(s ?? se ?? null), Wo(a ?? "soul"), eo(!0);
            }
          }
        ),
        O.embedBotChat && /* @__PURE__ */ X.jsx(
          Da,
          {
            open: Ui,
            locale: F,
            initialTab: Gi,
            bots: Y.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: Hi ?? se,
            environmentId: ne,
            onClose: () => eo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        O.embedBotChat && /* @__PURE__ */ X.jsx(
          $a,
          {
            open: Gt,
            initialTab: vi,
            locale: F,
            provisioningMode: Pe,
            existingGroups: Lo,
            discoveredBots: Y,
            loadingGroups: yi,
            busy: Si,
            provisioningResult: Zt,
            statusMessage: ki,
            statusTone: Ci,
            errorMessage: xi,
            autoExpandPrompt: Pi,
            onClose: () => $o(!1),
            onRefreshGroups: hs,
            onImportGroup: bn,
            onProvisionTemplate: yn,
            onRefreshTemplateStatus: Sn,
            onCopyGuidedSetup: Xe,
            onOpenOrcaApp: Ss
          }
        )
      ]
    }
  );
}
const nc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "8b5932d663bc0c5829cad6fa244ba8fb60a103b5",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Pa
});
function ac(m, e) {
  const o = Tn.createRoot(m);
  return o.render(xs.createElement(qs, e)), {
    rerender(t) {
      o.render(xs.createElement(qs, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  lc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  dc as ActiveStudioSessionPointerSchema,
  vl as AestheticScoreBadge,
  rl as AestheticTasteFeedbackPopover,
  uc as BANNED_TEAM_JARGON_TOKENS,
  ce as BOT_ROLE_DEFAULTS,
  pc as BUILTIN_DIRECTOR_SKILL_IDS,
  hc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Zn as BotActionEventSchema,
  mc as BotDrivenParameterPatchSchema,
  Hn as BotPresenceStateSchema,
  gc as BuiltinDirectorSkillIdSchema,
  fc as CLIP_TRANSITION_PRESET_IDS,
  ll as COMMERCIAL_MOTION_TEMPLATES,
  dl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  vc as ClipTransitionPresetIdSchema,
  Xs as ClipTransitionSchema,
  bc as CollaborationRoomStateSchema,
  ii as CommercialMotionBaseParamsSchema,
  si as CommercialMotionTemplateIdSchema,
  yc as DEFAULT_FAL_MODEL_CATALOG,
  Mo as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Sc as DEFAULT_POSTPROCESSING_STACK,
  Ic as DIRECTOR_SKILLS_CATALOG,
  kc as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Cc as DirectorSkillCatalogEntrySchema,
  Pc as DirectorSkillUpstreamSourceSchema,
  zn as GitHubBindingStateSchema,
  Rc as GitHubBotActionRequestSchema,
  xc as MATH_EXPLAINER_TEMPLATES,
  Tc as MATH_EXPLAINER_TEMPLATE_IDS,
  Mc as MIT_GL_TRANSITION_MANIFEST,
  ul as MOTION_3D_PRESETS,
  _c as MOTION_3D_PRESET_IDS,
  Ln as MathExplainerSceneSchema,
  _n as Motion3DPresetIdSchema,
  Qs as Motion3DSceneSchema,
  Mr as MultiBotCursorLayer,
  Ec as NeedsMeDecisionCardSchema,
  ga as ORCA_PLUGIN_INSTALL_COMMAND,
  Pa as OVS_CORE_SCHEMA_VERSION,
  Ac as OrcaBotServerInfoSchema,
  Bc as OrcaHostProbeResultSchema,
  wc as OrcaHostProbeResultV2Schema,
  Oc as PRESET_VIDEO_TEAM_TEMPLATES,
  pl as PROGRAMMATIC_MOTION_TEMPLATES,
  Nc as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Dc as PluginSidebarCockpitStateSchema,
  $c as PostprocessingStackSchema,
  Fn as ProgrammaticMotionParamsSchema,
  Lc as ProgrammaticMotionSceneSchema,
  jn as ProgrammaticMotionTemplateIdSchema,
  et as ProjectDocumentSchema,
  jc as ProposeNewStudioBotResultSchema,
  Fc as StudioBotCapabilityRecordSchema,
  Uc as StudioCarrierModeSchema,
  Gc as StudioHostCapabilitiesSchema,
  Bt as TEAM_CREATION_HANDOFF_HINT_ZH,
  Hc as TeamProvisioningError,
  Zc as TeamProvisioningResultSchema,
  nc as VENDOR_PROVENANCE,
  bl as VisualTreatmentCard,
  qs as WorkbenchApp,
  Jr as WorkbenchStore,
  Gn as applyConfirmedBotPatchToProject,
  Qn as applyTimelineEditProposalInProject,
  Vc as assertSafeCliBotRef,
  Bs as buildGuidedGroupSetupPayload,
  zc as buildMultiBotCollabPrompt,
  Ia as buildSanitizedOfferCommand,
  va as buildSingleBotCreationPromptZh,
  ba as buildSingleBotCreationTargetHintZh,
  Sa as buildTeamCreationBotPromptZh,
  Kc as classifyStudioBotLinkState,
  Fe as createBuiltinLocalPerspectiveBots,
  _e as createDefaultCollaborationRoomState,
  fa as createDefaultHarnessManifest,
  Wc as createDefaultPostprocessingStack,
  qc as createInitialProject,
  Z as createRationalTime,
  ma as createStudioHostCapabilities,
  ie as createTimeRange,
  Un as fromBridgeV1ApplyBotPatch,
  Qc as fromBridgeV1GitHubSyncAction,
  Jc as getDirectorSkillById,
  Xc as getDirectorSkillsForRole,
  Yc as getMitTransitionManifestEntry,
  Ya as getMotion3DPreset,
  hr as getProgrammaticMotionTemplate,
  Wn as inspectTimelineForProject,
  kr as isBotPresenceActive,
  el as isBuiltinDirectorSkillId,
  hl as listCommercialMotionTemplates,
  tl as listMitTransitionPresets,
  ml as listMotion3DPresets,
  gl as listProgrammaticMotionTemplates,
  ol as matchExplicitDirectorSkillIdInText,
  ac as mountWorkbenchUi,
  qn as proposeTimelineEditInProject,
  yl as resolveActiveClipTransitionAtPlayhead,
  Sl as resolveClipCommercialMotion,
  pa as routeRoomMessage,
  sl as sanitizeSafeCliBotRef,
  il as searchOfflineFalModels,
  ta as selectModelForShot,
  nl as toBridgeV1Snapshot,
  Me as validateProjectInvariants
};
