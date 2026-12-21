/* Bundled offline from IcestoneTech/video-studio-core@3e120c8dec398520db87ce8de215179aaabf09cc (@ovs/workbench-ui) */
import { r as v, j as fe, c as tc, R as Rn } from "./react-vendor.js";
import { aG as ko, D as xo, createTimeRange as Ae, ClipSchema as Ut, S as sc, B as Ht, aH as oc, M as Jn, createRationalTime as re, aI as Xn, aJ as Yn, v as nt, aK as dt, o as ea, t as nc, aL as ac, createBlankStudioProject as ic, ProjectDocumentSchema as Lt, AssetReferenceSchema as co, l as rc, aM as cc, aN as lc, aO as dc, MathExplainerSceneSchema as uc, e as pc, d as hc, aP as mc, _ as Fe, af as gc, aQ as fc, aR as vc, aS as bc, aT as yc, a as Ic, aU as Cc, aV as kc, aW as Sc, aX as Pc, a7 as xn, aE as Tc, ab as Mc, aY as Rc, ah as So, aZ as xc, a_ as _c, a4 as Ac, a$ as Bc, b0 as _n, b1 as Ec, b2 as lo, b3 as wc, b4 as Dc, b5 as Nc, b6 as Oc, b7 as $c, a9 as Pt, parseOvsActionsFromReply as ks, orcaHistoryFingerprint as Ss, b8 as Ct, b9 as uo, extractFallbackLocalMediaActionsFromReply as po, ba as Lc, bb as Po, routeRoomMessage as jc, ac as Fc, bc as _s, bd as Uc, a8 as An, ar as Hc, aa as Gc, be as Kc, bf as Zc, bg as Vc, bh as zc, bi as Wc, bj as Bn, ai as qc, bk as Ps, extractRawMentionHandles as Qc, O as Jc } from "./core-schema.js";
import { bl as Fd, bm as Ud, bn as Hd, BUILTIN_DIRECTOR_SKILL_IDS as Gd, bo as Kd, bp as Zd, BuiltinDirectorSkillIdSchema as Vd, X as zd, bq as Wd, br as qd, ax as Qd, bs as Jd, DIRECTOR_SKILLS_CATALOG as Xd, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Yd, DirectorSkillCatalogEntrySchema as eu, DirectorSkillUpstreamSourceSchema as tu, bt as su, MATH_EXPLAINER_TEMPLATES as ou, MATH_EXPLAINER_TEMPLATE_IDS as nu, x as au, bu as iu, bv as ru, bw as cu, bx as lu, aF as du, by as uu, bz as pu, c as hu, bA as mu, bB as gu, bC as fu, bD as vu, bE as bu, bF as yu, bG as Iu, bH as Cu, as as ku, bI as Su, bJ as Pu, createInitialProject as Tu, bK as Mu, getDirectorSkillById as Ru, getDirectorSkillsForRole as xu, E as _u, isBuiltinDirectorSkillId as Au, bL as Bu, matchExplicitDirectorSkillIdInText as Eu, bM as wu, aw as Du, am as Nu } from "./core-schema.js";
import { I as Xc, W as ta, D as Ts, d as En, e as Yc, f as el, P as tl, O as sl, G as ol, S as nl, g as al, E as il, h as rl, i as cl, T as ll, j as dl, k as Es, l as ul } from "./workbench-modals.js";
import { A as $u } from "./workbench-modals.js";
import { D as pl, q as hl, s as ml, v as gl, t as fl, u as vl, w as bl, x as yl, y as Il, A as Cl, B as kl, z as Sl, E as Pl, F as Tl, G as sa, H as as, I as To, J as oa, K as As, j as Ml, k as na, m as aa, l as ia, T as jt, L as ra, O as Rl, Q as wn, R as Dn, S as xl, U as Bs, V as Nn, X as On, Y as $n, Z as Ln, _ as _l, $ as Al, a0 as Bl, a1 as El, a2 as wl, a3 as Dl, a4 as Nl, a5 as ho, a6 as Ol, a7 as $l, a8 as Ll, a9 as jl, n as Fl } from "./ovs-engines.js";
import { o as ju, aa as Fu, M as Uu, P as Hu, ab as Gu, ac as Ku, ad as Zu } from "./ovs-engines.js";
import { r as Ul, p as Hl, b as Mo, g as Gl, B as Kl, d as mo, c as go, f as os, e as Zl, h as Vl, m as zl, i as Wl, A as ql, j as Ql, k as fo, P as Jl, F as Xl, l as Yl, M as ed, n as td } from "./workbench-components.js";
import { o as zu, V as Wu, q as qu, s as Qu } from "./workbench-components.js";
const jn = "ovs.webgpu-compositor", Fn = "ovs.export-interop", Un = pl.id, _o = {
  serializeProjectToOtio: bl,
  validateOtioDocument: vl,
  exportProjectToFcpxml: fl,
  validateFcpxmlDocument: gl,
  createDefaultLocalRenderSpec: ml,
  planFfmpegRender: hl
}, sd = [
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
function Hn(h) {
  const e = h.list(), s = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = sd.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), a = s.length, i = a > 0 ? "external_enhanced" : "builtin_ready", c = a > 0 ? `Engine: External Enhanced (${a} MCP${a === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = a > 0 ? `${a} headless external MCP enhancement${a === 1 ? "" : "s"} connected with built-in fallback active.` : Tl;
  return {
    mode: i,
    externalMcpCount: a,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function od() {
  return {
    manifest: {
      id: jn,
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
      const h = Date.now(), e = await Hl(), s = Math.max(0, Date.now() - h);
      return {
        connectorId: jn,
        status: e.supported && e.backend === "webgpu" ? "ready" : "degraded",
        latencyMs: s,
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
    async invoke(h) {
      return Ul(h);
    }
  };
}
function nd(h = _o) {
  return {
    manifest: {
      id: Fn,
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
        connectorId: Fn,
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
      return Mo(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function ad(h = {}, e = {}) {
  const s = e.exportProvider ?? _o, t = new yl(h);
  return t.register(od()), t.register(nd(s)), Il(t, e.aiProviders), t.register(new Cl(e.aeBridge)), t.register(new kl()), t.register(new Sl()), t.register(Pl()), t;
}
function id(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new sa(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function rd(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new sa(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Ft(h, e) {
  return JSON.stringify([h, e]);
}
function qe(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Gn(h, e, s) {
  const t = [], n = [], a = [], i = /* @__PURE__ */ new Set();
  for (const c of h) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: m, title: p } = c, g = (x) => JSON.stringify([
      x.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? m : void 0,
      p
    ]), S = g(c.filePath);
    if (i.has(S)) continue;
    const f = e ? await e(c, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in f) {
      a.push(f.error);
      continue;
    }
    const y = g("pending" in f ? f.pending.filePath : f.filePath);
    i.has(y) || ("pending" in f ? n.push(f.pending) : t.push({ ...c, filePath: f.filePath })), i.add(S), i.add(y);
  }
  return { ready: t, pending: n, warnings: a };
}
class cd {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const t = new Set(s.messages.flatMap((a) => {
      const i = a.turnTrace?.actionExecution;
      return i && (qe(i) || i.pendingMediaAuthorizations?.length) ? [i.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const a of s.executedActionBatchKeys)
      n.get(a) !== "settled" && n.set(a, t.has(a) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function ld(h, e) {
  const s = [], t = [];
  for (const n of h) {
    if (n.type === "propose_ai_generation") continue;
    if (n.type !== "import_local_media") {
      s.push({ action: n });
      continue;
    }
    const a = await e?.(n.filePath).catch(() => {
    });
    a?.ok ? s.push({ action: n, media: a.media }) : t.push(a?.error ?? "无法导入本机素材。");
  }
  return { edits: s, warnings: t };
}
function es(h, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((t) => t.id === e.id ? { ...e, clips: s } : t) };
}
function Kn(h, e, s) {
  return Yn.parse({ id: s, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function ca(h, e) {
  const s = (c) => xo(c, e), t = (c, l) => {
    const d = Math.round((Ht(c) + Ht(l)) * e);
    return re(Math.max(l.value > 0 ? 1 : 0, d - s(c).value), e);
  }, n = (c) => ({
    startTime: s(c.startTime),
    duration: t(c.startTime, c.duration)
  }), a = (c) => ({
    ...c,
    time: s(c.time),
    duration: c.duration && t(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: s(c.beat.time) }
  }), i = (c) => ({
    ...c,
    availableRange: c.availableRange && n(c.availableRange)
  });
  return {
    ...h,
    playhead: s(h.playhead),
    tracks: h.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(a),
      clips: c.clips.map((l) => ({
        ...l,
        timelineStart: s(l.timelineStart),
        sourceRange: {
          startTime: s(l.sourceRange.startTime),
          duration: t(l.timelineStart, l.sourceRange.duration)
        },
        mediaRef: i(l.mediaRef),
        takes: l.takes.map((d) => ({ ...d, mediaRef: i(d.mediaRef) })),
        markers: l.markers.map(a),
        subtitleCues: l.subtitleCues.map((d) => ({ ...d, range: n(d.range) })),
        beatMarkers: l.beatMarkers.map((d) => ({ ...d, time: s(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function Zn(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function la(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function dd(h, e) {
  const s = (e ?? "").trim().toLowerCase();
  if (h === "video") {
    if (s === "trk_v1" || s === "v1") return "V1 主画面";
    if (s === "trk_v2" || s === "v2") return "V2 动效/HUD";
    const t = /^(?:trk_v|v)([1-9]\d*)$/.exec(s);
    return t ? `V${t[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (h === "audio") {
    if (s === "trk_a1" || s === "a1") return "A1 配乐 BGM";
    if (s === "trk_a2" || s === "a2") return "A2 音效 SFX";
    const t = /^(?:trk_a|a)([1-9]\d*)$/.exec(s);
    return t ? `A${t[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (h === "subtitle") {
    if (!e || s === "trk_s1" || s === "s1") return "S1 字幕";
    const t = /^(?:trk_s|s)([1-9]\d*)$/.exec(s);
    return t ? `S${t[1]} 字幕` : e;
  }
  return e ?? h;
}
function da(h, e, s, t = !1) {
  const n = s ? h.tracks.find((a) => a.id === s) : h.tracks.find((a) => a.kind === e);
  if (s) {
    if (n) {
      if (n.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${n.kind} 轨，不能导入 ${e} 素材。`);
      return n;
    }
    const a = la(s);
    if (a !== void 0) {
      if (a !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${a} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!t)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return n;
}
function ud(h, e) {
  try {
    if (da(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function pd(h, { action: e, media: s }, t) {
  const n = h.settings.fps, a = (y) => re(y, n), i = (y) => Math.round(Ht(y) * n), c = (y, x, A = 0) => y ?? (x === void 0 ? A : Math.round(x * n)), l = (y, x, A = !1) => {
    const P = da(h, y, x, A);
    if (P) return { track: P, project: h };
    const O = x ?? (y === "subtitle" ? "trk_s1" : y === "audio" ? "trk_a1" : y === "video" ? "trk_v1" : `${t}_track`), E = Xn.parse({ kind: y, id: O, name: dd(y, O) });
    return { track: E, project: { ...h, tracks: [...h.tracks, E] } };
  };
  if (e.type === "set_project_meta") {
    const { title: y, width: x = h.settings.width, height: A = h.settings.height, fps: P = n } = e, O = P === n ? h : ca(h, P);
    return { project: { ...O, name: y ?? h.name, settings: { ...O.settings, width: x, height: A, fps: P } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const y = e.type === "add_shot_clip" ? e : void 0, x = y?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = y?.trackKind ?? (x && y ? h.tracks.find((u) => u.id === x)?.kind ?? la(x) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), P = l(A, x, !!y?.trackKind);
    if (P.track.locked) throw new Error("轨道已锁定。");
    const O = s ? Math.floor(s.durationSeconds * n + 1e-6) : c(y?.durationFrames, y?.durationSec, 3 * n), E = Ae(a(0), a(Math.max(1, Math.round(O))));
    if (e.type === "import_local_media" && s) {
      const u = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: E,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const W = Ut.parse({
          id: t,
          name: e.title ?? s.name ?? "素材",
          timelineStart: a(c(e.startFrame, e.startSec, 0)),
          sourceRange: E,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: u
        }), w = es(P.project, P.track, []);
        return { project: as(w, P.track.id, W), primary: W };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const W = Zn(s.filePath), w = P.track.clips.find(
          (L) => Zn(L.mediaRef.uri) === W
        );
        if (w) {
          const L = {
            ...w,
            name: e.title ?? s.name ?? w.name,
            sourceRange: E,
            mediaRef: { ...w.mediaRef, ...u }
          };
          return {
            project: es(
              P.project,
              P.track,
              P.track.clips.map((U) => U.id === w.id ? L : U)
            ),
            primary: L,
            warning: `目标轨道 ${P.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const G = P.track.clips.reduce((u, W) => Math.max(u, i(W.timelineStart) + i(W.sourceRange.duration)), 0), $ = Ut.parse({
      id: t,
      name: e.title ?? y?.label ?? s?.name ?? "分镜",
      timelineStart: a(c(e.startFrame, e.startSec, G)),
      sourceRange: E,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: E,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: y ? { storyboard: !0, label: y.label, notes: y.notes, prompt: y.prompt, colorTag: y.colorTag } : void 0,
      transitionIn: y?.transitionIn ? Kn(y.transitionIn, Math.min(0.5, O / n), `${t}_in`) : void 0
    });
    return { project: as(P.project, P.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const y = l("subtitle");
    let x = e.subtitleId ?? `${t}_cue`, A = e.subtitleId ? y.track.clips.find((L) => L.subtitleCues.some((U) => U.id === x)) : void 0, P = A?.subtitleCues.find((L) => L.id === x);
    const O = c(e.startFrame, e.startSec, i(P ? P.range.startTime : h.playhead)), E = c(e.endFrame, e.endSec, P ? O + i(P.range.duration) : O + Math.round(2 * n));
    if (E <= O) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), U = E - O;
      for (const ce of y.track.clips) {
        const ue = ce.subtitleCues.find(
          (ve) => ve.text.trim() === L && i(ve.range.startTime) === O && i(ve.range.duration) === U
        );
        if (ue) {
          A = ce, P = ue, x = ue.id;
          break;
        }
      }
    }
    const G = sc.parse({ id: x, text: e.text, range: Ae(a(O), a(E - O)), style: e.style ?? P?.style }), $ = A ?? y.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0) ?? y.track.clips.find((L) => L.mediaRef.uri.startsWith("ovs://subtitles/")), u = $ ?? Ut.parse({
      id: t,
      name: "字幕",
      timelineStart: a(0),
      sourceRange: Ae(a(0), a(E)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), W = u.subtitleCues.some((L) => L.id === x) ? u.subtitleCues.map((L) => L.id === x ? G : L) : [...u.subtitleCues, G], w = {
      ...u,
      subtitleCues: W,
      sourceRange: { ...u.sourceRange, duration: a(Math.max(E, i(u.sourceRange.duration))) }
    };
    return { project: es(y.project, y.track, $ ? y.track.clips.map((L) => L.id === u.id ? w : L) : [...y.track.clips, w]), primary: { ...w, timelineStart: a(O) } };
  }
  if (e.type === "update_color_grade") {
    const y = h.nodeGraphs.find((N) => N.nodes.some((T) => T.kind === "color_grade"));
    if (!y) throw new Error("未找到调色节点。");
    const x = Gl(h.luts), A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, P = A && x.find((N) => N.id === A || N.title === A), O = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, E = (N) => typeof N == "number" && Number.isFinite(N) ? N : void 0, G = (N, T, q) => Math.max(T, Math.min(q, N)), $ = E(e.exposure), u = E(e.contrast), W = E(e.saturation), w = E(e.temperature), L = E(e.warmth), U = $ !== void 0 || u !== void 0 || W !== void 0 || w !== void 0 || L !== void 0, ce = !!(e.lutPreset && !P && O === void 0);
    if (ce && !U) {
      const N = x.map((T) => T.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${N}。`);
    }
    let ue = w;
    ue === void 0 && L !== void 0 && (ue = Math.abs(L) <= 1 ? L * 100 : L);
    const ve = ue === void 0 ? O : G(ue, -100, 100), Y = y.nodes.map((N) => {
      if (N.kind === "lut_3d" && P) return { ...N, params: { ...N.params, lutId: P.id } };
      if (N.kind !== "color_grade") return N;
      const T = $ !== void 0 ? G($, -6, 6) : N.params.exposure, q = u !== void 0 ? G(u, 0, 3) : N.params.contrast, Me = W !== void 0 ? G(W, 0, 3) : N.params.saturation, Re = ve ?? N.params.temperature;
      return { ...N, params: { ...N.params, exposure: T, contrast: q, saturation: Me, temperature: Re } };
    }), Pe = P && Y.some((N) => N.kind === "lut_3d") && !h.luts.some((N) => N.id === P.id), Ce = ce ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: Pe ? [...h.luts, P] : h.luts,
        nodeGraphs: h.nodeGraphs.map((N) => N.id === y.id ? { ...y, nodes: Y } : N)
      },
      ...Ce ? { warning: Ce } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), g = h.tracks.find((y) => d ? y.id === d : p ? y.clips.some((x) => x.id === p) : y.kind === "video"), S = p ? g?.clips.find((y) => y.id === p) : g?.clips[m ?? -1];
  if (!g || !S) throw new Error("未找到目标片段。");
  if (g.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: es(h, g, g.clips.filter((y) => y.id !== S.id)) };
  if (e.type === "split_clip") {
    const y = a(c(e.atFrame, e.atSec, i(h.playhead))), x = To(h, S.id, y), A = x.tracks.find((P) => P.id === g.id)?.clips.find((P) => i(P.timelineStart) === y.value);
    return { project: x, primary: A };
  }
  if (e.type === "move_clip") {
    const y = a(c(e.startFrame, e.startSec, i(S.timelineStart)));
    return { project: oa(h, S.id, e.targetTrackId ?? g.id, y), primary: { ...S, timelineStart: y } };
  }
  if (e.type === "trim_clip") {
    const y = i(S.sourceRange.startTime), x = e.inFrame ?? y, A = y + i(S.sourceRange.duration), P = e.outFrame ?? c(e.durationFrames, e.durationSec, A - x) + x;
    if (P <= x) throw new Error("修剪后的片段必须大于零帧。");
    let O = h;
    return P > A && (O = As(O, S.id, "out", a(P - A))), x !== y && (O = As(O, S.id, "in", a(x - y))), P < A && (O = As(O, S.id, "out", a(P - A))), { project: O, primary: O.tracks.find((E) => E.id === g.id)?.clips.find((E) => E.id === S.id) };
  }
  let f;
  if (e.type === "set_transition") {
    const y = Math.min(30, Ht(S.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    f = { ...S, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Kn(e.transitionType ?? e.typeName ?? "fade", y, t) };
  } else if (e.type === "apply_motion_3d") {
    const y = oc.parse(e.preset), x = Jn.parse({ ...Ml(y).defaultScene, ...e.params, presetId: y });
    f = { ...S, motion3D: x, postprocessing: x.postprocessing };
  } else {
    const y = na.parse(e.preset), x = aa.parse({ ...ia(y).defaultParams, ...e.params });
    f = { ...S, metadata: { ...S.metadata, commercialMotion: { templateId: y, params: x, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: es(h, g, g.clips.map((y) => y.id === S.id ? f : y)), primary: f };
}
function vo(h, e, s) {
  let t = h, n;
  const a = [], i = [];
  let c = 0;
  e.forEach((g, S) => {
    try {
      const f = pd(t, g, `chat_${ko(s).slice(0, 14)}_${S}`);
      if (f.warning && a.push(f.warning), f.project === t) return;
      t = f.project, n ??= f.primary, n && n.timelineStart.rate !== t.settings.fps && (n = { ...n, timelineStart: xo(n.timelineStart, t.settings.fps) }), i.push(g.action.type);
    } catch (f) {
      c += 1, a.push(`${g.action.type}：${f instanceof Error ? f.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && t.tracks.some((g) => g.clips.some((S) => S.id === n?.id)) ? t = { ...t, selectedClipId: n.id, playhead: n.timelineStart } : t.selectedClipId && !t.tracks.some((g) => g.clips.some((S) => S.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const l = i.filter((g) => g === "add_shot_clip").length, d = i.filter((g) => g === "upsert_subtitle").length, m = i.includes("update_color_grade"), p = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", m ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: i.length, skippedCount: c, warnings: a, summaryZh: `已同步时间轴：${p || `${i.length} 项编辑`}` };
}
const ns = (h) => h !== null && typeof h == "object" && !Array.isArray(h), ss = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), bo = (h) => ns(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function hd(h, e) {
  const s = ({ revision: t, updatedAt: n, ...a }) => a;
  return !ss(s(h), s(e));
}
function yo(h) {
  const e = /* @__PURE__ */ new Map();
  for (const s of h) {
    const t = ns(s) ? s.messageId ?? s.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, s);
  }
  return e;
}
function Ro(h, e, s, t) {
  if (ss(e, h) || ss(e, s)) return s;
  if (ss(s, h)) return e;
  if (t && bo(h) && bo(e) && bo(s) && (h.rate !== e.rate || h.rate !== s.rate))
    return ss(xo(h, s.rate), s) ? e : s;
  if (ns(e) && ns(s) && (h === void 0 || ns(h))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((a) => [a, Ro(h?.[a], e[a], s[a], t)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (h === void 0 || Array.isArray(h))) {
    const n = yo(h ?? []), a = yo(e), i = yo(s);
    if (n && a && i)
      return [.../* @__PURE__ */ new Set([...i.keys(), ...a.keys()])].map((l) => Ro(n.get(l), a.get(l), i.get(l), t)).filter((l) => l !== void 0);
  }
  return s;
}
function Ms(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function ua(h, e, s, t = !1) {
  const n = e.collaborationRoom, a = s.collaborationRoom, i = h.collaborationRoom ?? (t ? void 0 : n), c = [.../* @__PURE__ */ new Set([...a?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!i && !c.length && !n?.messages.length) return h;
  const l = new Map(i?.messages.map((m) => [m.messageId, m])), d = new Map(a?.messages.map((m) => [m.messageId, m]));
  for (const m of n?.messages ?? []) {
    const p = d.get(m.messageId), g = m.turnTrace?.actionExecution, S = p?.turnTrace?.actionExecution;
    g && (!S || !t || S.status === "proposed" && g.status !== "proposed" || S.status === "applied" && g.status === "undone") || !p && (t || m.turnTrace) || Ms(m) && !Ms(p) && (!t || !S) ? l.set(m.messageId, m) : p && Ms(p) && !Ms(m) && l.set(m.messageId, p);
  }
  return {
    ...h,
    collaborationRoom: {
      ...i ?? dt(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function pa(h, e) {
  const s = ua(e, h, e, !0);
  return nt(s).valid ? s : e;
}
function md(h, e, s) {
  const t = h.settings.fps !== e.settings.fps || h.settings.fps !== s.settings.fps;
  try {
    const n = ua(Ro(h, e, s, t), e, s), a = t ? ca(n, n.settings.fps) : n;
    if (nt(a).valid) return a;
  } catch {
  }
  return pa(e, s);
}
function Ao(h, e, s, t) {
  const n = h.tracks.find((i) => i.id === s && i.kind === e) ?? h.tracks.find((i) => i.kind === e);
  if (n) return { project: h, track: n };
  const a = Xn.parse({ id: h.tracks.some((i) => i.id === s) ? `${s}_${h.revision}` : s, name: t, kind: e });
  return { project: { ...h, tracks: [...h.tracks, a] }, track: a };
}
function Bo(h, e) {
  return h.clips.reduce((s, t) => {
    const n = nc(Ae(t.timelineStart, t.sourceRange.duration));
    return ea(n, s) > 0 ? n : s;
  }, re(0, e));
}
function ha(h, e) {
  return re(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function gd(h, e) {
  let s = h;
  const t = h.settings.fps;
  let n;
  for (const [a, i] of e.entries()) {
    const c = i.kind === "audio", l = Ao(s, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${a}`, m = ha(i.durationSeconds, t), p = Ae(re(0, t), m);
    s = as(l.project, l.track.id, Ut.parse({
      id: d,
      name: i.name,
      timelineStart: Bo(l.track, t),
      sourceRange: p,
      nodeGraphId: c ? void 0 : h.nodeGraphs[0]?.id,
      mediaRef: {
        uri: i.filePath,
        kind: i.kind,
        mimeType: i.mimeType,
        availableRange: p,
        metadata: { hasAudio: i.hasAudio, width: i.width, height: i.height, fps: i.fps }
      }
    })), n ??= d;
  }
  return n ? { ...s, selectedClipId: n } : s;
}
function ma(h, e, s) {
  const t = h.mediaRef.metadata?.duration;
  return ha(h.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, s);
}
function fd(h, e, s) {
  const t = h.settings.fps, n = Ao(h, "take-candidates", "trk_takes", "T1 候选"), a = e[0];
  if (!a) return h;
  const i = `clip_${a.id}`;
  if (n.track.clips.some((l) => l.id === i)) return h;
  const c = h.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === a.clipId);
  return as(n.project, n.track.id, Ut.parse({
    id: i,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? Bo(n.track, t),
    sourceRange: Ae(re(0, t), ma(a, s, t)),
    mediaRef: a.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: i })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function vd(h, e) {
  const s = h.tracks.find((f) => f.kind === "take-candidates"), t = s?.clips.find((f) => f.takes.some((y) => y.id === e)), n = t?.takes.find((f) => f.id === e);
  if (!t || !n || !s) return h;
  const { track: a, project: i } = Ao(h, "video", "trk_v1", "V1 主轨");
  if (a.locked || s.locked)
    throw new jt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = h.settings.fps, l = a.clips.find((f) => f.id === t.metadata?.generationTargetClipId), d = ma(n, t.sourceRange.duration.value / c, c), m = Ae(
    re(0, c),
    l && ea(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), p = {
    ...l ?? t,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? Bo(a, c),
    sourceRange: m,
    nodeGraphId: l?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, g = t.takes.filter((f) => f.id !== e), S = {
    ...i,
    selectedClipId: p.id,
    tracks: i.tracks.map((f) => f.id === a.id ? { ...f, clips: l ? f.clips.map((y) => y.id === p.id ? p : y) : [...f.clips, p] } : f.id !== s.id ? f : { ...f, clips: f.clips.flatMap((y) => y.id !== t.id ? [y] : g.length ? [{ ...y, takes: g, mediaRef: g[0].mediaRef }] : []) })
  };
  return ra(S, p.id, e);
}
const bd = "ovs.ae.v1";
function yd(h) {
  return {
    status: h.status,
    platform: h.platform,
    aerenderPath: h.aerenderPath,
    version: h.version,
    installedPlugins: [...h.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function Id(h, e) {
  const s = ta.find(
    (t) => t.id === h
  );
  return s ? {
    id: s.id,
    name: s.name,
    format: s.format,
    requiredPlugins: [...s.requiredPlugins],
    params: s.params.map((t) => ({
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
function Cd(h, e) {
  const s = {};
  for (const t of h.connectors) {
    if (t.kind !== "ai-provider") continue;
    const a = e.get(t.id)?.manifest?.providerId;
    a && (s[a] = t.health ? t.health.status : "unchecked");
  }
  return s;
}
function kd(h) {
  const e = h.audioMixSpec ?? Bs(-14), s = h.voiceProfiles?.[0] ?? null;
  return {
    targetLufs: e.targetLufs <= -15 ? -16 : -14,
    truePeakLimitDbtp: e.truePeakDbtp,
    sampleRateHz: e.sampleRateHz,
    duckingEnabled: e.ducking.enabled,
    attenuationDb: e.ducking.attenuationDb,
    voiceLocked: s ? s.locked : !1,
    voiceProfileName: s ? s.displayName : "Built-in Narrator (Default)",
    status: e.truePeakDbtp <= -1 ? "ready" : "needs_config"
  };
}
function Sd(h) {
  const e = h.settings.fps, s = h.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), n = h.avSyncAnchors ?? [], a = n.filter((l) => l.kind === "beat_cut"), i = h.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = n.reduce((l, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > l ? m : l;
  }, 0);
  return {
    fps: e,
    sampleRateHz: s,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(c.toFixed(2)),
    withinOneFrame: c <= t,
    beatLockedCutCount: a.length,
    alignedCueCount: i.length
  };
}
function Pd(h) {
  const e = [];
  for (const s of h.tracks)
    if (s.kind === "video")
      for (const t of s.clips)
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
const kt = 2500, Vn = 3e4, Td = "bot-group-member-";
function zn(h) {
  return h.toLowerCase().startsWith(Td);
}
function Rs(h) {
  if (!h?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const t = Object.entries(s).filter(([, n]) => n !== void 0).sort(([n], [a]) => n.localeCompare(a));
      return Object.fromEntries(t.map(([n, a]) => [n, e(a)]));
    }
    return s;
  };
  return JSON.stringify(e(h));
}
function lt(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function ze(h) {
  return !lt(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function Io(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function ct(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function ts(h, e, s) {
  return !h || !e || h === e ? !0 : zn(h) || zn(e);
}
function We(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? Ft(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class Md {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new cd();
  convergedMessageTargets = /* @__PURE__ */ new Map();
  convergedBatchAliases = /* @__PURE__ */ new Map();
  pairedTerminalHistoryIds = /* @__PURE__ */ new Map();
  messageActionPayloads = /* @__PURE__ */ new Map();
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
  aeHostDiagnostics = Xc;
  aeSelectedTemplateId = ta[0]?.id ?? "ovs_tpl_kinetic_title";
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
  cachedBaseDoc = null;
  projectDocVersion = 0;
  cachedAuthVersion = -1;
  cachedAuthRev = -1;
  cachedAuthClipId = null;
  cachedAuthPlayhead = null;
  cachedBotProposalsTracks = null;
  cachedBotProposals = [];
  emptyNeedsMeCards = [];
  listeners = /* @__PURE__ */ new Set();
  playheadListeners = /* @__PURE__ */ new Set();
  choreographer;
  adoptedExternalProposalIds = /* @__PURE__ */ new Map();
  autonomousDrainQueue = Promise.resolve();
  disposed = !1;
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(e = ic(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const t = new ac(e, {
      maxDepth: 100
    }), n = () => {
      this.cachedBaseDoc = null;
    }, a = t.execute.bind(t), i = t.patchSnapshots.bind(t), c = t.undo.bind(t), l = t.redo.bind(t);
    t.execute = (d, m) => (n(), a(d, m)), t.patchSnapshots = (d) => {
      n(), i(d);
    }, t.undo = () => (n(), c()), t.redo = () => (n(), l()), this.history = t, this.exportProvider = s.exportProvider ?? _o, this.connectorRegistry = s.connectorRegistry ?? ad(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new Rl({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Kl(() => this.emit(!0));
  }
  cancelChoreography() {
    this.disposed || this.choreographer.cancelChoreography(!0);
  }
  setCursorsPaused(e) {
    this.disposed || this.choreographer.setPaused(e);
  }
  dispose() {
    this.disposed = !0, this.choreographer.dispose(), this.listeners.clear(), this.playheadListeners.clear();
  }
  syncChoreographerLiveState(e = this.getAuthoritativeProject(), s = this.discoveredBots) {
    this.choreographer.syncLiveState(
      {
        teamLiveStatus: this.teamLiveStatus,
        roomMessages: e.collaborationRoom?.messages ?? [],
        discoveredBots: s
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
  subscribePlayhead = (e) => this.disposed ? () => {
  } : (this.playheadListeners.add(e), () => {
    this.playheadListeners.delete(e);
  });
  getPlayhead = () => this.playhead;
  emitPlayhead() {
    if (!this.disposed)
      for (const e of this.playheadListeners)
        try {
          e();
        } catch (s) {
          console.error("[WorkbenchStore] playhead listener error", s);
        }
  }
  emit(e = !1) {
    if (!this.disposed) {
      e || (this.projectDocVersion += 1);
      for (const s of this.listeners)
        try {
          s();
        } catch (t) {
          console.error("[WorkbenchStore] listener error", t);
        }
      this.emitPlayhead();
    }
  }
  getBaseProjectDoc() {
    return this.cachedBaseDoc === null && (this.cachedBaseDoc = this.history.current), this.cachedBaseDoc;
  }
  getAuthoritativeProject() {
    if (this.cachedAuthProject !== null && this.cachedAuthVersion === this.projectDocVersion && this.cachedAuthRev === this.publishedRevision && this.cachedAuthClipId === this.selectedClipId && this.cachedAuthPlayhead === this.playhead)
      return this.cachedAuthProject;
    const e = {
      ...this.getBaseProjectDoc(),
      revision: this.publishedRevision,
      selectedClipId: this.selectedClipId,
      playhead: { ...this.playhead }
    };
    return this.cachedAuthProject = e, this.cachedAuthVersion = this.projectDocVersion, this.cachedAuthRev = this.publishedRevision, this.cachedAuthClipId = this.selectedClipId, this.cachedAuthPlayhead = this.playhead, e;
  }
  getMemoizedBotProposals(e) {
    if (this.cachedBotProposalsTracks === e.tracks)
      return this.cachedBotProposals;
    const s = Pd(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((n) => n.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return Hn(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const t = Lt.parse(e), n = t.id !== this.history.current.id, a = s && !n;
    this.liveProjectBaseline = t, n ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : a || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(t, a, !a);
  }
  replaceProjectDocument(e, s, t = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const a = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), i = {
      ...e,
      revision: a
    };
    this.history.execute({
      label: `Sync external project revision ${a}`,
      apply: () => i
    }), this.publishedRevision = a, this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }, this.lastTimelineError = null, t && this.projectLoadEpoch++, s || this.projectChatEpoch++, this.syncChoreographerLiveState(i), this.emit();
  }
  applyLiveProjectDocument(e) {
    const s = this.getAuthoritativeProject();
    if (e.id !== s.id) return;
    const t = Lt.safeParse(e);
    if (!t.success || !nt(t.data).valid) return;
    const n = t.data, a = md(this.liveProjectBaseline, s, n), i = nt(a).valid ? a : pa(s, n), c = this.adoptedExternalProposalIds.get(n.id), l = c?.size && i.pendingTimelineProposals?.length ? {
      ...i,
      pendingTimelineProposals: i.pendingTimelineProposals.filter(
        (p) => !c.has(p.proposalId)
      )
    } : i;
    if (this.liveProjectBaseline = n, !this.hasMeaningfulExternalSyncDiff(s, l)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(s, l), m = mo(s, l);
    if (m && this.choreographer.startChoreography(m, void 0, !1), d)
      this.replaceProjectDocument(l, !0);
    else {
      const p = l.revision > this.publishedRevision ? l.revision : this.allocateNextRevision(), g = { ...l, revision: p };
      this.history.patchSnapshots((S) => S === s ? g : S), this.publishedRevision = p, this.syncChoreographerLiveState(g), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, s) {
    const t = (n) => ({
      name: n.name,
      settings: n.settings,
      tracks: n.tracks,
      nodeGraphs: n.nodeGraphs,
      luts: n.luts,
      permissionMode: n.permissionMode,
      pendingTimelineProposals: n.pendingTimelineProposals,
      pendingNeedsMeCards: n.pendingNeedsMeCards,
      pendingBotPatches: n.pendingBotPatches
    });
    return JSON.stringify(t(e)) !== JSON.stringify(t(s));
  }
  hasMeaningfulExternalSyncDiff(e, s) {
    const t = (n) => ({
      ...n,
      revision: 0,
      updatedAt: "",
      orcaConnection: n.orcaConnection ? { ...n.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(t(e)) !== JSON.stringify(t(s));
  }
  needsLiveProjectSave(e) {
    return hd(e, this.liveProjectBaseline);
  }
  confirmLiveProjectSave(e, s) {
    this.isCurrentProject(e.id, s) && (this.liveProjectBaseline = e);
  }
  isCurrentProject(e, s) {
    return this.history.current.id === e && this.projectLoadEpoch === s;
  }
  isCurrentChatSession(e, s) {
    return this.history.current.id === e && this.projectChatEpoch === s;
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), s = this.history.getUndoLabels(), t = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: s[s.length - 1] ?? null,
      invariants: nt(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Hn(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Cd(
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
      audioQc: kd(e),
      syncQc: Sd(e),
      botProposals: this.getMemoizedBotProposals(e),
      activeExecutionPlan: this.activeExecutionPlan,
      lastApprovalToken: this.lastApprovalToken,
      pendingNeedsMeCards: e.pendingNeedsMeCards ?? this.emptyNeedsMeCards,
      isHumanTimelineDragging: this.humanTimelineDragging,
      bufferedExternalSyncCount: this.bufferedExternalSyncQueue.length,
      ephemeralBotPresence: this.choreographer.getPresence(),
      choreoEnteringTargets: this.choreographer.getEnteringTargets()
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Consistency, Audio, AV-Sync & Brand Replication (OVS-13/14/15/19)
  // ---------------------------------------------------------------------------
  upsertAssetReference(e, s = {}) {
    const t = co.parse(e), a = this.getAuthoritativeProject().assetReferences ?? [];
    let i = a.findIndex((d) => d.id === t.id);
    i < 0 && s.matchByContentSha256 && t.contentSha256 && (i = a.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const c = i < 0 ? [...a, t] : a.map(
      (d, m) => m !== i ? d : s.replaceExisting ? t : co.parse({
        ...d,
        ...t,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...t.referenceUris])),
        canonicalTraitTokens: t.canonicalTraitTokens.length > 0 ? t.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || t.metadata ? { ...d.metadata ?? {}, ...t.metadata ?? {} } : void 0
      })
    );
    if (i >= 0 && JSON.stringify(a[i]) === JSON.stringify(c[i]))
      return a[i];
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${t.name}`,
      apply: (d) => ({
        ...d,
        revision: l,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: c
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), i < 0 ? t : c[i];
  }
  upsertAssetReferenceAndLock(e, s) {
    const t = co.parse(e), n = rc.parse(s), a = this.getAuthoritativeProject(), i = [
      ...(a.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], c = [
      ...(a.consistencyLocks ?? []).filter((p) => p.id !== n.id),
      n
    ], l = wn(i, c, {
      clipId: a.selectedClipId ?? void 0
    }), d = l.valid ? Dn(l, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${n.scope})`,
      apply: (p) => ({
        ...p,
        revision: m,
        assetReferences: i,
        consistencyLocks: c
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const s = xl(e), n = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((i) => i.id !== s.id),
      s
    ], a = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${s.displayName}`,
      apply: (i) => ({
        ...i,
        revision: a,
        voiceProfiles: n
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), s;
  }
  updateAudioMixSpec(e = -14, s = {}) {
    const t = Bs(e, s), n = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${t.targetLufs} LUFS`,
      apply: (a) => ({
        ...a,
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
  loadReferenceVideoBreakdown(e, s) {
    const t = cc.parse(e), n = lc.parse(s), a = this.getAuthoritativeProject(), i = t.fps, c = Math.max(1, Math.round(i)), l = a.nodeGraphs[0]?.id ?? null, d = go.find(
      (T) => T.id === t.recommendedLutId
    ), m = d && !a.luts.some((T) => T.id === d.id) ? [...a.luts, d] : [...a.luts], p = m.some(
      (T) => T.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, g = a.nodeGraphs.map((T) => ({
      ...T,
      nodes: T.nodes.map(
        (q) => q.kind === "lut_3d" ? { ...q, params: { ...q.params, lutId: p } } : q
      )
    })), S = Ts[0], f = /* @__PURE__ */ new Map();
    for (const T of [...S.assets, ...a.assetReferences ?? []])
      f.set(T.id, T);
    const y = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && f.set(y, {
      id: y,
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
    for (const T of n.targetAssetIds)
      f.has(T) || f.set(T, {
        id: T,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${T})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${T}.png`],
        framingAnchor: "product_hero"
      });
    const x = [...f.values()], A = /* @__PURE__ */ new Map();
    for (const T of a.consistencyLocks ?? [])
      A.set(T.id, T);
    for (const T of n.targetAssetIds) {
      const q = `lock_brand_${T}`;
      A.set(q, {
        id: q,
        assetId: T,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && A.set(`lock_${y}`, {
      id: `lock_${y}`,
      assetId: y,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const P = [...A.values()], O = Nn({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), E = [
      ...(a.voiceProfiles ?? []).filter((T) => T.id !== O.id),
      O
    ], G = Bs(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const u = t.shots.map((T) => {
      const q = Math.max(1, Math.round(T.durationSec * c)), Re = {
        id: `clip_rep_${T.shotIndex + 1}`,
        name: `${String(T.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${T.framing} (${T.cameraMotion})`,
        sourceRange: Ae(
          re(0, i),
          re(q, i)
        ),
        timelineStart: re($, i),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${T.shotIndex + 1}.mov`,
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
          framing: T.framing,
          cameraMotion: T.cameraMotion,
          visualSummary: T.visualSummary,
          cutOnBeat: T.cutOnBeat,
          breakdownId: t.id
        }
      };
      return $ += q, Re;
    }), W = Math.max(
      c,
      $ > 0 ? $ : Math.round(t.durationSec * c)
    ), w = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), L = [];
    let U = 0;
    for (let T = 0; T < W; T += w)
      L.push({
        id: `beat_rep_${U + 1}`,
        time: re(T, i),
        strength: U % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(U / 4),
        beatIndex: U % 4,
        isDownbeat: U % 4 === 0
      }), U += 1;
    let ce = 0;
    const ue = t.shots.map((T) => {
      const q = Math.max(1, Math.round(T.durationSec * c)), Me = {
        id: `cue_rep_${T.shotIndex + 1}`,
        range: Ae(
          re(ce, i),
          re(q, i)
        ),
        text: T.onScreenText ?? T.voiceoverLine ?? T.visualSummary
      };
      return ce += q, Me;
    }), ve = a.tracks.map((T) => {
      if (T.id === "trk_v1" && u.length > 0)
        return { ...T, clips: u };
      if (T.kind === "audio" && T.clips.length > 0) {
        const q = T.clips[0];
        return {
          ...T,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...q,
              timelineStart: re(0, i),
              sourceRange: Ae(
                re(0, i),
                re(W, i)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return T.kind === "subtitle" && ue.length > 0 ? {
        ...T,
        clips: [
          Ut.parse({
            ...T.clips[0] ?? {
              id: `clip_captions_${T.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: re(0, i),
            sourceRange: Ae(
              re(0, i),
              re(W, i)
            ),
            subtitleCues: ue
          })
        ]
      } : T;
    }), Y = wn(x, P, {
      clipId: u[0]?.id
    }), Pe = Y.valid ? Dn(Y, { tier: "builtin_baseline" }) : null, Ce = this.allocateNextRevision(), N = {
      ...a,
      name: `${n.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Ce,
      settings: {
        ...a.settings,
        fps: i
      },
      luts: m,
      nodeGraphs: g,
      tracks: ve,
      selectedClipId: u[0]?.id ?? a.selectedClipId,
      playhead: re(0, i),
      assetReferences: x,
      consistencyLocks: P,
      voiceProfiles: E,
      audioMixSpec: {
        ...G,
        ducking: {
          ...G.ducking,
          dialogueTrackIds: [...G.ducking.dialogueTrackIds],
          bgmTrackIds: [...G.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: n
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${n.targetBrandName})`,
      apply: () => N
    }), this.publishedRevision = Ce, this.playhead = N.playhead, this.selectedClipId = N.selectedClipId ?? null, this.lastCompiledReferencePack = Pe, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Pe,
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
    const s = this.getAuthoritativeProject(), t = Ts.find((N) => N.id === e.assetPackId) ?? Ts[0], n = e.targetLufs ?? -14, a = e.voiceLanguage ?? "en-US", i = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const N of [...t.assets, ...s.assetReferences ?? []])
      c.set(N.id, N);
    const l = /* @__PURE__ */ new Map();
    for (const N of [...t.locks, ...s.consistencyLocks ?? []])
      l.set(N.id, N);
    const d = [...c.values()], m = [...l.values()], p = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: s.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), g = Nn({
      id: `voice_builtin_${a.toLowerCase().replace("-", "_")}`,
      language: a,
      locked: !0
    }), S = [
      ...(s.voiceProfiles ?? []).filter((N) => N.id !== g.id),
      g
    ], f = Bs(n, {
      sampleRateHz: 48e3
    }), y = e.lutId ?? s.luts[0]?.id ?? null, x = y !== null ? go.find((N) => N.id === y) : void 0, A = x && !s.luts.some((N) => N.id === x.id) ? [...s.luts, x] : [...s.luts], P = y !== null && A.some((N) => N.id === y) ? s.nodeGraphs.map((N) => ({
      ...N,
      nodes: N.nodes.map(
        (T) => T.kind === "lut_3d" ? { ...T, params: { ...T.params, lutId: y } } : T
      )
    })) : s.nodeGraphs, O = s.settings.fps, E = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), G = En(E, i, 48e3), $ = On({
      samples: G,
      sampleRateHz: 48e3,
      fps: O
    }), u = s.tracks.map((N) => {
      if (N.kind !== "audio" || N.locked || N.clips.length === 0)
        return N;
      const T = N.clips[0];
      return {
        ...N,
        clips: [
          {
            ...T,
            beatMarkers: [...$.markers]
          },
          ...N.clips.slice(1)
        ]
      };
    }), W = e.creativeBrief.trim() || s.name;
    let w = {
      ...s,
      luts: A,
      nodeGraphs: P,
      tracks: u,
      assetReferences: d,
      consistencyLocks: m,
      voiceProfiles: S,
      audioMixSpec: {
        ...f,
        ducking: {
          ...f.ducking,
          dialogueTrackIds: [...f.ducking.dialogueTrackIds],
          bgmTrackIds: [...f.ducking.bgmTrackIds]
        }
      }
    };
    const L = w.tracks.find((N) => N.kind === "video");
    let U = 0;
    L && !L.locked && L.clips.length > 0 && (U = $n(w, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(O))
    }).cuts.length, w = Ln(w, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(O)),
      tier: p.tier
    }));
    const ce = w.tracks.find((N) => N.kind === "subtitle"), ue = w.tracks.find((N) => N.kind === "audio");
    if (ce && !ce.locked && ce.clips[0] && ue?.clips[0]) {
      const N = W.split(/[.!?。\n]+/).map((q) => q.trim()).filter((q) => q.length > 0), T = _l({
        scriptLines: N.length > 0 ? N : [W],
        audioDurationSec: E,
        fps: O,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ue.id,
        audioClipId: ue.clips[0].id
      });
      T.ok && (w = Al(w, {
        trackId: ce.id,
        clipId: ce.clips[0].id,
        alignment: T
      }));
    }
    const ve = this.allocateNextRevision(), Y = {
      ...w,
      revision: ve
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${n} LUFS)`,
      apply: () => Y
    }), this.publishedRevision = ve, this.lastCompiledReferencePack = p.pack;
    const Pe = {
      detectedBeats: $.markers.length,
      estimatedBpm: Math.round($.estimatedBpm || i),
      snappedCuts: U,
      elapsedMs: Number($.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = Pe, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ce = nt(Y);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: Pe,
      targetLufs: n,
      voiceProfileId: g.id,
      invariantsValid: Ce.valid,
      message: `Rough-cut ready via ${p.tier} (${$.markers.length} beats, ${U} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), t = s.settings.fps, n = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, a = s.tracks.find((E) => E.kind === "video"), i = s.tracks.filter((E) => E.kind === "audio"), c = i[0], l = i.find((E) => E.locked), d = i.reduce(
      (E, G) => E + G.clips.reduce(($, u) => $ + u.beatMarkers.length, 0),
      0
    );
    if (a?.locked || l)
      return this.lastTimelineError = a?.locked && l ? `视频轨「${a.name}」与音频轨「${l.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : a?.locked ? `目标视频轨「${a.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${l.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: n,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!c?.clips.some((E) => E.beatMarkers.length > 0);
    let p = s, g = d, S = n, f = 0;
    if (!m || e.redetect) {
      const E = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), G = En(E, n, 48e3), $ = On({
        samples: G,
        sampleRateHz: 48e3,
        fps: t
      });
      g = $.markers.length, S = Math.round($.estimatedBpm || n), f = Number($.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((u) => {
          if (u.kind !== "audio" || u.locked || u.clips.length === 0)
            return u;
          const W = u.clips[0];
          return {
            ...u,
            clips: [
              { ...W, beatMarkers: [...$.markers] },
              ...u.clips.slice(1)
            ]
          };
        })
      };
    }
    const y = p.tracks.find((E) => E.kind === "video");
    let x = 0;
    y && !y.locked && y.clips.length > 0 && (x = $n(p, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = Ln(p, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const A = this.allocateNextRevision(), P = {
      ...p,
      revision: A
    };
    this.history.execute({
      label: `Snap ${x} cuts to ${S} BPM beats`,
      apply: () => P
    }), this.publishedRevision = A;
    const O = {
      detectedBeats: g,
      estimatedBpm: S,
      snappedCuts: x,
      elapsedMs: f,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = O, this.lastTimelineError = null, this.emit(), O;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const s = this.getAuthoritativeProject(), t = os(s);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = Ts[0], a = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...n.assets], i = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
      assets: a,
      locks: i,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), l = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = c.pack.promptConstraintBlock ? `${l}
${c.pack.promptConstraintBlock}` : l, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
      id: m,
      clipId: t.id,
      batchId: s.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${m}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: c.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (S) => ({
        ...S,
        revision: g,
        assetReferences: a,
        consistencyLocks: i,
        tracks: S.tracks.map((f) => ({
          ...f,
          clips: f.clips.map(
            (y) => y.id !== t.id ? y : {
              ...y,
              takes: [...y.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: m,
      tier: c.tier,
      referencePack: c.pack,
      promptInjected: d
    };
  }
  // ---------------------------------------------------------------------------
  // Connector Registry & Extension Hooks (OVS-11, OVS-4, OVS-10)
  // ---------------------------------------------------------------------------
  registerConnector(e) {
    const s = this.connectorRegistry.register(e);
    return this.emit(), s;
  }
  registerAiProviderConnector(e) {
    const s = id(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = rd(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), t = s.reports[Un];
    if (t) {
      const n = t.diagnostics.hostStatus, a = t.diagnostics.platform, i = t.diagnostics.version, c = t.diagnostics.aerenderPath, l = t.diagnostics.remoteNodeHealthy, d = n === "ready" || n === "not_installed" || n === "binary_not_executable" || n === "unsupported_platform" ? n : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof a == "string" ? a : this.aeHostDiagnostics.platform,
        version: typeof i == "string" ? i : null,
        aerenderPath: typeof c == "string" ? c : null,
        remoteNodeHealthy: !!l,
        activeTier: d === "ready" ? "local_aerender" : "native_motion_webgpu"
      };
    }
    return this.emit(), s;
  }
  getConnectorDiagnostics() {
    return this.connectorRegistry.getDiagnosticsSnapshot();
  }
  // ---------------------------------------------------------------------------
  // AI Multi-Model Generation (OVS-4)
  // ---------------------------------------------------------------------------
  async submitAiGenerationBatch(e, s, t = {}) {
    const n = this.getAuthoritativeProject(), a = t.targetClipId !== void 0 ? t.targetClipId : n.selectedClipId ?? null, i = t.targetTrackId ?? n.tracks.find((g) => g.clips.some((S) => S.id === a))?.id ?? n.tracks.find((g) => g.kind === "video")?.id, l = await new Bl({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: n.id,
      request: e,
      providers: s,
      ...i ? { targetTrackId: i } : {},
      ...a ? { targetClipId: a } : {},
      mockMode: t.mockMode,
      allowMockFallback: t.allowMockFallback ?? !0,
      timeoutMs: t.timeoutMs
    }), d = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const g of l.results) {
      const S = `take_${g.variant.id}`;
      if (m[g.variant.id] = {
        isMock: g.isMock,
        takeId: S,
        ...g.resolution ? {
          resolution: `${g.resolution.width}x${g.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: g.fallbackUsed
      }, g.variant.status === "succeeded" && a) {
        const f = El(g, l.batch, {
          takeId: S
        });
        d.push(
          wl({
            take: f,
            targetClipId: a,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${s.join(", ")})`,
      apply: (g) => ({
        ...g,
        revision: p,
        generationBatches: [l.batch, ...g.generationBatches],
        tracks: a && d.length > 0 ? g.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (f) => f.id !== a ? f : {
              ...f,
              takes: [...f.takes, ...d]
            }
          )
        })) : g.tracks
      })
    }), this.publishedRevision = p, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), l;
  }
  // ---------------------------------------------------------------------------
  // After Effects 4-Tier Bridge & Native Motion (OVS-10)
  // ---------------------------------------------------------------------------
  selectAeTemplate(e) {
    this.aeSelectedTemplateId !== e && (this.aeSelectedTemplateId = e, this.aeParamValues = {}, this.aePluginGuard = null, this.emit());
  }
  setAeParamValue(e, s) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [e]: s
    }, this.emit();
  }
  resolveAeRoute(e, s = {}) {
    return Dl({
      template: e,
      hostDiscovery: yd(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, t = {}) {
    const n = this.getAuthoritativeProject(), a = typeof s == "string" ? Id(s, n) : s;
    if (!a)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Un,
        {
          operation: "render",
          template: a,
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
          onProgress: (m) => {
            this.aeRenderProgress = m.progress;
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
        const m = c.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || c.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? c.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: m,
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
    } catch (i) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: i instanceof Error ? i.message : String(i)
      };
    }
  }
  commitAeRoundTrip(e) {
    const s = this.getAuthoritativeProject(), t = Nl({
      ...e,
      project: s
    });
    if (!t.ok || !t.applied)
      return t;
    const n = this.allocateNextRevision(), a = {
      ...t.project,
      revision: n,
      tracks: t.project.tracks.map(
        (i) => i.id !== t.trackId ? i : {
          ...i,
          clips: i.clips.map(
            (c) => c.id !== t.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: bd
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${t.provenance.compId} onto ${t.clipId}`,
      apply: () => a
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: a
    };
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, s) {
    const t = this.getAuthoritativeProject();
    let n;
    try {
      n = s(t);
    } catch (c) {
      if (c instanceof jt)
        return this.lastTimelineError = c.message, this.emit(), !1;
      throw c;
    }
    if (n.revision === t.revision)
      return !1;
    const a = this.allocateNextRevision(), i = {
      ...n,
      revision: a
    };
    return this.history.execute({
      label: e,
      apply: () => i
    }), this.publishedRevision = a, i.selectedClipId !== t.selectedClipId && (this.selectedClipId = i.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const s = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = s, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const s = re(Math.max(0, e.value), e.rate);
    if (this.playhead.value === s.value && this.playhead.rate === s.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = s, this.publishedRevision = t, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (s) => ho(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => ho(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => ho(s, e, "locked")
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (t) => ra(t, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => gd(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (t) => fd(t, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (t) => vd(t, e));
    if (s) {
      const t = os(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => To(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const t = this.history.current.settings.fps, n = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (a) => To(a, e, re(n, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "video").length + 1;
    let n = `trk_v${t}`, a = t;
    for (; e.tracks.some((d) => d.id === n); )
      a += 1, n = `trk_v${a}`;
    const i = {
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
      label: `Add video track ${i.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(c, 0, i), {
          ...d,
          revision: l,
          tracks: m
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), i;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let n = `trk_a${t}`, a = t;
    for (; e.tracks.some((d) => d.id === n); )
      a += 1, n = `trk_a${a}`;
    const i = {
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
      label: `Add audio track ${i.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(c, 0, i), {
          ...d,
          revision: l,
          tracks: m
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), i;
  }
  insertMediaClip(e, s) {
    return this.runTimelineMutation(
      `Insert media ${s.label} onto ${e}`,
      (t) => {
        const n = t.settings.fps, a = t.tracks.find((f) => f.id === e);
        if (!a)
          throw new jt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (a.locked)
          throw new jt(
            "TRACK_LOCKED",
            `Track "${a.name}" is locked`
          );
        if (a.kind === "audio" && s.kind !== "audio")
          throw new jt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (a.kind === "video" && s.kind === "audio")
          throw new jt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const i = Math.max(
          Math.max(1, Math.round(0.25 * n)),
          Math.round(s.durationFrames)
        );
        let c = Math.max(0, Math.round(s.atFrame)), l = t;
        if (s.mode === "append") {
          let f = 0;
          for (const y of a.clips)
            f = Math.max(
              f,
              y.timelineStart.value + y.sourceRange.duration.value
            );
          c = f;
        } else (a.kind === "video" || a.kind === "subtitle") && a.clips.some((y) => {
          const x = y.timelineStart.value, A = x + y.sourceRange.duration.value;
          return x < c + i && A > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (y) => y.id !== e ? y : {
              ...y,
              clips: y.clips.map((x) => x.timelineStart.value + x.sourceRange.duration.value > c ? {
                ...x,
                timelineStart: re(
                  x.timelineStart.value + i,
                  n
                )
              } : x)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const f of l.tracks)
          for (const y of f.clips) d.add(y.id);
        const m = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, g = 2;
        for (; d.has(p); )
          p = `${m}_${g}`, g += 1;
        const S = {
          id: p,
          name: s.label,
          sourceRange: Ae(
            re(0, n),
            re(i, n)
          ),
          timelineStart: re(c, n),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: Ae(
              re(0, n),
              re(i, n)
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
            mediaAssetId: s.mediaAssetId,
            mediaDurationFrames: i
          }
        };
        return as(l, e, S);
      }
    );
  }
  moveClip(e, s, t, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${t.value}`,
      (a) => oa(a, e, s, t, n)
    );
  }
  trimClip(e, s, t) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${t.value}`,
      (n) => As(n, e, s, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => Ol(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => $l(s, e)
    );
  }
  upsertSubtitleCue(e, s, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${s}`,
      (n) => Ll(n, e, s, t)
    );
  }
  deleteSubtitleCue(e, s, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${s}`,
      (n) => jl(n, e, s, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, t) {
    const n = dc.parse(t), i = this.history.current.nodeGraphs.find((d) => d.id === e), c = i?.nodes.find(
      (d) => d.id === s && d.kind === "color_grade"
    );
    if (!i || !c || c.kind !== "color_grade")
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${s}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === s && p.kind === "color_grade" ? { ...p, params: n } : p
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
  setClipTransition(e, s, t) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const i = t ? Yn.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: i ? `Set ${s} transition (${i.presetId}) on ${e}` : `Clear ${s} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const p = { ...m };
            return s === "in" ? i ? p.transitionIn = i : delete p.transitionIn : i ? p.transitionOut = i : delete p.transitionOut, p;
          })
        }))
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, s, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const i = na.parse(s), c = ia(i), l = aa.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${i} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((g) => g.id !== e ? g : {
            ...g,
            metadata: {
              ...g.metadata ?? {},
              commercialMotion: {
                templateId: i,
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
    const t = this.history.current.tracks.flatMap((a) => a.clips).find((a) => a.id === e);
    if (!t || !t.metadata?.commercialMotion) return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (a) => ({
        ...a,
        revision: n,
        tracks: a.tracks.map((i) => ({
          ...i,
          clips: i.clips.map((c) => {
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
  applyMotion3DScene(e, s) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const a = Jn.parse(s), i = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${a.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: i,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: a,
            postprocessing: a.postprocessing
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const t = this.history.current.tracks.flatMap((a) => a.clips).find((a) => a.id === e);
    if (!t || !t.motion3D && !t.postprocessing)
      return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (a) => ({
        ...a,
        revision: n,
        tracks: a.tracks.map((i) => ({
          ...i,
          clips: i.clips.map((c) => {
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
  applyMathExplainerScene(e, s) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const a = uc.parse(s), i = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${a.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: i,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: a
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const t = this.history.current.tracks.flatMap((a) => a.clips).find((a) => a.id === e);
    if (!t || !t.mathExplainer)
      return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (a) => ({
        ...a,
        revision: n,
        tracks: a.tracks.map((i) => ({
          ...i,
          clips: i.clips.map((c) => {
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
  applyProgrammaticMotionTemplate(e, s, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const i = pc.parse(s), c = Fl(i), l = hc.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${i} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((g) => g.id !== e ? g : {
            ...g,
            metadata: {
              ...g.metadata ?? {},
              programmaticMotion: {
                templateId: i,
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
    const t = this.history.current.tracks.flatMap((a) => a.clips).find((a) => a.id === e);
    if (!t || !t.metadata?.programmaticMotion) return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (a) => ({
        ...a,
        revision: n,
        tracks: a.tracks.map((i) => ({
          ...i,
          clips: i.clips.map((c) => {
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
  updateLut3d(e, s, t, n) {
    const a = Math.min(
      1,
      Math.max(0, Number.isFinite(n) ? n : 1)
    ), i = this.history.current, c = i.nodeGraphs.find((p) => p.id === e), l = c?.nodes.find((p) => p.id === s && p.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = t !== null && !i.luts.some((p) => p.id === t) ? go.find((p) => p.id === t) : void 0;
    if (t !== null && !i.luts.some((p) => p.id === t) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (p) => ({
        ...p,
        revision: m,
        luts: d && !p.luts.some((g) => g.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (S) => S.id === s && S.kind === "lut_3d" ? {
                ...S,
                params: { lutId: t, intensity: a }
              } : S
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, s, t) {
    const a = this.history.current.nodeGraphs.find((d) => d.id === e), i = a?.nodes.find((d) => d.id === s);
    if (!a || !i)
      return !1;
    const c = t ?? !i.enabled;
    if (c === i.enabled)
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${s}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === s ? { ...p, enabled: c } : p
            )
          }
        )
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, s = {}) {
    return Mo(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const t = this.getAuthoritativeProject(), n = this.allocateNextRevision(), a = `exp_${e}_${t.exportManifests.length + 1}`, i = Zl(
      { ...t, revision: n },
      e,
      {
        ...s,
        id: a,
        provider: this.exportProvider
      }
    ), c = Mo(
      {
        ...t,
        revision: n,
        exportManifests: [...t.exportManifests, i]
      },
      e,
      {
        ...s,
        provider: this.exportProvider
      }
    );
    return this.history.execute({
      label: `Queue ${e.toUpperCase()} export plan`,
      apply: (l) => ({
        ...l,
        revision: n,
        exportManifests: [...l.exportManifests, i]
      })
    }), this.publishedRevision = n, this.lastExportPreview = c, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${c.fileName}）。` : `Validated ${e.toUpperCase()} export (${a} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), i;
  }
  planExportStub(e) {
    return this.planExport(e);
  }
  // ---------------------------------------------------------------------------
  // Phase 2.1 All-in-One Multi-Bot Collaboration, Proposals & Live Sync (OVS-20)
  // ---------------------------------------------------------------------------
  renameProject(e) {
    const s = e.trim();
    if (!s || s === this.history.current.name)
      return !1;
    const t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${s}」`,
      apply: (a) => ({
        ...a,
        name: s,
        revision: t,
        updatedAt: n
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const s = this.getAuthoritativeProject(), t = mc(s, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const a = t.proposal.patch, i = (/* @__PURE__ */ new Date()).toISOString(), c = a.authorBotId === "director-bot" || a.authorBotId === "visual-grade-bot" || a.authorBotId === "audio-beat-bot" || a.authorBotId === "edit-export-bot" ? a.authorBotId : "director-bot", l = Fe[c], d = {
      id: `act_${a.patchId}_${Date.now()}`,
      botId: a.authorBotId,
      role: c,
      targetAnchor: a.targetAnchor ?? l.defaultAnchor,
      summaryZh: a.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: i,
      proposalId: a.patchId
    }, m = {
      botId: a.authorBotId,
      role: c,
      displayNameZh: l.displayNameZh,
      colorHex: l.colorHex,
      status: "waiting_approval",
      targetAnchor: a.targetAnchor ?? l.defaultAnchor,
      actionBubbleZh: a.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: i,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (g) => {
        const S = (g.pendingBotPatches ?? []).filter(
          (x) => x.patchId !== a.patchId
        ), f = (g.botPresence ?? []).filter(
          (x) => x.botId !== m.botId
        ), y = (g.botActions ?? []).slice(-49);
        return {
          ...g,
          revision: p,
          updatedAt: i,
          pendingBotPatches: [...S, a],
          botPresence: [...f, m],
          botActions: [...y, d],
          ...g.orcaConnection ? {
            orcaConnection: {
              ...g.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: i
            }
          } : {}
        };
      }
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const s = this.getAuthoritativeProject(), t = (s.pendingBotPatches ?? []).find(
      (S) => S.patchId === e
    );
    if (!t)
      return { ok: !1, error: `未找到提案 ${e}` };
    const n = (/* @__PURE__ */ new Date()).toISOString(), a = {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: s.revision
    };
    let i;
    try {
      i = gc(s, a, {
        timestamp: n
      });
    } catch (S) {
      const f = S instanceof Error ? S.message : String(S);
      return this.lastTimelineError = f, this.emit(), { ok: !1, error: f };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = Fe[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: n,
      proposalId: e
    }, m = this.allocateNextRevision(), p = i.pendingBotPatches ?? [], g = {
      ...i,
      revision: m,
      updatedAt: n,
      botPresence: (i.botPresence ?? []).map(
        (S) => S.botId === t.authorBotId ? {
          ...S,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: n
        } : S
      ),
      botActions: [...(i.botActions ?? []).slice(-49), d],
      ...i.orcaConnection ? {
        orcaConnection: {
          ...i.orcaConnection,
          liveSyncPhase: p.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: n
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => g
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((a) => a.patchId === e))
      return !1;
    const t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (a) => ({
        ...a,
        revision: t,
        updatedAt: n,
        pendingBotPatches: (a.pendingBotPatches ?? []).filter(
          (i) => i.patchId !== e
        )
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const s = this.getAuthoritativeProject(), t = (s.pendingBotPatches ?? []).find(
      (l) => l.patchId === e
    );
    if (!t) return null;
    const n = (/* @__PURE__ */ new Date()).toISOString(), a = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, i = {
      ...t,
      patchId: a,
      expectedRevision: s.revision,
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
          i
        ]
      })
    }), this.publishedRevision = c, this.emit(), i;
  }
  setBotPresence(e, s) {
    const t = e.map(
      (c) => fc.parse(c)
    ), n = s ? vc.parse(s) : void 0, a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: n ? `Bot 动态：${n.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: a,
        updatedAt: i,
        botPresence: t,
        ...n ? {
          botActions: [
            ...(c.botActions ?? []).slice(-49),
            n
          ]
        } : {}
      })
    }), this.publishedRevision = a, this.emit();
  }
  setOrcaConnection(e, s = !0) {
    const t = this.getAuthoritativeProject(), n = t.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, a = bc.parse({
      ...n,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), i = this.allocateNextRevision(), c = (l) => l.id === t.id ? { ...l, revision: i, orcaConnection: {
      ...a,
      ...l.orcaConnection,
      ...e,
      lastSyncAtIso: a.lastSyncAtIso
    } } : l;
    s ? this.history.execute({ label: `更新 Orca 协同状态 (${a.liveSyncPhase})`, apply: c }) : this.history.patchSnapshots(c), this.publishedRevision = i, this.emit();
  }
  setGitHubBinding(e) {
    const s = yc.parse(e), t = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${s.status})`,
      apply: (n) => ({
        ...n,
        revision: t,
        githubBinding: s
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
    const s = Date.now(), t = e?.templateId ?? "brand-15s-flagship", n = e?.promptZh ?? (t === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : t === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: n,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: t === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: t === "tech-unboxing-15s" ? 128 : 120
    });
    const a = this.getAuthoritativeProject(), i = (/* @__PURE__ */ new Date()).toISOString(), c = a.tracks.find((f) => f.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Fe["director-bot"].displayNameZh,
        colorHex: Fe["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${d}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: i,
        ttlMs: 8e3
      },
      {
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        displayNameZh: Fe["visual-grade-bot"].displayNameZh,
        colorHex: Fe["visual-grade-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "zone:preview",
        relativeOffset: { x: 0.62, y: 0.42 },
        actionBubbleZh: "生成电影级暖调高对比调色提案，可点分屏对比",
        progressPct: 100,
        updatedAtIso: i,
        ttlMs: 8e3
      },
      {
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        displayNameZh: Fe["audio-beat-bot"].displayNameZh,
        colorHex: Fe["audio-beat-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:A1",
        relativeOffset: { x: 0.36, y: 0.45 },
        actionBubbleZh: "已对齐 120 拍重音并优化人声背景压低",
        progressPct: 100,
        updatedAtIso: i,
        ttlMs: 8e3
      },
      {
        botId: "edit-export-bot",
        role: "edit-export-bot",
        displayNameZh: Fe["edit-export-bot"].displayNameZh,
        colorHex: Fe["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: i,
        ttlMs: 8e3
      }
    ], p = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${d}`,
        summaryZh: "完成 15s 品牌大片三段分镜编排与主镜头锁定",
        timestampIso: i
      },
      {
        id: `act_demo_vis_${Date.now() + 1}`,
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        targetAnchor: "zone:preview",
        summaryZh: "提交温暖电影质感调色提案（支持分屏对比）",
        timestampIso: i,
        proposalId: "patch_demo_visual_grade"
      },
      {
        id: `act_demo_aud_${Date.now() + 2}`,
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        targetAnchor: "track:A1",
        summaryZh: "提交副歌重拍卡点与旁白清晰度优化提案",
        timestampIso: i,
        proposalId: "patch_demo_audio_beat"
      },
      {
        id: `act_demo_edt_${Date.now() + 3}`,
        botId: "edit-export-bot",
        role: "edit-export-bot",
        targetAnchor: "track:S1",
        summaryZh: "提交品牌中文主字幕与片尾动态标版提案",
        timestampIso: i,
        proposalId: "patch_demo_subtitle_title"
      }
    ], g = this.allocateNextRevision(), S = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: g,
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
        expectedRevision: g,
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
        expectedRevision: g,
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
      apply: (f) => ({
        ...f,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: g,
        updatedAt: i,
        botPresence: m,
        botActions: [...(f.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: S
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - s,
      patchIds: S.map((f) => f.patchId),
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
    const s = e.trim();
    if (!s)
      return {
        ok: !1,
        kind: "bot_patch",
        summaryZh: "请输入想要 Bot 调整的指令",
        error: "EMPTY_INSTRUCTION"
      };
    const t = s.toLowerCase();
    if (t.includes("github") || s.includes("提交") || s.includes("备份") || s.includes("分支") || t.includes("pr") || s.includes("评审") || t.includes("commit") || t.includes("push")) {
      const l = s.includes("分支") || t.includes("branch") ? "create_variant_branch" : t.includes("pr") || s.includes("评审") ? "open_review_pr" : s.includes("初始化") || s.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: l,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${l}）`
      };
    }
    const n = this.getAuthoritativeProject(), a = `patch_nl_${Date.now().toString(36)}`;
    let i;
    if (s.includes("暖") || s.includes("冷") || s.includes("亮") || s.includes("暗") || s.includes("调色") || s.includes("电影") || s.includes("对比") || s.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const l = s.includes("冷") || t.includes("cool"), d = s.includes("亮") || t.includes("bright");
      i = {
        patchId: a,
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
        summaryZh: `调色方案：${s}`,
        targetAnchor: "zone:preview"
      };
    } else if (s.includes("节拍") || s.includes("卡点") || s.includes("重拍") || s.includes("副歌") || s.includes("配音") || s.includes("人声") || s.includes("音频") || s.includes("背景") || t.includes("beat") || t.includes("audio") || t.includes("voice"))
      i = {
        patchId: a,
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
        summaryZh: `节拍与混音方案：${s}`,
        targetAnchor: "track:A1"
      };
    else if (s.includes("字幕") || s.includes("标题") || s.includes("片头") || s.includes("片尾") || s.includes("模板") || t.includes("subtitle") || t.includes("caption") || t.includes("title"))
      i = {
        patchId: a,
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        timelineEdits: [
          {
            action: "upsert_subtitle",
            trackId: "S1",
            payload: {
              cueId: "cue_01",
              text: s.length > 28 ? `${s.slice(0, 28)}…` : s,
              startSec: 0,
              durationSec: 4
            }
          }
        ],
        summaryZh: `字幕与标版方案：${s}`,
        targetAnchor: "track:S1"
      };
    else {
      const l = n.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      i = {
        patchId: a,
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
        summaryZh: `镜头节奏方案：${s}`,
        targetAnchor: l ? `clip:${l.id}` : "track:V1"
      };
    }
    const c = this.proposeBotPatch({
      schemaVersion: Ic,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: n.id,
      expectedRevision: n.revision,
      patch: i
    });
    return c.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: i,
      summaryZh: `已提交提案：${i.summaryZh ?? i.patchId}`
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
    const s = e[e.length - 1];
    try {
      this.mergeExternalProjectDocumentInternal(s, {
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
    const s = Lt.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(s);
      return;
    }
    this.mergeExternalProjectDocumentInternal(s, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, s) {
    const t = this.getAuthoritativeProject(), n = /* @__PURE__ */ new Map();
    for (const f of t.pendingBotPatches ?? [])
      n.set(f.patchId, f);
    for (const f of e.pendingBotPatches ?? [])
      n.set(f.patchId, f);
    const a = /* @__PURE__ */ new Map();
    for (const f of t.botPresence ?? [])
      a.set(f.botId, f);
    for (const f of e.botPresence ?? [])
      a.set(f.botId, f);
    const i = /* @__PURE__ */ new Map();
    for (const f of t.botActions ?? [])
      i.set(f.id, f);
    for (const f of e.botActions ?? [])
      i.set(f.id, f);
    const c = this.adoptedExternalProposalIds.get(t.id), l = new Map(
      (t.pendingTimelineProposals ?? []).map((f) => [f.proposalId, f])
    );
    for (const f of e.pendingTimelineProposals ?? [])
      c?.has(f.proposalId) || l.set(f.proposalId, f);
    const d = new Map(
      (t.pendingNeedsMeCards ?? []).map((f) => [f.decisionId, f])
    );
    for (const f of e.pendingNeedsMeCards ?? [])
      d.set(f.decisionId, f);
    const m = s.preserveLocalTracks ? t.tracks : e.tracks.map((f) => {
      const y = t.tracks.find((P) => P.id === f.id);
      if (!y) return f;
      const x = new Set(f.clips.map((P) => P.id)), A = y.clips.filter(
        (P) => !x.has(P.id)
      );
      return A.length === 0 ? f : {
        ...f,
        clips: [...f.clips, ...A]
      };
    }), p = Math.max(e.revision, this.publishedRevision) + 1, g = Lt.parse({
      ...s.preserveLocalTracks ? t : e,
      revision: p,
      tracks: m,
      botPresence: Array.from(a.values()),
      botActions: Array.from(i.values()).slice(-50),
      pendingBotPatches: Array.from(n.values()),
      pendingTimelineProposals: Array.from(l.values()),
      pendingNeedsMeCards: Array.from(d.values()),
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
    if (!this.hasMeaningfulExternalSyncDiff(t, g)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = g), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(t, g) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${p}`,
      apply: () => g
    }) : this.history.patchSnapshots((f) => f === t ? g : f), this.publishedRevision = p, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = g, this.projectLoadEpoch++, this.projectChatEpoch++);
    const S = mo(t, g);
    S && this.choreographer.startChoreography(S, void 0, !1), this.syncChoreographerLiveState(g), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Cc(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), t = kc(s, e);
    return t.ok && (this.history.execute({
      label: `收到时间线提案：${t.proposal.actionBubbleZh}`,
      apply: () => ({
        ...t.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), t;
  }
  applyTimelineEditProposal(e, s = "human-workbench") {
    const t = this.getAuthoritativeProject(), n = typeof s == "string" ? { actor: s, needsMeApproved: !1 } : {
      actor: s.actor ?? "human-workbench",
      needsMeApproved: s.needsMeApproved ?? !1,
      approvedDecisionId: s.approvedDecisionId
    }, a = Sc(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: n.actor,
      needsMeApproved: n.needsMeApproved,
      ...n.approvedDecisionId !== void 0 ? { approvedDecisionId: n.approvedDecisionId } : {}
    });
    if (!a.ok)
      return this.lastTimelineError = a.messageZh, this.emit(), a;
    const i = this.allocateNextRevision(), c = {
      ...a.project,
      revision: i
    };
    this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = i;
    let l = this.adoptedExternalProposalIds.get(t.id);
    return l || (l = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(t.id, l)), l.add(e), c.selectedClipId !== t.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...a,
      appliedRevision: i,
      project: c
    };
  }
  autoAdoptEligibleTimelineProposals() {
    const e = this.getAuthoritativeProject();
    if (e.permissionMode !== "generate_without_asking" && e.permissionMode !== "auto_execute")
      return;
    const s = this.adoptedExternalProposalIds.get(e.id), t = [...e.pendingTimelineProposals ?? []];
    for (const n of t)
      s?.has(n.proposalId) || n.requiresNeedsMe || n.appliedToMainTrack || n.operations.some((a) => a.op === "ripple_delete_clip") || this.applyTimelineEditProposal(n.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const t = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (a) => a.proposalId === e
    );
    if (!t) return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (a) => ({
        ...a,
        revision: n,
        pendingTimelineProposals: (a.pendingTimelineProposals ?? []).filter(
          (i) => i.proposalId !== e
        ),
        pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
          (i) => i.decisionId !== t.needsMeDecisionId && i.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = n, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, s) {
    const t = Pc.parse(e), n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[t],
      apply: (m) => ({
        ...m,
        revision: n,
        updatedAt: a,
        permissionMode: t
      })
    }), this.publishedRevision = n, this.emit(), !(t === "generate_without_asking" || t === "auto_execute"))
      return s?.syncPermissionMode ? Promise.resolve(s.syncPermissionMode(t)).then(() => {
      }) : Promise.resolve();
    const c = this.getAuthoritativeProject().id, l = this.projectChatEpoch, d = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(c, l)) return !1;
        const g = this.getAuthoritativeProject().permissionMode;
        return g === "generate_without_asking" || g === "auto_execute";
      };
      if (!m() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(t)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const p = [...this.getCollaborationRoom().messages];
      for (const g of p) {
        if (!m()) break;
        const S = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === g.messageId
        ), f = S?.turnTrace?.actionExecution;
        if (!S || !f || (S.messageId.startsWith("msg_orca_history_") || S.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(c)?.has(S.messageId)) continue;
        if ((f.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          S.messageId,
          s,
          m
        ), !m()) break;
        const x = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === g.messageId
        ), A = x?.turnTrace?.actionExecution;
        if (x && A?.pendingActions && qe(A) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(c, A.batchKey),
          x
        ) && (!A.pendingActions.some(
          (O) => O.type === "import_local_media"
        ) || s?.importMedia || s?.prepareMedia))
          try {
            await this.applyChatActions(
              x,
              A,
              A.pendingActions,
              s?.importMedia,
              s?.prepareMedia,
              !1,
              m
            );
          } catch {
          }
      }
    });
    return this.autonomousDrainQueue = d.catch(() => {
    }), d;
  }
  async drainPendingMediaAuthorizationsForMessage(e, s, t) {
    if (!s.prepareMedia) return;
    const n = this.getAuthoritativeProject(), a = n.collaborationRoom?.messages.find((l) => l.messageId === e), i = a?.turnTrace?.actionExecution;
    if (!a || !i || !i.pendingMediaAuthorizations?.length) return;
    const c = this.collectMessageBatchLockKeys(n.id, a, i.batchKey);
    if (this.tryAcquireBatchLocks(c))
      try {
        const l = [...i.pendingMediaAuthorizations ?? []];
        for (const d of l) {
          if (!t()) break;
          const m = this.findConvergedCollaborationMessage(e, a.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((f) => f.messageId === e), p = m?.turnTrace?.actionExecution;
          if (!m || !p || !p.pendingMediaAuthorizations?.some((f) => f.requestId === d.requestId))
            continue;
          const g = {
            type: "import_local_media",
            filePath: d.filePath,
            targetTrack: d.targetTrack,
            startFrame: d.startFrame,
            startSec: d.startSec,
            title: d.title,
            ...d.replaceTrack !== void 0 ? { replaceTrack: d.replaceTrack } : {}
          }, S = (f, y = !0) => {
            const x = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((G) => G.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p, O = y ? (P.pendingMediaAuthorizations ?? []).filter((G) => G.requestId !== d.requestId) : P.pendingMediaAuthorizations ?? [], E = (P.pendingActions?.length ?? 0) + O.length;
            this.commitChatActions(x, A, {
              ...P,
              pendingMediaAuthorizations: O,
              proposalCount: E,
              skippedCount: P.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...P.warnings ?? [], f])],
              status: P.appliedCount > 0 ? "applied" : E > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const f = await s.prepareMedia(g, p.batchKey).catch((y) => ({
              error: y instanceof Error ? y.message : "无法核验本机素材。"
            }));
            if (!t()) break;
            if ("error" in f) {
              S(f.error, !0);
              continue;
            }
            if ("ready" in f && f.ready && s.importMedia) {
              const y = await s.importMedia(f.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!t()) break;
              if (!y.ok) {
                S(y.error, !0);
                continue;
              }
              const x = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((u) => u.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p;
              if (!P.pendingMediaAuthorizations?.some((u) => u.requestId === d.requestId))
                continue;
              const O = vo(
                x,
                [{ action: { ...g, filePath: f.filePath }, media: y.media }],
                d.requestId
              ), E = nt(O.project);
              if (!O.appliedCount || !E.valid) {
                S(
                  O.warnings[0] ?? E.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const G = (P.pendingMediaAuthorizations ?? []).filter(
                (u) => u.requestId !== d.requestId
              ), $ = (P.pendingActions?.length ?? 0) + G.length;
              this.commitChatActions(O.project, A, {
                ...P,
                pendingMediaAuthorizations: G,
                proposalCount: $,
                appliedCount: P.appliedCount + O.appliedCount,
                summaryZh: O.summaryZh,
                status: "applied"
              });
            }
          } catch (f) {
            t() && S(f instanceof Error ? f.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(c);
      }
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((t) => t.entryId === e.entryId)) return;
    const s = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (t) => ({
        ...t,
        revision: s,
        updatedAt: e.createdAtIso,
        costLedger: [...t.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, xn(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), t = Tc.parse({
      ...s.budgetGuard ?? Mc,
      ...e,
      autoFallbackToAskOnCap: !0
    }), n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${t.runCostCapUsd.toFixed(2)} / $${t.projectCostCapUsd.toFixed(2)} / $${t.cycleCostCapUsd.toFixed(2)})`,
      apply: (i) => ({
        ...i,
        revision: n,
        updatedAt: a,
        budgetGuard: t
      })
    }), this.publishedRevision = n, this.emit(), t;
  }
  updateModelPoolConfig(e) {
    const s = this.getAuthoritativeProject(), t = Rc.parse({
      ...s.modelPoolConfig ?? So,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${t.enabledModelIds.length} 个云端模型）`,
      apply: (i) => ({
        ...i,
        revision: n,
        updatedAt: a,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? So;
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
      (a) => xc({
        ...a,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), t = _c.parse({
      ...s.autoApprovePolicy ?? Ac,
      ...e
    }), n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: t.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (i) => ({
        ...i,
        revision: n,
        updatedAt: a,
        autoApprovePolicy: t
      })
    }), this.publishedRevision = n, this.emit(), t;
  }
  planExecution(e) {
    const s = this.getAuthoritativeProject(), t = Bc(s, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const n = t.needsMeCard, a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString(), c = Lt.parse({
        ...s,
        revision: a,
        updatedAt: i,
        pendingNeedsMeCards: [
          ...(s.pendingNeedsMeCards ?? []).filter(
            (l) => l.decisionId !== n.decisionId && l.planId !== t.proposal.planId
          ),
          n
        ]
      });
      return this.activeExecutionPlan = {
        ...t.proposal,
        baseRevision: a
      }, this.history.execute({
        label: `生成前成本预算评估 (${t.proposal.planId})`,
        apply: () => c
      }), this.publishedRevision = a, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const s = this.getAuthoritativeProject(), t = _n(s, e), n = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (g) => ({
            ...g,
            revision: p,
            updatedAt: n,
            pendingNeedsMeCards: [
              ...(g.pendingNeedsMeCards ?? []).filter(
                (S) => S.planId !== e.plan.planId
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
        apply: (g) => ({
          ...g,
          revision: p,
          updatedAt: n,
          pendingNeedsMeCards: (g.pendingNeedsMeCards ?? []).filter(
            (S) => S.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = p, this.emit(), t;
    }
    const a = this.allocateNextRevision(), i = {
      ...s,
      revision: a,
      updatedAt: n,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (s.pendingNeedsMeCards ?? []).filter(
        (p) => p.planId !== e.plan.planId
      )
    }, c = {
      ...t.approvedPlan,
      baseRevision: a
    }, l = _n(i, {
      plan: c,
      action: "approve_plan",
      timestampIso: n
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, m = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => i
    }), this.publishedRevision = a, this.emit(), {
      ...t,
      approvedPlan: d,
      approvalToken: m
    };
  }
  async executeActivePlanDemo(e = {}) {
    return this.executeActivePlan(async (s) => e.simulateFailureStepId && s.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
      ok: !0,
      actualCostUsd: s.estimatedCostUsd,
      outputUri: `ovs://generated/${s.stepId}_${s.inputFingerprintSha256.slice(0, 8)}.mov`
    });
  }
  async executeActivePlanWithFal(e) {
    const s = this.executionRequests, t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (a) => {
      if (a.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const i = t.get(a.stepId) ?? e(a, s.find((d) => d.stepId === a.stepId));
      t.set(a.stepId, i);
      const { result: c, ledger: l } = await i;
      return l && n.set(a.stepId, l), c;
    }, n);
  }
  async executeActivePlan(e, s) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, n = this.getAuthoritativeProject(), a = await Ec(n, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== n.id) return a;
    const i = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const p of n.stepFingerprintCache ?? [])
      l.set(p.fingerprintSha256, p);
    for (const p of a.newCacheEntries)
      l.set(p.fingerprintSha256, p);
    const d = (n.pendingNeedsMeCards ?? []).filter(
      (p) => p.planId !== t.planId
    ), m = a.needsMeCard ? [...d, a.needsMeCard] : d;
    return this.history.execute({
      label: a.ok ? `完成生成执行（花费 $${a.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${a.haltedReasonCode ?? "PAUSED"})`,
      apply: (p) => ({
        ...p,
        revision: i,
        updatedAt: c,
        permissionMode: a.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...a.newLedgerEntries.map((g) => s?.get(g.stepId) ?? g)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            xn(p.costLedger)
          ) + a.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = i, a.ok && (this.activeExecutionPlan = null), this.emit(), a;
  }
  /**
   * Deterministic interactive demo: seeds Clips #1/#2/#4 + audio in SHA-256
   * fingerprint cache (`CACHED $0.00`), then plans partial rerun where only
   * edited Clip #3 Hero Shot (`$0.38`) + Local Grade (`$0.00`) run.
   */
  runDemoCostApprovalScenario() {
    const e = this.getAuthoritativeProject(), s = (/* @__PURE__ */ new Date()).toISOString(), t = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: lo({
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
        cachedAtIso: s
      },
      {
        stepId: "step_clip_02",
        targetClipIds: ["clip_hero"],
        fingerprintSha256: lo({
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
        cachedAtIso: s
      },
      {
        stepId: "step_audio_bgm",
        targetClipIds: ["clip_bgm_01"],
        fingerprintSha256: lo({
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
        cachedAtIso: s
      }
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (a) => ({
        ...a,
        revision: n,
        updatedAt: s,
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
  triggerMultiBotConflict(e, s = {}) {
    const t = this.getAuthoritativeProject(), n = (t.conflictSessions ?? []).find(
      (p) => p.status === "open" || p.status === "escalated_manual"
    ), a = n && e.length === 1 ? wc(t, n, e[0], s) : Dc(t, e, s), i = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...a.session,
      baseRevision: i,
      sourcePatches: a.session.sourcePatches.map((p) => ({
        ...p,
        expectedRevision: i
      })),
      candidates: a.session.candidates.map((p) => ({
        ...p,
        patchPayload: {
          ...p.patchPayload,
          expectedRevision: i
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (p) => p.conflictId !== l.conflictId
      ),
      l
    ], m = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (p) => p.conflictId !== l.conflictId
      ),
      a.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${l.conflictId})`,
      apply: (p) => ({
        ...p,
        revision: i,
        updatedAt: c,
        conflictSessions: d,
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = i, this.emit(), {
      ...a,
      session: l
    };
  }
  /**
   * Deterministic interactive demo: 2 Bots (`visual-grade-bot` + `audio-beat-bot`)
   * concurrently edit `clip_hero` on disjoint paramGroups -> synthesizes
   * `hybrid_merged` candidate (`<= 300ms`), scores 4 axes, and opens NeedsMe card.
   */
  runDemoMultiBotConflictScenario() {
    const e = this.getAuthoritativeProject(), s = e.tracks.find((a) => a.kind === "video")?.clips[1]?.id ?? e.tracks.find((a) => a.kind === "video")?.clips[0]?.id ?? "clip_hero", t = {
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
      targetAnchor: `clip:${s}`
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
          clipId: s,
          payload: { toleranceSec: 1.2 }
        }
      ],
      summaryZh: "音频节拍 Bot：副歌重拍精准卡点与人声压低背景乐",
      targetAnchor: `clip:${s}`
    };
    return this.triggerMultiBotConflict([t, n], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const s = this.getAuthoritativeProject(), t = Nc(s, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: l,
            updatedAt: d,
            conflictSessions: (m.conflictSessions ?? []).map(
              (p) => p.conflictId === e.conflictId && p.status !== "resolved" ? {
                ...p,
                baseRevision: l,
                sourcePatches: p.sourcePatches.map((g) => ({
                  ...g,
                  expectedRevision: l
                })),
                candidates: p.candidates.map((g) => ({
                  ...g,
                  patchPayload: {
                    ...g.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : p
            ),
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (p) => p.conflictId !== e.conflictId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = l, this.emit();
      }
      return t;
    }
    const n = this.allocateNextRevision(), a = n === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (l) => l.auditId === t.auditRecord.auditId ? Object.freeze({ ...l, appliedRevision: n }) : l
    ), i = {
      ...t.project,
      revision: n,
      conflictAuditLog: a
    }, c = a?.[a.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => i
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: c,
      project: i
    };
  }
  rollbackConflictResolution(e) {
    const s = this.getAuthoritativeProject(), t = Oc(s, e);
    if (!t.ok)
      return t;
    const n = this.allocateNextRevision(), a = {
      ...t.project,
      revision: n
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => a
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: a
    };
  }
  upsertPendingNeedsMeCard(e) {
    const s = $c.parse(e), t = this.getAuthoritativeProject(), n = t.pendingNeedsMeCards ?? [], a = n.findIndex((m) => m.decisionId === s.decisionId), i = a >= 0 ? n.map((m, p) => p === a ? s : m) : [...n, s], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
    this.history.patchSnapshots((m) => m.id !== d ? m : {
      ...m,
      revision: c,
      updatedAt: l,
      pendingNeedsMeCards: i
    }), this.publishedRevision = c, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const s = this.getAuthoritativeProject();
    if (!(s.pendingNeedsMeCards ?? []).some((i) => i.decisionId === e))
      return;
    const t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), a = s.id;
    this.history.patchSnapshots((i) => i.id !== a ? i : {
      ...i,
      revision: t,
      updatedAt: n,
      pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
        (c) => c.decisionId !== e
      )
    }), this.publishedRevision = t, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const t = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (a) => ({
        ...a,
        revision: t,
        updatedAt: n,
        pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
          (i) => i.decisionId !== e
        )
      })
    }), this.publishedRevision = t, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const s = this.getAuthoritativeProject();
    return s.collaborationRoom ? s.collaborationRoom : dt(
      e.length > 0 ? e : Pt(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, s) {
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom ?? dt(
      Pt(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), a = {
      ...n,
      roomMode: s?.roomMode ?? n.roomMode,
      linkedBotIds: s?.linkedBotIds ? [...s.linkedBotIds] : n.linkedBotIds,
      defaultResponderBotId: e
    }, i = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((l) => l.id === t.id ? {
      ...l,
      revision: i,
      updatedAt: c,
      defaultResponderBotId: e,
      linkedBotIds: a.linkedBotIds,
      collaborationRoom: {
        ...a,
        messages: l.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: l.collaborationRoom?.executedActionBatchKeys
      }
    } : l), this.publishedRevision = i, this.emit(), a;
  }
  syncDiscoveredStudioBots(e = []) {
    const s = Array.isArray(e) ? e : [];
    this.discoveredBots = s;
    const t = this.getAuthoritativeProject(), n = t.collaborationRoom, a = { ...dt(
      s,
      n?.messages,
      n?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: n?.executedActionBatchKeys }, { linkedBotIds: i, defaultResponderBotId: c } = a, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === t.id ? {
      ...m,
      revision: l,
      updatedAt: d,
      linkedBotIds: i,
      defaultResponderBotId: c,
      collaborationRoom: {
        ...a,
        messages: m.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: m.collaborationRoom?.executedActionBatchKeys
      }
    } : m), this.publishedRevision = l, this.emit(), a;
  }
  markTerminalHistoryPaired(e, s) {
    let t = this.pairedTerminalHistoryIds.get(e);
    t || (t = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, t)), t.add(s);
  }
  isTerminalHistoryMessagePaired(e, s) {
    return this.pairedTerminalHistoryIds.get(e)?.has(s) ?? !1;
  }
  recordMessageActionPayload(e, s, t) {
    if (!t) return;
    let n = this.messageActionPayloads.get(e);
    n || (n = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, n)), n.set(s, t);
  }
  getMessageActionPayload(e, s, t) {
    const n = t?.get(s.messageId);
    if (n) return n;
    const a = this.messageActionPayloads.get(e)?.get(s.messageId);
    if (a) return a;
    const i = Rs(s.turnTrace?.actionExecution?.pendingActions);
    if (i) return i;
    if (s.senderType === "bot")
      return Rs(ks(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, t, n = !1) {
    if (!ze(t) || t.senderType !== "bot")
      return;
    const a = t.turnTrace?.startedAtMs ?? (Date.parse(t.createdAtIso) || 0), i = ct(t), c = t.turnTrace?.turnId, l = this.pairedTerminalHistoryIds.get(e), d = n ? Ss(
      t.senderType,
      t.senderId,
      ks(t.content).displayText || t.content
    ) : void 0, m = s.filter((p) => {
      if (p.messageId === t.messageId || l?.has(p.messageId) || p.senderType !== "bot" || p.senderId !== t.senderId || lt(p) || ze(p) || !Io(p)) return !1;
      const g = p.turnTrace?.turnId;
      if (!!(g && !g.startsWith("side_") && !g.startsWith("msg_orca_history_"))) {
        if (g !== c) return !1;
      } else if (!ts(i, ct(p)) || n && d && Ss(
        p.senderType,
        p.senderId,
        ks(p.content).displayText || p.content
      ) !== d)
        return !1;
      return (Date.parse(p.createdAtIso) || 0) >= a - kt;
    });
    if (m.length !== 0)
      return m.find((p) => (Date.parse(p.createdAtIso) || 0) >= a) ?? m[0];
  }
  appendCollaborationMessages(e, s = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const n = e.map((p) => Ct.parse(p)), a = this.getCollaborationRoom(s), i = this.getAuthoritativeProject().id, c = [];
    for (const p of n) {
      if (ze(p) && p.turnTrace?.state === "working") {
        const g = this.findMatchingTerminalHistoryForOptimistic(
          i,
          [...a.messages, ...c],
          p
        );
        if (g) {
          this.markTerminalHistoryPaired(i, g.messageId), this.recordConvergedLinks(i, [{
            fromId: p.messageId,
            fromTurnId: p.turnTrace?.turnId,
            toId: g.messageId,
            toTurnId: g.turnTrace?.turnId,
            fromBatchKey: We(p),
            toBatchKey: We(g)
          }]);
          continue;
        }
      }
      c.push(p);
    }
    if (c.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), this.getCollaborationRoom(s);
    const l = {
      ...a,
      messages: [...a.messages, ...c]
    }, d = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return t ? this.history.execute({
      label: "追加协作消息",
      apply: (p) => ({
        ...p,
        revision: d,
        updatedAt: m,
        collaborationRoom: l
      })
    }) : this.history.patchSnapshots((p) => {
      if (p.id !== i) return p;
      const g = p.collaborationRoom ?? dt(s, [], p.defaultResponderBotId);
      return {
        ...p,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...g, messages: [...g.messages, ...c] }
      };
    }), this.publishedRevision = d, this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), l;
  }
  setTeamLiveStatus(e) {
    const s = (t) => t.map(({ botId: n, state: a, activeSummary: i, activeChatId: c, activeSessionCount: l, lastActivityAtIso: d }) => ({
      botId: n,
      state: a,
      activeSummary: i,
      activeChatId: c,
      activeSessionCount: l,
      hasActivityIso: !!d
    }));
    JSON.stringify(s(this.teamLiveStatus)) !== JSON.stringify(s(e)) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, s) {
    const t = this.getAuthoritativeProject().collaborationRoom;
    if (!t) return;
    const n = t.messages.find((l) => l.messageId === e);
    if (n) return n;
    const a = this.getAuthoritativeProject().id, i = this.convergedMessageTargets.get(a);
    if (!i) return;
    let c = i.get(e) ?? (s ? i.get(`turn:${s}`) : void 0);
    for (let l = 0; l < 4 && c; l += 1) {
      const d = t.messages.find((m) => m.messageId === c);
      if (d) return d;
      c = i.get(c);
    }
  }
  recordConvergedLinks(e, s) {
    if (s.length === 0) return;
    let t = this.convergedMessageTargets.get(e);
    t || (t = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, t));
    let n = this.convergedBatchAliases.get(e);
    n || (n = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, n));
    const a = (i, c) => {
      if (!i || !c || i === c) return;
      let l = n.get(i);
      l || (l = /* @__PURE__ */ new Set(), n.set(i, l)), l.add(c);
      let d = n.get(c);
      d || (d = /* @__PURE__ */ new Set(), n.set(c, d)), d.add(i);
    };
    for (const i of s)
      t.set(i.fromId, i.toId), i.fromTurnId && !i.fromTurnId.startsWith("side_") && !i.fromTurnId.startsWith("msg_orca_history_") && t.set(`turn:${i.fromTurnId}`, i.toId), a(i.fromBatchKey, i.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...s) {
    const t = /* @__PURE__ */ new Set(), n = [];
    for (const i of s)
      i && !t.has(i) && (t.add(i), n.push(i));
    const a = this.convergedBatchAliases.get(e);
    for (; n.length > 0; ) {
      const i = n.shift(), c = a?.get(i);
      if (c)
        for (const l of c)
          t.has(l) || (t.add(l), n.push(l));
    }
    return [...t];
  }
  isConvergedBatchSettled(e, s, t) {
    if (s.some((l) => this.chatBatchReceipts.get(e.id, l) === "settled"))
      return !0;
    const n = t?.turnTrace?.actionExecution, a = n?.status, i = qe(n);
    if (a === "skipped" || a === "undone" || a === "applied" && !i)
      return !0;
    const c = e.collaborationRoom?.executedActionBatchKeys;
    return !!(c?.length && a !== "proposed" && !i && s.some((l) => c.includes(l)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const t = this.getAuthoritativeProject(), n = this.getCollaborationRoom(), a = t.tracks.flatMap(
      (I) => I.clips.map((D) => D.mediaRef.uri)
    ), i = (I) => I.messageId.startsWith("msg_orca_history_") || !!I.turnTrace?.turnId?.startsWith("msg_orca_history_"), c = (I) => {
      if (this.pairedTerminalHistoryIds.get(t.id)?.has(I.messageId))
        return !0;
      if (I.senderType !== "bot" || !I.content.trim()) return !1;
      const D = I.turnTrace?.state;
      if (!(D === void 0 || D === "done" || D === "blocked" || D === "interrupted")) return !1;
      const H = ct(I), Q = Date.parse(I.createdAtIso) || 0, V = I.turnTrace?.turnId, le = !!(V && !V.startsWith("side_") && !V.startsWith("msg_orca_history_"));
      return n.messages.some((ee) => {
        if (ee.senderType !== "bot" || ee.senderId !== I.senderId || !ze(ee)) return !1;
        const pe = ct(ee), ne = ee.turnTrace?.startedAtMs ?? (Date.parse(ee.createdAtIso) || 0);
        if (ee.turnTrace?.state === "working")
          return le ? V === ee.turnTrace?.turnId : ts(pe, H) && ne <= Q + kt;
        if (ee.turnTrace?.state === "done") {
          const K = ee.turnTrace.completedAtMs ?? (Date.parse(ee.createdAtIso) || ne);
          return ts(pe, H) && ne <= Q + kt && Q <= K + Vn;
        }
        return !1;
      });
    }, l = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const I of e) {
      I.turnTrace?.turnId && l.set(I.messageId, I.turnTrace.turnId);
      const D = I.senderType === "bot" ? "assistant" : I.senderType, F = D === "assistant" ? uo(D, I.content) : null, H = !!(I.readOnlySideChat || I.turnTrace?.turnId?.startsWith("side_")), Q = !i(I) || c(I), V = !H && Q && F && F.actions.length === 0 && F.warnings.length === 0 ? po(F.content, {
        permissionMode: t.permissionMode,
        existingUris: a
      }) : [], le = I.turnTrace?.actionExecution?.pendingActions?.length ? I.turnTrace.actionExecution.pendingActions : F?.actions.length ? F.actions : V, ee = Rs(le);
      ee && d.set(I.messageId, ee);
    }
    const m = e.flatMap(({ turnTrace: I, ...D }) => {
      const F = D.senderType === "bot" ? "assistant" : D.senderType, H = D.orcaChatId ?? I?.orcaChatId, Q = H ? { orcaChatId: H } : {}, V = {
        ...H ? { orcaChatId: H } : {},
        ...I?.orcaChatEnvironment ? { orcaChatEnvironment: I.orcaChatEnvironment } : {}
      };
      if (!!(D.readOnlySideChat || I?.turnId?.startsWith("side_"))) {
        const K = uo(F, D.content)?.content?.trim();
        if (!K) return [];
        const ie = I ? {
          turnId: I.turnId,
          state: I.state,
          toolCalls: I.toolCalls,
          ...V
        } : void 0;
        return [Ct.parse({
          ...D,
          ...Q,
          readOnlySideChat: !0,
          content: K,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (F === "assistant" && s?.proposeActions) {
        const ne = uo(F, D.content), K = I?.actionExecution?.pendingActions ?? ne?.actions ?? [], ie = I?.actionExecution?.warnings ?? ne?.warnings ?? [], Se = { ...D, turnTrace: I }, De = !i(Se) || c(Se), Qe = ne && De && K.length === 0 && ie.length === 0 ? po(ne.content, {
          permissionMode: t.permissionMode,
          existingUris: a
        }) : [], Je = K.length > 0 ? K : Qe;
        if (ne && (Je.length || ie.length)) {
          const Oe = {
            batchKey: Ft(D.messageId, D.messageId),
            appliedCount: 0,
            skippedCount: ie.length,
            proposalCount: Je.length,
            summaryZh: Je.length ? "待确认提案" : "未应用时间轴动作",
            status: Je.length ? "proposed" : "skipped",
            warnings: ie,
            pendingActions: Je
          };
          return [Ct.parse({
            ...D,
            ...Q,
            roomMessageId: ne.roomMessageId ?? D.roomMessageId,
            content: ne.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: I?.turnId ?? D.messageId,
              state: I?.state ?? "done",
              toolCalls: I?.toolCalls ?? [],
              ...V,
              actionExecution: Oe
            }
          })];
        }
      }
      const ee = Lc(F, D.content);
      if (!ee) return [];
      const pe = !!(I && (H || I.state === "working"));
      return [Ct.parse({
        ...D,
        ...Q,
        ...ee,
        ...pe ? { turnTrace: { ...I, ...V } } : {}
      })];
    });
    if (m.length === 0) return;
    const p = this.getAuthoritativeProject(), g = p.id, S = this.projectLoadEpoch, f = this.getCollaborationRoom(), y = (I) => {
      const D = this.getMessageActionPayload(g, I, d);
      return Ss(
        I.senderType,
        I.senderId,
        D ? JSON.stringify([I.content, D]) : I.content
      );
    }, x = ({ senderType: I, senderId: D, content: F }) => Ss(I, D, F), A = ({ senderType: I, senderId: D, roomMessageId: F }) => F && `${I}:${D}:${F.toLowerCase()}`, P = new Map(m.map((I) => [I.messageId, I])), O = new Map(f.messages.map((I) => [I.messageId, I])), E = f.messages.filter((I) => I.turnTrace?.state !== "working"), G = new Set(E.map(A)), $ = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), L = (I, D, F) => {
      const H = I.get(D);
      H ? H.push(F) : I.set(D, [F]);
    };
    for (const I of E) {
      const D = y(I), F = x(I);
      if (L($, D, I), L(u, F, I), !I.roomMessageId || I.readOnlySideChat) {
        const H = !!(I.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(g, I, d));
        H || L(W, D, I), (I.readOnlySideChat || !H) && L(w, F, I);
      }
    }
    const U = (I, D) => {
      if (D.senderType !== "bot" || !D.content.trim() || D.senderId !== I.senderId) return !1;
      const F = ct(I), H = ct(D), Q = I.turnTrace?.startedAtMs ?? (Date.parse(I.createdAtIso) || 0), V = Date.parse(D.createdAtIso) || 0, le = lt(D), ee = Io(D);
      if (ze(I)) {
        if (!ee || le && (!F || H !== F)) return !1;
        const ne = D.messageId.startsWith("vg_bot_") ? D.messageId.slice(7) : void 0, K = D.turnTrace?.turnId ?? l.get(D.messageId) ?? ne;
        return K && !K.startsWith("side_") && !K.startsWith("msg_orca_history_") ? K === I.turnTrace?.turnId : ts(F, H) && Q <= V + kt;
      }
      if (le) {
        if (!ee && D.turnTrace?.state !== "working") return !1;
        const ne = !!(D.turnTrace?.turnId && D.turnTrace.turnId === I.turnTrace?.turnId);
        return (F && H ? F === H : !F && !H || ne) && Q <= V + kt;
      }
      return ee ? (!!(F && H) && F === H || x(D) === x(I)) && Q <= V + kt : !1;
    }, ce = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set(), Y = /* @__PURE__ */ new Set(), Pe = /* @__PURE__ */ new Set(), Ce = [], N = [];
    for (const I of m) {
      const D = O.get(I.messageId);
      if (D && D.turnTrace?.state !== "working") {
        Y.add(I.messageId);
        continue;
      }
      const F = A(I);
      if (F && G.has(F)) {
        Y.add(I.messageId);
        continue;
      }
      const H = Date.parse(I.createdAtIso) || 0, Q = y(I), V = x(I), le = this.getMessageActionPayload(g, I, d), ee = F ? [
        ...W.get(Q) ?? [],
        ...le ? [] : w.get(V) ?? []
      ] : [
        ...$.get(Q) ?? [],
        ...I.readOnlySideChat ? u.get(V) ?? [] : []
      ];
      if (ee.length > 0) {
        const K = f.messages.find((ie) => {
          if (ie.senderType !== "bot" || ie.turnTrace?.state !== "working" || P.has(ie.messageId) || Pe.has(ie.messageId) || !ze(ie) && !lt(ie) || !U(ie, I)) return !1;
          const Se = ie.turnTrace.startedAtMs ?? (Date.parse(ie.createdAtIso) || 0);
          return H < Se ? !1 : ee.every((De) => {
            const Qe = De.turnTrace?.completedAtMs ?? (Date.parse(De.createdAtIso) || 0);
            return Qe < Se && H > Qe || this.isTerminalHistoryMessagePaired(g, De.messageId);
          });
        });
        if (!K) {
          Y.add(I.messageId);
          continue;
        }
        Pe.add(K.messageId);
      }
      if (!Io(I) || lt(I)) continue;
      const pe = ct(I), ne = E.find((K) => {
        if (K.senderType !== "bot" || K.senderId !== I.senderId || lt(K) || K.turnTrace?.state !== "done" || !ze(K) || K.roomMessageId && I.roomMessageId && K.roomMessageId.toLowerCase() !== I.roomMessageId.toLowerCase() || this.getMessageActionPayload(g, K, d) !== le) return !1;
        const Se = ct(K), De = K.turnTrace.startedAtMs ?? (Date.parse(K.createdAtIso) || 0), Qe = K.turnTrace.completedAtMs ?? (Date.parse(K.createdAtIso) || De);
        return x(K) !== V || !ts(Se, pe) || De > H + kt || H > Qe + Vn ? !1 : !f.messages.some((Ne) => {
          if (Ne.senderType !== "bot" || Ne.turnTrace?.state !== "working" || P.has(Ne.messageId) || !ze(Ne) && !lt(Ne)) return !1;
          const Oe = Ne.turnTrace.startedAtMs ?? (Date.parse(Ne.createdAtIso) || 0);
          return Oe > Qe && H >= Oe && U(Ne, I);
        });
      });
      if (ne) {
        ve.add(I.messageId), Y.add(I.messageId), this.markTerminalHistoryPaired(g, I.messageId);
        const K = We(ne), ie = We(I);
        N.push({
          fromId: I.messageId,
          fromTurnId: I.turnTrace?.turnId,
          toId: ne.messageId,
          toTurnId: ne.turnTrace?.turnId,
          fromBatchKey: ie,
          toBatchKey: K
        }), this.isConvergedBatchSettled(p, [K], ne) && Ce.push(ie);
      }
    }
    const T = /* @__PURE__ */ new Set();
    for (const I of f.messages) {
      if (I.senderType !== "bot" || I.turnTrace?.state !== "working" || P.has(I.messageId)) continue;
      const D = ze(I);
      if (!lt(I) && !D) continue;
      const F = I.turnTrace.startedAtMs ?? (Date.parse(I.createdAtIso) || 0), H = m.filter((V) => {
        if (Y.has(V.messageId)) return !1;
        if (D) {
          const le = V.turnTrace?.turnId ?? l.get(V.messageId);
          if (!!!(le && !le.startsWith("side_") && !le.startsWith("msg_orca_history_")) && T.has(V.messageId))
            return !1;
        }
        return U(I, V);
      }), Q = H.find((V) => (Date.parse(V.createdAtIso) || 0) >= F) ?? H[0];
      Q && (ce.add(I.messageId), ue.add(Q.messageId), this.markTerminalHistoryPaired(g, Q.messageId), D && T.add(Q.messageId), N.push({
        fromId: I.messageId,
        fromTurnId: I.turnTrace?.turnId,
        toId: Q.messageId,
        toTurnId: Q.turnTrace?.turnId,
        fromBatchKey: We(I),
        toBatchKey: We(Q)
      }));
    }
    this.recordConvergedLinks(g, N);
    const q = ce.size > 0 ? f.messages.filter((I) => !ce.has(I.messageId)) : f.messages, Me = new Map(q.map((I) => [I.messageId, I])), Re = new Set(q.map(({ messageId: I }) => I)), Te = new Set(q.map(A)), Ue = new Set(q.map(y)), we = new Set(q.map(x)), Be = new Set(
      q.flatMap((I) => {
        if (I.roomMessageId && !I.readOnlySideChat) return [];
        if (!!(I.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(g, I, d)) && !I.readOnlySideChat) return [];
        const F = [y(I)];
        return I.readOnlySideChat && F.push(x(I)), F;
      })
    ), ye = /* @__PURE__ */ new Map(), ut = m.filter((I) => {
      if (ve.has(I.messageId)) return !1;
      const D = Me.get(I.messageId);
      if (D)
        return (D.turnTrace?.state !== I.turnTrace?.state || D.content !== I.content || D.orcaChatId !== I.orcaChatId) && ye.set(I.messageId, I), !1;
      const F = A(I), H = y(I), Q = x(I), V = !!this.getMessageActionPayload(g, I, d), le = ue.has(I.messageId);
      return Re.has(I.messageId) || F && Te.has(F) || !le && (F ? Be.has(H) || !V && Be.has(Q) : Ue.has(H) || I.readOnlySideChat && we.has(Q)) ? !1 : (Re.add(I.messageId), Te.add(F), Ue.add(H), we.add(Q), (!F || I.readOnlySideChat) && (Be.add(H), I.readOnlySideChat && Be.add(Q)), !0);
    });
    for (const I of [...ut, ...ye.values()])
      this.recordMessageActionPayload(
        g,
        I.messageId,
        this.getMessageActionPayload(g, I, d)
      );
    if (ut.length || ye.size > 0 || ce.size > 0 || Ce.length > 0) {
      const I = this.allocateNextRevision(), D = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((F) => {
        if (F.id !== g) return F;
        const H = F.collaborationRoom ?? dt(
          Pt(F.defaultResponderBotId),
          [],
          F.defaultResponderBotId
        ), Q = ce.size > 0 ? H.messages.filter((pe) => !ce.has(pe.messageId)) : H.messages, le = [...ye.size > 0 ? Q.map((pe) => ye.get(pe.messageId) ?? pe) : Q, ...ut].map((pe) => ({
          message: pe,
          timestamp: Date.parse(pe.createdAtIso) || 0
        }));
        le.sort((pe, ne) => pe.timestamp - ne.timestamp);
        const ee = Ce.length > 0 ? [.../* @__PURE__ */ new Set([...H.executedActionBatchKeys ?? [], ...Ce])] : H.executedActionBatchKeys;
        return {
          ...F,
          revision: I,
          updatedAt: D,
          collaborationRoom: {
            ...H,
            ...ee ? { executedActionBatchKeys: ee } : {},
            messages: le.map(({ message: pe }) => pe)
          }
        };
      }), Ce.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = I, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const Tt = () => this.isCurrentProject(g, S) && (s.isCurrent?.() ?? !0);
    for (const { messageId: I, turnTrace: D, readOnlySideChat: F } of m) {
      if (!Tt()) break;
      if (F || D?.turnId?.startsWith("side_") || !qe(D?.actionExecution)) continue;
      const Q = this.getCollaborationRoom().messages.find((Se) => Se.messageId === I);
      if (!Q) continue;
      const V = Q.turnTrace?.actionExecution;
      if (!qe(V) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(g, V?.batchKey ?? "", We(Q)),
        Q
      )) continue;
      const le = !!V?.pendingActions?.some(({ type: Se }) => Se === "import_local_media"), ee = I.startsWith("msg_orca_history_") || !!D?.turnId?.startsWith("msg_orca_history_"), pe = ue.has(I) || !!this.pairedTerminalHistoryIds.get(g)?.has(I), ne = ee && !pe;
      if (ne && !le)
        continue;
      const K = ne ? V.pendingActions.filter(({ type: Se }) => Se === "import_local_media") : V.pendingActions, ie = !ne && (le ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        Q,
        V,
        K,
        ie ? s.importMedia : void 0,
        s.prepareMedia,
        !ie,
        Tt
      );
    }
  }
  async receiveChatActionReply(e, s, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const n = this.getAuthoritativeProject();
    let a = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !a && ze(e) && !n.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (a = this.findMatchingTerminalHistoryForOptimistic(
      n.id,
      n.collaborationRoom?.messages ?? [],
      e,
      !0
    ), a && this.markTerminalHistoryPaired(n.id, a.messageId));
    const i = !!(a && a.messageId !== e.messageId), c = Ft(e.turnTrace.turnId, e.messageId), l = a ? We(a) : void 0;
    this.recordConvergedLinks(n.id, i && a ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: a.messageId,
      toTurnId: a.turnTrace?.turnId,
      fromBatchKey: c,
      toBatchKey: l
    }] : []);
    const d = this.collectConvergedBatchKeys(n.id, c, l);
    if (this.isConvergedBatchSettled(n, d, a)) return !0;
    const { displayText: m, actions: p, warnings: g } = ks(e.content), S = p.length === 0 && g.length === 0 ? po(m, {
      permissionMode: n.permissionMode,
      existingUris: n.tracks.flatMap(($) => $.clips.map((u) => u.mediaRef.uri))
    }) : p, f = Rs(S);
    if (!S.length && !g.length)
      return i || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const y = i && l ? l : c, x = n.permissionMode === "plan_only", A = x ? S : S.filter(($) => $.type === "propose_ai_generation"), P = {
      batchKey: y,
      appliedCount: 0,
      skippedCount: g.length,
      proposalCount: A.length,
      summaryZh: A.length ? "待确认提案" : "未应用时间轴动作",
      status: A.length ? "proposed" : "skipped",
      warnings: g,
      pendingActions: A
    }, O = i && a ? a : e, E = O.turnTrace ?? e.turnTrace, G = {
      ...O,
      content: m || (i ? O.content : "已收到时间轴动作。"),
      turnTrace: {
        ...E,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : E.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: P
      }
    };
    return this.recordMessageActionPayload(n.id, G.messageId, f), i && this.recordMessageActionPayload(n.id, e.messageId, f), !x || t ? this.applyChatActions(G, P, S, s, t, x) : (this.commitChatActions(n, G, P), !0);
  }
  async adoptChatActions(e, s, t) {
    const n = this.history.current, a = n.collaborationRoom?.messages.find((c) => c.messageId === e), i = a?.turnTrace?.actionExecution;
    a && i?.pendingActions && qe(i) && !this.isConvergedBatchSettled(n, this.collectConvergedBatchKeys(n.id, i.batchKey), a) && await this.applyChatActions(a, i, i.pendingActions, s, t);
  }
  async applySinglePendingMedia(e, s, t, n, a, i, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((Y) => Y.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((Y) => Y.requestId === s);
    if (!d || !m || !p) return { succeeded: !1 };
    const { filePath: g, targetTrack: S, startFrame: f, startSec: y, title: x, replaceTrack: A, parentDir: P } = p, O = {
      type: "import_local_media",
      filePath: g,
      targetTrack: S,
      startFrame: f,
      startSec: y,
      title: x,
      ...A !== void 0 ? { replaceTrack: A } : {}
    }, E = async (Y, Pe) => {
      const Ce = this.getAuthoritativeProject(), N = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Ce.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? d, T = N.turnTrace?.actionExecution ?? m, q = Pe ? await Gn([O], a, T.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const Me = this.getAuthoritativeProject(), Re = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Me.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? N, Te = Re.turnTrace?.actionExecution ?? T;
      if (!Te.pendingMediaAuthorizations?.some((ye) => ye.requestId === s))
        return { succeeded: !1 };
      const Ue = q ? (Te.pendingMediaAuthorizations ?? []).filter((ye) => ye.requestId !== s).concat(q.pending) : Te.pendingMediaAuthorizations, we = [...Te.pendingActions ?? [], ...q?.ready ?? []], Be = we.length + (Ue?.length ?? 0);
      return this.commitChatActions(Me, Re, {
        ...Te,
        pendingMediaAuthorizations: Ue,
        pendingActions: we,
        proposalCount: Be,
        status: Te.appliedCount > 0 ? "applied" : Be ? "proposed" : "skipped",
        skippedCount: Te.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Te.warnings ?? [], Y, ...q?.warnings ?? []])]
      }), { succeeded: !1 };
    }, G = ud(l, p);
    if (G) return await E(G);
    const $ = await i({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!$.ok) return await E($.error, $.refresh);
    const u = this.getAuthoritativeProject(), W = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? u.collaborationRoom?.messages.find((Y) => Y.messageId === e) ?? d, w = W.turnTrace?.actionExecution ?? m;
    if (!w.pendingMediaAuthorizations?.some((Y) => Y.requestId === s))
      return { succeeded: !1 };
    const L = vo(u, [{ action: O, media: $.media }], s), U = nt(L.project);
    if (!L.appliedCount || !U.valid)
      return await E(L.warnings[0] ?? U.issues[0]?.message ?? "无法插入目标轨道。");
    const ce = (w.pendingMediaAuthorizations ?? []).filter((Y) => Y.requestId !== s), ue = (w.pendingActions?.length ?? 0) + ce.length;
    let ve;
    return this.commitChatActions(L.project, W, {
      ...w,
      pendingMediaAuthorizations: ce,
      proposalCount: ue,
      appliedCount: w.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const Y = n({ requestId: s, authorizeDirectory: t });
      return Y.ok ? !0 : (ve = Y, !1);
    }), ve ? await E(ve.error, ve.refresh) : { succeeded: !0, parentDir: P };
  }
  async confirmChatMedia(e, s, t, n, a, i) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((f) => f.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((f) => f.requestId === s);
    if (!n || !i || !d || !m || !p) return;
    const g = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(g)) return;
    const S = () => this.isCurrentChatSession(c.id, l);
    try {
      const f = await this.applySinglePendingMedia(e, s, t, n, a, i, S);
      if (!f.succeeded || !t || !f.parentDir || !S()) return;
      const x = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], A = (E) => {
        const G = E.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return G.length > 1 ? G.replace(/\/+$/, "") : G;
      }, P = A(f.parentDir), O = x.filter((E) => E.requestId !== s && A(E.parentDir) === P).map((E) => E.requestId);
      for (const E of O) {
        if (!S()) break;
        const G = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(G, E, !1, n, a, i, S);
      }
    } finally {
      this.releaseBatchLocks(g);
    }
  }
  async confirmAllChatMedia(e, s, t, n, a, i) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((y) => y.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const p = (m.pendingMediaAuthorizations?.length ?? 0) > 0, g = qe(m);
    if (!p && !g || p && (!t || !a)) return;
    const S = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(S)) return;
    const f = () => this.isCurrentChatSession(c.id, l);
    try {
      const y = (m.pendingMediaAuthorizations ?? []).map((P) => P.requestId);
      for (const P of y) {
        if (!f()) break;
        const O = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(O, P, s, t, n, a, f);
      }
      if (!f()) return;
      const x = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), A = x?.turnTrace?.actionExecution;
      x && A && A.pendingActions && qe(A) && await this.applyChatActionsUnlocked(x, A, A.pendingActions, i, n, !1, f);
    } finally {
      this.releaseBatchLocks(S);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const s = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return s !== void 0 && this.canUndoChatActions(s) && this.undo();
  }
  collectMessageBatchLockKeys(e, s, t) {
    const n = this.findConvergedCollaborationMessage(s.messageId, s.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      t,
      Ft(s.turnTrace?.turnId ?? s.messageId, s.messageId),
      n ? We(n) : void 0
    ).map((i) => JSON.stringify([e, i]));
  }
  tryAcquireBatchLocks(e) {
    if (e.some((s) => this.chatBatchesInFlight.has(s)))
      return !1;
    for (const s of e)
      this.chatBatchesInFlight.add(s);
    return !0;
  }
  releaseBatchLocks(e) {
    for (const s of e)
      this.chatBatchesInFlight.delete(s);
  }
  resolvePostAwaitChatActionTarget(e, s) {
    const t = this.getAuthoritativeProject(), n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), a = this.collectConvergedBatchKeys(
      t.id,
      s.batchKey,
      Ft(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      n ? We(n) : void 0
    );
    return this.isConvergedBatchSettled(t, a, n) ? { settled: !0 } : { settled: !1, current: t, canonical: n };
  }
  async applyChatActions(e, s, t, n, a, i = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.collectMessageBatchLockKeys(l.id, e, s.batchKey);
    if (!this.tryAcquireBatchLocks(d)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, s, t, n, a, i, c);
    } finally {
      this.releaseBatchLocks(d);
    }
  }
  async applyChatActionsUnlocked(e, s, t, n, a, i = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: p, warnings: g } = await Gn(t, a, s.batchKey);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: f, warnings: y } = i ? { edits: [], warnings: [] } : await ld(m, n);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const x = this.resolvePostAwaitChatActionTarget(e, s);
    if (x.settled) return !0;
    const { current: A, canonical: P } = x;
    if (!P && this.convergedMessageTargets.get(A.id)?.has(e.messageId))
      return !0;
    const O = !!(P && P.messageId !== e.messageId), E = P?.turnTrace?.actionExecution ?? s, G = P ? O ? {
      ...P,
      content: P.content || e.content,
      roomMessageId: P.roomMessageId ?? e.roomMessageId,
      orcaChatId: P.orcaChatId ?? e.orcaChatId,
      turnTrace: P.turnTrace ? {
        ...P.turnTrace,
        state: "done",
        toolCalls: e.turnTrace?.toolCalls.length ? e.turnTrace.toolCalls : P.turnTrace.toolCalls,
        ...e.turnTrace?.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace?.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace?.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: E
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: E
      } : void 0
    } : {
      ...P,
      ...e,
      turnTrace: e.turnTrace ? {
        ...P.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: P.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : P.turnTrace
    } : e, $ = vo(A, f, E.batchKey), u = i ? m : m.filter((U) => U.type === "propose_ai_generation"), W = [...E.pendingMediaAuthorizations ?? [], ...p], w = u.length + W.length, L = E.appliedCount + $.appliedCount;
    return this.commitChatActions($.project, G, {
      ...E,
      appliedCount: L,
      proposalCount: w,
      pendingActions: u,
      pendingMediaAuthorizations: W,
      skippedCount: E.skippedCount + g.length + y.length + $.skippedCount,
      warnings: [...E.warnings ?? [], ...g, ...y, ...$.warnings],
      summaryZh: $.appliedCount ? $.summaryZh : L ? E.summaryZh : w ? "待确认提案" : "未应用时间轴动作",
      status: L ? "applied" : w ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, t, n) {
    const a = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const y = nt(e);
      y.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...y.issues.map(({ code: x, message: A }) => `${x}: ${A}`)]
      }, e = a);
    }
    const i = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), m = !qe(t) && !t.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      t.batchKey,
      Ft(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [t.batchKey], p = (y, x) => {
      if (y.id !== e.id) return y;
      const A = y.collaborationRoom ?? { ...i, messages: [] }, P = { ...s, turnTrace: { ...s.turnTrace, actionExecution: x } };
      return {
        ...y,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...A,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...A.executedActionBatchKeys ?? [], ...m])],
          messages: A.messages.some((O) => O.messageId === s.messageId) ? A.messages.map((O) => O.messageId === s.messageId ? P : O) : [...A.messages, P]
        }
      };
    }, g = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, S = p(a, g), f = Lt.parse(p(e, t));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(f), this.history.patchSnapshots((y) => p(y, g)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => f }, S), this.publishedRevision = c, this.selectedClipId = f.selectedClipId ?? null, this.playhead = { ...f.playhead }, t.status === "applied") {
        const y = mo(a, f);
        y && this.choreographer.startChoreography(
          y,
          {
            botId: s.senderId,
            displayName: s.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(f), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, s, t) {
    const n = this.getAuthoritativeProject(), a = n.collaborationRoom?.messages.find((p) => p.messageId === e);
    if (!a?.turnTrace) return;
    const i = {
      ...a,
      content: t?.content ?? a.content,
      turnTrace: {
        ...a.turnTrace,
        ...t?.trace,
        state: s,
        toolCalls: t?.toolCalls ?? a.turnTrace.toolCalls.map(
          (p) => s === "interrupted" && p.status === "running" ? { ...p, status: "interrupted" } : p
        )
      }
    };
    if (i.content === a.content && JSON.stringify(i.turnTrace) === JSON.stringify(a.turnTrace)) return;
    const c = Ct.parse(i), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (p) => {
      const g = p.collaborationRoom;
      return p.id !== n.id || !g?.messages.some((S) => S.messageId === e) ? p : {
        ...p,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...g, messages: g.messages.map((S) => S.messageId === e ? c : S) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${s})`, apply: m }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, s = []) {
    const t = s.length > 0 ? s : Pt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = Po(e.content), a = _s(n), i = a ? dt() : this.getCollaborationRoom(t), c = !a && i.roomMode === "local_builtin_studio", l = jc(i, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${ko(`${i.messages.length}:${e.content}:${d}`).slice(0, 10)}`, g = Ct.parse({
      messageId: p,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      mentions: [...l.mentions],
      routedToBotIds: c ? [] : [...l.routedToBotIds],
      sourceCarrier: m,
      createdAtIso: d
    });
    if (!a) {
      const w = c ? Fc : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: w,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([g, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: g,
        replyMessage: L,
        routedToBotIds: g.routedToBotIds,
        summaryZh: w
      };
    }
    const S = l.routedToBotIds[0], y = t.find((w) => w.botId === S)?.displayName ?? "分镜导演", x = Date.now();
    let A, P = "", O = "ovs.timeline.inspect", E = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const w = this.runDemoCostApprovalScenario();
      O = "ovs_plan_execution", E = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${w.proposal.totalEstimatedCostUsd.toFixed(2)}`, P = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${w.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const w = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = l.slashCommand === "/grade" ? w || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? w || "副歌重拍再卡紧一点" : w || "优化当前片段节奏与画面表现", U = this.dispatchNaturalLanguageInstruction(L);
      A = U.patch?.patchId, O = U.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", E = U.summaryZh, P = U.summaryZh;
    }
    const G = Math.max(4, Date.now() - x), $ = `msg_b_${ko(`${p}:${S}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, W = Ct.parse({
      messageId: $,
      senderType: "bot",
      senderId: S,
      senderName: y,
      content: l.isOfflineBuiltin ? `本地预览：${P}` : P,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: m,
      ...A ? { linkedProposalId: A } : {},
      turnTrace: {
        turnId: `turn_${$}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${y}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${y}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${y}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${$}`,
            toolName: O,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: u,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: G,
            status: "succeeded",
            outputSummary: E
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([g, W], t), {
      ok: !0,
      statusCode: 200,
      userMessage: g,
      replyMessage: W,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: P,
      ...A ? { linkedPatchId: A } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Yc(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return el(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current.id, s = this.allocateNextRevision(), t = this.history.nextUndoId?.startsWith("chat:"), n = this.history.undo();
    return n ? (this.publishedRevision = s, t ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current.id, s = this.allocateNextRevision(), t = this.history.nextRedoId?.startsWith("chat:"), n = this.history.redo();
    return n ? (this.publishedRevision = s, t ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function Wn(h, e) {
  let s = !0, t = !1, n;
  const a = async () => {
    if (!(!s || t || document.hidden)) {
      window.clearTimeout(n), t = !0;
      try {
        await h(() => s);
      } catch {
      } finally {
        t = !1, s && (n = window.setTimeout(a, e));
      }
    }
  };
  return a(), window.addEventListener("focus", a), document.addEventListener("visibilitychange", a), () => {
    s = !1, window.clearTimeout(n), window.removeEventListener("focus", a), document.removeEventListener("visibilitychange", a);
  };
}
async function qn(h, e, s) {
  const t = e?.turnTrace?.actionExecution;
  e && t && qe(t) && h.getSnapshot().project.permissionMode !== "plan_only" && await h.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  );
}
function Rd(h, e, s, t) {
  const n = Math.max(1, s), a = Math.max(1, Math.floor(t)), i = Math.max(0, Math.floor(h)) % a, c = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * n));
  return (i + c) % a;
}
const St = [];
function J(h) {
  const e = v.useRef(h);
  return e.current = h, v.useCallback((...s) => e.current(...s), []);
}
async function xd(h) {
  const { action: e, options: s, store: t, hostAdapter: n, boundProjectPath: a, bindProject: i } = h;
  let c = a ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (n?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && n?.bindAndWatchProjectFile && (c = await i(), !c))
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
    const l = s?.repoFullName?.trim(), d = await n.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...l ? { repoFullName: l } : {},
      ...s?.branchName ? { branchName: s.branchName } : {},
      ...s?.commitMessage ? { commitMessage: s.commitMessage } : {},
      ...s?.prTitle ? { prTitle: s.prTitle } : {}
    });
    if (t.setGitHubBinding(d.binding), d.ok) {
      const m = [];
      return d.repoUrl && m.push(d.repoUrl), d.commitSha && m.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && m.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((g) => d.message.includes(g)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Es(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Es(l)
    };
  }
}
const xs = 10 * 6e4, _d = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Co = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Hc,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Qn({
  store: h,
  hostAdapter: e,
  carrierMode: s = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: n = !1,
  initialModelSettingsOpen: a = !1,
  initialProInspectorOpen: i = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: g = "import-group",
  initialProvisioningMode: S = "safe_bridge_guided",
  initialExistingGroups: f,
  initialPluginProposalsPopoverOpen: y = !1,
  initialOrcaHostProbe: x = null,
  initialDiscoveredBots: A = null,
  initialRoomMessages: P,
  initialVirtualGroupRelayStatus: O = null,
  initialTheme: E = "dark",
  botClockNowMs: G
} = {}) {
  const $ = v.useMemo(
    () => Uc(s),
    [s]
  ), u = v.useMemo(
    () => h ?? new Md(),
    [h]
  ), W = v.useRef(null), [w, L] = v.useState(
    () => u.getSnapshot()
  ), [U, ce] = v.useState(t), [ue, ve] = v.useState(E), [Y, Pe] = v.useState(
    i
  ), [Ce, N] = v.useState(0), T = Vl(W, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: Y
  }), [q, Me] = v.useState(
    c
  ), [Re, Te] = v.useState(
    l
  ), [Ue, we] = v.useState(!1), [Be, ye] = v.useState(
    y
  ), [ut, Tt] = v.useState(
    m
  ), [I, D] = v.useState(null), [F, H] = v.useState("info"), [Q, V] = v.useState(null), [le, ee] = v.useState(
    p
  ), [pe, ne] = v.useState(g), [K, ie] = v.useState(S), [Se, De] = v.useState(() => f ?? []), [Qe, Je] = v.useState(!1), [Ne, Oe] = v.useState(!1), [ws, ga] = v.useState(null), Gt = v.useRef(0), Xe = v.useRef(/* @__PURE__ */ new Set()), [Eo, is] = v.useState(
    () => /* @__PURE__ */ new Set()
  ), Ds = e?.onProviderNeedsMeCard;
  v.useEffect(() => {
    if (!Ds) return;
    const o = Ds((r) => {
      u.upsertPendingNeedsMeCard(r);
    });
    return () => {
      o?.();
    };
  }, [Ds, u]);
  const Ns = e?.onVaultBalanceUpdated;
  v.useEffect(() => {
    if (!Ns) return;
    const o = Ns((r) => {
      vs((b) => {
        const C = b.find((M) => M.providerId === r.providerId);
        if (C?.lastBalance && Date.parse(C.lastBalance.checkedAtIso) > Date.parse(r.balance.checkedAtIso))
          return b;
        const k = r.record ?? (C ? { ...C, lastBalance: r.balance } : null);
        return k ? [...b.filter((M) => M.providerId !== r.providerId), k] : b;
      });
    });
    return () => {
      o?.();
    };
  }, [Ns]);
  const fa = v.useCallback(
    (o) => {
      u.upsertPendingNeedsMeCard(o);
    },
    [u]
  ), va = v.useCallback(
    (o) => {
      u.removePendingNeedsMeCard(o);
    },
    [u]
  ), rs = (o) => {
    Gt.current++, ga(o);
  }, [ba, He] = v.useState(null), [ya, Ye] = v.useState("info"), [Ia, Os] = v.useState(!1), [Ca, $s] = v.useState(!1), [ka, Ge] = v.useState(null), [wo, Ls] = v.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [Do, No] = v.useState(), Mt = v.useRef(), [Sa, Pa] = v.useState(
    null
  );
  v.useEffect(() => {
    let o = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !o && r && typeof r.healthy == "boolean" && Pa(r);
      }).catch(() => {
      }), () => {
        o = !0;
      };
  }, [e]);
  const [Ta, Ma] = v.useState(null), [js, Oo] = v.useState({}), [Ra, xa] = v.useState([]), [$e, _a] = v.useState("local"), [Fs, Us] = v.useState([]), [Aa, $o] = v.useState(!1), [Hs, cs] = v.useState([]), [Ba, Lo] = v.useState(!1), [et, Gs] = v.useState(null), [pt, Rt] = v.useState(null), [Kt, xt] = v.useState(null), [Ea, _t] = v.useState(!1), [wa, ls] = v.useState([]), [Da, ds] = v.useState({}), [Na, jo] = v.useState(!1), [us, Oa] = v.useState(!1), [$a, Ks] = v.useState(!1), [La, Fo] = v.useState("soul"), [ja, Uo] = v.useState(null), [Zs, ps] = v.useState(O), Ke = v.useRef(0), Ho = v.useRef(null), Le = v.useRef(/* @__PURE__ */ new Map()), hs = v.useRef(() => {
  });
  v.useEffect(() => {
    const o = Ho.current;
    o !== null && (o.projectId !== w.project.id || o.epoch !== w.projectChatEpoch || o.store !== u) && (Ke.current += 1, ps(null)), Ho.current = {
      projectId: w.project.id,
      epoch: w.projectChatEpoch,
      store: u
    };
    const r = Le.current;
    return () => {
      r.clear(), Le.current = /* @__PURE__ */ new Map();
    };
  }, [w.project.id, w.projectChatEpoch, u]);
  const [Fa, Ua] = v.useState([]), [he, ms] = v.useState(
    () => A && A.length > 0 ? A : Pt(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Ha, Go] = v.useState(
    void 0
  ), [Vs, zs] = v.useState(
    n
  ), [At, gs] = v.useState(
    a
  ), [Ga, Ka] = v.useState(null), [Za, Ko] = v.useState("otio"), [Bt, Va] = v.useState(!1), [Ze, Ve] = v.useState(
    d
  ), [za, Wa] = v.useState(50), [ht, tt] = v.useState(null), [Zt, mt] = v.useState(null), [Ws, fs] = v.useState(!1), [qs, Zo] = v.useState(!1), [qa, vs] = v.useState([]), [Vo, zo] = v.useState(!1), [me, gt] = v.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), st = `${w.project.id}\0${me ?? ""}`, Vt = v.useRef(st);
  Vt.current = st;
  const [Wo, zt] = v.useState(() => ({ scopeKey: st, urls: {} })), Qs = Wo.scopeKey === st ? Wo.urls : {}, Js = v.useRef(Qs);
  Js.current = Qs;
  const qo = v.useCallback((o) => {
    if (o.length === 0) return;
    const r = Vt.current;
    zt((b) => {
      const C = b.scopeKey === r ? b.urls : {};
      return {
        scopeKey: r,
        urls: { ...C, ...Object.fromEntries(o) }
      };
    });
  }, []), [Qo, Jo] = v.useState(), Et = v.useRef(!1), bs = v.useMemo(() => {
    const o = /* @__PURE__ */ new Set();
    for (const r of w.project.tracks)
      for (const b of r.clips)
        for (const C of [b.mediaRef, ...b.takes.map((k) => k.mediaRef)])
          C.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(C.uri) && o.add(C.uri);
    return o;
  }, [w.project.tracks]), Xs = v.useMemo(
    () => [...bs].sort().join("\0"),
    [bs]
  ), Xo = v.useRef(bs);
  Xo.current = bs, v.useEffect(() => {
    Js.current = {}, zt(
      (o) => o.scopeKey === st ? o : { scopeKey: st, urls: {} }
    );
  }, [st]), v.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((o) => {
        if (!Xo.current.has(o.originalUri)) return;
        const r = Vt.current;
        zt((b) => {
          const C = b.scopeKey === r ? b.urls : {};
          return C[o.originalUri] === o.proxyUrl ? b : {
            scopeKey: r,
            urls: { ...C, [o.originalUri]: o.proxyUrl }
          };
        });
      });
  }, [e]), v.useEffect(() => {
    if (!e || !Xs) return;
    const r = Xs.split("\0").filter(Boolean).filter((M) => !Js.current[M]);
    if (r.length === 0) return;
    let b = !0;
    const C = st, k = (M) => {
      !b || M.length === 0 || zt((R) => {
        if (Vt.current !== C) return R;
        const j = R.scopeKey === C ? R.urls : {};
        return {
          scopeKey: C,
          urls: { ...j, ...Object.fromEntries(M) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(r.slice(0, 200)).then((M) => {
        if (!b || !M) return;
        const R = Object.entries(M).filter(
          ([, j]) => typeof j == "string" && j.length > 0
        );
        k(R);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const M = e.resolveMediaPlaybackUrl;
      Promise.all(
        r.slice(0, 64).map(async (R) => {
          try {
            const j = await M(R);
            return j ? [R, j] : null;
          } catch {
            return null;
          }
        })
      ).then((R) => {
        const j = R.filter((_) => _ !== null);
        k(j);
      });
    }
    return () => {
      b = !1;
    };
  }, [e, Xs, st]), v.useEffect(() => {
    if (At) return;
    let o = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      o && Zo(r);
    }).catch(() => {
      o && Zo(!1);
    }), () => {
      o = !1;
    };
  }, [e, At]);
  const Ys = v.useCallback(
    async (o) => {
      if (!e?.fetchVaultProviderBalance) return;
      const r = await e.fetchVaultProviderBalance(o), b = r.lastBalance ?? r.balance;
      vs((C) => {
        const k = C.find((R) => R.providerId === o), M = r.record ?? (k ? { ...k, lastBalance: b } : null);
        return M ? [...C.filter((R) => R.providerId !== o), M] : C;
      });
    },
    [e]
  ), [Qa, Yo] = v.useState(!1), [Ja, te] = v.useState(null), [Xa, de] = v.useState(null), [je, ft] = v.useState(
    x
  ), [en, at] = v.useState(!1), [Ya, ei] = v.useState(null), [ti, wt] = v.useState(null), [si, ys] = v.useState(!1), [oi, vt] = v.useState(
    null
  );
  v.useEffect(() => (L(u.getSnapshot()), u.subscribe(() => {
    const o = u.getSnapshot();
    L(o);
    const r = o.project.orcaConnection?.boundProjectPath ?? null;
    r && gt((b) => b === r ? b : r);
  })), [u]), v.useEffect(() => {
    if (!e) return;
    let o = !0;
    const r = e.subscribeProjectSync((k) => {
      u.mergeExternalProjectDocument(k);
    }), b = e.subscribeProjectFileChanges?.((k) => {
      k.filePath && gt(k.filePath), k.project ? (k.liveSession ? u.applyLiveProjectDocument(k.project) : u.mergeExternalProjectDocument(k.project), wt(`已同步外部更新：${k.filePath.split(/[/\\]/).pop()}`)) : k.error && u.setOrcaConnection({
        liveSyncPhase: k.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: k.error
      }, !1);
    }), C = e.onThemeChange((k) => {
      ve(k);
    });
    return e.discoverStudioBots && !A ? (at(!0), e.discoverStudioBots({ activeProjectPath: me }).then((k) => {
      if (!o) return;
      Mt.current = k.groupBindingSignature;
      const M = Array.isArray(k?.discoveredBots) ? k.discoveredBots : [];
      ft(k), ms(M), Go(k?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!k?.runtimeReachable,
        connectedBotNames: M.filter(An).map((R) => R.botId)
      }, !1), u.syncDiscoveredStudioBots(M);
    }).catch(() => {
      o && ft(Co);
    }).finally(() => {
      o && at(!1);
    })) : e.probeOrcaHost && !x && (at(!0), e.probeOrcaHost().then((k) => {
      o && (ft(k), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: k.runtimeReachable
      }, !1));
    }).catch(() => {
      o && ft(Co);
    }).finally(() => {
      o && at(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((k) => {
      o && (ei(k), k.boundProjectPath && gt(k.boundProjectPath));
    }).catch(() => {
    }), () => {
      o = !1, r(), b?.(), C();
    };
  }, [e, u, x]), v.useEffect(() => {
    if (!e) return;
    let o = !0;
    return e.listOrchestrationEnvironments && je?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      o && Array.isArray(r) && xa(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && je?.runtimeReachable ? ($o(!0), e.listInstalledAgentEngines({ environmentId: $e }).then((r) => {
      !o || !Array.isArray(r) || (Us(r), r.length > 0 && Gs(
        (b) => b && r.some((C) => C.agentId === b) ? b : r.find((C) => C.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      o && Us([]);
    }).finally(() => {
      o && $o(!1);
    })) : je?.runtimeReachable || (Us([]), cs([])), () => {
      o = !1;
    };
  }, [e, je?.runtimeReachable, $e]), v.useEffect(() => {
    if (!e?.listAgentEngineModels || !je?.runtimeReachable || !et) {
      cs([]);
      return;
    }
    let o = !0;
    return Lo(!0), e.listAgentEngineModels({
      environmentId: $e,
      agentId: et
    }).then((r) => {
      if (!o || !Array.isArray(r)) return;
      cs(r);
      const b = r.find((C) => C.modelId === pt) ?? r.find((C) => C.isDefault) ?? r[0];
      b ? (Rt(b.modelId), xt(
        (C) => C && b.efforts.includes(C) ? C : b.defaultEffort ?? b.efforts[0] ?? null
      )) : (Rt(null), xt(null));
    }).catch(() => {
      o && cs([]);
    }).finally(() => {
      o && Lo(!1);
    }), () => {
      o = !1;
    };
  }, [e, je?.runtimeReachable, $e, et]), v.useEffect(() => {
    if (typeof window > "u") return;
    const o = (r) => {
      const b = r.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [u]), v.useEffect(() => {
    if (typeof window > "u" || T.expandedZone === "none") return;
    const o = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', b = (R) => {
      if (!R || typeof HTMLElement > "u" || !(R instanceof HTMLElement)) return !1;
      const j = R.tagName;
      return j === "INPUT" || j === "TEXTAREA" || j === "SELECT" || R.isContentEditable ? !0 : !!R.closest?.('[contenteditable="true"]');
    }, C = (R) => {
      if (!R || typeof Element > "u" || !(R instanceof Element)) return !1;
      if (R.closest?.(o))
        return !0;
      try {
        if (R.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, k = () => {
      if (typeof document > "u") return !1;
      const R = W.current ? [W.current, document] : [document];
      for (const j of R) {
        if (j.querySelector(r))
          return !0;
        try {
          if (j.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, M = (R) => {
      R.key === "Escape" && (R.defaultPrevented || Vs || At || ut || le || q || Re || Ue || Be || b(R.target) || C(R.target) || typeof document < "u" && (b(document.activeElement) || C(document.activeElement)) || k() || (R.preventDefault(), T.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", M, !1), () => window.removeEventListener("keydown", M, !1);
  }, [
    T.expandedZone,
    T.restoreExpandedZone,
    Vs,
    At,
    ut,
    le,
    q,
    Re,
    Ue,
    Be
  ]), v.useEffect(() => {
    if (!Ws) return;
    const o = Math.max(1, w.project.settings.fps), r = u.getSnapshot().project.playhead.value, b = () => typeof performance < "u" ? performance.now() : Date.now(), C = b();
    let k = r, M = 0, R = !1;
    const j = () => {
      if (R) return;
      const _ = Math.max(1, td(u.getSnapshot().project, 15)), Z = Rd(r, b() - C, o, _);
      Z !== k && (k = Z, u.scrubPlayhead(re(Z, o))), M = requestAnimationFrame(j);
    };
    return M = requestAnimationFrame(j), () => {
      R = !0, cancelAnimationFrame(M);
    };
  }, [Ws, w.project.settings.fps, u]);
  const { project: B } = w, Dt = B.costLedger?.length ?? 0, Is = v.useRef({
    projectId: B.id,
    count: Dt
  });
  v.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let o = !0;
    return e.listVaultSecrets().then((r) => {
      o && vs(
        (b) => r.records.map((C) => {
          const k = b.find((M) => M.providerId === C.providerId);
          return k?.lastBalance && k.maskedPreview === C.maskedPreview && (!C.lastBalance || Date.parse(k.lastBalance.checkedAtIso) > Date.parse(C.lastBalance.checkedAtIso)) ? { ...C, lastBalance: k.lastBalance } : C;
        })
      );
    }).catch(() => {
    }), () => {
      o = !1;
    };
  }, [e, At]), v.useEffect(() => {
    const o = Is.current;
    if (o.projectId !== B.id) {
      Is.current = { projectId: B.id, count: Dt };
      return;
    }
    if (Dt <= o.count) {
      Is.current = { projectId: B.id, count: Dt };
      return;
    }
    const r = (B.costLedger ?? []).slice(o.count);
    Is.current = { projectId: B.id, count: Dt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && r.some(
      (b) => b.providerId === "fal" && (b.actualCostUsd ?? 0) > 0
    ) && Ys("fal").catch(() => {
    });
  }, [
    B.id,
    B.costLedger,
    Dt,
    e,
    Ys
  ]);
  const it = os(B), eo = it?.id === Qo?.clipId ? it?.takes.find((o) => o.id === Qo?.takeId) : void 0, ni = it && eo ? { ...it, mediaRef: eo.mediaRef } : it, tn = B.nodeGraphs.find((o) => o.id === it?.nodeGraphId) ?? B.nodeGraphs[0] ?? null, Wt = B.pendingBotPatches ?? St, sn = async (o) => {
    if (!(Vo || !e?.importMediaFiles)) {
      zo(!0);
      try {
        const r = await e.importMediaFiles(o);
        if (!r.length || u.getSnapshot().project.id !== B.id) return;
        if (u.importMediaFiles(r)) {
          qo(r.map((C) => [C.filePath, C.playbackUrl]));
          const b = os(u.getSnapshot().project);
          b && u.scrubPlayhead(b.timelineStart), te(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        de(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        zo(!1);
      }
    }
  }, on = (o, r) => {
    const b = o.takeCandidates ?? [];
    u.addFalTakeCandidates(b, r), qo(
      b.flatMap((C) => {
        const k = o.playbackUrls?.[C.id];
        return k ? [[C.mediaRef.uri, k]] : [];
      })
    );
  }, ai = async (o) => {
    if (!qs || !e?.falRunQueue || Et.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Et.current = !0;
    try {
      const r = await e.falRunQueue(o);
      return r.ok && u.getSnapshot().project.id === o.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), on(r, o.durationSec ?? 5)), r;
    } finally {
      Et.current = !1;
    }
  }, ii = async () => {
    if (Et.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !qs || !r) {
      const R = await u.executeActivePlanDemo();
      R && te(`离线演示 · ${R.messageZh}`);
      return;
    }
    const b = B.modelPoolConfig ?? So, C = qc(b.customFalEndpoints).filter((R) => R.modality === "video" && b.enabledModelIds.includes(R.modelId));
    Et.current = !0;
    const k = [];
    let M = "";
    try {
      te("正在生成真实候选镜头…");
      const R = await u.executeActivePlanWithFal(async (j, _) => {
        const Z = C.find((X) => X.modelId === j.providerId) ?? C.find((X) => X.category === "text-to-video");
        if (!Z)
          return M = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: M } };
        const ae = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), z = _?.params, oe = await e.falRunQueue({
          projectId: B.id,
          clipId: j.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || j.labelZh,
          endpointIds: [Z.modelId],
          durationSec: ae,
          resolution: "480p",
          confirmedMaxCostUsd: j.estimatedCostUsd,
          startImageUrl: typeof z?.startImageUrl == "string" ? z.startImageUrl : void 0,
          videoUrl: typeof z?.videoUrl == "string" ? z.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return oe.ok ? k.push({ result: oe, durationSec: ae }) : M = oe.messageZh, {
          ledger: oe.ledgerEntry,
          result: {
            ok: oe.ok,
            actualCostUsd: oe.settledCostUsd,
            outputUri: oe.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: oe.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== B.id) return;
      for (const j of k) on(j.result, j.durationSec);
      te(M || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      de(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      Et.current = !1;
    }
  }, bt = B.pendingNeedsMeCards ?? St, nn = B.conflictSessions ?? St, an = B.conflictAuditLog ?? St, ri = B.rolledBackAuditIds ?? St, ci = v.useMemo(
    () => w.botProposals.filter((o) => o.takeId !== "take_hero_runway_02"),
    [w.botProposals]
  ), qt = v.useMemo(
    () => zl(
      B.botPresence,
      w.ephemeralBotPresence
    ),
    [B.botPresence, w.ephemeralBotPresence]
  ), li = B.botActions ?? St;
  v.useEffect(() => (u.setCursorsPaused(Bt), () => {
    u.setCursorsPaused(!0);
  }), [u, Bt]);
  const [di, rn] = v.useState(
    () => G ?? Date.now()
  ), to = G ?? di;
  v.useEffect(() => {
    if (G !== void 0 || Bt || qt.length === 0) return;
    rn(Date.now());
    const o = setInterval(() => {
      rn(Date.now());
    }, 1e3);
    return () => clearInterval(o);
  }, [G, Bt, qt]);
  const ui = qt.filter(
    (o) => Wl(o, to)
  ).length, so = Zt?.patch ?? (ht ? Wt.find((o) => o.patchId === ht) : Wt.find((o) => !!o.gradeParams)) ?? null;
  v.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const o of bt)
        o.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(o);
  }, [e, bt]);
  const oo = v.useMemo(() => {
    const o = B.collaborationRoom ?? dt(
      he,
      P ?? [],
      B.defaultResponderBotId
    );
    return o.messages.length === 0 && P && P.length > 0 ? { ...o, messages: [...P] } : o;
  }, [
    B.collaborationRoom,
    B.defaultResponderBotId,
    he,
    P
  ]), xe = oo.defaultResponderBotId ?? B.defaultResponderBotId ?? he.find((o) => o.isDefaultLead)?.botId ?? he[0]?.botId ?? null, pi = he.find((o) => o.botId === xe) ?? null, Ie = v.useMemo(
    () => he.filter(An),
    [he]
  ), ot = xe ?? Ie[0]?.botId ?? null, Nt = ot ? Da[ot] ?? null : null;
  v.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const o = e.syncGroupHistory, r = B.id;
    return No(void 0), Wn(async (b) => {
      const C = u.getSnapshot().projectLoadEpoch, k = Mt.current, M = Gt.current, R = await o({ projectId: r }), j = () => b() && u.isCurrentProject(r, C) && M === Gt.current;
      if (j() && !R.stale && !R.error && k === Mt.current) {
        Mt.current = R.bindingSignature, No(R.groupTitle);
        const _ = Le.current, Z = /* @__PURE__ */ new Map();
        for (const [z, oe] of _)
          u.getCollaborationRoom().messages.some((X) => X.messageId === z && X.turnTrace?.state === "working") && Z.set(z, oe);
        if (await u.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => j() && R.bindingSignature === Mt.current
        }), !j()) return;
        const ae = u.getCollaborationRoom().messages;
        for (const [z, oe] of Z)
          if (!ae.some((X) => X.messageId === z && X.turnTrace?.state === "working")) {
            const X = u.findConvergedCollaborationMessage(z, oe.target.turnTag) ?? ae.find((be) => be.messageId === z);
            if (await qn(u, X, e), !j()) return;
            _.delete(z);
          }
      }
    }, 3e3);
  }, [e, u, B.id, w.projectChatEpoch, ws]);
  const cn = Ie.length > 0;
  v.useEffect(() => {
    u.setTeamLiveStatus([]);
    const o = e?.getTeamLiveStatus;
    if (!(!o || !cn))
      return Wn(async (r) => {
        const b = u.getSnapshot().projectLoadEpoch, C = Gt.current, k = await o({ projectId: B.id });
        r() && !k.stale && C === Gt.current && u.isCurrentProject(B.id, b) && u.setTeamLiveStatus(k.members);
      }, 2e3);
  }, [e, u, B.id, w.projectChatEpoch, cn, ws]), v.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const o = e.pollRoomReplies, r = Le.current;
    let b = !1, C = !1, k, M = 1 / 0;
    const R = () => !b && u.isCurrentChatSession(B.id, w.projectChatEpoch), j = async (ae, z, oe = !1, X) => {
      if (!R() || X !== void 0 && Ke.current !== X)
        return;
      const { turnTag: be, botName: ge } = ae.target, se = z.status === "working";
      if (z.interimText?.trim() && (ae.interimText = z.interimText), z.status === "failed") {
        if (!oe && !_d.test(z.error ?? "") && ++ae.failures < 3) return;
        ae.blocked = !0;
      } else
        ae.failures = 0, se && (ae.expiresAt = Math.min(ae.maxWallClockAt, Date.now() + xs));
      const Ee = z.activitySteps?.length ? z.activitySteps : void 0, ke = Ee?.map((_e) => _e.kind === "tool" && _e.state === "running").lastIndexOf(!0) ?? -1, Yt = z.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : ke >= 0 ? `正在运行：${Ee?.[ke]?.label}（第 ${ke + 1} 步）` : `正在思考下一步…${Ee?.length ? `（已记录 ${Ee.length} 步）` : ""}`, rt = `msg_orca_${be}`, Cs = {
        recordHistory: !1,
        content: se ? ae.interimText : z.status === "done" ? z.replyText || `「${ge}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [ae.interimText, `无法获取「${ge}」的回复：${z.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Ee ? { activitySteps: Ee } : {},
          thinkingSummary: se ? Yt : void 0,
          agentStatusDetail: z.agentStatusDetail ?? (se ? "thinking" : z.status),
          completedAtMs: se ? void 0 : Date.now()
        },
        toolCalls: z.toolCalls.length ? z.toolCalls.map(({ name: _e, state: yt }, It) => ({
          callId: `${be}_${It}`,
          toolName: _e,
          argsPreview: "",
          outputSummary: yt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(yt) ? "failed" : /done|success|complete|finish/i.test(yt) ? "succeeded" : se ? "running" : "interrupted"
        })) : void 0
      };
      if (z.status === "done") {
        const _e = u.getCollaborationRoom().messages.find((ec) => ec.messageId === rt), yt = _e ? void 0 : u.findConvergedCollaborationMessage(rt, be), It = _e ?? yt, Yr = yt && !z.replyText?.trim() ? yt.content : Cs.content ?? It?.content, Mn = It?.turnTrace ?? { turnId: be, state: "done", toolCalls: [] };
        (!It || !!_e && !_e?.turnTrace || await u.receiveChatActionReply({
          ...It,
          messageId: rt,
          content: Yr ?? It.content,
          turnTrace: {
            ...Mn,
            ...Cs.trace,
            turnId: be,
            state: "done",
            toolCalls: Cs.toolCalls ?? Mn.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (X === void 0 || Ke.current === X) && r.delete(rt);
      } else if (u.getCollaborationRoom().messages.some((_e) => _e.messageId === rt))
        u.updateCollaborationMessageTurnState(rt, se ? "working" : "blocked", Cs);
      else {
        const _e = u.findConvergedCollaborationMessage(rt, be);
        _e && _e.turnTrace?.state !== "working" && r.delete(rt);
      }
    }, _ = (ae) => {
      if (!R() || C || ![...r.values()].some((oe) => !oe.blocked)) return;
      const z = Date.now() + ae;
      z >= M || (clearTimeout(k), M = z, k = setTimeout(() => {
        M = 1 / 0, Z();
      }, ae));
    }, Z = async () => {
      if (!(C || !R())) {
        C = !0;
        try {
          const ae = [...r.values()].filter((oe) => oe.blocked ? !1 : Date.now() < oe.expiresAt ? !0 : (j(oe, { ...oe.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), z = (oe) => r.has(`msg_orca_${oe.turnTag}`);
          for (let oe = 0; oe < ae.length && R(); oe += 5) {
            const X = ae.slice(oe, oe + 5).filter(({ target: se }) => z(se));
            if (!X.length) continue;
            const be = Ke.current, ge = await o.call(e, { targets: X.map(({ target: se }) => se) }).catch((se) => ({
              ok: !1,
              error: se instanceof Error ? se.message : String(se)
            }));
            if (!R() || Ke.current !== be) return;
            for (const se of X) {
              if (!z(se.target) || Ke.current !== be) continue;
              const Ee = ge.ok ? ge.replies.find((ke) => ke.requestId === se.target.requestId && ke.botId === se.target.botId) : void 0;
              await j(
                se,
                Ee ?? {
                  ...se.target,
                  status: "failed",
                  toolCalls: [],
                  error: ge.ok ? "Orca 未返回对应回执。" : ge.error
                },
                !ge.ok && "stale" in ge && ge.stale,
                be
              );
            }
            if (ge.ok && R() && Ke.current === be && (ge.relayStatus && ps(ge.relayStatus), ge.relayedTargets?.length)) {
              const se = Date.now(), Ee = [];
              for (const ke of ge.relayedTargets) {
                const Yt = `msg_orca_${ke.turnTag}`;
                r.has(Yt) || (r.set(Yt, {
                  target: ke,
                  expiresAt: se + xs,
                  maxWallClockAt: se + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Ee.push({
                  messageId: Yt,
                  senderType: "bot",
                  senderId: ke.botId,
                  senderName: ke.botName,
                  content: `已接力发送给「${ke.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [ke.botId],
                  sourceCarrier: s,
                  turnTrace: {
                    turnId: ke.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: ke.chatId,
                    startedAtMs: se,
                    ...ke.environment ? { orcaChatEnvironment: ke.environment } : {}
                  },
                  createdAtIso: new Date(se).toISOString()
                }));
              }
              Ee.length > 0 && (u.appendCollaborationMessages(Ee, he, !1), _(500));
            }
          }
        } finally {
          C = !1, _(1e3);
        }
      }
    };
    return hs.current = _, _(500), () => {
      b = !0, clearTimeout(k), hs.current = () => {
      };
    };
  }, [e, B.id, w.projectChatEpoch, u]);
  const hi = v.useMemo(
    () => Gc({
      roomMode: Ie.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!je?.runtimeReachable,
      linkedBotCount: Ie.length
    }),
    [Ie.length, je?.runtimeReachable]
  );
  v.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: me,
      activeProjectRevision: B.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: xe,
      linkedStudioBots: Ie.map((o) => o.botId),
      permissionMode: B.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: bt.map((o) => o.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    me,
    B.revision,
    s,
    xe,
    Ie,
    B.permissionMode,
    bt
  ]);
  const Ot = () => {
    if (e?.discoverStudioBots) {
      at(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: me
      }).then((o) => {
        Mt.current = o.groupBindingSignature;
        const r = Array.isArray(o?.discoveredBots) ? o.discoveredBots : [];
        ft(o), ms(r), Go(o?.probeDurationMs), u.syncDiscoveredStudioBots(r), D(
          `已完成三信号探测（${Math.round(o?.probeDurationMs ?? 0)}ms）：已绑定 ${o?.linkedCount ?? 0}，可加入 ${o?.capableUnboundCount ?? 0}，无关已折叠 ${o?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        at(!1);
      });
      return;
    }
    io();
  }, mi = (o, r, b) => {
    const k = he.find((M) => M.botId === o)?.displayName ?? o;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: o,
        displayName: k,
        projectPath: me,
        action: r,
        attachVideoStudioMcp: b
      }).then((M) => {
        V(null), H(M.ok ? "success" : "error"), D(M.messageZh), M.ok && Ot();
      });
      return;
    }
    ms(
      (M) => M.map((R) => {
        if (R.botId !== o) return R;
        const j = r === "bind", _ = j && (R.signals.hasVideoStudioMcp || !!b);
        return {
          ...R,
          linkState: j ? _ ? "linked_ready" : "needs_mcp_setup" : R.signals.hasVideoStudioMcp || R.signals.installedOvsSkills.length > 0 || R.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...R.signals,
            hasVideoStudioMcp: _,
            explicitProjectBinding: j
          }
        };
      })
    ), V(null), H("success"), D(
      r === "bind" ? `已将「${k}」加入当前工程协作绑定。` : `已将「${k}」移出当前工程协作绑定。`
    );
  }, ln = () => {
    const o = he.filter(
      (M) => M.origin === "orca_real_bot"
    );
    if (o.length === 0) return [];
    const r = o.filter((M) => M.linkState !== "unrelated_hidden"), b = o.filter((M) => M.linkState === "unrelated_hidden"), C = (M) => ({
      botId: M.botId,
      displayName: M.displayName,
      agent: M.agent,
      specialtySummary: M.specialtySummary,
      hasVideoStudioMcp: M.signals.hasVideoStudioMcp,
      installedOvsSkills: [...M.signals.installedOvsSkills],
      soulCapabilityTag: M.signals.soulCapabilityTag,
      paused: M.paused,
      linkState: M.linkState,
      ...M.hostLabel !== void 0 ? { hostLabel: M.hostLabel } : {},
      ...M.isRemoteHost !== void 0 ? { isRemoteHost: M.isRemoteHost } : {},
      ...M.server !== void 0 ? { server: M.server } : {}
    }), k = [];
    return r.length > 0 && k.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: K,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(C)
    }), b.length > 0 && k.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: K,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(C)
    }), k;
  }, dn = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Je(!0), Ge(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(K),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([o, r]) => {
        ie(o), De(
          r.length > 0 ? r : ln()
        );
      }).catch((o) => {
        Ge(
          o instanceof Error ? o.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Je(!1);
      });
      return;
    }
    f || De(ln());
  }, no = (o) => {
    ne(o), Ge(null), He(null), ee(!0), dn();
  }, gi = (o) => {
    if (Ge(null), e?.importOrcaGroupToProject) {
      Oe(!0), e.importOrcaGroupToProject({
        ...o,
        projectPath: me
      }).then((_) => {
        rs(_), Ls(_.groupName), Ye("success"), He(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && u.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), Ot();
      }).catch((_) => {
        Ge(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    const r = Se.find((_) => _.groupId === o.groupId), b = [
      ...r?.members ?? [],
      ...he.filter((_) => _.origin === "orca_real_bot").map((_) => ({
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
    ], C = new Map(b.map((_) => [_.botId, _])), k = o.memberBotIds && o.memberBotIds.length > 0 ? o.memberBotIds.map((_) => C.get(_)).filter((_) => !!_) : r?.members ?? [];
    if (k.length === 0) {
      Ge("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const M = k.find((_) => _.botId === o.defaultResponderBotId) ?? k[0], R = o.groupName ?? r?.name ?? "Orca 协作群", j = k.map((_) => _.displayName);
    Ls(R), M && u.setDefaultResponderBotId(M.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: k.map((_) => _.botId)
    }), rs({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: K,
      groupName: R,
      linkedBotIds: k.map((_) => _.botId),
      defaultResponderBotId: M?.botId ?? null,
      memberStatuses: k.map((_, Z) => ({
        roleKey: `group-member-${Z + 1}`,
        requestedName: _.displayName,
        displayName: _.displayName,
        botId: _.botId,
        state: _.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: _.botId === M?.botId,
        hasVideoStudioMcp: _.hasVideoStudioMcp
      })),
      ...K === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Bn(
          R,
          j,
          me
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${k.length} 位成员：${j.join("、")}），默认负责人已设为「${M?.displayName ?? "默认负责人"}」。`
    }), Ye("success"), He(
      `已接入团队「${R}」（共 ${k.length} 位成员：${j.join("、")}），默认负责人已设为「${M?.displayName ?? "默认负责人"}」。`
    );
  }, un = async (o) => {
    rs(o), ie(o.modeUsed), Ls(o.groupName);
    const r = o.linkedBotIds.length, b = o.memberStatuses.length > 0 && r === o.memberStatuses.length;
    if (o.cardPoppedInOrca === !0 || b) {
      Os(!1), Ye("success"), He(
        o.messageZh ?? `团队「${o.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), o.linkedBotIds.length > 0 && Ot();
      return;
    }
    const C = o.botPromptText ?? o.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (C ? await $t(C) : !1) ? (Os(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (Ye("info"), He(
      o.targetHintZh ?? o.messageZh ?? Ps
    )) : (Ye("warning"), He(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (Ye("info"), He(
      o.targetHintZh ?? o.messageZh ?? Ps
    ))) : (Os(!0), Ye("warning"), He(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), o.linkedBotIds.length > 0 && Ot();
  }, fi = (o) => {
    if (Ge(null), e?.provisionTeamFromTemplate) {
      Oe(!0), e.provisionTeamFromTemplate({
        ...o,
        projectPath: me
      }).then((Z) => un(Z)).catch((Z) => {
        Ge(
          Z instanceof Error ? Z.message : "生成建队指令失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    const r = Vc(o.templateId);
    if (!r) return;
    const b = o.selectedRoleKeys && o.selectedRoleKeys.length > 0 ? r.members.filter((Z) => o.selectedRoleKeys.includes(Z.roleKey)) : r.members, C = o.groupName?.trim() || r.defaultGroupName, k = b.map((Z, ae) => {
      const z = o.memberNameOverrides?.[Z.roleKey]?.trim() || Z.defaultName;
      return {
        roleKey: Z.roleKey,
        requestedName: z,
        displayName: z,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: o.defaultLeadRoleKey ? Z.roleKey === o.defaultLeadRoleKey : ae === 0,
        hasVideoStudioMcp: !1
      };
    }), M = b.map((Z, ae) => ({
      name: o.memberNameOverrides?.[Z.roleKey]?.trim() || Z.defaultName,
      purpose: Z.purposeOneLine,
      isDefaultLead: o.defaultLeadRoleKey ? Z.roleKey === o.defaultLeadRoleKey : ae === 0
    })), R = zc({
      groupName: C,
      members: M,
      ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
    }), j = M.map(
      (Z) => Wc({
        name: Z.name,
        purpose: Z.purpose,
        ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
      })
    ), _ = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: Ps,
      offerCommands: j,
      modeUsed: K,
      groupName: C,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: k,
      ...K === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Bn(
          C,
          k.map((Z) => Z.displayName),
          me
        )
      } : {},
      messageZh: Ps
    };
    un(_);
  }, vi = (o) => {
    if (Ge(null), e?.refreshTemplateProvisioningStatus) {
      Oe(!0), e.refreshTemplateProvisioningStatus({
        ...o,
        projectPath: me
      }).then((r) => {
        rs(r), ie(r.modeUsed);
        const b = r.memberStatuses.filter(
          (C) => C.state === "ready_linked"
        ).length;
        Ye(b > 0 ? "success" : "info"), He(
          r.messageZh ?? `已刷新：当前已就绪 ${b} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Ot();
      }).catch((r) => {
        Ge(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    Ye("info"), He(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, bi = (o, r) => {
    const b = async (C) => {
      if (!C.ok) {
        V(C.botPromptText || null), H("error"), D(C.messageZh);
        return;
      }
      if (C.cardPoppedInOrca === !0) {
        $s(!1), V(null), H("success"), D(C.messageZh);
        return;
      }
      if (V(C.botPromptText), !await $t(C.botPromptText)) {
        $s(!0), H("warning"), D(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if ($s(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        H("warning"), D(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${o}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      H("info"), D(C.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: o, purpose: r }).then((C) => b(C)).catch((C) => {
        V(null), H("error"), D(
          C instanceof Error ? C.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const C = Kc({ name: o, purpose: r }), k = Zc(o);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: C,
        targetHintZh: k,
        messageZh: k
      });
    } catch (C) {
      V(null), H("error"), D(
        C instanceof Error ? C.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, pn = (o) => {
    u.setDefaultResponderBotId(o, {
      roomMode: Ie.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Ie.map((b) => b.botId)
    }), ms(
      (b) => b.map((C) => ({ ...C, isDefaultLead: C.botId === o }))
    );
    const r = he.find((b) => b.botId === o);
    te(
      `已将「${r?.displayName ?? o}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, ao = async (o) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: me ?? B.orcaConnection?.boundProjectPath ?? null,
          ...o
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        r = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      r = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return Ma(r), r;
  }, hn = (o, r) => {
    if (!us || Po(o) || r && r.length > 0) return !1;
    const b = [
      ...he,
      ...Pt(xe)
    ].flatMap(
      (C) => [C.botId, C.displayName, C.displayName.replace(/\s+/g, ""), C.alias, C.mentionHandle].filter((k) => !!k).map((k) => k.trim().replace(/^@/, "").toLowerCase())
    );
    return Qc(o, b).length === 0;
  }, mn = U === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Qt = async (o, r) => {
    if (hn(r.content, r.explicitMentions)) {
      de(mn);
      return;
    }
    const b = Le.current, C = () => Le.current === b && u.isCurrentChatSession(B.id, w.projectChatEpoch);
    if (!C()) return;
    Oo(({ [o]: M, ...R }) => R);
    let k;
    try {
      const M = Date.now(), R = B.tracks.flatMap((Z) => Z.clips), j = r.rotateOnModelChange ?? Ea, _ = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: s,
        requireOrca: !0,
        ...$e && !r.environmentId ? { environmentId: $e } : {},
        ...Nt && !j && !r.preferredSessionId && ot ? {
          preferredSessionId: Nt,
          preferredSessionBotId: ot
        } : {},
        ...et && !r.agentId ? { agentId: et } : {},
        ...pt && !r.modelId ? { modelId: pt } : {},
        ...Kt && !r.effort ? { effort: Kt } : {},
        ...j ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: B.name.slice(0, 256),
          width: B.settings.width,
          height: B.settings.height,
          fps: B.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((Z, ae) => Math.max(
            Z,
            Ht(ae.timelineStart) + Ht(ae.sourceRange.duration)
          ), 0),
          defaultResponderBotId: us ? void 0 : xe ?? void 0,
          liveProject: B
        }
      });
      if (!C()) return;
      if (j && _?.ok && _t(!1), _?.dispatchedTargets?.length) {
        const Z = Date.now();
        ds((X) => {
          const be = { ...X };
          for (const ge of _.dispatchedTargets)
            ge.botId && ge.chatId && (be[ge.botId] = ge.chatId);
          return be;
        }), u.appendCollaborationMessages(_.dispatchedTargets.map((X) => ({
          messageId: `msg_orca_${X.turnTag}`,
          senderType: "bot",
          senderId: X.botId,
          senderName: X.botName,
          content: `已发送给「${X.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [X.botId],
          sourceCarrier: s,
          turnTrace: {
            turnId: X.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: X.chatId,
            startedAtMs: M,
            orcaChatEnvironment: X.environment
          },
          createdAtIso: new Date(M).toISOString()
        })), he, !1);
        const ae = u.getCollaborationRoom().messages, z = [];
        let oe = !1;
        for (const X of _.dispatchedTargets) {
          const be = `msg_orca_${X.turnTag}`;
          if (ae.some(
            (se) => se.messageId === be && se.turnTrace?.state === "working"
          ))
            b.set(be, {
              target: X,
              expiresAt: Z + xs,
              maxWallClockAt: Z + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), oe = !0;
          else {
            const se = u.findConvergedCollaborationMessage(be, X.turnTag);
            se && z.push(se);
          }
        }
        oe && hs.current(500);
        for (const X of z)
          if (await qn(u, X, e), !C()) return;
      }
      _?.failedTargets?.length ? k = {
        error: _.error || _.messageZh,
        errorCode: _.errorCode,
        recoverableActions: _.recoverableActions,
        botIds: _.failedTargets.map(({ botId: Z }) => Z)
      } : !_?.ok || !_.messageId ? k = {
        error: _?.error ?? _?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: _?.errorCode,
        recoverableActions: _?.recoverableActions
      } : _.dispatchedTargets?.length || (k = { messageId: _.messageId });
    } catch (M) {
      k = { error: M instanceof Error ? M.message : String(M), botIds: r.explicitMentions };
    }
    if (k && C()) {
      const M = k;
      Oo((R) => ({ ...R, [o]: M }));
    }
  }, yi = async () => {
    Ke.current += 1;
    const o = Ke.current;
    for (const [r] of Le.current)
      u.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (Le.current.clear(), ps(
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
        ...Zs?.activeChainId ? { rootUserMessageId: Zs.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Ke.current === o && u.isCurrentChatSession(B.id, w.projectChatEpoch) && ps(r.relayStatus);
    }
    te("已停止团队协作，后续接力已取消。");
  }, gn = v.useRef(/* @__PURE__ */ new Set()), fn = B.name && B.name.trim() && B.name.trim() !== "未命名工程" ? B.name.trim().toLowerCase().slice(0, 48) : "commercial-video", Jt = async (o) => {
    de(null);
    const r = Po(o.content);
    if (r === "/handoff-orca") {
      await ao();
      return;
    }
    if (hn(o.content)) {
      de(mn);
      return;
    }
    const b = `${B.id}:${w.projectChatEpoch}`, C = B.tracks.every((j) => j.clips.length === 0), k = oo.messages.length > 0;
    let M = o.content;
    if (!_s(r) && C && !k && !gn.current.has(b) && (gn.current.add(b), e?.manageAestheticSim))
      try {
        const j = await e.manageAestheticSim({
          action: "query",
          scopeTag: fn,
          limit: 5
        });
        if (!u.isCurrentChatSession(B.id, w.projectChatEpoch))
          return;
        if (j.ok && j.rules.length > 0) {
          const _ = ul(j.rules);
          _ && !M.includes("[OVS-Aesthetic-SIM]") && (M = `${_}

${M}`);
        }
      } catch {
      }
    if (!_s(r) && Ie.length > 0) {
      const j = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: j,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: o.content.trim() || "（已附加素材文件）",
        attachments: o.attachments ? [...o.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: s,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], he, !1), await Qt(j, { ...o, content: M });
      return;
    }
    const R = u.dispatchCollaborationRoomTurn(
      {
        content: o.content,
        attachments: o.attachments,
        sourceCarrier: s
      },
      Pt(xe)
    );
    if (!R.ok) {
      de(R.messageZh);
      return;
    }
    _s(r) && te(R.summaryZh), R.linkedPatchId && tt(R.linkedPatchId);
  }, io = () => {
    if (!e?.probeOrcaHost) {
      ft(Co);
      return;
    }
    at(!0), e.probeOrcaHost().then((o) => {
      ft(o), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: o.runtimeReachable
      });
    }).finally(() => {
      at(!1);
    });
  }, vn = () => {
    e?.openOrcaApp && e.openOrcaApp().then((o) => {
      o.ok && io();
    });
  }, ro = async () => {
    const o = me ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        o
      );
      return r.ok && r.filePath ? (gt(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), wt(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((b) => {
        u.setGitHubBinding(b);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return o;
  }, Ii = async () => {
    ys(!0), vt(null);
    try {
      const o = await ro();
      if (!o)
        return vt(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = o.split(/[/\\]/).pop() ?? o;
      return vt(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), o;
    } catch (o) {
      return vt(Es(o)), null;
    } finally {
      ys(!1);
    }
  }, bn = () => {
    e?.openProjectFile && e.openProjectFile().then((o) => {
      o && (u.applyExternalProjectDocument(o.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: o.filePath, liveSyncPhase: "watching" }), gt(o.filePath), wt(`已打开：${o.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(o.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, yn = (o = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, me, o).then((r) => {
      r.ok && r.filePath && (r.filePath !== me && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), gt(r.filePath), wt(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, Ci = (o) => {
    Yo(!0), de(null), u.runFourBotDemoPipeline({ templateId: o }).then((r) => {
      const b = (/* @__PURE__ */ new Date()).toISOString(), C = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Fe["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: s,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: b
      };
      u.appendCollaborationMessages([C], he), te(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && tt(r.patchIds[0]);
    }).finally(() => {
      Yo(!1);
    });
  }, ki = (o, r) => {
    ys(!0), vt(null), xd({
      action: o,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: me,
      bindProject: ro
    }).then((b) => {
      vt(b.statusMessage);
    }).catch((b) => {
      vt(Es(b));
    }).finally(() => {
      ys(!1);
    });
  }, In = (o) => {
    de(null);
    const r = u.acceptBotPatch(o);
    if (!r.ok) {
      de(r.error ?? "采纳提案失败");
      return;
    }
    ht === o && tt(null), te("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Xt = async (o, r, b) => {
    if (!Xe.current.has(o.decisionId)) {
      if (de(null), o.providerBudgetRequest) {
        const C = o.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const k = e?.rejectUniversalProviderBudget;
          Xe.current.add(o.decisionId), is(new Set(Xe.current));
          try {
            k && await Promise.resolve(k({ decisionId: o.decisionId })).catch(
              () => {
              }
            );
          } finally {
            Xe.current.delete(o.decisionId), is(new Set(Xe.current)), u.removePendingNeedsMeCard(o.decisionId), te(
              U === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const k = r.payload?.maxBudgetCeilingUsd, M = typeof k == "number" && Number.isFinite(k) && k > 0 ? k : C.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            de(
              U === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          Xe.current.add(o.decisionId), is(new Set(Xe.current));
          try {
            const R = await e.approveUniversalProviderBudget({
              projectId: C.projectId,
              providerId: C.providerId,
              modelId: C.modelId,
              inputSha256: C.inputSha256,
              maxBudgetCeilingUsd: M,
              decisionId: o.decisionId
            });
            if (!R.ok) {
              de(R.messageZh);
              return;
            }
            u.removePendingNeedsMeCard(o.decisionId), te(
              U === "zh-CN" ? `已授权 ${C.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${C.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const j = Ie.find((Z) => Z.botId === xe) ?? Ie[0], _ = us && j ? `@${j.displayName} ` : "";
            Jt({
              content: `${_}已批准 ${C.modelId} 单次预算上限 $${R.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${R.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (R) {
            de(
              R instanceof Error ? R.message : U === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            Xe.current.delete(o.decisionId), is(new Set(Xe.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && o.conflictId) {
        const C = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, k = u.resolveConflict({
          conflictId: o.conflictId,
          executionMode: "manual_apply",
          expectedRevision: u.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: C
        });
        k.ok ? (mt(null), te(
          `已采纳冲突方案（${k.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : de(k.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const C = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (C) {
          if (r.actionType === "cancel")
            u.rejectTimelineEditProposal(C), te("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            const M = u.applyTimelineEditProposal(C, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: o.decisionId
            });
            M.ok ? te("已应用时间线提案，可随时按 Cmd+Z 撤销。") : de(M.messageZh);
          } else {
            const M = u.applyTimelineEditProposal(C, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            M.ok ? te("已应用时间线提案，可随时按 Cmd+Z 撤销。") : de(M.messageZh);
          }
          return;
        }
        const k = u.getSnapshot().activeExecutionPlan;
        if (k && (!o.planId || k.planId === o.planId)) {
          const M = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, R = u.approveExecutionPlan({
            plan: k,
            action: r.actionType,
            ...b ? { stepOverrides: b } : {},
            ...M !== void 0 ? { raisedRunCostCapUsd: M } : {}
          });
          if (!R.ok) {
            de(R.messageZh);
            return;
          }
          if (R.cancelled) {
            te(R.messageZh);
            return;
          }
          ii();
          return;
        }
        if (r.payload?.redoBots) {
          u.dismissNeedsMeCard(o.decisionId), te("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        u.dismissNeedsMeCard(o.decisionId), te("已按你的选择处理待决策项。");
      }
    }
  }, Cn = (o, r) => {
    const b = r.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const k = o.options.find((M) => M.actionType === "downgrade_local");
      if (k) {
        Xt(o, k);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const k = o.options.find((M) => M.actionType === "cancel");
      if (k) {
        Xt(o, k);
        return;
      }
    }
    const C = o.options.find((k) => k.recommended) ?? o.options[0];
    C && (Xt(o, C), te(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, kn = (o) => {
    const r = u.rollbackConflictResolution({
      auditId: o,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      de(r.messageZh);
      return;
    }
    de(null), te(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Si = async (o, r) => {
    let b = r?.overlayAssets;
    if (o === "local-render" && !b && e?.captureOverlayAssets) {
      const k = u.getSnapshot().project, M = u.exportProvider.createDefaultLocalRenderSpec(k, r?.localRender);
      b = await e.captureOverlayAssets(k, M, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(o, { ...r, overlayAssets: b });
    const C = u.getSnapshot().lastExportPreview;
    if (e && C) {
      const k = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: o === "local-render" ? `${C.fileName}.txt` : C.fileName,
        mimeType: C.mimeType,
        ...k ? { bytes: k.encode(C.content) } : {}
      });
    }
  }, $t = async (o) => {
    if (e?.copyToClipboard)
      try {
        if (await e.copyToClipboard(o) === !0) return !0;
      } catch {
      }
    try {
      if (typeof navigator < "u" && navigator.clipboard && typeof navigator.clipboard.writeText == "function")
        return await navigator.clipboard.writeText(o), !0;
    } catch {
    }
    if (typeof document < "u" && document.body && typeof document.createElement == "function" && typeof document.execCommand == "function") {
      const r = document.createElement("textarea");
      r.value = o, r.setAttribute("readonly", ""), r.style.position = "fixed", r.style.top = "-9999px", r.style.left = "-9999px", r.style.opacity = "0", document.body.appendChild(r);
      try {
        if (r.focus(), r.select(), r.setSelectionRange(0, o.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        r.parentNode && r.parentNode.removeChild(r);
      }
    }
    return !1;
  }, Pi = v.useCallback((o) => u.renameProject(o), [u]), Ti = v.useCallback(() => {
    we(!1), ye(!1), Me((o) => !o);
  }, []), Mi = v.useCallback(() => {
    we(!1), ye(!1), Te((o) => !o);
  }, []), Sn = v.useCallback(() => Ve((o) => !o), []), Ri = v.useCallback(() => {
    we(!1), ye((o) => !o);
  }, []), xi = v.useCallback(() => {
    Ko("otio"), zs(!0);
  }, []), _i = v.useCallback(
    () => ce((o) => o === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), Ai = v.useCallback(() => {
    Me(!1), Te(!1), ye(!1), we((o) => !o);
  }, []), Bi = v.useCallback((o) => u.canUndoChatActions(o), [u]), Ei = v.useCallback((o) => {
    u.undoChatActions(o);
  }, [u]), wi = J((o) => {
    u.adoptChatActions(o, e?.importActionLocalMedia, e?.prepareChatMedia);
  }), Di = J((o, r, b) => {
    u.confirmChatMedia(
      o,
      r,
      b,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Ni = J((o, r) => {
    u.confirmAllChatMedia(
      o,
      r,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Oi = v.useCallback((o) => {
    _a(o), Rt(null), xt(null);
  }, []), $i = J((o) => {
    Gs(o), Rt(null), xt(null), Nt && _t(!0);
  }), Li = J((o, r) => {
    Rt(o), r && xt(r), Nt && _t(!0);
  }), ji = J((o) => {
    xt(o), Nt && _t(!0);
  }), Fi = J(() => {
    const o = xe ?? Ie[0]?.botId;
    !o || !e?.listMemberSessions || (jo(!0), e.listMemberSessions({ environmentId: $e, memberId: o }).then((r) => ls(r)).catch(() => ls([])).finally(() => jo(!1)));
  }), Ui = J((o) => {
    ot && ds((r) => ({
      ...r,
      [ot]: o
    })), _t(!1);
  }), Hi = J(() => {
    const o = ot;
    !o || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: $e,
      memberId: o,
      ...et ? { agentId: et } : {},
      ...pt ? { modelId: pt } : {},
      ...Kt ? { effort: Kt } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((r) => {
      r.ok ? (ds((b) => ({
        ...b,
        [o]: r.session.sessionId
      })), ls((b) => [r.session, ...b]), _t(!1), te(`已为成员开启新对话：${r.session.title}`)) : de(r.error);
    });
  }), Gi = J((o, r) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: $e,
      sessionId: o,
      title: r
    }).then((b) => {
      b.ok && ls(
        (C) => C.map((k) => k.sessionId === o ? { ...k, title: b.title } : k)
      );
    });
  }), Ki = v.useCallback((o) => Oa(o), []), Zi = J((o) => {
    Jt({ ...o, deliveryMode: "steer_now" });
  }), Vi = J(async (o) => {
    if (!e?.resolveRuntimeApproval) return;
    const r = await e.resolveRuntimeApproval(o);
    return te(r.messageZh), r;
  }), zi = J((o, r) => {
    const b = js[o.messageId], C = b && "error" in b ? b.botIds : void 0;
    if (r.kind === "cold_launch")
      ds((k) => {
        const M = { ...k };
        for (const R of C ?? (ot ? [ot] : []))
          delete M[R];
        return M;
      }), Qt(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: C,
        rotateOnModelChange: !0
      });
    else if (r.kind === "switch_fallback_model") {
      const k = Hs.find((R) => R.modelId !== pt) ?? Hs[0], M = Fs.find((R) => R.agentId !== et) ?? Fs[0];
      k && Rt(k.modelId), M && Gs(M.agentId), Qt(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: C,
        agentId: r.agentId ?? M?.agentId,
        modelId: r.modelId ?? k?.modelId,
        rotateOnModelChange: !0
      });
    } else
      Qt(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: C
      });
  }), Wi = J((o, r) => {
    Uo(o ?? xe ?? null), Fo(r ?? "soul"), Ks(!0);
  }), qi = J(pn), Qi = v.useCallback(() => Tt(!0), []), Ji = J(() => no("import-group")), Xi = J(() => no("create-template")), Yi = J(ao), er = v.useCallback(
    (o) => !!Le.current.get(o)?.blocked,
    []
  ), tr = J((o) => {
    const r = Le.current.get(o);
    if (!r?.blocked) return;
    r.blocked = !1, r.failures = 0;
    const b = Date.now();
    r.expiresAt = b + xs, r.maxWallClockAt = Math.max(r.maxWallClockAt, b + 30 * 6e4), u.updateCollaborationMessageTurnState(o, "working", {
      recordHistory: !1,
      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), hs.current(0);
  }), sr = J((o) => {
    const r = js[o.messageId];
    r && "error" in r && Qt(o.messageId, {
      content: o.content,
      attachments: o.attachments,
      explicitMentions: r.botIds
    });
  }), or = J(Jt), nr = v.useCallback((o) => {
    const r = Le.current.delete(o);
    u.updateCollaborationMessageTurnState(o, "interrupted", { recordHistory: !r }), te(
      r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [u]), ar = v.useCallback((o) => {
    Ua((r) => [...r, o]), te(`已加入追问队列：${o}`);
  }, []), ir = J(Ci), rr = J((o) => {
    Jt({ content: o });
  }), cr = J(
    async ({ videoPath: o, contactSheetPngPath: r }) => !o || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: o,
      ...r ? { outputPngPath: r } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), lr = J(
    async (o) => {
      let r;
      return e?.manageAestheticSim && (r = await e.manageAestheticSim({
        action: "adopt",
        rules: [
          {
            ruleId: `sim_taste_${Date.now()}`,
            scopeTag: o.scopeTag,
            problemClass: "creator_taste_feedback",
            hypothesisZh: `创作者品味纠偏：${o.directive}`,
            actionableDirectiveZh: o.directive,
            beforeScore: o.report.totalScore,
            afterScore: Math.min(
              100,
              Math.max(85, Math.round((o.report.totalScore + 6) * 100) / 100)
            )
          }
        ]
      }), !r.ok) || await Jt({
        content: `[品味纠偏] ${o.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), r;
    }
  ), dr = v.useCallback(() => {
    Ko("local-render"), zs(!0);
  }, []), ur = J(In), pr = v.useCallback((o) => {
    u.retryBotPatch(o);
  }, [u]), hr = J((o) => {
    u.rejectBotPatch(o), ht === o && tt(null);
  }), mr = J((o) => {
    mt(null), Ze && ht === o ? Ve(!1) : (tt(o), Ve(!0));
  }), gr = v.useCallback((o, r) => {
    u.promoteTake(o, r);
  }, [u]), fr = J((o) => {
    u.setExecutionPermissionMode(o, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), te({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[o]);
  }), vr = J((o, r) => {
    const b = B.budgetGuard?.cycleCostCapUsd ?? 20, C = Math.max(b, r);
    u.updateBudgetGuard({
      runCostCapUsd: o,
      projectCostCapUsd: r,
      cycleCostCapUsd: C
    }), te(
      `已更新预算护栏：单次上限 $${o.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${C.toFixed(2)}。`
    );
  }), br = v.useCallback(() => {
    de(null);
    const o = u.runDemoCostApprovalScenario();
    te(
      `已完成增量内容指纹对比（${o.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${o.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [u]), yr = v.useCallback(() => {
    de(null);
    const o = u.runDemoMultiBotConflictScenario();
    te(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${o.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [u]), Ir = v.useCallback(() => {
    de(null), u.runDemoBudgetCapCircuitBreakerScenario().then((o) => {
      o && te(o.messageZh);
    });
  }, [u]), Cr = J(Xt), kr = J(Cn), Sr = J((o, r) => {
    Ze && Zt?.candidateId === o ? (Ve(!1), mt(null)) : (tt(null), mt({ candidateId: o, patch: r }), Ve(!0));
  }), Pr = v.useCallback((o) => {
    u.updateAutoApprovePolicy({
      mode: o ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: o ? ["director-bot"] : []
    });
  }, [u]), Tr = J(kn), Mr = v.useCallback(() => gs(!0), []), Rr = J(() => {
    yi();
  }), xr = v.useCallback(() => {
    de(null);
    const o = u.previewShotModelRouting(!0);
    Ka(o);
    const r = o.filter(
      (C) => C.chosenChannel === "local_motion_graphic_ae"
    ).length, b = o.reduce(
      (C, k) => C + k.estimatedCostUsd,
      0
    );
    te(
      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${o.length - r} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${o.some((C) => C.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [u]), _r = J((o) => {
    sn(o);
  }), Ar = J(bn), Br = v.useCallback(() => {
    T.restoreExpandedZone(), Pe(!0), N((o) => o + 1);
  }, [T.restoreExpandedZone]), Er = v.useCallback(() => fs((o) => !o), []), Pn = v.useCallback(() => u.undo(), [u]), Tn = v.useCallback(() => u.redo(), [u]), wr = v.useCallback(() => Va((o) => !o), []), Dr = J(() => {
    sn();
  }), Nr = v.useCallback((o) => u.selectClip(o), [u]), Or = v.useCallback((o) => u.scrubPlayhead(o), [u]), $r = v.useCallback((o) => u.splitClipAtPlayhead(o), [u]), Lr = v.useCallback((o, r) => u.splitClipAtFrame(o, r), [u]), jr = v.useCallback(
    (o, r, b) => u.moveClip(o, r, b),
    [u]
  ), Fr = v.useCallback(
    (o, r, b) => u.trimClip(o, r, b),
    [u]
  ), Ur = v.useCallback((o) => u.rippleDeleteClip(o), [u]), Hr = v.useCallback((o) => u.closeTrackGaps(o), [u]), Gr = v.useCallback(() => {
    u.snapCutsToBeats({ redetect: !0 });
  }, [u]), Kr = v.useCallback((o) => u.toggleTrackSolo(o), [u]), Zr = v.useCallback((o) => u.toggleTrackMute(o), [u]), Vr = v.useCallback((o) => u.toggleTrackLock(o), [u]), zr = v.useCallback(() => {
    u.addVideoTrack();
  }, [u]), Wr = v.useCallback(() => {
    u.addAudioTrack();
  }, [u]), qr = v.useCallback(
    (o, r) => {
      u.insertMediaClip(o, r);
    },
    [u]
  ), Qr = v.useCallback(
    (o, r, b) => {
      u.upsertSubtitleCue(o, r, b);
    },
    [u]
  ), Jr = v.useCallback(() => u.beginHumanTimelineTransaction(), [u]), Xr = v.useCallback(() => {
    u.endHumanTimelineTransaction();
  }, [u]);
  return /* @__PURE__ */ fe.jsxs(
    "div",
    {
      ref: W,
      className: `workbench-root aio-workbench-root ${$.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: T.layoutStyle,
      "data-theme": ue,
      "data-locale": U,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String($.embedBotChat),
      "data-resizing": String(T.isResizing),
      "data-expanded-zone": T.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ fe.jsx(
          ql,
          {
            projectName: B.name,
            locale: U,
            carrierMode: s,
            linkedGroupLabel: wo ?? (Ie.length > 0 ? `Orca 协作群 · ${Ie.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: pi?.displayName ?? null,
            splitCompareOpen: Ze,
            pluginProposalsOpen: Be,
            orcaConnection: B.orcaConnection,
            orcaHostProbe: je,
            activeBotCount: ui,
            pendingProposalCount: Wt.length,
            pendingNeedsMeCount: bt.length,
            githubBinding: B.githubBinding,
            orcaPopoverOpen: q,
            githubPopoverOpen: Re,
            systemPopoverOpen: Ue,
            onRenameProject: Pi,
            onToggleOrcaPopover: Ti,
            onToggleGitHubPopover: Mi,
            onToggleSplitCompare: Sn,
            onTogglePluginProposals: Ri,
            onOpenExportModal: xi,
            onToggleLocale: _i,
            onToggleSystemPopover: Ai
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ fe.jsx(
          tl,
          {
            open: Be,
            locale: U,
            pendingPatches: Wt,
            pendingNeedsMeCards: bt,
            activeExecutionPlan: w.activeExecutionPlan,
            conflictSessions: nn,
            autoApprovePolicy: B.autoApprovePolicy,
            conflictAuditLog: an,
            rolledBackAuditIds: B.rolledBackAuditIds ?? [],
            activeComparePatchId: Ze ? so?.patchId ?? null : null,
            activeCompareCandidateId: Ze ? Zt?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Eo,
            onClose: () => ye(!1),
            onAcceptPatch: In,
            onRejectPatch: (o) => {
              u.rejectBotPatch(o), ht === o && tt(null);
            },
            onToggleComparePatch: (o) => {
              mt(null), Ze && ht === o ? Ve(!1) : (tt(o), Ve(!0));
            },
            onSelectNeedsMeOption: Xt,
            onFreeformNeedsMeReply: Cn,
            onToggleSplitCompareCandidate: (o, r) => {
              Ze && Zt?.candidateId === o ? (Ve(!1), mt(null)) : (tt(null), mt({ candidateId: o, patch: r }), Ve(!0));
            },
            onToggleAutoApprovePolicy: (o) => {
              u.updateAutoApprovePolicy({
                mode: o ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: o ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: kn
          }
        ),
        /* @__PURE__ */ fe.jsx(
          sl,
          {
            open: q,
            locale: U,
            projectName: B.name,
            orcaHostProbe: je,
            orcaConnection: B.orcaConnection,
            orcaGroupTitle: Do,
            discoveredBots: he,
            boundProjectPath: me,
            probing: en,
            onClose: () => Me(!1),
            onRecheckHost: io,
            onOpenOrcaApp: ao,
            onImportTeam: () => {
              Me(!1), no("import-group");
            },
            onBindAndWatchProject: ro,
            onCopyText: $t
          }
        ),
        /* @__PURE__ */ fe.jsx(
          ol,
          {
            open: Re,
            locale: U,
            githubBinding: B.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(me) ? null : me,
            busy: si,
            statusMessage: oi,
            onClose: () => Te(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Ii : void 0,
            onRunAction: ki
          }
        ),
        /* @__PURE__ */ fe.jsx(
          nl,
          {
            open: Ue,
            locale: U,
            revision: B.revision,
            invariantsValid: w.invariants.valid,
            boundProjectPath: me,
            diagnostics: Ya,
            statusNote: ti,
            onClose: () => we(!1),
            onOpenProjectFile: e?.openProjectFile ? bn : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((o) => {
                fs(!1), Jo(void 0), zt({ scopeKey: Vt.current, urls: {} }), Ve(!1), te(null), de(null), gt(o.orcaConnection?.boundProjectPath ?? null), wt("已新建工程"), u.applyExternalProjectDocument(o);
              }).catch((o) => {
                wt(o instanceof Error ? o.message : String(o));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => yn() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => yn(!0) : void 0,
            onOpenModelSettings: () => gs(!0)
          }
        ),
        /* @__PURE__ */ fe.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ fe.jsx(
                Ql,
                {
                  canUndoChatActions: Bi,
                  onUndoChatActions: Ei,
                  onAdoptChatActions: wi,
                  onConfirmChatMedia: Di,
                  onConfirmAllChatMedia: Ni,
                  teamLiveStatus: w.teamLiveStatus,
                  locale: U,
                  demoBusy: Qa,
                  demoStatusMessage: Ja,
                  pendingPatches: Wt,
                  takeProposals: ci,
                  activeComparePatchId: Ze ? so?.patchId ?? null : null,
                  activeCompareCandidateId: Ze ? Zt?.candidateId ?? null : null,
                  guardrailMessage: Xa,
                  permissionMode: B.permissionMode,
                  budgetGuard: B.budgetGuard,
                  costLedger: B.costLedger ?? St,
                  vaultRecords: qa,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Ys : void 0,
                  activeExecutionPlan: w.activeExecutionPlan,
                  pendingNeedsMeCards: bt,
                  conflictSessions: nn,
                  autoApprovePolicy: B.autoApprovePolicy,
                  conflictAuditLog: an,
                  rolledBackAuditIds: ri,
                  roomTitle: wo,
                  orcaGroupTitle: Do,
                  roomMode: Ie.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!je?.runtimeReachable,
                  discoveredBots: he,
                  defaultResponderBotId: xe,
                  roomMessages: oo.messages,
                  harnessManifest: hi,
                  continueInOrcaNote: Ta,
                  orcaDispatchFeedback: js,
                  projectName: B.name,
                  environments: Ra,
                  activeEnvironmentId: $e,
                  onSelectEnvironment: Oi,
                  installedEngines: Fs,
                  loadingEngines: Aa,
                  engineModels: Hs,
                  loadingModels: Ba,
                  selectedAgentId: et,
                  selectedModelId: pt,
                  selectedEffort: Kt,
                  onSelectEngine: $i,
                  onSelectModel: Li,
                  onSelectEffort: ji,
                  memberSessions: wa,
                  activeSessionId: Nt,
                  loadingSessions: Na,
                  onOpenSessionsPopover: Fi,
                  onSelectSession: Ui,
                  onCreateNewSession: Hi,
                  onRenameSession: Gi,
                  mentionOnlyMode: us,
                  onToggleMentionOnlyMode: Ki,
                  onSteerNowMessage: Zi,
                  onResolveRuntimeApproval: Vi,
                  onRecoverFailedMessage: zi,
                  onOpenRoleSoulEditor: Wi,
                  queuedFollowUps: Fa,
                  nativeFollowUp: Ie.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: qi,
                  onOpenManageBotsDrawer: Qi,
                  onOpenImportOrcaGroupWizard: Ji,
                  onOpenCreateTeamTemplateWizard: Xi,
                  onContinueInOrca: Yi,
                  canRetryOrcaReply: er,
                  onRetryOrcaReply: tr,
                  onRetryOrcaDispatch: sr,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: or,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Eo,
                  onUpsertNeedsMeCard: fa,
                  onDismissNeedsMeCard: va,
                  onInterruptTurn: nr,
                  onQueueFollowUp: ar,
                  onRunFourBotDemo: ir,
                  onSendInstruction: rr,
                  defaultAestheticScopeTag: fn,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? cr : void 0,
                  onSubmitTasteCorrection: lr,
                  onDirectExportFromAesthetic: dr,
                  onAcceptPatch: ur,
                  onRetryPatch: pr,
                  onRejectPatch: hr,
                  onToggleComparePatch: mr,
                  onPromoteTakeProposal: gr,
                  onChangePermissionMode: fr,
                  onUpdateBudgetCap: vr,
                  onTriggerDemoCostApproval: br,
                  onTriggerDemoConflict: yr,
                  onTriggerDemoBudgetCap: Ir,
                  onSelectNeedsMeOption: Cr,
                  onFreeformNeedsMeReply: kr,
                  onToggleSplitCompareCandidate: Sr,
                  onToggleAutoApprovePolicy: Pr,
                  onRollbackConflictAudit: Tr,
                  shotRoutingPreview: Ga,
                  onOpenModelSettings: Mr,
                  virtualGroupRelayStatus: Zs,
                  onStopTeamCollaboration: Rr,
                  onTriggerShotRoutingPreview: xr
                }
              ),
              $.embedBotChat && T.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                fo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: U === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: T.leftHubWidth,
                  min: T.bounds.leftMin,
                  max: T.bounds.leftMax,
                  onResizeStart: () => T.setIsResizing(!0),
                  onResize: T.setLeftHubWidth,
                  onResizeEnd: () => T.setIsResizing(!1),
                  onReset: T.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ fe.jsx(
                Jl,
                {
                  locale: U,
                  embedBotChat: $.embedBotChat,
                  project: B,
                  activeClip: ni,
                  auditioning: !!eo,
                  activeGraph: tn,
                  playbackUrls: Qs,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: me,
                  luts: B.luts,
                  playhead: B.playhead,
                  subscribePlayhead: u.subscribePlayhead,
                  getPlayhead: u.getPlayhead,
                  isPlaying: Ws,
                  canUndo: w.canUndo,
                  canRedo: w.canRedo,
                  cursorsHidden: Bt,
                  splitCompareOpen: Ze,
                  splitPositionPct: za,
                  comparePatch: so,
                  isExpanded: T.expandedZone === "preview",
                  onToggleExpand: T.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? _r : void 0,
                  onOpenProject: e?.openProjectFile ? Ar : void 0,
                  onGenerateFirstShot: Br,
                  onTogglePlay: Er,
                  onUndo: Pn,
                  onRedo: Tn,
                  onToggleCursorsHidden: wr,
                  onToggleSplitCompare: Sn,
                  onChangeSplitPosition: Wa
                }
              ),
              Y && T.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                fo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: U === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: T.rightDrawerWidth,
                  min: T.bounds.rightMin,
                  max: T.bounds.rightMax,
                  onResizeStart: () => T.setIsResizing(!0),
                  onResize: T.setRightDrawerWidth,
                  onResizeEnd: () => T.setIsResizing(!1),
                  onReset: T.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ fe.jsx(
                al,
                {
                  generationCard: /* @__PURE__ */ fe.jsx(
                    Xl,
                    {
                      project: B,
                      clip: it,
                      focusPrompt: Ce,
                      queueAvailable: !!e?.falRunQueue,
                      ready: qs,
                      quote: e?.falQuote,
                      run: ai,
                      adopt: (o) => {
                        const r = u.adoptFalTake(o);
                        return r && fs(!1), r;
                      },
                      audition: (o, r) => {
                        fs(!1), Jo({ clipId: o, takeId: r }), u.selectClip(o);
                        const b = os(u.getSnapshot().project);
                        b && u.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => gs(!0)
                    }
                  ),
                  locale: U,
                  connectedMemberCount: Ie.filter((o) => !o.paused).length,
                  open: Y,
                  project: B,
                  activeClip: it,
                  activeGraph: tn,
                  luts: B.luts,
                  onToggleOpen: () => Pe((o) => !o),
                  onUpdateColorGrade: (o, r, b) => u.updateColorGrade(o, r, b),
                  onUpdateLut3d: (o, r, b, C) => u.updateLut3d(o, r, b, C),
                  onUpdateAudioMix: (o, r, b) => {
                    const C = B.tracks.filter((k) => k.kind === "audio").map((k) => k.id);
                    u.updateAudioMixSpec(o, {
                      ducking: {
                        enabled: r,
                        attenuationDb: b,
                        bgmTrackIds: C
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (o, r) => {
                    u.renderAeMotionLayer(o, r);
                  },
                  onSetClipTransition: (o, r, b) => {
                    u.setClipTransition(o, r, b);
                  },
                  onApplyCommercialMotion: (o, r, b) => {
                    u.applyCommercialMotionTemplate(o, r, b);
                  },
                  onClearCommercialMotion: (o) => {
                    u.clearCommercialMotionTemplate(o);
                  },
                  onApplyMotion3D: (o, r) => {
                    u.applyMotion3DScene(o, r);
                  },
                  onClearMotion3D: (o) => {
                    u.clearMotion3DScene(o);
                  },
                  onApplyProgrammaticMotion: (o, r, b) => {
                    u.applyProgrammaticMotionTemplate(o, r, b);
                  },
                  onClearProgrammaticMotion: (o) => {
                    u.clearProgrammaticMotionTemplate(o);
                  },
                  manimProbe: Sa,
                  onApplyMathExplainer: (o, r) => {
                    u.applyMathExplainerScene(o, r);
                  },
                  onClearMathExplainer: (o) => {
                    u.clearMathExplainerScene(o);
                  },
                  onUpdateSubtitleCue: (o, r, b) => {
                    u.upsertSubtitleCue(o, r, b);
                  }
                }
              )
            ]
          }
        ),
        T.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
          fo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: U === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: T.timelineHeight,
            min: T.bounds.timelineMin,
            max: T.bounds.timelineMax,
            onResizeStart: () => T.setIsResizing(!0),
            onResize: T.setTimelineHeight,
            onResizeEnd: () => T.setIsResizing(!1),
            onReset: T.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Yl,
          {
            onImportMedia: e?.importMediaFiles ? Dr : void 0,
            importingMedia: Vo,
            locale: U,
            project: B,
            tracks: B.tracks,
            playhead: B.playhead,
            subscribePlayhead: u.subscribePlayhead,
            getPlayhead: u.getPlayhead,
            selectedClipId: B.selectedClipId ?? null,
            botPresence: qt,
            botActions: li,
            choreoEnteringTargets: w.choreoEnteringTargets,
            canUndo: w.canUndo,
            canRedo: w.canRedo,
            lastTimelineError: w.lastTimelineError,
            nowMs: to,
            trackDensity: T.trackDensity,
            onChangeTrackDensity: T.setTrackDensity,
            isExpanded: T.expandedZone === "timeline",
            onToggleExpand: T.toggleExpandTimeline,
            onSelectClip: Nr,
            onScrubPlayhead: Or,
            onSplitAtPlayhead: $r,
            onSplitClipAtFrame: Lr,
            onMoveClip: jr,
            onTrimClip: Fr,
            onRippleDeleteClip: Ur,
            onCloseTrackGaps: Hr,
            onSnapCutsToBeats: Gr,
            onToggleTrackSolo: Kr,
            onToggleTrackMute: Zr,
            onToggleTrackLock: Vr,
            onAddVideoTrack: zr,
            onAddAudioTrack: Wr,
            onInsertMediaClip: qr,
            onUpsertSubtitleCue: Qr,
            onUndo: Pn,
            onRedo: Tn,
            onBeginTimelineTransaction: Jr,
            onEndTimelineTransaction: Xr
          }
        ),
        /* @__PURE__ */ fe.jsx(
          ed,
          {
            presence: qt,
            containerRef: W,
            hidden: Bt,
            nowMs: to
          }
        ),
        /* @__PURE__ */ fe.jsx(
          il,
          {
            hostAdapter: e,
            project: B,
            open: Vs,
            initialFormat: Za,
            manifests: B.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => zs(!1),
            onPlanExport: Si
          }
        ),
        /* @__PURE__ */ fe.jsx(
          rl,
          {
            open: At,
            locale: U,
            modelPoolConfig: B.modelPoolConfig,
            budgetGuard: B.budgetGuard,
            costLedger: B.costLedger,
            cycleSpentUsd: B.cycleSpentUsd,
            onClose: () => gs(!1),
            onUpdateModelPool: (o) => {
              const r = u.updateModelPoolConfig(o);
              te(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (o) => {
              const r = u.updateBudgetGuard(o);
              te(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: $t,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: vs,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? vn : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ fe.jsx(
          cl,
          {
            open: ut,
            locale: U,
            discoveredBots: he,
            defaultResponderBotId: xe,
            probeDurationMs: Ha,
            refreshing: en,
            statusMessage: I,
            statusTone: F,
            handoffPromptText: Q,
            autoExpandPrompt: Ca,
            onClose: () => Tt(!1),
            onRefresh: Ot,
            onAuthorizeBot: mi,
            onSetDefaultLead: pn,
            onProposeNewBot: bi,
            onCopyPrompt: $t,
            onOpenRoleSoulEditor: (o, r) => {
              Tt(!1), Uo(o ?? xe ?? null), Fo(r ?? "soul"), Ks(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ fe.jsx(
          ll,
          {
            open: $a,
            locale: U,
            initialTab: La,
            bots: he.filter((o) => o.origin === "orca_real_bot"),
            activeBotId: ja ?? xe,
            environmentId: $e,
            onClose: () => Ks(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ fe.jsx(
          dl,
          {
            open: le,
            initialTab: pe,
            locale: U,
            provisioningMode: K,
            existingGroups: Se,
            discoveredBots: he,
            loadingGroups: Qe,
            busy: Ne,
            provisioningResult: ws,
            statusMessage: ba,
            statusTone: ya,
            errorMessage: ka,
            autoExpandPrompt: Ia,
            onClose: () => ee(!1),
            onRefreshGroups: dn,
            onImportGroup: gi,
            onProvisionTemplate: fi,
            onRefreshTemplateStatus: vi,
            onCopyGuidedSetup: $t,
            onOpenOrcaApp: vn
          }
        )
      ]
    }
  );
}
const Od = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "3e120c8dec398520db87ce8de215179aaabf09cc",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Jc
});
function $d(h, e) {
  const s = tc.createRoot(h);
  return s.render(Rn.createElement(Qn, e)), {
    rerender(t) {
      s.render(Rn.createElement(Qn, t));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  Fd as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Ud as ActiveStudioSessionPointerSchema,
  zu as AestheticScoreBadge,
  $u as AestheticTasteFeedbackPopover,
  Hd as BANNED_TEAM_JARGON_TOKENS,
  Fe as BOT_ROLE_DEFAULTS,
  Gd as BUILTIN_DIRECTOR_SKILL_IDS,
  Kd as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  vc as BotActionEventSchema,
  Zd as BotDrivenParameterPatchSchema,
  fc as BotPresenceStateSchema,
  Vd as BuiltinDirectorSkillIdSchema,
  zd as CLIP_TRANSITION_PRESET_IDS,
  ju as COMMERCIAL_MOTION_TEMPLATES,
  Fu as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Wd as ClipTransitionPresetIdSchema,
  Yn as ClipTransitionSchema,
  qd as CollaborationRoomStateSchema,
  aa as CommercialMotionBaseParamsSchema,
  na as CommercialMotionTemplateIdSchema,
  Qd as DEFAULT_FAL_MODEL_CATALOG,
  So as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Jd as DEFAULT_POSTPROCESSING_STACK,
  Xd as DIRECTOR_SKILLS_CATALOG,
  Yd as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  eu as DirectorSkillCatalogEntrySchema,
  tu as DirectorSkillUpstreamSourceSchema,
  yc as GitHubBindingStateSchema,
  su as GitHubBotActionRequestSchema,
  ou as MATH_EXPLAINER_TEMPLATES,
  nu as MATH_EXPLAINER_TEMPLATE_IDS,
  au as MIT_GL_TRANSITION_MANIFEST,
  Uu as MOTION_3D_PRESETS,
  iu as MOTION_3D_PRESET_IDS,
  uc as MathExplainerSceneSchema,
  oc as Motion3DPresetIdSchema,
  Jn as Motion3DSceneSchema,
  ed as MultiBotCursorLayer,
  $c as NeedsMeDecisionCardSchema,
  Hc as ORCA_PLUGIN_INSTALL_COMMAND,
  Jc as OVS_CORE_SCHEMA_VERSION,
  ru as OrcaBotServerInfoSchema,
  cu as OrcaHostProbeResultSchema,
  lu as OrcaHostProbeResultV2Schema,
  du as PRESET_VIDEO_TEAM_TEMPLATES,
  Hu as PROGRAMMATIC_MOTION_TEMPLATES,
  uu as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  pu as PluginSidebarCockpitStateSchema,
  hu as PostprocessingStackSchema,
  hc as ProgrammaticMotionParamsSchema,
  mu as ProgrammaticMotionSceneSchema,
  pc as ProgrammaticMotionTemplateIdSchema,
  Lt as ProjectDocumentSchema,
  gu as ProposeNewStudioBotResultSchema,
  fu as StudioBotCapabilityRecordSchema,
  vu as StudioCarrierModeSchema,
  bu as StudioHostCapabilitiesSchema,
  Ps as TEAM_CREATION_HANDOFF_HINT_ZH,
  yu as TeamProvisioningError,
  Iu as TeamProvisioningResultSchema,
  Od as VENDOR_PROVENANCE,
  Wu as VisualTreatmentCard,
  Qn as WorkbenchApp,
  Md as WorkbenchStore,
  gc as applyConfirmedBotPatchToProject,
  Sc as applyTimelineEditProposalInProject,
  Cu as assertSafeCliBotRef,
  Bn as buildGuidedGroupSetupPayload,
  ku as buildMultiBotCollabPrompt,
  Wc as buildSanitizedOfferCommand,
  Kc as buildSingleBotCreationPromptZh,
  Zc as buildSingleBotCreationTargetHintZh,
  zc as buildTeamCreationBotPromptZh,
  Su as classifyStudioBotLinkState,
  Pt as createBuiltinLocalPerspectiveBots,
  dt as createDefaultCollaborationRoomState,
  Gc as createDefaultHarnessManifest,
  Pu as createDefaultPostprocessingStack,
  Tu as createInitialProject,
  re as createRationalTime,
  Uc as createStudioHostCapabilities,
  Ae as createTimeRange,
  mc as fromBridgeV1ApplyBotPatch,
  Mu as fromBridgeV1GitHubSyncAction,
  Ru as getDirectorSkillById,
  xu as getDirectorSkillsForRole,
  _u as getMitTransitionManifestEntry,
  Ml as getMotion3DPreset,
  Fl as getProgrammaticMotionTemplate,
  Cc as inspectTimelineForProject,
  Wl as isBotPresenceActive,
  Au as isBuiltinDirectorSkillId,
  Gu as listCommercialMotionTemplates,
  Bu as listMitTransitionPresets,
  Ku as listMotion3DPresets,
  Zu as listProgrammaticMotionTemplates,
  Eu as matchExplicitDirectorSkillIdInText,
  $d as mountWorkbenchUi,
  kc as proposeTimelineEditInProject,
  qu as resolveActiveClipTransitionAtPlayhead,
  Qu as resolveClipCommercialMotion,
  jc as routeRoomMessage,
  wu as sanitizeSafeCliBotRef,
  Du as searchOfflineFalModels,
  xc as selectModelForShot,
  Nu as toBridgeV1Snapshot,
  nt as validateProjectInvariants
};
