/* Bundled offline from IcestoneTech/video-studio-core@2b63e009d951abbba756c12be739a3e3306931fa (@ovs/workbench-ui) */
import { r as I, j as Y, c as On, R as Ns } from "./react-vendor.js";
import { aG as No, D as Fo, createTimeRange as ae, ClipSchema as St, S as $n, B as nt, aH as Dn, M as ii, createRationalTime as V, aI as ni, aJ as ai, v as Ee, aK as Be, o as ri, t as Ln, aL as jn, createBlankStudioProject as Fn, ProjectDocumentSchema as st, AssetReferenceSchema as Po, l as Un, aM as Gn, aN as Hn, aO as Zn, MathExplainerSceneSchema as Vn, e as zn, d as Kn, aP as Wn, _ as he, af as qn, aQ as Qn, aR as Jn, aS as Xn, aT as Yn, a as ea, aU as ta, aV as oa, aW as sa, aX as ia, a7 as Os, aE as na, ab as aa, aY as ra, ah as Oo, aZ as ca, a_ as la, a4 as da, a$ as ua, b0 as $s, b1 as pa, b2 as Ro, b3 as ha, b4 as ma, b5 as ga, b6 as fa, a9 as He, b7 as Ge, b8 as Ds, b9 as va, parseOvsActionsFromReply as ba, ba as $o, routeRoomMessage as ya, ac as Sa, orcaHistoryFingerprint as Ls, bb as Ft, bc as Ia, a8 as js, ar as Ca, aa as ka, bd as Pa, be as Ra, bf as xa, bg as Ta, bh as Ma, bi as Fs, ai as _a, extractRawMentionHandles as Ea, bj as $t, O as Ba } from "./core-schema.js";
import { bk as fc, bl as vc, bm as bc, BUILTIN_DIRECTOR_SKILL_IDS as yc, bn as Sc, bo as Ic, BuiltinDirectorSkillIdSchema as Cc, X as kc, bp as Pc, bq as Rc, ax as xc, br as Tc, DIRECTOR_SKILLS_CATALOG as Mc, DIRECTOR_SKILLS_UPSTREAM_SOURCE as _c, DirectorSkillCatalogEntrySchema as Ec, DirectorSkillUpstreamSourceSchema as Bc, bs as Ac, MATH_EXPLAINER_TEMPLATES as wc, MATH_EXPLAINER_TEMPLATE_IDS as Nc, x as Oc, bt as $c, bu as Dc, bv as Lc, bw as jc, bx as Fc, aF as Uc, by as Gc, bz as Hc, c as Zc, bA as Vc, bB as zc, bC as Kc, bD as Wc, bE as qc, bF as Qc, bG as Jc, bH as Xc, as as Yc, bI as el, bJ as tl, createInitialProject as ol, bK as sl, getDirectorSkillById as il, getDirectorSkillsForRole as nl, E as al, isBuiltinDirectorSkillId as rl, bL as cl, matchExplicitDirectorSkillIdInText as ll, bM as dl, aw as ul, am as pl } from "./core-schema.js";
import { I as Aa, W as ci, D as Dt, d as Us, e as wa, f as Na, P as Oa, O as $a, G as Da, S as La, g as ja, E as Fa, h as Ua, i as Ga, T as Ha, j as Za, k as Ht, l as Va } from "./workbench-modals.js";
import { A as ml } from "./workbench-modals.js";
import { D as za, q as Ka, s as Wa, v as qa, t as Qa, u as Ja, w as Xa, x as Ya, y as er, A as tr, B as or, z as sr, E as ir, F as nr, G as li, H as Zt, I as Do, J as di, K as Ut, m as ar, d as ui, f as pi, g as hi, T as it, L as mi, O as rr, Q as Gs, R as Hs, S as cr, U as Gt, V as Zs, X as Vs, Y as zs, Z as Ks, _ as lr, $ as dr, a0 as ur, a1 as pr, a2 as hr, a3 as mr, a4 as gr, a5 as xo, a6 as fr, a7 as vr, a8 as br, a9 as yr, n as Sr } from "./ovs-engines.js";
import { o as fl, aa as vl, M as bl, P as yl, ab as Sl, ac as Il, ad as Cl } from "./ovs-engines.js";
import { r as Ir, p as Cr, b as Lo, g as kr, B as Pr, d as To, c as Mo, f as bt, e as Rr, h as xr, i as Tr, m as Mr, j as _r, A as Er, k as Br, l as _o, P as Ar, F as wr, n as Nr, M as Or } from "./workbench-components.js";
import { o as Pl, V as Rl, q as xl, s as Tl } from "./workbench-components.js";
const Ws = "ovs.webgpu-compositor", qs = "ovs.export-interop", Qs = za.id, Uo = {
  serializeProjectToOtio: Xa,
  validateOtioDocument: Ja,
  exportProjectToFcpxml: Qa,
  validateFcpxmlDocument: qa,
  createDefaultLocalRenderSpec: Wa,
  planFfmpegRender: Ka
}, $r = [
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
function Js(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = $r.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, r = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : nr;
  return {
    mode: r,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function Dr() {
  return {
    manifest: {
      id: Ws,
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
      const m = Date.now(), e = await Cr(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: Ws,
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
      return Ir(m);
    }
  };
}
function Lr(m = Uo) {
  return {
    manifest: {
      id: qs,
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
        connectorId: qs,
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
      return Lo(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function jr(m = {}, e = {}) {
  const o = e.exportProvider ?? Uo, t = new Ya(m);
  return t.register(Dr()), t.register(Lr(o)), er(t, e.aiProviders), t.register(new tr(e.aeBridge)), t.register(new or()), t.register(new sr()), t.register(ir()), t;
}
function Fr(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new li(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Ur(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new li(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Xs(m, e) {
  return JSON.stringify([m, e]);
}
function gi(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Ys(m, e, o) {
  const t = [], n = [], i = [], r = /* @__PURE__ */ new Set();
  for (const c of m) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: h, title: p } = c, v = (E) => JSON.stringify([
      E.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? h : void 0,
      p
    ]), g = v(c.filePath);
    if (r.has(g)) continue;
    const x = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in x) {
      i.push(x.error);
      continue;
    }
    const b = v("pending" in x ? x.pending.filePath : x.filePath);
    r.has(b) || ("pending" in x ? n.push(x.pending) : t.push({ ...c, filePath: x.filePath })), r.add(g), r.add(b);
  }
  return { ready: t, pending: n, warnings: i };
}
class Gr {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const r = i.turnTrace?.actionExecution;
      return r && (gi(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      n.get(i) !== "settled" && n.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function Hr(m, e) {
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
function Eo(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function ei(m, e, o) {
  return ai.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function fi(m, e) {
  const o = (c) => Fo(c, e), t = (c, l) => {
    const d = Math.round((nt(c) + nt(l)) * e);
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
function vi(m, e, o) {
  const t = o ? m.tracks.find((n) => n.id === o) : m.tracks.find((n) => n.kind === e);
  if (o && t?.kind !== e) throw new Error("目标轨道不存在或类型不符。");
  return t;
}
function Zr(m, e) {
  try {
    if (vi(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function Vr(m, { action: e, media: o }, t) {
  const n = m.settings.fps, i = (b) => V(b, n), r = (b) => Math.round(nt(b) * n), c = (b, E, A = 0) => b ?? (E === void 0 ? A : Math.round(E * n)), l = (b, E) => {
    const A = vi(m, b, E);
    if (A) return { track: A, project: m };
    const D = ni.parse({ kind: b, id: `${t}_track`, name: b === "subtitle" ? "S1 字幕" : b });
    return { track: D, project: { ...m, tracks: [...m.tracks, D] } };
  };
  if (e.type === "set_project_meta") {
    const { title: b, width: E = m.settings.width, height: A = m.settings.height, fps: D = n } = e, k = D === n ? m : fi(m, D);
    return { project: { ...k, name: b ?? m.name, settings: { ...k.settings, width: E, height: A, fps: D } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const b = e.type === "add_shot_clip" ? e : void 0, E = b?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = b?.trackKind ?? (E && b ? m.tracks.find((u) => u.id === E)?.kind : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), D = l(A, E), k = D.track.clips.reduce((u, N) => Math.max(u, r(N.timelineStart) + r(N.sourceRange.duration)), 0), M = o ? Math.floor(o.durationSeconds * n + 1e-6) : c(b?.durationFrames, b?.durationSec, 3 * n), O = ae(i(0), i(Math.max(1, Math.round(M)))), w = St.parse({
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
      transitionIn: b?.transitionIn ? ei(b.transitionIn, Math.min(0.5, M / n), `${t}_in`) : void 0
    });
    return { project: Zt(D.project, D.track.id, w), primary: w };
  }
  if (e.type === "upsert_subtitle") {
    const b = l("subtitle"), E = e.subtitleId ?? `${t}_cue`, A = b.track.clips.find((T) => T.subtitleCues.some((G) => G.id === E)), D = A?.subtitleCues.find((T) => T.id === E), k = c(e.startFrame, e.startSec, r(D ? D.range.startTime : m.playhead)), M = c(e.endFrame, e.endSec, D ? k + r(D.range.duration) : k + Math.round(2 * n));
    if (M <= k) throw new Error("字幕结束时间必须晚于开始时间。");
    const O = $n.parse({ id: E, text: e.text, range: ae(i(k), i(M - k)), style: e.style ?? D?.style }), w = A ?? b.track.clips.find((T) => T.metadata?.chatSubtitleCarrier === !0), u = w ?? St.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: ae(i(0), i(M)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), N = {
      ...u,
      subtitleCues: [...u.subtitleCues.filter((T) => T.id !== E), O],
      sourceRange: { ...u.sourceRange, duration: i(Math.max(M, r(u.sourceRange.duration))) }
    };
    return { project: Eo(b.project, b.track, w ? b.track.clips.map((T) => T.id === u.id ? N : T) : [...b.track.clips, N]), primary: { ...N, timelineStart: i(k) } };
  }
  if (e.type === "update_color_grade") {
    const b = m.nodeGraphs.find((N) => N.nodes.some((T) => T.kind === "color_grade"));
    if (!b) throw new Error("未找到调色节点。");
    const E = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, A = E && kr(m.luts).find((N) => N.id === E || N.title === E), D = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0;
    if (e.lutPreset && !A && D === void 0) throw new Error("未找到调色预设。");
    const { warmth: k } = e;
    let M = e.temperature;
    M === void 0 && k !== void 0 && (M = Math.abs(k) <= 1 ? k * 100 : k);
    const O = M === void 0 ? D : Math.max(-100, Math.min(100, M)), w = b.nodes.map((N) => {
      if (N.kind === "lut_3d" && A) return { ...N, params: { ...N.params, lutId: A.id } };
      if (N.kind !== "color_grade") return N;
      const { exposure: T = N.params.exposure, contrast: G = N.params.contrast, saturation: j = N.params.saturation } = e, W = O ?? N.params.temperature;
      return { ...N, params: { ...N.params, exposure: T, contrast: G, saturation: j, temperature: W } };
    }), u = A && w.some((N) => N.kind === "lut_3d") && !m.luts.some((N) => N.id === A.id);
    return { project: {
      ...m,
      luts: u ? [...m.luts, A] : m.luts,
      nodeGraphs: m.nodeGraphs.map((N) => N.id === b.id ? { ...b, nodes: w } : N)
    } };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), v = m.tracks.find((b) => d ? b.id === d : p ? b.clips.some((E) => E.id === p) : b.kind === "video"), g = p ? v?.clips.find((b) => b.id === p) : v?.clips[h ?? -1];
  if (!v || !g) throw new Error("未找到目标片段。");
  if (v.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Eo(m, v, v.clips.filter((b) => b.id !== g.id)) };
  if (e.type === "split_clip") {
    const b = i(c(e.atFrame, e.atSec, r(m.playhead))), E = Do(m, g.id, b), A = E.tracks.find((D) => D.id === v.id)?.clips.find((D) => r(D.timelineStart) === b.value);
    return { project: E, primary: A };
  }
  if (e.type === "move_clip") {
    const b = i(c(e.startFrame, e.startSec, r(g.timelineStart)));
    return { project: di(m, g.id, e.targetTrackId ?? v.id, b), primary: { ...g, timelineStart: b } };
  }
  if (e.type === "trim_clip") {
    const b = r(g.sourceRange.startTime), E = e.inFrame ?? b, A = b + r(g.sourceRange.duration), D = e.outFrame ?? c(e.durationFrames, e.durationSec, A - E) + E;
    if (D <= E) throw new Error("修剪后的片段必须大于零帧。");
    let k = m;
    return D > A && (k = Ut(k, g.id, "out", i(D - A))), E !== b && (k = Ut(k, g.id, "in", i(E - b))), D < A && (k = Ut(k, g.id, "out", i(D - A))), { project: k, primary: k.tracks.find((M) => M.id === v.id)?.clips.find((M) => M.id === g.id) };
  }
  let x;
  if (e.type === "set_transition") {
    const b = Math.min(30, nt(g.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    x = { ...g, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ei(e.transitionType ?? e.typeName ?? "fade", b, t) };
  } else if (e.type === "apply_motion_3d") {
    const b = Dn.parse(e.preset), E = ii.parse({ ...ar(b).defaultScene, ...e.params, presetId: b });
    x = { ...g, motion3D: E, postprocessing: E.postprocessing };
  } else {
    const b = ui.parse(e.preset), E = pi.parse({ ...hi(b).defaultParams, ...e.params });
    x = { ...g, metadata: { ...g.metadata, commercialMotion: { templateId: b, params: E, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Eo(m, v, v.clips.map((b) => b.id === g.id ? x : b)), primary: x };
}
function ti(m, e, o) {
  let t = m, n;
  const i = [], r = [];
  e.forEach((p, v) => {
    try {
      const g = Vr(t, p, `chat_${No(o).slice(0, 14)}_${v}`);
      if (g.project === t) return;
      t = g.project, n ??= g.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: Fo(n.timelineStart, t.settings.fps) }), r.push(p.action.type);
    } catch (g) {
      i.push(`${p.action.type}：${g instanceof Error ? g.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((p) => p.clips.some((v) => v.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((p) => p.clips.some((v) => v.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const c = r.filter((p) => p === "add_shot_clip").length, l = r.filter((p) => p === "upsert_subtitle").length, d = r.includes("update_color_grade"), h = [c ? `+${c} 分镜` : "", l ? `+${l} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: r.length, warnings: i, summaryZh: `已同步时间轴：${h || `${r.length} 项编辑`}` };
}
const yt = (m) => m !== null && typeof m == "object" && !Array.isArray(m), vt = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Bo = (m) => yt(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function zr(m, e) {
  const o = ({ revision: t, updatedAt: n, ...i }) => i;
  return !vt(o(m), o(e));
}
function Ao(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = yt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function jo(m, e, o, t) {
  if (vt(e, m) || vt(e, o)) return o;
  if (vt(o, m)) return e;
  if (t && Bo(m) && Bo(e) && Bo(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return vt(Fo(m, o.rate), o) ? e : o;
  if (yt(e) && yt(o) && (m === void 0 || yt(m))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, jo(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const n = Ao(m ?? []), i = Ao(e), r = Ao(o);
    if (n && i && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...i.keys()])].map((l) => jo(n.get(l), i.get(l), r.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function Lt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function bi(m, e, o, t = !1) {
  const n = e.collaborationRoom, i = o.collaborationRoom, r = m.collaborationRoom ?? (t ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!r && !c.length && !n?.messages.length) return m;
  const l = new Map(r?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of n?.messages ?? []) {
    const p = d.get(h.messageId), v = h.turnTrace?.actionExecution, g = p?.turnTrace?.actionExecution;
    v && (!g || !t || g.status === "proposed" && v.status !== "proposed" || g.status === "applied" && v.status === "undone") || !p && (t || h.turnTrace) || Lt(h) && !Lt(p) && (!t || !g) ? l.set(h.messageId, h) : p && Lt(p) && !Lt(h) && l.set(h.messageId, p);
  }
  return {
    ...m,
    collaborationRoom: {
      ...r ?? Be(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function yi(m, e) {
  const o = bi(e, m, e, !0);
  return Ee(o).valid ? o : e;
}
function Kr(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const n = bi(jo(m, e, o, t), e, o), i = t ? fi(n, n.settings.fps) : n;
    if (Ee(i).valid) return i;
  } catch {
  }
  return yi(e, o);
}
function Go(m, e, o, t) {
  const n = m.tracks.find((r) => r.id === o && r.kind === e) ?? m.tracks.find((r) => r.kind === e);
  if (n) return { project: m, track: n };
  const i = ni.parse({ id: m.tracks.some((r) => r.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function Ho(m, e) {
  return m.clips.reduce((o, t) => {
    const n = Ln(ae(t.timelineStart, t.sourceRange.duration));
    return ri(n, o) > 0 ? n : o;
  }, V(0, e));
}
function Si(m, e) {
  return V(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Wr(m, e) {
  let o = m;
  const t = m.settings.fps;
  let n;
  for (const [i, r] of e.entries()) {
    const c = r.kind === "audio", l = Go(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = Si(r.durationSeconds, t), p = ae(V(0, t), h);
    o = Zt(l.project, l.track.id, St.parse({
      id: d,
      name: r.name,
      timelineStart: Ho(l.track, t),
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
function Ii(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return Si(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function qr(m, e, o) {
  const t = m.settings.fps, n = Go(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const r = `clip_${i.id}`;
  if (n.track.clips.some((l) => l.id === r)) return m;
  const c = m.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return Zt(n.project, n.track.id, St.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Ho(n.track, t),
    sourceRange: ae(V(0, t), Ii(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: r })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Qr(m, e) {
  const o = m.tracks.find((x) => x.kind === "take-candidates"), t = o?.clips.find((x) => x.takes.some((b) => b.id === e)), n = t?.takes.find((x) => x.id === e);
  if (!t || !n || !o) return m;
  const { track: i, project: r } = Go(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new it("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = m.settings.fps, l = i.clips.find((x) => x.id === t.metadata?.generationTargetClipId), d = Ii(n, t.sourceRange.duration.value / c, c), h = ae(
    V(0, c),
    l && ri(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? Ho(i, c),
    sourceRange: h,
    nodeGraphId: l?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, v = t.takes.filter((x) => x.id !== e), g = {
    ...r,
    selectedClipId: p.id,
    tracks: r.tracks.map((x) => x.id === i.id ? { ...x, clips: l ? x.clips.map((b) => b.id === p.id ? p : b) : [...x.clips, p] } : x.id !== o.id ? x : { ...x, clips: x.clips.flatMap((b) => b.id !== t.id ? [b] : v.length ? [{ ...b, takes: v, mediaRef: v[0].mediaRef }] : []) })
  };
  return mi(g, p.id, e);
}
const Jr = "ovs.ae.v1";
function Xr(m) {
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
function Yr(m, e) {
  const o = ci.find(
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
function ec(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function tc(m) {
  const e = m.audioMixSpec ?? Gt(-14), o = m.voiceProfiles?.[0] ?? null;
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
function oc(m) {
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
function sc(m) {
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
class ic {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Gr();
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
  aeHostDiagnostics = Aa;
  aeSelectedTemplateId = ci[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Fn(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new jn(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Uo, this.connectorRegistry = o.connectorRegistry ?? jr(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new rr({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Pr(() => this.emit(!0));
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
    return Js(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = st.parse(e), n = t.id !== this.history.current.id, i = o && !n;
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
    const t = st.safeParse(e);
    if (!t.success || !Ee(t.data).valid) return;
    const n = t.data, i = Kr(this.liveProjectBaseline, o, n), r = Ee(i).valid ? i : yi(o, n);
    this.liveProjectBaseline = n;
    const c = To(o, r);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(r, !0);
  }
  needsLiveProjectSave(e) {
    return zr(e, this.liveProjectBaseline);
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
      progressiveEngineStatus: Js(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: ec(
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
      audioQc: tc(e),
      syncQc: oc(e),
      botProposals: sc(e),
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
  upsertAssetReference(e, o = {}) {
    const t = Po.parse(e), i = this.getAuthoritativeProject().assetReferences ?? [];
    let r = i.findIndex((d) => d.id === t.id);
    r < 0 && o.matchByContentSha256 && t.contentSha256 && (r = i.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const c = r < 0 ? [...i, t] : i.map(
      (d, h) => h !== r ? d : o.replaceExisting ? t : Po.parse({
        ...d,
        ...t,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...t.referenceUris])),
        canonicalTraitTokens: t.canonicalTraitTokens.length > 0 ? t.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || t.metadata ? { ...d.metadata ?? {}, ...t.metadata ?? {} } : void 0
      })
    );
    if (r >= 0 && JSON.stringify(i[r]) === JSON.stringify(c[r]))
      return i[r];
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${t.name}`,
      apply: (d) => ({
        ...d,
        revision: l,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: c
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), r < 0 ? t : c[r];
  }
  upsertAssetReferenceAndLock(e, o) {
    const t = Po.parse(e), n = Un.parse(o), i = this.getAuthoritativeProject(), r = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== n.id),
      n
    ], l = Gs(r, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? Hs(l, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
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
    const o = cr(e), n = [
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
    const t = Gt(e, o), n = this.allocateNextRevision();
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
    const t = Gn.parse(e), n = Hn.parse(o), i = this.getAuthoritativeProject(), r = t.fps, c = Math.max(1, Math.round(r)), l = i.nodeGraphs[0]?.id ?? null, d = Mo.find(
      (C) => C.id === t.recommendedLutId
    ), h = d && !i.luts.some((C) => C.id === d.id) ? [...i.luts, d] : [...i.luts], p = h.some(
      (C) => C.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, v = i.nodeGraphs.map((C) => ({
      ...C,
      nodes: C.nodes.map(
        (q) => q.kind === "lut_3d" ? { ...q, params: { ...q.params, lutId: p } } : q
      )
    })), g = Dt[0], x = /* @__PURE__ */ new Map();
    for (const C of [...g.assets, ...i.assetReferences ?? []])
      x.set(C.id, C);
    const b = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && x.set(b, {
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
    for (const C of n.targetAssetIds)
      x.has(C) || x.set(C, {
        id: C,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${C})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${C}.png`],
        framingAnchor: "product_hero"
      });
    const E = [...x.values()], A = /* @__PURE__ */ new Map();
    for (const C of i.consistencyLocks ?? [])
      A.set(C.id, C);
    for (const C of n.targetAssetIds) {
      const q = `lock_brand_${C}`;
      A.set(q, {
        id: q,
        assetId: C,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && A.set(`lock_${b}`, {
      id: `lock_${b}`,
      assetId: b,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const D = [...A.values()], k = Zs({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), M = [
      ...(i.voiceProfiles ?? []).filter((C) => C.id !== k.id),
      k
    ], O = Gt(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let w = 0;
    const u = t.shots.map((C) => {
      const q = Math.max(1, Math.round(C.durationSec * c)), Ve = {
        id: `clip_rep_${C.shotIndex + 1}`,
        name: `${String(C.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${C.framing} (${C.cameraMotion})`,
        sourceRange: ae(
          V(0, r),
          V(q, r)
        ),
        timelineStart: V(w, r),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${C.shotIndex + 1}.mov`,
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
          framing: C.framing,
          cameraMotion: C.cameraMotion,
          visualSummary: C.visualSummary,
          cutOnBeat: C.cutOnBeat,
          breakdownId: t.id
        }
      };
      return w += q, Ve;
    }), N = Math.max(
      c,
      w > 0 ? w : Math.round(t.durationSec * c)
    ), T = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), G = [];
    let j = 0;
    for (let C = 0; C < N; C += T)
      G.push({
        id: `beat_rep_${j + 1}`,
        time: V(C, r),
        strength: j % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(j / 4),
        beatIndex: j % 4,
        isDownbeat: j % 4 === 0
      }), j += 1;
    let W = 0;
    const J = t.shots.map((C) => {
      const q = Math.max(1, Math.round(C.durationSec * c)), Ae = {
        id: `cue_rep_${C.shotIndex + 1}`,
        range: ae(
          V(W, r),
          V(q, r)
        ),
        text: C.onScreenText ?? C.voiceoverLine ?? C.visualSummary
      };
      return W += q, Ae;
    }), ie = i.tracks.map((C) => {
      if (C.id === "trk_v1" && u.length > 0)
        return { ...C, clips: u };
      if (C.kind === "audio" && C.clips.length > 0) {
        const q = C.clips[0];
        return {
          ...C,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...q,
              timelineStart: V(0, r),
              sourceRange: ae(
                V(0, r),
                V(N, r)
              ),
              beatMarkers: G
            }
          ]
        };
      }
      return C.kind === "subtitle" && J.length > 0 ? {
        ...C,
        clips: [
          St.parse({
            ...C.clips[0] ?? {
              id: `clip_captions_${C.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: V(0, r),
            sourceRange: ae(
              V(0, r),
              V(N, r)
            ),
            subtitleCues: J
          })
        ]
      } : C;
    }), me = Gs(E, D, {
      clipId: u[0]?.id
    }), ge = me.valid ? Hs(me, { tier: "builtin_baseline" }) : null, Ze = this.allocateNextRevision(), F = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Ze,
      settings: {
        ...i.settings,
        fps: r
      },
      luts: h,
      nodeGraphs: v,
      tracks: ie,
      selectedClipId: u[0]?.id ?? i.selectedClipId,
      playhead: V(0, r),
      assetReferences: E,
      consistencyLocks: D,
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
    }), this.publishedRevision = Ze, this.playhead = F.playhead, this.selectedClipId = F.selectedClipId ?? null, this.lastCompiledReferencePack = ge, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ge,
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
    const o = this.getAuthoritativeProject(), t = Dt.find((F) => F.id === e.assetPackId) ?? Dt[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", r = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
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
    }), v = Zs({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), g = [
      ...(o.voiceProfiles ?? []).filter((F) => F.id !== v.id),
      v
    ], x = Gt(n, {
      sampleRateHz: 48e3
    }), b = e.lutId ?? o.luts[0]?.id ?? null, E = b !== null ? Mo.find((F) => F.id === b) : void 0, A = E && !o.luts.some((F) => F.id === E.id) ? [...o.luts, E] : [...o.luts], D = b !== null && A.some((F) => F.id === b) ? o.nodeGraphs.map((F) => ({
      ...F,
      nodes: F.nodes.map(
        (C) => C.kind === "lut_3d" ? { ...C, params: { ...C.params, lutId: b } } : C
      )
    })) : o.nodeGraphs, k = o.settings.fps, M = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), O = Us(M, r, 48e3), w = Vs({
      samples: O,
      sampleRateHz: 48e3,
      fps: k
    }), u = o.tracks.map((F) => {
      if (F.kind !== "audio" || F.locked || F.clips.length === 0)
        return F;
      const C = F.clips[0];
      return {
        ...F,
        clips: [
          {
            ...C,
            beatMarkers: [...w.markers]
          },
          ...F.clips.slice(1)
        ]
      };
    }), N = e.creativeBrief.trim() || o.name;
    let T = {
      ...o,
      luts: A,
      nodeGraphs: D,
      tracks: u,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: g,
      audioMixSpec: {
        ...x,
        ducking: {
          ...x.ducking,
          dialogueTrackIds: [...x.ducking.dialogueTrackIds],
          bgmTrackIds: [...x.ducking.bgmTrackIds]
        }
      }
    };
    const G = T.tracks.find((F) => F.kind === "video");
    let j = 0;
    G && !G.locked && G.clips.length > 0 && (j = zs(T, {
      trackId: G.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k))
    }).cuts.length, T = Ks(T, {
      trackId: G.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(k)),
      tier: p.tier
    }));
    const W = T.tracks.find((F) => F.kind === "subtitle"), J = T.tracks.find((F) => F.kind === "audio");
    if (W && !W.locked && W.clips[0] && J?.clips[0]) {
      const F = N.split(/[.!?。\n]+/).map((q) => q.trim()).filter((q) => q.length > 0), C = lr({
        scriptLines: F.length > 0 ? F : [N],
        audioDurationSec: M,
        fps: k,
        videoTrackId: G?.id ?? "trk_v1",
        videoClipId: G?.clips[0]?.id ?? "clip_hook",
        audioTrackId: J.id,
        audioClipId: J.clips[0].id
      });
      C.ok && (T = dr(T, {
        trackId: W.id,
        clipId: W.clips[0].id,
        alignment: C
      }));
    }
    const ie = this.allocateNextRevision(), me = {
      ...T,
      revision: ie
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${n} LUFS)`,
      apply: () => me
    }), this.publishedRevision = ie, this.lastCompiledReferencePack = p.pack;
    const ge = {
      detectedBeats: w.markers.length,
      estimatedBpm: Math.round(w.estimatedBpm || r),
      snappedCuts: j,
      elapsedMs: Number(w.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = ge, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ze = Ee(me);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: ge,
      targetLufs: n,
      voiceProfileId: v.id,
      invariantsValid: Ze.valid,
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
    let p = o, v = d, g = n, x = 0;
    if (!h || e.redetect) {
      const M = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), O = Us(M, n, 48e3), w = Vs({
        samples: O,
        sampleRateHz: 48e3,
        fps: t
      });
      v = w.markers.length, g = Math.round(w.estimatedBpm || n), x = Number(w.elapsedMs.toFixed(2)), p = {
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
    let E = 0;
    b && !b.locked && b.clips.length > 0 && (E = zs(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Ks(p, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const A = this.allocateNextRevision(), D = {
      ...p,
      revision: A
    };
    this.history.execute({
      label: `Snap ${E} cuts to ${g} BPM beats`,
      apply: () => D
    }), this.publishedRevision = A;
    const k = {
      detectedBeats: v,
      estimatedBpm: g,
      snappedCuts: E,
      elapsedMs: x,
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
    const o = this.getAuthoritativeProject(), t = bt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = Dt[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], r = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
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
        tracks: g.tracks.map((x) => ({
          ...x,
          clips: x.clips.map(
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
    const o = Fr(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Ur(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[Qs];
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, r = t.targetTrackId ?? n.tracks.find((v) => v.clips.some((g) => g.id === i))?.id ?? n.tracks.find((v) => v.kind === "video")?.id, l = await new ur({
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
        const x = pr(v, l.batch, {
          takeId: g
        });
        d.push(
          hr({
            take: x,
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
            (x) => x.id !== i ? x : {
              ...x,
              takes: [...x.takes, ...d]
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
    return mr({
      template: e,
      hostDiscovery: Xr(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? Yr(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Qs,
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
    const o = this.getAuthoritativeProject(), t = gr({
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
                aeBridgeSchemaVersion: Jr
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
      if (c instanceof it)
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
      (o) => xo(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => xo(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => xo(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => mi(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Wr(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => qr(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Qr(t, e));
    if (o) {
      const t = bt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Do(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => Do(i, e, V(n, t))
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
        const n = t.settings.fps, i = t.tracks.find((x) => x.id === e);
        if (!i)
          throw new it(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new it(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new it(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new it(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const r = Math.max(
          Math.max(1, Math.round(0.25 * n)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let x = 0;
          for (const b of i.clips)
            x = Math.max(
              x,
              b.timelineStart.value + b.sourceRange.duration.value
            );
          c = x;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((b) => {
          const E = b.timelineStart.value, A = E + b.sourceRange.duration.value;
          return E < c + r && A > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (b) => b.id !== e ? b : {
              ...b,
              clips: b.clips.map((E) => E.timelineStart.value + E.sourceRange.duration.value > c ? {
                ...E,
                timelineStart: V(
                  E.timelineStart.value + r,
                  n
                )
              } : E)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const x of l.tracks)
          for (const b of x.clips) d.add(b.id);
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
        return Zt(l, e, g);
      }
    );
  }
  moveClip(e, o, t, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => di(i, e, o, t, n)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (n) => Ut(n, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => fr(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => vr(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (n) => br(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => yr(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = Zn.parse(t), r = this.history.current.nodeGraphs.find((d) => d.id === e), c = r?.nodes.find(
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
    const r = t ? ai.parse(t) : void 0, c = this.allocateNextRevision();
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
    const r = ui.parse(o), c = hi(r), l = pi.parse({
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
    const i = ii.parse(o), r = this.allocateNextRevision();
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
    const i = Vn.parse(o), r = this.allocateNextRevision();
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
    const r = zn.parse(o), c = Sr(r), l = Kn.parse({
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
    const d = t !== null && !r.luts.some((p) => p.id === t) ? Mo.find((p) => p.id === t) : void 0;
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
    return Lo(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, r = Rr(
      { ...t, revision: n },
      e,
      {
        ...o,
        id: i,
        provider: this.exportProvider
      }
    ), c = Lo(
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
    const o = this.getAuthoritativeProject(), t = Wn(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = he[c], d = {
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
          (E) => E.patchId !== i.patchId
        ), x = (v.botPresence ?? []).filter(
          (E) => E.botId !== h.botId
        ), b = (v.botActions ?? []).slice(-49);
        return {
          ...v,
          revision: p,
          updatedAt: r,
          pendingBotPatches: [...g, i],
          botPresence: [...x, h],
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
      r = qn(o, i, {
        timestamp: n
      });
    } catch (g) {
      const x = g instanceof Error ? g.message : String(g);
      return this.lastTimelineError = x, this.emit(), { ok: !1, error: x };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = he[c], d = {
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
      (c) => Qn.parse(c)
    ), n = o ? Jn.parse(o) : void 0, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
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
    }, i = Xn.parse({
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
    const o = Yn.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((x) => x.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: he["director-bot"].displayNameZh,
        colorHex: he["director-bot"].colorHex,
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
        displayNameZh: he["visual-grade-bot"].displayNameZh,
        colorHex: he["visual-grade-bot"].colorHex,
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
        displayNameZh: he["audio-beat-bot"].displayNameZh,
        colorHex: he["audio-beat-bot"].colorHex,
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
        displayNameZh: he["edit-export-bot"].displayNameZh,
        colorHex: he["edit-export-bot"].colorHex,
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
      apply: (x) => ({
        ...x,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: v,
        updatedAt: r,
        botPresence: h,
        botActions: [...(x.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: g
      })
    }), this.publishedRevision = v, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: g.map((x) => x.patchId),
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
      schemaVersion: ea,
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
    const o = st.parse(e);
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
      const x = t.tracks.find((A) => A.id === g.id);
      if (!x) return g;
      const b = new Set(g.clips.map((A) => A.id)), E = x.clips.filter(
        (A) => !b.has(A.id)
      );
      return E.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ...E]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, p = st.parse({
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
    const v = To(t, p);
    v && this.choreographer.startChoreography(v, void 0, !1), this.syncChoreographerLiveState(p), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return ta(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = oa(o, e);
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
    }, i = sa(t, {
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
    const o = ia.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Os(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = na.parse({
      ...o.budgetGuard ?? aa,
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
    const o = this.getAuthoritativeProject(), t = ra.parse({
      ...o.modelPoolConfig ?? Oo,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Oo;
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
      (i) => ca({
        ...i,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = la.parse({
      ...o.autoApprovePolicy ?? da,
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
    const o = this.getAuthoritativeProject(), t = ua(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), c = st.parse({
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
    const o = this.getAuthoritativeProject(), t = $s(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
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
    }, l = $s(r, {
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
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await pa(n, t, {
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
            Os(p.costLedger)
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
        fingerprintSha256: Ro({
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
        fingerprintSha256: Ro({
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
        fingerprintSha256: Ro({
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
    ), i = n && e.length === 1 ? ha(t, n, e[0], o) : ma(t, e, o), r = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
    const o = this.getAuthoritativeProject(), t = ga(o, e);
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
    const o = this.getAuthoritativeProject(), t = fa(o, e);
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
    return o.collaborationRoom ? o.collaborationRoom : Be(
      e.length > 0 ? e : He(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? Be(
      He(t.defaultResponderBotId),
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
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom, i = { ...Be(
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
    const n = e.map((d) => Ge.parse(d)), i = this.getCollaborationRoom(o), r = {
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
        const p = h.collaborationRoom ?? Be(o, [], h.defaultResponderBotId);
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
      const O = M.senderType === "bot" ? "assistant" : M.senderType, w = M.orcaChatId ?? k?.orcaChatId, u = w ? { orcaChatId: w } : {}, N = {
        ...w ? { orcaChatId: w } : {},
        ...k?.orcaChatEnvironment ? { orcaChatEnvironment: k.orcaChatEnvironment } : {}
      };
      if (!!(M.readOnlySideChat || k?.turnId?.startsWith("side_"))) {
        const J = Ds(O, M.content)?.content?.trim();
        if (!J) return [];
        const ie = k ? {
          turnId: k.turnId,
          state: k.state,
          toolCalls: k.toolCalls,
          ...N
        } : void 0;
        return [Ge.parse({
          ...M,
          ...u,
          readOnlySideChat: !0,
          content: J,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (O === "assistant" && o?.proposeActions) {
        const W = Ds(O, M.content), J = k?.actionExecution?.pendingActions ?? W?.actions ?? [], ie = k?.actionExecution?.warnings ?? W?.warnings ?? [];
        if (W && (J.length || ie.length)) {
          const ge = {
            batchKey: Xs(M.messageId, M.messageId),
            appliedCount: 0,
            skippedCount: ie.length,
            proposalCount: J.length,
            summaryZh: J.length ? "待确认提案" : "未应用时间轴动作",
            status: J.length ? "proposed" : "skipped",
            warnings: ie,
            pendingActions: J
          };
          return [Ge.parse({
            ...M,
            ...u,
            roomMessageId: W.roomMessageId ?? M.roomMessageId,
            content: W.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: k?.turnId ?? M.messageId,
              state: k?.state ?? "done",
              toolCalls: k?.toolCalls ?? [],
              ...N,
              actionExecution: ge
            }
          })];
        }
      }
      const G = va(O, M.content);
      if (!G) return [];
      const j = !!(k && (w || k.state === "working"));
      return [Ge.parse({
        ...M,
        ...u,
        ...G,
        ...j ? { turnTrace: { ...k, ...N } } : {}
      })];
    });
    if (t.length === 0) return;
    const n = ({ senderType: k, senderId: M, content: O, turnTrace: w }) => Ls(k, M, w?.actionExecution?.pendingActions?.length ? JSON.stringify([O, w.actionExecution.pendingActions]) : O), i = ({ senderType: k, senderId: M, content: O }) => Ls(k, M, O), r = ({ senderType: k, senderId: M, roomMessageId: O }) => O && `${k}:${M}:${O.toLowerCase()}`, c = this.getCollaborationRoom(), l = new Map(c.messages.map((k) => [k.messageId, k])), d = new Set(c.messages.map(({ messageId: k }) => k)), h = new Set(c.messages.map(r)), p = new Set(c.messages.map(n)), v = new Set(c.messages.map(i)), g = new Set(
      c.messages.flatMap((k) => {
        if (k.roomMessageId && !k.readOnlySideChat) return [];
        const M = [n(k)];
        return k.readOnlySideChat && M.push(i(k)), M;
      })
    ), x = /* @__PURE__ */ new Map(), b = t.filter((k) => {
      const M = l.get(k.messageId);
      if (M)
        return (M.turnTrace?.state !== k.turnTrace?.state || M.content !== k.content || M.orcaChatId !== k.orcaChatId) && x.set(k.messageId, k), !1;
      const O = r(k), w = n(k), u = i(k);
      return d.has(k.messageId) || (O ? h.has(O) || g.has(w) || g.has(u) : p.has(w) || k.readOnlySideChat && v.has(u)) ? !1 : (d.add(k.messageId), h.add(O), p.add(w), v.add(u), (!O || k.readOnlySideChat) && (g.add(w), k.readOnlySideChat && g.add(u)), !0);
    }), E = this.getAuthoritativeProject().id, A = this.projectLoadEpoch;
    if (b.length || x.size > 0) {
      const k = this.allocateNextRevision(), M = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((O) => {
        if (O.id !== E) return O;
        const w = O.collaborationRoom ?? Be(
          He(O.defaultResponderBotId),
          [],
          O.defaultResponderBotId
        ), N = [...x.size > 0 ? w.messages.map((T) => x.get(T.messageId) ?? T) : w.messages, ...b].map((T) => ({
          message: T,
          timestamp: Date.parse(T.createdAtIso) || 0
        }));
        return N.sort((T, G) => T.timestamp - G.timestamp), {
          ...O,
          revision: k,
          updatedAt: M,
          collaborationRoom: { ...w, messages: N.map(({ message: T }) => T) }
        };
      }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const D = () => this.isCurrentProject(E, A) && (o.isCurrent?.() ?? !0);
    for (const { messageId: k, turnTrace: M, readOnlySideChat: O } of t) {
      if (!D()) break;
      if (O || M?.turnId?.startsWith("side_") || !M?.actionExecution?.pendingActions?.some(({ type: T }) => T === "import_local_media")) continue;
      const w = this.getCollaborationRoom(), u = w.messages.find((T) => T.messageId === k);
      if (!u) continue;
      const N = u.turnTrace?.actionExecution;
      !N?.pendingActions?.some(({ type: T }) => T === "import_local_media") || w.executedActionBatchKeys?.includes(N.batchKey) || await this.applyChatActions(u, N, N.pendingActions, void 0, o.prepareMedia, !0, D);
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: n, actions: i, warnings: r } = ba(e.content);
    if (!i.length && !r.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const c = this.getAuthoritativeProject(), l = Xs(e.turnTrace.turnId, e.messageId);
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
    i && r?.pendingActions && gi(r) && this.chatBatchReceipts.get(n.id, r.batchKey) !== "settled" && await this.applyChatActions(i, r, r.pendingActions, o, t);
  }
  async confirmChatMedia(e, o, t, n, i, r) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((O) => O.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((O) => O.requestId === o);
    if (!n || !r || !d || !h || !p) return;
    const v = JSON.stringify([c.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(v)) return;
    this.chatBatchesInFlight.add(v);
    const { filePath: g, targetTrack: x, startFrame: b, startSec: E, title: A } = p, D = { type: "import_local_media", filePath: g, targetTrack: x, startFrame: b, startSec: E, title: A }, k = () => this.isCurrentChatSession(c.id, l), M = async (O, w) => {
      const u = w ? await Ys([D], i, h.batchKey) : void 0;
      if (!k()) return;
      const N = u ? h.pendingMediaAuthorizations.filter((j) => j.requestId !== o).concat(u.pending) : h.pendingMediaAuthorizations, T = [...h.pendingActions ?? [], ...u?.ready ?? []], G = T.length + (N?.length ?? 0);
      this.commitChatActions(this.getAuthoritativeProject(), d, {
        ...h,
        pendingMediaAuthorizations: N,
        pendingActions: T,
        proposalCount: G,
        status: G ? "proposed" : "skipped",
        skippedCount: h.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...h.warnings ?? [], O, ...u?.warnings ?? []])]
      });
    };
    try {
      const O = Zr(c, p);
      if (O) return await M(O);
      const w = await r({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
      if (!k()) return;
      if (!w.ok) return await M(w.error, w.refresh);
      const u = this.getAuthoritativeProject(), N = ti(u, [{ action: D, media: w.media }], o), T = Ee(N.project);
      if (!N.appliedCount || !T.valid)
        return await M(N.warnings[0] ?? T.issues[0]?.message ?? "无法插入目标轨道。");
      const G = h.pendingMediaAuthorizations.filter((J) => J.requestId !== o), j = (h.pendingActions?.length ?? 0) + G.length;
      let W;
      this.commitChatActions(N.project, d, {
        ...h,
        pendingMediaAuthorizations: G,
        proposalCount: j,
        appliedCount: h.appliedCount + N.appliedCount,
        summaryZh: N.summaryZh,
        status: "applied"
      }, () => {
        const J = n({ requestId: o, authorizeDirectory: t });
        return J.ok ? !0 : (W = J, !1);
      }), W && await M(W.error, W.refresh);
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
      const { ready: p, pending: v, warnings: g } = await Ys(t, i, o.batchKey);
      if (!c()) return !1;
      const { edits: x, warnings: b } = r ? { edits: [], warnings: [] } : await Hr(p, n);
      if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
      const E = this.getAuthoritativeProject(), A = ti(E, x, o.batchKey), D = r ? p : p.filter((O) => O.type === "propose_ai_generation"), k = [...o.pendingMediaAuthorizations ?? [], ...v], M = D.length + k.length;
      return this.commitChatActions(A.project, e, {
        ...o,
        appliedCount: o.appliedCount + A.appliedCount,
        proposalCount: M,
        pendingActions: D,
        pendingMediaAuthorizations: k,
        skippedCount: o.skippedCount + g.length + b.length + A.warnings.length,
        warnings: [...o.warnings ?? [], ...g, ...b, ...A.warnings],
        summaryZh: A.appliedCount ? A.summaryZh : M ? "待确认提案" : "未应用时间轴动作",
        status: A.appliedCount ? "applied" : M ? "proposed" : "skipped"
      }), !0;
    } finally {
      this.chatBatchesInFlight.delete(h);
    }
  }
  commitChatActions(e, o, t, n) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const g = Ee(e);
      g.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...g.issues.map(({ code: x, message: b }) => `${x}: ${b}`)]
      }, e = i);
    }
    const r = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = (g, x) => {
      if (g.id !== e.id) return g;
      const b = g.collaborationRoom ?? { ...r, messages: [] }, E = { ...o, turnTrace: { ...o.turnTrace, actionExecution: x } };
      return {
        ...g,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...b,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...b.executedActionBatchKeys ?? [], t.batchKey])],
          messages: b.messages.some((A) => A.messageId === o.messageId) ? b.messages.map((A) => A.messageId === o.messageId ? E : A) : [...b.messages, E]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, p = d(i, h), v = st.parse(d(e, t));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(v), this.history.patchSnapshots((g) => d(g, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => v }, p), this.publishedRevision = c, this.selectedClipId = v.selectedClipId ?? null, this.playhead = { ...v.playhead }, t.status === "applied") {
        const g = To(i, v);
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
    const c = Ge.parse(r), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (p) => {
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
    const t = o.length > 0 ? o : He(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = $o(e.content), i = Ft(n), r = i ? Be() : this.getCollaborationRoom(t), c = !i && r.roomMode === "local_builtin_studio", l = ya(r, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${No(`${r.messages.length}:${e.content}:${d}`).slice(0, 10)}`, v = Ge.parse({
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
      const T = c ? Sa : "消息未发送，请通过 Orca 对话连接发送。", G = {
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
    const g = l.routedToBotIds[0], b = t.find((T) => T.botId === g)?.displayName ?? "分镜导演", E = Date.now();
    let A, D = "", k = "ovs.timeline.inspect", M = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const T = this.runDemoCostApprovalScenario();
      k = "ovs_plan_execution", M = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${T.proposal.totalEstimatedCostUsd.toFixed(2)}`, D = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${T.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const T = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), G = l.slashCommand === "/grade" ? T || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? T || "副歌重拍再卡紧一点" : T || "优化当前片段节奏与画面表现", j = this.dispatchNaturalLanguageInstruction(G);
      A = j.patch?.patchId, k = j.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", M = j.summaryZh, D = j.summaryZh;
    }
    const O = Math.max(4, Date.now() - E), w = `msg_b_${No(`${p}:${g}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, N = Ge.parse({
      messageId: w,
      senderType: "bot",
      senderId: g,
      senderName: b,
      content: l.isOfflineBuiltin ? `本地预览：${D}` : D,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: h,
      ...A ? { linkedProposalId: A } : {},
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
      summaryZh: D,
      ...A ? { linkedPatchId: A } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return wa(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Na(e, this.getAuthoritativeProject());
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
function oi(m, e) {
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
async function nc(m) {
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
      statusMessage: Ht(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Ht(l)
    };
  }
}
const jt = 10 * 6e4, ac = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, wo = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Ca,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function si({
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
  initialExistingGroups: x,
  initialPluginProposalsPopoverOpen: b = !1,
  initialOrcaHostProbe: E = null,
  initialDiscoveredBots: A = null,
  initialRoomMessages: D,
  initialVirtualGroupRelayStatus: k = null,
  initialTheme: M = "dark",
  botClockNowMs: O
} = {}) {
  const w = I.useMemo(
    () => Ia(o),
    [o]
  ), u = I.useMemo(
    () => m ?? new ic(),
    [m]
  ), N = I.useRef(null), [T, G] = I.useState(
    () => u.getSnapshot()
  ), [j, W] = I.useState(t), [J, ie] = I.useState(M), [me, ge] = I.useState(
    r
  ), [Ze, F] = I.useState(0), C = xr(N, {
    leftHubActive: w.embedBotChat,
    rightDrawerOpen: me
  }), [q, Ae] = I.useState(
    c
  ), [Ve, Vt] = I.useState(
    l
  ), [It, at] = I.useState(!1), [Ct, rt] = I.useState(
    b
  ), [zt, Kt] = I.useState(
    h
  ), [Ci, fe] = I.useState(null), [ki, Ce] = I.useState("info"), [Pi, we] = I.useState(null), [Wt, Zo] = I.useState(
    p
  ), [Ri, xi] = I.useState(v), [Te, qt] = I.useState(g), [Vo, zo] = I.useState(() => x ?? []), [Ti, Ko] = I.useState(!1), [Mi, ze] = I.useState(!1), [Qt, _i] = I.useState(null), ct = I.useRef(0), kt = (s) => {
    ct.current++, _i(s);
  }, [Ei, ve] = I.useState(null), [Bi, ke] = I.useState("info"), [Ai, Jt] = I.useState(!1), [wi, Xt] = I.useState(!1), [Ni, be] = I.useState(null), [Wo, Yt] = I.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [qo, Qo] = I.useState(), Ke = I.useRef(), [Oi, $i] = I.useState(
    null
  );
  I.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((a) => {
        !s && a && typeof a.healthy == "boolean" && $i(a);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Di, Li] = I.useState(null), [eo, Jo] = I.useState({}), [ji, Fi] = I.useState([]), [le, Ui] = I.useState("local"), [to, oo] = I.useState([]), [Gi, Xo] = I.useState(!1), [so, Pt] = I.useState([]), [Hi, Yo] = I.useState(!1), [Pe, io] = I.useState(null), [Ne, We] = I.useState(null), [lt, qe] = I.useState(null), [Zi, Qe] = I.useState(!1), [Vi, Rt] = I.useState([]), [zi, xt] = I.useState({}), [Ki, es] = I.useState(!1), [no, Wi] = I.useState(!1), [qi, ao] = I.useState(!1), [Qi, ts] = I.useState("soul"), [Ji, os] = I.useState(null), [ro, Tt] = I.useState(k), ye = I.useRef(0), ss = I.useRef(null), de = I.useRef(/* @__PURE__ */ new Map()), Mt = I.useRef(() => {
  });
  I.useEffect(() => {
    const s = ss.current;
    s !== null && (s.projectId !== T.project.id || s.epoch !== T.projectChatEpoch || s.store !== u) && (ye.current += 1, Tt(null)), ss.current = {
      projectId: T.project.id,
      epoch: T.projectChatEpoch,
      store: u
    };
    const a = de.current;
    return () => {
      a.clear(), de.current = /* @__PURE__ */ new Map();
    };
  }, [T.project.id, T.projectChatEpoch, u]);
  const [Xi, Yi] = I.useState([]), [X, _t] = I.useState(
    () => A && A.length > 0 ? A : He(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [en, is] = I.useState(
    void 0
  ), [co, lo] = I.useState(
    n
  ), [dt, Et] = I.useState(
    i
  ), [tn, on] = I.useState(null), [sn, ns] = I.useState("otio"), [Je, nn] = I.useState(!1), [Se, ue] = I.useState(
    d
  ), [an, rn] = I.useState(50), [Oe, Re] = I.useState(null), [ut, $e] = I.useState(null), [uo, Bt] = I.useState(!1), [po, as] = I.useState(!1), [rs, cs] = I.useState(!1), [cn, ho] = I.useState({}), [ls, ds] = I.useState(), Xe = I.useRef(!1);
  I.useEffect(() => {
    if (dt) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((a) => {
      s && as(a);
    }).catch(() => {
      s && as(!1);
    }), () => {
      s = !1;
    };
  }, [e, dt]);
  const [ln, us] = I.useState(!1), [dn, H] = I.useState(null), [un, K] = I.useState(null), [pe, De] = I.useState(
    E
  ), [ps, Me] = I.useState(!1), [ee, Le] = I.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [pn, hn] = I.useState(null), [mn, Ye] = I.useState(null), [gn, At] = I.useState(!1), [fn, je] = I.useState(
    null
  );
  I.useEffect(() => (G(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    G(s);
    const a = s.project.orcaConnection?.boundProjectPath ?? null;
    a && Le((f) => f === a ? f : a);
  })), [u]), I.useEffect(() => {
    if (!e) return;
    let s = !0;
    const a = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), f = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && Le(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), Ye(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), S = e.onThemeChange((y) => {
      ie(y);
    });
    return e.discoverStudioBots && !A ? (Me(!0), e.discoverStudioBots({ activeProjectPath: ee }).then((y) => {
      if (!s) return;
      Ke.current = y.groupBindingSignature;
      const P = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      De(y), _t(P), is(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: P.filter(js).map((R) => R.botId)
      }, !1), u.syncDiscoveredStudioBots(P);
    }).catch(() => {
      s && De(wo);
    }).finally(() => {
      s && Me(!1);
    })) : e.probeOrcaHost && !E && (Me(!0), e.probeOrcaHost().then((y) => {
      s && (De(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      s && De(wo);
    }).finally(() => {
      s && Me(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (hn(y), y.boundProjectPath && Le(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, a(), f?.(), S();
    };
  }, [e, u, E]), I.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && pe?.runtimeReachable && e.listOrchestrationEnvironments().then((a) => {
      s && Array.isArray(a) && Fi(a);
    }).catch(() => {
    }), e.listInstalledAgentEngines && pe?.runtimeReachable ? (Xo(!0), e.listInstalledAgentEngines({ environmentId: le }).then((a) => {
      !s || !Array.isArray(a) || (oo(a), a.length > 0 && io(
        (f) => f && a.some((S) => S.agentId === f) ? f : a.find((S) => S.isDefault)?.agentId ?? a[0].agentId
      ));
    }).catch(() => {
      s && oo([]);
    }).finally(() => {
      s && Xo(!1);
    })) : pe?.runtimeReachable || (oo([]), Pt([])), () => {
      s = !1;
    };
  }, [e, pe?.runtimeReachable, le]), I.useEffect(() => {
    if (!e?.listAgentEngineModels || !pe?.runtimeReachable || !Pe) {
      Pt([]);
      return;
    }
    let s = !0;
    return Yo(!0), e.listAgentEngineModels({
      environmentId: le,
      agentId: Pe
    }).then((a) => {
      if (!s || !Array.isArray(a)) return;
      Pt(a);
      const f = a.find((S) => S.modelId === Ne) ?? a.find((S) => S.isDefault) ?? a[0];
      f ? (We(f.modelId), qe(
        (S) => S && f.efforts.includes(S) ? S : f.defaultEffort ?? f.efforts[0] ?? null
      )) : (We(null), qe(null));
    }).catch(() => {
      s && Pt([]);
    }).finally(() => {
      s && Yo(!1);
    }), () => {
      s = !1;
    };
  }, [e, pe?.runtimeReachable, le, Pe]), I.useEffect(() => {
    if (typeof window > "u") return;
    const s = (a) => {
      const f = a.target;
      f && (f.tagName === "INPUT" || f.tagName === "TEXTAREA" || f.isContentEditable) || ((a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "z" ? (a.preventDefault(), a.shiftKey ? u.redo() : u.undo()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "y" && (a.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), I.useEffect(() => {
    if (typeof window > "u" || C.expandedZone === "none") return;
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
      const R = N.current ? [N.current, document] : [document];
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
      R.key === "Escape" && (R.defaultPrevented || co || dt || zt || Wt || q || Ve || It || Ct || f(R.target) || S(R.target) || typeof document < "u" && (f(document.activeElement) || S(document.activeElement)) || y() || (R.preventDefault(), C.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", P, !1), () => window.removeEventListener("keydown", P, !1);
  }, [
    C.expandedZone,
    C.restoreExpandedZone,
    co,
    dt,
    zt,
    Wt,
    q,
    Ve,
    It,
    Ct
  ]), I.useEffect(() => {
    if (!uo) return;
    const s = T.project.settings.fps, a = Tr(T.project, 15), f = setInterval(() => {
      const S = u.getSnapshot().project.playhead.value, y = S + 2 >= a ? 0 : S + 2;
      u.scrubPlayhead(V(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(f);
  }, [uo, T.project.settings.fps, u]);
  const { project: B } = T, _e = bt(B), mo = _e?.id === ls?.clipId ? _e?.takes.find((s) => s.id === ls?.takeId) : void 0, vn = _e && mo ? { ..._e, mediaRef: mo.mediaRef } : _e, hs = B.nodeGraphs.find((s) => s.id === _e?.nodeGraphId) ?? B.nodeGraphs[0] ?? null, pt = B.pendingBotPatches ?? [], ms = async (s) => {
    if (!(rs || !e?.importMediaFiles)) {
      cs(!0);
      try {
        const a = await e.importMediaFiles(s);
        if (!a.length || u.getSnapshot().project.id !== B.id) return;
        if (u.importMediaFiles(a)) {
          ho((S) => ({ ...S, ...Object.fromEntries(a.map((y) => [y.filePath, y.playbackUrl])) }));
          const f = bt(u.getSnapshot().project);
          f && u.scrubPlayhead(f.timelineStart), H(`已导入 ${a.length} 个素材。`);
        }
      } catch (a) {
        K(a instanceof Error ? a.message : "无法导入素材。");
      } finally {
        cs(!1);
      }
    }
  }, gs = (s, a) => {
    const f = s.takeCandidates ?? [];
    u.addFalTakeCandidates(f, a), ho((S) => ({
      ...S,
      ...Object.fromEntries(f.flatMap((y) => {
        const P = s.playbackUrls?.[y.id];
        return P ? [[y.mediaRef.uri, P]] : [];
      }))
    }));
  }, bn = async (s) => {
    if (!po || !e?.falRunQueue || Xe.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Xe.current = !0;
    try {
      const a = await e.falRunQueue(s);
      return a.ok && u.getSnapshot().project.id === s.projectId && (a.ledgerEntry && u.recordExternalGenerationCost(a.ledgerEntry), gs(a, s.durationSec ?? 5)), a;
    } finally {
      Xe.current = !1;
    }
  }, yn = async () => {
    if (Xe.current) return;
    const a = u.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !po || !a) {
      const R = await u.executeActivePlanDemo();
      R && H(`离线演示 · ${R.messageZh}`);
      return;
    }
    const f = B.modelPoolConfig ?? Oo, S = _a(f.customFalEndpoints).filter((R) => R.modality === "video" && f.enabledModelIds.includes(R.modelId));
    Xe.current = !0;
    const y = [];
    let P = "";
    try {
      H("正在生成真实候选镜头…");
      const R = await u.executeActivePlanWithFal(async ($, _) => {
        const L = S.find((re) => re.modelId === $.providerId) ?? S.find((re) => re.category === "text-to-video");
        if (!L)
          return P = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: P } };
        const Z = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), U = _?.params, Q = await e.falRunQueue({
          projectId: B.id,
          clipId: $.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || $.labelZh,
          endpointIds: [L.modelId],
          durationSec: Z,
          resolution: "480p",
          confirmedMaxCostUsd: $.estimatedCostUsd,
          startImageUrl: typeof U?.startImageUrl == "string" ? U.startImageUrl : void 0,
          videoUrl: typeof U?.videoUrl == "string" ? U.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return Q.ok ? y.push({ result: Q, durationSec: Z }) : P = Q.messageZh, {
          ledger: Q.ledgerEntry,
          result: {
            ok: Q.ok,
            actualCostUsd: Q.settledCostUsd,
            outputUri: Q.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: Q.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== B.id) return;
      for (const $ of y) gs($.result, $.durationSec);
      H(P || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      K(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      Xe.current = !1;
    }
  }, Fe = B.pendingNeedsMeCards ?? [], fs = B.conflictSessions ?? [], vs = B.conflictAuditLog ?? [], ht = I.useMemo(
    () => Mr(
      B.botPresence,
      T.ephemeralBotPresence
    ),
    [B.botPresence, T.ephemeralBotPresence]
  ), Sn = B.botActions ?? [];
  I.useEffect(() => (u.setCursorsPaused(Je), () => {
    u.setCursorsPaused(!0);
  }), [u, Je]);
  const [In, bs] = I.useState(
    () => O ?? Date.now()
  ), go = O ?? In;
  I.useEffect(() => {
    if (O !== void 0 || Je || ht.length === 0) return;
    bs(Date.now());
    const s = setInterval(() => {
      bs(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [O, Je, ht]);
  const Cn = ht.filter(
    (s) => _r(s, go)
  ).length, fo = ut?.patch ?? (Oe ? pt.find((s) => s.patchId === Oe) : pt.find((s) => !!s.gradeParams)) ?? null;
  I.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Fe)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Fe]);
  const vo = I.useMemo(() => {
    const s = B.collaborationRoom ?? Be(
      X,
      D ?? [],
      B.defaultResponderBotId
    );
    return s.messages.length === 0 && D && D.length > 0 ? { ...s, messages: [...D] } : s;
  }, [
    B.collaborationRoom,
    B.defaultResponderBotId,
    X,
    D
  ]), ne = vo.defaultResponderBotId ?? B.defaultResponderBotId ?? X.find((s) => s.isDefaultLead)?.botId ?? X[0]?.botId ?? null, kn = X.find((s) => s.botId === ne) ?? null, oe = I.useMemo(
    () => X.filter(js),
    [X]
  ), xe = ne ?? oe[0]?.botId ?? null, et = xe ? zi[xe] ?? null : null;
  I.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, a = B.id;
    return Qo(void 0), oi(async (f) => {
      const S = u.getSnapshot().projectLoadEpoch, y = Ke.current, P = ct.current, R = await s({ projectId: a }), $ = () => f() && u.isCurrentProject(a, S) && P === ct.current;
      if ($() && !R.stale && !R.error && y === Ke.current) {
        Ke.current = R.bindingSignature, Qo(R.groupTitle);
        const _ = de.current;
        for (const L of R.messages) {
          if (L.senderType !== "bot" || !L.content.trim() || L.turnTrace && L.turnTrace.state !== "done") continue;
          const Z = L.turnTrace ? `msg_orca_${L.turnTrace.turnId}` : L.messageId, U = _.get(Z);
          !U || U.target.botId !== L.senderId || (_.delete(Z), u.updateCollaborationMessageTurnState(Z, "done", {
            recordHistory: !1,
            content: L.messageId === Z ? L.content : `「${U.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          isCurrent: () => $() && R.bindingSignature === Ke.current
        });
      }
    }, 3e3);
  }, [e, u, B.id, T.projectChatEpoch, Qt]);
  const ys = oe.length > 0;
  I.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !ys))
      return oi(async (a) => {
        const f = u.getSnapshot().projectLoadEpoch, S = ct.current, y = await s({ projectId: B.id });
        a() && !y.stale && S === ct.current && u.isCurrentProject(B.id, f) && u.setTeamLiveStatus(y.members);
      }, 2e3);
  }, [e, u, B.id, T.projectChatEpoch, ys, Qt]), I.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, a = de.current;
    let f = !1, S = !1, y, P = 1 / 0;
    const R = () => !f && u.isCurrentChatSession(B.id, T.projectChatEpoch), $ = async (Z, U, Q = !1, re) => {
      if (!R() || re !== void 0 && ye.current !== re)
        return;
      const { turnTag: Ue, botName: se } = Z.target, z = U.status === "working";
      if (U.interimText?.trim() && (Z.interimText = U.interimText), U.status === "failed") {
        if (!Q && !ac.test(U.error ?? "") && ++Z.failures < 3) return;
        Z.blocked = !0;
      } else
        Z.failures = 0, z && (Z.expiresAt = Math.min(Z.maxWallClockAt, Date.now() + jt));
      const ce = U.activitySteps?.length ? U.activitySteps : void 0, te = ce?.map((Ie) => Ie.kind === "tool" && Ie.state === "running").lastIndexOf(!0) ?? -1, ft = U.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : te >= 0 ? `正在运行：${ce?.[te]?.label}（第 ${te + 1} 步）` : `正在思考下一步…${ce?.length ? `（已记录 ${ce.length} 步）` : ""}`, Co = `msg_orca_${Ue}`, Nt = {
        recordHistory: !1,
        content: z ? Z.interimText : U.status === "done" ? U.replyText || `「${se}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [Z.interimText, `无法获取「${se}」的回复：${U.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...ce ? { activitySteps: ce } : {},
          thinkingSummary: z ? ft : void 0,
          agentStatusDetail: U.agentStatusDetail ?? (z ? "thinking" : U.status),
          completedAtMs: z ? void 0 : Date.now()
        },
        toolCalls: U.toolCalls.length ? U.toolCalls.map(({ name: Ie, state: Ot }, ko) => ({
          callId: `${Ue}_${ko}`,
          toolName: Ie,
          argsPreview: "",
          outputSummary: Ot,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Ot) ? "failed" : /done|success|complete|finish/i.test(Ot) ? "succeeded" : z ? "running" : "interrupted"
        })) : void 0
      };
      if (U.status === "done") {
        const Ie = u.getCollaborationRoom().messages.find((ko) => ko.messageId === Co);
        (!Ie?.turnTrace || await u.receiveChatActionReply({
          ...Ie,
          content: Nt.content ?? Ie.content,
          turnTrace: { ...Ie.turnTrace, ...Nt.trace, state: "done", toolCalls: Nt.toolCalls ?? Ie.turnTrace.toolCalls }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (re === void 0 || ye.current === re) && a.delete(Co);
      } else u.updateCollaborationMessageTurnState(Co, z ? "working" : "blocked", Nt);
    }, _ = (Z) => {
      if (!R() || S || ![...a.values()].some((Q) => !Q.blocked)) return;
      const U = Date.now() + Z;
      U >= P || (clearTimeout(y), P = U, y = setTimeout(() => {
        P = 1 / 0, L();
      }, Z));
    }, L = async () => {
      if (!(S || !R())) {
        S = !0;
        try {
          const Z = [...a.values()].filter((Q) => Q.blocked ? !1 : Date.now() < Q.expiresAt ? !0 : ($(Q, { ...Q.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), U = (Q) => a.has(`msg_orca_${Q.turnTag}`);
          for (let Q = 0; Q < Z.length && R(); Q += 5) {
            const re = Z.slice(Q, Q + 5).filter(({ target: z }) => U(z));
            if (!re.length) continue;
            const Ue = ye.current, se = await s.call(e, { targets: re.map(({ target: z }) => z) }).catch((z) => ({
              ok: !1,
              error: z instanceof Error ? z.message : String(z)
            }));
            if (!R() || ye.current !== Ue) return;
            for (const z of re) {
              if (!U(z.target) || ye.current !== Ue) continue;
              const ce = se.ok ? se.replies.find((te) => te.requestId === z.target.requestId && te.botId === z.target.botId) : void 0;
              await $(
                z,
                ce ?? {
                  ...z.target,
                  status: "failed",
                  toolCalls: [],
                  error: se.ok ? "Orca 未返回对应回执。" : se.error
                },
                !se.ok && "stale" in se && se.stale,
                Ue
              );
            }
            if (se.ok && R() && ye.current === Ue && (se.relayStatus && Tt(se.relayStatus), se.relayedTargets?.length)) {
              const z = Date.now(), ce = [];
              for (const te of se.relayedTargets) {
                const ft = `msg_orca_${te.turnTag}`;
                a.has(ft) || (a.set(ft, {
                  target: te,
                  expiresAt: z + jt,
                  maxWallClockAt: z + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), ce.push({
                  messageId: ft,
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
              ce.length > 0 && (u.appendCollaborationMessages(ce, X, !1), _(500));
            }
          }
        } finally {
          S = !1, _(1e3);
        }
      }
    };
    return Mt.current = _, _(500), () => {
      f = !0, clearTimeout(y), Mt.current = () => {
      };
    };
  }, [e, B.id, T.projectChatEpoch, u]);
  const Pn = I.useMemo(
    () => ka({
      roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!pe?.runtimeReachable,
      linkedBotCount: oe.length
    }),
    [oe.length, pe?.runtimeReachable]
  );
  I.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ee,
      activeProjectRevision: B.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: ne,
      linkedStudioBots: oe.map((s) => s.botId),
      permissionMode: B.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Fe.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ee,
    B.revision,
    o,
    ne,
    oe,
    B.permissionMode,
    Fe
  ]);
  const tt = () => {
    if (e?.discoverStudioBots) {
      Me(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ee
      }).then((s) => {
        Ke.current = s.groupBindingSignature;
        const a = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        De(s), _t(a), is(s?.probeDurationMs), u.syncDiscoveredStudioBots(a), fe(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Me(!1);
      });
      return;
    }
    So();
  }, Rn = (s, a, f) => {
    const y = X.find((P) => P.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: ee,
        action: a,
        attachVideoStudioMcp: f
      }).then((P) => {
        we(null), Ce(P.ok ? "success" : "error"), fe(P.messageZh), P.ok && tt();
      });
      return;
    }
    _t(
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
    ), we(null), Ce("success"), fe(
      a === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, Ss = () => {
    const s = X.filter(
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
      sourceMode: Te,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: a.map(S)
    }), f.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Te,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: f.map(S)
    }), y;
  }, Is = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Ko(!0), be(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Te),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, a]) => {
        qt(s), zo(
          a.length > 0 ? a : Ss()
        );
      }).catch((s) => {
        be(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Ko(!1);
      });
      return;
    }
    x || zo(Ss());
  }, bo = (s) => {
    xi(s), be(null), ve(null), Zo(!0), Is();
  }, xn = (s) => {
    if (be(null), e?.importOrcaGroupToProject) {
      ze(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: ee
      }).then((_) => {
        kt(_), Yt(_.groupName), ke("success"), ve(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && u.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), tt();
      }).catch((_) => {
        be(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        ze(!1);
      });
      return;
    }
    const a = Vo.find((_) => _.groupId === s.groupId), f = [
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
      be("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const P = y.find((_) => _.botId === s.defaultResponderBotId) ?? y[0], R = s.groupName ?? a?.name ?? "Orca 协作群", $ = y.map((_) => _.displayName);
    Yt(R), P && u.setDefaultResponderBotId(P.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((_) => _.botId)
    }), kt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Te,
      groupName: R,
      linkedBotIds: y.map((_) => _.botId),
      defaultResponderBotId: P?.botId ?? null,
      memberStatuses: y.map((_, L) => ({
        roleKey: `group-member-${L + 1}`,
        requestedName: _.displayName,
        displayName: _.displayName,
        botId: _.botId,
        state: _.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: _.botId === P?.botId,
        hasVideoStudioMcp: _.hasVideoStudioMcp
      })),
      ...Te === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Fs(
          R,
          $,
          ee
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${y.length} 位成员：${$.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    }), ke("success"), ve(
      `已接入团队「${R}」（共 ${y.length} 位成员：${$.join("、")}），默认负责人已设为「${P?.displayName ?? "默认负责人"}」。`
    );
  }, Cs = async (s) => {
    kt(s), qt(s.modeUsed), Yt(s.groupName);
    const a = s.linkedBotIds.length, f = s.memberStatuses.length > 0 && a === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || f) {
      Jt(!1), ke("success"), ve(
        s.messageZh ?? `团队「${s.groupName}」全部 ${a} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && tt();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await ot(S) : !1) ? (Jt(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ke("info"), ve(
      s.targetHintZh ?? s.messageZh ?? $t
    )) : (ke("warning"), ve(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ke("info"), ve(
      s.targetHintZh ?? s.messageZh ?? $t
    ))) : (Jt(!0), ke("warning"), ve(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && tt();
  }, Tn = (s) => {
    if (be(null), e?.provisionTeamFromTemplate) {
      ze(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: ee
      }).then((L) => Cs(L)).catch((L) => {
        be(
          L instanceof Error ? L.message : "生成建队指令失败"
        );
      }).finally(() => {
        ze(!1);
      });
      return;
    }
    const a = xa(s.templateId);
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
    }), P = f.map((L, Z) => ({
      name: s.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName,
      purpose: L.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? L.roleKey === s.defaultLeadRoleKey : Z === 0
    })), R = Ta({
      groupName: S,
      members: P,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), $ = P.map(
      (L) => Ma({
        name: L.name,
        purpose: L.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), _ = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: $t,
      offerCommands: $,
      modeUsed: Te,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...Te === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Fs(
          S,
          y.map((L) => L.displayName),
          ee
        )
      } : {},
      messageZh: $t
    };
    Cs(_);
  }, Mn = (s) => {
    if (be(null), e?.refreshTemplateProvisioningStatus) {
      ze(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: ee
      }).then((a) => {
        kt(a), qt(a.modeUsed);
        const f = a.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        ke(f > 0 ? "success" : "info"), ve(
          a.messageZh ?? `已刷新：当前已就绪 ${f} / ${a.memberStatuses.length}。`
        ), a.linkedBotIds.length > 0 && tt();
      }).catch((a) => {
        be(
          a instanceof Error ? a.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        ze(!1);
      });
      return;
    }
    ke("info"), ve(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, _n = (s, a) => {
    const f = async (S) => {
      if (!S.ok) {
        we(S.botPromptText || null), Ce("error"), fe(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        Xt(!1), we(null), Ce("success"), fe(S.messageZh);
        return;
      }
      if (we(S.botPromptText), !await ot(S.botPromptText)) {
        Xt(!0), Ce("warning"), fe(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Xt(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ce("warning"), fe(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ce("info"), fe(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: a }).then((S) => f(S)).catch((S) => {
        we(null), Ce("error"), fe(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = Pa({ name: s, purpose: a }), y = Ra(s);
      f({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: y,
        messageZh: y
      });
    } catch (S) {
      we(null), Ce("error"), fe(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, ks = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: oe.map((f) => f.botId)
    }), _t(
      (f) => f.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const a = X.find((f) => f.botId === s);
    H(
      `已将「${a?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, yo = async (s) => {
    let a = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        a = (await e.continueInOrca({
          projectPath: ee ?? B.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const f = await e.openOrcaApp();
        a = f.ok ? "已打开 Orca 桌面端。" : f.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (f) {
      a = `无法打开 Orca：${f instanceof Error ? f.message : String(f)}`;
    }
    return Li(a), a;
  }, Ps = (s, a) => {
    if (!no || $o(s) || a && a.length > 0) return !1;
    const f = [
      ...X,
      ...He(ne)
    ].flatMap(
      (S) => [S.botId, S.displayName, S.displayName.replace(/\s+/g, ""), S.alias, S.mentionHandle].filter((y) => !!y).map((y) => y.trim().replace(/^@/, "").toLowerCase())
    );
    return Ea(s, f).length === 0;
  }, Rs = j === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", mt = async (s, a) => {
    if (Ps(a.content, a.explicitMentions)) {
      K(Rs);
      return;
    }
    const f = de.current, S = () => de.current === f && u.isCurrentChatSession(B.id, T.projectChatEpoch);
    if (!S()) return;
    Jo(({ [s]: P, ...R }) => R);
    let y;
    try {
      const P = B.tracks.flatMap((_) => _.clips), R = a.rotateOnModelChange ?? Zi, $ = await e?.sendRoomMessage?.({
        ...a,
        sourceCarrier: o,
        requireOrca: !0,
        ...le && !a.environmentId ? { environmentId: le } : {},
        ...et && !R && !a.preferredSessionId && xe ? {
          preferredSessionId: et,
          preferredSessionBotId: xe
        } : {},
        ...Pe && !a.agentId ? { agentId: Pe } : {},
        ...Ne && !a.modelId ? { modelId: Ne } : {},
        ...lt && !a.effort ? { effort: lt } : {},
        ...R ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: B.name.slice(0, 256),
          width: B.settings.width,
          height: B.settings.height,
          fps: B.settings.fps,
          clipCount: P.length,
          durationSec: P.reduce((_, L) => Math.max(
            _,
            nt(L.timelineStart) + nt(L.sourceRange.duration)
          ), 0),
          defaultResponderBotId: no ? void 0 : ne ?? void 0,
          liveProject: B
        }
      });
      if (!S()) return;
      if (R && $?.ok && Qe(!1), $?.dispatchedTargets?.length) {
        const _ = Date.now();
        xt((L) => {
          const Z = { ...L };
          for (const U of $.dispatchedTargets)
            U.botId && U.chatId && (Z[U.botId] = U.chatId);
          return Z;
        });
        for (const L of $.dispatchedTargets)
          f.set(`msg_orca_${L.turnTag}`, {
            target: L,
            expiresAt: _ + jt,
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
        })), X, !1), Mt.current(500);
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
      Jo((R) => ({ ...R, [s]: P }));
    }
  }, En = async () => {
    ye.current += 1;
    const s = ye.current;
    for (const [a] of de.current)
      u.updateCollaborationMessageTurnState(a, "interrupted", {
        recordHistory: !1
      });
    if (de.current.clear(), Tt(
      (a) => a ? {
        ...a,
        cancelled: !0,
        queuedTargets: [],
        activeRelays: [],
        stoppedReason: "user_stopped",
        updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
      } : null
    ), e?.stopTeamCollaboration) {
      const a = await e.stopTeamCollaboration({
        projectId: B.id,
        ...ro?.activeChainId ? { rootUserMessageId: ro.activeChainId } : {}
      }).catch(() => {
      });
      a?.relayStatus && ye.current === s && u.isCurrentChatSession(B.id, T.projectChatEpoch) && Tt(a.relayStatus);
    }
    H("已停止团队协作，后续接力已取消。");
  }, xs = I.useRef(/* @__PURE__ */ new Set()), Ts = B.name && B.name.trim() && B.name.trim() !== "未命名工程" ? B.name.trim().toLowerCase().slice(0, 48) : "commercial-video", wt = async (s) => {
    K(null);
    const a = $o(s.content);
    if (a === "/handoff-orca") {
      await yo();
      return;
    }
    if (Ps(s.content)) {
      K(Rs);
      return;
    }
    const f = `${B.id}:${T.projectChatEpoch}`, S = B.tracks.every(($) => $.clips.length === 0), y = vo.messages.length > 0;
    let P = s.content;
    if (!Ft(a) && S && !y && !xs.current.has(f) && (xs.current.add(f), e?.manageAestheticSim))
      try {
        const $ = await e.manageAestheticSim({
          action: "query",
          scopeTag: Ts,
          limit: 5
        });
        if (!u.isCurrentChatSession(B.id, T.projectChatEpoch))
          return;
        if ($.ok && $.rules.length > 0) {
          const _ = Va($.rules);
          _ && !P.includes("[OVS-Aesthetic-SIM]") && (P = `${_}

${P}`);
        }
      } catch {
      }
    if (!Ft(a) && oe.length > 0) {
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
      }], X, !1), await mt($, { ...s, content: P });
      return;
    }
    const R = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      He(ne)
    );
    if (!R.ok) {
      K(R.messageZh);
      return;
    }
    Ft(a) && H(R.summaryZh), R.linkedPatchId && Re(R.linkedPatchId);
  }, So = () => {
    if (!e?.probeOrcaHost) {
      De(wo);
      return;
    }
    Me(!0), e.probeOrcaHost().then((s) => {
      De(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      Me(!1);
    });
  }, Ms = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && So();
    });
  }, Io = async () => {
    const s = ee ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const a = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return a.ok && a.filePath ? (Le(a.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: a.filePath,
        liveSyncPhase: "watching"
      }), Ye(`已绑定 Live Sync：${a.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(a.filePath).then((f) => {
        u.setGitHubBinding(f);
      }).catch(() => {
      }), a.filePath) : null;
    }
    return s;
  }, Bn = async () => {
    At(!0), je(null);
    try {
      const s = await Io();
      if (!s)
        return je(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const a = s.split(/[/\\]/).pop() ?? s;
      return je(
        `已保存到独立工程目录（${a}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return je(Ht(s)), null;
    } finally {
      At(!1);
    }
  }, _s = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), Le(s.filePath), Ye(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((a) => {
        u.setGitHubBinding(a);
      }));
    });
  }, Es = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, ee, s).then((a) => {
      a.ok && a.filePath && (a.filePath !== ee && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: a.filePath, liveSyncPhase: "watching" }), Le(a.filePath), Ye(`已保存：${a.filePath.split(/[/\\]/).pop()}`));
    });
  }, An = (s) => {
    us(!0), K(null), u.runFourBotDemoPipeline({ templateId: s }).then((a) => {
      const f = (/* @__PURE__ */ new Date()).toISOString(), S = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: he["director-bot"].displayNameZh,
        content: a.messageZh,
        mentions: [],
        routedToBotIds: [...a.activeBotRoles],
        sourceCarrier: o,
        ...a.patchIds[0] ? { linkedProposalId: a.patchIds[0] } : {},
        createdAtIso: f
      };
      u.appendCollaborationMessages([S], X), H(
        `${a.messageZh}（耗时 ${(a.elapsedMs / 1e3).toFixed(2)}s）`
      ), a.patchIds[0] && Re(a.patchIds[0]);
    }).finally(() => {
      us(!1);
    });
  }, wn = (s, a) => {
    At(!0), je(null), nc({
      action: s,
      options: a,
      store: u,
      hostAdapter: e,
      boundProjectPath: ee,
      bindProject: Io
    }).then((f) => {
      je(f.statusMessage);
    }).catch((f) => {
      je(Ht(f));
    }).finally(() => {
      At(!1);
    });
  }, Bs = (s) => {
    K(null);
    const a = u.acceptBotPatch(s);
    if (!a.ok) {
      K(a.error ?? "采纳提案失败");
      return;
    }
    Oe === s && Re(null), H("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, gt = async (s, a, f) => {
    if (K(null), s.providerBudgetRequest) {
      const S = s.providerBudgetRequest;
      if (a.actionType === "cancel") {
        u.dismissNeedsMeCard(s.decisionId), H(
          j === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
        );
        return;
      }
      if (a.actionType === "approve_plan" || a.actionType === "raise_cap") {
        const y = a.payload?.maxBudgetCeilingUsd, P = typeof y == "number" && Number.isFinite(y) && y > 0 ? y : S.recommendedCeilingUsd;
        if (!e?.approveUniversalProviderBudget) {
          K(
            j === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
          );
          return;
        }
        try {
          const R = await e.approveUniversalProviderBudget({
            projectId: S.projectId,
            providerId: S.providerId,
            modelId: S.modelId,
            inputSha256: S.inputSha256,
            maxBudgetCeilingUsd: P,
            decisionId: s.decisionId
          });
          if (!R.ok) {
            K(R.messageZh);
            return;
          }
          u.dismissNeedsMeCard(s.decisionId), H(
            j === "zh-CN" ? `已授权 ${S.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${S.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
          );
        } catch (R) {
          K(
            R instanceof Error ? R.message : j === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
          );
        }
        return;
      }
      return;
    }
    if (a.actionType === "apply_conflict_candidate" && s.conflictId) {
      const S = typeof a.payload?.candidateId == "string" ? a.payload.candidateId : void 0, y = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: S
      });
      y.ok ? ($e(null), H(
        `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : K(y.messageZh);
      return;
    }
    if (a.actionType === "approve_plan" || a.actionType === "downgrade_local" || a.actionType === "raise_cap" || a.actionType === "cancel") {
      const S = typeof a.payload?.timelineProposalId == "string" ? a.payload.timelineProposalId : null;
      if (S) {
        if (a.actionType === "cancel")
          u.rejectTimelineEditProposal(S), H("已取消本次时间线提案，原镜头保持不变。");
        else if (a.actionType === "approve_plan") {
          const P = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          P.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : K(P.messageZh);
        } else {
          const P = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          P.ok ? H("已应用时间线提案，可随时按 Cmd+Z 撤销。") : K(P.messageZh);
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
          K(R.messageZh);
          return;
        }
        if (R.cancelled) {
          H(R.messageZh);
          return;
        }
        yn();
        return;
      }
      if (a.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), H("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), H("已按你的选择处理待决策项。");
    }
  }, As = (s, a) => {
    const f = a.trim();
    if (!f) return;
    if (f.includes("本地") || f.includes("免费") || f.includes("0")) {
      const y = s.options.find((P) => P.actionType === "downgrade_local");
      if (y) {
        gt(s, y);
        return;
      }
    }
    if (f.includes("取消") || f.includes("停止") || f.includes("保留")) {
      const y = s.options.find((P) => P.actionType === "cancel");
      if (y) {
        gt(s, y);
        return;
      }
    }
    const S = s.options.find((y) => y.recommended) ?? s.options[0];
    S && (gt(s, S), H(`已收到自由回复「${f}」，按推荐路径继续执行。`));
  }, ws = (s) => {
    const a = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!a.ok) {
      K(a.messageZh);
      return;
    }
    K(null), H(
      `已一键撤销合并（耗时 ${a.elapsedMs}ms），原有时间线与 ${a.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Nn = async (s, a) => {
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
  }, ot = async (s) => {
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
      ref: N,
      className: `workbench-root aio-workbench-root ${w.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: C.layoutStyle,
      "data-theme": J,
      "data-locale": j,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(w.embedBotChat),
      "data-resizing": String(C.isResizing),
      "data-expanded-zone": C.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ Y.jsx(
          Er,
          {
            projectName: B.name,
            locale: j,
            carrierMode: o,
            linkedGroupLabel: Wo ?? (oe.length > 0 ? `Orca 协作群 · ${oe.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: kn?.displayName ?? null,
            splitCompareOpen: Se,
            pluginProposalsOpen: Ct,
            orcaConnection: B.orcaConnection,
            orcaHostProbe: pe,
            activeBotCount: Cn,
            pendingProposalCount: pt.length,
            pendingNeedsMeCount: Fe.length,
            githubBinding: B.githubBinding,
            orcaPopoverOpen: q,
            githubPopoverOpen: Ve,
            systemPopoverOpen: It,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              at(!1), rt(!1), Ae((s) => !s);
            },
            onToggleGitHubPopover: () => {
              at(!1), rt(!1), Vt((s) => !s);
            },
            onToggleSplitCompare: () => ue((s) => !s),
            onTogglePluginProposals: () => {
              at(!1), rt((s) => !s);
            },
            onOpenExportModal: () => {
              ns("otio"), lo(!0);
            },
            onToggleLocale: () => W((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              Ae(!1), Vt(!1), rt(!1), at((s) => !s);
            }
          }
        ),
        !w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Oa,
          {
            open: Ct,
            locale: j,
            pendingPatches: pt,
            pendingNeedsMeCards: Fe,
            activeExecutionPlan: T.activeExecutionPlan,
            conflictSessions: fs,
            autoApprovePolicy: B.autoApprovePolicy,
            conflictAuditLog: vs,
            rolledBackAuditIds: B.rolledBackAuditIds ?? [],
            activeComparePatchId: Se ? fo?.patchId ?? null : null,
            activeCompareCandidateId: Se ? ut?.candidateId ?? null : null,
            onClose: () => rt(!1),
            onAcceptPatch: Bs,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), Oe === s && Re(null);
            },
            onToggleComparePatch: (s) => {
              $e(null), Se && Oe === s ? ue(!1) : (Re(s), ue(!0));
            },
            onSelectNeedsMeOption: gt,
            onFreeformNeedsMeReply: As,
            onToggleSplitCompareCandidate: (s, a) => {
              Se && ut?.candidateId === s ? (ue(!1), $e(null)) : (Re(null), $e({ candidateId: s, patch: a }), ue(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: ws
          }
        ),
        /* @__PURE__ */ Y.jsx(
          $a,
          {
            open: q,
            locale: j,
            projectName: B.name,
            orcaHostProbe: pe,
            orcaConnection: B.orcaConnection,
            orcaGroupTitle: qo,
            discoveredBots: X,
            boundProjectPath: ee,
            probing: ps,
            onClose: () => Ae(!1),
            onRecheckHost: So,
            onOpenOrcaApp: yo,
            onImportTeam: () => {
              Ae(!1), bo("import-group");
            },
            onBindAndWatchProject: Io,
            onCopyText: ot
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Da,
          {
            open: Ve,
            locale: j,
            githubBinding: B.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ee) ? null : ee,
            busy: gn,
            statusMessage: fn,
            onClose: () => Vt(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Bn : void 0,
            onRunAction: wn
          }
        ),
        /* @__PURE__ */ Y.jsx(
          La,
          {
            open: It,
            locale: j,
            revision: B.revision,
            invariantsValid: T.invariants.valid,
            boundProjectPath: ee,
            diagnostics: pn,
            statusNote: mn,
            onClose: () => at(!1),
            onOpenProjectFile: e?.openProjectFile ? _s : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                Bt(!1), ds(void 0), ho({}), ue(!1), H(null), K(null), Le(s.orcaConnection?.boundProjectPath ?? null), Ye("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                Ye(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Es() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Es(!0) : void 0,
            onOpenModelSettings: () => Et(!0)
          }
        ),
        /* @__PURE__ */ Y.jsxs(
          "div",
          {
            className: `aio-main-stage ${w.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              w.embedBotChat && /* @__PURE__ */ Y.jsx(
                Br,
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
                  demoBusy: ln,
                  demoStatusMessage: dn,
                  pendingPatches: pt,
                  takeProposals: T.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: Se ? fo?.patchId ?? null : null,
                  activeCompareCandidateId: Se ? ut?.candidateId ?? null : null,
                  guardrailMessage: un,
                  permissionMode: B.permissionMode,
                  budgetGuard: B.budgetGuard,
                  costLedger: B.costLedger,
                  activeExecutionPlan: T.activeExecutionPlan,
                  pendingNeedsMeCards: Fe,
                  conflictSessions: fs,
                  autoApprovePolicy: B.autoApprovePolicy,
                  conflictAuditLog: vs,
                  rolledBackAuditIds: B.rolledBackAuditIds,
                  roomTitle: Wo,
                  orcaGroupTitle: qo,
                  roomMode: oe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!pe?.runtimeReachable,
                  discoveredBots: X,
                  defaultResponderBotId: ne,
                  roomMessages: vo.messages,
                  harnessManifest: Pn,
                  continueInOrcaNote: Di,
                  orcaDispatchFeedback: eo,
                  projectName: B.name,
                  environments: ji,
                  activeEnvironmentId: le,
                  onSelectEnvironment: (s) => {
                    Ui(s), We(null), qe(null);
                  },
                  installedEngines: to,
                  loadingEngines: Gi,
                  engineModels: so,
                  loadingModels: Hi,
                  selectedAgentId: Pe,
                  selectedModelId: Ne,
                  selectedEffort: lt,
                  onSelectEngine: (s) => {
                    io(s), We(null), qe(null), et && Qe(!0);
                  },
                  onSelectModel: (s, a) => {
                    We(s), a && qe(a), et && Qe(!0);
                  },
                  onSelectEffort: (s) => {
                    qe(s), et && Qe(!0);
                  },
                  memberSessions: Vi,
                  activeSessionId: et,
                  loadingSessions: Ki,
                  onOpenSessionsPopover: () => {
                    const s = ne ?? oe[0]?.botId;
                    !s || !e?.listMemberSessions || (es(!0), e.listMemberSessions({ environmentId: le, memberId: s }).then((a) => Rt(a)).catch(() => Rt([])).finally(() => es(!1)));
                  },
                  onSelectSession: (s) => {
                    xe && xt((a) => ({
                      ...a,
                      [xe]: s
                    })), Qe(!1);
                  },
                  onCreateNewSession: () => {
                    const s = xe;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: le,
                      memberId: s,
                      ...Pe ? { agentId: Pe } : {},
                      ...Ne ? { modelId: Ne } : {},
                      ...lt ? { effort: lt } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((a) => {
                      a.ok ? (xt((f) => ({
                        ...f,
                        [s]: a.session.sessionId
                      })), Rt((f) => [a.session, ...f]), Qe(!1), H(`已为成员开启新对话：${a.session.title}`)) : K(a.error);
                    });
                  },
                  onRenameSession: (s, a) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: le,
                      sessionId: s,
                      title: a
                    }).then((f) => {
                      f.ok && Rt(
                        (S) => S.map((y) => y.sessionId === s ? { ...y, title: f.title } : y)
                      );
                    });
                  },
                  mentionOnlyMode: no,
                  onToggleMentionOnlyMode: (s) => Wi(s),
                  onSteerNowMessage: (s) => {
                    wt({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const a = await e.resolveRuntimeApproval(s);
                    return H(a.messageZh), a;
                  },
                  onRecoverFailedMessage: (s, a) => {
                    const f = eo[s.messageId], S = f && "error" in f ? f.botIds : void 0;
                    if (a.kind === "cold_launch")
                      xt((y) => {
                        const P = { ...y };
                        for (const R of S ?? (xe ? [xe] : []))
                          delete P[R];
                        return P;
                      }), mt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        rotateOnModelChange: !0
                      });
                    else if (a.kind === "switch_fallback_model") {
                      const y = so.find((R) => R.modelId !== Ne) ?? so[0], P = to.find((R) => R.agentId !== Pe) ?? to[0];
                      y && We(y.modelId), P && io(P.agentId), mt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        agentId: a.agentId ?? P?.agentId,
                        modelId: a.modelId ?? y?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      mt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S
                      });
                  },
                  onOpenRoleSoulEditor: (s, a) => {
                    os(s ?? ne ?? null), ts(a ?? "soul"), ao(!0);
                  },
                  queuedFollowUps: Xi,
                  nativeFollowUp: oe.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: ks,
                  onOpenManageBotsDrawer: () => Kt(!0),
                  onOpenImportOrcaGroupWizard: () => bo("import-group"),
                  onOpenCreateTeamTemplateWizard: () => bo("create-template"),
                  onContinueInOrca: yo,
                  canRetryOrcaReply: (s) => !!de.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const a = de.current.get(s);
                    if (!a?.blocked) return;
                    a.blocked = !1, a.failures = 0;
                    const f = Date.now();
                    a.expiresAt = f + jt, a.maxWallClockAt = Math.max(a.maxWallClockAt, f + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: a.interimText ?? `正在重新获取「${a.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), Mt.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const a = eo[s.messageId];
                    a && "error" in a && mt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: a.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: wt,
                  onInterruptTurn: (s) => {
                    const a = de.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !a }), H(a ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Yi((a) => [...a, s]), H(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: An,
                  onSendInstruction: (s) => void wt({ content: s }),
                  defaultAestheticScopeTag: Ts,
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
                    }), !a.ok) || await wt({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), a;
                  },
                  onDirectExportFromAesthetic: () => {
                    ns("local-render"), lo(!0);
                  },
                  onAcceptPatch: Bs,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), Oe === s && Re(null);
                  },
                  onToggleComparePatch: (s) => {
                    $e(null), Se && Oe === s ? ue(!1) : (Re(s), ue(!0));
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
                    const f = B.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(f, a);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: a,
                      cycleCostCapUsd: S
                    }), H(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${a.toFixed(2)} / 周期上限 $${S.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    K(null);
                    const s = u.runDemoCostApprovalScenario();
                    H(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    K(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    H(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    K(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && H(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: gt,
                  onFreeformNeedsMeReply: As,
                  onToggleSplitCompareCandidate: (s, a) => {
                    Se && ut?.candidateId === s ? (ue(!1), $e(null)) : (Re(null), $e({ candidateId: s, patch: a }), ue(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: ws,
                  shotRoutingPreview: tn,
                  onOpenModelSettings: () => Et(!0),
                  virtualGroupRelayStatus: ro,
                  onStopTeamCollaboration: () => {
                    En();
                  },
                  onTriggerShotRoutingPreview: () => {
                    K(null);
                    const s = u.previewShotModelRouting(!0);
                    on(s);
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
              w.embedBotChat && C.expandedZone === "none" && /* @__PURE__ */ Y.jsx(
                _o,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: j === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: C.leftHubWidth,
                  min: C.bounds.leftMin,
                  max: C.bounds.leftMax,
                  onResizeStart: () => C.setIsResizing(!0),
                  onResize: C.setLeftHubWidth,
                  onResizeEnd: () => C.setIsResizing(!1),
                  onReset: C.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ Y.jsx(
                Ar,
                {
                  locale: j,
                  embedBotChat: w.embedBotChat,
                  project: B,
                  activeClip: vn,
                  auditioning: !!mo,
                  activeGraph: hs,
                  playbackUrls: cn,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ee,
                  luts: B.luts,
                  playhead: B.playhead,
                  isPlaying: uo,
                  canUndo: T.canUndo,
                  canRedo: T.canRedo,
                  cursorsHidden: Je,
                  splitCompareOpen: Se,
                  splitPositionPct: an,
                  comparePatch: fo,
                  isExpanded: C.expandedZone === "preview",
                  onToggleExpand: C.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void ms(s) : void 0,
                  onOpenProject: e?.openProjectFile ? _s : void 0,
                  onGenerateFirstShot: () => {
                    C.restoreExpandedZone(), ge(!0), F((s) => s + 1);
                  },
                  onTogglePlay: () => Bt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => nn((s) => !s),
                  onToggleSplitCompare: () => ue((s) => !s),
                  onChangeSplitPosition: rn
                }
              ),
              me && C.expandedZone === "none" && /* @__PURE__ */ Y.jsx(
                _o,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: j === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: C.rightDrawerWidth,
                  min: C.bounds.rightMin,
                  max: C.bounds.rightMax,
                  onResizeStart: () => C.setIsResizing(!0),
                  onResize: C.setRightDrawerWidth,
                  onResizeEnd: () => C.setIsResizing(!1),
                  onReset: C.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ Y.jsx(
                ja,
                {
                  generationCard: /* @__PURE__ */ Y.jsx(
                    wr,
                    {
                      project: B,
                      clip: _e,
                      focusPrompt: Ze,
                      queueAvailable: !!e?.falRunQueue,
                      ready: po,
                      quote: e?.falQuote,
                      run: bn,
                      adopt: (s) => {
                        const a = u.adoptFalTake(s);
                        return a && Bt(!1), a;
                      },
                      audition: (s, a) => {
                        Bt(!1), ds({ clipId: s, takeId: a }), u.selectClip(s);
                        const f = bt(u.getSnapshot().project);
                        f && u.scrubPlayhead(f.timelineStart);
                      },
                      openSettings: () => Et(!0)
                    }
                  ),
                  locale: j,
                  connectedMemberCount: oe.filter((s) => !s.paused).length,
                  open: me,
                  project: B,
                  activeClip: _e,
                  activeGraph: hs,
                  luts: B.luts,
                  onToggleOpen: () => ge((s) => !s),
                  onUpdateColorGrade: (s, a, f) => u.updateColorGrade(s, a, f),
                  onUpdateLut3d: (s, a, f, S) => u.updateLut3d(s, a, f, S),
                  onUpdateAudioMix: (s, a, f) => {
                    const S = B.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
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
                  manimProbe: Oi,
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
        C.expandedZone === "none" && /* @__PURE__ */ Y.jsx(
          _o,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: j === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: C.timelineHeight,
            min: C.bounds.timelineMin,
            max: C.bounds.timelineMax,
            onResizeStart: () => C.setIsResizing(!0),
            onResize: C.setTimelineHeight,
            onResizeEnd: () => C.setIsResizing(!1),
            onReset: C.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Nr,
          {
            onImportMedia: e?.importMediaFiles ? () => void ms() : void 0,
            importingMedia: rs,
            locale: j,
            project: B,
            tracks: B.tracks,
            playhead: B.playhead,
            selectedClipId: B.selectedClipId ?? null,
            botPresence: ht,
            botActions: Sn,
            choreoEnteringTargets: T.choreoEnteringTargets,
            canUndo: T.canUndo,
            canRedo: T.canRedo,
            lastTimelineError: T.lastTimelineError,
            nowMs: go,
            trackDensity: C.trackDensity,
            onChangeTrackDensity: C.setTrackDensity,
            isExpanded: C.expandedZone === "timeline",
            onToggleExpand: C.toggleExpandTimeline,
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
          Or,
          {
            presence: ht,
            containerRef: N,
            hidden: Je,
            nowMs: go
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Fa,
          {
            hostAdapter: e,
            project: B,
            open: co,
            initialFormat: sn,
            manifests: B.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => lo(!1),
            onPlanExport: Nn
          }
        ),
        /* @__PURE__ */ Y.jsx(
          Ua,
          {
            open: dt,
            locale: j,
            modelPoolConfig: B.modelPoolConfig,
            budgetGuard: B.budgetGuard,
            costLedger: B.costLedger,
            cycleSpentUsd: B.cycleSpentUsd,
            onClose: () => Et(!1),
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
            onCopyText: ot,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Ms : void 0
          }
        ),
        w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Ga,
          {
            open: zt,
            locale: j,
            discoveredBots: X,
            defaultResponderBotId: ne,
            probeDurationMs: en,
            refreshing: ps,
            statusMessage: Ci,
            statusTone: ki,
            handoffPromptText: Pi,
            autoExpandPrompt: wi,
            onClose: () => Kt(!1),
            onRefresh: tt,
            onAuthorizeBot: Rn,
            onSetDefaultLead: ks,
            onProposeNewBot: _n,
            onCopyPrompt: ot,
            onOpenRoleSoulEditor: (s, a) => {
              Kt(!1), os(s ?? ne ?? null), ts(a ?? "soul"), ao(!0);
            }
          }
        ),
        w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Ha,
          {
            open: qi,
            locale: j,
            initialTab: Qi,
            bots: X.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: Ji ?? ne,
            environmentId: le,
            onClose: () => ao(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        w.embedBotChat && /* @__PURE__ */ Y.jsx(
          Za,
          {
            open: Wt,
            initialTab: Ri,
            locale: j,
            provisioningMode: Te,
            existingGroups: Vo,
            discoveredBots: X,
            loadingGroups: Ti,
            busy: Mi,
            provisioningResult: Qt,
            statusMessage: Ei,
            statusTone: Bi,
            errorMessage: Ni,
            autoExpandPrompt: Ai,
            onClose: () => Zo(!1),
            onRefreshGroups: Is,
            onImportGroup: xn,
            onProvisionTemplate: Tn,
            onRefreshTemplateStatus: Mn,
            onCopyGuidedSetup: ot,
            onOpenOrcaApp: Ms
          }
        )
      ]
    }
  );
}
const pc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "2b63e009d951abbba756c12be739a3e3306931fa",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Ba
});
function hc(m, e) {
  const o = On.createRoot(m);
  return o.render(Ns.createElement(si, e)), {
    rerender(t) {
      o.render(Ns.createElement(si, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  fc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  vc as ActiveStudioSessionPointerSchema,
  Pl as AestheticScoreBadge,
  ml as AestheticTasteFeedbackPopover,
  bc as BANNED_TEAM_JARGON_TOKENS,
  he as BOT_ROLE_DEFAULTS,
  yc as BUILTIN_DIRECTOR_SKILL_IDS,
  Sc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Jn as BotActionEventSchema,
  Ic as BotDrivenParameterPatchSchema,
  Qn as BotPresenceStateSchema,
  Cc as BuiltinDirectorSkillIdSchema,
  kc as CLIP_TRANSITION_PRESET_IDS,
  fl as COMMERCIAL_MOTION_TEMPLATES,
  vl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Pc as ClipTransitionPresetIdSchema,
  ai as ClipTransitionSchema,
  Rc as CollaborationRoomStateSchema,
  pi as CommercialMotionBaseParamsSchema,
  ui as CommercialMotionTemplateIdSchema,
  xc as DEFAULT_FAL_MODEL_CATALOG,
  Oo as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Tc as DEFAULT_POSTPROCESSING_STACK,
  Mc as DIRECTOR_SKILLS_CATALOG,
  _c as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Ec as DirectorSkillCatalogEntrySchema,
  Bc as DirectorSkillUpstreamSourceSchema,
  Yn as GitHubBindingStateSchema,
  Ac as GitHubBotActionRequestSchema,
  wc as MATH_EXPLAINER_TEMPLATES,
  Nc as MATH_EXPLAINER_TEMPLATE_IDS,
  Oc as MIT_GL_TRANSITION_MANIFEST,
  bl as MOTION_3D_PRESETS,
  $c as MOTION_3D_PRESET_IDS,
  Vn as MathExplainerSceneSchema,
  Dn as Motion3DPresetIdSchema,
  ii as Motion3DSceneSchema,
  Or as MultiBotCursorLayer,
  Dc as NeedsMeDecisionCardSchema,
  Ca as ORCA_PLUGIN_INSTALL_COMMAND,
  Ba as OVS_CORE_SCHEMA_VERSION,
  Lc as OrcaBotServerInfoSchema,
  jc as OrcaHostProbeResultSchema,
  Fc as OrcaHostProbeResultV2Schema,
  Uc as PRESET_VIDEO_TEAM_TEMPLATES,
  yl as PROGRAMMATIC_MOTION_TEMPLATES,
  Gc as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Hc as PluginSidebarCockpitStateSchema,
  Zc as PostprocessingStackSchema,
  Kn as ProgrammaticMotionParamsSchema,
  Vc as ProgrammaticMotionSceneSchema,
  zn as ProgrammaticMotionTemplateIdSchema,
  st as ProjectDocumentSchema,
  zc as ProposeNewStudioBotResultSchema,
  Kc as StudioBotCapabilityRecordSchema,
  Wc as StudioCarrierModeSchema,
  qc as StudioHostCapabilitiesSchema,
  $t as TEAM_CREATION_HANDOFF_HINT_ZH,
  Qc as TeamProvisioningError,
  Jc as TeamProvisioningResultSchema,
  pc as VENDOR_PROVENANCE,
  Rl as VisualTreatmentCard,
  si as WorkbenchApp,
  ic as WorkbenchStore,
  qn as applyConfirmedBotPatchToProject,
  sa as applyTimelineEditProposalInProject,
  Xc as assertSafeCliBotRef,
  Fs as buildGuidedGroupSetupPayload,
  Yc as buildMultiBotCollabPrompt,
  Ma as buildSanitizedOfferCommand,
  Pa as buildSingleBotCreationPromptZh,
  Ra as buildSingleBotCreationTargetHintZh,
  Ta as buildTeamCreationBotPromptZh,
  el as classifyStudioBotLinkState,
  He as createBuiltinLocalPerspectiveBots,
  Be as createDefaultCollaborationRoomState,
  ka as createDefaultHarnessManifest,
  tl as createDefaultPostprocessingStack,
  ol as createInitialProject,
  V as createRationalTime,
  Ia as createStudioHostCapabilities,
  ae as createTimeRange,
  Wn as fromBridgeV1ApplyBotPatch,
  sl as fromBridgeV1GitHubSyncAction,
  il as getDirectorSkillById,
  nl as getDirectorSkillsForRole,
  al as getMitTransitionManifestEntry,
  ar as getMotion3DPreset,
  Sr as getProgrammaticMotionTemplate,
  ta as inspectTimelineForProject,
  _r as isBotPresenceActive,
  rl as isBuiltinDirectorSkillId,
  Sl as listCommercialMotionTemplates,
  cl as listMitTransitionPresets,
  Il as listMotion3DPresets,
  Cl as listProgrammaticMotionTemplates,
  ll as matchExplicitDirectorSkillIdInText,
  hc as mountWorkbenchUi,
  oa as proposeTimelineEditInProject,
  xl as resolveActiveClipTransitionAtPlayhead,
  Tl as resolveClipCommercialMotion,
  ya as routeRoomMessage,
  dl as sanitizeSafeCliBotRef,
  ul as searchOfflineFalModels,
  ca as selectModelForShot,
  pl as toBridgeV1Snapshot,
  Ee as validateProjectInvariants
};
