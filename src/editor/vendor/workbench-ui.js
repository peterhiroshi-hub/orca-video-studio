/* Bundled offline from IcestoneTech/video-studio-core@a7c3f19f6676e369045960b2a35085f3d104ea99 (@ovs/workbench-ui) */
import { r as k, j as ee, c as Dn, R as $s } from "./react-vendor.js";
import { aG as $o, D as Uo, createTimeRange as ce, ClipSchema as dt, S as jn, B as ut, aH as Ln, M as ai, createRationalTime as K, aI as ri, aJ as ci, v as $e, aK as Oe, o as li, t as Fn, aL as Un, createBlankStudioProject as Gn, ProjectDocumentSchema as ct, AssetReferenceSchema as xo, l as Hn, aM as Zn, aN as Vn, aO as zn, MathExplainerSceneSchema as Kn, e as Wn, d as qn, aP as Qn, _ as ve, af as Jn, aQ as Xn, aR as Yn, aS as ea, aT as ta, a as oa, aU as sa, aV as ia, aW as na, aX as aa, a7 as Os, aE as ra, ab as ca, aY as la, ah as Oo, aZ as da, a_ as ua, a4 as pa, a$ as ha, b0 as Ds, b1 as ma, b2 as To, b3 as ga, b4 as fa, b5 as va, b6 as ba, b7 as ya, a9 as Qe, b8 as qe, b9 as js, ba as Sa, parseOvsActionsFromReply as Ia, bb as Do, routeRoomMessage as Ca, ac as ka, orcaHistoryFingerprint as Ls, bc as Zt, bd as Pa, a8 as Fs, ar as Ra, aa as xa, be as Ta, bf as Ma, bg as _a, bh as Aa, bi as Ea, bj as Us, ai as Ba, extractRawMentionHandles as wa, bk as Ft, O as Na } from "./core-schema.js";
import { bl as Sc, bm as Ic, bn as Cc, BUILTIN_DIRECTOR_SKILL_IDS as kc, bo as Pc, bp as Rc, BuiltinDirectorSkillIdSchema as xc, X as Tc, bq as Mc, br as _c, ax as Ac, bs as Ec, DIRECTOR_SKILLS_CATALOG as Bc, DIRECTOR_SKILLS_UPSTREAM_SOURCE as wc, DirectorSkillCatalogEntrySchema as Nc, DirectorSkillUpstreamSourceSchema as $c, bt as Oc, MATH_EXPLAINER_TEMPLATES as Dc, MATH_EXPLAINER_TEMPLATE_IDS as jc, x as Lc, bu as Fc, bv as Uc, bw as Gc, bx as Hc, aF as Zc, by as Vc, bz as zc, c as Kc, bA as Wc, bB as qc, bC as Qc, bD as Jc, bE as Xc, bF as Yc, bG as el, bH as tl, as as ol, bI as sl, bJ as il, createInitialProject as nl, bK as al, getDirectorSkillById as rl, getDirectorSkillsForRole as cl, E as ll, isBuiltinDirectorSkillId as dl, bL as ul, matchExplicitDirectorSkillIdInText as pl, bM as hl, aw as ml, am as gl } from "./core-schema.js";
import { I as $a, W as di, D as Ut, d as Gs, e as Oa, f as Da, P as ja, O as La, G as Fa, S as Ua, g as Ga, E as Ha, h as Za, i as Va, T as za, j as Ka, k as Wt, l as Wa } from "./workbench-modals.js";
import { A as vl } from "./workbench-modals.js";
import { D as qa, q as Qa, s as Ja, v as Xa, t as Ya, u as er, w as tr, x as or, y as sr, A as ir, B as nr, z as ar, E as rr, F as cr, G as ui, H as xt, I as jo, J as pi, K as Vt, m as lr, d as hi, f as mi, g as gi, T as lt, L as fi, O as dr, Q as Hs, R as Zs, S as ur, U as zt, V as Vs, X as zs, Y as Ks, Z as Ws, _ as pr, $ as hr, a0 as mr, a1 as gr, a2 as fr, a3 as vr, a4 as br, a5 as Mo, a6 as yr, a7 as Sr, a8 as Ir, a9 as Cr, n as kr } from "./ovs-engines.js";
import { o as yl, aa as Sl, M as Il, P as Cl, ab as kl, ac as Pl, ad as Rl } from "./ovs-engines.js";
import { r as Pr, p as Rr, b as Lo, g as xr, B as Tr, d as _o, c as Ao, f as Pt, e as Mr, h as _r, i as Ar, m as Er, j as Br, A as wr, k as Nr, l as Eo, P as $r, F as Or, n as Dr, M as jr } from "./workbench-components.js";
import { o as Tl, V as Ml, q as _l, s as Al } from "./workbench-components.js";
const qs = "ovs.webgpu-compositor", Qs = "ovs.export-interop", Js = qa.id, Go = {
  serializeProjectToOtio: tr,
  validateOtioDocument: er,
  exportProjectToFcpxml: Ya,
  validateFcpxmlDocument: Xa,
  createDefaultLocalRenderSpec: Ja,
  planFfmpegRender: Qa
}, Lr = [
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
function Xs(m) {
  const e = m.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = Lr.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), i = o.length, a = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : cr;
  return {
    mode: a,
    externalMcpCount: i,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function Fr() {
  return {
    manifest: {
      id: qs,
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
      const m = Date.now(), e = await Rr(), o = Math.max(0, Date.now() - m);
      return {
        connectorId: qs,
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
      return Pr(m);
    }
  };
}
function Ur(m = Go) {
  return {
    manifest: {
      id: Qs,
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
        connectorId: Qs,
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
function Gr(m = {}, e = {}) {
  const o = e.exportProvider ?? Go, t = new or(m);
  return t.register(Fr()), t.register(Ur(o)), sr(t, e.aiProviders), t.register(new ir(e.aeBridge)), t.register(new nr()), t.register(new ar()), t.register(rr()), t;
}
function Hr(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new ui(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Zr(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new ui(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Ys(m, e) {
  return JSON.stringify([m, e]);
}
function Kt(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function ei(m, e, o) {
  const t = [], n = [], i = [], a = /* @__PURE__ */ new Set();
  for (const c of m) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: h, title: p } = c, b = (M) => JSON.stringify([
      M.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? h : void 0,
      p
    ]), g = b(c.filePath);
    if (a.has(g)) continue;
    const I = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in I) {
      i.push(I.error);
      continue;
    }
    const f = b("pending" in I ? I.pending.filePath : I.filePath);
    a.has(f) || ("pending" in I ? n.push(I.pending) : t.push({ ...c, filePath: I.filePath })), a.add(g), a.add(f);
  }
  return { ready: t, pending: n, warnings: i };
}
class Vr {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((i) => {
      const a = i.turnTrace?.actionExecution;
      return a && (Kt(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of o.executedActionBatchKeys)
      n.get(i) !== "settled" && n.set(i, t.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function zr(m, e) {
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
function Ct(m, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function ti(m, e, o) {
  return ci.parse({ id: o, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function vi(m, e) {
  const o = (c) => Uo(c, e), t = (c, l) => {
    const d = Math.round((ut(c) + ut(l)) * e);
    return K(Math.max(l.value > 0 ? 1 : 0, d - o(c).value), e);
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
function oi(m) {
  return m.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function bi(m) {
  const e = m.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function Kr(m, e) {
  const o = (e ?? "").trim().toLowerCase();
  if (m === "video") {
    if (o === "trk_v1" || o === "v1") return "V1 主画面";
    if (o === "trk_v2" || o === "v2") return "V2 动效/HUD";
    const t = /^(?:trk_v|v)([1-9]\d*)$/.exec(o);
    return t ? `V${t[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (m === "audio") {
    if (o === "trk_a1" || o === "a1") return "A1 配乐 BGM";
    if (o === "trk_a2" || o === "a2") return "A2 音效 SFX";
    const t = /^(?:trk_a|a)([1-9]\d*)$/.exec(o);
    return t ? `A${t[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (m === "subtitle") {
    if (!e || o === "trk_s1" || o === "s1") return "S1 字幕";
    const t = /^(?:trk_s|s)([1-9]\d*)$/.exec(o);
    return t ? `S${t[1]} 字幕` : e;
  }
  return e ?? m;
}
function yi(m, e, o, t = !1) {
  const n = o ? m.tracks.find((i) => i.id === o) : m.tracks.find((i) => i.kind === e);
  if (o) {
    if (n) {
      if (n.kind !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${n.kind} 轨，不能导入 ${e} 素材。`);
      return n;
    }
    const i = bi(o);
    if (i !== void 0) {
      if (i !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${i} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!t)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return n;
}
function Wr(m, e) {
  try {
    if (yi(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function qr(m, { action: e, media: o }, t) {
  const n = m.settings.fps, i = (f) => K(f, n), a = (f) => Math.round(ut(f) * n), c = (f, M, A = 0) => f ?? (M === void 0 ? A : Math.round(M * n)), l = (f, M, A = !1) => {
    const w = yi(m, f, M, A);
    if (w) return { track: w, project: m };
    const P = M ?? (f === "subtitle" ? "trk_s1" : f === "audio" ? "trk_a1" : f === "video" ? "trk_v1" : `${t}_track`), _ = ri.parse({ kind: f, id: P, name: Kr(f, P) });
    return { track: _, project: { ...m, tracks: [...m.tracks, _] } };
  };
  if (e.type === "set_project_meta") {
    const { title: f, width: M = m.settings.width, height: A = m.settings.height, fps: w = n } = e, P = w === n ? m : vi(m, w);
    return { project: { ...P, name: f ?? m.name, settings: { ...P.settings, width: M, height: A, fps: w } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const f = e.type === "add_shot_clip" ? e : void 0, M = f?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = f?.trackKind ?? (M && f ? m.tracks.find((u) => u.id === M)?.kind ?? bi(M) : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), w = l(A, M, !!f?.trackKind);
    if (w.track.locked) throw new Error("轨道已锁定。");
    const P = o ? Math.floor(o.durationSeconds * n + 1e-6) : c(f?.durationFrames, f?.durationSec, 3 * n), _ = ce(i(0), i(Math.max(1, Math.round(P))));
    if (e.type === "import_local_media" && o) {
      const u = {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: _,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      };
      if (e.replaceTrack) {
        const L = dt.parse({
          id: t,
          name: e.title ?? o.name ?? "素材",
          timelineStart: i(c(e.startFrame, e.startSec, 0)),
          sourceRange: _,
          nodeGraphId: m.nodeGraphs[0]?.id,
          mediaRef: u
        }), T = Ct(w.project, w.track, []);
        return { project: xt(T, w.track.id, L), primary: L };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const L = oi(o.filePath), T = w.track.clips.find(
          (U) => oi(U.mediaRef.uri) === L
        );
        if (T) {
          const U = {
            ...T,
            name: e.title ?? o.name ?? T.name,
            sourceRange: _,
            mediaRef: { ...T.mediaRef, ...u }
          };
          return {
            project: Ct(
              w.project,
              w.track,
              w.track.clips.map((j) => j.id === T.id ? U : j)
            ),
            primary: U,
            warning: `目标轨道 ${w.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${o.filePath}`
          };
        }
      }
    }
    const O = w.track.clips.reduce((u, L) => Math.max(u, a(L.timelineStart) + a(L.sourceRange.duration)), 0), N = dt.parse({
      id: t,
      name: e.title ?? f?.label ?? o?.name ?? "分镜",
      timelineStart: i(c(e.startFrame, e.startSec, O)),
      sourceRange: _,
      nodeGraphId: m.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: _,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: f ? { storyboard: !0, label: f.label, notes: f.notes, prompt: f.prompt, colorTag: f.colorTag } : void 0,
      transitionIn: f?.transitionIn ? ti(f.transitionIn, Math.min(0.5, P / n), `${t}_in`) : void 0
    });
    return { project: xt(w.project, w.track.id, N), primary: N };
  }
  if (e.type === "upsert_subtitle") {
    const f = l("subtitle"), M = e.subtitleId ?? `${t}_cue`, A = f.track.clips.find((T) => T.subtitleCues.some((U) => U.id === M)), w = A?.subtitleCues.find((T) => T.id === M), P = c(e.startFrame, e.startSec, a(w ? w.range.startTime : m.playhead)), _ = c(e.endFrame, e.endSec, w ? P + a(w.range.duration) : P + Math.round(2 * n));
    if (_ <= P) throw new Error("字幕结束时间必须晚于开始时间。");
    const O = jn.parse({ id: M, text: e.text, range: ce(i(P), i(_ - P)), style: e.style ?? w?.style }), N = A ?? f.track.clips.find((T) => T.metadata?.chatSubtitleCarrier === !0), u = N ?? dt.parse({
      id: t,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: ce(i(0), i(_)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), L = {
      ...u,
      subtitleCues: [...u.subtitleCues.filter((T) => T.id !== M), O],
      sourceRange: { ...u.sourceRange, duration: i(Math.max(_, a(u.sourceRange.duration))) }
    };
    return { project: Ct(f.project, f.track, N ? f.track.clips.map((T) => T.id === u.id ? L : T) : [...f.track.clips, L]), primary: { ...L, timelineStart: i(P) } };
  }
  if (e.type === "update_color_grade") {
    const f = m.nodeGraphs.find((F) => F.nodes.some((q) => q.kind === "color_grade"));
    if (!f) throw new Error("未找到调色节点。");
    const M = xr(m.luts), A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, w = A && M.find((F) => F.id === A || F.title === A), P = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, _ = e.exposure !== void 0 || e.contrast !== void 0 || e.saturation !== void 0 || e.temperature !== void 0 || e.warmth !== void 0, O = !!(e.lutPreset && !w && P === void 0);
    if (O && !_) {
      const F = M.map((q) => q.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${F}。`);
    }
    const { warmth: N } = e;
    let u = e.temperature;
    u === void 0 && N !== void 0 && (u = Math.abs(N) <= 1 ? N * 100 : N);
    const L = u === void 0 ? P : Math.max(-100, Math.min(100, u)), T = f.nodes.map((F) => {
      if (F.kind === "lut_3d" && w) return { ...F, params: { ...F.params, lutId: w.id } };
      if (F.kind !== "color_grade") return F;
      const { exposure: q = F.params.exposure, contrast: te = F.params.contrast, saturation: Q = F.params.saturation } = e, ae = L ?? F.params.temperature;
      return { ...F, params: { ...F.params, exposure: q, contrast: te, saturation: Q, temperature: ae } };
    }), U = w && T.some((F) => F.kind === "lut_3d") && !m.luts.some((F) => F.id === w.id), j = O ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...m,
        luts: U ? [...m.luts, w] : m.luts,
        nodeGraphs: m.nodeGraphs.map((F) => F.id === f.id ? { ...f, nodes: T } : F)
      },
      ...j ? { warning: j } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), b = m.tracks.find((f) => d ? f.id === d : p ? f.clips.some((M) => M.id === p) : f.kind === "video"), g = p ? b?.clips.find((f) => f.id === p) : b?.clips[h ?? -1];
  if (!b || !g) throw new Error("未找到目标片段。");
  if (b.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Ct(m, b, b.clips.filter((f) => f.id !== g.id)) };
  if (e.type === "split_clip") {
    const f = i(c(e.atFrame, e.atSec, a(m.playhead))), M = jo(m, g.id, f), A = M.tracks.find((w) => w.id === b.id)?.clips.find((w) => a(w.timelineStart) === f.value);
    return { project: M, primary: A };
  }
  if (e.type === "move_clip") {
    const f = i(c(e.startFrame, e.startSec, a(g.timelineStart)));
    return { project: pi(m, g.id, e.targetTrackId ?? b.id, f), primary: { ...g, timelineStart: f } };
  }
  if (e.type === "trim_clip") {
    const f = a(g.sourceRange.startTime), M = e.inFrame ?? f, A = f + a(g.sourceRange.duration), w = e.outFrame ?? c(e.durationFrames, e.durationSec, A - M) + M;
    if (w <= M) throw new Error("修剪后的片段必须大于零帧。");
    let P = m;
    return w > A && (P = Vt(P, g.id, "out", i(w - A))), M !== f && (P = Vt(P, g.id, "in", i(M - f))), w < A && (P = Vt(P, g.id, "out", i(w - A))), { project: P, primary: P.tracks.find((_) => _.id === b.id)?.clips.find((_) => _.id === g.id) };
  }
  let I;
  if (e.type === "set_transition") {
    const f = Math.min(30, ut(g.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    I = { ...g, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ti(e.transitionType ?? e.typeName ?? "fade", f, t) };
  } else if (e.type === "apply_motion_3d") {
    const f = Ln.parse(e.preset), M = ai.parse({ ...lr(f).defaultScene, ...e.params, presetId: f });
    I = { ...g, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const f = hi.parse(e.preset), M = mi.parse({ ...gi(f).defaultParams, ...e.params });
    I = { ...g, metadata: { ...g.metadata, commercialMotion: { templateId: f, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Ct(m, b, b.clips.map((f) => f.id === g.id ? I : f)), primary: I };
}
function si(m, e, o) {
  let t = m, n;
  const i = [], a = [];
  e.forEach((p, b) => {
    try {
      const g = qr(t, p, `chat_${$o(o).slice(0, 14)}_${b}`);
      if (g.warning && i.push(g.warning), g.project === t) return;
      t = g.project, n ??= g.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: Uo(n.timelineStart, t.settings.fps) }), a.push(p.action.type);
    } catch (g) {
      i.push(`${p.action.type}：${g instanceof Error ? g.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((p) => p.clips.some((b) => b.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((p) => p.clips.some((b) => b.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const c = a.filter((p) => p === "add_shot_clip").length, l = a.filter((p) => p === "upsert_subtitle").length, d = a.includes("update_color_grade"), h = [c ? `+${c} 分镜` : "", l ? `+${l} 字幕` : "", d ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, warnings: i, summaryZh: `已同步时间轴：${h || `${a.length} 项编辑`}` };
}
const Rt = (m) => m !== null && typeof m == "object" && !Array.isArray(m), kt = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Bo = (m) => Rt(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function Qr(m, e) {
  const o = ({ revision: t, updatedAt: n, ...i }) => i;
  return !kt(o(m), o(e));
}
function wo(m) {
  const e = /* @__PURE__ */ new Map();
  for (const o of m) {
    const t = Rt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function Fo(m, e, o, t) {
  if (kt(e, m) || kt(e, o)) return o;
  if (kt(o, m)) return e;
  if (t && Bo(m) && Bo(e) && Bo(o) && (m.rate !== e.rate || m.rate !== o.rate))
    return kt(Uo(m, o.rate), o) ? e : o;
  if (Rt(e) && Rt(o) && (m === void 0 || Rt(m))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, Fo(m?.[i], e[i], o[i], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (m === void 0 || Array.isArray(m))) {
    const n = wo(m ?? []), i = wo(e), a = wo(o);
    if (n && i && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...i.keys()])].map((l) => Fo(n.get(l), i.get(l), a.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function Gt(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Si(m, e, o, t = !1) {
  const n = e.collaborationRoom, i = o.collaborationRoom, a = m.collaborationRoom ?? (t ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !n?.messages.length) return m;
  const l = new Map(a?.messages.map((h) => [h.messageId, h])), d = new Map(i?.messages.map((h) => [h.messageId, h]));
  for (const h of n?.messages ?? []) {
    const p = d.get(h.messageId), b = h.turnTrace?.actionExecution, g = p?.turnTrace?.actionExecution;
    b && (!g || !t || g.status === "proposed" && b.status !== "proposed" || g.status === "applied" && b.status === "undone") || !p && (t || h.turnTrace) || Gt(h) && !Gt(p) && (!t || !g) ? l.set(h.messageId, h) : p && Gt(p) && !Gt(h) && l.set(h.messageId, p);
  }
  return {
    ...m,
    collaborationRoom: {
      ...a ?? Oe(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function Ii(m, e) {
  const o = Si(e, m, e, !0);
  return $e(o).valid ? o : e;
}
function Jr(m, e, o) {
  const t = m.settings.fps !== e.settings.fps || m.settings.fps !== o.settings.fps;
  try {
    const n = Si(Fo(m, e, o, t), e, o), i = t ? vi(n, n.settings.fps) : n;
    if ($e(i).valid) return i;
  } catch {
  }
  return Ii(e, o);
}
function Ho(m, e, o, t) {
  const n = m.tracks.find((a) => a.id === o && a.kind === e) ?? m.tracks.find((a) => a.kind === e);
  if (n) return { project: m, track: n };
  const i = ri.parse({ id: m.tracks.some((a) => a.id === o) ? `${o}_${m.revision}` : o, name: t, kind: e });
  return { project: { ...m, tracks: [...m.tracks, i] }, track: i };
}
function Zo(m, e) {
  return m.clips.reduce((o, t) => {
    const n = Fn(ce(t.timelineStart, t.sourceRange.duration));
    return li(n, o) > 0 ? n : o;
  }, K(0, e));
}
function Ci(m, e) {
  return K(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Xr(m, e) {
  let o = m;
  const t = m.settings.fps;
  let n;
  for (const [i, a] of e.entries()) {
    const c = a.kind === "audio", l = Ho(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${m.revision}_${i}`, h = Ci(a.durationSeconds, t), p = ce(K(0, t), h);
    o = xt(l.project, l.track.id, dt.parse({
      id: d,
      name: a.name,
      timelineStart: Zo(l.track, t),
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
function ki(m, e, o) {
  const t = m.mediaRef.metadata?.duration;
  return Ci(m.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Yr(m, e, o) {
  const t = m.settings.fps, n = Ho(m, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return m;
  const a = `clip_${i.id}`;
  if (n.track.clips.some((l) => l.id === a)) return m;
  const c = m.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return xt(n.project, n.track.id, dt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Zo(n.track, t),
    sourceRange: ce(K(0, t), ki(i, o, t)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function ec(m, e) {
  const o = m.tracks.find((I) => I.kind === "take-candidates"), t = o?.clips.find((I) => I.takes.some((f) => f.id === e)), n = t?.takes.find((I) => I.id === e);
  if (!t || !n || !o) return m;
  const { track: i, project: a } = Ho(m, "video", "trk_v1", "V1 主轨");
  if (i.locked || o.locked)
    throw new lt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = m.settings.fps, l = i.clips.find((I) => I.id === t.metadata?.generationTargetClipId), d = ki(n, t.sourceRange.duration.value / c, c), h = ce(
    K(0, c),
    l && li(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? Zo(i, c),
    sourceRange: h,
    nodeGraphId: l?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, b = t.takes.filter((I) => I.id !== e), g = {
    ...a,
    selectedClipId: p.id,
    tracks: a.tracks.map((I) => I.id === i.id ? { ...I, clips: l ? I.clips.map((f) => f.id === p.id ? p : f) : [...I.clips, p] } : I.id !== o.id ? I : { ...I, clips: I.clips.flatMap((f) => f.id !== t.id ? [f] : b.length ? [{ ...f, takes: b, mediaRef: b[0].mediaRef }] : []) })
  };
  return fi(g, p.id, e);
}
const tc = "ovs.ae.v1";
function oc(m) {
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
function sc(m, e) {
  const o = di.find(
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
function ic(m, e) {
  const o = {};
  for (const t of m.connectors) {
    if (t.kind !== "ai-provider") continue;
    const i = e.get(t.id)?.manifest?.providerId;
    i && (o[i] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function nc(m) {
  const e = m.audioMixSpec ?? zt(-14), o = m.voiceProfiles?.[0] ?? null;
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
function ac(m) {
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
function rc(m) {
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
class cc {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Vr();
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
  aeHostDiagnostics = $a;
  aeSelectedTemplateId = di[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Gn(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new Un(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Go, this.connectorRegistry = o.connectorRegistry ?? Gr(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new dr({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Tr(() => this.emit(!0));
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
    return Xs(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = ct.parse(e), n = t.id !== this.history.current.id, i = o && !n;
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
    const t = ct.safeParse(e);
    if (!t.success || !$e(t.data).valid) return;
    const n = t.data, i = Jr(this.liveProjectBaseline, o, n), a = $e(i).valid ? i : Ii(o, n);
    this.liveProjectBaseline = n;
    const c = _o(o, a);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return Qr(e, this.liveProjectBaseline);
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
      invariants: $e(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Xs(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: ic(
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
      audioQc: nc(e),
      syncQc: ac(e),
      botProposals: rc(e),
      activeExecutionPlan: this.activeExecutionPlan,
      lastApprovalToken: this.lastApprovalToken,
      pendingNeedsMeCards: e.pendingNeedsMeCards ?? [],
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
    const t = xo.parse(e), i = this.getAuthoritativeProject().assetReferences ?? [];
    let a = i.findIndex((d) => d.id === t.id);
    a < 0 && o.matchByContentSha256 && t.contentSha256 && (a = i.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const c = a < 0 ? [...i, t] : i.map(
      (d, h) => h !== a ? d : o.replaceExisting ? t : xo.parse({
        ...d,
        ...t,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...t.referenceUris])),
        canonicalTraitTokens: t.canonicalTraitTokens.length > 0 ? t.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || t.metadata ? { ...d.metadata ?? {}, ...t.metadata ?? {} } : void 0
      })
    );
    if (a >= 0 && JSON.stringify(i[a]) === JSON.stringify(c[a]))
      return i[a];
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${t.name}`,
      apply: (d) => ({
        ...d,
        revision: l,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: c
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a < 0 ? t : c[a];
  }
  upsertAssetReferenceAndLock(e, o) {
    const t = xo.parse(e), n = Hn.parse(o), i = this.getAuthoritativeProject(), a = [
      ...(i.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(i.consistencyLocks ?? []).filter((p) => p.id !== n.id),
      n
    ], l = Hs(a, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? Zs(l, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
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
    const o = ur(e), n = [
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
    const t = zt(e, o), n = this.allocateNextRevision();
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
    const t = Zn.parse(e), n = Vn.parse(o), i = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), l = i.nodeGraphs[0]?.id ?? null, d = Ao.find(
      (C) => C.id === t.recommendedLutId
    ), h = d && !i.luts.some((C) => C.id === d.id) ? [...i.luts, d] : [...i.luts], p = h.some(
      (C) => C.id === t.recommendedLutId
    ) ? t.recommendedLutId : h[0]?.id ?? null, b = i.nodeGraphs.map((C) => ({
      ...C,
      nodes: C.nodes.map(
        (z) => z.kind === "lut_3d" ? { ...z, params: { ...z.params, lutId: p } } : z
      )
    })), g = Ut[0], I = /* @__PURE__ */ new Map();
    for (const C of [...g.assets, ...i.assetReferences ?? []])
      I.set(C.id, C);
    const f = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && I.set(f, {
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
    for (const C of n.targetAssetIds)
      I.has(C) || I.set(C, {
        id: C,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${C})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${C}.png`],
        framingAnchor: "product_hero"
      });
    const M = [...I.values()], A = /* @__PURE__ */ new Map();
    for (const C of i.consistencyLocks ?? [])
      A.set(C.id, C);
    for (const C of n.targetAssetIds) {
      const z = `lock_brand_${C}`;
      A.set(z, {
        id: z,
        assetId: C,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && A.set(`lock_${f}`, {
      id: `lock_${f}`,
      assetId: f,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const w = [...A.values()], P = Vs({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), _ = [
      ...(i.voiceProfiles ?? []).filter((C) => C.id !== P.id),
      P
    ], O = zt(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let N = 0;
    const u = t.shots.map((C) => {
      const z = Math.max(1, Math.round(C.durationSec * c)), Re = {
        id: `clip_rep_${C.shotIndex + 1}`,
        name: `${String(C.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${C.framing} (${C.cameraMotion})`,
        sourceRange: ce(
          K(0, a),
          K(z, a)
        ),
        timelineStart: K(N, a),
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
      return N += z, Re;
    }), L = Math.max(
      c,
      N > 0 ? N : Math.round(t.durationSec * c)
    ), T = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), U = [];
    let j = 0;
    for (let C = 0; C < L; C += T)
      U.push({
        id: `beat_rep_${j + 1}`,
        time: K(C, a),
        strength: j % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(j / 4),
        beatIndex: j % 4,
        isDownbeat: j % 4 === 0
      }), j += 1;
    let F = 0;
    const q = t.shots.map((C) => {
      const z = Math.max(1, Math.round(C.durationSec * c)), be = {
        id: `cue_rep_${C.shotIndex + 1}`,
        range: ce(
          K(F, a),
          K(z, a)
        ),
        text: C.onScreenText ?? C.voiceoverLine ?? C.visualSummary
      };
      return F += z, be;
    }), te = i.tracks.map((C) => {
      if (C.id === "trk_v1" && u.length > 0)
        return { ...C, clips: u };
      if (C.kind === "audio" && C.clips.length > 0) {
        const z = C.clips[0];
        return {
          ...C,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...z,
              timelineStart: K(0, a),
              sourceRange: ce(
                K(0, a),
                K(L, a)
              ),
              beatMarkers: U
            }
          ]
        };
      }
      return C.kind === "subtitle" && q.length > 0 ? {
        ...C,
        clips: [
          dt.parse({
            ...C.clips[0] ?? {
              id: `clip_captions_${C.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: K(0, a),
            sourceRange: ce(
              K(0, a),
              K(L, a)
            ),
            subtitleCues: q
          })
        ]
      } : C;
    }), Q = Hs(M, w, {
      clipId: u[0]?.id
    }), ae = Q.valid ? Zs(Q, { tier: "builtin_baseline" }) : null, De = this.allocateNextRevision(), G = {
      ...i,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: De,
      settings: {
        ...i.settings,
        fps: a
      },
      luts: h,
      nodeGraphs: b,
      tracks: te,
      selectedClipId: u[0]?.id ?? i.selectedClipId,
      playhead: K(0, a),
      assetReferences: M,
      consistencyLocks: w,
      voiceProfiles: _,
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
      apply: () => G
    }), this.publishedRevision = De, this.playhead = G.playhead, this.selectedClipId = G.selectedClipId ?? null, this.lastCompiledReferencePack = ae, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ae,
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
    const o = this.getAuthoritativeProject(), t = Ut.find((G) => G.id === e.assetPackId) ?? Ut[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const G of [...t.assets, ...o.assetReferences ?? []])
      c.set(G.id, G);
    const l = /* @__PURE__ */ new Map();
    for (const G of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(G.id, G);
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
    }), b = Vs({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), g = [
      ...(o.voiceProfiles ?? []).filter((G) => G.id !== b.id),
      b
    ], I = zt(n, {
      sampleRateHz: 48e3
    }), f = e.lutId ?? o.luts[0]?.id ?? null, M = f !== null ? Ao.find((G) => G.id === f) : void 0, A = M && !o.luts.some((G) => G.id === M.id) ? [...o.luts, M] : [...o.luts], w = f !== null && A.some((G) => G.id === f) ? o.nodeGraphs.map((G) => ({
      ...G,
      nodes: G.nodes.map(
        (C) => C.kind === "lut_3d" ? { ...C, params: { ...C.params, lutId: f } } : C
      )
    })) : o.nodeGraphs, P = o.settings.fps, _ = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), O = Gs(_, a, 48e3), N = zs({
      samples: O,
      sampleRateHz: 48e3,
      fps: P
    }), u = o.tracks.map((G) => {
      if (G.kind !== "audio" || G.locked || G.clips.length === 0)
        return G;
      const C = G.clips[0];
      return {
        ...G,
        clips: [
          {
            ...C,
            beatMarkers: [...N.markers]
          },
          ...G.clips.slice(1)
        ]
      };
    }), L = e.creativeBrief.trim() || o.name;
    let T = {
      ...o,
      luts: A,
      nodeGraphs: w,
      tracks: u,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: g,
      audioMixSpec: {
        ...I,
        ducking: {
          ...I.ducking,
          dialogueTrackIds: [...I.ducking.dialogueTrackIds],
          bgmTrackIds: [...I.ducking.bgmTrackIds]
        }
      }
    };
    const U = T.tracks.find((G) => G.kind === "video");
    let j = 0;
    U && !U.locked && U.clips.length > 0 && (j = Ks(T, {
      trackId: U.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(P))
    }).cuts.length, T = Ws(T, {
      trackId: U.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(P)),
      tier: p.tier
    }));
    const F = T.tracks.find((G) => G.kind === "subtitle"), q = T.tracks.find((G) => G.kind === "audio");
    if (F && !F.locked && F.clips[0] && q?.clips[0]) {
      const G = L.split(/[.!?。\n]+/).map((z) => z.trim()).filter((z) => z.length > 0), C = pr({
        scriptLines: G.length > 0 ? G : [L],
        audioDurationSec: _,
        fps: P,
        videoTrackId: U?.id ?? "trk_v1",
        videoClipId: U?.clips[0]?.id ?? "clip_hook",
        audioTrackId: q.id,
        audioClipId: q.clips[0].id
      });
      C.ok && (T = hr(T, {
        trackId: F.id,
        clipId: F.clips[0].id,
        alignment: C
      }));
    }
    const te = this.allocateNextRevision(), Q = {
      ...T,
      revision: te
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${n} LUFS)`,
      apply: () => Q
    }), this.publishedRevision = te, this.lastCompiledReferencePack = p.pack;
    const ae = {
      detectedBeats: N.markers.length,
      estimatedBpm: Math.round(N.estimatedBpm || a),
      snappedCuts: j,
      elapsedMs: Number(N.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = ae, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const De = $e(Q);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: ae,
      targetLufs: n,
      voiceProfileId: b.id,
      invariantsValid: De.valid,
      message: `Rough-cut ready via ${p.tier} (${N.markers.length} beats, ${j} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, n = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, i = o.tracks.find((_) => _.kind === "video"), a = o.tracks.filter((_) => _.kind === "audio"), c = a[0], l = a.find((_) => _.locked), d = a.reduce(
      (_, O) => _ + O.clips.reduce((N, u) => N + u.beatMarkers.length, 0),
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
    const h = !!c?.clips.some((_) => _.beatMarkers.length > 0);
    let p = o, b = d, g = n, I = 0;
    if (!h || e.redetect) {
      const _ = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), O = Gs(_, n, 48e3), N = zs({
        samples: O,
        sampleRateHz: 48e3,
        fps: t
      });
      b = N.markers.length, g = Math.round(N.estimatedBpm || n), I = Number(N.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((u) => {
          if (u.kind !== "audio" || u.locked || u.clips.length === 0)
            return u;
          const L = u.clips[0];
          return {
            ...u,
            clips: [
              { ...L, beatMarkers: [...N.markers] },
              ...u.clips.slice(1)
            ]
          };
        })
      };
    }
    const f = p.tracks.find((_) => _.kind === "video");
    let M = 0;
    f && !f.locked && f.clips.length > 0 && (M = Ks(p, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Ws(p, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const A = this.allocateNextRevision(), w = {
      ...p,
      revision: A
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${g} BPM beats`,
      apply: () => w
    }), this.publishedRevision = A;
    const P = {
      detectedBeats: b,
      estimatedBpm: g,
      snappedCuts: M,
      elapsedMs: I,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = P, this.lastTimelineError = null, this.emit(), P;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = Pt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = Ut[0], i = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...n.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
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
    }, b = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (g) => ({
        ...g,
        revision: b,
        assetReferences: i,
        consistencyLocks: a,
        tracks: g.tracks.map((I) => ({
          ...I,
          clips: I.clips.map(
            (f) => f.id !== t.id ? f : {
              ...f,
              takes: [...f.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = b, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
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
    const o = Hr(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = Zr(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[Js];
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
    const n = this.getAuthoritativeProject(), i = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, a = t.targetTrackId ?? n.tracks.find((b) => b.clips.some((g) => g.id === i))?.id ?? n.tracks.find((b) => b.kind === "video")?.id, l = await new mr({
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
    for (const b of l.results) {
      const g = `take_${b.variant.id}`;
      if (h[b.variant.id] = {
        isMock: b.isMock,
        takeId: g,
        ...b.resolution ? {
          resolution: `${b.resolution.width}x${b.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: b.fallbackUsed
      }, b.variant.status === "succeeded" && i) {
        const I = gr(b, l.batch, {
          takeId: g
        });
        d.push(
          fr({
            take: I,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (b) => ({
        ...b,
        revision: p,
        generationBatches: [l.batch, ...b.generationBatches],
        tracks: i && d.length > 0 ? b.tracks.map((g) => ({
          ...g,
          clips: g.clips.map(
            (I) => I.id !== i ? I : {
              ...I,
              takes: [...I.takes, ...d]
            }
          )
        })) : b.tracks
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
    return vr({
      template: e,
      hostDiscovery: oc(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const n = this.getAuthoritativeProject(), i = typeof o == "string" ? sc(o, n) : o;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Js,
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
    const o = this.getAuthoritativeProject(), t = br({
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
                aeBridgeSchemaVersion: tc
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
      if (c instanceof lt)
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
    const o = K(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Mo(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Mo(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Mo(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => fi(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Xr(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Yr(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => ec(t, e));
    if (o) {
      const t = Pt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => jo(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => jo(i, e, K(n, t))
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
        const n = t.settings.fps, i = t.tracks.find((I) => I.id === e);
        if (!i)
          throw new lt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new lt(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && o.kind !== "audio")
          throw new lt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && o.kind === "audio")
          throw new lt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * n)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let I = 0;
          for (const f of i.clips)
            I = Math.max(
              I,
              f.timelineStart.value + f.sourceRange.duration.value
            );
          c = I;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((f) => {
          const M = f.timelineStart.value, A = M + f.sourceRange.duration.value;
          return M < c + a && A > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (f) => f.id !== e ? f : {
              ...f,
              clips: f.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > c ? {
                ...M,
                timelineStart: K(
                  M.timelineStart.value + a,
                  n
                )
              } : M)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const I of l.tracks)
          for (const f of I.clips) d.add(f.id);
        const h = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = h, b = 2;
        for (; d.has(p); )
          p = `${h}_${b}`, b += 1;
        const g = {
          id: p,
          name: o.label,
          sourceRange: ce(
            K(0, n),
            K(a, n)
          ),
          timelineStart: K(c, n),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: ce(
              K(0, n),
              K(a, n)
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
        return xt(l, e, g);
      }
    );
  }
  moveClip(e, o, t, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (i) => pi(i, e, o, t, n)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (n) => Vt(n, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => yr(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Sr(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (n) => Ir(n, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (n) => Cr(n, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const n = zn.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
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
    const a = t ? ci.parse(t) : void 0, c = this.allocateNextRevision();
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
    const a = hi.parse(o), c = gi(a), l = mi.parse({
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
          clips: p.clips.map((b) => b.id !== e ? b : {
            ...b,
            metadata: {
              ...b.metadata ?? {},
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
    const i = ai.parse(o), a = this.allocateNextRevision();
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
    const i = Kn.parse(o), a = this.allocateNextRevision();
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
    const a = Wn.parse(o), c = kr(a), l = qn.parse({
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
          clips: p.clips.map((b) => b.id !== e ? b : {
            ...b,
            metadata: {
              ...b.metadata ?? {},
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
    const d = t !== null && !a.luts.some((p) => p.id === t) ? Ao.find((p) => p.id === t) : void 0;
    if (t !== null && !a.luts.some((p) => p.id === t) && !d)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (p) => ({
        ...p,
        revision: h,
        luts: d && !p.luts.some((b) => b.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (b) => b.id !== e ? b : {
            ...b,
            nodes: b.nodes.map(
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
    return Lo(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${t.exportManifests.length + 1}`, a = Mr(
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
    const o = this.getAuthoritativeProject(), t = Qn(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const i = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = ve[c], d = {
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
      apply: (b) => {
        const g = (b.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== i.patchId
        ), I = (b.botPresence ?? []).filter(
          (M) => M.botId !== h.botId
        ), f = (b.botActions ?? []).slice(-49);
        return {
          ...b,
          revision: p,
          updatedAt: a,
          pendingBotPatches: [...g, i],
          botPresence: [...I, h],
          botActions: [...f, d],
          ...b.orcaConnection ? {
            orcaConnection: {
              ...b.orcaConnection,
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
      a = Jn(o, i, {
        timestamp: n
      });
    } catch (g) {
      const I = g instanceof Error ? g.message : String(g);
      return this.lastTimelineError = I, this.emit(), { ok: !1, error: I };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = ve[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: n,
      proposalId: e
    }, h = this.allocateNextRevision(), p = a.pendingBotPatches ?? [], b = {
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
      apply: () => b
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
      (c) => Xn.parse(c)
    ), n = o ? Yn.parse(o) : void 0, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, i = ea.parse({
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
    const o = ta.parse(e), t = this.allocateNextRevision();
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
    const i = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((I) => I.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: ve["director-bot"].displayNameZh,
        colorHex: ve["director-bot"].colorHex,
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
        displayNameZh: ve["visual-grade-bot"].displayNameZh,
        colorHex: ve["visual-grade-bot"].colorHex,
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
        displayNameZh: ve["audio-beat-bot"].displayNameZh,
        colorHex: ve["audio-beat-bot"].colorHex,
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
        displayNameZh: ve["edit-export-bot"].displayNameZh,
        colorHex: ve["edit-export-bot"].colorHex,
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
    ], b = this.allocateNextRevision(), g = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: b,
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
        expectedRevision: b,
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
        expectedRevision: b,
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
      apply: (I) => ({
        ...I,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: b,
        updatedAt: a,
        botPresence: h,
        botActions: [...(I.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: g
      })
    }), this.publishedRevision = b, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: g.map((I) => I.patchId),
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
      schemaVersion: oa,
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
    const o = ct.parse(e);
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
      const I = t.tracks.find((A) => A.id === g.id);
      if (!I) return g;
      const f = new Set(g.clips.map((A) => A.id)), M = I.clips.filter(
        (A) => !f.has(A.id)
      );
      return M.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ...M]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, p = ct.parse({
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
    const b = _o(t, p);
    b && this.choreographer.startChoreography(b, void 0, !1), this.syncChoreographerLiveState(p), this.emit();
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
    const t = this.getAuthoritativeProject(), n = typeof o == "string" ? { actor: o, needsMeApproved: !1 } : {
      actor: o.actor ?? "human-workbench",
      needsMeApproved: o.needsMeApproved ?? !1,
      approvedDecisionId: o.approvedDecisionId
    }, i = na(t, {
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
    const o = aa.parse(e), t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
    const o = this.getAuthoritativeProject(), t = ra.parse({
      ...o.budgetGuard ?? ca,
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
    const o = this.getAuthoritativeProject(), t = la.parse({
      ...o.modelPoolConfig ?? Oo,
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
    const o = this.getAuthoritativeProject(), t = ha(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = ct.parse({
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
    const o = this.getAuthoritativeProject(), t = Ds(o, e), n = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (b) => ({
            ...b,
            revision: p,
            updatedAt: n,
            pendingNeedsMeCards: [
              ...(b.pendingNeedsMeCards ?? []).filter(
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
        apply: (b) => ({
          ...b,
          revision: p,
          updatedAt: n,
          pendingNeedsMeCards: (b.pendingNeedsMeCards ?? []).filter(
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
    }, l = Ds(a, {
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
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await ma(n, t, {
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
        costLedger: [...p.costLedger ?? [], ...i.newLedgerEntries.map((b) => o?.get(b.stepId) ?? b)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            Os(p.costLedger)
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
        fingerprintSha256: To({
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
        fingerprintSha256: To({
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
        fingerprintSha256: To({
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
    ), i = n && e.length === 1 ? ga(t, n, e[0], o) : fa(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
    const o = this.getAuthoritativeProject(), t = va(o, e);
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
                sourcePatches: p.sourcePatches.map((b) => ({
                  ...b,
                  expectedRevision: l
                })),
                candidates: p.candidates.map((b) => ({
                  ...b,
                  patchPayload: {
                    ...b.patchPayload,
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
    const o = this.getAuthoritativeProject(), t = ba(o, e);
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
  upsertPendingNeedsMeCard(e) {
    const o = ya.parse(e), t = this.getAuthoritativeProject(), n = t.pendingNeedsMeCards ?? [], i = n.findIndex((h) => h.decisionId === o.decisionId), a = i >= 0 ? n.map((h, p) => p === i ? o : h) : [...n, o], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
    this.history.patchSnapshots((h) => h.id !== d ? h : {
      ...h,
      revision: c,
      updatedAt: l,
      pendingNeedsMeCards: a
    }), this.publishedRevision = c, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const o = this.getAuthoritativeProject();
    if (!(o.pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), i = o.id;
    this.history.patchSnapshots((a) => a.id !== i ? a : {
      ...a,
      revision: t,
      updatedAt: n,
      pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
        (c) => c.decisionId !== e
      )
    }), this.publishedRevision = t, this.emit();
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
    return o.collaborationRoom ? o.collaborationRoom : Oe(
      e.length > 0 ? e : Qe(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? Oe(
      Qe(t.defaultResponderBotId),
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
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom, i = { ...Oe(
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
    const n = e.map((d) => qe.parse(d)), i = this.getCollaborationRoom(o), a = {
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
        const p = h.collaborationRoom ?? Oe(o, [], h.defaultResponderBotId);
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
    const t = e.flatMap(({ turnTrace: P, ..._ }) => {
      const O = _.senderType === "bot" ? "assistant" : _.senderType, N = _.orcaChatId ?? P?.orcaChatId, u = N ? { orcaChatId: N } : {}, L = {
        ...N ? { orcaChatId: N } : {},
        ...P?.orcaChatEnvironment ? { orcaChatEnvironment: P.orcaChatEnvironment } : {}
      };
      if (!!(_.readOnlySideChat || P?.turnId?.startsWith("side_"))) {
        const q = js(O, _.content)?.content?.trim();
        if (!q) return [];
        const te = P ? {
          turnId: P.turnId,
          state: P.state,
          toolCalls: P.toolCalls,
          ...L
        } : void 0;
        return [qe.parse({
          ..._,
          ...u,
          readOnlySideChat: !0,
          content: q,
          ...te ? { turnTrace: te } : {}
        })];
      }
      if (O === "assistant" && o?.proposeActions) {
        const F = js(O, _.content), q = P?.actionExecution?.pendingActions ?? F?.actions ?? [], te = P?.actionExecution?.warnings ?? F?.warnings ?? [];
        if (F && (q.length || te.length)) {
          const ae = {
            batchKey: Ys(_.messageId, _.messageId),
            appliedCount: 0,
            skippedCount: te.length,
            proposalCount: q.length,
            summaryZh: q.length ? "待确认提案" : "未应用时间轴动作",
            status: q.length ? "proposed" : "skipped",
            warnings: te,
            pendingActions: q
          };
          return [qe.parse({
            ..._,
            ...u,
            roomMessageId: F.roomMessageId ?? _.roomMessageId,
            content: F.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: P?.turnId ?? _.messageId,
              state: P?.state ?? "done",
              toolCalls: P?.toolCalls ?? [],
              ...L,
              actionExecution: ae
            }
          })];
        }
      }
      const U = Sa(O, _.content);
      if (!U) return [];
      const j = !!(P && (N || P.state === "working"));
      return [qe.parse({
        ..._,
        ...u,
        ...U,
        ...j ? { turnTrace: { ...P, ...L } } : {}
      })];
    });
    if (t.length === 0) return;
    const n = ({ senderType: P, senderId: _, content: O, turnTrace: N }) => Ls(P, _, N?.actionExecution?.pendingActions?.length ? JSON.stringify([O, N.actionExecution.pendingActions]) : O), i = ({ senderType: P, senderId: _, content: O }) => Ls(P, _, O), a = ({ senderType: P, senderId: _, roomMessageId: O }) => O && `${P}:${_}:${O.toLowerCase()}`, c = this.getCollaborationRoom(), l = new Map(c.messages.map((P) => [P.messageId, P])), d = new Set(c.messages.map(({ messageId: P }) => P)), h = new Set(c.messages.map(a)), p = new Set(c.messages.map(n)), b = new Set(c.messages.map(i)), g = new Set(
      c.messages.flatMap((P) => {
        if (P.roomMessageId && !P.readOnlySideChat) return [];
        const _ = [n(P)];
        return P.readOnlySideChat && _.push(i(P)), _;
      })
    ), I = /* @__PURE__ */ new Map(), f = t.filter((P) => {
      const _ = l.get(P.messageId);
      if (_)
        return (_.turnTrace?.state !== P.turnTrace?.state || _.content !== P.content || _.orcaChatId !== P.orcaChatId) && I.set(P.messageId, P), !1;
      const O = a(P), N = n(P), u = i(P);
      return d.has(P.messageId) || (O ? h.has(O) || g.has(N) || g.has(u) : p.has(N) || P.readOnlySideChat && b.has(u)) ? !1 : (d.add(P.messageId), h.add(O), p.add(N), b.add(u), (!O || P.readOnlySideChat) && (g.add(N), P.readOnlySideChat && g.add(u)), !0);
    }), M = this.getAuthoritativeProject().id, A = this.projectLoadEpoch;
    if (f.length || I.size > 0) {
      const P = this.allocateNextRevision(), _ = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((O) => {
        if (O.id !== M) return O;
        const N = O.collaborationRoom ?? Oe(
          Qe(O.defaultResponderBotId),
          [],
          O.defaultResponderBotId
        ), L = [...I.size > 0 ? N.messages.map((T) => I.get(T.messageId) ?? T) : N.messages, ...f].map((T) => ({
          message: T,
          timestamp: Date.parse(T.createdAtIso) || 0
        }));
        return L.sort((T, U) => T.timestamp - U.timestamp), {
          ...O,
          revision: P,
          updatedAt: _,
          collaborationRoom: { ...N, messages: L.map(({ message: T }) => T) }
        };
      }), this.publishedRevision = P, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const w = () => this.isCurrentProject(M, A) && (o.isCurrent?.() ?? !0);
    for (const { messageId: P, turnTrace: _, readOnlySideChat: O } of t) {
      if (!w()) break;
      if (O || _?.turnId?.startsWith("side_") || !_?.actionExecution?.pendingActions?.some(({ type: U }) => U === "import_local_media")) continue;
      const N = this.getCollaborationRoom(), u = N.messages.find((U) => U.messageId === P);
      if (!u) continue;
      const L = u.turnTrace?.actionExecution;
      if (!L?.pendingActions?.some(({ type: U }) => U === "import_local_media") || N.executedActionBatchKeys?.includes(L.batchKey)) continue;
      const T = !!o.importMedia && (o.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        u,
        L,
        L.pendingActions,
        T ? o.importMedia : void 0,
        o.prepareMedia,
        !T,
        w
      );
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const { displayText: n, actions: i, warnings: a } = Ia(e.content);
    if (!i.length && !a.length)
      return this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const c = this.getAuthoritativeProject(), l = Ys(e.turnTrace.turnId, e.messageId);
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
    }, b = { ...e, content: n || "已收到时间轴动作。", turnTrace: { ...e.turnTrace, actionExecution: p } };
    return !d || t ? this.applyChatActions(b, p, i, o, t, d) : (this.commitChatActions(c, b, p), !0);
  }
  async adoptChatActions(e, o, t) {
    const n = this.history.current, i = n.collaborationRoom?.messages.find((c) => c.messageId === e), a = i?.turnTrace?.actionExecution;
    i && a?.pendingActions && Kt(a) && this.chatBatchReceipts.get(n.id, a.batchKey) !== "settled" && await this.applyChatActions(i, a, a.pendingActions, o, t);
  }
  async applySinglePendingMedia(e, o, t, n, i, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((Q) => Q.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((Q) => Q.requestId === o);
    if (!d || !h || !p) return { succeeded: !1 };
    const { filePath: b, targetTrack: g, startFrame: I, startSec: f, title: M, replaceTrack: A, parentDir: w } = p, P = {
      type: "import_local_media",
      filePath: b,
      targetTrack: g,
      startFrame: I,
      startSec: f,
      title: M,
      ...A !== void 0 ? { replaceTrack: A } : {}
    }, _ = async (Q, ae) => {
      const G = this.getAuthoritativeProject().collaborationRoom?.messages.find((pe) => pe.messageId === e) ?? d, C = G.turnTrace?.actionExecution ?? h, z = ae ? await ei([P], i, C.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const be = this.getAuthoritativeProject(), Re = be.collaborationRoom?.messages.find((pe) => pe.messageId === e) ?? G, ue = Re.turnTrace?.actionExecution ?? C, je = z ? (ue.pendingMediaAuthorizations ?? []).filter((pe) => pe.requestId !== o).concat(z.pending) : ue.pendingMediaAuthorizations, Ee = [...ue.pendingActions ?? [], ...z?.ready ?? []], Le = Ee.length + (je?.length ?? 0);
      return this.commitChatActions(be, Re, {
        ...ue,
        pendingMediaAuthorizations: je,
        pendingActions: Ee,
        proposalCount: Le,
        status: ue.appliedCount > 0 ? "applied" : Le ? "proposed" : "skipped",
        skippedCount: ue.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...ue.warnings ?? [], Q, ...z?.warnings ?? []])]
      }), { succeeded: !1 };
    }, O = Wr(l, p);
    if (O) return await _(O);
    const N = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!N.ok) return await _(N.error, N.refresh);
    const u = this.getAuthoritativeProject(), L = u.collaborationRoom?.messages.find((Q) => Q.messageId === e) ?? d, T = L.turnTrace?.actionExecution ?? h, U = si(u, [{ action: P, media: N.media }], o), j = $e(U.project);
    if (!U.appliedCount || !j.valid)
      return await _(U.warnings[0] ?? j.issues[0]?.message ?? "无法插入目标轨道。");
    const F = (T.pendingMediaAuthorizations ?? []).filter((Q) => Q.requestId !== o), q = (T.pendingActions?.length ?? 0) + F.length;
    let te;
    return this.commitChatActions(U.project, L, {
      ...T,
      pendingMediaAuthorizations: F,
      proposalCount: q,
      appliedCount: T.appliedCount + U.appliedCount,
      summaryZh: U.summaryZh,
      status: "applied"
    }, () => {
      const Q = n({ requestId: o, authorizeDirectory: t });
      return Q.ok ? !0 : (te = Q, !1);
    }), te ? await _(te.error, te.refresh) : { succeeded: !0, parentDir: w };
  }
  async confirmChatMedia(e, o, t, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((I) => I.messageId === e), h = d?.turnTrace?.actionExecution, p = h?.pendingMediaAuthorizations?.find((I) => I.requestId === o);
    if (!n || !a || !d || !h || !p) return;
    const b = JSON.stringify([c.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(b)) return;
    this.chatBatchesInFlight.add(b);
    const g = () => this.isCurrentChatSession(c.id, l);
    try {
      const I = await this.applySinglePendingMedia(e, o, t, n, i, a, g);
      if (!I.succeeded || !t || !I.parentDir || !g()) return;
      const M = (this.getAuthoritativeProject().collaborationRoom?.messages.find((A) => A.messageId === e)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? []).filter((A) => A.requestId !== o && A.parentDir === I.parentDir).map((A) => A.requestId);
      for (const A of M) {
        if (!g()) break;
        await this.applySinglePendingMedia(e, A, !1, n, i, a, g);
      }
    } finally {
      this.chatBatchesInFlight.delete(b);
    }
  }
  async confirmAllChatMedia(e, o, t, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((f) => f.messageId === e), h = d?.turnTrace?.actionExecution;
    if (!d || !h) return;
    const p = (h.pendingMediaAuthorizations?.length ?? 0) > 0, b = Kt(h);
    if (!p && !b || p && (!t || !i)) return;
    const g = JSON.stringify([c.id, h.batchKey]);
    if (this.chatBatchesInFlight.has(g)) return;
    this.chatBatchesInFlight.add(g);
    const I = () => this.isCurrentChatSession(c.id, l);
    try {
      const f = (h.pendingMediaAuthorizations ?? []).map((w) => w.requestId);
      for (const w of f) {
        if (!I()) break;
        await this.applySinglePendingMedia(e, w, o, t, n, i, I);
      }
      if (!I()) return;
      const M = this.getAuthoritativeProject().collaborationRoom?.messages.find((w) => w.messageId === e), A = M?.turnTrace?.actionExecution;
      M && A && A.pendingActions && Kt(A) && await this.applyChatActionsUnlocked(M, A, A.pendingActions, a, n, !1, I);
    } finally {
      this.chatBatchesInFlight.delete(g);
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
    const l = this.getAuthoritativeProject(), d = JSON.stringify([l.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(d)) return !1;
    this.chatBatchesInFlight.add(d);
    try {
      return await this.applyChatActionsUnlocked(e, o, t, n, i, a, c);
    } finally {
      this.chatBatchesInFlight.delete(d);
    }
  }
  async applyChatActionsUnlocked(e, o, t, n, i, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: h, pending: p, warnings: b } = await ei(t, i, o.batchKey);
    if (!c()) return !1;
    const { edits: g, warnings: I } = a ? { edits: [], warnings: [] } : await zr(h, n);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const f = this.getAuthoritativeProject(), M = f.collaborationRoom?.messages.find((u) => u.messageId === e.messageId) ?? e, A = M.turnTrace?.actionExecution ?? o, w = si(f, g, A.batchKey), P = a ? h : h.filter((u) => u.type === "propose_ai_generation"), _ = [...A.pendingMediaAuthorizations ?? [], ...p], O = P.length + _.length, N = A.appliedCount + w.appliedCount;
    return this.commitChatActions(w.project, M, {
      ...A,
      appliedCount: N,
      proposalCount: O,
      pendingActions: P,
      pendingMediaAuthorizations: _,
      skippedCount: A.skippedCount + b.length + I.length + w.warnings.length,
      warnings: [...A.warnings ?? [], ...b, ...I, ...w.warnings],
      summaryZh: w.appliedCount ? w.summaryZh : N ? A.summaryZh : O ? "待确认提案" : "未应用时间轴动作",
      status: N ? "applied" : O ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, o, t, n) {
    const i = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const g = $e(e);
      g.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...g.issues.map(({ code: I, message: f }) => `${I}: ${f}`)]
      }, e = i);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = (g, I) => {
      if (g.id !== e.id) return g;
      const f = g.collaborationRoom ?? { ...a, messages: [] }, M = { ...o, turnTrace: { ...o.turnTrace, actionExecution: I } };
      return {
        ...g,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...f,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...f.executedActionBatchKeys ?? [], t.batchKey])],
          messages: f.messages.some((A) => A.messageId === o.messageId) ? f.messages.map((A) => A.messageId === o.messageId ? M : A) : [...f.messages, M]
        }
      };
    }, h = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, p = d(i, h), b = ct.parse(d(e, t));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(b), this.history.patchSnapshots((g) => d(g, h)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => b }, p), this.publishedRevision = c, this.selectedClipId = b.selectedClipId ?? null, this.playhead = { ...b.playhead }, t.status === "applied") {
        const g = _o(i, b);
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
      this.syncChoreographerLiveState(b), this.emit();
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
    const c = qe.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), h = (p) => {
      const b = p.collaborationRoom;
      return p.id !== n.id || !b?.messages.some((g) => g.messageId === e) ? p : {
        ...p,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...b, messages: b.messages.map((g) => g.messageId === e ? c : g) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(h) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: h }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Qe(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = Do(e.content), i = Zt(n), a = i ? Oe() : this.getCollaborationRoom(t), c = !i && a.roomMode === "local_builtin_studio", l = Ca(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${$o(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, b = qe.parse({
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
      const T = c ? ka : "消息未发送，请通过 Orca 对话连接发送。", U = {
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
      return this.appendCollaborationMessages([b, U], t), {
        ok: !0,
        statusCode: 200,
        userMessage: b,
        replyMessage: U,
        routedToBotIds: b.routedToBotIds,
        summaryZh: T
      };
    }
    const g = l.routedToBotIds[0], f = t.find((T) => T.botId === g)?.displayName ?? "分镜导演", M = Date.now();
    let A, w = "", P = "ovs.timeline.inspect", _ = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const T = this.runDemoCostApprovalScenario();
      P = "ovs_plan_execution", _ = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${T.proposal.totalEstimatedCostUsd.toFixed(2)}`, w = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${T.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const T = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), U = l.slashCommand === "/grade" ? T || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? T || "副歌重拍再卡紧一点" : T || "优化当前片段节奏与画面表现", j = this.dispatchNaturalLanguageInstruction(U);
      A = j.patch?.patchId, P = j.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", _ = j.summaryZh, w = j.summaryZh;
    }
    const O = Math.max(4, Date.now() - M), N = `msg_b_${$o(`${p}:${g}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, L = qe.parse({
      messageId: N,
      senderType: "bot",
      senderId: g,
      senderName: f,
      content: l.isOfflineBuiltin ? `本地预览：${w}` : w,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: h,
      ...A ? { linkedProposalId: A } : {},
      turnTrace: {
        turnId: `turn_${N}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${f}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${f}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${f}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${N}`,
            toolName: P,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: u,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: O,
            status: "succeeded",
            outputSummary: _
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([b, L], t), {
      ok: !0,
      statusCode: 200,
      userMessage: b,
      replyMessage: L,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: w,
      ...A ? { linkedPatchId: A } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Oa(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Da(e, this.getAuthoritativeProject());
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
function ii(m, e) {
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
async function lc(m) {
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
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? h.length > 0 && !h.every((b) => d.message.includes(b)) ? `${d.message}（${h.join(" · ")}）` : d.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Wt(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Wt(l)
    };
  }
}
const Ht = 10 * 6e4, dc = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, No = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Ra,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function ni({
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
  initialTeamWizardTab: b = "import-group",
  initialProvisioningMode: g = "safe_bridge_guided",
  initialExistingGroups: I,
  initialPluginProposalsPopoverOpen: f = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: A = null,
  initialRoomMessages: w,
  initialVirtualGroupRelayStatus: P = null,
  initialTheme: _ = "dark",
  botClockNowMs: O
} = {}) {
  const N = k.useMemo(
    () => Pa(o),
    [o]
  ), u = k.useMemo(
    () => m ?? new cc(),
    [m]
  ), L = k.useRef(null), [T, U] = k.useState(
    () => u.getSnapshot()
  ), [j, F] = k.useState(t), [q, te] = k.useState(_), [Q, ae] = k.useState(
    a
  ), [De, G] = k.useState(0), C = _r(L, {
    leftHubActive: N.embedBotChat,
    rightDrawerOpen: Q
  }), [z, be] = k.useState(
    c
  ), [Re, ue] = k.useState(
    l
  ), [je, Ee] = k.useState(!1), [Le, pe] = k.useState(
    f
  ), [qt, Qt] = k.useState(
    h
  ), [Pi, ye] = k.useState(null), [Ri, xe] = k.useState("info"), [xi, Fe] = k.useState(null), [Jt, Vo] = k.useState(
    p
  ), [Ti, Mi] = k.useState(b), [Be, Xt] = k.useState(g), [zo, Ko] = k.useState(() => I ?? []), [_i, Wo] = k.useState(!1), [Ai, Je] = k.useState(!1), [Yt, Ei] = k.useState(null), pt = k.useRef(0), Tt = (s) => {
    pt.current++, Ei(s);
  }, [Bi, Se] = k.useState(null), [wi, Te] = k.useState("info"), [Ni, eo] = k.useState(!1), [$i, to] = k.useState(!1), [Oi, Ie] = k.useState(null), [qo, oo] = k.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [Qo, Jo] = k.useState(), Xe = k.useRef(), [Di, ji] = k.useState(
    null
  );
  k.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && ji(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [Li, Fi] = k.useState(null), [so, Xo] = k.useState({}), [Ui, Gi] = k.useState([]), [he, Hi] = k.useState("local"), [io, no] = k.useState([]), [Zi, Yo] = k.useState(!1), [ao, Mt] = k.useState([]), [Vi, es] = k.useState(!1), [Me, ro] = k.useState(null), [Ue, Ye] = k.useState(null), [ht, et] = k.useState(null), [zi, tt] = k.useState(!1), [Ki, _t] = k.useState([]), [Wi, At] = k.useState({}), [qi, ts] = k.useState(!1), [Et, Qi] = k.useState(!1), [Ji, co] = k.useState(!1), [Xi, os] = k.useState("soul"), [Yi, ss] = k.useState(null), [lo, Bt] = k.useState(P), Ce = k.useRef(0), is = k.useRef(null), me = k.useRef(/* @__PURE__ */ new Map()), wt = k.useRef(() => {
  });
  k.useEffect(() => {
    const s = is.current;
    s !== null && (s.projectId !== T.project.id || s.epoch !== T.projectChatEpoch || s.store !== u) && (Ce.current += 1, Bt(null)), is.current = {
      projectId: T.project.id,
      epoch: T.projectChatEpoch,
      store: u
    };
    const r = me.current;
    return () => {
      r.clear(), me.current = /* @__PURE__ */ new Map();
    };
  }, [T.project.id, T.projectChatEpoch, u]);
  const [en, tn] = k.useState([]), [Y, Nt] = k.useState(
    () => A && A.length > 0 ? A : Qe(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [on, ns] = k.useState(
    void 0
  ), [uo, po] = k.useState(
    n
  ), [mt, $t] = k.useState(
    i
  ), [sn, nn] = k.useState(null), [an, as] = k.useState("otio"), [ot, rn] = k.useState(!1), [ke, ge] = k.useState(
    d
  ), [cn, ln] = k.useState(50), [Ge, _e] = k.useState(null), [gt, He] = k.useState(null), [ho, Ot] = k.useState(!1), [mo, rs] = k.useState(!1), [cs, ls] = k.useState(!1), [dn, go] = k.useState({}), [ds, us] = k.useState(), st = k.useRef(!1);
  k.useEffect(() => {
    if (mt) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && rs(r);
    }).catch(() => {
      s && rs(!1);
    }), () => {
      s = !1;
    };
  }, [e, mt]);
  const [un, ps] = k.useState(!1), [pn, Z] = k.useState(null), [hn, J] = k.useState(null), [fe, Ze] = k.useState(
    M
  ), [hs, we] = k.useState(!1), [oe, Ve] = k.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [mn, gn] = k.useState(null), [fn, it] = k.useState(null), [vn, Dt] = k.useState(!1), [bn, ze] = k.useState(
    null
  );
  k.useEffect(() => (U(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    U(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && Ve((v) => v === r ? v : r);
  })), [u]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), v = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && Ve(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), it(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), S = e.onThemeChange((y) => {
      te(y);
    });
    return e.discoverStudioBots && !A ? (we(!0), e.discoverStudioBots({ activeProjectPath: oe }).then((y) => {
      if (!s) return;
      Xe.current = y.groupBindingSignature;
      const x = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      Ze(y), Nt(x), ns(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: x.filter(Fs).map((R) => R.botId)
      }, !1), u.syncDiscoveredStudioBots(x);
    }).catch(() => {
      s && Ze(No);
    }).finally(() => {
      s && we(!1);
    })) : e.probeOrcaHost && !M && (we(!0), e.probeOrcaHost().then((y) => {
      s && (Ze(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      s && Ze(No);
    }).finally(() => {
      s && we(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      s && (gn(y), y.boundProjectPath && Ve(y.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), v?.(), S();
    };
  }, [e, u, M]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && fe?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && Gi(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && fe?.runtimeReachable ? (Yo(!0), e.listInstalledAgentEngines({ environmentId: he }).then((r) => {
      !s || !Array.isArray(r) || (no(r), r.length > 0 && ro(
        (v) => v && r.some((S) => S.agentId === v) ? v : r.find((S) => S.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && no([]);
    }).finally(() => {
      s && Yo(!1);
    })) : fe?.runtimeReachable || (no([]), Mt([])), () => {
      s = !1;
    };
  }, [e, fe?.runtimeReachable, he]), k.useEffect(() => {
    if (!e?.listAgentEngineModels || !fe?.runtimeReachable || !Me) {
      Mt([]);
      return;
    }
    let s = !0;
    return es(!0), e.listAgentEngineModels({
      environmentId: he,
      agentId: Me
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      Mt(r);
      const v = r.find((S) => S.modelId === Ue) ?? r.find((S) => S.isDefault) ?? r[0];
      v ? (Ye(v.modelId), et(
        (S) => S && v.efforts.includes(S) ? S : v.defaultEffort ?? v.efforts[0] ?? null
      )) : (Ye(null), et(null));
    }).catch(() => {
      s && Mt([]);
    }).finally(() => {
      s && es(!1);
    }), () => {
      s = !1;
    };
  }, [e, fe?.runtimeReachable, he, Me]), k.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const v = r.target;
      v && (v.tagName === "INPUT" || v.tagName === "TEXTAREA" || v.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), k.useEffect(() => {
    if (typeof window > "u" || C.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', v = (R) => {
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
      const R = L.current ? [L.current, document] : [document];
      for (const $ of R) {
        if ($.querySelector(r))
          return !0;
        try {
          if ($.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, x = (R) => {
      R.key === "Escape" && (R.defaultPrevented || uo || mt || qt || Jt || z || Re || je || Le || v(R.target) || S(R.target) || typeof document < "u" && (v(document.activeElement) || S(document.activeElement)) || y() || (R.preventDefault(), C.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", x, !1), () => window.removeEventListener("keydown", x, !1);
  }, [
    C.expandedZone,
    C.restoreExpandedZone,
    uo,
    mt,
    qt,
    Jt,
    z,
    Re,
    je,
    Le
  ]), k.useEffect(() => {
    if (!ho) return;
    const s = T.project.settings.fps, r = Ar(T.project, 15), v = setInterval(() => {
      const S = u.getSnapshot().project.playhead.value, y = S + 2 >= r ? 0 : S + 2;
      u.scrubPlayhead(K(y, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(v);
  }, [ho, T.project.settings.fps, u]);
  const { project: B } = T, Ne = Pt(B), fo = Ne?.id === ds?.clipId ? Ne?.takes.find((s) => s.id === ds?.takeId) : void 0, yn = Ne && fo ? { ...Ne, mediaRef: fo.mediaRef } : Ne, ms = B.nodeGraphs.find((s) => s.id === Ne?.nodeGraphId) ?? B.nodeGraphs[0] ?? null, ft = B.pendingBotPatches ?? [], gs = async (s) => {
    if (!(cs || !e?.importMediaFiles)) {
      ls(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || u.getSnapshot().project.id !== B.id) return;
        if (u.importMediaFiles(r)) {
          go((S) => ({ ...S, ...Object.fromEntries(r.map((y) => [y.filePath, y.playbackUrl])) }));
          const v = Pt(u.getSnapshot().project);
          v && u.scrubPlayhead(v.timelineStart), Z(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        J(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        ls(!1);
      }
    }
  }, fs = (s, r) => {
    const v = s.takeCandidates ?? [];
    u.addFalTakeCandidates(v, r), go((S) => ({
      ...S,
      ...Object.fromEntries(v.flatMap((y) => {
        const x = s.playbackUrls?.[y.id];
        return x ? [[y.mediaRef.uri, x]] : [];
      }))
    }));
  }, Sn = async (s) => {
    if (!mo || !e?.falRunQueue || st.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    st.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && u.getSnapshot().project.id === s.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), fs(r, s.durationSec ?? 5)), r;
    } finally {
      st.current = !1;
    }
  }, In = async () => {
    if (st.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !mo || !r) {
      const R = await u.executeActivePlanDemo();
      R && Z(`离线演示 · ${R.messageZh}`);
      return;
    }
    const v = B.modelPoolConfig ?? Oo, S = Ba(v.customFalEndpoints).filter((R) => R.modality === "video" && v.enabledModelIds.includes(R.modelId));
    st.current = !0;
    const y = [];
    let x = "";
    try {
      Z("正在生成真实候选镜头…");
      const R = await u.executeActivePlanWithFal(async ($, E) => {
        const D = S.find((le) => le.modelId === $.providerId) ?? S.find((le) => le.category === "text-to-video");
        if (!D)
          return x = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: x } };
        const V = Math.min(45, Math.max(2, E?.clipDurationSec ?? 5)), H = E?.params, X = await e.falRunQueue({
          projectId: B.id,
          clipId: $.targetClipIds[0] ?? "new-shot",
          prompt: E?.prompt || $.labelZh,
          endpointIds: [D.modelId],
          durationSec: V,
          resolution: "480p",
          confirmedMaxCostUsd: $.estimatedCostUsd,
          startImageUrl: typeof H?.startImageUrl == "string" ? H.startImageUrl : void 0,
          videoUrl: typeof H?.videoUrl == "string" ? H.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return X.ok ? y.push({ result: X, durationSec: V }) : x = X.messageZh, {
          ledger: X.ledgerEntry,
          result: {
            ok: X.ok,
            actualCostUsd: X.settledCostUsd,
            outputUri: X.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: X.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== B.id) return;
      for (const $ of y) fs($.result, $.durationSec);
      Z(x || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      J(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      st.current = !1;
    }
  }, Ke = B.pendingNeedsMeCards ?? [], vs = B.conflictSessions ?? [], bs = B.conflictAuditLog ?? [], vt = k.useMemo(
    () => Er(
      B.botPresence,
      T.ephemeralBotPresence
    ),
    [B.botPresence, T.ephemeralBotPresence]
  ), Cn = B.botActions ?? [];
  k.useEffect(() => (u.setCursorsPaused(ot), () => {
    u.setCursorsPaused(!0);
  }), [u, ot]);
  const [kn, ys] = k.useState(
    () => O ?? Date.now()
  ), vo = O ?? kn;
  k.useEffect(() => {
    if (O !== void 0 || ot || vt.length === 0) return;
    ys(Date.now());
    const s = setInterval(() => {
      ys(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [O, ot, vt]);
  const Pn = vt.filter(
    (s) => Br(s, vo)
  ).length, bo = gt?.patch ?? (Ge ? ft.find((s) => s.patchId === Ge) : ft.find((s) => !!s.gradeParams)) ?? null;
  k.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of Ke)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, Ke]);
  const yo = k.useMemo(() => {
    const s = B.collaborationRoom ?? Oe(
      Y,
      w ?? [],
      B.defaultResponderBotId
    );
    return s.messages.length === 0 && w && w.length > 0 ? { ...s, messages: [...w] } : s;
  }, [
    B.collaborationRoom,
    B.defaultResponderBotId,
    Y,
    w
  ]), re = yo.defaultResponderBotId ?? B.defaultResponderBotId ?? Y.find((s) => s.isDefaultLead)?.botId ?? Y[0]?.botId ?? null, Rn = Y.find((s) => s.botId === re) ?? null, se = k.useMemo(
    () => Y.filter(Fs),
    [Y]
  ), Ae = re ?? se[0]?.botId ?? null, nt = Ae ? Wi[Ae] ?? null : null;
  k.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = B.id;
    return Jo(void 0), ii(async (v) => {
      const S = u.getSnapshot().projectLoadEpoch, y = Xe.current, x = pt.current, R = await s({ projectId: r }), $ = () => v() && u.isCurrentProject(r, S) && x === pt.current;
      if ($() && !R.stale && !R.error && y === Xe.current) {
        Xe.current = R.bindingSignature, Jo(R.groupTitle);
        const E = me.current;
        for (const D of R.messages) {
          if (D.senderType !== "bot" || !D.content.trim() || D.turnTrace && D.turnTrace.state !== "done") continue;
          const V = D.turnTrace ? `msg_orca_${D.turnTrace.turnId}` : D.messageId, H = E.get(V);
          !H || H.target.botId !== D.senderId || (E.delete(V), u.updateCollaborationMessageTurnState(V, "done", {
            recordHistory: !1,
            content: D.messageId === V ? D.content : `「${H.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => $() && R.bindingSignature === Xe.current
        });
      }
    }, 3e3);
  }, [e, u, B.id, T.projectChatEpoch, Yt]);
  const Ss = se.length > 0;
  k.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Ss))
      return ii(async (r) => {
        const v = u.getSnapshot().projectLoadEpoch, S = pt.current, y = await s({ projectId: B.id });
        r() && !y.stale && S === pt.current && u.isCurrentProject(B.id, v) && u.setTeamLiveStatus(y.members);
      }, 2e3);
  }, [e, u, B.id, T.projectChatEpoch, Ss, Yt]), k.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = me.current;
    let v = !1, S = !1, y, x = 1 / 0;
    const R = () => !v && u.isCurrentChatSession(B.id, T.projectChatEpoch), $ = async (V, H, X = !1, le) => {
      if (!R() || le !== void 0 && Ce.current !== le)
        return;
      const { turnTag: We, botName: ne } = V.target, W = H.status === "working";
      if (H.interimText?.trim() && (V.interimText = H.interimText), H.status === "failed") {
        if (!X && !dc.test(H.error ?? "") && ++V.failures < 3) return;
        V.blocked = !0;
      } else
        V.failures = 0, W && (V.expiresAt = Math.min(V.maxWallClockAt, Date.now() + Ht));
      const de = H.activitySteps?.length ? H.activitySteps : void 0, ie = de?.map((Pe) => Pe.kind === "tool" && Pe.state === "running").lastIndexOf(!0) ?? -1, It = H.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : ie >= 0 ? `正在运行：${de?.[ie]?.label}（第 ${ie + 1} 步）` : `正在思考下一步…${de?.length ? `（已记录 ${de.length} 步）` : ""}`, Po = `msg_orca_${We}`, jt = {
        recordHistory: !1,
        content: W ? V.interimText : H.status === "done" ? H.replyText || `「${ne}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [V.interimText, `无法获取「${ne}」的回复：${H.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...de ? { activitySteps: de } : {},
          thinkingSummary: W ? It : void 0,
          agentStatusDetail: H.agentStatusDetail ?? (W ? "thinking" : H.status),
          completedAtMs: W ? void 0 : Date.now()
        },
        toolCalls: H.toolCalls.length ? H.toolCalls.map(({ name: Pe, state: Lt }, Ro) => ({
          callId: `${We}_${Ro}`,
          toolName: Pe,
          argsPreview: "",
          outputSummary: Lt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Lt) ? "failed" : /done|success|complete|finish/i.test(Lt) ? "succeeded" : W ? "running" : "interrupted"
        })) : void 0
      };
      if (H.status === "done") {
        const Pe = u.getCollaborationRoom().messages.find((Ro) => Ro.messageId === Po);
        (!Pe?.turnTrace || await u.receiveChatActionReply({
          ...Pe,
          content: jt.content ?? Pe.content,
          turnTrace: { ...Pe.turnTrace, ...jt.trace, state: "done", toolCalls: jt.toolCalls ?? Pe.turnTrace.toolCalls }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (le === void 0 || Ce.current === le) && r.delete(Po);
      } else u.updateCollaborationMessageTurnState(Po, W ? "working" : "blocked", jt);
    }, E = (V) => {
      if (!R() || S || ![...r.values()].some((X) => !X.blocked)) return;
      const H = Date.now() + V;
      H >= x || (clearTimeout(y), x = H, y = setTimeout(() => {
        x = 1 / 0, D();
      }, V));
    }, D = async () => {
      if (!(S || !R())) {
        S = !0;
        try {
          const V = [...r.values()].filter((X) => X.blocked ? !1 : Date.now() < X.expiresAt ? !0 : ($(X, { ...X.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), H = (X) => r.has(`msg_orca_${X.turnTag}`);
          for (let X = 0; X < V.length && R(); X += 5) {
            const le = V.slice(X, X + 5).filter(({ target: W }) => H(W));
            if (!le.length) continue;
            const We = Ce.current, ne = await s.call(e, { targets: le.map(({ target: W }) => W) }).catch((W) => ({
              ok: !1,
              error: W instanceof Error ? W.message : String(W)
            }));
            if (!R() || Ce.current !== We) return;
            for (const W of le) {
              if (!H(W.target) || Ce.current !== We) continue;
              const de = ne.ok ? ne.replies.find((ie) => ie.requestId === W.target.requestId && ie.botId === W.target.botId) : void 0;
              await $(
                W,
                de ?? {
                  ...W.target,
                  status: "failed",
                  toolCalls: [],
                  error: ne.ok ? "Orca 未返回对应回执。" : ne.error
                },
                !ne.ok && "stale" in ne && ne.stale,
                We
              );
            }
            if (ne.ok && R() && Ce.current === We && (ne.relayStatus && Bt(ne.relayStatus), ne.relayedTargets?.length)) {
              const W = Date.now(), de = [];
              for (const ie of ne.relayedTargets) {
                const It = `msg_orca_${ie.turnTag}`;
                r.has(It) || (r.set(It, {
                  target: ie,
                  expiresAt: W + Ht,
                  maxWallClockAt: W + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), de.push({
                  messageId: It,
                  senderType: "bot",
                  senderId: ie.botId,
                  senderName: ie.botName,
                  content: `已接力发送给「${ie.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [ie.botId],
                  sourceCarrier: o,
                  turnTrace: {
                    turnId: ie.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: ie.chatId,
                    startedAtMs: W,
                    ...ie.environment ? { orcaChatEnvironment: ie.environment } : {}
                  },
                  createdAtIso: new Date(W).toISOString()
                }));
              }
              de.length > 0 && (u.appendCollaborationMessages(de, Y, !1), E(500));
            }
          }
        } finally {
          S = !1, E(1e3);
        }
      }
    };
    return wt.current = E, E(500), () => {
      v = !0, clearTimeout(y), wt.current = () => {
      };
    };
  }, [e, B.id, T.projectChatEpoch, u]);
  const xn = k.useMemo(
    () => xa({
      roomMode: se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!fe?.runtimeReachable,
      linkedBotCount: se.length
    }),
    [se.length, fe?.runtimeReachable]
  );
  k.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: oe,
      activeProjectRevision: B.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: re,
      linkedStudioBots: se.map((s) => s.botId),
      permissionMode: B.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Ke.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    oe,
    B.revision,
    o,
    re,
    se,
    B.permissionMode,
    Ke
  ]);
  const at = () => {
    if (e?.discoverStudioBots) {
      we(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: oe
      }).then((s) => {
        Xe.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Ze(s), Nt(r), ns(s?.probeDurationMs), u.syncDiscoveredStudioBots(r), ye(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        we(!1);
      });
      return;
    }
    Co();
  }, Tn = (s, r, v) => {
    const y = Y.find((x) => x.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: y,
        projectPath: oe,
        action: r,
        attachVideoStudioMcp: v
      }).then((x) => {
        Fe(null), xe(x.ok ? "success" : "error"), ye(x.messageZh), x.ok && at();
      });
      return;
    }
    Nt(
      (x) => x.map((R) => {
        if (R.botId !== s) return R;
        const $ = r === "bind", E = $ && (R.signals.hasVideoStudioMcp || !!v);
        return {
          ...R,
          linkState: $ ? E ? "linked_ready" : "needs_mcp_setup" : R.signals.hasVideoStudioMcp || R.signals.installedOvsSkills.length > 0 || R.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...R.signals,
            hasVideoStudioMcp: E,
            explicitProjectBinding: $
          }
        };
      })
    ), Fe(null), xe("success"), ye(
      r === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, Is = () => {
    const s = Y.filter(
      (x) => x.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((x) => x.linkState !== "unrelated_hidden"), v = s.filter((x) => x.linkState === "unrelated_hidden"), S = (x) => ({
      botId: x.botId,
      displayName: x.displayName,
      agent: x.agent,
      specialtySummary: x.specialtySummary,
      hasVideoStudioMcp: x.signals.hasVideoStudioMcp,
      installedOvsSkills: [...x.signals.installedOvsSkills],
      soulCapabilityTag: x.signals.soulCapabilityTag,
      paused: x.paused,
      linkState: x.linkState,
      ...x.hostLabel !== void 0 ? { hostLabel: x.hostLabel } : {},
      ...x.isRemoteHost !== void 0 ? { isRemoteHost: x.isRemoteHost } : {},
      ...x.server !== void 0 ? { server: x.server } : {}
    }), y = [];
    return r.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Be,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(S)
    }), v.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Be,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: v.map(S)
    }), y;
  }, Cs = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Wo(!0), Ie(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Be),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        Xt(s), Ko(
          r.length > 0 ? r : Is()
        );
      }).catch((s) => {
        Ie(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Wo(!1);
      });
      return;
    }
    I || Ko(Is());
  }, So = (s) => {
    Mi(s), Ie(null), Se(null), Vo(!0), Cs();
  }, Mn = (s) => {
    if (Ie(null), e?.importOrcaGroupToProject) {
      Je(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: oe
      }).then((E) => {
        Tt(E), oo(E.groupName), Te("success"), Se(
          E.messageZh ?? `已成功接入并绑定团队「${E.groupName}」。`
        ), E.defaultResponderBotId && u.setDefaultResponderBotId(E.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: E.linkedBotIds
        }), at();
      }).catch((E) => {
        Ie(
          E instanceof Error ? E.message : "接入团队失败"
        );
      }).finally(() => {
        Je(!1);
      });
      return;
    }
    const r = zo.find((E) => E.groupId === s.groupId), v = [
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
    ], S = new Map(v.map((E) => [E.botId, E])), y = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((E) => S.get(E)).filter((E) => !!E) : r?.members ?? [];
    if (y.length === 0) {
      Ie("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const x = y.find((E) => E.botId === s.defaultResponderBotId) ?? y[0], R = s.groupName ?? r?.name ?? "Orca 协作群", $ = y.map((E) => E.displayName);
    oo(R), x && u.setDefaultResponderBotId(x.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((E) => E.botId)
    }), Tt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Be,
      groupName: R,
      linkedBotIds: y.map((E) => E.botId),
      defaultResponderBotId: x?.botId ?? null,
      memberStatuses: y.map((E, D) => ({
        roleKey: `group-member-${D + 1}`,
        requestedName: E.displayName,
        displayName: E.displayName,
        botId: E.botId,
        state: E.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: E.botId === x?.botId,
        hasVideoStudioMcp: E.hasVideoStudioMcp
      })),
      ...Be === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Us(
          R,
          $,
          oe
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${y.length} 位成员：${$.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    }), Te("success"), Se(
      `已接入团队「${R}」（共 ${y.length} 位成员：${$.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    );
  }, ks = async (s) => {
    Tt(s), Xt(s.modeUsed), oo(s.groupName);
    const r = s.linkedBotIds.length, v = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || v) {
      eo(!1), Te("success"), Se(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && at();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await rt(S) : !1) ? (eo(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (Te("info"), Se(
      s.targetHintZh ?? s.messageZh ?? Ft
    )) : (Te("warning"), Se(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (Te("info"), Se(
      s.targetHintZh ?? s.messageZh ?? Ft
    ))) : (eo(!0), Te("warning"), Se(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && at();
  }, _n = (s) => {
    if (Ie(null), e?.provisionTeamFromTemplate) {
      Je(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: oe
      }).then((D) => ks(D)).catch((D) => {
        Ie(
          D instanceof Error ? D.message : "生成建队指令失败"
        );
      }).finally(() => {
        Je(!1);
      });
      return;
    }
    const r = _a(s.templateId);
    if (!r) return;
    const v = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((D) => s.selectedRoleKeys.includes(D.roleKey)) : r.members, S = s.groupName?.trim() || r.defaultGroupName, y = v.map((D, V) => {
      const H = s.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName;
      return {
        roleKey: D.roleKey,
        requestedName: H,
        displayName: H,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? D.roleKey === s.defaultLeadRoleKey : V === 0,
        hasVideoStudioMcp: !1
      };
    }), x = v.map((D, V) => ({
      name: s.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName,
      purpose: D.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? D.roleKey === s.defaultLeadRoleKey : V === 0
    })), R = Aa({
      groupName: S,
      members: x,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), $ = x.map(
      (D) => Ea({
        name: D.name,
        purpose: D.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), E = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: Ft,
      offerCommands: $,
      modeUsed: Be,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...Be === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Us(
          S,
          y.map((D) => D.displayName),
          oe
        )
      } : {},
      messageZh: Ft
    };
    ks(E);
  }, An = (s) => {
    if (Ie(null), e?.refreshTemplateProvisioningStatus) {
      Je(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: oe
      }).then((r) => {
        Tt(r), Xt(r.modeUsed);
        const v = r.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        Te(v > 0 ? "success" : "info"), Se(
          r.messageZh ?? `已刷新：当前已就绪 ${v} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && at();
      }).catch((r) => {
        Ie(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Je(!1);
      });
      return;
    }
    Te("info"), Se(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, En = (s, r) => {
    const v = async (S) => {
      if (!S.ok) {
        Fe(S.botPromptText || null), xe("error"), ye(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        to(!1), Fe(null), xe("success"), ye(S.messageZh);
        return;
      }
      if (Fe(S.botPromptText), !await rt(S.botPromptText)) {
        to(!0), xe("warning"), ye(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (to(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        xe("warning"), ye(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      xe("info"), ye(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((S) => v(S)).catch((S) => {
        Fe(null), xe("error"), ye(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = Ta({ name: s, purpose: r }), y = Ma(s);
      v({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: y,
        messageZh: y
      });
    } catch (S) {
      Fe(null), xe("error"), ye(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Ps = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: se.map((v) => v.botId)
    }), Nt(
      (v) => v.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const r = Y.find((v) => v.botId === s);
    Z(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Io = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: oe ?? B.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const v = await e.openOrcaApp();
        r = v.ok ? "已打开 Orca 桌面端。" : v.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (v) {
      r = `无法打开 Orca：${v instanceof Error ? v.message : String(v)}`;
    }
    return Fi(r), r;
  }, Rs = (s, r) => {
    if (!Et || Do(s) || r && r.length > 0) return !1;
    const v = [
      ...Y,
      ...Qe(re)
    ].flatMap(
      (S) => [S.botId, S.displayName, S.displayName.replace(/\s+/g, ""), S.alias, S.mentionHandle].filter((y) => !!y).map((y) => y.trim().replace(/^@/, "").toLowerCase())
    );
    return wa(s, v).length === 0;
  }, xs = j === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", bt = async (s, r) => {
    if (Rs(r.content, r.explicitMentions)) {
      J(xs);
      return;
    }
    const v = me.current, S = () => me.current === v && u.isCurrentChatSession(B.id, T.projectChatEpoch);
    if (!S()) return;
    Xo(({ [s]: x, ...R }) => R);
    let y;
    try {
      const x = B.tracks.flatMap((E) => E.clips), R = r.rotateOnModelChange ?? zi, $ = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        ...he && !r.environmentId ? { environmentId: he } : {},
        ...nt && !R && !r.preferredSessionId && Ae ? {
          preferredSessionId: nt,
          preferredSessionBotId: Ae
        } : {},
        ...Me && !r.agentId ? { agentId: Me } : {},
        ...Ue && !r.modelId ? { modelId: Ue } : {},
        ...ht && !r.effort ? { effort: ht } : {},
        ...R ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: B.name.slice(0, 256),
          width: B.settings.width,
          height: B.settings.height,
          fps: B.settings.fps,
          clipCount: x.length,
          durationSec: x.reduce((E, D) => Math.max(
            E,
            ut(D.timelineStart) + ut(D.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Et ? void 0 : re ?? void 0,
          liveProject: B
        }
      });
      if (!S()) return;
      if (R && $?.ok && tt(!1), $?.dispatchedTargets?.length) {
        const E = Date.now();
        At((D) => {
          const V = { ...D };
          for (const H of $.dispatchedTargets)
            H.botId && H.chatId && (V[H.botId] = H.chatId);
          return V;
        });
        for (const D of $.dispatchedTargets)
          v.set(`msg_orca_${D.turnTag}`, {
            target: D,
            expiresAt: E + Ht,
            maxWallClockAt: E + 60 * 6e4,
            failures: 0,
            blocked: !1
          });
        u.appendCollaborationMessages($.dispatchedTargets.map((D) => ({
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
        })), Y, !1), wt.current(500);
      }
      $?.failedTargets?.length ? y = {
        error: $.error || $.messageZh,
        errorCode: $.errorCode,
        recoverableActions: $.recoverableActions,
        botIds: $.failedTargets.map(({ botId: E }) => E)
      } : !$?.ok || !$.messageId ? y = {
        error: $?.error ?? $?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: $?.errorCode,
        recoverableActions: $?.recoverableActions
      } : $.dispatchedTargets?.length || (y = { messageId: $.messageId });
    } catch (x) {
      y = { error: x instanceof Error ? x.message : String(x), botIds: r.explicitMentions };
    }
    if (y && S()) {
      const x = y;
      Xo((R) => ({ ...R, [s]: x }));
    }
  }, Bn = async () => {
    Ce.current += 1;
    const s = Ce.current;
    for (const [r] of me.current)
      u.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (me.current.clear(), Bt(
      (r) => r ? {
        ...r,
        cancelled: !0,
        queuedTargets: [],
        activeRelays: [],
        stoppedReason: "user_stopped",
        updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
      } : null
    ), e?.stopTeamCollaboration) {
      const r = await e.stopTeamCollaboration({
        projectId: B.id,
        ...lo?.activeChainId ? { rootUserMessageId: lo.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Ce.current === s && u.isCurrentChatSession(B.id, T.projectChatEpoch) && Bt(r.relayStatus);
    }
    Z("已停止团队协作，后续接力已取消。");
  }, Ts = k.useRef(/* @__PURE__ */ new Set()), Ms = B.name && B.name.trim() && B.name.trim() !== "未命名工程" ? B.name.trim().toLowerCase().slice(0, 48) : "commercial-video", yt = async (s) => {
    J(null);
    const r = Do(s.content);
    if (r === "/handoff-orca") {
      await Io();
      return;
    }
    if (Rs(s.content)) {
      J(xs);
      return;
    }
    const v = `${B.id}:${T.projectChatEpoch}`, S = B.tracks.every(($) => $.clips.length === 0), y = yo.messages.length > 0;
    let x = s.content;
    if (!Zt(r) && S && !y && !Ts.current.has(v) && (Ts.current.add(v), e?.manageAestheticSim))
      try {
        const $ = await e.manageAestheticSim({
          action: "query",
          scopeTag: Ms,
          limit: 5
        });
        if (!u.isCurrentChatSession(B.id, T.projectChatEpoch))
          return;
        if ($.ok && $.rules.length > 0) {
          const E = Wa($.rules);
          E && !x.includes("[OVS-Aesthetic-SIM]") && (x = `${E}

${x}`);
        }
      } catch {
      }
    if (!Zt(r) && se.length > 0) {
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
      }], Y, !1), await bt($, { ...s, content: x });
      return;
    }
    const R = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      Qe(re)
    );
    if (!R.ok) {
      J(R.messageZh);
      return;
    }
    Zt(r) && Z(R.summaryZh), R.linkedPatchId && _e(R.linkedPatchId);
  }, Co = () => {
    if (!e?.probeOrcaHost) {
      Ze(No);
      return;
    }
    we(!0), e.probeOrcaHost().then((s) => {
      Ze(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      we(!1);
    });
  }, _s = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Co();
    });
  }, ko = async () => {
    const s = oe ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (Ve(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), it(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((v) => {
        u.setGitHubBinding(v);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, wn = async () => {
    Dt(!0), ze(null);
    try {
      const s = await ko();
      if (!s)
        return ze(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return ze(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return ze(Wt(s)), null;
    } finally {
      Dt(!1);
    }
  }, As = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), Ve(s.filePath), it(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, Es = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, oe, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== oe && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), Ve(r.filePath), it(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, Nn = (s) => {
    ps(!0), J(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const v = (/* @__PURE__ */ new Date()).toISOString(), S = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: ve["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: v
      };
      u.appendCollaborationMessages([S], Y), Z(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && _e(r.patchIds[0]);
    }).finally(() => {
      ps(!1);
    });
  }, $n = (s, r) => {
    Dt(!0), ze(null), lc({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: oe,
      bindProject: ko
    }).then((v) => {
      ze(v.statusMessage);
    }).catch((v) => {
      ze(Wt(v));
    }).finally(() => {
      Dt(!1);
    });
  }, Bs = (s) => {
    J(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      J(r.error ?? "采纳提案失败");
      return;
    }
    Ge === s && _e(null), Z("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, St = async (s, r, v) => {
    if (J(null), s.providerBudgetRequest) {
      const S = s.providerBudgetRequest;
      if (r.actionType === "cancel") {
        u.removePendingNeedsMeCard(s.decisionId), Z(
          j === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
        );
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
        const y = r.payload?.maxBudgetCeilingUsd, x = typeof y == "number" && Number.isFinite(y) && y > 0 ? y : S.recommendedCeilingUsd;
        if (!e?.approveUniversalProviderBudget) {
          J(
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
            maxBudgetCeilingUsd: x,
            decisionId: s.decisionId
          });
          if (!R.ok) {
            J(R.messageZh);
            return;
          }
          u.removePendingNeedsMeCard(s.decisionId), Z(
            j === "zh-CN" ? `已授权 ${S.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${S.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
          );
          const $ = se.find((D) => D.botId === re) ?? se[0], E = Et && $ ? `@${$.displayName} ` : "";
          yt({
            content: `${E}已批准 ${S.modelId} 单次预算上限 $${R.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${R.approvalToken} 继续执行。`,
            deliveryMode: "steer_now"
          });
        } catch (R) {
          J(
            R instanceof Error ? R.message : j === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
          );
        }
        return;
      }
      return;
    }
    if (r.actionType === "apply_conflict_candidate" && s.conflictId) {
      const S = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, y = u.resolveConflict({
        conflictId: s.conflictId,
        executionMode: "manual_apply",
        expectedRevision: u.getSnapshot().project.revision,
        actor: "human-workbench",
        chosenCandidateId: S
      });
      y.ok ? (He(null), Z(
        `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
      )) : J(y.messageZh);
      return;
    }
    if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
      const S = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
      if (S) {
        if (r.actionType === "cancel")
          u.rejectTimelineEditProposal(S), Z("已取消本次时间线提案，原镜头保持不变。");
        else if (r.actionType === "approve_plan") {
          const x = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !0,
            approvedDecisionId: s.decisionId
          });
          x.ok ? Z("已应用时间线提案，可随时按 Cmd+Z 撤销。") : J(x.messageZh);
        } else {
          const x = u.applyTimelineEditProposal(S, {
            actor: "human-workbench",
            needsMeApproved: !1
          });
          x.ok ? Z("已应用时间线提案，可随时按 Cmd+Z 撤销。") : J(x.messageZh);
        }
        return;
      }
      const y = u.getSnapshot().activeExecutionPlan;
      if (y && (!s.planId || y.planId === s.planId)) {
        const x = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, R = u.approveExecutionPlan({
          plan: y,
          action: r.actionType,
          ...v ? { stepOverrides: v } : {},
          ...x !== void 0 ? { raisedRunCostCapUsd: x } : {}
        });
        if (!R.ok) {
          J(R.messageZh);
          return;
        }
        if (R.cancelled) {
          Z(R.messageZh);
          return;
        }
        In();
        return;
      }
      if (r.payload?.redoBots) {
        u.dismissNeedsMeCard(s.decisionId), Z("已通知 Bots 按质检要求重新生成候选方案。");
        return;
      }
      u.dismissNeedsMeCard(s.decisionId), Z("已按你的选择处理待决策项。");
    }
  }, ws = (s, r) => {
    const v = r.trim();
    if (!v) return;
    if (v.includes("本地") || v.includes("免费") || v.includes("0")) {
      const y = s.options.find((x) => x.actionType === "downgrade_local");
      if (y) {
        St(s, y);
        return;
      }
    }
    if (v.includes("取消") || v.includes("停止") || v.includes("保留")) {
      const y = s.options.find((x) => x.actionType === "cancel");
      if (y) {
        St(s, y);
        return;
      }
    }
    const S = s.options.find((y) => y.recommended) ?? s.options[0];
    S && (St(s, S), Z(`已收到自由回复「${v}」，按推荐路径继续执行。`));
  }, Ns = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      J(r.messageZh);
      return;
    }
    J(null), Z(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, On = async (s, r) => {
    let v = r?.overlayAssets;
    if (s === "local-render" && !v && e?.captureOverlayAssets) {
      const y = u.getSnapshot().project, x = u.exportProvider.createDefaultLocalRenderSpec(y, r?.localRender);
      v = await e.captureOverlayAssets(y, x, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(s, { ...r, overlayAssets: v });
    const S = u.getSnapshot().lastExportPreview;
    if (e && S) {
      const y = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${S.fileName}.txt` : S.fileName,
        mimeType: S.mimeType,
        ...y ? { bytes: y.encode(S.content) } : {}
      });
    }
  }, rt = async (s) => {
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
  return /* @__PURE__ */ ee.jsxs(
    "div",
    {
      ref: L,
      className: `workbench-root aio-workbench-root ${N.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: C.layoutStyle,
      "data-theme": q,
      "data-locale": j,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(N.embedBotChat),
      "data-resizing": String(C.isResizing),
      "data-expanded-zone": C.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ ee.jsx(
          wr,
          {
            projectName: B.name,
            locale: j,
            carrierMode: o,
            linkedGroupLabel: qo ?? (se.length > 0 ? `Orca 协作群 · ${se.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Rn?.displayName ?? null,
            splitCompareOpen: ke,
            pluginProposalsOpen: Le,
            orcaConnection: B.orcaConnection,
            orcaHostProbe: fe,
            activeBotCount: Pn,
            pendingProposalCount: ft.length,
            pendingNeedsMeCount: Ke.length,
            githubBinding: B.githubBinding,
            orcaPopoverOpen: z,
            githubPopoverOpen: Re,
            systemPopoverOpen: je,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              Ee(!1), pe(!1), be((s) => !s);
            },
            onToggleGitHubPopover: () => {
              Ee(!1), pe(!1), ue((s) => !s);
            },
            onToggleSplitCompare: () => ge((s) => !s),
            onTogglePluginProposals: () => {
              Ee(!1), pe((s) => !s);
            },
            onOpenExportModal: () => {
              as("otio"), po(!0);
            },
            onToggleLocale: () => F((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              be(!1), ue(!1), pe(!1), Ee((s) => !s);
            }
          }
        ),
        !N.embedBotChat && /* @__PURE__ */ ee.jsx(
          ja,
          {
            open: Le,
            locale: j,
            pendingPatches: ft,
            pendingNeedsMeCards: Ke,
            activeExecutionPlan: T.activeExecutionPlan,
            conflictSessions: vs,
            autoApprovePolicy: B.autoApprovePolicy,
            conflictAuditLog: bs,
            rolledBackAuditIds: B.rolledBackAuditIds ?? [],
            activeComparePatchId: ke ? bo?.patchId ?? null : null,
            activeCompareCandidateId: ke ? gt?.candidateId ?? null : null,
            onClose: () => pe(!1),
            onAcceptPatch: Bs,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), Ge === s && _e(null);
            },
            onToggleComparePatch: (s) => {
              He(null), ke && Ge === s ? ge(!1) : (_e(s), ge(!0));
            },
            onSelectNeedsMeOption: St,
            onFreeformNeedsMeReply: ws,
            onToggleSplitCompareCandidate: (s, r) => {
              ke && gt?.candidateId === s ? (ge(!1), He(null)) : (_e(null), He({ candidateId: s, patch: r }), ge(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Ns
          }
        ),
        /* @__PURE__ */ ee.jsx(
          La,
          {
            open: z,
            locale: j,
            projectName: B.name,
            orcaHostProbe: fe,
            orcaConnection: B.orcaConnection,
            orcaGroupTitle: Qo,
            discoveredBots: Y,
            boundProjectPath: oe,
            probing: hs,
            onClose: () => be(!1),
            onRecheckHost: Co,
            onOpenOrcaApp: Io,
            onImportTeam: () => {
              be(!1), So("import-group");
            },
            onBindAndWatchProject: ko,
            onCopyText: rt
          }
        ),
        /* @__PURE__ */ ee.jsx(
          Fa,
          {
            open: Re,
            locale: j,
            githubBinding: B.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(oe) ? null : oe,
            busy: vn,
            statusMessage: bn,
            onClose: () => ue(!1),
            onBindProject: e?.bindAndWatchProjectFile ? wn : void 0,
            onRunAction: $n
          }
        ),
        /* @__PURE__ */ ee.jsx(
          Ua,
          {
            open: je,
            locale: j,
            revision: B.revision,
            invariantsValid: T.invariants.valid,
            boundProjectPath: oe,
            diagnostics: mn,
            statusNote: fn,
            onClose: () => Ee(!1),
            onOpenProjectFile: e?.openProjectFile ? As : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                Ot(!1), us(void 0), go({}), ge(!1), Z(null), J(null), Ve(s.orcaConnection?.boundProjectPath ?? null), it("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                it(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Es() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Es(!0) : void 0,
            onOpenModelSettings: () => $t(!0)
          }
        ),
        /* @__PURE__ */ ee.jsxs(
          "div",
          {
            className: `aio-main-stage ${N.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              N.embedBotChat && /* @__PURE__ */ ee.jsx(
                Nr,
                {
                  canUndoChatActions: (s) => u.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    u.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    u.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, r, v) => {
                    u.confirmChatMedia(
                      s,
                      r,
                      v,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  onConfirmAllChatMedia: (s, r) => {
                    u.confirmAllChatMedia(
                      s,
                      r,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia,
                      e?.importActionLocalMedia
                    );
                  },
                  teamLiveStatus: T.teamLiveStatus,
                  locale: j,
                  demoBusy: un,
                  demoStatusMessage: pn,
                  pendingPatches: ft,
                  takeProposals: T.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: ke ? bo?.patchId ?? null : null,
                  activeCompareCandidateId: ke ? gt?.candidateId ?? null : null,
                  guardrailMessage: hn,
                  permissionMode: B.permissionMode,
                  budgetGuard: B.budgetGuard,
                  costLedger: B.costLedger,
                  activeExecutionPlan: T.activeExecutionPlan,
                  pendingNeedsMeCards: Ke,
                  conflictSessions: vs,
                  autoApprovePolicy: B.autoApprovePolicy,
                  conflictAuditLog: bs,
                  rolledBackAuditIds: B.rolledBackAuditIds,
                  roomTitle: qo,
                  orcaGroupTitle: Qo,
                  roomMode: se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!fe?.runtimeReachable,
                  discoveredBots: Y,
                  defaultResponderBotId: re,
                  roomMessages: yo.messages,
                  harnessManifest: xn,
                  continueInOrcaNote: Li,
                  orcaDispatchFeedback: so,
                  projectName: B.name,
                  environments: Ui,
                  activeEnvironmentId: he,
                  onSelectEnvironment: (s) => {
                    Hi(s), Ye(null), et(null);
                  },
                  installedEngines: io,
                  loadingEngines: Zi,
                  engineModels: ao,
                  loadingModels: Vi,
                  selectedAgentId: Me,
                  selectedModelId: Ue,
                  selectedEffort: ht,
                  onSelectEngine: (s) => {
                    ro(s), Ye(null), et(null), nt && tt(!0);
                  },
                  onSelectModel: (s, r) => {
                    Ye(s), r && et(r), nt && tt(!0);
                  },
                  onSelectEffort: (s) => {
                    et(s), nt && tt(!0);
                  },
                  memberSessions: Ki,
                  activeSessionId: nt,
                  loadingSessions: qi,
                  onOpenSessionsPopover: () => {
                    const s = re ?? se[0]?.botId;
                    !s || !e?.listMemberSessions || (ts(!0), e.listMemberSessions({ environmentId: he, memberId: s }).then((r) => _t(r)).catch(() => _t([])).finally(() => ts(!1)));
                  },
                  onSelectSession: (s) => {
                    Ae && At((r) => ({
                      ...r,
                      [Ae]: s
                    })), tt(!1);
                  },
                  onCreateNewSession: () => {
                    const s = Ae;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: he,
                      memberId: s,
                      ...Me ? { agentId: Me } : {},
                      ...Ue ? { modelId: Ue } : {},
                      ...ht ? { effort: ht } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (At((v) => ({
                        ...v,
                        [s]: r.session.sessionId
                      })), _t((v) => [r.session, ...v]), tt(!1), Z(`已为成员开启新对话：${r.session.title}`)) : J(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: he,
                      sessionId: s,
                      title: r
                    }).then((v) => {
                      v.ok && _t(
                        (S) => S.map((y) => y.sessionId === s ? { ...y, title: v.title } : y)
                      );
                    });
                  },
                  mentionOnlyMode: Et,
                  onToggleMentionOnlyMode: (s) => Qi(s),
                  onSteerNowMessage: (s) => {
                    yt({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return Z(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const v = so[s.messageId], S = v && "error" in v ? v.botIds : void 0;
                    if (r.kind === "cold_launch")
                      At((y) => {
                        const x = { ...y };
                        for (const R of S ?? (Ae ? [Ae] : []))
                          delete x[R];
                        return x;
                      }), bt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const y = ao.find((R) => R.modelId !== Ue) ?? ao[0], x = io.find((R) => R.agentId !== Me) ?? io[0];
                      y && Ye(y.modelId), x && ro(x.agentId), bt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        agentId: r.agentId ?? x?.agentId,
                        modelId: r.modelId ?? y?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      bt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    ss(s ?? re ?? null), os(r ?? "soul"), co(!0);
                  },
                  queuedFollowUps: en,
                  nativeFollowUp: se.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Ps,
                  onOpenManageBotsDrawer: () => Qt(!0),
                  onOpenImportOrcaGroupWizard: () => So("import-group"),
                  onOpenCreateTeamTemplateWizard: () => So("create-template"),
                  onContinueInOrca: Io,
                  canRetryOrcaReply: (s) => !!me.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = me.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const v = Date.now();
                    r.expiresAt = v + Ht, r.maxWallClockAt = Math.max(r.maxWallClockAt, v + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), wt.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = so[s.messageId];
                    r && "error" in r && bt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: yt,
                  hostAdapter: e,
                  onUpsertNeedsMeCard: (s) => u.upsertPendingNeedsMeCard(s),
                  onDismissNeedsMeCard: (s) => u.removePendingNeedsMeCard(s),
                  onInterruptTurn: (s) => {
                    const r = me.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), Z(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    tn((r) => [...r, s]), Z(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Nn,
                  onSendInstruction: (s) => void yt({ content: s }),
                  defaultAestheticScopeTag: Ms,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? async ({ videoPath: s, contactSheetPngPath: r }) => !s || !e.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
                    videoPath: s,
                    ...r ? { outputPngPath: r } : {},
                    includePreviewDataUrl: !0
                  })).previewDataUrl : void 0,
                  onSubmitTasteCorrection: async (s) => {
                    let r;
                    return e?.manageAestheticSim && (r = await e.manageAestheticSim({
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
                    }), !r.ok) || await yt({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), r;
                  },
                  onDirectExportFromAesthetic: () => {
                    as("local-render"), po(!0);
                  },
                  onAcceptPatch: Bs,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), Ge === s && _e(null);
                  },
                  onToggleComparePatch: (s) => {
                    He(null), ke && Ge === s ? ge(!1) : (_e(s), ge(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), Z({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const v = B.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(v, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: S
                    }), Z(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${S.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    J(null);
                    const s = u.runDemoCostApprovalScenario();
                    Z(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    J(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    Z(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    J(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && Z(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: St,
                  onFreeformNeedsMeReply: ws,
                  onToggleSplitCompareCandidate: (s, r) => {
                    ke && gt?.candidateId === s ? (ge(!1), He(null)) : (_e(null), He({ candidateId: s, patch: r }), ge(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Ns,
                  shotRoutingPreview: sn,
                  onOpenModelSettings: () => $t(!0),
                  virtualGroupRelayStatus: lo,
                  onStopTeamCollaboration: () => {
                    Bn();
                  },
                  onTriggerShotRoutingPreview: () => {
                    J(null);
                    const s = u.previewShotModelRouting(!0);
                    nn(s);
                    const r = s.filter(
                      (S) => S.chosenChannel === "local_motion_graphic_ae"
                    ).length, v = s.reduce(
                      (S, y) => S + y.estimatedCostUsd,
                      0
                    );
                    Z(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${v.toFixed(2)}）。${s.some((S) => S.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              N.embedBotChat && C.expandedZone === "none" && /* @__PURE__ */ ee.jsx(
                Eo,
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
              /* @__PURE__ */ ee.jsx(
                $r,
                {
                  locale: j,
                  embedBotChat: N.embedBotChat,
                  project: B,
                  activeClip: yn,
                  auditioning: !!fo,
                  activeGraph: ms,
                  playbackUrls: dn,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: oe,
                  luts: B.luts,
                  playhead: B.playhead,
                  isPlaying: ho,
                  canUndo: T.canUndo,
                  canRedo: T.canRedo,
                  cursorsHidden: ot,
                  splitCompareOpen: ke,
                  splitPositionPct: cn,
                  comparePatch: bo,
                  isExpanded: C.expandedZone === "preview",
                  onToggleExpand: C.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void gs(s) : void 0,
                  onOpenProject: e?.openProjectFile ? As : void 0,
                  onGenerateFirstShot: () => {
                    C.restoreExpandedZone(), ae(!0), G((s) => s + 1);
                  },
                  onTogglePlay: () => Ot((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => rn((s) => !s),
                  onToggleSplitCompare: () => ge((s) => !s),
                  onChangeSplitPosition: ln
                }
              ),
              Q && C.expandedZone === "none" && /* @__PURE__ */ ee.jsx(
                Eo,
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
              /* @__PURE__ */ ee.jsx(
                Ga,
                {
                  generationCard: /* @__PURE__ */ ee.jsx(
                    Or,
                    {
                      project: B,
                      clip: Ne,
                      focusPrompt: De,
                      queueAvailable: !!e?.falRunQueue,
                      ready: mo,
                      quote: e?.falQuote,
                      run: Sn,
                      adopt: (s) => {
                        const r = u.adoptFalTake(s);
                        return r && Ot(!1), r;
                      },
                      audition: (s, r) => {
                        Ot(!1), us({ clipId: s, takeId: r }), u.selectClip(s);
                        const v = Pt(u.getSnapshot().project);
                        v && u.scrubPlayhead(v.timelineStart);
                      },
                      openSettings: () => $t(!0)
                    }
                  ),
                  locale: j,
                  connectedMemberCount: se.filter((s) => !s.paused).length,
                  open: Q,
                  project: B,
                  activeClip: Ne,
                  activeGraph: ms,
                  luts: B.luts,
                  onToggleOpen: () => ae((s) => !s),
                  onUpdateColorGrade: (s, r, v) => u.updateColorGrade(s, r, v),
                  onUpdateLut3d: (s, r, v, S) => u.updateLut3d(s, r, v, S),
                  onUpdateAudioMix: (s, r, v) => {
                    const S = B.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: v,
                        bgmTrackIds: S
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    u.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, v) => {
                    u.setClipTransition(s, r, v);
                  },
                  onApplyCommercialMotion: (s, r, v) => {
                    u.applyCommercialMotionTemplate(s, r, v);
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
                  onApplyProgrammaticMotion: (s, r, v) => {
                    u.applyProgrammaticMotionTemplate(s, r, v);
                  },
                  onClearProgrammaticMotion: (s) => {
                    u.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: Di,
                  onApplyMathExplainer: (s, r) => {
                    u.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    u.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, v) => {
                    u.upsertSubtitleCue(s, r, v);
                  }
                }
              )
            ]
          }
        ),
        C.expandedZone === "none" && /* @__PURE__ */ ee.jsx(
          Eo,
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
        /* @__PURE__ */ ee.jsx(
          Dr,
          {
            onImportMedia: e?.importMediaFiles ? () => void gs() : void 0,
            importingMedia: cs,
            locale: j,
            project: B,
            tracks: B.tracks,
            playhead: B.playhead,
            selectedClipId: B.selectedClipId ?? null,
            botPresence: vt,
            botActions: Cn,
            choreoEnteringTargets: T.choreoEnteringTargets,
            canUndo: T.canUndo,
            canRedo: T.canRedo,
            lastTimelineError: T.lastTimelineError,
            nowMs: vo,
            trackDensity: C.trackDensity,
            onChangeTrackDensity: C.setTrackDensity,
            isExpanded: C.expandedZone === "timeline",
            onToggleExpand: C.toggleExpandTimeline,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => u.splitClipAtFrame(s, r),
            onMoveClip: (s, r, v) => u.moveClip(s, r, v),
            onTrimClip: (s, r, v) => u.trimClip(s, r, v),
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
            onUpsertSubtitleCue: (s, r, v) => {
              u.upsertSubtitleCue(s, r, v);
            },
            onUndo: () => u.undo(),
            onRedo: () => u.redo(),
            onBeginTimelineTransaction: () => u.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              u.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ ee.jsx(
          jr,
          {
            presence: vt,
            containerRef: L,
            hidden: ot,
            nowMs: vo
          }
        ),
        /* @__PURE__ */ ee.jsx(
          Ha,
          {
            hostAdapter: e,
            project: B,
            open: uo,
            initialFormat: an,
            manifests: B.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => po(!1),
            onPlanExport: On
          }
        ),
        /* @__PURE__ */ ee.jsx(
          Za,
          {
            open: mt,
            locale: j,
            modelPoolConfig: B.modelPoolConfig,
            budgetGuard: B.budgetGuard,
            costLedger: B.costLedger,
            cycleSpentUsd: B.cycleSpentUsd,
            onClose: () => $t(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              Z(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              Z(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: rt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? _s : void 0
          }
        ),
        N.embedBotChat && /* @__PURE__ */ ee.jsx(
          Va,
          {
            open: qt,
            locale: j,
            discoveredBots: Y,
            defaultResponderBotId: re,
            probeDurationMs: on,
            refreshing: hs,
            statusMessage: Pi,
            statusTone: Ri,
            handoffPromptText: xi,
            autoExpandPrompt: $i,
            onClose: () => Qt(!1),
            onRefresh: at,
            onAuthorizeBot: Tn,
            onSetDefaultLead: Ps,
            onProposeNewBot: En,
            onCopyPrompt: rt,
            onOpenRoleSoulEditor: (s, r) => {
              Qt(!1), ss(s ?? re ?? null), os(r ?? "soul"), co(!0);
            }
          }
        ),
        N.embedBotChat && /* @__PURE__ */ ee.jsx(
          za,
          {
            open: Ji,
            locale: j,
            initialTab: Xi,
            bots: Y.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: Yi ?? re,
            environmentId: he,
            onClose: () => co(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        N.embedBotChat && /* @__PURE__ */ ee.jsx(
          Ka,
          {
            open: Jt,
            initialTab: Ti,
            locale: j,
            provisioningMode: Be,
            existingGroups: zo,
            discoveredBots: Y,
            loadingGroups: _i,
            busy: Ai,
            provisioningResult: Yt,
            statusMessage: Bi,
            statusTone: wi,
            errorMessage: Oi,
            autoExpandPrompt: Ni,
            onClose: () => Vo(!1),
            onRefreshGroups: Cs,
            onImportGroup: Mn,
            onProvisionTemplate: _n,
            onRefreshTemplateStatus: An,
            onCopyGuidedSetup: rt,
            onOpenOrcaApp: _s
          }
        )
      ]
    }
  );
}
const fc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "a7c3f19f6676e369045960b2a35085f3d104ea99",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Na
});
function vc(m, e) {
  const o = Dn.createRoot(m);
  return o.render($s.createElement(ni, e)), {
    rerender(t) {
      o.render($s.createElement(ni, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Sc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Ic as ActiveStudioSessionPointerSchema,
  Tl as AestheticScoreBadge,
  vl as AestheticTasteFeedbackPopover,
  Cc as BANNED_TEAM_JARGON_TOKENS,
  ve as BOT_ROLE_DEFAULTS,
  kc as BUILTIN_DIRECTOR_SKILL_IDS,
  Pc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Yn as BotActionEventSchema,
  Rc as BotDrivenParameterPatchSchema,
  Xn as BotPresenceStateSchema,
  xc as BuiltinDirectorSkillIdSchema,
  Tc as CLIP_TRANSITION_PRESET_IDS,
  yl as COMMERCIAL_MOTION_TEMPLATES,
  Sl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Mc as ClipTransitionPresetIdSchema,
  ci as ClipTransitionSchema,
  _c as CollaborationRoomStateSchema,
  mi as CommercialMotionBaseParamsSchema,
  hi as CommercialMotionTemplateIdSchema,
  Ac as DEFAULT_FAL_MODEL_CATALOG,
  Oo as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Ec as DEFAULT_POSTPROCESSING_STACK,
  Bc as DIRECTOR_SKILLS_CATALOG,
  wc as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Nc as DirectorSkillCatalogEntrySchema,
  $c as DirectorSkillUpstreamSourceSchema,
  ta as GitHubBindingStateSchema,
  Oc as GitHubBotActionRequestSchema,
  Dc as MATH_EXPLAINER_TEMPLATES,
  jc as MATH_EXPLAINER_TEMPLATE_IDS,
  Lc as MIT_GL_TRANSITION_MANIFEST,
  Il as MOTION_3D_PRESETS,
  Fc as MOTION_3D_PRESET_IDS,
  Kn as MathExplainerSceneSchema,
  Ln as Motion3DPresetIdSchema,
  ai as Motion3DSceneSchema,
  jr as MultiBotCursorLayer,
  ya as NeedsMeDecisionCardSchema,
  Ra as ORCA_PLUGIN_INSTALL_COMMAND,
  Na as OVS_CORE_SCHEMA_VERSION,
  Uc as OrcaBotServerInfoSchema,
  Gc as OrcaHostProbeResultSchema,
  Hc as OrcaHostProbeResultV2Schema,
  Zc as PRESET_VIDEO_TEAM_TEMPLATES,
  Cl as PROGRAMMATIC_MOTION_TEMPLATES,
  Vc as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  zc as PluginSidebarCockpitStateSchema,
  Kc as PostprocessingStackSchema,
  qn as ProgrammaticMotionParamsSchema,
  Wc as ProgrammaticMotionSceneSchema,
  Wn as ProgrammaticMotionTemplateIdSchema,
  ct as ProjectDocumentSchema,
  qc as ProposeNewStudioBotResultSchema,
  Qc as StudioBotCapabilityRecordSchema,
  Jc as StudioCarrierModeSchema,
  Xc as StudioHostCapabilitiesSchema,
  Ft as TEAM_CREATION_HANDOFF_HINT_ZH,
  Yc as TeamProvisioningError,
  el as TeamProvisioningResultSchema,
  fc as VENDOR_PROVENANCE,
  Ml as VisualTreatmentCard,
  ni as WorkbenchApp,
  cc as WorkbenchStore,
  Jn as applyConfirmedBotPatchToProject,
  na as applyTimelineEditProposalInProject,
  tl as assertSafeCliBotRef,
  Us as buildGuidedGroupSetupPayload,
  ol as buildMultiBotCollabPrompt,
  Ea as buildSanitizedOfferCommand,
  Ta as buildSingleBotCreationPromptZh,
  Ma as buildSingleBotCreationTargetHintZh,
  Aa as buildTeamCreationBotPromptZh,
  sl as classifyStudioBotLinkState,
  Qe as createBuiltinLocalPerspectiveBots,
  Oe as createDefaultCollaborationRoomState,
  xa as createDefaultHarnessManifest,
  il as createDefaultPostprocessingStack,
  nl as createInitialProject,
  K as createRationalTime,
  Pa as createStudioHostCapabilities,
  ce as createTimeRange,
  Qn as fromBridgeV1ApplyBotPatch,
  al as fromBridgeV1GitHubSyncAction,
  rl as getDirectorSkillById,
  cl as getDirectorSkillsForRole,
  ll as getMitTransitionManifestEntry,
  lr as getMotion3DPreset,
  kr as getProgrammaticMotionTemplate,
  sa as inspectTimelineForProject,
  Br as isBotPresenceActive,
  dl as isBuiltinDirectorSkillId,
  kl as listCommercialMotionTemplates,
  ul as listMitTransitionPresets,
  Pl as listMotion3DPresets,
  Rl as listProgrammaticMotionTemplates,
  pl as matchExplicitDirectorSkillIdInText,
  vc as mountWorkbenchUi,
  ia as proposeTimelineEditInProject,
  _l as resolveActiveClipTransitionAtPlayhead,
  Al as resolveClipCommercialMotion,
  Ca as routeRoomMessage,
  hl as sanitizeSafeCliBotRef,
  ml as searchOfflineFalModels,
  da as selectModelForShot,
  gl as toBridgeV1Snapshot,
  $e as validateProjectInvariants
};
